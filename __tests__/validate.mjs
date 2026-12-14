// Same checks as the Runtipi app store template, without bun.
//   npm install && node __tests__/validate.mjs
import fs from "node:fs";
import path from "node:path";
import { appInfoSchema, dynamicComposeSchema } from "@runtipi/common/schemas";
import { fromError } from "zod-validation-error";
import { type } from "arktype";

const appsDir = path.join(process.cwd(), "apps");
const apps = fs.readdirSync(appsDir).filter((entry) => fs.statSync(path.join(appsDir, entry)).isDirectory());

let failed = 0;
const fail = (message) => {
  failed += 1;
  console.error("FAIL " + message);
};

for (const app of apps) {
  for (const file of ["config.json", "docker-compose.json", "metadata/logo.jpg", "metadata/description.md"]) {
    if (!fs.existsSync(path.join(appsDir, app, file))) fail(`${app}: ${file} fehlt`);
  }

  const config = JSON.parse(fs.readFileSync(path.join(appsDir, app, "config.json"), "utf8"));
  const parsedConfig = appInfoSchema.omit("urn")(config);
  if (parsedConfig instanceof type.errors) {
    fail(`${app}: config.json ${fromError(parsedConfig).toString()}`);
  }

  const compose = JSON.parse(fs.readFileSync(path.join(appsDir, app, "docker-compose.json"), "utf8"));
  const parsedCompose = dynamicComposeSchema(compose);
  if (parsedCompose instanceof type.errors) {
    fail(`${app}: docker-compose.json ${fromError(parsedCompose).toString()}`);
  }

  const image = compose.services?.[0]?.image ?? "";
  if (config.version && !image.endsWith(`:${config.version}`)) {
    fail(`${app}: image tag ${image} passt nicht zu version ${config.version}`);
  }
  if (!compose.services?.some((service) => service.isMain)) fail(`${app}: kein Dienst mit isMain`);
  if (!compose.services?.some((service) => service.internalPort === config.port)) {
    console.log(`note ${app}: kein Dienst auf dem Port ${config.port}, Runtipi nutzt internalPort`);
  }
}

if (failed > 0) {
  console.error(`${failed} Pruefung(en) fehlgeschlagen`);
  process.exit(1);
}
console.log(`ok: ${apps.length} App(s) geprueft`);
