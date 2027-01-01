export function isValidExternalUrl(url: string | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  if (!trimmed || trimmed === '#') return false;
  return trimmed.startsWith('https://') || trimmed.startsWith('http://');
}
