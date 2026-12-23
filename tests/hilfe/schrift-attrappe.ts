// Node kennt keine Browser-Schriften. Vor allem importieren, was src/brand/fonts lädt, dann lassen sich V2-Bausteine als Text zeichnen
Object.assign(globalThis, {FontFace: class { load() { return Promise.resolve(this); } }, document: {fonts: {add: () => undefined}}});
export {};
