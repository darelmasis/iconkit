import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { AddIcon, IconBase, ICON_STYLES } from "../dist/index.js";

test("IconBase renders SVG attributes and accessibility markup", () => {
  const markup = renderToStaticMarkup(
    createElement(IconBase, {
      viewBox: "0 0 24 24",
      size: 32,
      color: "rgb(1, 2, 3)",
      className: "test-icon",
      "aria-label": "Test icon",
      title: "Test title",
    }),
  );

  assert.match(markup, /width="32"/);
  assert.match(markup, /height="32"/);
  assert.match(markup, /color="rgb\(1, 2, 3\)"/);
  assert.match(markup, /class="test-icon"/);
  assert.match(markup, /role="img"/);
  assert.match(markup, /aria-label="Test icon"/);
  assert.match(markup, /<title>Test title<\/title>/);
});

test("IconBase is decorative when no accessible name is provided", () => {
  const markup = renderToStaticMarkup(
    createElement(IconBase, { viewBox: "0 0 24 24", html: "<path d=\"M0 0\"/>" }),
  );

  assert.match(markup, /aria-hidden="true"/);
  assert.doesNotMatch(markup, /role="img"/);
});

test("root and generated icon exports render", () => {
  const rootMarkup = renderToStaticMarkup(createElement(AddIcon, { size: 20 }));
  assert.match(rootMarkup, /<svg/);
  assert.match(rootMarkup, /width="20"/);
  assert.equal(ICON_STYLES.length, 17);
});

test("representative fixed-style export renders", async () => {
  const regular = await import("../dist/styles/generated/classic/regular.js");
  const icon = regular.AddIcon ?? regular.HomeIcon;
  assert.equal(typeof icon, "object");
  if (icon) {
    const markup = renderToStaticMarkup(createElement(icon, { size: 16 }));
    assert.match(markup, /<svg/);
  }
});
