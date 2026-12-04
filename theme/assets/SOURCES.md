# Where these files come from

Every file here was downloaded from legacy *Discover Baroque Art* on 2026-10-20. The site
keeps its own copy of its chrome (story museumwithnofrontiers/inventory-app#2233, decision D7):
nothing is served from the legacy site or from `images.museumwnf.org`.

## Used by the site

| File | Legacy URL | sha256 | Used in |
|---|---|---|---|
| `public/favicon.ico` (served as is, so it lives in `public/`, not here) | https://baroqueart.museumwnf.org/favicon.ico | `35ee0786acc6fd844652b764fc5f58be3c664ce299c70a754b40f5d8a89c7496` | `index.html` |
| `logo_bar_en.png` | https://baroqueart.museumwnf.org/images/logo_bar_en.png | `1f17bace0ca1e67d9b222d051787dfefe5396598fe10e603df2a807cc97fa308` | the header (`src/dataset.config.js`, `standalone.logo`) |
| `banner.jpg` | https://baroqueart.museumwnf.org/images/banner.jpg | `e191f371359dd4016f8bdcee137636a640f39144d4232867a5011c6330ef2283` | the home page's banner (`src/dataset.config.js`) |
| `next_arrow.png` (downloaded 2026-11-02) | https://baroqueart.museumwnf.org/images/next_arrow.png | `e76f547aad69e9b966f4811561e3cf691c9d5d53da0e3027be9a94d2b9977c72` | the item sheet's arrows (`theme/tokens.css`) |
| `back_arrow.png` (downloaded 2026-11-02) | https://baroqueart.museumwnf.org/images/back_arrow.png | `6df49624eb37ca1a6e8c20a4defaf1a772c75bd4ee835447a84dc8822496f9be` | the item sheet's way back (`theme/tokens.css`) |
| `white_next_arrow.png` (downloaded 2026-11-02) | https://baroqueart.museumwnf.org/images/white_next_arrow.png | `7de5d208969344945227ed0cadd07ef73397dadb0b344f4af4542ca42505e860` | the Related Content column's arrows (`theme/tokens.css`) |
| `fontawesome-webfont.woff2` (from the legacy code snapshot, 2026-11-03; byte-identical to Islamic Art's copy) | https://baroqueart.museumwnf.org/fonts/fontawesome-webfont.woff2 | `3c4a1bb7ce3234407184f0d80cc4dec075e4ad616b44dcc5778e1cfb1bc24019` | the phone glyph of a monument's Contact Details (`src/views/ContactDetails.vue`) |
| `select.png` (downloaded 2026-11-02) | https://baroqueart.museumwnf.org/images/select.png | `e372df9b8949d509dd6eac8054c944d59ff89e0146049184febf52cd2dbb42be` | the results page's date lists (`theme/tokens.css`) |
| `download_white.png` (downloaded 2026-11-02) | https://baroqueart.museumwnf.org/images/download_white.png | `83fc5164181bfaa66ff641f7fd05d6b1865c8f6d0e9801e8ac722090fd1533f7` | the column's Download (`theme/tokens.css`) |
| `white_back_arrow.png` (downloaded 2026-11-02) | https://baroqueart.museumwnf.org/images/white_back_arrow.png | `318a61bd87e0902b900cb3273e897040161b39ca35003cedbdeeebe395973a10` | the partner lists' way back (`theme/tokens.css`) |
| `white_down_arrow.png` (downloaded 2026-11-02) | https://baroqueart.museumwnf.org/images/white_down_arrow.png | `aae774c6a447b2888e1e7730a736147b2b8cbe890d28a23e83b13ed4eeb77088` | the partner lists' bands (`theme/tokens.css`) |
| `hcr_header.gif` (downloaded 2026-11-02) | https://baroqueart.museumwnf.org/images/hcr_header.gif | `0df2e67becc58502ba88c59ce04cb480d521d1aac0060b76483de8ed5c995c62` | the item's timeline window's band (`theme/tokens.css`) |
| `hcr_timeline_dash.gif` (downloaded 2026-11-02) | https://baroqueart.museumwnf.org/images/hcr_timeline_dash.gif | `de1cd3bc40c794e870a23dd752537b981540b8604a816f4fd0a8a83a98d272ec` | its years' dashed rule (`theme/tokens.css`) |
| `banner_inside.jpg` | https://baroqueart.museumwnf.org/images/banner_inside.jpg | `c04d8d84750a80aa7af15644f2a08656c9d5c03de1e41f2797e2b124e2a643d8` | every other page's banner (`src/dataset.config.js`) |
| `random_image/DBA_new/1.jpg` … `75.jpg` (75 files) | https://baroqueart.museumwnf.org/random_image/DBA_new/<n>.jpg (copied from the legacy checkout; the live files are identical, checked 2026-10-21) | `1.jpg`: `c4651066283e07dcce7ba8d7940df660b7ae7f4627e8b02cc10c4b140b220c56` | today's highlight on the home page (`standalone.home.highlight.pictures`) |

## Kept for the legacy layout (not used yet)

These belong to parts of legacy's layout the site does not have yet: the print header, the
partners and timeline boxes, the Virtual Exhibitions area and the Sponsors page.

| File | Legacy URL | sha256 | Legacy use |
|---|---|---|---|
| `logo_print.gif` | https://baroqueart.museumwnf.org/images/logo_print.gif | `d41dcb290764beb9f74a6bc4a2d5f9c642286a6e9694b1ba892b1119e5160fe8` | the logo printed on every inner page (`standalone.logo.print`) |
| `partner_bg.jpg` | https://baroqueart.museumwnf.org/images/partner_bg.jpg | `9229a0cf0b90da8f4fc84333a4ded54f99fdeba45b505535e786e4170c4c76f4` | the picture box of the Partners page |
| `hcr_header.gif` | https://baroqueart.museumwnf.org/images/hcr_header.gif | `0df2e67becc58502ba88c59ce04cb480d521d1aac0060b76483de8ed5c995c62` | the header of the timeline box |
| `exhibitions/bg.jpg` | https://baroqueart.museumwnf.org/exhibitions/BAR/images/bg.jpg | `be6647f38b5c49cf52d57309fd149c30dc20c9ea4da158f764fbc7f3f5d62fff` | the Virtual Exhibitions background |
| `exhibitions/bg_fading_left.gif` | https://baroqueart.museumwnf.org/exhibitions/BAR/images/bg_fading_left.gif | `88b4d1f6a1b9cb9c25c8e49ecc6ee08a68537572ad3f5fbec55e5de603b729c8` | its left edge |
| `exhibitions/bg_fading_right.gif` | https://baroqueart.museumwnf.org/exhibitions/BAR/images/bg_fading_right.gif | `fc199117a164caced00b6135f4a21ed177c8368d3995e5fa9014b98aec99f24e` | its right edge |
| `exhibitions/logo_en.gif` | https://baroqueart.museumwnf.org/exhibitions/BAR/images/logo_en.gif | `25bb385084d4d65b2ae7092255b84ed9961e9d06c02f04c5ded8245086376bc9` | the Virtual Exhibitions logo, English |
| `exhibitions/logo_de.gif` | https://baroqueart.museumwnf.org/exhibitions/BAR/images/logo_de.gif | `bfcf3b946012932f7a8af6ae10023f2f67f9ed77741bfa00a61efa819a14e8ed` | German |
| `exhibitions/logo_fr.gif` | https://baroqueart.museumwnf.org/exhibitions/BAR/images/logo_fr.gif | `5d539afe88fbe75815619d9808180b3333d78d512e5deae37483833f4480c1fe` | French |
| `exhibitions/logo_it.gif` | https://baroqueart.museumwnf.org/exhibitions/BAR/images/logo_it.gif | `cd1609d5b2b93de1a7177a3b4457d5a501bb63b7536cc1f4361c9b0b663da467` | Italian |
| `exhibitions/logo_pt.gif` | https://baroqueart.museumwnf.org/exhibitions/BAR/images/logo_pt.gif | `456ffca8d409048def8730811a03d76c52e49ac2f9c7a9528dd5489c6ddf5723` | Portuguese |
| `exhibitions/logo_es.gif` | https://baroqueart.museumwnf.org/exhibitions/BAR/images/logo_es.gif | `da4f8d434cd3a0cb3649f0ecc53d7824e85dced87628e3d5da6ab416e126e5bd` | Spanish |
| `exhibitions/logo_ar.gif` | https://baroqueart.museumwnf.org/exhibitions/BAR/images/logo_ar.gif | `dffc44f00d5488d21dafac73e4b41887b420ea9a8822a61d816142b50f0f33cd` | Arabic |
| `exhibitions/9e8b4feb-4136-5c7e-9fb9-a6267e9aa01a.jpg` | https://baroqueart.museumwnf.org/exhibitions/BAR/images/item_43.jpg | `43da725461a131fece133e6725d3bcae61d48cd20e00252bd69dbb0c494cd6f2` | an exhibition's picture, shown while the pointer is on its name |
| `exhibitions/fb21ee03-874b-5ba1-95d5-bde929f2762d.jpg` | https://baroqueart.museumwnf.org/exhibitions/BAR/images/item_44.jpg | `9505e51cdc27c85776c9dfbe695410dea4c3451770fe6608df437ee51dc8149f` | 〃 |
| `exhibitions/504a47df-11ce-5a98-8680-243fd198e8df.jpg` | https://baroqueart.museumwnf.org/exhibitions/BAR/images/item_45.jpg | `6ce9c74e18f20e06d98d647be983adc61e417f5a41801881d8ea7219349fed22` | 〃 |
| `exhibitions/7b1abeea-6930-5264-b1ee-9c77bec1e5b9.jpg` | https://baroqueart.museumwnf.org/exhibitions/BAR/images/item_46.jpg | `d0cee3fae89cfbf57100939e8717d584aa3f52b84f1735d27f644ca6a2ede925` | 〃 |
| `exhibitions/a11fa453-837e-50e2-84b1-9f53c842227b.jpg` | https://baroqueart.museumwnf.org/exhibitions/BAR/images/item_47.jpg | `e50824b2054009d3fe1cd3abec66081fbc982aa9158c34cf35c970f0fc275c78` | 〃 |
| `exhibitions/92811773-7d90-5bec-90f3-f22c45c8cc29.jpg` | https://baroqueart.museumwnf.org/exhibitions/BAR/images/item_48.jpg | `7feb3d65a269eabd3fc9d17facfc83d2700b3fde872873a843e95954ed8d3a08` | 〃 |
| `exhibitions/75f28465-8738-554e-af5d-f6804a9c2802.jpg` | https://baroqueart.museumwnf.org/exhibitions/BAR/images/item_50.jpg | `196698a1b2e58169b3aacdc56c3feca587933729d76db3b6822cca4f6c5b975a` | 〃 |
| `exhibitions/371247bc-5f01-5a23-98c8-7d4ce55b2551.jpg` | https://baroqueart.museumwnf.org/exhibitions/BAR/images/item_51.jpg | `4c76835133cdc6681f8b38829633a85d9d04df77b73b2674fa01bee6922ce6e6` | 〃 |
| `sponsors/34.jpg` | https://images.museumwnf.org/full/sponsors/34.jpg | `e46908a55189b937247d9b3bd13524ced0482ea9c408216abb45b0eeb1e82b46` | the Sponsors page (`atrium_sponsor_detail.php?id=BAR&flg=local`), once its rows are extracted |
| `sponsors/35.jpg` | https://images.museumwnf.org/full/sponsors/35.jpg | `6eb6099f58bf7259bd3c55adbde5e221273c72e5b520d8ec4da6932dd4b132d1` | 〃 |
| `sponsors/36.jpg` | https://images.museumwnf.org/full/sponsors/36.jpg | `b25cc924ba96c18bc63ee0f1e52880b6fe44d6d326f4d036e6fad7fc2c39b337` | 〃 |
| `sponsors/38.jpg` | https://images.museumwnf.org/full/sponsors/38.jpg | `1cc9f568fc773704ce5ed73f0990fc1d3251dcc4991f09f4826a8294b03d7015` | 〃 |
| `sponsors/40.jpg` | https://images.museumwnf.org/full/sponsors/40.jpg | `e4de3b3a45effeacf7868cfcf21ac5b94db50930e729933e3f5ea77303c4d448` | 〃 |
| `sponsors/44.jpg` | https://images.museumwnf.org/full/sponsors/44.jpg | `c310790b36c23380eab18ee086c7988061d23264597d8ebc4c6b673f7c1c6d5d` | 〃 |
| `sponsors/45.jpg` | https://images.museumwnf.org/full/sponsors/45.jpg | `1f7abfba93ca9e9d4fe2551980783113c1c96505a2411eb550f11b85c74fcff2` | 〃 |
| `sponsors/46.jpg` | https://images.museumwnf.org/full/sponsors/46.jpg | `cb8f99d9341ee7a935834f7992bc589e63555fc9e134fd0b539d204f94904db9` | 〃 |
| `sponsors/47.jpg` | https://images.museumwnf.org/full/sponsors/47.jpg | `ec335442924184262bf0e7466c6da77a8c1e9ce96780f59ae82ca58f5b06ec70` | 〃 |
| `sponsors/48.jpg` | https://images.museumwnf.org/full/sponsors/48.jpg | `92d75911caf5ab6fc856d23e2ef686aa39276b37988ba296f19dd6902d6898e2` | 〃 |
| `sponsors/49.jpg` | https://images.museumwnf.org/full/sponsors/49.jpg | `7e5ea041b1ab7e2dc7460b1118bf9427bd70316e6abc9be01b70a451d75fbaa1` | 〃 |
| `sponsors/50.jpg` | https://images.museumwnf.org/full/sponsors/50.jpg | `c031c77e0201f7e57d5d4bc379a3e7323a218b582953e642e7d8138a951e1567` | 〃 |
| `sponsors/51.jpg` | https://images.museumwnf.org/full/sponsors/51.jpg | `5108e471393ba4ada96df3eb4dc6d4ec1604570abc564911e55657aad1a35004` | 〃 |
| `sponsors/53.jpg` | https://images.museumwnf.org/full/sponsors/53.jpg | `76fbb8bfde0afe11bd502825c556de44cc3530543b4e7c140604a2b8df19df7f` | 〃 |
| `sponsors/54.jpg` | https://images.museumwnf.org/full/sponsors/54.jpg | `603b2950e63f873f4403baab7a4732ac65b3cb66fd2fbc9a10891d4076f03ba4` | 〃 |
| `sponsors/55.jpg` | https://images.museumwnf.org/full/sponsors/55.jpg | `e5a0784aca71763130fdf6bf5ff3a9a5fa449e68f595cb669b83fdd6d49c3ac6` | 〃 |

`logo_bar_ar.png` is byte-identical to `logo_bar_en.png`, so it is not kept twice. Legacy also
has `logo_print_fr.gif`, but its pages are English only, so they never show it. The Virtual
Exhibitions logo has no Czech, Hungarian, Croatian or Slovenian version on legacy (404).
