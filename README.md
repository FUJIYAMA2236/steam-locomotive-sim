# 蒸気機関車シミュレータ

ブラウザで動く、3Dの蒸気機関車シミュレータ。11機種を8つのカメラで運転・鑑賞できます。Three.js r128 と WebAudio を使い、模型も音もすべてプログラムで作っています。

| ファイル | 内容 |
| --- | --- |
| `steam-sim-index.html` | アプリ本体（**編集するのはこれ**） |
| `cloudflare-pages/index.html` | 公開用。本体と同じ内容のコピー |
| `蒸気機関車シミュレータ 仕様書.md` | 仕様、設計の理由、TODO |
| `wrangler.jsonc` | Cloudflare への公開設定 |
| `CLAUDE.md` | 作業の決まりごと（Claude Code が自動で読む） |
| `tools/` | 検査用の道具 |

## 動かす

```
python -m http.server 8765 --bind 127.0.0.1
```

ブラウザで http://localhost:8765/steam-sim-index.html を開く。three.js とフォントを読み込むので、ネット接続が必要です。
