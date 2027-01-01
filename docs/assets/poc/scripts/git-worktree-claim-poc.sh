#!/usr/bin/env bash
set -euo pipefail
ROOT="$(mktemp -d)"
cleanup() { rm -rf "$ROOT"; }
trap cleanup EXIT
mkdir -p "$ROOT/seed"
cd "$ROOT/seed"
git init -q -b main
git config user.name "POC"
git config user.email "poc@example.invalid"
printf '{"T-001":"unclaimed"}\n' > tasks.json
git add tasks.json && git commit -qm "initial"
git init -q --bare "$ROOT/origin.git"
git remote add origin "$ROOT/origin.git"
git push -qu origin main
git --git-dir="$ROOT/origin.git" symbolic-ref HEAD refs/heads/main

# Two independent claimers start from the same main commit.
git clone -q "$ROOT/origin.git" "$ROOT/claimer-a"
git clone -q "$ROOT/origin.git" "$ROOT/claimer-b"
for d in claimer-a claimer-b; do
  git -C "$ROOT/$d" config user.name "$d"
  git -C "$ROOT/$d" config user.email "$d@example.invalid"
  python3 - "$ROOT/$d/tasks.json" <<'PY'
import json,sys
p=sys.argv[1]
d=json.load(open(p)); d['T-001']='claimed'
open(p,'w').write(json.dumps(d)+'\n')
PY
  git -C "$ROOT/$d" add tasks.json
  git -C "$ROOT/$d" commit -qm "claim T-001"
done

# One push wins; the other must be rejected as non-fast-forward.
git -C "$ROOT/claimer-a" push -q origin main
if git -C "$ROOT/claimer-b" push -q origin main 2>/dev/null; then
  echo "FAIL: second claimer unexpectedly pushed"; exit 1
fi
git -C "$ROOT/claimer-b" fetch -q origin main
STATE=$(python3 - "$ROOT/claimer-b/tasks.json" <<'PY'
import json,sys
print(json.load(open(sys.argv[1]))['T-001'])
PY
)
# Refresh B to remote to verify winner's state.
git -C "$ROOT/claimer-b" reset -q --hard origin/main
STATE=$(python3 - "$ROOT/claimer-b/tasks.json" <<'PY'
import json,sys
print(json.load(open(sys.argv[1]))['T-001'])
PY
)
test "$STATE" = "claimed"

# Only after claim is pushed, create a task-specific worktree.
cd "$ROOT/claimer-a"
git fetch -q origin main
BASE=$(git rev-parse origin/main)
git worktree add -q -b feature/T-001 "$ROOT/worktree-T-001" "$BASE"
printf 'implemented\n' > "$ROOT/worktree-T-001/feature.txt"
git -C "$ROOT/worktree-T-001" add feature.txt
git -C "$ROOT/worktree-T-001" commit -qm "implement T-001"
git merge --no-ff -qm "merge T-001" feature/T-001
python3 - "$ROOT/claimer-a/tasks.json" <<'PY'
import json,sys
p=sys.argv[1]; d=json.load(open(p)); d['T-001']='completed'
open(p,'w').write(json.dumps(d)+'\n')
PY
git add tasks.json && git commit -qm "complete T-001"
git push -q origin main
git worktree remove "$ROOT/worktree-T-001"
git branch -D -q feature/T-001
FINAL=$(git show origin/main:tasks.json)
printf '%s' "$FINAL" | grep -q 'completed'
echo "PASS concurrent claim: exactly one main-branch push wins"
echo "PASS worktree created only after claim synchronization"
echo "PASS feature branch implementation, merge, main completion update, cleanup"
