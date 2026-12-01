import { Children } from "./jsx_runtime.ts";
import { Child, AttributeValue } from "./node.ts";
import { DOMHost, DomMeta } from "./dom.ts";
import { Branch, Reconciler } from "@miyauci/tree-reconciler";

const keyManager = {
  container: "@root",
  text: "@text",
  element: (ns: string, tag: string, key: string | null): string => {
    const keyExpr = key === null ? "" : `#${key}`;

    return `@element:${tag}:${ns}` + keyExpr;
  },
};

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
      keyManager.container,
      toBranches(children, this.#metas, null),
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
  namespace: string | null,
): Branch[] {
  if (Array.isArray(children))
    return children.flatMap((c) => toBranches(c, map, namespace));

  return [toBranch(children, map, namespace)];
}

const enum Namespace {
  Svg = "http://www.w3.org/2000/svg",
  Math = "http://www.w3.org/1998/Math/MathML",
  XHtml = "http://www.w3.org/1999/xhtml",
}

const SVG_HTML_POINTS = new Set(["foreignObject", "desc", "title"]);
const MATH_HTML_POINTS = new Set(["mi", "mo", "mn", "ms", "mtext"]);

function toBranch(
  child: Child,
  map: WeakMap<Branch, DomMeta>,
  namespace: string | null,
): Branch {
  if (typeof child === "string") {
    const branch = Branch.of(keyManager.text);

    map.set(branch, { type: "text", properties: { data: child } });

    return branch;
  }

  let currentNs = namespace ?? Namespace.XHtml;

  if (currentNs === Namespace.XHtml) {
    if (child.type === "svg") currentNs = Namespace.Svg;
    else if (child.type === "math") currentNs = Namespace.Math;
  }

  // https://html.spec.whatwg.org/multipage/parsing.html#special
  const childNs =
    (currentNs === Namespace.Svg && SVG_HTML_POINTS.has(child.type)) ||
    (currentNs === Namespace.Math && MATH_HTML_POINTS.has(child.type))
      ? Namespace.XHtml
      : currentNs;

  const branch = Branch.of(
    keyManager.element(currentNs, child.type, child.key),
    toBranches(child.children, map, childNs),
  );

  const attrs = normalizeAttrs(child.attrs);

  map.set(branch, {
    type: "element",
    tagName: child.type,
    attrs,
    ref: child.ref,
    properties: child.properties,
    namespace: currentNs,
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
