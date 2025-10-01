import { readFileSync } from "node:fs";
import { join } from "node:path";

import { getTestFiles } from "tests/common";
import { it, describe, expect } from "vitest";

import { extract } from "@/Extract";

describe("service Extract", () => {
  it.each(getTestFiles())("extract(%j)", async (_fileName, file) => {
    expect.assertions(1);

    const entryKey = file.name.slice(0, -7);
    const entries = extract(
      readFileSync(join(file.parentPath, file.name)),
      entryKey,
    );

    await expect(entries).toMatchFileSnapshot(`fixtures/${file.name}.snap`);
  });
});
