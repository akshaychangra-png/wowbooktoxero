export function websiteDomain(value) {
  try {
    const input = value.trim();
    const url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(input) ? input : 'https://' + input);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password || !url.hostname.includes('.')) return null;
    return url.hostname;
  } catch {
    return null;
  }
}
