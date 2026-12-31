// Shared helpers for the content scripts.
export const slugify = (s = '') =>
  s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f'’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// Plain text with [label](https://link) → safe HTML
export const inline = (s = '') =>
  esc(s).replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2">$1</a>')

// content/site.json body blocks → HTML
export const blocksToHtml = (blocks = []) =>
  blocks.map((b) =>
    b.h ? `<h2>${esc(b.h)}</h2>` : b.p ? `<p>${inline(b.p)}</p>` : `<ul>${b.ul.map((x) => `<li>${inline(x)}</li>`).join('')}</ul>`,
  ).join('')

// content/site.json body blocks → Contentful rich text
const text = (value) => ({ nodeType: 'text', value, marks: [], data: {} })
const node = (nodeType, content) => ({ nodeType, data: {}, content })
export const blocksToRichText = (blocks = []) =>
  node('document', blocks.map((b) =>
    b.h ? node('heading-2', [text(b.h)])
      : b.p ? node('paragraph', [text(b.p)])
        : node('unordered-list', b.ul.map((x) => node('list-item', [node('paragraph', [text(x)])]))),
  ))
