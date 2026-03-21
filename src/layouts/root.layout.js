/**
 * @param {{ vars: Record<string, any>, children: string, scripts: string[], styles: string[] }} args
 */
export default function idolLayout ({ vars, children, scripts, styles }) {
  const title = vars?.title ?? "Georgia's 6th Birthday — Jungle Clue"

  const styleTags = (styles ?? [])
    .map(s => `<link rel="stylesheet" href="${s}" />`)
    .join('\n    ')

  const scriptTags = (scripts ?? [])
    .map(s => `<script type="module" src="${s}"></script>`)
    .join('\n    ')

  return /* html */`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  ${styleTags}
  ${scriptTags}
</head>
<body>
  <div class="scroll">
    ${children}
  </div>
</body>
</html>`
}
