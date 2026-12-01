import type {
  HTMLDataV1,
  ITagData,
  IAttributeData,
  IReference,
} from "vscode-html-languageservice";

type Tag = ITagData;
type Attribute = IAttributeData;
type Description = Tag["description"];
type Reference = IReference;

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
  valueSets: ReadonlyMap<string, string[]>,
): string {
  const values = attribute.valueSet
    ? valueSets.get(attribute.valueSet)
    : undefined;

  if (!values?.length) {
    return "AttributeValue";
  }

  const literals = values.map((value) => JSON.stringify(value));

  return `LiteralUnion<${literals.join(" | ")}> | true`;
}

function renderAttribute(
  attribute: Attribute,
  valueSets: ReadonlyMap<string, string[]>,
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
  valueSets: ReadonlyMap<string, string[]>,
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

export function createDeclarationText(data: HTMLDataV1): string {
  const valueSets = new Map<string, string[]>(
    (data.valueSets ?? []).map((set): [string, string[]] => [
      set.name,
      set.values.map((value) => value.name),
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

export type AttributeValue = string | true;

// Provides literal completions without restricting arbitrary strings.
export type LiteralUnion<T extends string> = T | (string & Record<never, never>);

export interface HTMLAttributes {
${indent(globals, 4)}
}

export interface IntrinsicElements {
${indent(elements, 4)}
}
`;

  return source;
}
