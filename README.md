# html-jsx

[![JSR](https://jsr.io/badges/@miyauci/html-jsx)](https://jsr.io/@miyauci/html-jsx)

HTML-compliant JSX semantics.

## Background

`html-jsx` provides a standalone view layer using JSX.

It adopts web-standard semantics instead of introducing framework-specific conventions, reducing cognitive overhead and allowing developers to work with familiar web platform concepts.

By keeping view definitions independent of component models, `html-jsx` makes them reusable across different frameworks and application architectures.

## Install

```bash
npx jsr add @miyauci/html-jsx
```

## Usage

### Configure TypeScript

Configure TypeScript to use the JSX runtime and its type definitions.

```jsonc
// tsconfig.json
{
  "compilerOptions": {
    "jsx": "react-jsx",
    "jsxImportSource": "@miyauci/html-jsx",
  },
}
```

### Define JSX

Write JSX templates using standard HTML elements and attributes. Use `$`-prefixed attributes to bind DOM properties.

```tsx
declare const handleInput: (event: Event) => void;
declare const currentValue: string;

const view = (
  <main class="container">
    <h1>Hello, world!</h1>
    <input $value={currentValue} $oninput={handleInput} />
  </main>
);
```

#### Use Existing Element Instances

Use `$:ref` to associate an existing element instance with a JSX element.

```tsx
declare const el: HTMLInputElement;

const view = <input $:ref={el} />;
```

### Render to DOM

Create a renderer for the target container and render the VNode.

```tsx
import { Renderer } from "@miyauci/html-jsx";

declare const container: ParentNode;
const renderer = new Renderer(container);

const view = <div>Hello, world!</div>;
renderer.render(view);
```

## Documentation

- [JSX](./docs/jsx.md)

## License

[MIT](LICENSE)
