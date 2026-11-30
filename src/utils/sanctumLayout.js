/**
 * Computes unified responsive sanctum coordinates so the temple arch, halo,
 * particle reconstruction, final high-res Dada portrait, lotus pedestal,
 * diyas, and Gujarati typography align cleanly on every viewport without overlap.
 */
export function computeSanctumLayout(width, height, naturalWidth = 799, naturalHeight = 933) {
  const isMobile = width < 640
  const isTablet = width >= 640 && width < 1024
  const isShort = height < 720

  const topReserve = isMobile ? 54 : isShort ? 66 : 78
  const bottomReserve = isMobile ? 168 : isShort ? 138 : 162
  const availH = Math.max(240, height - topReserve - bottomReserve)

  const maxPortraitW = isMobile
    ? width * 0.84
    : isTablet
      ? Math.min(width * 0.56, 480)
      : Math.min(width * 0.44, 520)

  const maxPortraitH = Math.min(availH * 0.95, height * (isMobile ? 0.58 : 0.65))
  const scale = Math.min(maxPortraitW / naturalWidth, maxPortraitH / naturalHeight)

  const pw = Math.max(120, Math.round(naturalWidth * scale))
  const ph = Math.max(140, Math.round(naturalHeight * scale))
  const px = Math.round((width - pw) / 2)
  const py = Math.round(topReserve + (availH - ph) * (isMobile ? 0.5 : 0.42))

  // Dada's head/face center sits slightly above the geometric midpoint (~54% down).
  const cx = Math.round(px + pw * 0.52)
  const cy = Math.round(py + ph * 0.49)
  const haloSize = Math.round(Math.max(pw, ph) * 1.12)

  // Bottom visible vastra melts smoothly into the lotus pedestal around 89% of ph.
  const pedestalY = Math.round(py + ph * 0.895)

  return {
    width,
    height,
    isMobile,
    isTablet,
    isShort,
    px,
    py,
    pw,
    ph,
    cx,
    cy,
    haloSize,
    pedestalY,
    archWidth: Math.round(Math.min(width * (isMobile ? 0.94 : 0.76), Math.max(pw * 1.48, 560))),
    archTop: Math.max(16, Math.round(py - ph * 0.14)),
    archBottom: Math.round(pedestalY + 18)
  }
}
