# Free Single-Cut Jigsaw Puzzle SVG Templates

A clean, MIT-licensed starter pack of **8 laser-ready single-cut SVG jigsaw puzzle templates and outer boundary outlines** (`60 × 60 mm` 2×2 laser kerf calibration test card, 36-piece hexagon, 12, 24, 48, and 100-piece interlocking grids, circular 9-piece puzzle, and closed heart silhouette).

- **Browse & download templates online:** [Free Jigsaw Puzzle SVG Templates](https://jigsawdesigner.com/en/free-puzzle-svg-templates)
- **Why single-cut shared paths stop double-burning:** [Single-Cut Jigsaw Puzzle SVG Guide](https://jigsawdesigner.com/en/single-cut-laser-jigsaw-svg-guide)
- **Wood & acrylic tab-neck & kerf reference tables:** [Wooden & Acrylic Laser Puzzle Tab Kerf Guide](https://jigsawdesigner.com/en/wooden-acrylic-puzzle-tab-kerf-guide)
- **Piece count & rows × columns sizing chart:** [Puzzle Piece Count & Grid Size Guide](https://jigsawdesigner.com/en/puzzle-piece-count-grid-size-calculator-guide)
- **Design custom shapes & Bézier slot profiles on Mac, iPad & iPhone:** [JigsawDesigner — Shaped Silhouette Puzzle Maker & SVG Editor](https://jigsawdesigner.com/en/shaped-silhouette-jigsaw-puzzle-maker)

---

## Included SVG Templates (`templates/`)

| File | Grid / Shape | Physical Size (`1 unit = 1 mm`) | SVG Layers / Groups |
| --- | --- | --- | --- |
| `2x2-laser-kerf-calibration-test-v1.svg` | 2 × 2 Kerf Test Card (4 pieces) | 60 × 60 mm active area | `#internal-cutlines` (`#1A66CC`) + `#outer-boundary` (`#111827`) |
| `blank-puzzle-12-piece-v1.svg` | 4 × 3 (12 pieces) | 200 × 150 mm | `#internal-cutlines` (`#1A66CC`) + `#outer-boundary` (`#111827`) |
| `blank-puzzle-24-piece-v1.svg` | 6 × 4 (24 pieces) | 240 × 160 mm | `#internal-cutlines` (`#1A66CC`) + `#outer-boundary` (`#111827`) |
| `36-piece-hexagon-single-cut-v1.svg` | Flat-Top Hexagon (36 pieces) | 208 × 180 mm hexagon | `#internal-cutlines` (`#1A66CC`) + `#outer-boundary` (`#111827`) |
| `blank-puzzle-48-piece-v1.svg` | 8 × 6 (48 pieces) | 320 × 240 mm | `#internal-cutlines` (`#1A66CC`) + `#outer-boundary` (`#111827`) |
| `blank-puzzle-100-piece-v1.svg` | 10 × 10 (100 pieces) | 300 × 300 mm | `#internal-cutlines` (`#1A66CC`) + `#outer-boundary` (`#111827`) |
| `circle-puzzle-outline-v1.svg` | Circular (9 pieces) | 192 mm diameter | `#internal-cutlines` (`#1A66CC`) + `#outer-boundary` (`#111827`) |
| `heart-puzzle-outline-v1.svg` | Closed heart silhouette | 220 × 200 mm canvas | `#outer-boundary` (`#111827`, closed import outline for custom generation) |

---

## Why Single-Cut Shared Paths Matter for Laser Cutting

Naive jigsaw puzzle files export each piece as a separate closed polygon, causing every shared seam to be cut **twice**. On 3 mm birch plywood, basswood, or acrylic, double-cutting widens the kerf, chars edges, and leaves loose, rattling puzzle pieces.

Every interlocking template in `templates/` uses **single-cut cubic Bézier paths** split into two clean color-coded groups so LightBurn, xTool Creative Space, Glowforge, and Illustrator/Inkscape can assign cut order automatically:

1. **Cut `#internal-cutlines` (`#1A66CC`) FIRST** while the outer sheet remains locked in place.
2. **Cut `#outer-boundary` (`#111827`) LAST** so pieces never shift during interior cuts.
3. **Run a 2 × 2 kerf test** on scrap stock before cutting a full 48-piece or 100-piece sheet.

Need custom animal/heart/logo outlines, reusable open-path Bézier slot profiles, or direct anchor/handle editing at up to 3200% zoom with clean SVG export? Try [JigsawDesigner](https://jigsawdesigner.com/en/jigsaw-dieline-generator) on Mac, iPad, or iPhone (free download with 5 free puzzle generations).

---

## Automated Verification

Verify all 8 SVG files locally with zero dependencies:

```bash
node scripts/verify_svgs.mjs
```

---

## International Summaries / 国际摘要

- **Deutsch (`de`):** Kostenlose Single-Cut **Puzzle Vorlage** SVG-Dateien (12, 24, 48, 100 Teile + Kreis & Herz) mit getrennten Schnittgruppen für Lasercutter — ohne doppeltes Verbrennen der Kanten. Weitere Vorlagen & **Puzzle Generator**: [jigsawdesigner.com/de/free-puzzle-svg-templates](https://jigsawdesigner.com/de/free-puzzle-svg-templates)
- **日本語 (`ja`):** レーザー加工・クラフト向けの無料シングルカット **ジグソーパズル テンプレート** SVG 集（12・24・48・100ピース＋円形・ハート）。外周と内部カット線を色分け済み。[jigsawdesigner.com/ja/free-puzzle-svg-templates](https://jigsawdesigner.com/ja/free-puzzle-svg-templates)
- **简体中文 (`zh-Hans`):** 免费开源单线（Single-Cut）激光切割拼图 SVG 刀模模板包（12 / 24 / 48 / 100 片矩形 + 圆形 + 心形外轮廓），内外切割路径已分层防重切烧焦：[jigsawdesigner.com/zh-Hans/free-puzzle-svg-templates](https://jigsawdesigner.com/zh-Hans/free-puzzle-svg-templates)

---

## License

MIT — free to download, cut, modify, and share in craft, woodworking, laser-cutting, and classroom projects. Maintained by [JigsawDesigner](https://jigsawdesigner.com/en).
