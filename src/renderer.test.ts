import { afterEach, beforeEach, describe, expect, it } from "bun:test";
import { JSDOM } from "jsdom";
import { Renderer } from "./renderer.ts";
import type { JSX } from "./jsx_runtime.ts";

describe("new Renderer", () => {
  let dom: JSDOM;
  let parent: HTMLDivElement;

  beforeEach(() => {
    dom = new JSDOM("<!doctype html>");
    parent = dom.window.document.createElement("div");
  });

  afterEach(() => {
    dom.window.close();
  });

  describe("initial render", () => {
    it("renders a string", () => {
      const root = new Renderer(parent);

      root.render("Hello");

      expect(parent.childNodes).toHaveLength(1);
      expect(parent.childNodes[0].nodeType).toBe(dom.window.Node.TEXT_NODE);
      expect(parent.childNodes[0].textContent).toBe("Hello");
    });

    it("renders an empty array", () => {
      const root = new Renderer(parent);

      root.render([]);

      expect(parent.childNodes).toHaveLength(0);
    });

    it("renders an array of strings", () => {
      const root = new Renderer(parent);

      root.render(["Hello", "World"]);

      expect(parent.childNodes).toHaveLength(2);
      expect(parent.childNodes[0].textContent).toBe("Hello");
      expect(parent.childNodes[1].textContent).toBe("World");
    });

    it("renders an empty element", () => {
      const root = new Renderer(parent);

      root.render({
        type: "div",
        attributes: {},
        properties: {},
        children: [],
        key: null,
        ref: null,
      });

      expect(parent.childNodes).toHaveLength(1);
      expect((parent.childNodes[0] as Element).tagName).toBe("DIV");
    });

    it("renders an element with text", () => {
      const root = new Renderer(parent);

      root.render({
        type: "div",
        attributes: {},
        properties: {},
        children: ["Hello"],
        key: null,
        ref: null,
      });

      const element = parent.childNodes[0] as Element;

      expect(element.tagName).toBe("DIV");
      expect(element.childNodes).toHaveLength(1);
      expect(element.childNodes[0].textContent).toBe("Hello");
    });

    it("renders nested elements", () => {
      const root = new Renderer(parent);

      root.render({
        type: "div",
        attributes: {},
        properties: {},
        children: [
          {
            type: "span",
            attributes: {},
            properties: {},
            children: ["Hello"],
            key: null,
            ref: null,
          },
        ],
        key: null,
        ref: null,
      });

      const div = parent.childNodes[0] as Element;
      const span = div.childNodes[0] as Element;

      expect(div.tagName).toBe("DIV");
      expect(span.tagName).toBe("SPAN");
      expect(span.textContent).toBe("Hello");
    });

    it("renders mixed children", () => {
      const root = new Renderer(parent);

      root.render([
        {
          type: "span",
          attributes: {},
          properties: {},
          children: ["A"],
          key: null,
          ref: null,
        },
        "B",
        {
          type: "p",
          attributes: {},
          properties: {},
          children: ["C"],
          key: null,
          ref: null,
        },
      ]);

      expect(parent.childNodes).toHaveLength(3);
      expect((parent.childNodes[0] as Element).tagName).toBe("SPAN");
      expect(parent.childNodes[1].textContent).toBe("B");
      expect((parent.childNodes[2] as Element).tagName).toBe("P");
    });

    it("renders attributes", () => {
      const root = new Renderer(parent);

      root.render({
        type: "div",
        attributes: { id: "container", class: "test" },
        properties: {},
        children: [],
        key: null,
        ref: null,
      });

      const element = parent.childNodes[0] as Element;

      expect(element.getAttribute("id")).toBe("container");
      expect(element.getAttribute("class")).toBe("test");
    });

    it("renders DOM properties", () => {
      const root = new Renderer(parent);

      root.render({
        type: "input",
        attributes: {},
        properties: { value: "Hello", disabled: true },
        children: [],
        key: null,
        ref: null,
      });

      const input = parent.childNodes[0] as HTMLInputElement;

      expect(input.value).toBe("Hello");
      expect(input.disabled).toBe(true);
    });
  });

  describe("updates", () => {
    it("updates text", () => {
      const root = new Renderer(parent);

      root.render("Hello");
      root.render("World");

      expect(parent.childNodes).toHaveLength(1);
      expect(parent.childNodes[0].textContent).toBe("World");
    });

    it("updates attributes", () => {
      const root = new Renderer(parent);

      root.render({
        type: "div",
        attributes: { id: "before" },
        properties: {},
        children: [],
        key: null,
        ref: null,
      });

      root.render({
        type: "div",
        attributes: { id: "after" },
        properties: {},
        children: [],
        key: null,
        ref: null,
      });

      expect((parent.childNodes[0] as Element).getAttribute("id")).toBe(
        "after",
      );
    });

    it("removes attributes", () => {
      const root = new Renderer(parent);

      root.render({
        type: "div",
        attributes: { id: "container" },
        properties: {},
        children: [],
        key: null,
        ref: null,
      });

      root.render({
        type: "div",
        attributes: {},
        properties: {},
        children: [],
        key: null,
        ref: null,
      });

      expect((parent.childNodes[0] as Element).hasAttribute("id")).toBe(false);
    });

    it("updates DOM properties", () => {
      const root = new Renderer(parent);

      root.render({
        type: "input",
        attributes: {},
        properties: { value: "before" },
        children: [],
        key: null,
        ref: null,
      });

      root.render({
        type: "input",
        attributes: {},
        properties: { value: "after" },
        children: [],
        key: null,
        ref: null,
      });

      expect((parent.childNodes[0] as HTMLInputElement).value).toBe("after");
    });

    it("adds children", () => {
      const root = new Renderer(parent);

      root.render({
        type: "div",
        attributes: {},
        properties: {},
        children: ["A"],
        key: null,
        ref: null,
      });

      root.render({
        type: "div",
        attributes: {},
        properties: {},
        children: ["A", "B"],
        key: null,
        ref: null,
      });

      expect(parent.childNodes[0].childNodes).toHaveLength(2);
      expect(parent.childNodes[0].textContent).toBe("AB");
    });

    it("removes children", () => {
      const root = new Renderer(parent);

      root.render({
        type: "div",
        attributes: {},
        properties: {},
        children: ["A", "B"],
        key: null,
        ref: null,
      });

      root.render({
        type: "div",
        attributes: {},
        properties: {},
        children: ["A"],
        key: null,
        ref: null,
      });

      expect(parent.childNodes[0].childNodes).toHaveLength(1);
      expect(parent.childNodes[0].textContent).toBe("A");
    });

    it("replaces an element", () => {
      const root = new Renderer(parent);

      root.render({
        type: "span",
        attributes: {},
        properties: {},
        children: [],
        key: null,
        ref: null,
      });

      root.render({
        type: "p",
        attributes: {},
        properties: {},
        children: [],
        key: null,
        ref: null,
      });

      expect(parent.childNodes).toHaveLength(1);
      expect((parent.childNodes[0] as Element).tagName).toBe("P");
    });

    it("replaces a string with an element", () => {
      const root = new Renderer(parent);

      root.render("Hello");
      root.render({
        type: "div",
        attributes: {},
        properties: {},
        children: [],
        key: null,
        ref: null,
      });

      expect(parent.childNodes).toHaveLength(1);
      expect((parent.childNodes[0] as Element).tagName).toBe("DIV");
    });

    it("replaces an element with a string", () => {
      const root = new Renderer(parent);

      root.render({
        type: "div",
        attributes: {},
        properties: {},
        children: [],
        key: null,
        ref: null,
      });

      root.render("Hello");

      expect(parent.childNodes).toHaveLength(1);
      expect(parent.childNodes[0].nodeType).toBe(dom.window.Node.TEXT_NODE);
      expect(parent.childNodes[0].textContent).toBe("Hello");
    });

    it("updates nested elements", () => {
      const root = new Renderer(parent);

      root.render({
        type: "div",
        attributes: {},
        properties: {},
        children: [
          {
            type: "span",
            attributes: {},
            properties: {},
            children: ["Before"],
            key: null,
            ref: null,
          },
        ],
        key: null,
        ref: null,
      });

      root.render({
        type: "div",
        attributes: {},
        properties: {},
        children: [
          {
            type: "span",
            attributes: {},
            properties: {},
            children: ["After"],
            key: null,
            ref: null,
          },
        ],
        key: null,
        ref: null,
      });

      expect(parent.childNodes[0].textContent).toBe("After");
    });

    it("handles consecutive renders", () => {
      const root = new Renderer(parent);

      root.render("A");
      root.render("B");
      root.render("C");

      expect(parent.childNodes).toHaveLength(1);
      expect(parent.childNodes[0].textContent).toBe("C");
    });

    it("handles rendering the same content", () => {
      const root = new Renderer(parent);

      const element: JSX.Element = {
        type: "div",
        attributes: { id: "container" },
        properties: {},
        children: ["Hello"],
        key: null,
        ref: null,
      };

      root.render(element);
      root.render(element);

      expect(parent.childNodes).toHaveLength(1);
      expect(parent.childNodes[0].textContent).toBe("Hello");
    });
  });

  describe("additional structure", () => {
    it("updates multiple root children", () => {
      const root = new Renderer(parent);

      root.render(["A", "B"]);

      root.render(["A", "C", "D"]);

      expect(parent.childNodes).toHaveLength(3);
      expect(parent.childNodes[0].textContent).toBe("A");
      expect(parent.childNodes[1].textContent).toBe("C");
      expect(parent.childNodes[2].textContent).toBe("D");
    });

    it("removes all root children", () => {
      const root = new Renderer(parent);

      root.render(["A", "B"]);
      root.render([]);

      expect(parent.childNodes).toHaveLength(0);
    });

    it("adds nested elements", () => {
      const root = new Renderer(parent);

      root.render({
        type: "div",
        attributes: {},
        properties: {},
        children: [
          {
            type: "span",
            attributes: {},
            properties: {},
            children: ["A"],
            key: null,
            ref: null,
          },
        ],
        key: null,
        ref: null,
      });

      root.render({
        type: "div",
        attributes: {},
        properties: {},
        children: [
          {
            type: "span",
            attributes: {},
            properties: {},
            children: ["A"],
            key: null,
            ref: null,
          },
          {
            type: "p",
            attributes: {},
            properties: {},
            children: ["B"],
            key: null,
            ref: null,
          },
        ],
        key: null,
        ref: null,
      });

      const div = parent.firstElementChild!;

      expect(div.children).toHaveLength(2);
      expect(div.children[0].tagName).toBe("SPAN");
      expect(div.children[1].tagName).toBe("P");
    });

    it("removes nested elements", () => {
      const root = new Renderer(parent);

      root.render({
        type: "div",
        attributes: {},
        properties: {},
        children: [
          {
            type: "span",
            attributes: {},
            properties: {},
            children: ["A"],
            key: null,
            ref: null,
          },
          {
            type: "p",
            attributes: {},
            properties: {},
            children: ["B"],
            key: null,
            ref: null,
          },
        ],
        key: null,
        ref: null,
      });

      root.render({
        type: "div",
        attributes: {},
        properties: {},
        children: [
          {
            type: "span",
            attributes: {},
            properties: {},
            children: ["A"],
            key: null,
            ref: null,
          },
        ],
        key: null,
        ref: null,
      });

      const div = parent.firstElementChild!;

      expect(div.children).toHaveLength(1);
      expect(div.children[0].tagName).toBe("SPAN");
    });

    it("preserves element identity when updating the same element", () => {
      const root = new Renderer(parent);

      root.render({
        type: "div",
        attributes: {},
        properties: {},
        children: ["Before"],
        key: null,
        ref: null,
      });

      const element = parent.firstElementChild;

      root.render({
        type: "div",
        attributes: {},
        properties: {},
        children: ["After"],
        key: null,
        ref: null,
      });

      expect(parent.firstElementChild).toBe(element);
      expect(parent.firstElementChild?.textContent).toBe("After");
    });

    it("replaces a nested element", () => {
      const root = new Renderer(parent);

      root.render({
        type: "div",
        attributes: {},
        properties: {},
        children: [
          {
            type: "span",
            attributes: {},
            properties: {},
            children: ["A"],
            key: null,
            ref: null,
          },
        ],
        key: null,
        ref: null,
      });

      root.render({
        type: "div",
        attributes: {},
        properties: {},
        children: [
          {
            type: "p",
            attributes: {},
            properties: {},
            children: ["B"],
            key: null,
            ref: null,
          },
        ],
        key: null,
        ref: null,
      });

      const div = parent.firstElementChild!;

      expect(div.children).toHaveLength(1);
      expect(div.children[0].tagName).toBe("P");
      expect(div.textContent).toBe("B");
    });
  });

  describe("additional attributes", () => {
    it("removes only missing attributes", () => {
      const root = new Renderer(parent);

      root.render({
        type: "div",
        attributes: {
          id: "container",
          title: "before",
          class: "test",
        },
        properties: {},
        children: [],
        key: null,
        ref: null,
      });

      root.render({
        type: "div",
        attributes: {
          id: "container",
          class: "test",
        },
        properties: {},
        children: [],
        key: null,
        ref: null,
      });

      const element = parent.firstElementChild!;

      expect(element.getAttribute("id")).toBe("container");
      expect(element.getAttribute("class")).toBe("test");
      expect(element.hasAttribute("title")).toBe(false);
    });

    it("updates one attribute while preserving the others", () => {
      const root = new Renderer(parent);

      root.render({
        type: "div",
        attributes: {
          id: "before",
          title: "description",
          class: "test",
        },
        properties: {},
        children: [],
        key: null,
        ref: null,
      });

      root.render({
        type: "div",
        attributes: {
          id: "after",
          title: "description",
          class: "test",
        },
        properties: {},
        children: [],
        key: null,
        ref: null,
      });

      const element = parent.firstElementChild!;

      expect(element.getAttribute("id")).toBe("after");
      expect(element.getAttribute("title")).toBe("description");
      expect(element.getAttribute("class")).toBe("test");
    });
  });

  describe("additional DOM properties", () => {
    it("preserves object references", () => {
      const root = new Renderer(parent);
      const value = {
        nested: {
          count: 1,
        },
      };

      root.render({
        type: "div",
        attributes: {},
        properties: { value },
        children: [],
        key: null,
        ref: null,
      });

      const element = parent.firstElementChild as HTMLDivElement & {
        value: typeof value;
      };

      expect(element.value).toBe(value);
      expect(element.value.nested).toBe(value.nested);
    });

    it("preserves array references", () => {
      const root = new Renderer(parent);
      const value = [1, 2, 3];

      root.render({
        type: "div",
        attributes: {},
        properties: { value },
        children: [],
        key: null,
        ref: null,
      });

      const element = parent.firstElementChild as HTMLDivElement & {
        value: typeof value;
      };

      expect(element.value).toBe(value);
    });

    it("preserves function references", () => {
      const root = new Renderer(parent);
      const handler = () => {};

      root.render({
        type: "div",
        attributes: {},
        properties: { handler },
        children: [],
        key: null,
        ref: null,
      });

      const element = parent.firstElementChild as HTMLDivElement & {
        handler: typeof handler;
      };

      expect(element.handler).toBe(handler);
    });

    it("updates an object reference", () => {
      const root = new Renderer(parent);
      const before = { count: 1 };
      const after = { count: 2 };

      root.render({
        type: "div",
        attributes: {},
        properties: { value: before },
        children: [],
        key: null,
        ref: null,
      });

      root.render({
        type: "div",
        attributes: {},
        properties: { value: after },
        children: [],
        key: null,
        ref: null,
      });

      const element = parent.firstElementChild as HTMLDivElement & {
        value: typeof after;
      };

      expect(element.value).toBe(after);
      expect(element.value).not.toBe(before);
    });

    it("preserves an unchanged object reference across renders", () => {
      const root = new Renderer(parent);
      const value = { count: 1 };

      root.render({
        type: "div",
        attributes: {},
        properties: { value },
        children: [],
        key: null,
        ref: null,
      });

      root.render({
        type: "div",
        attributes: {},
        properties: { value },
        children: [],
        key: null,
        ref: null,
      });

      const element = parent.firstElementChild as HTMLDivElement & {
        value: typeof value;
      };

      expect(element.value).toBe(value);
    });

    it("removes a DOM property", () => {
      const root = new Renderer(parent);
      const value = { count: 1 };

      root.render({
        type: "div",
        attributes: {},
        properties: { customValue: value },
        children: [],
        key: null,
        ref: null,
      });

      const element = parent.firstElementChild as HTMLDivElement & {
        customValue: typeof value;
      };

      expect(element.customValue).toBe(value);

      root.render({
        type: "div",
        attributes: {},
        properties: {},
        children: [],
        key: null,
        ref: null,
      });

      expect(element.customValue).toBeNull();
    });

    it("removes only missing properties", () => {
      const root = new Renderer(parent);
      const value = { count: 1 };
      const handler = () => {};

      root.render({
        type: "div",
        attributes: {},
        properties: {
          value,
          handler,
        },
        children: [],
        key: null,
        ref: null,
      });

      root.render({
        type: "div",
        attributes: {},
        properties: {
          value,
        },
        children: [],
        key: null,
        ref: null,
      });

      const element = parent.firstElementChild as HTMLDivElement & {
        value?: typeof value;
        handler?: typeof handler;
      };

      expect(element.value).toBe(value);
      expect(element.handler).toBeNull();
    });
  });

  it("preserves element identity when reordering keyed elements", () => {
    const root = new Renderer(parent);

    root.render([
      {
        type: "div",
        attributes: { id: "a" },
        properties: {},
        children: ["A"],
        key: "a",
        ref: null,
      },
      {
        type: "div",
        attributes: { id: "b" },
        properties: {},
        children: ["B"],
        key: "b",
        ref: null,
      },
    ]);

    const a = parent.children[0];
    const b = parent.children[1];

    root.render([
      {
        type: "div",
        attributes: { id: "b" },
        properties: {},
        children: ["B"],
        key: "b",
        ref: null,
      },
      {
        type: "div",
        attributes: { id: "a" },
        properties: {},
        children: ["A"],
        key: "a",
        ref: null,
      },
    ]);

    expect(parent.children[0]).toBe(b);
    expect(parent.children[1]).toBe(a);
  });
});
