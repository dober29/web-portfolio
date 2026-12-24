import { useEffect } from 'react';

const sizes = {
  'sm': '576px',
  'md': '768px',
  'lg': '992px',
  'xl': '1200px',
  'xxl': '1400px'
};

const useRootElementSizing = (...props) => {
  const components = [];

  let i = 0;

  if (typeof props[0] === 'string') {
    components.push(`:root{font-size: ${props[0]}}`);
    i++;
  }

  for (; i < props.length; i += 2) {
    if (props[i] in sizes) {
      components.push(`@media screen and (min-width:${sizes[props[i]]}){:root{font-size:${props[i + 1]};}}`);
    }
  }

  return useEffect(() => {
    const headElement = document.documentElement.firstChild;

    const rootStyleChild = document.createElement('style');
    rootStyleChild.innerHTML = components.join('');

    headElement.appendChild(rootStyleChild);

    return () => {
      headElement.removeChild(rootStyleChild);
    };
  });
};

const useRootElementFont = (fontFamily, fontWeight = 400, fontStyle = 'normal') => {
  return useEffect(() => {
    const headElement = document.documentElement.firstChild;

    const rootStyleChild = document.createElement('style');
    rootStyleChild.innerHTML = `
      :root{
        --bs-body-font-family: ${fontFamily};
        --bs-body-font-weight: ${fontWeight};
        --font-family-body: ${fontFamily};
        font-family: ${fontFamily};
        font-weight: ${fontWeight};
        font-style: ${fontStyle}
      }`;

    headElement.appendChild(rootStyleChild);

    return () => {
      headElement.removeChild(rootStyleChild);
    };
  });
};

const useRootElementColor = (...props) => {
  const components = [];
  const rootColors = [];

  for (let i = 0; i < props.length; i += 2) {
    const name  = props[i];
    const color = props[i + 1];

    let shift = color[0] === '#' ? 1 : 0;

    const r = parseInt(color.substring(shift, shift + 2), 16);
    const g = parseInt(color.substring(shift + 2, shift + 4), 16);
    const b = parseInt(color.substring(shift + 4, shift + 6), 16);

    rootColors.push(`--bs-${name}:${color};--bs-${name}-rgb:${r}, ${g}, ${b};`);

    if (!(name === 'primary' || name === 'secondary')) {
      components.push(`.text-${name}{--bs-text-opacity: 1;color: rgba(var(--bs-${name}-rgb), var(--bs-text-opacity)) !important;}`);
      components.push(`.bg-${name}{--bs-bg-opacity: 1;background-color: rgba(var(--bs-${name}-rgb), var(--bs-bg-opacity)) !important;}`);
      components.push(`.btn-outline-${name}{--bs-btn-color: var(--bs-${name});--bs-btn-border-color: var(--bs-${name});--bs-btn-hover-color: var(--bs-primary);--bs-btn-hover-bg: var(--bs-${name});--bs-btn-hover-border-color: var(--bs-${name});--bs-btn-focus-shadow-rgb: 255, 152, 0;--bs-btn-active-color: var(--bs-primary);--bs-btn-active-bg: var(--bs-${name});--bs-btn-active-border-color: var(--bs-${name});--bs-btn-active-shadow: inset 0 3px 5px rgba(0, 0, 0, 0.125);--bs-btn-disabled-color: var(--bs-${name});--bs-btn-disabled-border-color: var(--bs-${name});}`)
    }
  }

  components.push(`:root{${rootColors.join('')}}`);

  return useEffect(() => {
    const headElement = document.documentElement.firstChild;

    const rootStyleChild = document.createElement('style');
    rootStyleChild.innerHTML = components.join('');

    headElement.appendChild(rootStyleChild);

    return () => {
      headElement.removeChild(rootStyleChild);
    };
  });
};

export { useRootElementSizing, useRootElementFont, useRootElementColor };
