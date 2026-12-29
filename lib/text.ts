const DASHES: Array<[RegExp, string]> = [
  [/\u2014/g, ", "],
  [/\u2013/g, ", "],
  [/&mdash;/gi, ", "],
  [/&ndash;/gi, ", "],
  [/&#8212;/g, ", "],
  [/&#8211;/g, ", "],
];

function replaceDashes(value: string): string {
  return DASHES.reduce((text, [pattern, replacement]) => text.replace(pattern, replacement), value);
}

export function cleanText(value: string): string {
  return replaceDashes(value).replace(/ -- /g, ", ").replace(/--/g, ", ");
}

export function cleanHtml(value: string): string {
  return replaceDashes(value).replace(/ -- /g, ", ");
}
