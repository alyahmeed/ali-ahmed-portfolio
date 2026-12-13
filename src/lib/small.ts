/**
 * The 720px copy of an image in public/assets (made next to it as `<name>-sm.webp`).
 * Used on phones and for small tiles; the lightbox and desktop cards keep the original.
 */
export const small = (src: string) => src.replace(/\.(jpe?g|png|webp)$/i, '-sm.webp')

/** Phones get the small copy whatever their pixel density (it is about 2x for a full-width card). */
export const PHONE = '(max-width: 760px)'
