export function CodeBlock(code) {
  const safe = code
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

  return `<pre class="code-block"><code>${safe}</code></pre>`;
}
