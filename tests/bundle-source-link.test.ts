import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import manifest from "../package.json";

it("the bundle banner links the repository of the package", (): void => {
  const configuration = readFileSync("esbuild.config.mjs", "utf8");
  expect(configuration).toContain(`See ${manifest.homepage} for source.`);
});
