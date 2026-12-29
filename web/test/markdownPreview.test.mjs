import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MarkdownPreview } from '../.test-dist/ui/MarkdownPreview.js';

test('MarkdownPreview renders strikethrough and horizontal rules', () => {
  const html = renderToStaticMarkup(
    createElement(MarkdownPreview, {
      text: 'Keep ~~old text~~ and **bold**.\n\n---\n\n***',
    }),
  );
  assert.ok(html.includes('<del>old text</del>'));
  assert.ok(html.includes('<strong>bold</strong>'));
  assert.equal((html.match(/<hr\s*\/?>/g) ?? []).length, 2);
});
