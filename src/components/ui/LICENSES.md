# Third-party components in this folder

- `accordion.tsx`: shadcn/ui (https://github.com/shadcn-ui/ui), MIT License, Copyright (c) 2023 shadcn.
- `button.tsx`, `checkbox.tsx`, `dialog.tsx`, `field.tsx`, `input.tsx`, `label.tsx`, `navigation-menu.tsx`, `radio-group.tsx`, `separator.tsx`, `sheet.tsx`, `table.tsx`, `tabs.tsx`, `avatar.tsx`: shadcn/ui (https://github.com/shadcn-ui/ui), MIT License, Copyright (c) 2023 shadcn.
- `terminal.tsx`: Magic UI (https://github.com/magicuidesign/magicui), MIT License, Copyright (c) Magic UI.
- `../kibo-ui/snippet/index.tsx`: Kibo UI (https://github.com/haydenbleasel/kibo), MIT License, Copyright (c) Hayden Bleasel.
- `alert.tsx`, `badge.tsx`, `button-group.tsx`, `collapsible.tsx`, `tooltip.tsx`: shadcn/ui (https://github.com/shadcn-ui/ui), MIT License, Copyright (c) 2023 shadcn.
- `animated-beam.tsx`, `bento-grid.tsx`: Magic UI (https://github.com/magicuidesign/magicui), MIT License, Copyright (c) 2023 Magic UI.
- `../ai-elements/*`: Vercel AI Elements (https://github.com/vercel/ai-elements), Apache License 2.0, Copyright Vercel, Inc. The only change: the `@ts-expect-error` lines for tool states the installed AI SDK already has are removed.
- `../hyperblur/*` (hero-scroll-expand, features-live-tabs, how-sticky-scroll, showcase-cursor-preview, faq-section): Hyperblur (https://hyperblur.dev), MIT License, Copyright (c) Hyperblur. Restyled for the site's tokens and fed real content; markup and motion follow the originals.
- `../ballmac/*` (blocks/cta-1, animated-grid): Ballmac (https://ballmac.com), MIT License, Copyright (c) Ballmac. Restyled for the site's tokens.
- `../uiloft/integration-hub.tsx`: uiloft Integration Hub Bento (https://uiloft.dev), used in this finished site under the uiloft licence (not redistributed). Restyled for the site tokens with real integration logos.
- `item.tsx`: Launch UI (https://github.com/launch-ui/launch-ui), MIT License, Copyright (c) 2024 Mikolaj Dobrucki.

All are copied unchanged apart from the `cn` import path. The FAQ list in `src/components/sections/Faq.tsx` follows Launch UI's FAQ block (same MIT License) on top of `accordion.tsx`. The MIT License text:

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
