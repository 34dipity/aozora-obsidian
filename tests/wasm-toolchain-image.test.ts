import { readFileSync } from "node:fs";
import { expect, it } from "vitest";

const glibcMinorOfDebianRelease: Readonly<Record<string, number>> = { bookworm: 36, trixie: 41 };
const glibcMinorOfPrebuiltWasmBindgen = 38;

it("the wasm toolchain image runs the prebuilt wasm-bindgen for arm64", (): void => {
  const stage = /^FROM rust:\S+-(?<release>[a-z]+) AS wasm-toolchain$/m.exec(
    readFileSync("Dockerfile", "utf8"),
  );
  const glibcMinor = glibcMinorOfDebianRelease[stage?.groups?.release ?? ""];
  expect(glibcMinor).toBeGreaterThanOrEqual(glibcMinorOfPrebuiltWasmBindgen);
});
