export type TextSelection = { value: string; start: number; end: number };
export type TextEditResult = { value: string; start: number; end: number };

export function isSafeExternalUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

export function wrapBold(selection: TextSelection): TextEditResult {
  const selected = selection.value.slice(selection.start, selection.end) || "粗體文字";
  const next = `**${selected}**`;
  return { value: `${selection.value.slice(0, selection.start)}${next}${selection.value.slice(selection.end)}`, start: selection.start + 2, end: selection.start + 2 + selected.length };
}

export function insertSafeLink(selection: TextSelection, url: string): TextEditResult | null {
  if (!isSafeExternalUrl(url)) return null;
  const selected = selection.value.slice(selection.start, selection.end) || "連結文字";
  const next = `[${selected}](${url})`;
  return { value: `${selection.value.slice(0, selection.start)}${next}${selection.value.slice(selection.end)}`, start: selection.start + 1, end: selection.start + 1 + selected.length };
}
