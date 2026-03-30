import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { parseObsidianLeadFile } from "@/src/lib/obsidian-lead-import";

const fixturePath = join(
  process.cwd(),
  "tests/fixtures/obsidian-uae-leads.md",
);

describe("obsidian lead import", () => {
  it("parses prioritized Obsidian lead rows into normalized leads", async () => {
    const markdown = await readFile(fixturePath, "utf8");

    const leads = parseObsidianLeadFile(markdown, fixturePath);

    expect(leads).toHaveLength(3);
    expect(leads[0]).toMatchObject({
      sourceType: "obsidian",
      sourcePath: fixturePath,
      company: "Example Gifts 1",
      website: "https://supplier1.example/",
      whatsapp: "+1 202 555 0101",
      score: 100,
      notes:
        "Sample lead for import testing.",
    });
  });

  it("keeps only the prioritized rows and ignores the other leads section", async () => {
    const markdown = await readFile(fixturePath, "utf8");

    const leads = parseObsidianLeadFile(markdown, fixturePath);

    expect(leads.map((lead) => lead.company)).not.toContain(
      "Example Gifts 4",
    );
  });
});
