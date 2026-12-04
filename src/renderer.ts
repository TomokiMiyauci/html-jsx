import { Children, Child } from "./node.ts";
import { DOMHost, DomMeta } from "./host.ts";
import { KeyFactory } from "./key.ts";
import { Branch, Reconciler } from "@miyauci/tree-reconciler";

/**
 * Renders and updates a view inside a DOM container.
 */
export class Renderer {
  readonly #reconciler: Reconciler;
  readonly #metas: WeakMap<Branch, DomMeta>;
  readonly #keyFactory = new KeyFactory();

  /**
   * Creates a renderer for the specified container.
   *
   * @param container The DOM container to render into.
   * @param document The document used to create DOM nodes. Defaults to the container's owner document.
   * @throws {Error} If no document is available from the container and none is provided.
   */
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

    const host = new DOMHost(document, container, metas);
    this.#reconciler = new Reconciler(host);
  }

  /**
   * Renders the given children into the container.
   *
   * Subsequent calls update the existing DOM to match the new children.
   *
   * @param children The children to render.
   */
  render(children: Children): void {
    const next = Branch.of(
      this.#keyFactory.container,
      toBranches(children, this.#metas, null, this.#keyFactory),
    );
    this.#metas.set(next, { type: "container" });

    this.#reconciler.update(next);
  }

  /**
   * Removes all rendered content from the container.
   */
  clear(): void {
    this.#reconciler.clear();
  }
}

function toBranches(
  children: Children,
  map: WeakMap<Branch, DomMeta>,
  namespace: string | null,
  keyFactory: KeyFactory,
): Branch[] {
  if (Array.isArray(children)) {
    return children.map((c) => toBranch(c, map, namespace, keyFactory));
  }

  return [toBranch(children, map, namespace, keyFactory)];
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
  keyFactory: KeyFactory,
): Branch {
  if (typeof child === "string") {
    const branch = Branch.of(keyFactory.text);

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
    keyFactory.element(currentNs, child.type, child.key, child.ref),
    toBranches(child.children, map, childNs, keyFactory),
  );

  map.set(branch, {
    type: "element",
    tagName: child.type,
    attrs: child.attributes,
    ref: child.ref,
    properties: child.properties,
    namespace: currentNs,
  });

  return branch;
}
