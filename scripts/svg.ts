import { createDeclarationText } from "./custom_data.ts";
import type { HTMLDataV1 } from "vscode-html-languageservice";
import json from "@michijs/vscode-svg/svg.json" with { type: "json" };

if (import.meta.main) {
  const source: string = createDeclarationText(json as HTMLDataV1);

  await Bun.write("./src/generated/svg.d.ts", source);
}
