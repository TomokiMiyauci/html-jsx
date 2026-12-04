import { describe, it, expectTypeOf } from "bun:test";
import type { OmitMethod, OmitReadonly } from "./util.d.ts";

describe("OmitMethod", () => {
  it("omits method properties", () => {
    interface Input {
      name: string;
      count: number;
      getName(): string;
      reset: () => void;
    }

    type Actual = OmitMethod<Input>;

    expectTypeOf<Actual>().toEqualTypeOf<{
      name: string;
      count: number;
    }>();
  });

  it("preserves non-method function values only when not callable", () => {
    interface Input {
      name: string;
      callback: (() => void) | undefined;
    }

    type Actual = OmitMethod<Input>;

    expectTypeOf<Actual>().toEqualTypeOf<{
      name: string;
      callback: (() => void) | undefined;
    }>();
  });
});

describe("OmitReadonly", () => {
  it("omits readonly properties", () => {
    interface Input {
      readonly id: string;
      name: string;
      count: number;
    }

    type Actual = OmitReadonly<Input>;

    expectTypeOf<Actual>().toEqualTypeOf<{
      name: string;
      count: number;
    }>();
  });

  it("preserves mutable properties", () => {
    interface Input {
      readonly id: string;
      name: string;
      count: number;
    }

    type Actual = OmitReadonly<Input>;

    expectTypeOf<Actual>().toEqualTypeOf<{
      name: string;
      count: number;
    }>();

    expectTypeOf<Actual["name"]>().toBeString();
    expectTypeOf<Actual["count"]>().toBeNumber();
  });

  it("preserves optional mutable properties", () => {
    interface Input {
      readonly id: string;
      name?: string;
      count?: number;
    }

    type Actual = OmitReadonly<Input>;

    expectTypeOf<Actual>().toEqualTypeOf<{
      name?: string;
      count?: number;
    }>();
  });

  it("handles an empty result", () => {
    interface Input {
      readonly id: string;
      readonly name: string;
    }

    type Actual = OmitReadonly<Input>;

    expectTypeOf<Actual>().toEqualTypeOf<{}>();
  });
});
