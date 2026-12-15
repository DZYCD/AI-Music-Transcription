// One entry per piece. Paths are relative to <piece>/model/<model>/.
window.MUSIC_CATALOG = [
  {
    "id": "piano-history",
    "title": "Piano History",
    "artist": "削除  /  Sakuzyo",
    "album": "DIVERSE SYSTEM　 ·　 AD:PIANO X",
    "description": "从羽管键琴到 Artcore。戴上耳机，听同一段旋律如何走过三个世纪。",
    "models": [
      {
        "id": "gpt-6.3-astra",
        "label": "gpt-6.3-astra",
        "player": "Piano-History-Spectrum.html",
        "report": "Piano-History-Report.html",
        "image": "art/preview.webp",
        "bytes": 55832837,
        "facts": [
          [
            "9:57",
            "原曲时长"
          ],
          [
            "323 / 481",
            "左谱 / 右谱小节"
          ],
          [
            "68.33%",
            "对原曲"
          ],
          [
            "73.76%",
            "对原谱回放"
          ]
        ],
        "files": [
          [
            "标注谱 PDF",
            "pdf/Piano-History-Spectrum.pdf"
          ],
          [
            "钢琴试听 MP3",
            "Piano-History.mp3"
          ],
          [
            "分手 MIDI",
            "Piano-History.mid"
          ],
          [
            "MusicXML",
            "Piano-History.musicxml"
          ],
          [
            "逐小节 CSV",
            "Piano-History-Measures.csv"
          ],
          [
            "离线包 ZIP",
            "archives/Piano-History-LR.zip"
          ]
        ],
        "chapters": [
          [
            "I",
            "巴洛克",
            "1700s",
            "Baroque",
            1,
            0.0,
            "art/thumbs/01.webp"
          ],
          [
            "II",
            "古典主义",
            "1780s",
            "Classical",
            13,
            32.0,
            "art/thumbs/02.webp"
          ],
          [
            "III",
            "浪漫主义",
            "1820s",
            "Romantic",
            45,
            73.47,
            "art/thumbs/03.webp"
          ],
          [
            "IV",
            "印象主义",
            "1890s",
            "Impressionism",
            133,
            229.035,
            "art/thumbs/04.webp"
          ],
          [
            "V",
            "东欧先锋",
            "1900s",
            "Eastern European avant-garde",
            205,
            338.025,
            "art/thumbs/05.webp"
          ],
          [
            "VI",
            "拉格泰姆",
            "1900s",
            "Ragtime",
            261,
            438.26,
            "art/thumbs/06.webp"
          ],
          [
            "VII",
            "爵士",
            "1930s",
            "Jazz",
            270,
            449.545,
            "art/thumbs/07.webp"
          ],
          [
            "VIII",
            "摇滚伴奏",
            "1950s",
            "Rock accompaniment",
            282,
            479.702,
            "art/thumbs/08.webp"
          ],
          [
            "IX",
            "电子音乐",
            "1990s",
            "Electronica",
            286,
            489.755,
            "art/thumbs/09.webp"
          ],
          [
            "X",
            "Artcore",
            "2010s",
            "Artcore",
            290,
            499.805,
            "art/thumbs/10.webp"
          ]
        ],
        "notes": [
          [
            "戴上耳机，先分辨左右",
            "左耳是独立听写的钢琴版，右耳是从削除公开琴谱合成的回放。原曲以较低音量保留在双耳，按 1、2、3 可单听原曲、左谱或右谱。"
          ],
          [
            "按乐句同步读谱",
            "两版采用不同的分拍方式。点击任意一侧的音符所在小节即可同步跳转，也可从曲风目录选择一段，降速或循环聆听。"
          ],
          [
            "怎样读这两个百分比",
            "棕色比较听写版和完整原曲，蓝色比较两版钢琴回放。分数衡量同一时段的频谱相似度，配器和音色也会影响结果，不能据此推断弹对了多少个音。"
          ]
        ]
      }
    ]
  }
];
