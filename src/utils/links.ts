/**
 * Placeholder-aware link handling. Any value that is not a real URL
 * (e.g. "GITHUB_URL") renders as an inert element instead of a broken link.
 */
export const isPlaceholder = (value: string): boolean =>
!/^(https?:\/\/|mailto:|tel:|\/)/.test(value.trim());

export const externalLinkProps = (url: string) =>
isPlaceholder(url) ?
{
  role: 'link' as const,
  'aria-disabled': true as const,
  title: 'Link not configured yet',
  tabIndex: -1
} :
{
  href: url,
  target: '_blank' as const,
  rel: 'noreferrer noopener'
};