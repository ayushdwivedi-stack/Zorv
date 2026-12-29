import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MarkdownPreview } from '../.test-dist/ui/MarkdownPreview.js';

test('MarkdownPreview renders GitHub-style task list items with disabled checkboxes', () => {
  const html = renderToStaticMarkup(
    createElement(MarkdownPreview, {
      text: '- [ ] Unchecked item\n- [x] Checked **done**\n- [X] Uppercase checked\n- Regular item',
    }),
  );
  assert.ok(html.includes('class="task-list-item"'));
  assert.equal((html.match(/type="checkbox"/g) ?? []).length, 3);
  assert.equal((html.match(/disabled=""/g) ?? []).length, 3);
  assert.equal((html.match(/checked=""/g) ?? []).length, 2);
  assert.ok(html.includes('<strong>done</strong>'));
  assert.ok(html.includes('<li>Regular item</li>'));
});
