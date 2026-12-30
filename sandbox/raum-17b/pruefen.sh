#!/bin/zsh
# Typprüfung nur für diese Probe
cd ${0:A:h}/../.. && npx tsc --noEmit --jsx react-jsx --skipLibCheck --target es2022 --module esnext --moduleResolution bundler --strict --resolveJsonModule --esModuleInterop sandbox/raum-17b/index.tsx
