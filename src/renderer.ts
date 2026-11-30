import { Children } from "./jsx_runtime.ts";
import { Child, AttributeValue } from "./node.ts";
import { DOMHost, DomMeta } from "./dom.ts";
import { Branch, Reconciler } from "@miyauci/tree-reconciler";

export class Renderer {
  #reconciler: Reconciler;
  #metas: WeakMap<Branch, DomMeta>;

  constructor(container: ParentNode, document?: Document) {
    const metas = new WeakMap<Branch, DomMeta>();

    if (!document && container.ownerDocument) {
      document = container.ownerDocument;
    }

    if (!document)
      throw new Error(
        "The container has no associated Document. An explicit Document is required.",
      );

    this.#metas = metas;
    this.#reconciler = new Reconciler(new DOMHost(document, container, metas));
  }

  render(children: Children): void {
    const next = Branch.of(
      createKey({ type: Type.Container }),
      toBranches(children, this.#metas),
    );
    this.#metas.set(next, { type: "container" });

    this.#reconciler.update(next);
  }

  clear(): void {
    this.#reconciler.clear();
  }
}

function toBranches(
  children: Children,
  map: WeakMap<Branch, DomMeta>,
): Branch[] {
  if (Array.isArray(children))
    return children.flatMap((c) => toBranches(c, map));

  return [toBranch(children, map)];
}

function toBranch(child: Child, map: WeakMap<Branch, DomMeta>): Branch {
  if (typeof child === "string") {
    const branch = Branch.of(createKey({ type: Type.Text }));

    map.set(branch, { type: "text", properties: { data: child } });

    return branch;
  }

  const branch = Branch.of(
    createKey({ type: Type.Element, tag: child.type, key: child.key }),
    toBranches(child.children, map),
  );

  const attrs = normalizeAttrs(child.attrs);

  map.set(branch, {
    type: "element",
    tagName: child.type,
    attrs,
    ref: child.ref,
    properties: child.properties,
  });

  return branch;
}

function normalizeAttrs(
  attrs: Record<string, AttributeValue>,
): Record<string, string> {
  return Object.entries(attrs).reduce<Record<string, string>>(
    (acc, [key, value]) => {
      if (typeof value === "string") {
        acc[key] = value;
        return acc;
      }

      if (value === true) {
        acc[key] = "";
        return acc;
      }

      return acc;
    },
    {},
  );
}

const enum Type {
  Container,
  Element,
  Text,
}

type T =
  | { type: Type.Container }
  | { type: Type.Element; tag: string; key: string | null }
  | { type: Type.Text };

function createKey(t: T): string {
  switch (t.type) {
    case Type.Container: {
      return "@root";
    }
    case Type.Element: {
      const keyExpr = t.key === null ? "" : `#${t.key}`;

      return `@element:${t.tag}` + keyExpr;
    }
    case Type.Text: {
      return "@text";
    }
  }
}
