// src/ssr-polyfills.ts
const g = globalThis as any;

if (typeof g.window === 'undefined') {
  g.window = {
    navigator: { userAgent: 'SSR', maxTouchPoints: 0 },
    screen: { width: 0, height: 0 },
    matchMedia: () => ({ matches: false, addListener: () => {}, removeListener: () => {} }),
    addEventListener: () => {},
    removeEventListener: () => {},
    TouchEvent: undefined,
    ResizeObserver: undefined,
    document: undefined,
  };
}

function makeStyleStub() {
  return {
    setProperty: () => {},
    removeProperty: () => {},
  };
}

function makeClassListStub() {
  return {
    add: () => {},
    remove: () => {},
    toggle: () => {},
    contains: () => false,
  };
}

if (typeof g.document === 'undefined') {
  g.document = {
    documentElement: { scrollTop: 0, style: makeStyleStub(), classList: makeClassListStub() },
    body: { scrollTop: 0, style: makeStyleStub(), classList: makeClassListStub() },
    getElementById: () => null,
    querySelector: () => null,
    createElement: () => ({ style: makeStyleStub(), classList: makeClassListStub() }),
  } as any;
}

if (typeof g.ResizeObserver === 'undefined') {
  g.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
}
