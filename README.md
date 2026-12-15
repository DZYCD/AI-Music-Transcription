# AI Music Transcription

戴上耳机，把 AI 从录音里听写的钢琴谱和作曲家公开的钢琴声部放在一起听。收录不同曲目、不同模型的独立尝试，保留每次实验的原始答案、可编辑乐谱和对照数据。

**[打开曲目档案](https://dzycd.github.io/AI-Music-Transcription/)**　·　[直接进入双谱播放器](https://dzycd.github.io/AI-Music-Transcription/piano-history/model/gpt-6.3-astra/Piano-History-Spectrum.html)　·　[逐小节对照报告](https://dzycd.github.io/AI-Music-Transcription/piano-history/model/gpt-6.3-astra/Piano-History-Report.html)

[![Piano History 封面，音乐厅里的管风琴与三角钢琴](./piano-history/model/gpt-6.3-astra/Piano-History-Cover.jpg)](https://dzycd.github.io/AI-Music-Transcription/)

## 第一首 · Piano History

削除（Sakuzyo）在 Diverse System 的《AD:PIANO X》里，用不到十分钟写了从巴洛克到 Artcore 的钢琴史。最后，他把自己的名字写进了这段历史。我们也从这首作品开始，记录 AI 能从一段复杂的音乐里听出什么。

| 曲目 | 模型 / 版本 | 改编谱 | 作曲家钢琴谱 | 对完整原曲 | 对原谱回放 |
| --- | --- | ---: | ---: | ---: | ---: |
| [Piano History](./piano-history/model/gpt-6.3-astra/) | [gpt-6.3-astra](https://dzycd.github.io/AI-Music-Transcription/?song=piano-history&model=gpt-6.3-astra) | 323 小节 | 481 小节 | 68.33% | 73.76% |

这两个百分比都表示**全曲频谱相似度**。它们不能解释为弹对了多少个音。模型名称使用本次项目的版本标签。

## 怎么听

进入播放器后按播放键。初次加载约 **55.8 MB**，谱页、插画与音轨均内嵌在 HTML 中。首页不会提前下载它。建议使用桌面版 Chrome 或 Edge，戴立体声耳机并关闭系统的单声道合并。

| 按键 | 声音 | 默认混音 |
| --- | --- | --- |
| 1 | 专辑原曲 | 30%，保留立体声 |
| 2 | gpt-6.3-astra 的钢琴改编 | 100%，左声道 |
| 3 | 削除公开钢琴谱的合成回放 | 80%，右声道 |

点任一小节即可同步定位两份谱。空格播放或暂停，左右方向键换小节。可以单独调整音量、降速、循环整章或章内乐句。点章节画面上的展开按钮，可浏览十幅画作和致敬名单。

试试直接跳到 [莫扎特](https://dzycd.github.io/AI-Music-Transcription/piano-history/model/gpt-6.3-astra/Piano-History-Spectrum.html#bar=13)、[德彪西](https://dzycd.github.io/AI-Music-Transcription/piano-history/model/gpt-6.3-astra/Piano-History-Spectrum.html#bar=148)、[爵士](https://dzycd.github.io/AI-Music-Transcription/piano-history/model/gpt-6.3-astra/Piano-History-Spectrum.html#bar=270)或 [Me in the 2020s](https://dzycd.github.io/AI-Music-Transcription/piano-history/model/gpt-6.3-astra/Piano-History-Spectrum.html#bar=294)。

## 实验过程与局限

1. **先听写。** 以完整录音为输入，辅助工具提取起音、音高、力度和节奏候选，再按乐句整理速度、左右手与声部。部分弦乐和电子音色由钢琴承担。独立版本完成后保留原有音符与演奏数据。
2. **再对照。** 解析作曲家公开的钢琴声部 PDF，按原曲时间重建回放。两边的小节划分不同，用时间重叠区间比较。原谱第 380–395 小节的节奏斜线按和弦标记补配，滑奏、装饰音、踏板和自由速度处存在近似。回放来自软件合成，非官方 MIDI 或录音分轨。
3. **单独计分。** 在混音前将录音起点对齐，原曲去掉 485 毫秒前导。以 200 毫秒 Hann 窗、30 毫秒步长，在 55–4200 Hz 的 152 个对数频带上计算频谱余弦相似度，按相对 RMS 加权。双方均静音的帧不计，单边静音计零。全曲按有效帧汇总，排除谱后余响。改变播放音量不会改变分数。
4. **怎样理解差异。** 完整原曲包含管弦乐和电子声部，两版钢琴回放则使用同一采样。前者混入了编曲选择，后者更容易因音色接近而得到高分。若只考察听写，可以另做一轮实验，直接以原谱渲染的纯钢琴音频为输入，封存结果后再比对。

## 文件与离线使用

[版本文件目录](./piano-history/model/gpt-6.3-astra/)包含播放器、PDF、MIDI、MusicXML、两份钢琴音频、逐小节数据、章节插画和离线包。**仓库不含视频**，最终离线包也已重新打包。下载 HTML 后可直接在浏览器打开。若 GitHub 网页无法预览大文件，请使用上方的 Pages 链接或下载原文件。

## 新增曲目或模型

站点由静态文件组成，发布源为 main 分支根目录。目录约定如下。

```text
index.html             曲目档案
catalog.js             所有曲目及模型版本的登记表
site.js / site.css     路由、交互和样式
<曲目 ID>/model/<模型 ID>/
  README.md
  <播放器>.html
  <报告>.html
  pdf/  art/  data/  archives/
```

- 新曲目建立独立的曲目 ID，在 [catalog.js](./catalog.js) 追加一个对象，包含 id、title、artist、album、description 和 models。
- 同曲的新模型只需建立一个同级版本目录，再向该曲目的 models 数组添加对象。至少提供 id、label、player，建议填写 image、bytes、report、facts、files、chapters 和 notes。文件路径均相对版本目录。
- 章节字段依次为罗马编号、中文名、年代、英文名、左谱小节号、播放器起点秒数、缩略图。播放器需支持 `#bar=小节号` 才使用章节直达。未提供章节时首页自动隐藏章节栏。
- 分享链接格式为 `?song=曲目ID&model=模型ID`。新增时保留旧版本路径。提交前在仓库根目录运行 `python -m http.server 8000`，检查首页、资源下载、初始播放、章节跳转和手机布局。

## 来源与署名

- 作曲及公开琴谱：削除 / Sakuzyo。[作曲家钢琴谱](https://sakuzyo.com/Piano_History_Piano_A4.pdf) · [曲风说明](https://x.com/sakuzyo_skz/status/2047259718071320909)
- 原曲及发行：Diverse System，[Piano History](https://diversesystem.bandcamp.com/track/piano-history) · [AD:PIANO X](https://adpx.diverse.jp/)
- 章内定位参考[听众整理的时间轴](https://www.bilibili.com/video/BV1xFZcBsEpo/#reply300395025616)，播放起点按录音调整。
- 钢琴音源：[Salamander Grand Piano V3](https://archive.org/details/SalamanderGrandPianoV3)，Alexander Holm，[CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)。采样经过变调、包络处理、混合与混响。
- 封面和章节场景为本项目生成的插画。音乐、录音及作曲家谱面归各自权利人所有。仓库未对第三方作品授予再利用许可。

