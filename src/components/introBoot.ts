// This tiny pre-paint check leaves the HTML visible if scripts or storage are blocked.
export const introBoot = `
  try {
    if (location.pathname === '/' && !location.hash &&
        !matchMedia('(prefers-reduced-motion: reduce)').matches &&
        !sessionStorage.getItem('propert.intro') && Element.prototype.animate) {
      document.documentElement.dataset.intro = 'start';
      window.setTimeout(() => {
        if (document.documentElement.dataset.intro === 'start')
          delete document.documentElement.dataset.intro;
      }, 3000);
    }
  } catch {}
`;
