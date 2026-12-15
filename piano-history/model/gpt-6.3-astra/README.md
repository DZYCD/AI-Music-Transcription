# Piano History · gpt-6.3-astra

[曲库首页](https://dzycd.github.io/AI-Music-Transcription/)　/　[进入双谱对听](https://dzycd.github.io/AI-Music-Transcription/piano-history/model/gpt-6.3-astra/Piano-History-Spectrum.html)　/　[查看逐小节分析](https://dzycd.github.io/AI-Music-Transcription/piano-history/model/gpt-6.3-astra/Piano-History-Report.html)

作曲：削除 / Sakuzyo。原曲收录于 Diverse System《AD:PIANO X》。本目录记录同一份独立改编从最初的练习版到最终艺术版的过程。

| 使用场景 | 文件 |
| --- | --- |
| 最新艺术版，含 10 章、28 个定位点、双谱和三轨混音 | [单文件 HTML](./Piano-History-Spectrum.html) · [无视频离线包](./archives/Piano-History-LR.zip) |
| 查找某个小节的对应关系和相似度 | [HTML 报告](./Piano-History-Report.html) · [CSV](./Piano-History-Measures.csv) |
| 阅读、打印 | [独立改编谱](./pdf/Piano-History.pdf) · [逐小节标注谱](./pdf/Piano-History-Spectrum.pdf) · [作曲家原谱](./pdf/Piano-History-Sakuzyo.pdf) |
| 编辑或试听独立版本 | [MusicXML](./Piano-History.musicxml) · [双手 MIDI](./Piano-History.mid) · [MP3](./Piano-History.mp3) |
| 检查从原谱识别的回放 | [识谱 MIDI](./Piano-History-Score-Playback.mid) · [合成 MP3](./Piano-History-Score-Playback.mp3) |
| 早期练习版与三轨版 | [练习版](./Piano-History-Practice.html) · [三轨版](./Piano-History-Trio.html) · [早期版本说明](./使用说明.txt) |
| 离线存档 | [练习版 ZIP](./archives/Piano-History.zip) · [三轨版 ZIP](./archives/Piano-History-Trio.zip) |
| 美术与附加数据 | [封面](./Piano-History-Cover.jpg) · [章节插画和提示词](./art/) · [时间轴与谱面数据](./data/) |

## 数据约定

- [arrangement.json](./data/arrangement.json) 保留原始编配的左右手事件。每四分音符 12 个单位，r / l 分别为右手与左手，事件表示小节内起点和 MIDI 音高列表。空列表代表休止。原始 start / end 采用录音秒数，首小节起点 0.5 秒。
- [arrangement-map.json](./data/arrangement-map.json) 和 [score-map.json](./data/score-map.json) 各自使用播放器秒数。每项前六个字段为开始秒数、从 0 起算的谱面页码、左右位置 x、上下位置 y、宽、高，坐标与尺寸均以整页百分比表示。两份谱的分母不同，请按时间对齐。左侧标注版另插了数据行，几何坐标以未插行版为准。
- [chapters.json](./data/chapters.json) 的 bar 为从 1 开始的左谱小节号。索引和播放器使用同一时间轴。
- [score-events.json](./data/score-events.json) 将印刷音符、补配的爵士和弦和滑奏分开标记，不能当作作曲家发布的 MIDI。
- [spectrum.json](./data/spectrum.json) 提供全曲、章节和小节统计。详见[项目说明](../../../README.md)中的方法与限制。

原曲来自 [Diverse System](https://diversesystem.bandcamp.com/track/piano-history)，原谱来自 [Sakuzyo](https://sakuzyo.com/Piano_History_Piano_A4.pdf)。作曲、录音及谱面版权归原权利人。钢琴采样的署名与许可见根目录说明。
