import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  const port = Number(process.env.CORE_API_PORT ?? 4100);
  await app.listen(port);
  console.log(`[core-api] listening on ${port}`);
}

void bootstrap();
