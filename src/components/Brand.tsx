import { t } from "../lib/i18n";

/**
 * The Marshmail mark: the hexagon icon (public/icons/icon.svg) beside the name set in the brand
 * font (--font-brand). Sized in em, so the caller's font size scales both. The icon is 1.75x
 * the font size, like the Gmail header (M about 1.8x the wordmark size); the text takes the
 * caller's colour. The mark is symmetric, so the name is simply centred vertically on the icon
 * (items-center). The icon is decorative: the visible name is the accessible name.
 */
export function Brand({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-[0.35em] ${className}`}>
      <img src="/icons/icon.svg" alt="" aria-hidden="true" className="h-[1.75em] w-auto shrink-0" />
      <span className="font-brand leading-none font-bold tracking-[-0.02em]">{t.appName}</span>
    </span>
  );
}
