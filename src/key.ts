export class KeyFactory {
  readonly #identifier: Identifier;

  readonly container = "@root";
  readonly text = "@text";

  constructor(identifier: Identifier = new Identifier()) {
    this.#identifier = identifier;
  }

  element(
    namespace: string,
    tag: string,
    key: string | null,
    ref: Element | null,
  ): string {
    return JSON.stringify([
      namespace,
      tag,
      key,
      ref === null ? null : this.#identifier.of(ref),
    ]);
  }
}

export class Identifier {
  readonly #ids = new WeakMap<WeakKey, string>();

  #next = 0;

  of(target: WeakKey): string {
    let id = this.#ids.get(target);

    if (id === undefined) {
      id = (this.#next++).toString();
      this.#ids.set(target, id);
    }

    return id;
  }
}
