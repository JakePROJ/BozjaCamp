/**
 * On iPhones, Safari and the Home Screen app do not share data. Someone who set up in Safari
 * would have to start again, so the app is added to the Home Screen first.
 */
export function shouldInstallFirst(): boolean {
  const isIPhoneOrIPad =
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    // iPads describe themselves as Macs, but no Mac has a touchscreen.
    (navigator.userAgent.includes('Macintosh') && navigator.maxTouchPoints > 1);
  const isOnHomeScreen = 'standalone' in navigator && navigator.standalone === true;
  return isIPhoneOrIPad && !isOnHomeScreen;
}
