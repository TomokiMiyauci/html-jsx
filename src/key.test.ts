import { describe, expect, it } from "bun:test";
import { Identifier, KeyFactory } from "./key.ts";

describe("Identifier", () => {
  it("assigns an identifier to a target", () => {
    const identifier = new Identifier();
    const target = {};

    expect(identifier.of(target)).toBe("0");
  });

  it("returns the same identifier for the same target", () => {
    const identifier = new Identifier();
    const target = {};

    expect(identifier.of(target)).toBe(identifier.of(target));
  });

  it("assigns different identifiers to different targets", () => {
    const identifier = new Identifier();

    expect(identifier.of({})).not.toBe(identifier.of({}));
  });

  it("assigns identifiers incrementally", () => {
    const identifier = new Identifier();

    expect(identifier.of({})).toBe("0");
    expect(identifier.of({})).toBe("1");
    expect(identifier.of({})).toBe("2");
  });
});

describe("KeyFactory", () => {
  it("provides root and text identifiers", () => {
    const factory = new KeyFactory();

    expect(factory.container).toBe("@root");
    expect(factory.text).toBe("@text");
  });

  it("creates an element key", () => {
    const factory = new KeyFactory();

    expect(factory.element("html", "div", null, null)).toBe(
      '["html","div",null,null]',
    );
  });

  it("includes the namespace, tag, and key", () => {
    const factory = new KeyFactory();

    expect(factory.element("svg", "circle", "item", null)).toBe(
      '["svg","circle","item",null]',
    );
  });

  it("uses the identifier of the ref", () => {
    const factory = new KeyFactory();
    const ref = {} as Element;

    expect(factory.element("html", "div", null, ref)).toBe(
      '["html","div",null,"0"]',
    );
  });

  it("uses the same identifier for the same ref", () => {
    const factory = new KeyFactory();
    const ref = {} as Element;

    const first = factory.element("html", "div", null, ref);
    const second = factory.element("html", "span", null, ref);

    expect(JSON.parse(first)[3]).toBe(JSON.parse(second)[3]);
  });

  it("uses different identifiers for different refs", () => {
    const factory = new KeyFactory();

    const first = factory.element("html", "div", null, {} as Element);
    const second = factory.element("html", "div", null, {} as Element);

    expect(first).not.toBe(second);
  });

  it("can share an identifier across factories", () => {
    const identifier = new Identifier();
    const first = new KeyFactory(identifier);
    const second = new KeyFactory(identifier);
    const ref = {} as Element;

    expect(first.element("html", "div", null, ref)).toBe(
      second.element("html", "div", null, ref),
    );
  });
});
