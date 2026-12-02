import type {
  HTMLDataV1,
  ITagData,
  IAttributeData,
  IReference,
} from "vscode-html-languageservice";
import * as prettier from "prettier";

type Tag = ITagData;
type Attribute = IAttributeData;
type Description = Tag["description"];
type Reference = IReference;

interface AttributeValue {
  name: string;
  description?: string;
}

function descriptionOf(description: Description): string {
  if (typeof description === "string") {
    return description;
  }

  return description?.value ?? "";
}

function docComment(
  description: Description,
  references: readonly Reference[] = [],
): string {
  const lines = descriptionOf(description)
    .replaceAll("*/", "*\\/")
    .split(/\r?\n/);

  for (const reference of references) {
    lines.push(``);
    lines.push(`[${reference.name}](${reference.url})`);
  }

  if (lines.every((line) => !line.trim())) {
    return "";
  }

  return ["/**", ...lines.map((line) => ` * ${line}`), " */"].join("\n");
}

function uniqueByName<T extends { name: string }>(
  items: readonly T[] = [],
): T[] {
  return [...new Map(items.map((item) => [item.name, item])).values()];
}

function attributeType(
  attribute: Attribute,
  valueSets: ReadonlyMap<string, AttributeValue[]>,
): string {
  const values = attribute.valueSet
    ? valueSets.get(attribute.valueSet)
    : undefined;

  if (!values?.length) {
    return "AttributeValue";
  }

  const literals = values.map((value) => {
    if (value.description === undefined) return JSON.stringify(value.name);

    const doc = docComment(value.description);
    const literal = JSON.stringify(value.name);

    const block = ["", doc, literal].join("\n");

    return indent(block, 4);
  });

  return `AttributeValue<${literals.join(" | ")}>`;
}

function renderAttribute(
  attribute: Attribute,
  valueSets: ReadonlyMap<string, AttributeValue[]>,
): string {
  const doc = docComment(attribute.description, attribute.references);

  return [
    doc,
    `${JSON.stringify(attribute.name)}?: ${attributeType(attribute, valueSets)};`,
  ]
    .filter(Boolean)
    .join("\n");
}

function renderElement(
  tag: Tag,
  globalAttributeNames: ReadonlySet<string>,
  valueSets: ReadonlyMap<string, AttributeValue[]>,
): string {
  const attributes = uniqueByName(tag.attributes).filter(
    (attribute) => !globalAttributeNames.has(attribute.name),
  );

  const doc = docComment(tag.description, tag.references);

  const properties = attributes
    .map((attr) => renderAttribute(attr, valueSets))
    .join("\n\n");

  const type = properties
    ? `HTMLAttributes & {\n${indent(properties)}\n}`
    : "HTMLAttributes";

  return [doc, `${JSON.stringify(tag.name)}: ${type};`]
    .filter(Boolean)
    .join("\n");
}

function indent(source: string, spaces = 4): string {
  const prefix = " ".repeat(spaces);

  return source
    .split("\n")
    .map((line) => prefix + line)
    .join("\n");
}

export async function createDeclarationText(data: HTMLDataV1): Promise<string> {
  const valueSets = new Map<string, AttributeValue[]>(
    (data.valueSets ?? []).map((set): [string, AttributeValue[]] => [
      set.name,
      set.values.map((value) => ({
        name: value.name,
        description:
          typeof value.description === "string"
            ? value.description
            : value.description?.value,
      })),
    ]),
  );

  const globalAttributes = uniqueByName(data.globalAttributes ?? []);
  const globalAttributeNames = new Set(
    globalAttributes.map((attribute) => attribute.name),
  );
  const elements = uniqueByName(data.tags ?? [])
    .map((tag) => renderElement(tag, globalAttributeNames, valueSets))
    .join("\n\n");

  const globals = globalAttributes
    .map((attr) => renderAttribute(attr, valueSets))
    .join("\n\n");

  const source = `// Generated from vscode-custom-data.
// Do not edit manually.

export type AttributeValue<T extends string = string> = T | true | (string & Record<never, never>);

export interface HTMLAttributes {
${indent(globals, 4)}
}

export interface IntrinsicElements {
${indent(elements, 4)}
}
`;

  const formatted = await prettier.format(source, {
    parser: "typescript",
  });

  return formatted;
}
