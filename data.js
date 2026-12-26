const LESSONS = [
  {
    "id": 1,
    "title": "Tên của bạn là gì?",
    "cando": "Giới thiệu bản thân và chào hỏi cơ bản trong lần đầu gặp gỡ.",
    "vocab": [
      {
        "group": "A. Cách xưng hô trong tiếng Nhật",
        "items": [
          {
            "n": 1,
            "ja": "私",
            "vi": "tôi (ngôi thứ nhất)",
            "kana": "わたし"
          },
          {
            "n": 2,
            "ja": "あなた",
            "vi": "bạn, anh, chị (ngôi thứ hai)",
            "hint": "Nên hạn chế dùng; gọi tên + さん"
          },
          {
            "n": 3,
            "ja": "あの人",
            "vi": "người đó, anh kia, chị kia (ngôi thứ ba)",
            "kana": "あのひと"
          },
          {
            "n": 4,
            "ja": "あの方",
            "vi": "cách nói lịch sự, kính trọng của あのひと",
            "kana": "あのかた"
          },
          {
            "n": 5,
            "ja": "彼",
            "vi": "anh ấy",
            "kana": "かれ"
          },
          {
            "n": 6,
            "ja": "彼女",
            "vi": "cô ấy",
            "kana": "かのじょ"
          },
          {
            "n": 7,
            "ja": "名前",
            "vi": "tên",
            "kana": "なまえ"
          },
          {
            "n": 8,
            "ja": "～さん",
            "vi": "hậu tố lịch sự thêm sau tên người",
            "kana": "さん",
            "ok": [
              "さん",
              "～さん"
            ]
          },
          {
            "n": 9,
            "ja": "～ちゃん",
            "vi": "hậu tố thân mật thêm sau tên trẻ em",
            "kana": "ちゃん",
            "ok": [
              "ちゃん",
              "～ちゃん"
            ]
          },
          {
            "n": 10,
            "ja": "だれ",
            "vi": "ai?",
            "ok": [
              "誰"
            ]
          },
          {
            "n": 11,
            "ja": "どなた",
            "vi": "cách nói lịch sự, kính trọng của だれ"
          }
        ]
      },
      {
        "group": "B. Một số nghề nghiệp cơ bản",
        "items": [
          {
            "n": 12,
            "ja": "仕事",
            "vi": "công việc",
            "kana": "しごと"
          },
          {
            "n": 13,
            "ja": "教師",
            "vi": "giáo viên (nghề nghiệp)",
            "kana": "きょうし"
          },
          {
            "n": 14,
            "ja": "先生",
            "vi": "giáo viên, bác sĩ (xưng hô tôn trọng)",
            "kana": "せんせい"
          },
          {
            "n": 15,
            "ja": "会社員",
            "vi": "nhân viên công ty",
            "kana": "かいしゃいん"
          },
          {
            "n": 16,
            "ja": "銀行員",
            "vi": "nhân viên ngân hàng",
            "kana": "ぎんこういん"
          },
          {
            "n": 17,
            "ja": "学生",
            "vi": "học sinh",
            "kana": "がくせい"
          },
          {
            "n": 18,
            "ja": "医者",
            "vi": "bác sĩ",
            "kana": "いしゃ"
          },
          {
            "n": 19,
            "ja": "エンジニア",
            "vi": "kỹ sư"
          },
          {
            "n": 20,
            "ja": "ナース",
            "vi": "y tá"
          },
          {
            "n": 21,
            "ja": "歌手",
            "vi": "ca sĩ",
            "kana": "かしゅ"
          },
          {
            "n": 22,
            "ja": "俳優",
            "vi": "diễn viên",
            "kana": "はいゆう"
          },
          {
            "n": 23,
            "ja": "エディター",
            "vi": "biên tập viên, người chỉnh sửa"
          }
        ]
      },
      {
        "group": "C. Địa điểm",
        "items": [
          {
            "n": 24,
            "ja": "会社",
            "vi": "công ty",
            "kana": "かいしゃ"
          },
          {
            "n": 25,
            "ja": "銀行",
            "vi": "ngân hàng",
            "kana": "ぎんこう"
          },
          {
            "n": 26,
            "ja": "大学",
            "vi": "đại học",
            "kana": "だいがく"
          },
          {
            "n": 27,
            "ja": "出身",
            "vi": "xuất thân, quê quán",
            "kana": "しゅっしん"
          }
        ]
      },
      {
        "group": "D. Đất nước, người, ngôn ngữ",
        "items": [
          {
            "n": 28,
            "ja": "ベトナム",
            "vi": "Việt Nam"
          },
          {
            "n": "",
            "ja": "ベトナム人",
            "vi": "người Việt",
            "kana": "ベトナムじん"
          },
          {
            "n": "",
            "ja": "ベトナム語",
            "vi": "tiếng Việt",
            "kana": "ベトナムご"
          },
          {
            "n": 29,
            "ja": "イギリス",
            "vi": "Anh"
          },
          {
            "n": "",
            "ja": "イギリス人",
            "vi": "người Anh",
            "kana": "イギリスじん"
          },
          {
            "n": "",
            "ja": "英語",
            "vi": "tiếng Anh",
            "kana": "えいご"
          },
          {
            "n": 30,
            "ja": "中国",
            "vi": "Trung Quốc",
            "kana": "ちゅうごく"
          },
          {
            "n": "",
            "ja": "中国人",
            "vi": "người Trung",
            "kana": "ちゅうごくじん"
          },
          {
            "n": "",
            "ja": "中国語",
            "vi": "tiếng Trung",
            "kana": "ちゅうごくご"
          },
          {
            "n": 31,
            "ja": "アメリカ",
            "vi": "Mỹ"
          },
          {
            "n": "",
            "ja": "アメリカ人",
            "vi": "người Mỹ",
            "kana": "アメリカじん"
          },
          {
            "n": 32,
            "ja": "韓国",
            "vi": "Hàn Quốc",
            "kana": "かんこく"
          },
          {
            "n": "",
            "ja": "韓国人",
            "vi": "người Hàn",
            "kana": "かんこくじん"
          },
          {
            "n": "",
            "ja": "韓国語",
            "vi": "tiếng Hàn",
            "kana": "かんこくご"
          },
          {
            "n": 33,
            "ja": "日本",
            "vi": "Nhật Bản",
            "kana": "にほん"
          },
          {
            "n": "",
            "ja": "日本人",
            "vi": "người Nhật",
            "kana": "にほんじん"
          },
          {
            "n": "",
            "ja": "日本語",
            "vi": "tiếng Nhật",
            "kana": "にほんご"
          },
          {
            "n": 34,
            "ja": "ドイツ",
            "vi": "Đức"
          },
          {
            "n": "",
            "ja": "ドイツ人",
            "vi": "người Đức",
            "kana": "ドイツじん"
          },
          {
            "n": "",
            "ja": "ドイツ語",
            "vi": "tiếng Đức",
            "kana": "ドイツご"
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "N1はN2です",
        "syntax": "N1 は N2 です。",
        "purpose": "Giới thiệu thông tin cá nhân như tên, tuổi, nghề nghiệp.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi là nhân viên công ty.",
            "ja": "私は会社員です。",
            "kana": "わたしはかいしゃいんです。"
          },
          {
            "n": 2,
            "vi": "Anh Satou là bác sĩ.",
            "ja": "佐藤さんは医者です。",
            "kana": "さとうさんはいしゃです。"
          }
        ]
      },
      {
        "group": "Hỏi tên và nghề nghiệp",
        "syntax": "お名前は？／お仕事は？",
        "purpose": "Hỏi tên hoặc nghề nghiệp của người đối diện trong lần đầu gặp mặt.",
        "items": [
          {
            "n": 1,
            "vi": "Tên của bạn là gì?",
            "ja": "お名前は？",
            "kana": "おなまえは？",
            "ok": [
              "お名前は"
            ]
          },
          {
            "n": 2,
            "vi": "Tên tôi là Hằng.",
            "ja": "ハンです。",
            "kana": "はんです。",
            "ok": [
              "私はハンです。"
            ]
          },
          {
            "n": 3,
            "vi": "Nghề nghiệp của bạn là gì?",
            "ja": "お仕事は？",
            "kana": "おしごとは？",
            "ok": [
              "お仕事は"
            ]
          },
          {
            "n": 4,
            "vi": "Tôi là ca sĩ.",
            "ja": "歌手です。",
            "kana": "かしゅです。",
            "ok": [
              "私は歌手です。"
            ]
          }
        ]
      },
      {
        "group": "Giới thiệu bản thân",
        "syntax": "はじめまして。／よろしくおねがいします。",
        "purpose": "Chào hỏi và nhờ giúp đỡ trong lần đầu gặp mặt.",
        "items": [
          {
            "n": 1,
            "vi": "Rất vui được gặp bạn.",
            "ja": "はじめまして。",
            "kana": "はじめまして。"
          },
          {
            "n": 2,
            "vi": "Tôi là Rikimo.",
            "ja": "私はリキモです。",
            "kana": "わたしはリキモです。"
          },
          {
            "n": 3,
            "vi": "Rất mong được bạn giúp đỡ.",
            "ja": "よろしくおねがいします。",
            "kana": "よろしくおねがいします。",
            "ok": [
              "よろしくお願いします。"
            ]
          }
        ]
      },
      {
        "group": "N1のN2",
        "syntax": "N1 の N2",
        "purpose": "Nói N2 thuộc về hoặc của N1, ví dụ lớp học hay nơi làm việc.",
        "items": [
          {
            "n": 1,
            "vi": "Bạn Conan là học sinh của lớp B.",
            "ja": "コナンくんはBクラスの学生です。",
            "kana": "コナンくんはびーくらすのがくせいです。"
          },
          {
            "n": 2,
            "vi": "Người kia là ca sĩ của Việt Nam.",
            "ja": "あの人はベトナムの歌手です。",
            "kana": "あのひとはベトナムのかしゅです。"
          }
        ]
      },
      {
        "group": "N1はN2じゃありません",
        "syntax": "N1 は N2 じゃありません。／ではありません。",
        "purpose": "Phủ nhận một thông tin không chính xác.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi không phải là người Hàn.",
            "ja": "私は韓国人ではありません。",
            "kana": "わたしはかんこくじんではありません。",
            "ok": [
              "私は韓国人じゃありません。"
            ]
          },
          {
            "n": 2,
            "vi": "Tôi không phải là giáo viên.",
            "ja": "私は教師じゃありません。",
            "kana": "わたしはきょうしじゃありません。",
            "ok": [
              "私は教師ではありません。"
            ]
          }
        ]
      },
      {
        "group": "N1は～ですか",
        "syntax": "N1 は N2 ですか。／N1 は［từ để hỏi］ですか。",
        "purpose": "Xác nhận thông tin hoặc hỏi thông tin của người khác.",
        "items": [
          {
            "n": 1,
            "vi": "Bạn Hiền là người Việt Nam phải không?",
            "ja": "ヒエンさんはベトナム人ですか。",
            "kana": "ヒエンさんはベトナムじんですか。"
          },
          {
            "n": 2,
            "vi": "Vâng, đúng vậy.",
            "ja": "はい、そうです。",
            "kana": "はい、そうです。"
          },
          {
            "n": 3,
            "vi": "Người kia là ai vậy?",
            "ja": "あの人はだれですか。",
            "kana": "あのひとはだれですか。",
            "ok": [
              "あの人は誰ですか。"
            ]
          },
          {
            "n": 4,
            "vi": "Conan bao nhiêu tuổi?",
            "ja": "コナンくんは何歳ですか。",
            "kana": "コナンくんはなんさいですか。"
          }
        ]
      },
      {
        "group": "N1も～です",
        "syntax": "N1 も ～です。",
        "purpose": "Nói một thông tin giống với thông tin đã nêu trước đó.",
        "items": [
          {
            "n": 1,
            "vi": "Bạn Ran cũng là học sinh.",
            "ja": "ランさんも学生です。",
            "kana": "ランさんもがくせいです。"
          }
        ]
      }
    ]
  },
  {
    "id": 2,
    "title": "Đây là cái gì vậy?",
    "cando": "Miêu tả vị trí đồ vật và dùng câu hỏi lựa chọn.",
    "vocab": [
      {
        "group": "A. Chỉ thị từ chỉ đồ vật",
        "items": [
          {
            "n": 1,
            "ja": "これ",
            "vi": "cái này"
          },
          {
            "n": 2,
            "ja": "それ",
            "vi": "cái đó"
          },
          {
            "n": 3,
            "ja": "あれ",
            "vi": "cái kia"
          },
          {
            "n": 4,
            "ja": "この～",
            "vi": "~ này",
            "ok": [
              "この"
            ]
          },
          {
            "n": 5,
            "ja": "その～",
            "vi": "~ đó",
            "ok": [
              "その"
            ]
          },
          {
            "n": 6,
            "ja": "あの～",
            "vi": "~ kia",
            "ok": [
              "あの"
            ]
          }
        ],
        "note": "これ／この: gần người nói. それ／その: gần người nghe. あれ／あの: xa cả hai."
      },
      {
        "group": "B. Danh từ chỉ đồ vật",
        "items": [
          {
            "n": 7,
            "ja": "傘",
            "vi": "ô, dù",
            "kana": "かさ"
          },
          {
            "n": 8,
            "ja": "かばん",
            "vi": "túi sách, cặp"
          },
          {
            "n": 9,
            "ja": "ノート",
            "vi": "vở"
          },
          {
            "n": 10,
            "ja": "本",
            "vi": "sách",
            "kana": "ほん"
          },
          {
            "n": 11,
            "ja": "手帳",
            "vi": "sổ tay",
            "kana": "てちょう"
          },
          {
            "n": 12,
            "ja": "えんぴつ",
            "vi": "bút chì",
            "ok": [
              "鉛筆"
            ]
          },
          {
            "n": 13,
            "ja": "ボールペン",
            "vi": "bút bi"
          },
          {
            "n": 14,
            "ja": "シャープペンシル",
            "vi": "bút chì kim",
            "ok": [
              "シャープペン"
            ]
          },
          {
            "n": 15,
            "ja": "カード",
            "vi": "thẻ"
          },
          {
            "n": 16,
            "ja": "名刺",
            "vi": "danh thiếp",
            "kana": "めいし"
          },
          {
            "n": 17,
            "ja": "携帯電話",
            "vi": "điện thoại di động",
            "kana": "けいたいでんわ"
          },
          {
            "n": 18,
            "ja": "辞書",
            "vi": "từ điển",
            "kana": "じしょ"
          },
          {
            "n": 19,
            "ja": "雑誌",
            "vi": "tạp chí",
            "kana": "ざっし"
          },
          {
            "n": 20,
            "ja": "新聞",
            "vi": "tờ báo, báo chí",
            "kana": "しんぶん"
          },
          {
            "n": 21,
            "ja": "机",
            "vi": "bàn",
            "kana": "つくえ"
          },
          {
            "n": 22,
            "ja": "いす",
            "vi": "ghế",
            "ok": [
              "椅子"
            ]
          },
          {
            "n": 23,
            "ja": "テレビ",
            "vi": "ti vi"
          },
          {
            "n": 24,
            "ja": "コンピューター",
            "vi": "máy tính",
            "ok": [
              "コンピュータ"
            ]
          },
          {
            "n": 25,
            "ja": "パソコン",
            "vi": "laptop, máy tính xách tay"
          },
          {
            "n": 26,
            "ja": "ふでばこ",
            "vi": "hộp bút",
            "ok": [
              "筆箱"
            ]
          },
          {
            "n": 27,
            "ja": "消しゴム",
            "vi": "cục gôm, cục tẩy",
            "kana": "けしゴム",
            "ok": [
              "けしごむ",
              "けしゴム"
            ]
          },
          {
            "n": 28,
            "ja": "かぎ",
            "vi": "chìa khóa",
            "ok": [
              "鍵"
            ]
          },
          {
            "n": 29,
            "ja": "お金",
            "vi": "tiền",
            "kana": "おかね"
          },
          {
            "n": 30,
            "ja": "カメラ",
            "vi": "máy ảnh"
          },
          {
            "n": 31,
            "ja": "車",
            "vi": "ô tô, xe hơi",
            "kana": "くるま"
          },
          {
            "n": 32,
            "ja": "コーヒー",
            "vi": "cà phê"
          },
          {
            "n": 33,
            "ja": "時計",
            "vi": "đồng hồ",
            "kana": "とけい"
          },
          {
            "n": 34,
            "ja": "バイク",
            "vi": "xe máy"
          },
          {
            "n": 35,
            "ja": "スマホ",
            "vi": "điện thoại thông minh"
          },
          {
            "n": 36,
            "ja": "チョコレート",
            "vi": "sô cô la"
          },
          {
            "n": 37,
            "ja": "お土産",
            "vi": "quà lưu niệm, quà đặc sản",
            "kana": "おみやげ",
            "ok": [
              "土産",
              "みやげ"
            ]
          }
        ]
      },
      {
        "group": "C. Từ để hỏi",
        "items": [
          {
            "n": 38,
            "ja": "何",
            "vi": "cái gì?",
            "kana": "なん"
          }
        ]
      },
      {
        "group": "D. Từ vựng hội thoại",
        "items": [
          {
            "n": 39,
            "ja": "あのう～",
            "vi": "À, ờ,… (ngại ngùng, do dự)",
            "ok": [
              "あのう"
            ]
          },
          {
            "n": 40,
            "ja": "どうぞ～",
            "vi": "Xin mời",
            "ok": [
              "どうぞ"
            ]
          },
          {
            "n": 41,
            "ja": "これからお世話になります",
            "vi": "Từ nay tôi rất mong sự giúp đỡ của anh chị.",
            "kana": "これからおせわになります"
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "これ／それ／あれはNです",
        "syntax": "これ／それ／あれ は N です。",
        "purpose": "Gọi tên đồ vật theo vị trí gần người nói, gần người nghe, hoặc xa cả hai.",
        "items": [
          {
            "n": 1,
            "vi": "Đây là bánh Dorayaki.",
            "ja": "これはどらやきです。",
            "kana": "これはどらやきです。"
          },
          {
            "n": 2,
            "vi": "Đó là cái ô.",
            "ja": "それはかさです。",
            "kana": "それはかさです。",
            "ok": [
              "それは傘です。"
            ]
          },
          {
            "n": 3,
            "vi": "Cái đó là cái gì?",
            "ja": "それは何ですか。",
            "kana": "それはなんですか。"
          },
          {
            "n": 4,
            "vi": "Kia là con mèo phải không?",
            "ja": "あれは猫ですか。",
            "kana": "あれはねこですか。"
          }
        ]
      },
      {
        "group": "N1のN2",
        "syntax": "N1 の N2",
        "purpose": "Nói đồ vật của ai, hoặc nội dung của sách, báo, từ điển.",
        "items": [
          {
            "n": 1,
            "vi": "Đây là điện thoại của tôi.",
            "ja": "これは私のスマホです。",
            "kana": "これはわたしのスマホです。"
          },
          {
            "n": 2,
            "vi": "Đó là điện thoại của ai?",
            "ja": "それはだれのスマホですか。",
            "kana": "それはだれのスマホですか。"
          },
          {
            "n": 3,
            "vi": "Cái đó là quyển từ điển về tiếng Nhật.",
            "ja": "それは日本語の辞書です。",
            "kana": "それはにほんごのじしょです。"
          },
          {
            "n": 4,
            "vi": "Đây là tạp chí về cái gì?",
            "ja": "これは何の雑誌ですか。",
            "kana": "これはなんのざっしですか。"
          }
        ]
      },
      {
        "group": "この／その／あのN",
        "syntax": "この／その／あの N",
        "purpose": "Chỉ một đồ vật cụ thể: N này, N đó, N kia.",
        "items": [
          {
            "n": 1,
            "vi": "Tay kia, tay này.",
            "ja": "あの手、この手。",
            "kana": "あのて、このて。"
          }
        ]
      },
      {
        "group": "Câu hỏi lựa chọn",
        "syntax": "～ N1 ですか、N2 ですか。",
        "purpose": "Hỏi người nghe chọn một trong hai đối tượng.",
        "items": [
          {
            "n": 1,
            "vi": "Đây là bút bi hay bút chì kim?",
            "ja": "これはボールペンですか、シャープペンですか。",
            "kana": "これはボールペンですか、シャープペンですか。"
          },
          {
            "n": 2,
            "vi": "Đây là con gấu hay con chó?",
            "ja": "これはくまですか、犬ですか。",
            "kana": "これはくまですか、いぬですか。"
          }
        ]
      }
    ]
  },
  {
    "id": 3,
    "title": "Đây là đâu?",
    "cando": "Nói về vị trí, địa điểm và hỏi đáp giá tiền.",
    "vocab": [
      {
        "group": "A. Chỉ thị từ chỉ nơi chốn",
        "items": [
          {
            "n": 1,
            "ja": "ここ",
            "vi": "chỗ này, ở đây"
          },
          {
            "n": "",
            "ja": "こちら",
            "vi": "cách nói lịch sự của ここ"
          },
          {
            "n": 2,
            "ja": "そこ",
            "vi": "chỗ đó, đó"
          },
          {
            "n": "",
            "ja": "そちら",
            "vi": "cách nói lịch sự của そこ"
          },
          {
            "n": 3,
            "ja": "あそこ",
            "vi": "chỗ kia, đằng kia"
          },
          {
            "n": "",
            "ja": "あちら",
            "vi": "cách nói lịch sự của あそこ"
          },
          {
            "n": 4,
            "ja": "どこ",
            "vi": "chỗ nào?, đâu?"
          },
          {
            "n": "",
            "ja": "どちら",
            "vi": "cách nói lịch sự của どこ"
          }
        ]
      },
      {
        "group": "B. Danh từ chỉ nơi chốn",
        "items": [
          {
            "n": 5,
            "ja": "お国",
            "vi": "nước, quốc gia (của người nghe)",
            "kana": "おくに"
          },
          {
            "n": 6,
            "ja": "家",
            "vi": "nhà",
            "kana": "いえ",
            "ok": [
              "いえ",
              "うち",
              "家"
            ]
          },
          {
            "n": 7,
            "ja": "デパート",
            "vi": "trung tâm thương mại"
          },
          {
            "n": 8,
            "ja": "教室",
            "vi": "phòng học",
            "kana": "きょうしつ"
          },
          {
            "n": 9,
            "ja": "食堂",
            "vi": "nhà ăn",
            "kana": "しょくどう"
          },
          {
            "n": 10,
            "ja": "事務所",
            "vi": "văn phòng",
            "kana": "じむしょ"
          },
          {
            "n": 11,
            "ja": "会議室",
            "vi": "phòng họp",
            "kana": "かいぎしつ"
          },
          {
            "n": 12,
            "ja": "コンビニ",
            "vi": "cửa hàng tiện lợi"
          },
          {
            "n": 13,
            "ja": "部屋",
            "vi": "căn phòng",
            "kana": "へや"
          },
          {
            "n": 14,
            "ja": "受付",
            "vi": "quầy lễ tân",
            "kana": "うけつけ"
          },
          {
            "n": 15,
            "ja": "ロビー",
            "vi": "đại sảnh"
          },
          {
            "n": 16,
            "ja": "トイレ",
            "vi": "nhà vệ sinh",
            "ok": [
              "お手洗い",
              "おてあらい"
            ]
          },
          {
            "n": "",
            "ja": "お手洗い",
            "vi": "nhà vệ sinh (cách nói lịch sự của トイレ)",
            "kana": "おてあらい"
          },
          {
            "n": 17,
            "ja": "売り場",
            "vi": "quầy bán, nơi bán hàng",
            "kana": "うりば"
          },
          {
            "n": 18,
            "ja": "駐車場",
            "vi": "bãi đỗ xe ô tô",
            "kana": "ちゅうしゃじょう"
          },
          {
            "n": 19,
            "ja": "スーパー",
            "vi": "siêu thị"
          }
        ]
      },
      {
        "group": "C. Danh từ chỉ đồ vật",
        "items": [
          {
            "n": 20,
            "ja": "階段",
            "vi": "cầu thang",
            "kana": "かいだん"
          },
          {
            "n": 21,
            "ja": "エレベーター",
            "vi": "thang máy"
          },
          {
            "n": 22,
            "ja": "エスカレーター",
            "vi": "thang cuốn"
          },
          {
            "n": 23,
            "ja": "自動販売機",
            "vi": "máy bán hàng tự động",
            "kana": "じどうはんばいき"
          },
          {
            "n": 24,
            "ja": "ペン",
            "vi": "bút"
          },
          {
            "n": 25,
            "ja": "電話",
            "vi": "điện thoại",
            "kana": "でんわ"
          },
          {
            "n": "",
            "ja": "スマホ",
            "vi": "điện thoại thông minh"
          },
          {
            "n": 26,
            "ja": "くつ",
            "vi": "giày",
            "ok": [
              "靴"
            ]
          },
          {
            "n": 27,
            "ja": "ネクタイ",
            "vi": "cà vạt"
          },
          {
            "n": 28,
            "ja": "ワイン",
            "vi": "rượu vang"
          }
        ]
      },
      {
        "group": "D. Các câu hội thoại",
        "items": [
          {
            "n": 29,
            "ja": "～なんがいですか",
            "vi": "… ở tầng mấy?",
            "ok": [
              "なんがいですか",
              "何階ですか"
            ]
          },
          {
            "n": 30,
            "ja": "いくらですか",
            "vi": "Bao nhiêu tiền?"
          },
          {
            "n": 31,
            "ja": "すみません",
            "vi": "Xin lỗi / Cảm ơn"
          },
          {
            "n": 32,
            "ja": "どうも",
            "vi": "Cảm ơn"
          },
          {
            "n": 33,
            "ja": "いらっしゃいませ",
            "vi": "Xin chào quý khách."
          },
          {
            "n": 34,
            "ja": "全部で～円です",
            "vi": "Tổng tiền là ~ yên.",
            "kana": "ぜんぶでえん",
            "ok": [
              "全部で円です",
              "ぜんぶで～えんです"
            ]
          },
          {
            "n": 35,
            "ja": "～をください",
            "vi": "Cho tôi ~",
            "ok": [
              "をください"
            ]
          },
          {
            "n": 36,
            "ja": "～を見せてください",
            "vi": "Hãy cho tôi xem ~",
            "kana": "をみせてください",
            "ok": [
              "を見せてください",
              "みせてください"
            ]
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "N1のN2 xuất xứ",
        "syntax": "N1 の N2",
        "purpose": "Nói xuất xứ của sản phẩm: của nước nào hoặc hãng nào.",
        "items": [
          {
            "n": 1,
            "vi": "Đây là socola của hãng Meiji.",
            "ja": "これはめいじのチョコレートです。",
            "kana": "これはめいじのチョコレートです。"
          },
          {
            "n": 2,
            "vi": "Đây là socola từ Nhật Bản.",
            "ja": "これは日本のチョコレートです。",
            "kana": "これはにほんのチョコレートです。"
          },
          {
            "n": 3,
            "vi": "Đây là đồng hồ của hãng nào?",
            "ja": "これはどこの時計ですか。",
            "kana": "これはどこのとけいですか。"
          },
          {
            "n": 4,
            "vi": "Đồng hồ của Nhật Bản.",
            "ja": "日本せいの時計です。",
            "kana": "にほんせいのとけいです。",
            "ok": [
              "日本製の時計です。"
            ]
          }
        ]
      },
      {
        "group": "ここ／そこ／あそこ",
        "syntax": "ここ／そこ／あそこ は N です。／N は ここです。",
        "purpose": "Nói vị trí của một địa điểm.",
        "items": [
          {
            "n": 1,
            "vi": "Chỗ này là văn phòng.",
            "ja": "ここは事務所です。",
            "kana": "ここはじむしょです。"
          },
          {
            "n": 2,
            "vi": "Chỗ kia là nhà vệ sinh.",
            "ja": "あそこはトイレです。",
            "kana": "あそこはトイレです。"
          },
          {
            "n": 3,
            "vi": "Nhà vệ sinh ở kia.",
            "ja": "トイレはあそこです。",
            "kana": "トイレはあそこです。"
          },
          {
            "n": 4,
            "vi": "Văn phòng ở đây.",
            "ja": "事務所はここです。",
            "kana": "じむしょはここです。"
          }
        ]
      },
      {
        "group": "NはN地点です",
        "syntax": "N は N地点 です。／N は どこですか。",
        "purpose": "Nói hoặc hỏi người, vật đang ở đâu.",
        "items": [
          {
            "n": 1,
            "vi": "Quầy bán túi ở tầng 2.",
            "ja": "かばん売り場は2階です。",
            "kana": "かばんうりばはにかいです。",
            "ok": [
              "かばん売り場は二階です。"
            ]
          },
          {
            "n": 2,
            "vi": "Bạn Rikimo đang ở đâu thế?",
            "ja": "リキモさんはどこですか。",
            "kana": "リキモさんはどこですか。"
          },
          {
            "n": 3,
            "vi": "Bạn Rikimo đang ở trung tâm thương mại.",
            "ja": "リキモさんはデパートです。",
            "kana": "リキモさんはデパートです。"
          }
        ]
      },
      {
        "group": "Hỏi giá tiền",
        "syntax": "N は いくらですか。",
        "purpose": "Hỏi giá của đồ vật.",
        "items": [
          {
            "n": 1,
            "vi": "Hộp cơm này bao nhiêu tiền vậy?",
            "ja": "この弁当はいくらですか。",
            "kana": "このべんとうはいくらですか。"
          },
          {
            "n": 2,
            "vi": "600 yên.",
            "ja": "600円です。",
            "kana": "ろっぴゃくえんです。"
          }
        ]
      }
    ]
  },
  {
    "id": 4,
    "title": "Bây giờ là mấy giờ?",
    "cando": "Hỏi và trả lời về thời gian. Làm quen với động từ.",
    "vocab": [
      {
        "group": "A. Động từ",
        "items": [
          {
            "n": 1,
            "ja": "起きます",
            "vi": "dậy, thức dậy",
            "kana": "おきます"
          },
          {
            "n": 2,
            "ja": "寝ます",
            "vi": "ngủ, đi ngủ",
            "kana": "ねます"
          },
          {
            "n": 3,
            "ja": "働きます",
            "vi": "làm việc",
            "kana": "はたらきます"
          },
          {
            "n": 4,
            "ja": "勉強します",
            "vi": "học",
            "kana": "べんきょうします"
          },
          {
            "n": 5,
            "ja": "終わります",
            "vi": "hết, kết thúc, xong",
            "kana": "おわります"
          },
          {
            "n": 6,
            "ja": "始まります",
            "vi": "bắt đầu, khởi đầu",
            "kana": "はじまります"
          }
        ]
      },
      {
        "group": "B. Cách nói giờ, phút",
        "items": [
          {
            "n": 7,
            "ja": "今",
            "vi": "bây giờ",
            "kana": "いま"
          },
          {
            "n": 8,
            "ja": "～時",
            "vi": "- giờ",
            "kana": "じ",
            "ok": [
              "時",
              "じ"
            ]
          },
          {
            "n": 9,
            "ja": "～分",
            "vi": "- phút",
            "kana": "ふん",
            "ok": [
              "分",
              "ふん",
              "ぷん"
            ]
          },
          {
            "n": 10,
            "ja": "半",
            "vi": "rưỡi, nửa",
            "kana": "はん"
          },
          {
            "n": 11,
            "ja": "何時",
            "vi": "mấy giờ?",
            "kana": "なんじ"
          },
          {
            "n": 12,
            "ja": "何分",
            "vi": "mấy phút?",
            "kana": "なんぷん"
          }
        ]
      },
      {
        "group": "C. Danh từ",
        "items": [
          {
            "n": 13,
            "ja": "学校",
            "vi": "trường học",
            "kana": "がっこう"
          },
          {
            "n": 14,
            "ja": "郵便局",
            "vi": "bưu điện",
            "kana": "ゆうびんきょく"
          },
          {
            "n": 15,
            "ja": "試験",
            "vi": "kì thi",
            "kana": "しけん"
          },
          {
            "n": 16,
            "ja": "テスト",
            "vi": "kiểm tra"
          },
          {
            "n": 17,
            "ja": "休み",
            "vi": "sự nghỉ ngơi",
            "kana": "やすみ"
          },
          {
            "n": 18,
            "ja": "美術館",
            "vi": "bảo tàng mỹ thuật",
            "kana": "びじゅつかん"
          },
          {
            "n": 19,
            "ja": "図書館",
            "vi": "thư viện",
            "kana": "としょかん"
          },
          {
            "n": 20,
            "ja": "会議",
            "vi": "cuộc họp, hội nghị",
            "kana": "かいぎ"
          },
          {
            "n": 21,
            "ja": "映画",
            "vi": "phim điện ảnh",
            "kana": "えいが"
          }
        ]
      },
      {
        "group": "D. Danh từ chỉ thời gian",
        "items": [
          {
            "n": 22,
            "ja": "午前",
            "vi": "sáng (trước 12h trưa)",
            "kana": "ごぜん"
          },
          {
            "n": 23,
            "ja": "午後",
            "vi": "chiều (sau 12h trưa)",
            "kana": "ごご"
          },
          {
            "n": 24,
            "ja": "朝",
            "vi": "buổi sáng",
            "kana": "あさ"
          },
          {
            "n": 25,
            "ja": "昼",
            "vi": "buổi trưa",
            "kana": "ひる"
          },
          {
            "n": 26,
            "ja": "晩",
            "vi": "buổi tối",
            "kana": "ばん",
            "hint": "Từ lúc mặt trời lặn tới lúc đi ngủ"
          },
          {
            "n": 27,
            "ja": "夜",
            "vi": "buổi tối, đêm",
            "kana": "よる",
            "hint": "Từ lúc mặt trời lặn đến trước lúc mặt trời mọc hôm sau"
          },
          {
            "n": 28,
            "ja": "おととい",
            "vi": "hôm kia"
          },
          {
            "n": 29,
            "ja": "昨日",
            "vi": "hôm qua",
            "kana": "きのう"
          },
          {
            "n": 30,
            "ja": "今日",
            "vi": "hôm nay",
            "kana": "きょう"
          },
          {
            "n": 31,
            "ja": "明日",
            "vi": "ngày mai",
            "kana": "あした",
            "ok": [
              "あす"
            ]
          },
          {
            "n": 32,
            "ja": "あさって",
            "vi": "ngày kia, ngày mốt"
          },
          {
            "n": 33,
            "ja": "今朝",
            "vi": "sáng nay",
            "kana": "けさ"
          },
          {
            "n": 34,
            "ja": "今晩",
            "vi": "tối nay",
            "kana": "こんばん"
          },
          {
            "n": 35,
            "ja": "夕べ",
            "vi": "tối qua",
            "kana": "ゆうべ"
          },
          {
            "n": 36,
            "ja": "時間",
            "vi": "thời gian",
            "kana": "じかん"
          },
          {
            "n": 37,
            "ja": "休みの日",
            "vi": "ngày nghỉ",
            "kana": "やすみのひ"
          },
          {
            "n": 38,
            "ja": "昼休み",
            "vi": "nghỉ trưa",
            "kana": "ひるやすみ"
          },
          {
            "n": 39,
            "ja": "毎朝",
            "vi": "mỗi sáng",
            "kana": "まいあさ"
          },
          {
            "n": 40,
            "ja": "毎晩",
            "vi": "mỗi tối",
            "kana": "まいばん"
          },
          {
            "n": 41,
            "ja": "毎日",
            "vi": "mỗi ngày",
            "kana": "まいにち"
          },
          {
            "n": 42,
            "ja": "月曜日",
            "vi": "thứ hai",
            "kana": "げつようび"
          },
          {
            "n": 43,
            "ja": "火曜日",
            "vi": "thứ ba",
            "kana": "かようび"
          },
          {
            "n": 44,
            "ja": "水曜日",
            "vi": "thứ tư",
            "kana": "すいようび"
          },
          {
            "n": 45,
            "ja": "木曜日",
            "vi": "thứ năm",
            "kana": "もくようび"
          },
          {
            "n": 46,
            "ja": "金曜日",
            "vi": "thứ sáu",
            "kana": "きんようび"
          },
          {
            "n": 47,
            "ja": "土曜日",
            "vi": "thứ bảy",
            "kana": "どようび"
          },
          {
            "n": 48,
            "ja": "日曜日",
            "vi": "chủ nhật",
            "kana": "にちようび"
          },
          {
            "n": 49,
            "ja": "何曜日",
            "vi": "thứ mấy?",
            "kana": "なんようび"
          },
          {
            "n": 50,
            "ja": "いつ",
            "vi": "khi nào?"
          },
          {
            "n": 51,
            "ja": "誕生日",
            "vi": "ngày sinh nhật",
            "kana": "たんじょうび"
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "Giờ và phút",
        "syntax": "[今は] ～時 ～分です。／今 何時ですか。",
        "purpose": "Nói hoặc hỏi giờ, phút.",
        "items": [
          {
            "n": 1,
            "vi": "Bây giờ là 10 giờ 9 phút.",
            "ja": "今、10時9分です。",
            "kana": "いま、じゅうじきゅうふんです。"
          },
          {
            "n": 2,
            "vi": "Bây giờ là 4 giờ 6 phút.",
            "ja": "今、4時6分です。",
            "kana": "いま、よじろっぷんです。"
          },
          {
            "n": 3,
            "vi": "Bây giờ là mấy giờ?",
            "ja": "今何時ですか。",
            "kana": "いまなんじですか。"
          },
          {
            "n": 4,
            "vi": "Bây giờ là 7 giờ 10 phút.",
            "ja": "今7時10分です。",
            "kana": "いましちじじゅっぷんです。",
            "ok": [
              "今７時１０分です。"
            ]
          },
          {
            "n": 5,
            "vi": "Bây giờ ở Anh là mấy giờ?",
            "ja": "今イギリスは何時ですか。",
            "kana": "いまイギリスはなんじですか。"
          }
        ]
      },
      {
        "group": "Thứ trong tuần",
        "syntax": "N は ～曜日です。／N は 何曜日ですか。",
        "purpose": "Nói hoặc hỏi thứ trong tuần.",
        "items": [
          {
            "n": 1,
            "vi": "Hôm qua là thứ hai.",
            "ja": "きのうは月曜日です。",
            "kana": "きのうはげつようびです。",
            "ok": [
              "昨日は月曜日です。"
            ]
          },
          {
            "n": 2,
            "vi": "Bài kiểm tra vào thứ sáu.",
            "ja": "テストは金曜日です。",
            "kana": "テストはきんようびです。"
          },
          {
            "n": 3,
            "vi": "Hôm nay là thứ mấy?",
            "ja": "今日は何曜日ですか。",
            "kana": "きょうはなんようびですか。"
          },
          {
            "n": 4,
            "vi": "Ngày nghỉ là thứ bảy và chủ nhật.",
            "ja": "休みは土曜日と日曜日です。",
            "kana": "やすみはどようびとにちようびです。"
          }
        ]
      },
      {
        "group": "Động từ thể ます",
        "syntax": "N は Vます／Vません／Vました／Vませんでした。",
        "purpose": "Nói hành động ở hiện tại, tương lai, phủ định và quá khứ.",
        "items": [
          {
            "n": 1,
            "vi": "Hôm qua, bé Tarou đã không học bài.",
            "ja": "昨日、太郎くんは勉強しませんでした。",
            "kana": "きのう、たろうくんはべんきょうしませんでした。"
          },
          {
            "n": 2,
            "vi": "Ngày mai tôi sẽ nghỉ.",
            "ja": "明日は休みます。",
            "kana": "あしたはやすみます。"
          }
        ]
      },
      {
        "group": "Thời điểm hành động",
        "syntax": "～時に V。／～曜日［に］V。",
        "purpose": "Nói làm việc gì vào lúc mấy giờ hoặc thứ mấy.",
        "items": [
          {
            "n": 1,
            "vi": "Ngày mai, tôi sẽ dậy lúc 6 giờ.",
            "ja": "明日、6時に起きます。",
            "kana": "あした、ろくじにおきます。"
          },
          {
            "n": 2,
            "vi": "Thứ hai tôi không làm việc.",
            "ja": "月曜日働きません。",
            "kana": "げつようびはたらきません。",
            "ok": [
              "月曜日は働きません。"
            ]
          },
          {
            "n": 3,
            "vi": "Mỗi ngày, bạn thức dậy lúc mấy giờ?",
            "ja": "毎日、何時に起きますか。",
            "kana": "まいにち、なんじにおきますか。"
          }
        ]
      },
      {
        "group": "N1からN2まで",
        "syntax": "N1 から N2 まで",
        "purpose": "Nói mốc bắt đầu và mốc kết thúc của thời gian hoặc không gian.",
        "items": [
          {
            "n": 1,
            "vi": "Mỗi ngày tôi ngủ từ 10 giờ đến 6 giờ.",
            "ja": "毎日10時から6時まで寝ます。",
            "kana": "まいにちじゅうじからろくじまでねます。"
          },
          {
            "n": 2,
            "vi": "Bưu điện làm việc từ thứ hai đến thứ sáu.",
            "ja": "郵便局は月曜日から金曜日までです。",
            "kana": "ゆうびんきょくはげつようびからきんようびまでです。"
          }
        ]
      }
    ]
  },
  {
    "id": 5,
    "title": "Học sinh đến trường mỗi ngày",
    "cando": "Nói đi đâu, đi với ai, bằng phương tiện gì, vào khi nào.",
    "vocab": [
      {
        "group": "A. Động từ",
        "items": [
          {
            "n": 1,
            "ja": "行きます",
            "vi": "đi",
            "kana": "いきます",
            "hint": "Người nói đang không ở địa điểm được nhắc đến"
          },
          {
            "n": 2,
            "ja": "来ます",
            "vi": "đến",
            "kana": "きます",
            "hint": "Người nói đang ở địa điểm được nhắc đến"
          },
          {
            "n": 3,
            "ja": "帰ります",
            "vi": "về, trở về",
            "kana": "かえります"
          }
        ]
      },
      {
        "group": "B. Danh từ chỉ nơi chốn",
        "items": [
          {
            "n": 4,
            "ja": "学校",
            "vi": "trường học",
            "kana": "がっこう"
          },
          {
            "n": 5,
            "ja": "スーパー",
            "vi": "siêu thị"
          },
          {
            "n": 6,
            "ja": "カラオケ",
            "vi": "quán karaoke"
          },
          {
            "n": 7,
            "ja": "駅",
            "vi": "ga, nhà ga",
            "kana": "えき"
          },
          {
            "n": 8,
            "ja": "レストラン",
            "vi": "nhà hàng"
          },
          {
            "n": 9,
            "ja": "どこ",
            "vi": "đâu?"
          }
        ]
      },
      {
        "group": "C. Danh từ chỉ phương tiện giao thông",
        "items": [
          {
            "n": 10,
            "ja": "飛行機",
            "vi": "máy bay",
            "kana": "ひこうき"
          },
          {
            "n": 11,
            "ja": "船",
            "vi": "thuyền, tàu thủy",
            "kana": "ふね"
          },
          {
            "n": 12,
            "ja": "電車",
            "vi": "tàu điện",
            "kana": "でんしゃ"
          },
          {
            "n": 13,
            "ja": "地下鉄",
            "vi": "tàu điện ngầm",
            "kana": "ちかてつ"
          },
          {
            "n": 14,
            "ja": "新幹線",
            "vi": "tàu Shinkansen (tàu điện cao tốc)",
            "kana": "しんかんせん"
          },
          {
            "n": 15,
            "ja": "バス",
            "vi": "xe buýt"
          },
          {
            "n": 16,
            "ja": "タクシー",
            "vi": "taxi"
          },
          {
            "n": 17,
            "ja": "自転車",
            "vi": "xe đạp",
            "kana": "じてんしゃ"
          },
          {
            "n": 18,
            "ja": "歩いて",
            "vi": "đi bộ",
            "kana": "あるいて"
          },
          {
            "n": 19,
            "ja": "何",
            "vi": "cái gì?",
            "kana": "なに"
          }
        ]
      },
      {
        "group": "D. Danh từ chỉ người",
        "items": [
          {
            "n": 20,
            "ja": "人",
            "vi": "người",
            "kana": "ひと"
          },
          {
            "n": 21,
            "ja": "友達",
            "vi": "bạn, bạn bè",
            "kana": "ともだち"
          },
          {
            "n": 22,
            "ja": "彼",
            "vi": "anh ấy / bạn trai",
            "kana": "かれ"
          },
          {
            "n": 23,
            "ja": "彼氏",
            "vi": "bạn trai",
            "kana": "かれし"
          },
          {
            "n": 24,
            "ja": "彼女",
            "vi": "cô ấy / bạn gái",
            "kana": "かのじょ"
          },
          {
            "n": 25,
            "ja": "一人で",
            "vi": "một mình",
            "kana": "ひとりで"
          },
          {
            "n": 26,
            "ja": "家族",
            "vi": "gia đình",
            "kana": "かぞく"
          },
          {
            "n": 27,
            "ja": "母",
            "vi": "mẹ (của mình)",
            "kana": "はは"
          },
          {
            "n": "",
            "ja": "お母さん",
            "vi": "mẹ (của người khác)",
            "kana": "おかあさん"
          },
          {
            "n": 28,
            "ja": "父",
            "vi": "bố (của mình)",
            "kana": "ちち"
          },
          {
            "n": "",
            "ja": "お父さん",
            "vi": "bố (của người khác)",
            "kana": "おとうさん"
          },
          {
            "n": 29,
            "ja": "だれ",
            "vi": "ai?",
            "ok": [
              "誰"
            ]
          }
        ]
      },
      {
        "group": "E. Danh từ chỉ thời gian (tuần, tháng, năm)",
        "items": [
          {
            "n": 30,
            "ja": "先週",
            "vi": "tuần trước",
            "kana": "せんしゅう"
          },
          {
            "n": "",
            "ja": "今週",
            "vi": "tuần này",
            "kana": "こんしゅう"
          },
          {
            "n": "",
            "ja": "来週",
            "vi": "tuần sau",
            "kana": "らいしゅう"
          },
          {
            "n": 31,
            "ja": "先月",
            "vi": "tháng trước",
            "kana": "せんげつ"
          },
          {
            "n": "",
            "ja": "今月",
            "vi": "tháng này",
            "kana": "こんげつ"
          },
          {
            "n": "",
            "ja": "来月",
            "vi": "tháng sau",
            "kana": "らいげつ"
          },
          {
            "n": 32,
            "ja": "去年",
            "vi": "năm ngoái",
            "kana": "きょねん"
          },
          {
            "n": "",
            "ja": "今年",
            "vi": "năm nay",
            "kana": "ことし"
          },
          {
            "n": "",
            "ja": "来年",
            "vi": "năm sau",
            "kana": "らいねん"
          },
          {
            "n": 33,
            "ja": "～月",
            "vi": "tháng -",
            "kana": "がつ",
            "ok": [
              "月",
              "がつ"
            ]
          },
          {
            "n": "",
            "ja": "何月",
            "vi": "tháng mấy?",
            "kana": "なんがつ"
          },
          {
            "n": "",
            "ja": "毎月",
            "vi": "mỗi tháng",
            "kana": "まいつき"
          },
          {
            "n": 34,
            "ja": "～年",
            "vi": "năm -",
            "kana": "ねん",
            "ok": [
              "年",
              "ねん"
            ]
          },
          {
            "n": "",
            "ja": "何年",
            "vi": "mấy năm? năm nào?",
            "kana": "なんねん"
          },
          {
            "n": "",
            "ja": "毎年",
            "vi": "mỗi năm, hằng năm",
            "kana": "まいとし",
            "ok": [
              "まいねん"
            ]
          }
        ]
      },
      {
        "group": "F. Danh từ chỉ thời gian (ngày trong tháng)",
        "items": [
          {
            "n": 35,
            "ja": "一日",
            "vi": "ngày mùng 1",
            "kana": "ついたち"
          },
          {
            "n": 36,
            "ja": "二日",
            "vi": "ngày mùng 2",
            "kana": "ふつか"
          },
          {
            "n": 37,
            "ja": "三日",
            "vi": "ngày mùng 3",
            "kana": "みっか"
          },
          {
            "n": 38,
            "ja": "四日",
            "vi": "ngày mùng 4",
            "kana": "よっか"
          },
          {
            "n": 39,
            "ja": "五日",
            "vi": "ngày mùng 5",
            "kana": "いつか"
          },
          {
            "n": 40,
            "ja": "六日",
            "vi": "ngày mùng 6",
            "kana": "むいか"
          },
          {
            "n": 41,
            "ja": "七日",
            "vi": "ngày mùng 7",
            "kana": "なのか"
          },
          {
            "n": 42,
            "ja": "八日",
            "vi": "ngày mùng 8",
            "kana": "ようか"
          },
          {
            "n": 43,
            "ja": "九日",
            "vi": "ngày mùng 9",
            "kana": "ここのか"
          },
          {
            "n": 44,
            "ja": "十日",
            "vi": "ngày mùng 10",
            "kana": "とおか"
          },
          {
            "n": 45,
            "ja": "十四日",
            "vi": "ngày 14",
            "kana": "じゅうよっか"
          },
          {
            "n": 46,
            "ja": "二十日",
            "vi": "ngày 20",
            "kana": "はつか"
          },
          {
            "n": 47,
            "ja": "二十四日",
            "vi": "ngày 24",
            "kana": "にじゅうよっか"
          },
          {
            "n": 48,
            "ja": "～日",
            "vi": "ngày -",
            "kana": "にち",
            "ok": [
              "日",
              "にち"
            ]
          },
          {
            "n": 49,
            "ja": "何日",
            "vi": "ngày nào?",
            "kana": "なんにち"
          }
        ]
      },
      {
        "group": "G. Các câu hội thoại trong bài",
        "items": [
          {
            "n": 50,
            "ja": "そうですね",
            "vi": "Ừ nhỉ! Đúng vậy nhỉ!"
          },
          {
            "n": 51,
            "ja": "ただいま",
            "vi": "Tôi đã về rồi đây."
          },
          {
            "n": 52,
            "ja": "お帰りなさい",
            "vi": "Mừng bạn về nhà.",
            "kana": "おかえりなさい"
          },
          {
            "n": 53,
            "ja": "行ってきます",
            "vi": "Tôi đi đây. / Tôi đi rồi về.",
            "kana": "いってきます"
          },
          {
            "n": 54,
            "ja": "いってらっしゃい",
            "vi": "Bạn đi nhé. / Bạn đi cẩn thận nhé.",
            "ok": [
              "行ってらっしゃい",
              "いってらっしゃい"
            ]
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "Đi, đến, về",
        "syntax": "N地点 へ 行きます／来ます／帰ります。",
        "purpose": "Nói đi, đến hoặc về một địa điểm. Trợ từ へ đọc là え.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi đi tới công ty.",
            "ja": "会社へ行きます。",
            "kana": "かいしゃへいきます。",
            "ok": [
              "会社に行きます。"
            ]
          },
          {
            "n": 2,
            "vi": "Học sinh đến trường mỗi ngày.",
            "ja": "毎日、学生は学校に来ます。",
            "kana": "まいにち、がくせいはがっこうにきます。"
          },
          {
            "n": 3,
            "vi": "Ngày mai tôi sẽ về nhà.",
            "ja": "あした、うちへ帰ります。",
            "kana": "あした、うちへかえります。",
            "ok": [
              "明日、家へ帰ります。"
            ]
          },
          {
            "n": 4,
            "vi": "Con đi đâu thế?",
            "ja": "どこへ行きますか。",
            "kana": "どこへいきますか。"
          },
          {
            "n": 5,
            "vi": "Tớ không đi đâu cả.",
            "ja": "どこへも行きません。",
            "kana": "どこへもいきません。"
          }
        ]
      },
      {
        "group": "Phương tiện",
        "syntax": "N phương tiện で 行きます。／歩いて 帰ります。",
        "purpose": "Nói đi bằng phương tiện gì. Đi bộ dùng 歩いて, không dùng で.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi đi Nhật bằng máy bay.",
            "ja": "飛行機で日本へ行きます。",
            "kana": "ひこうきでにほんへいきます。"
          },
          {
            "n": 2,
            "vi": "Tôi đã đi bộ về từ nhà ga.",
            "ja": "駅からあるいて帰りました。",
            "kana": "えきからあるいてかえりました。",
            "ok": [
              "駅から歩いて帰りました。"
            ]
          },
          {
            "n": 3,
            "vi": "Bạn đã đi đến công ty bằng gì?",
            "ja": "何で会社へ行きましたか。",
            "kana": "なにでかいしゃへいきましたか。"
          },
          {
            "n": 4,
            "vi": "Mình đã đi bằng xe đạp.",
            "ja": "自転車で行きました。",
            "kana": "じてんしゃでいきました。"
          }
        ]
      },
      {
        "group": "Đi cùng ai",
        "syntax": "N người と 行きます。／一人で 行きます。",
        "purpose": "Nói đi cùng với ai. Đi một mình dùng 一人で.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi đi siêu thị với mẹ.",
            "ja": "母とスーパーへ行きます。",
            "kana": "ははとスーパーへいきます。"
          },
          {
            "n": 2,
            "vi": "Tôi đến công ty một mình.",
            "ja": "一人で会社へ行きます。",
            "kana": "ひとりでかいしゃへいきます。"
          },
          {
            "n": 3,
            "vi": "Tối nay bạn sẽ đi nhà hàng với ai?",
            "ja": "今晩、だれとレストランへ行きますか。",
            "kana": "こんばん、だれとレストランへいきますか。"
          },
          {
            "n": 4,
            "vi": "Tôi sẽ đi với bạn trai.",
            "ja": "彼氏と行きます。",
            "kana": "かれしといきます。"
          }
        ]
      },
      {
        "group": "Thời điểm đi, đến, về",
        "syntax": "N thời gian［に］行きます／来ます／帰ります。",
        "purpose": "Nói đi, đến hoặc về vào một thời điểm.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi đi tới trường lúc 8 giờ.",
            "ja": "8時に学校へ行きます。",
            "kana": "はちじにがっこうへいきます。"
          },
          {
            "n": 2,
            "vi": "Tôi sẽ đi Nhật vào ngày 3 tháng 10.",
            "ja": "10月3日に日本へ行きます。",
            "kana": "じゅうがつみっかにほんへいきます。"
          },
          {
            "n": 3,
            "vi": "Bao giờ bạn về nước thế?",
            "ja": "いつ国へ帰りますか。",
            "kana": "いつくにへかえりますか。"
          },
          {
            "n": 4,
            "vi": "Tôi sẽ về vào ngày 17 tháng 4.",
            "ja": "4月17日に帰ります。",
            "kana": "しがつじゅうしちにちにかえります。"
          }
        ]
      }
    ]
  },
  {
    "id": 6,
    "title": "Cùng ăn mì ramen thôi",
    "cando": "Miêu tả hành động có chủ ý. Mời, rủ ai đó cùng làm gì.",
    "vocab": [
      {
        "group": "A. Động từ",
        "items": [
          {
            "n": 1,
            "ja": "食べます",
            "vi": "ăn",
            "kana": "たべます"
          },
          {
            "n": 2,
            "ja": "飲みます",
            "vi": "uống",
            "kana": "のみます"
          },
          {
            "n": 3,
            "ja": "吸います",
            "vi": "hút [thuốc]",
            "kana": "すいます",
            "hint": "タバコを～"
          },
          {
            "n": 4,
            "ja": "見ます",
            "vi": "nhìn, xem",
            "kana": "みます"
          },
          {
            "n": 5,
            "ja": "聞きます",
            "vi": "nghe",
            "kana": "ききます"
          },
          {
            "n": 6,
            "ja": "読みます",
            "vi": "đọc",
            "kana": "よみます"
          },
          {
            "n": 7,
            "ja": "書きます",
            "vi": "viết",
            "kana": "かきます"
          },
          {
            "n": 8,
            "ja": "言います",
            "vi": "nói",
            "kana": "いいます"
          },
          {
            "n": 9,
            "ja": "買います",
            "vi": "mua",
            "kana": "かいます"
          },
          {
            "n": 10,
            "ja": "とります",
            "vi": "chụp [hình]",
            "hint": "写真を～",
            "ok": [
              "取ります",
              "撮ります"
            ]
          },
          {
            "n": 11,
            "ja": "します",
            "vi": "làm / chơi"
          },
          {
            "n": 12,
            "ja": "会います",
            "vi": "gặp [bạn]",
            "kana": "あいます",
            "hint": "友達に～"
          }
        ]
      },
      {
        "group": "B. Danh từ",
        "items": [
          {
            "n": 13,
            "ja": "ご飯",
            "vi": "cơm / bữa cơm",
            "kana": "ごはん"
          },
          {
            "n": 14,
            "ja": "朝ごはん",
            "vi": "bữa sáng",
            "kana": "あさごはん",
            "ok": [
              "朝ご飯"
            ]
          },
          {
            "n": 15,
            "ja": "昼ごはん",
            "vi": "bữa trưa",
            "kana": "ひるごはん",
            "ok": [
              "昼ご飯"
            ]
          },
          {
            "n": 16,
            "ja": "晩ごはん",
            "vi": "bữa tối",
            "kana": "ばんごはん",
            "ok": [
              "晩御飯",
              "晩ごはん"
            ]
          },
          {
            "n": 17,
            "ja": "パン",
            "vi": "bánh mì"
          },
          {
            "n": 18,
            "ja": "卵",
            "vi": "trứng",
            "kana": "たまご"
          },
          {
            "n": 19,
            "ja": "魚",
            "vi": "cá",
            "kana": "さかな"
          },
          {
            "n": 20,
            "ja": "野菜",
            "vi": "rau",
            "kana": "やさい"
          },
          {
            "n": 21,
            "ja": "果物",
            "vi": "trái cây",
            "kana": "くだもの"
          },
          {
            "n": 22,
            "ja": "水",
            "vi": "nước",
            "kana": "みず"
          },
          {
            "n": 23,
            "ja": "ジュース",
            "vi": "nước trái cây"
          },
          {
            "n": 24,
            "ja": "お茶",
            "vi": "trà",
            "kana": "おちゃ"
          },
          {
            "n": 25,
            "ja": "ビール",
            "vi": "bia"
          },
          {
            "n": 26,
            "ja": "紅茶",
            "vi": "hồng trà, trà đen",
            "kana": "こうちゃ"
          },
          {
            "n": 27,
            "ja": "お酒",
            "vi": "rượu",
            "kana": "おさけ"
          },
          {
            "n": 28,
            "ja": "牛乳",
            "vi": "sữa bò",
            "kana": "ぎゅうにゅう"
          },
          {
            "n": 29,
            "ja": "肉",
            "vi": "thịt",
            "kana": "にく"
          },
          {
            "n": 30,
            "ja": "ミルク",
            "vi": "sữa"
          },
          {
            "n": 31,
            "ja": "タバコ",
            "vi": "thuốc lá",
            "ok": [
              "たばこ"
            ]
          },
          {
            "n": 32,
            "ja": "手紙",
            "vi": "thư",
            "kana": "てがみ"
          },
          {
            "n": 33,
            "ja": "レポート",
            "vi": "báo cáo"
          },
          {
            "n": 34,
            "ja": "写真",
            "vi": "bức hình, ảnh",
            "kana": "しゃしん"
          },
          {
            "n": 35,
            "ja": "ビデオ",
            "vi": "video"
          },
          {
            "n": 36,
            "ja": "店",
            "vi": "cửa hàng",
            "kana": "みせ"
          },
          {
            "n": 37,
            "ja": "喫茶店",
            "vi": "quán nước",
            "kana": "きっさてん"
          },
          {
            "n": 38,
            "ja": "庭",
            "vi": "sân, vườn",
            "kana": "にわ"
          },
          {
            "n": 39,
            "ja": "宿題",
            "vi": "[làm] bài tập",
            "kana": "しゅくだい",
            "hint": "～をします"
          },
          {
            "n": 40,
            "ja": "テニス",
            "vi": "[chơi] tennis",
            "hint": "～をします"
          },
          {
            "n": 41,
            "ja": "サッカー",
            "vi": "[chơi] đá bóng",
            "hint": "～をします"
          },
          {
            "n": 42,
            "ja": "音楽",
            "vi": "[nghe] nhạc",
            "kana": "おんがく",
            "hint": "～を聞きます"
          },
          {
            "n": 43,
            "ja": "お花見",
            "vi": "ngắm hoa",
            "kana": "おはなみ",
            "hint": "～をします"
          },
          {
            "n": 44,
            "ja": "映画",
            "vi": "[xem] phim",
            "kana": "えいが",
            "hint": "～を見ます"
          }
        ]
      },
      {
        "group": "C. Phó từ",
        "items": [
          {
            "n": 45,
            "ja": "一緒に",
            "vi": "cùng nhau",
            "kana": "いっしょに"
          },
          {
            "n": 46,
            "ja": "ちょっと",
            "vi": "một chút"
          },
          {
            "n": 47,
            "ja": "いつも",
            "vi": "luôn luôn, lúc nào cũng"
          },
          {
            "n": 48,
            "ja": "ときどき",
            "vi": "thỉnh thoảng",
            "ok": [
              "時々"
            ]
          },
          {
            "n": 49,
            "ja": "それから",
            "vi": "sau đó, tiếp theo"
          }
        ]
      },
      {
        "group": "D. Câu nói hội thoại trong bài",
        "items": [
          {
            "n": 50,
            "ja": "いいですね",
            "vi": "Được đấy nhỉ / Hay quá."
          },
          {
            "n": 51,
            "ja": "わかりました",
            "vi": "Tôi hiểu rồi."
          },
          {
            "n": 52,
            "ja": "じゃ、また",
            "vi": "Gặp sau nhé.",
            "ok": [
              "じゃあまた",
              "じゃまた"
            ]
          },
          {
            "n": 53,
            "ja": "ごちそうさまでした",
            "vi": "Cảm ơn vì bữa ăn.",
            "ok": [
              "ごちそうさま"
            ]
          },
          {
            "n": 54,
            "ja": "いただきます",
            "vi": "Tôi sẽ ăn ngon miệng ạ."
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "NをVます",
        "syntax": "N を Vます。",
        "purpose": "Nói hành động có đối tượng. を đánh dấu tân ngữ.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi xem tin tức.",
            "ja": "ニュースを見ます。",
            "kana": "ニュースをみます。"
          },
          {
            "n": 2,
            "vi": "Tôi ăn bánh gấu Koala.",
            "ja": "コアラのマーチを食べます。",
            "kana": "コアラのマーチをたべます。"
          },
          {
            "n": 3,
            "vi": "Tôi chơi tennis.",
            "ja": "テニスをします。",
            "kana": "テニスをします。"
          },
          {
            "n": 4,
            "vi": "Tôi làm bài tập.",
            "ja": "宿題をします。",
            "kana": "しゅくだいをします。"
          },
          {
            "n": 5,
            "vi": "Bạn đang làm gì thế?",
            "ja": "何をしますか。",
            "kana": "なにをしますか。"
          },
          {
            "n": 6,
            "vi": "Tôi không làm gì cả.",
            "ja": "何もしません。",
            "kana": "なにもしません。"
          }
        ]
      },
      {
        "group": "N地点でVます",
        "syntax": "N地点 で Vます。",
        "purpose": "Nói hành động được làm ở đâu.",
        "items": [
          {
            "n": 1,
            "vi": "Sáng nay tôi đã uống cà phê ở quán giải khát.",
            "ja": "今朝喫茶店でコーヒーを飲みました。",
            "kana": "けさきっさてんでコーヒーをのみました。"
          },
          {
            "n": 2,
            "vi": "Tôi ăn gà ở KFC.",
            "ja": "ケンタッキーでチキンを食べます。",
            "kana": "ケンタッキーでチキンをたべます。"
          },
          {
            "n": 3,
            "vi": "Bạn đã ăn sáng ở đâu?",
            "ja": "どこで朝ごはんを食べましたか。",
            "kana": "どこであさごはんをたべましたか。"
          },
          {
            "n": 4,
            "vi": "Tôi đã ăn ở nhà.",
            "ja": "うちで食べました。",
            "kana": "うちでたべました。"
          }
        ]
      },
      {
        "group": "Vませんか",
        "syntax": "［いっしょに］Vませんか。",
        "purpose": "Mời rủ người khác cùng làm việc gì.",
        "items": [
          {
            "n": 1,
            "vi": "Cùng đi ăn trưa với mình không?",
            "ja": "一緒にランチを食べませんか。",
            "kana": "いっしょにランチをたべませんか。"
          },
          {
            "n": 2,
            "vi": "Tối nay đi uống bia không?",
            "ja": "今晩、一緒にビールを飲みませんか。",
            "kana": "こんばん、いっしょにビールをのみませんか。"
          },
          {
            "n": 3,
            "vi": "Ừ, được đấy nhỉ.",
            "ja": "ええ、いいですね。",
            "kana": "ええ、いいですね。"
          }
        ]
      },
      {
        "group": "Vましょう",
        "syntax": "Vましょう。",
        "purpose": "Đồng ý lời mời hoặc rủ nhau làm việc gì.",
        "items": [
          {
            "n": 1,
            "vi": "Ừ, đi thôi!",
            "ja": "ええ、行きましょう。",
            "kana": "ええ、いきましょう。"
          },
          {
            "n": 2,
            "vi": "Đi mua sắm thôi!",
            "ja": "ショッピングに行きましょう。",
            "kana": "ショッピングにいきましょう。"
          },
          {
            "n": 3,
            "vi": "Cùng ăn mì ramen thôi!",
            "ja": "ラーメンを食べましょう。",
            "kana": "ラーメンをたべましょう。"
          }
        ]
      }
    ]
  },
  {
    "id": 7,
    "title": "Tôi tặng hoa cho mẹ",
    "cando": "Nói về cho, nhận. Làm việc bằng công cụ. Diễn đạt đã làm xong.",
    "vocab": [
      {
        "group": "A. Động từ",
        "items": [
          {
            "n": 1,
            "ja": "切ります",
            "vi": "cắt",
            "kana": "きります"
          },
          {
            "n": 2,
            "ja": "送ります",
            "vi": "gửi",
            "kana": "おくります"
          },
          {
            "n": 3,
            "ja": "あげます",
            "vi": "cho, biếu, tặng"
          },
          {
            "n": 4,
            "ja": "もらいます",
            "vi": "nhận"
          },
          {
            "n": 5,
            "ja": "貸します",
            "vi": "cho mượn, cho vay",
            "kana": "かします"
          },
          {
            "n": 6,
            "ja": "借ります",
            "vi": "mượn, vay",
            "kana": "かります"
          },
          {
            "n": 7,
            "ja": "教えます",
            "vi": "dạy",
            "kana": "おしえます"
          },
          {
            "n": 8,
            "ja": "習います",
            "vi": "học tập",
            "kana": "ならいます"
          },
          {
            "n": 9,
            "ja": "かけます",
            "vi": "gọi [điện thoại]",
            "hint": "電話を～"
          }
        ]
      },
      {
        "group": "B. Danh từ",
        "items": [
          {
            "n": 10,
            "ja": "手",
            "vi": "tay",
            "kana": "て"
          },
          {
            "n": 11,
            "ja": "箸",
            "vi": "đũa",
            "kana": "はし"
          },
          {
            "n": 12,
            "ja": "スプーン",
            "vi": "thìa"
          },
          {
            "n": 13,
            "ja": "ナイフ",
            "vi": "dao"
          },
          {
            "n": 14,
            "ja": "フォーク",
            "vi": "dĩa, nĩa"
          },
          {
            "n": 15,
            "ja": "はさみ",
            "vi": "kéo"
          },
          {
            "n": 16,
            "ja": "ケータイ",
            "vi": "điện thoại di động"
          },
          {
            "n": 17,
            "ja": "メール",
            "vi": "mail"
          },
          {
            "n": 18,
            "ja": "年賀状",
            "vi": "thiệp mừng năm mới",
            "kana": "ねんがじょう"
          },
          {
            "n": 19,
            "ja": "パンチ",
            "vi": "cái đục lỗ"
          },
          {
            "n": 20,
            "ja": "ホッチキス",
            "vi": "cái dập ghim"
          },
          {
            "n": 21,
            "ja": "セロテープ",
            "vi": "băng dính"
          },
          {
            "n": 22,
            "ja": "料理",
            "vi": "món ăn",
            "kana": "りょうり"
          },
          {
            "n": 23,
            "ja": "消しゴム",
            "vi": "cục tẩy",
            "kana": "けしゴム",
            "ok": [
              "けしごむ"
            ]
          },
          {
            "n": 24,
            "ja": "紙",
            "vi": "giấy",
            "kana": "かみ"
          },
          {
            "n": 25,
            "ja": "花",
            "vi": "hoa",
            "kana": "はな"
          },
          {
            "n": 26,
            "ja": "シャツ",
            "vi": "áo sơ mi"
          },
          {
            "n": 27,
            "ja": "プレゼント",
            "vi": "quà tặng"
          },
          {
            "n": 28,
            "ja": "荷物",
            "vi": "đồ đạc, hành lý",
            "kana": "にもつ"
          },
          {
            "n": 29,
            "ja": "お金",
            "vi": "tiền",
            "kana": "おかね"
          },
          {
            "n": 30,
            "ja": "切符",
            "vi": "vé (tàu, xe,...)",
            "kana": "きっぷ"
          },
          {
            "n": 31,
            "ja": "クリスマス",
            "vi": "Giáng sinh"
          },
          {
            "n": 32,
            "ja": "えんぴつ",
            "vi": "bút chì",
            "ok": [
              "鉛筆"
            ]
          },
          {
            "n": 33,
            "ja": "字",
            "vi": "chữ",
            "kana": "じ"
          },
          {
            "n": 34,
            "ja": "ヘッドホン",
            "vi": "tai nghe"
          },
          {
            "n": 35,
            "ja": "食べ物",
            "vi": "đồ ăn",
            "kana": "たべもの"
          }
        ]
      },
      {
        "group": "C. Phó từ",
        "items": [
          {
            "n": 36,
            "ja": "もう",
            "vi": "đã, rồi"
          },
          {
            "n": 37,
            "ja": "まだ",
            "vi": "vẫn (chưa, còn)"
          },
          {
            "n": 38,
            "ja": "これから",
            "vi": "sau đó, từ bây giờ"
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "NでVます",
        "syntax": "N công cụ で Vます。",
        "purpose": "Nói làm việc gì bằng công cụ hoặc cách thức nào.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi viết chữ bằng bút chì.",
            "ja": "えんぴつで字を書きます。",
            "kana": "えんぴつでじをかきます。",
            "ok": [
              "鉛筆で字を書きます。"
            ]
          },
          {
            "n": 2,
            "vi": "Tôi học tiếng Nhật bằng máy tính.",
            "ja": "パソコンで日本語を勉強します。",
            "kana": "パソコンでにほんごをべんきょうします。"
          },
          {
            "n": 3,
            "vi": "Người Việt Nam ăn phở bằng gì?",
            "ja": "ベトナム人は何でフォーを食べますか。",
            "kana": "ベトナムじんはなにでフォーをたべますか。"
          },
          {
            "n": 4,
            "vi": "Ăn bằng đũa.",
            "ja": "はしで食べます。",
            "kana": "はしでたべます。"
          },
          {
            "n": 5,
            "vi": "Konnichiwa trong tiếng Anh nói như thế nào?",
            "ja": "「こんにちは」は英語で何ですか。",
            "kana": "こんにちははえいごでなんですか。"
          }
        ]
      },
      {
        "group": "あげます",
        "syntax": "[Aは] Bに Nを あげます。",
        "purpose": "Nói tặng hoặc cho ai cái gì. Không dùng khi người nhận là tôi.",
        "items": [
          {
            "n": 1,
            "vi": "Chị Satou tặng quà cho cô giáo.",
            "ja": "佐藤さんは先生にプレゼントをあげます。",
            "kana": "さとうさんはせんせいにプレゼントをあげます。"
          },
          {
            "n": 2,
            "vi": "Tôi tặng hoa cho mẹ.",
            "ja": "母に花をあげます。",
            "kana": "ははにはなをあげます。",
            "ok": [
              "私は母に花をあげます。"
            ]
          },
          {
            "n": 3,
            "vi": "Tôi cho chị An mượn ô.",
            "ja": "アンさんにかさを貸します。",
            "kana": "アンさんにかさをかします。"
          },
          {
            "n": 4,
            "vi": "Bạn viết thư cho ai thế?",
            "ja": "だれに手紙を書きますか。",
            "kana": "だれにてがみをかきますか。"
          }
        ]
      },
      {
        "group": "もらいます",
        "syntax": "[Bは] Aに／から Nを もらいます。",
        "purpose": "Nói nhận được cái gì từ ai.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi đã nhận quyển sổ tay từ cô Linh.",
            "ja": "リン先生に手帳をもらいました。",
            "kana": "リンせんせいにてちょうをもらいました。"
          },
          {
            "n": 2,
            "vi": "Anh Long đã nhận tiền từ trường học.",
            "ja": "ロンさんは学校からお金をもらいました。",
            "kana": "ロンさんはがっこうからおかねをもらいました。"
          },
          {
            "n": 3,
            "vi": "Tôi mượn tai nghe từ anh trai.",
            "ja": "兄にヘッドホンを借ります。",
            "kana": "あににヘッドホンをかります。"
          }
        ]
      },
      {
        "group": "もうVました",
        "syntax": "もう Vました。",
        "purpose": "Nói một việc đã hoàn thành.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi đã đi Pháp rồi.",
            "ja": "私はもうフランスへ行きました。",
            "kana": "わたしはもうフランスへいきました。"
          },
          {
            "n": 2,
            "vi": "Bạn đã ăn natto chưa?",
            "ja": "もうなっとうを食べましたか。",
            "kana": "もうなっとうをたべましたか。"
          },
          {
            "n": 3,
            "vi": "Chưa, bây giờ tôi sẽ ăn.",
            "ja": "いいえ、まだです。これから食べます。",
            "kana": "いいえ、まだです。これからたべます。"
          }
        ]
      }
    ]
  },
  {
    "id": 8,
    "title": "Cuộc sống ở Nhật thế nào?",
    "cando": "Miêu tả sự vật, sự việc và diễn tả cảm nhận. Làm quen với tính từ.",
    "vocab": [
      {
        "group": "A. Tính từ đuôi な",
        "items": [
          {
            "n": 1,
            "ja": "ハンサム",
            "vi": "đẹp trai",
            "ok": [
              "ハンサムな",
              "ハンサム[な]"
            ]
          },
          {
            "n": 2,
            "ja": "きれい",
            "vi": "đẹp, sạch sẽ",
            "ok": [
              "きれいな",
              "きれい[な]"
            ]
          },
          {
            "n": 3,
            "ja": "静か",
            "vi": "yên tĩnh",
            "kana": "しずか",
            "ok": [
              "静かな",
              "しずかな"
            ]
          },
          {
            "n": 4,
            "ja": "にぎやか",
            "vi": "náo nhiệt",
            "ok": [
              "にぎやかな"
            ]
          },
          {
            "n": 5,
            "ja": "有名",
            "vi": "nổi tiếng",
            "kana": "ゆうめい",
            "ok": [
              "有名な",
              "ゆうめいな"
            ]
          },
          {
            "n": 6,
            "ja": "親切",
            "vi": "thân thiện",
            "kana": "しんせつ",
            "ok": [
              "親切な",
              "しんせつな"
            ]
          },
          {
            "n": 7,
            "ja": "元気",
            "vi": "khỏe mạnh",
            "kana": "げんき",
            "ok": [
              "元気な",
              "げんきな"
            ]
          },
          {
            "n": 8,
            "ja": "暇",
            "vi": "rảnh",
            "kana": "ひま",
            "ok": [
              "暇な",
              "ひまな"
            ]
          },
          {
            "n": 9,
            "ja": "便利",
            "vi": "tiện lợi",
            "kana": "べんり",
            "ok": [
              "便利な",
              "べんりな"
            ]
          },
          {
            "n": 10,
            "ja": "すてき",
            "vi": "tuyệt vời",
            "ok": [
              "すてきな"
            ]
          },
          {
            "n": 11,
            "ja": "大変",
            "vi": "vất vả",
            "kana": "たいへん",
            "ok": [
              "大変な",
              "たいへんな"
            ]
          }
        ]
      },
      {
        "group": "B. Tính từ đuôi い",
        "items": [
          {
            "n": 12,
            "ja": "大きい",
            "vi": "lớn",
            "kana": "おおきい"
          },
          {
            "n": 13,
            "ja": "小さい",
            "vi": "nhỏ",
            "kana": "ちいさい"
          },
          {
            "n": 14,
            "ja": "多い",
            "vi": "nhiều",
            "kana": "おおい"
          },
          {
            "n": 15,
            "ja": "少ない",
            "vi": "ít",
            "kana": "すくない"
          },
          {
            "n": 16,
            "ja": "厳しい",
            "vi": "nghiêm khắc",
            "kana": "きびしい"
          },
          {
            "n": 17,
            "ja": "新しい",
            "vi": "mới",
            "kana": "あたらしい"
          },
          {
            "n": 18,
            "ja": "古い",
            "vi": "cũ",
            "kana": "ふるい"
          },
          {
            "n": 19,
            "ja": "いい",
            "vi": "tốt",
            "ok": [
              "よい"
            ]
          },
          {
            "n": 20,
            "ja": "悪い",
            "vi": "xấu",
            "kana": "わるい"
          },
          {
            "n": 21,
            "ja": "暑い",
            "vi": "nóng (thời tiết)",
            "kana": "あつい"
          },
          {
            "n": 22,
            "ja": "熱い",
            "vi": "nóng (đồ ăn, cảm giác)",
            "kana": "あつい"
          },
          {
            "n": 23,
            "ja": "寒い",
            "vi": "lạnh (thời tiết)",
            "kana": "さむい"
          },
          {
            "n": 24,
            "ja": "冷たい",
            "vi": "lạnh (đồ ăn, cảm giác)",
            "kana": "つめたい"
          },
          {
            "n": 25,
            "ja": "難しい",
            "vi": "khó",
            "kana": "むずかしい"
          },
          {
            "n": 26,
            "ja": "やさしい",
            "vi": "dễ",
            "ok": [
              "易しい"
            ]
          },
          {
            "n": 27,
            "ja": "高い",
            "vi": "đắt, cao",
            "kana": "たかい"
          },
          {
            "n": 28,
            "ja": "安い",
            "vi": "rẻ",
            "kana": "やすい"
          },
          {
            "n": 29,
            "ja": "低い",
            "vi": "thấp",
            "kana": "ひくい"
          },
          {
            "n": 30,
            "ja": "面白い",
            "vi": "thú vị",
            "kana": "おもしろい"
          },
          {
            "n": 31,
            "ja": "おいしい",
            "vi": "ngon",
            "ok": [
              "美味しい"
            ]
          },
          {
            "n": 32,
            "ja": "忙しい",
            "vi": "bận",
            "kana": "いそがしい"
          },
          {
            "n": 33,
            "ja": "楽しい",
            "vi": "vui",
            "kana": "たのしい"
          },
          {
            "n": 34,
            "ja": "早い",
            "vi": "sớm / nhanh",
            "kana": "はやい",
            "ok": [
              "速い",
              "早い／速い"
            ]
          },
          {
            "n": "",
            "ja": "速い",
            "vi": "nhanh",
            "kana": "はやい"
          },
          {
            "n": 35,
            "ja": "遅い",
            "vi": "chậm, trễ",
            "kana": "おそい"
          },
          {
            "n": 36,
            "ja": "広い",
            "vi": "rộng",
            "kana": "ひろい"
          },
          {
            "n": 37,
            "ja": "狭い",
            "vi": "hẹp",
            "kana": "せまい"
          },
          {
            "n": 38,
            "ja": "かわいい",
            "vi": "dễ thương"
          },
          {
            "n": 39,
            "ja": "かっこいい",
            "vi": "ngầu, đẹp trai"
          },
          {
            "n": 40,
            "ja": "赤い",
            "vi": "đỏ",
            "kana": "あかい"
          },
          {
            "n": 41,
            "ja": "青い",
            "vi": "xanh",
            "kana": "あおい"
          },
          {
            "n": 42,
            "ja": "白い",
            "vi": "trắng",
            "kana": "しろい"
          },
          {
            "n": 43,
            "ja": "黒い",
            "vi": "đen",
            "kana": "くろい"
          }
        ]
      },
      {
        "group": "C. Danh từ",
        "items": [
          {
            "n": 44,
            "ja": "桜",
            "vi": "hoa anh đào",
            "kana": "さくら"
          },
          {
            "n": 45,
            "ja": "山",
            "vi": "núi",
            "kana": "やま"
          },
          {
            "n": 46,
            "ja": "町",
            "vi": "phố, thị trấn",
            "kana": "まち"
          },
          {
            "n": 47,
            "ja": "ところ",
            "vi": "nơi, điểm"
          },
          {
            "n": 48,
            "ja": "寮",
            "vi": "ký túc xá",
            "kana": "りょう"
          },
          {
            "n": 49,
            "ja": "服",
            "vi": "quần áo",
            "kana": "ふく"
          },
          {
            "n": 50,
            "ja": "ルール",
            "vi": "luật lệ"
          },
          {
            "n": 51,
            "ja": "生活",
            "vi": "cuộc sống",
            "kana": "せいかつ"
          },
          {
            "n": 52,
            "ja": "ルームメイト",
            "vi": "bạn cùng phòng"
          },
          {
            "n": 53,
            "ja": "お弁当",
            "vi": "cơm hộp",
            "kana": "おべんとう",
            "ok": [
              "弁当",
              "べんとう"
            ]
          }
        ]
      },
      {
        "group": "D. Phó từ",
        "items": [
          {
            "n": 54,
            "ja": "とても",
            "vi": "rất là"
          },
          {
            "n": 55,
            "ja": "あまり～ない",
            "vi": "không ~ lắm",
            "ok": [
              "あまり"
            ]
          },
          {
            "n": 56,
            "ja": "そして",
            "vi": "và, thêm nữa"
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "Tính từ đuôi な",
        "syntax": "N は Aなです。／Aなじゃありません。",
        "purpose": "Miêu tả đặc điểm bằng tính từ đuôi な.",
        "items": [
          {
            "n": 1,
            "vi": "Nhóm nhạc YOASOBI nổi tiếng.",
            "ja": "ヨアソビは有名です。",
            "kana": "ヨアソビはゆうめいです。"
          },
          {
            "n": 2,
            "vi": "Tôi không khỏe.",
            "ja": "私は元気じゃありません。",
            "kana": "わたしはげんきじゃありません。"
          },
          {
            "n": 3,
            "vi": "Nhóm nhạc YOASOBI rất nổi tiếng.",
            "ja": "ヨアソビはとても有名です。",
            "kana": "ヨアソビはとてもゆうめいです。"
          },
          {
            "n": 4,
            "vi": "Tôi không khỏe lắm.",
            "ja": "私はあまり元気じゃありません。",
            "kana": "わたしはあまりげんきじゃありません。"
          }
        ]
      },
      {
        "group": "Tính từ đuôi い",
        "syntax": "N は Aいです。／Aいくないです。",
        "purpose": "Miêu tả đặc điểm bằng tính từ đuôi い.",
        "items": [
          {
            "n": 1,
            "vi": "Chiếc điện thoại của tôi cũ.",
            "ja": "私のスマホは古いです。",
            "kana": "わたしのスマホはふるいです。"
          },
          {
            "n": 2,
            "vi": "Thời tiết tốt.",
            "ja": "天気はいいです。",
            "kana": "てんきはいいです。"
          },
          {
            "n": 3,
            "vi": "Thời tiết không được tốt.",
            "ja": "天気はよくないです。",
            "kana": "てんきはよくないです。"
          }
        ]
      },
      {
        "group": "Nはどうですか",
        "syntax": "N は どうですか。",
        "purpose": "Hỏi cảm tưởng hoặc ý kiến về một đối tượng.",
        "items": [
          {
            "n": 1,
            "vi": "Cuộc sống ở Nhật thế nào?",
            "ja": "日本の生活はどうですか。",
            "kana": "にほんのせいかつはどうですか。"
          },
          {
            "n": 2,
            "vi": "Rất tiện lợi.",
            "ja": "とても便利です。",
            "kana": "とてもべんりです。"
          },
          {
            "n": 3,
            "vi": "Không ngon lắm.",
            "ja": "あまりおいしくないです。",
            "kana": "あまりおいしくないです。"
          }
        ]
      },
      {
        "group": "そして／が",
        "syntax": "[Vế 1]。そして、[Vế 2]。／[Vế 1]が、[Vế 2]。",
        "purpose": "Nối hai đặc điểm cùng chiều bằng そして, trái chiều bằng が.",
        "items": [
          {
            "n": 1,
            "vi": "Luật lệ công ty nhiều và nghiêm khắc.",
            "ja": "会社のルールは多いです。そして、きびしいです。",
            "kana": "かいしゃのルールはおおいです。そして、きびしいです。"
          },
          {
            "n": 2,
            "vi": "Cuộc sống ở Nhật tiện lợi nhưng vất vả.",
            "ja": "日本の生活は便利ですが、大変です。",
            "kana": "にほんのせいかつはべんりですが、たいへんです。"
          }
        ]
      },
      {
        "group": "Aい／Aな N",
        "syntax": "N1 は Aい／Aな N2 です。",
        "purpose": "Dùng tính từ để bổ nghĩa cho danh từ.",
        "items": [
          {
            "n": 1,
            "vi": "Fuji Kaze là ca sĩ nổi tiếng.",
            "ja": "藤井風は有名な歌手です。",
            "kana": "ふじかぜはゆうめいなかしゅです。"
          },
          {
            "n": 2,
            "vi": "Đây là cơm hộp dễ thương.",
            "ja": "これはかわいいお弁当です。",
            "kana": "これはかわいいおべんとうです。"
          },
          {
            "n": 3,
            "vi": "Hokkaido là nơi như thế nào?",
            "ja": "北海道はどんなところですか。",
            "kana": "ほっかいどうはどんなところですか。"
          },
          {
            "n": 4,
            "vi": "Là một nơi đẹp.",
            "ja": "きれいなところです。",
            "kana": "きれいなところです。"
          }
        ]
      }
    ]
  },
  {
    "id": 9,
    "title": "Tôi thích thịt bò Kobe",
    "cando": "Nói sở thích, sở trường, hiểu biết, sở hữu và lý do.",
    "vocab": [
      {
        "group": "A. Động từ",
        "items": [
          {
            "n": 1,
            "ja": "わかります",
            "vi": "hiểu, nắm được",
            "ok": [
              "分かります"
            ]
          },
          {
            "n": 2,
            "ja": "あります",
            "vi": "có (sở hữu đồ vật)"
          }
        ]
      },
      {
        "group": "B. Tính từ",
        "items": [
          {
            "n": 3,
            "ja": "好き",
            "vi": "thích",
            "kana": "すき",
            "ok": [
              "好きな",
              "すきな"
            ]
          },
          {
            "n": 4,
            "ja": "嫌い",
            "vi": "ghét, không thích",
            "kana": "きらい",
            "ok": [
              "嫌いな",
              "きらいな"
            ]
          },
          {
            "n": 5,
            "ja": "上手",
            "vi": "giỏi, khéo",
            "kana": "じょうず",
            "ok": [
              "上手な",
              "じょうずな"
            ]
          },
          {
            "n": 6,
            "ja": "下手",
            "vi": "kém, dở",
            "kana": "へた",
            "ok": [
              "下手な",
              "へたな"
            ]
          }
        ]
      },
      {
        "group": "C. Danh từ",
        "items": [
          {
            "n": 7,
            "ja": "料理",
            "vi": "[nấu] món ăn",
            "kana": "りょうり",
            "hint": "～をします"
          },
          {
            "n": 8,
            "ja": "スポーツ",
            "vi": "[chơi] thể thao",
            "hint": "～をします"
          },
          {
            "n": 9,
            "ja": "野球",
            "vi": "[chơi] bóng chày",
            "kana": "やきゅう",
            "hint": "～をします"
          },
          {
            "n": 10,
            "ja": "ダンス",
            "vi": "nhảy, khiêu vũ",
            "hint": "～をします"
          },
          {
            "n": 11,
            "ja": "旅行",
            "vi": "[đi] du lịch",
            "kana": "りょこう",
            "hint": "～をします"
          },
          {
            "n": 12,
            "ja": "コンサート",
            "vi": "buổi hòa nhạc"
          },
          {
            "n": 13,
            "ja": "クラシック",
            "vi": "nhạc cổ điển"
          },
          {
            "n": 14,
            "ja": "ジャズ",
            "vi": "nhạc jazz"
          },
          {
            "n": 15,
            "ja": "細かいお金",
            "vi": "tiền lẻ",
            "kana": "こまかいおかね"
          },
          {
            "n": 16,
            "ja": "チケット",
            "vi": "vé (xem phim,...)"
          },
          {
            "n": 17,
            "ja": "時間",
            "vi": "thời gian",
            "kana": "じかん"
          },
          {
            "n": 18,
            "ja": "用事",
            "vi": "việc bận",
            "kana": "ようじ"
          },
          {
            "n": 19,
            "ja": "約束",
            "vi": "cuộc hẹn, lời hứa",
            "kana": "やくそく",
            "hint": "～をします"
          },
          {
            "n": 20,
            "ja": "アルバイト",
            "vi": "làm thêm",
            "hint": "～をします"
          },
          {
            "n": 21,
            "ja": "絵",
            "vi": "tranh, hội họa",
            "kana": "え"
          },
          {
            "n": 22,
            "ja": "歌舞伎",
            "vi": "kịch kabuki",
            "kana": "かぶき"
          },
          {
            "n": 23,
            "ja": "飲み物",
            "vi": "đồ uống",
            "kana": "のみもの"
          },
          {
            "n": 24,
            "ja": "食べ物",
            "vi": "đồ ăn",
            "kana": "たべもの"
          },
          {
            "n": 25,
            "ja": "子ども",
            "vi": "trẻ em, con nít, con cái",
            "kana": "こども",
            "ok": [
              "子供",
              "こども"
            ]
          },
          {
            "n": 26,
            "ja": "奥さん",
            "vi": "vợ (người ta)",
            "kana": "おくさん"
          },
          {
            "n": 27,
            "ja": "ご主人",
            "vi": "chồng (người ta)",
            "kana": "ごしゅじん",
            "ok": [
              "旦那さん",
              "だんなさん"
            ]
          },
          {
            "n": "",
            "ja": "旦那さん",
            "vi": "chồng (người ta, cách nói khác)",
            "kana": "だんなさん"
          },
          {
            "n": 28,
            "ja": "妻",
            "vi": "vợ (của mình)",
            "kana": "つま",
            "ok": [
              "家内",
              "かない",
              "妻／家内"
            ]
          },
          {
            "n": "",
            "ja": "家内",
            "vi": "vợ (của mình)",
            "kana": "かない"
          },
          {
            "n": 29,
            "ja": "夫",
            "vi": "chồng (của mình)",
            "kana": "おっと",
            "ok": [
              "主人",
              "しゅじん",
              "旦那",
              "だんな"
            ]
          },
          {
            "n": "",
            "ja": "主人",
            "vi": "chồng (của mình)",
            "kana": "しゅじん"
          },
          {
            "n": "",
            "ja": "旦那",
            "vi": "chồng (của mình)",
            "kana": "だんな"
          }
        ]
      },
      {
        "group": "D. Phó từ chỉ mức độ, số lượng",
        "items": [
          {
            "n": 30,
            "ja": "よく",
            "vi": "tốt, rõ (chỉ mức độ)"
          },
          {
            "n": 31,
            "ja": "だいたい",
            "vi": "đại khái"
          },
          {
            "n": 32,
            "ja": "たくさん",
            "vi": "nhiều"
          },
          {
            "n": 33,
            "ja": "少し",
            "vi": "một ít",
            "kana": "すこし"
          },
          {
            "n": 34,
            "ja": "全然",
            "vi": "hoàn toàn",
            "kana": "ぜんぜん"
          }
        ]
      },
      {
        "group": "E. Từ vựng hội thoại",
        "items": [
          {
            "n": 35,
            "ja": "残念ですが",
            "vi": "Tôi xin lỗi (nhưng...) / Đáng tiếc là...",
            "kana": "ざんねんですが"
          },
          {
            "n": 36,
            "ja": "だめですか",
            "vi": "Không được à?",
            "ok": [
              "駄目ですか"
            ]
          },
          {
            "n": 37,
            "ja": "また今度お願いします",
            "vi": "Hẹn anh/chị lần sau vậy.",
            "kana": "またこんどおねがいします"
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "Nが好き／嫌い／上手／下手",
        "syntax": "N が 好き／嫌い／上手／下手 です。",
        "purpose": "Nói thích, ghét, giỏi hoặc kém. Tân ngữ đi với が.",
        "items": [
          {
            "n": 1,
            "vi": "Bạn Haruko thích tennis.",
            "ja": "はるこさんはテニスが好きです。",
            "kana": "はるこさんはテニスがすきです。"
          },
          {
            "n": 2,
            "vi": "Tôi ghét hồng trà.",
            "ja": "私は紅茶が嫌いです。",
            "kana": "わたしはこうちゃがきらいです。"
          },
          {
            "n": 3,
            "vi": "Anh Yamada giỏi khiêu vũ.",
            "ja": "やまださんはダンスが上手です。",
            "kana": "やまださんはダンスがじょうずです。"
          },
          {
            "n": 4,
            "vi": "Tôi không thích karaoke cho lắm.",
            "ja": "カラオケがあまり好きじゃありません。",
            "kana": "カラオケがあまりすきじゃありません。"
          },
          {
            "n": 5,
            "vi": "Bạn thích gì?",
            "ja": "何が好きですか。",
            "kana": "なにがすきですか。"
          }
        ]
      },
      {
        "group": "Nがわかります／あります",
        "syntax": "N が わかります／あります。",
        "purpose": "Nói hiểu biết hoặc sở hữu cái gì.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi hiểu tiếng Việt.",
            "ja": "ベトナム語がわかります。",
            "kana": "ベトナムごがわかります。"
          },
          {
            "n": 2,
            "vi": "Tôi có áo phông mới.",
            "ja": "新しいTシャツがあります。",
            "kana": "あたらしいティーシャツがあります。"
          },
          {
            "n": 3,
            "vi": "Tôi hiểu đại khái tiếng Nhật.",
            "ja": "日本語がだいたいわかります。",
            "kana": "にほんごがだいたいわかります。"
          },
          {
            "n": 4,
            "vi": "Tôi hoàn toàn không có tiền.",
            "ja": "お金がぜんぜんありません。",
            "kana": "おかねがぜんぜんありません。"
          },
          {
            "n": 5,
            "vi": "Bạn có đồng hồ đeo tay không?",
            "ja": "腕時計がありますか。",
            "kana": "うでどけいがありますか。"
          }
        ]
      },
      {
        "group": "どんなNが好きですか",
        "syntax": "どんな N が 好きですか。",
        "purpose": "Hỏi thích, ghét, giỏi loại nào.",
        "items": [
          {
            "n": 1,
            "vi": "Bạn thích thể loại phim nào?",
            "ja": "どんな映画が好きですか。",
            "kana": "どんなえいががすきですか。"
          },
          {
            "n": 2,
            "vi": "Tôi thích phim Hàn Quốc.",
            "ja": "韓国の映画が好きです。",
            "kana": "かんこくのえいががすきです。"
          },
          {
            "n": 3,
            "vi": "Bạn giỏi nấu món nào?",
            "ja": "どんな料理が上手ですか。",
            "kana": "どんなりょうりがじょうずですか。"
          }
        ]
      },
      {
        "group": "～から、～",
        "syntax": "～から、～。／どうして ～か。",
        "purpose": "Nói lý do. Mệnh đề trước から là nguyên nhân.",
        "items": [
          {
            "n": 1,
            "vi": "Vì rất bận nên tôi không ăn trưa.",
            "ja": "とても忙しいですから、昼ごはんを食べません。",
            "kana": "とてもいそがしいですから、ひるごはんをたべません。"
          },
          {
            "n": 2,
            "vi": "Vì tôi không có thời gian.",
            "ja": "時間がありませんから。",
            "kana": "じかんがありませんから。"
          },
          {
            "n": 3,
            "vi": "Tại sao bạn uống nước ép mỗi ngày?",
            "ja": "どうして毎日ジュースを飲みますか。",
            "kana": "どうしてまいにちジュースをのみますか。"
          },
          {
            "n": 4,
            "vi": "Vì tôi thích.",
            "ja": "好きですから。",
            "kana": "すきですから。"
          }
        ]
      }
    ]
  },
  {
    "id": 10,
    "title": "Có con mèo bên cửa sổ",
    "cando": "Miêu tả vị trí có ai/cái gì ở đâu. Liệt kê đối tượng tiêu biểu.",
    "vocab": [
      {
        "group": "A. Động từ",
        "items": [
          {
            "n": 1,
            "ja": "あります",
            "vi": "ở (tồn tại đồ vật / cây cối)"
          },
          {
            "n": 2,
            "ja": "います",
            "vi": "ở (tồn tại người / động vật)"
          }
        ]
      },
      {
        "group": "B. Tính từ",
        "items": [
          {
            "n": 3,
            "ja": "いろいろ",
            "vi": "nhiều, đa dạng",
            "ok": [
              "いろいろな"
            ]
          }
        ]
      },
      {
        "group": "C. Danh từ chỉ người",
        "items": [
          {
            "n": 4,
            "ja": "男の人",
            "vi": "người đàn ông",
            "kana": "おとこのひと"
          },
          {
            "n": 5,
            "ja": "女の人",
            "vi": "người phụ nữ, người đàn bà",
            "kana": "おんなのひと"
          },
          {
            "n": 6,
            "ja": "男の子",
            "vi": "đứa bé trai, cậu con trai",
            "kana": "おとこのこ"
          },
          {
            "n": 7,
            "ja": "女の子",
            "vi": "đứa bé gái, cô con gái",
            "kana": "おんなのこ"
          }
        ]
      },
      {
        "group": "Danh từ chỉ động vật, cây cối",
        "items": [
          {
            "n": 8,
            "ja": "犬",
            "vi": "chó",
            "kana": "いぬ"
          },
          {
            "n": 9,
            "ja": "猫",
            "vi": "mèo",
            "kana": "ねこ"
          },
          {
            "n": 10,
            "ja": "パンダ",
            "vi": "gấu trúc"
          },
          {
            "n": 11,
            "ja": "象",
            "vi": "voi",
            "kana": "ぞう"
          },
          {
            "n": 12,
            "ja": "木",
            "vi": "cây, gỗ",
            "kana": "き"
          }
        ]
      },
      {
        "group": "Danh từ chỉ nơi chốn",
        "items": [
          {
            "n": 13,
            "ja": "コンビニ",
            "vi": "cửa hàng tiện lợi"
          },
          {
            "n": 14,
            "ja": "公園",
            "vi": "công viên",
            "kana": "こうえん"
          },
          {
            "n": 15,
            "ja": "～屋",
            "vi": "cửa hàng …",
            "kana": "や",
            "ok": [
              "屋",
              "や"
            ]
          },
          {
            "n": 16,
            "ja": "乗り場",
            "vi": "điểm đón taxi, tàu,...",
            "kana": "のりば"
          },
          {
            "n": 17,
            "ja": "～県",
            "vi": "tỉnh …",
            "kana": "けん",
            "ok": [
              "県",
              "けん"
            ]
          }
        ]
      },
      {
        "group": "Danh từ chỉ đồ vật",
        "items": [
          {
            "n": 18,
            "ja": "箱",
            "vi": "hộp",
            "kana": "はこ"
          },
          {
            "n": 19,
            "ja": "スイッチ",
            "vi": "công tắc"
          },
          {
            "n": 20,
            "ja": "ドア",
            "vi": "cửa"
          },
          {
            "n": 21,
            "ja": "窓",
            "vi": "cửa sổ",
            "kana": "まど"
          },
          {
            "n": 22,
            "ja": "ポスト",
            "vi": "hộp thư, hòm thư"
          },
          {
            "n": 23,
            "ja": "もの",
            "vi": "vật, đồ vật",
            "ok": [
              "物"
            ]
          },
          {
            "n": 24,
            "ja": "電池",
            "vi": "pin",
            "kana": "でんち"
          },
          {
            "n": 25,
            "ja": "ベッド",
            "vi": "giường"
          },
          {
            "n": 26,
            "ja": "棚",
            "vi": "cái giá, cái kệ",
            "kana": "たな"
          },
          {
            "n": 27,
            "ja": "ビル",
            "vi": "tòa nhà"
          },
          {
            "n": 28,
            "ja": "ATM",
            "vi": "máy rút tiền tự động"
          },
          {
            "n": 29,
            "ja": "冷蔵庫",
            "vi": "tủ lạnh",
            "kana": "れいぞうこ"
          },
          {
            "n": 30,
            "ja": "テーブル",
            "vi": "bàn"
          },
          {
            "n": 31,
            "ja": "自動販売機",
            "vi": "máy bán hàng tự động",
            "kana": "じどうはんばいき"
          }
        ]
      },
      {
        "group": "Danh từ chỉ vị trí",
        "items": [
          {
            "n": 32,
            "ja": "上",
            "vi": "trên",
            "kana": "うえ"
          },
          {
            "n": 33,
            "ja": "下",
            "vi": "dưới",
            "kana": "した"
          },
          {
            "n": 34,
            "ja": "前",
            "vi": "trước",
            "kana": "まえ"
          },
          {
            "n": 35,
            "ja": "後ろ",
            "vi": "sau",
            "kana": "うしろ"
          },
          {
            "n": 36,
            "ja": "右",
            "vi": "phải",
            "kana": "みぎ"
          },
          {
            "n": 37,
            "ja": "左",
            "vi": "trái",
            "kana": "ひだり"
          },
          {
            "n": 38,
            "ja": "中",
            "vi": "trong",
            "kana": "なか"
          },
          {
            "n": 39,
            "ja": "外",
            "vi": "ngoài",
            "kana": "そと"
          },
          {
            "n": 40,
            "ja": "隣",
            "vi": "kế bên",
            "kana": "となり"
          },
          {
            "n": 41,
            "ja": "近く",
            "vi": "gần",
            "kana": "ちかく"
          },
          {
            "n": 42,
            "ja": "間",
            "vi": "ở giữa",
            "kana": "あいだ"
          }
        ]
      },
      {
        "group": "D. Phó từ",
        "items": [
          {
            "n": 43,
            "ja": "～や～など",
            "vi": "và, ~ v.v., nào là ~ nào là",
            "ok": [
              "や",
              "など",
              "や～など"
            ]
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "あります／います",
        "syntax": "N が あります／います。",
        "purpose": "Nói sự tồn tại. あります cho đồ vật, cây cối. います cho người và động vật.",
        "items": [
          {
            "n": 1,
            "vi": "Có con mèo.",
            "ja": "猫がいます。",
            "kana": "ねこがいます。"
          },
          {
            "n": 2,
            "vi": "Có em bé.",
            "ja": "赤ちゃんがいます。",
            "kana": "あかちゃんがいます。"
          },
          {
            "n": 3,
            "vi": "Có máy bán hàng tự động.",
            "ja": "自動販売機があります。",
            "kana": "じどうはんばいきがあります。"
          }
        ]
      },
      {
        "group": "Vị trí",
        "syntax": "N1 の N2 vị trí",
        "purpose": "Nói vị trí cụ thể so với một người hoặc vật.",
        "items": [
          {
            "n": 1,
            "vi": "Nhà hàng ở bên cạnh nhà ga.",
            "ja": "レストランは駅の隣です。",
            "kana": "レストランはえきのとなりです。"
          },
          {
            "n": 2,
            "vi": "Quán cà phê ở giữa ngân hàng và nhà ga.",
            "ja": "カフェは銀行と駅の間です。",
            "kana": "カフェはぎんこうとえきのあいだです。"
          }
        ]
      },
      {
        "group": "Ở đâu có gì",
        "syntax": "N1 vị trí に N2 が あります／います。",
        "purpose": "Nói ở một chỗ có người hoặc vật.",
        "items": [
          {
            "n": 1,
            "vi": "Có con chó ở trên ghế.",
            "ja": "いすの上に犬がいます。",
            "kana": "いすのうえにいぬがいます。"
          },
          {
            "n": 2,
            "vi": "Có nhà hàng ở cạnh nhà ga.",
            "ja": "駅の隣にレストランがあります。",
            "kana": "えきのとなりにレストランがあります。"
          },
          {
            "n": 3,
            "vi": "Ở cạnh nhà ga có cái gì?",
            "ja": "駅の隣に何がありますか。",
            "kana": "えきのとなりになにがありますか。"
          }
        ]
      },
      {
        "group": "Người hoặc vật ở đâu",
        "syntax": "N2 は N1 vị trí に あります／います。",
        "purpose": "Nhấn mạnh người hoặc vật đang ở vị trí nào.",
        "items": [
          {
            "n": 1,
            "vi": "Con chó ở trên ghế.",
            "ja": "犬はいすの上にいます。",
            "kana": "いぬはいすのうえにいます。"
          },
          {
            "n": 2,
            "vi": "Công ty ở bên cạnh trung tâm thương mại.",
            "ja": "会社はデパートのとなりにあります。",
            "kana": "かいしゃはデパートのとなりにあります。"
          },
          {
            "n": 3,
            "vi": "Con chó ở đâu vậy?",
            "ja": "犬はどこにいますか。",
            "kana": "いぬはどこにいますか。"
          }
        ]
      },
      {
        "group": "や／など và phủ định hoàn toàn",
        "syntax": "N1 や N2 など／だれも いません／何も ありません",
        "purpose": "Liệt kê ví dụ tiêu biểu, hoặc nói không có ai, không có gì.",
        "items": [
          {
            "n": 1,
            "vi": "Ở trung tâm thương mại có rạp chiếu phim, nhà hàng và những thứ tương tự.",
            "ja": "デパートの中に映画館やレストランなどがあります。",
            "kana": "デパートのなかにえいがかんやレストランなどがあります。"
          },
          {
            "n": 2,
            "vi": "Bây giờ trong lớp không có ai cả.",
            "ja": "今、教室にだれもいません。",
            "kana": "いま、きょうしつにだれもいません。"
          },
          {
            "n": 3,
            "vi": "Trong cái hộp không có gì cả.",
            "ja": "箱の中に何もありません。",
            "kana": "はこのなかになにもありません。"
          }
        ]
      }
    ]
  },
  {
    "id": 11,
    "title": "Bạn học tiếng Nhật bao lâu rồi?",
    "cando": "Nói số lượng người, vật và khoảng thời gian làm việc gì.",
    "vocab": [
      {
        "group": "A. Động từ",
        "items": [
          {
            "n": 1,
            "ja": "います",
            "vi": "có, ở",
            "hint": "子供が～ có con; 日本に～ ở Nhật"
          },
          {
            "n": 2,
            "ja": "かかります",
            "vi": "tốn [thời gian]",
            "hint": "時間が～"
          },
          {
            "n": 3,
            "ja": "休みます",
            "vi": "nghỉ [công ty]",
            "kana": "やすみます",
            "hint": "会社を～"
          }
        ]
      },
      {
        "group": "B. Danh từ chỉ người trong gia đình",
        "items": [
          {
            "n": 4,
            "ja": "兄弟",
            "vi": "anh em",
            "kana": "きょうだい"
          },
          {
            "n": 5,
            "ja": "兄",
            "vi": "anh trai (mình)",
            "kana": "あに"
          },
          {
            "n": "",
            "ja": "お兄さん",
            "vi": "anh trai (của người khác)",
            "kana": "おにいさん"
          },
          {
            "n": 6,
            "ja": "姉",
            "vi": "chị gái (mình)",
            "kana": "あね"
          },
          {
            "n": "",
            "ja": "お姉さん",
            "vi": "chị gái (của người khác)",
            "kana": "おねえさん"
          },
          {
            "n": 7,
            "ja": "弟",
            "vi": "em trai (mình)",
            "kana": "おとうと"
          },
          {
            "n": "",
            "ja": "弟さん",
            "vi": "em trai (của người khác)",
            "kana": "おとうとさん"
          },
          {
            "n": 8,
            "ja": "両親",
            "vi": "cha mẹ",
            "kana": "りょうしん"
          },
          {
            "n": 9,
            "ja": "妹",
            "vi": "em gái (mình)",
            "kana": "いもうと"
          },
          {
            "n": "",
            "ja": "妹さん",
            "vi": "em gái (của người khác)",
            "kana": "いもうとさん"
          },
          {
            "n": 10,
            "ja": "祖父",
            "vi": "ông",
            "kana": "そふ"
          },
          {
            "n": 11,
            "ja": "祖母",
            "vi": "bà",
            "kana": "そぼ"
          },
          {
            "n": 12,
            "ja": "祖父母",
            "vi": "ông bà",
            "kana": "そふぼ"
          }
        ]
      },
      {
        "group": "Danh từ chỉ đồ vật",
        "items": [
          {
            "n": 13,
            "ja": "りんご",
            "vi": "quả táo"
          },
          {
            "n": 14,
            "ja": "みかん",
            "vi": "quả quýt"
          },
          {
            "n": 15,
            "ja": "サンドイッチ",
            "vi": "bánh mì kẹp"
          },
          {
            "n": 16,
            "ja": "アイスクリーム",
            "vi": "kem"
          },
          {
            "n": 17,
            "ja": "はがき",
            "vi": "bưu thiếp"
          },
          {
            "n": 18,
            "ja": "切手",
            "vi": "con tem",
            "kana": "きって"
          },
          {
            "n": 19,
            "ja": "封筒",
            "vi": "phong bì",
            "kana": "ふうとう"
          },
          {
            "n": 20,
            "ja": "カレー",
            "vi": "[cơm] cà ri",
            "ok": [
              "カレーライス"
            ]
          }
        ]
      },
      {
        "group": "Danh từ khác",
        "items": [
          {
            "n": 21,
            "ja": "外国",
            "vi": "nước ngoài",
            "kana": "がいこく"
          },
          {
            "n": 22,
            "ja": "留学生",
            "vi": "du học sinh",
            "kana": "りゅうがくせい"
          },
          {
            "n": 23,
            "ja": "クラス",
            "vi": "lớp học"
          }
        ]
      },
      {
        "group": "C. Phó từ",
        "items": [
          {
            "n": 24,
            "ja": "全部で",
            "vi": "tổng cộng",
            "kana": "ぜんぶで"
          },
          {
            "n": 25,
            "ja": "みんな",
            "vi": "mọi người, tất cả"
          },
          {
            "n": 26,
            "ja": "～だけ",
            "vi": "chỉ ~",
            "ok": [
              "だけ"
            ]
          }
        ]
      },
      {
        "group": "D. Cách nói khoảng thời gian",
        "items": [
          {
            "n": 27,
            "ja": "～時間",
            "vi": "- tiếng",
            "kana": "じかん",
            "ok": [
              "時間"
            ]
          },
          {
            "n": 28,
            "ja": "～日",
            "vi": "- ngày",
            "kana": "にち",
            "ok": [
              "日"
            ]
          },
          {
            "n": 29,
            "ja": "～週間",
            "vi": "- tuần",
            "kana": "しゅうかん",
            "ok": [
              "週間"
            ]
          },
          {
            "n": 30,
            "ja": "～か月",
            "vi": "- tháng",
            "kana": "かげつ",
            "ok": [
              "か月",
              "ヶ月",
              "カ月"
            ]
          },
          {
            "n": 31,
            "ja": "～年",
            "vi": "- năm",
            "kana": "ねん",
            "ok": [
              "年"
            ]
          },
          {
            "n": 32,
            "ja": "～ぐらい",
            "vi": "khoảng ~",
            "ok": [
              "ぐらい",
              "くらい"
            ]
          },
          {
            "n": 33,
            "ja": "どのくらい",
            "vi": "khoảng bao lâu",
            "ok": [
              "どのぐらい"
            ]
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "Đếm đồ vật",
        "syntax": "N が 数量詞 あります。",
        "purpose": "Nói số lượng đồ vật. つ cho đồ vật chung, 台 cho máy móc, 枚 cho vật mỏng.",
        "items": [
          {
            "n": 1,
            "vi": "Có 1 chiếc ô tô.",
            "ja": "車が1台あります。",
            "kana": "くるまがいちだいあります。"
          },
          {
            "n": 2,
            "vi": "Trên giường có 1 chiếc áo sơ mi.",
            "ja": "ベッドの上にシャツが1枚あります。",
            "kana": "ベッドのうえにシャツがいちまいあります。"
          },
          {
            "n": 3,
            "vi": "Trong hộp có 4 quả trứng.",
            "ja": "箱の中にたまごが四つあります。",
            "kana": "はこのなかにたまごがよっつあります。"
          },
          {
            "n": 4,
            "vi": "Trong hộp có bao nhiêu quả trứng?",
            "ja": "箱の中にたまごがいくつありますか。",
            "kana": "はこのなかにたまごがいくつありますか。"
          }
        ]
      },
      {
        "group": "Đếm người",
        "syntax": "N người が 数量詞 います。",
        "purpose": "Nói số lượng người. 一人 đọc ひとり, 二人 đọc ふたり.",
        "items": [
          {
            "n": 1,
            "vi": "Có 5 người đàn ông.",
            "ja": "男の人が5人います。",
            "kana": "おとこのひとがごにんいます。"
          },
          {
            "n": 2,
            "vi": "Có 2 bé gái.",
            "ja": "女の子が二人います。",
            "kana": "おんなのこがふたりいます。"
          },
          {
            "n": 3,
            "vi": "Bạn có bao nhiêu anh chị em?",
            "ja": "兄弟が何人いますか。",
            "kana": "きょうだいがなんにんいますか。"
          },
          {
            "n": 4,
            "vi": "Có 2 người.",
            "ja": "二人います。",
            "kana": "ふたりいます。"
          }
        ]
      },
      {
        "group": "Số lượng và hành động",
        "syntax": "N を 数量詞 V。／だけ",
        "purpose": "Nói số lượng đồ vật mà hành động tác động vào. だけ nghĩa là chỉ có.",
        "items": [
          {
            "n": 1,
            "vi": "Sáng nay tôi đã ăn 2 lát bánh mì gối.",
            "ja": "今朝、しょくパンを2枚食べました。",
            "kana": "けさ、しょくパンをにまいたべました。"
          },
          {
            "n": 2,
            "vi": "Ngày mai tôi sẽ mua 1 chiếc điện thoại.",
            "ja": "あした、スマホを1台買います。",
            "kana": "あした、スマホをいちだいかいます。"
          },
          {
            "n": 3,
            "vi": "Trên bàn chỉ có 1 chiếc cặp.",
            "ja": "テーブルの上にカバンが一つだけあります。",
            "kana": "テーブルのうえにカバンがひとつだけあります。"
          }
        ]
      },
      {
        "group": "Khoảng thời gian",
        "syntax": "Khoảng thời gian［ぐらい］V。",
        "purpose": "Nói làm việc gì trong bao lâu. ぐらい là khoảng chừng.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi đã học tiếng Nhật được 3 tháng.",
            "ja": "日本語を3か月勉強しました。",
            "kana": "にほんごをさんかげつべんきょうしました。",
            "ok": [
              "日本語を三か月勉強しました。"
            ]
          },
          {
            "n": 2,
            "vi": "Tôi đã ngủ khoảng 1 tiếng trong phòng.",
            "ja": "部屋で1時間ぐらい寝ました。",
            "kana": "へやでいちじかんぐらいねました。"
          },
          {
            "n": 3,
            "vi": "Bạn học tiếng Nhật bao lâu rồi?",
            "ja": "日本語をどのくらい勉強しましたか。",
            "kana": "にほんごをどのくらいべんきょうしましたか。"
          },
          {
            "n": 4,
            "vi": "Từ đây đến sân bay mất bao lâu?",
            "ja": "ここから空港までどのくらいかかりますか。",
            "kana": "ここからくうこうまでどのくらいかかりますか。"
          }
        ]
      },
      {
        "group": "Số lần",
        "syntax": "Khoảng thời gian に ～回 V。",
        "purpose": "Nói làm bao nhiêu lần trong một khoảng thời gian.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi làm thêm 4 buổi trong 1 tuần.",
            "ja": "1週間に4回アルバイトをします。",
            "kana": "いっしゅうかんによんかいアルバイトをします。"
          },
          {
            "n": 2,
            "vi": "1 tuần cậu chơi bóng đá mấy lần?",
            "ja": "1週間に何回サッカーをしますか。",
            "kana": "いっしゅうかんになんかいサッカーをしますか。"
          }
        ]
      }
    ]
  },
  {
    "id": 12,
    "title": "Núi Everest cao hơn núi Phú Sĩ",
    "cando": "Chia tính từ, danh từ về quá khứ. So sánh hơn và so sánh nhất.",
    "vocab": [
      {
        "group": "A. Tính từ",
        "items": [
          {
            "n": 1,
            "ja": "簡単",
            "vi": "đơn giản",
            "kana": "かんたん",
            "ok": [
              "簡単な",
              "かんたんな"
            ]
          },
          {
            "n": 2,
            "ja": "複雑",
            "vi": "phức tạp",
            "kana": "ふくざつ",
            "ok": [
              "複雑な",
              "ふくざつな"
            ]
          },
          {
            "n": 3,
            "ja": "近い",
            "vi": "gần",
            "kana": "ちかい"
          },
          {
            "n": 4,
            "ja": "遠い",
            "vi": "xa",
            "kana": "とおい"
          },
          {
            "n": 5,
            "ja": "多い",
            "vi": "đông [người]",
            "kana": "おおい",
            "hint": "人が～"
          },
          {
            "n": 6,
            "ja": "少ない",
            "vi": "ít, vắng [người]",
            "kana": "すくない",
            "hint": "人が～"
          },
          {
            "n": 7,
            "ja": "あたたかい",
            "vi": "ấm áp",
            "ok": [
              "暖かい",
              "温かい"
            ]
          },
          {
            "n": 8,
            "ja": "涼しい",
            "vi": "mát mẻ",
            "kana": "すずしい"
          },
          {
            "n": 9,
            "ja": "重い",
            "vi": "nặng",
            "kana": "おもい"
          },
          {
            "n": 10,
            "ja": "軽い",
            "vi": "nhẹ",
            "kana": "かるい"
          },
          {
            "n": 11,
            "ja": "酸っぱい",
            "vi": "(vị) chua",
            "kana": "すっぱい"
          },
          {
            "n": 12,
            "ja": "辛い",
            "vi": "(vị) cay",
            "kana": "からい"
          },
          {
            "n": 13,
            "ja": "塩辛い",
            "vi": "(vị) mặn",
            "kana": "しおからい"
          },
          {
            "n": 14,
            "ja": "甘い",
            "vi": "(vị) ngọt",
            "kana": "あまい"
          }
        ]
      },
      {
        "group": "B. Danh từ chỉ mùa, thời tiết",
        "items": [
          {
            "n": 15,
            "ja": "季節",
            "vi": "mùa",
            "kana": "きせつ"
          },
          {
            "n": 16,
            "ja": "春",
            "vi": "mùa Xuân",
            "kana": "はる"
          },
          {
            "n": 17,
            "ja": "夏",
            "vi": "mùa Hạ",
            "kana": "なつ"
          },
          {
            "n": 18,
            "ja": "秋",
            "vi": "mùa Thu",
            "kana": "あき"
          },
          {
            "n": 19,
            "ja": "冬",
            "vi": "mùa Đông",
            "kana": "ふゆ"
          },
          {
            "n": 20,
            "ja": "天気",
            "vi": "thời tiết",
            "kana": "てんき"
          },
          {
            "n": 21,
            "ja": "雨",
            "vi": "mưa",
            "kana": "あめ"
          },
          {
            "n": 22,
            "ja": "雪",
            "vi": "tuyết",
            "kana": "ゆき"
          },
          {
            "n": 23,
            "ja": "曇り",
            "vi": "trời nhiều mây",
            "kana": "くもり"
          },
          {
            "n": 24,
            "ja": "風",
            "vi": "gió",
            "kana": "かぜ"
          },
          {
            "n": 25,
            "ja": "晴れ",
            "vi": "trời nắng",
            "kana": "はれ"
          }
        ]
      },
      {
        "group": "Danh từ chỉ nơi chốn",
        "items": [
          {
            "n": 26,
            "ja": "ホテル",
            "vi": "khách sạn"
          },
          {
            "n": 27,
            "ja": "空港",
            "vi": "sân bay",
            "kana": "くうこう"
          },
          {
            "n": 28,
            "ja": "海",
            "vi": "biển",
            "kana": "うみ"
          },
          {
            "n": 29,
            "ja": "世界",
            "vi": "thế giới",
            "kana": "せかい"
          }
        ]
      },
      {
        "group": "Danh từ chỉ sự kiện, văn hóa",
        "items": [
          {
            "n": 30,
            "ja": "パーティー",
            "vi": "[mở, tổ chức] tiệc",
            "hint": "～をします"
          },
          {
            "n": 31,
            "ja": "お祭り",
            "vi": "lễ hội",
            "kana": "おまつり",
            "ok": [
              "祭り",
              "まつり"
            ]
          },
          {
            "n": 32,
            "ja": "生け花",
            "vi": "nghệ thuật cắm hoa",
            "kana": "いけばな"
          }
        ]
      },
      {
        "group": "Danh từ chỉ các món ăn",
        "items": [
          {
            "n": 33,
            "ja": "すき焼き",
            "vi": "lẩu Sukiyaki",
            "kana": "すきやき"
          },
          {
            "n": 34,
            "ja": "刺身",
            "vi": "Sashimi (gỏi cá sống)",
            "kana": "さしみ"
          },
          {
            "n": 35,
            "ja": "すし",
            "vi": "Sushi",
            "ok": [
              "寿司",
              "おすし",
              "[お]すし"
            ]
          },
          {
            "n": 36,
            "ja": "天ぷら",
            "vi": "Tempura",
            "kana": "てんぷら"
          },
          {
            "n": 37,
            "ja": "豚肉",
            "vi": "thịt heo",
            "kana": "ぶたにく"
          },
          {
            "n": 38,
            "ja": "鶏肉",
            "vi": "thịt gà",
            "kana": "とりにく"
          },
          {
            "n": 39,
            "ja": "牛肉",
            "vi": "thịt bò",
            "kana": "ぎゅうにく"
          },
          {
            "n": 40,
            "ja": "レモン",
            "vi": "chanh"
          }
        ]
      },
      {
        "group": "Danh từ khác",
        "items": [
          {
            "n": 41,
            "ja": "もみじ",
            "vi": "lá đỏ"
          }
        ]
      },
      {
        "group": "C. Phó từ",
        "items": [
          {
            "n": 42,
            "ja": "一番",
            "vi": "nhất",
            "kana": "いちばん"
          },
          {
            "n": 43,
            "ja": "ずっと",
            "vi": "suốt / (hơn) hẳn",
            "hint": "Dùng với nghĩa so sánh"
          },
          {
            "n": 44,
            "ja": "初めて",
            "vi": "lần đầu tiên",
            "kana": "はじめて"
          }
        ]
      },
      {
        "group": "D. Từ để hỏi",
        "items": [
          {
            "n": 45,
            "ja": "どちら",
            "vi": "cái nào"
          },
          {
            "n": 46,
            "ja": "どちらも",
            "vi": "cái nào cũng"
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "Quá khứ của danh từ và tính từ đuôi な",
        "syntax": "N／Aな でした。／じゃありませんでした。",
        "purpose": "Nói trạng thái của danh từ hoặc tính từ đuôi な trong quá khứ.",
        "items": [
          {
            "n": 1,
            "vi": "Hôm kia trời mưa.",
            "ja": "おとといは雨でした。",
            "kana": "おとといはあめでした。"
          },
          {
            "n": 2,
            "vi": "Hôm qua trời không mưa.",
            "ja": "昨日は雨じゃありませんでした。",
            "kana": "きのうはあめじゃありませんでした。"
          },
          {
            "n": 3,
            "vi": "Bài kiểm tra hôm qua đơn giản.",
            "ja": "昨日のテストは簡単でした。",
            "kana": "きのうのテストはかんたんでした。"
          }
        ]
      },
      {
        "group": "Quá khứ của tính từ đuôi い",
        "syntax": "Aいかったです。／Aいくなかったです。",
        "purpose": "Nói trạng thái của tính từ đuôi い trong quá khứ.",
        "items": [
          {
            "n": 1,
            "vi": "Hôm kia trời nóng.",
            "ja": "おとといは暑かったです。",
            "kana": "おとといはあつかったです。"
          },
          {
            "n": 2,
            "vi": "Hôm qua trời không nóng.",
            "ja": "昨日は暑くなかったです。",
            "kana": "きのうはあつくなかったです。"
          }
        ]
      },
      {
        "group": "So sánh hơn",
        "syntax": "N1 は N2 より Aです。",
        "purpose": "So sánh N1 hơn N2. よりも và よりずっと nhấn mạnh hơn hẳn.",
        "items": [
          {
            "n": 1,
            "vi": "Núi Everest cao hơn núi Phú Sĩ.",
            "ja": "エベレストは富士山より高いです。",
            "kana": "エベレストはふじさんよりたかいです。"
          },
          {
            "n": 2,
            "vi": "Bánh Dorayaki ngọt hơn bánh Daifuku.",
            "ja": "どらやきはだいふくより甘いです。",
            "kana": "どらやきはだいふくよりあまいです。"
          },
          {
            "n": 3,
            "vi": "Máy bay nhanh hơn hẳn xe đạp.",
            "ja": "飛行機は自転車よりずっと速いです。",
            "kana": "ひこうきはじてんしゃよりずっとはやいです。"
          },
          {
            "n": 4,
            "vi": "Tôi thích âm nhạc hơn bất cứ thứ gì.",
            "ja": "私はなにより音楽が好きです。",
            "kana": "わたしはなによりおんがくがすきです。"
          }
        ]
      },
      {
        "group": "So sánh hai đối tượng",
        "syntax": "N1 と N2 と どちらが Aですか。",
        "purpose": "Hỏi giữa hai đối tượng thì cái nào hơn.",
        "items": [
          {
            "n": 1,
            "vi": "Giữa gia đình và công việc, bên nào quan trọng hơn?",
            "ja": "家族と仕事とどちらが大切ですか。",
            "kana": "かぞくとしごととどちらがたいせつですか。"
          },
          {
            "n": 2,
            "vi": "Gia đình quan trọng hơn.",
            "ja": "家族のほうが大切です。",
            "kana": "かぞくのほうがたいせつです。"
          },
          {
            "n": 3,
            "vi": "Tôi thích cả hai.",
            "ja": "どちらも好きです。",
            "kana": "どちらもすきです。"
          }
        ]
      },
      {
        "group": "So sánh nhất",
        "syntax": "N［の中］で N1 が 一番 Aです。",
        "purpose": "Nói trong một phạm vi thì đối tượng nào nhất.",
        "items": [
          {
            "n": 1,
            "vi": "Trong lớp bạn Miyuki dễ thương nhất.",
            "ja": "クラスの中で美幸さんがいちばんかわいいです。",
            "kana": "クラスのなかでみゆきさんがいちばんかわいいです。"
          },
          {
            "n": 2,
            "vi": "Trong lớp ai cao nhất?",
            "ja": "クラスの中でだれがいちばん背が高いですか。",
            "kana": "クラスのなかでだれがいちばんせがたかいですか。"
          },
          {
            "n": 3,
            "vi": "Tôi thích mùa xuân nhất.",
            "ja": "春がいちばん好きです。",
            "kana": "はるがいちばんすきです。"
          }
        ]
      }
    ]
  },
  {
    "id": 13,
    "title": "Tôi không muốn làm việc vào cuối tuần",
    "cando": "Nói mong muốn sở hữu hoặc làm việc gì. Nói đi đâu để làm gì.",
    "vocab": [
      {
        "group": "A. Động từ",
        "items": [
          {
            "n": 1,
            "ja": "遊びます",
            "vi": "chơi",
            "kana": "あそびます"
          },
          {
            "n": 2,
            "ja": "泳ぎます",
            "vi": "bơi",
            "kana": "およぎます"
          },
          {
            "n": 3,
            "ja": "迎えます",
            "vi": "đón [con]",
            "kana": "むかえます",
            "hint": "子どもを～"
          },
          {
            "n": 4,
            "ja": "結婚します",
            "vi": "kết hôn",
            "kana": "けっこんします"
          },
          {
            "n": 5,
            "ja": "渇きます",
            "vi": "khát",
            "kana": "かわきます",
            "hint": "のどが～"
          },
          {
            "n": 6,
            "ja": "疲れます",
            "vi": "mệt",
            "kana": "つかれます"
          },
          {
            "n": 7,
            "ja": "買い物します",
            "vi": "mua sắm",
            "kana": "かいものします"
          },
          {
            "n": 8,
            "ja": "すきます",
            "vi": "đói",
            "hint": "おなかが～",
            "ok": [
              "空きます"
            ]
          },
          {
            "n": 9,
            "ja": "食事します",
            "vi": "ăn cơm, dùng bữa",
            "kana": "しょくじします"
          },
          {
            "n": 10,
            "ja": "散歩します",
            "vi": "đi dạo, tản bộ",
            "kana": "さんぽします",
            "hint": "公園を～"
          }
        ]
      },
      {
        "group": "B. Tính từ",
        "items": [
          {
            "n": 11,
            "ja": "大変",
            "vi": "vất vả, khó khăn",
            "kana": "たいへん",
            "ok": [
              "大変な",
              "たいへんな"
            ]
          },
          {
            "n": 12,
            "ja": "欲しい",
            "vi": "muốn",
            "kana": "ほしい"
          },
          {
            "n": 13,
            "ja": "広い",
            "vi": "rộng",
            "kana": "ひろい"
          },
          {
            "n": 14,
            "ja": "狭い",
            "vi": "chật, hẹp",
            "kana": "せまい"
          }
        ]
      },
      {
        "group": "C. Danh từ",
        "items": [
          {
            "n": 15,
            "ja": "プール",
            "vi": "bể bơi"
          },
          {
            "n": 16,
            "ja": "川",
            "vi": "sông",
            "kana": "かわ"
          },
          {
            "n": 17,
            "ja": "釣り",
            "vi": "câu cá",
            "kana": "つり",
            "hint": "～をします"
          },
          {
            "n": 18,
            "ja": "お正月",
            "vi": "tết",
            "kana": "おしょうがつ",
            "ok": [
              "正月",
              "しょうがつ"
            ]
          },
          {
            "n": 19,
            "ja": "週末",
            "vi": "cuối tuần",
            "kana": "しゅうまつ"
          },
          {
            "n": 20,
            "ja": "何か",
            "vi": "cái gì đó",
            "kana": "なにか"
          },
          {
            "n": 21,
            "ja": "どこか",
            "vi": "đâu đó, chỗ nào đó"
          },
          {
            "n": 22,
            "ja": "スキー",
            "vi": "trượt tuyết",
            "hint": "～をします"
          },
          {
            "n": 23,
            "ja": "～ごろ",
            "vi": "khoảng ~ (mốc thời gian)",
            "ok": [
              "ごろ",
              "ころ"
            ]
          },
          {
            "n": 24,
            "ja": "中華料理",
            "vi": "đồ ăn Trung Quốc",
            "kana": "ちゅうかりょうり"
          }
        ]
      },
      {
        "group": "D. Câu hội thoại",
        "items": [
          {
            "n": 25,
            "ja": "そうしましょう",
            "vi": "Nhất trí, hãy làm như vậy đi!"
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "Nがほしいです",
        "syntax": "N が ほしいです。／ほしくないです。",
        "purpose": "Nói muốn sở hữu cái gì. Chỉ dùng cho mong muốn của người nói.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi muốn có ô tô mới.",
            "ja": "新しい車が欲しいです。",
            "kana": "あたらしいくるまがほしいです。"
          },
          {
            "n": 2,
            "vi": "Tôi muốn có người yêu.",
            "ja": "こいびとが欲しいです。",
            "kana": "こいびとがほしいです。"
          },
          {
            "n": 3,
            "vi": "Tôi không muốn có ô tô mới.",
            "ja": "新しい車が欲しくないです。",
            "kana": "あたらしいくるまがほしくないです。"
          },
          {
            "n": 4,
            "vi": "Dịp Giáng sinh bạn muốn có cái gì?",
            "ja": "クリスマスに何が欲しいですか。",
            "kana": "クリスマスになにがほしいですか。"
          }
        ]
      },
      {
        "group": "Vたいです",
        "syntax": "Vます bỏ ます + たいです。／たくないです。",
        "purpose": "Nói muốn làm việc gì. Vたい chia như tính từ đuôi い.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi muốn xem bộ phim này.",
            "ja": "この映画を見たいです。",
            "kana": "このえいがをみたいです。"
          },
          {
            "n": 2,
            "vi": "Tôi muốn ăn cá.",
            "ja": "魚を食べたいです。",
            "kana": "さかなをたべたいです。"
          },
          {
            "n": 3,
            "vi": "Tôi không muốn ăn đồ ăn Trung Quốc.",
            "ja": "中華料理を食べたくないです。",
            "kana": "ちゅうかりょうりをたべたくないです。"
          },
          {
            "n": 4,
            "vi": "Tôi không muốn làm việc vào cuối tuần.",
            "ja": "週末働きたくないです。",
            "kana": "しゅうまつはたらきたくないです。"
          }
        ]
      },
      {
        "group": "Đi để làm gì",
        "syntax": "N地点 へ Vます bỏ ます／N に 行きます。",
        "purpose": "Nói đi đến đâu để làm gì. に đánh dấu mục đích.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi đi đến công viên để ngắm hoa anh đào.",
            "ja": "公園へ桜を見に行きます。",
            "kana": "こうえんへさくらをみにいきます。"
          },
          {
            "n": 2,
            "vi": "Tôi đã đến trung tâm Riki để học tiếng Nhật.",
            "ja": "リキセンターへ日本語を習いに来ました。",
            "kana": "リキセンターへにほんごをならいにきました。"
          },
          {
            "n": 3,
            "vi": "Tôi về nhà để gặp bố mẹ.",
            "ja": "うちへ両親に会いに帰ります。",
            "kana": "うちへりょうしんにあいにかえります。"
          },
          {
            "n": 4,
            "vi": "Tôi đi Nhật để học tiếng Nhật.",
            "ja": "日本へ日本語の勉強に行きます。",
            "kana": "にほんへにほんごのべんきょうにいきます。"
          }
        ]
      }
    ]
  },
  {
    "id": 14,
    "title": "Hãy nói thật lớn nhé!",
    "cando": "Đưa ra yêu cầu, nhờ vả, đề xuất. Diễn tả đang làm gì.",
    "vocab": [
      {
        "group": "A. Động từ",
        "items": [
          {
            "n": 1,
            "ja": "つけます",
            "vi": "bật [điện]",
            "hint": "Nhóm II · 電気を～"
          },
          {
            "n": 2,
            "ja": "消します",
            "vi": "tắt [điện]",
            "kana": "けします",
            "hint": "Nhóm I · 電気を～"
          },
          {
            "n": 3,
            "ja": "開けます",
            "vi": "mở [cửa]",
            "kana": "あけます",
            "hint": "Nhóm II · ドアを～"
          },
          {
            "n": 4,
            "ja": "閉めます",
            "vi": "đóng [cửa]",
            "kana": "しめます",
            "hint": "Nhóm II · ドアを～"
          },
          {
            "n": 5,
            "ja": "かけます",
            "vi": "khóa [cửa]",
            "hint": "Nhóm II · かぎを～"
          },
          {
            "n": 6,
            "ja": "待ちます",
            "vi": "chờ [cô ấy]",
            "kana": "まちます",
            "hint": "Nhóm I · 彼女を～"
          },
          {
            "n": 7,
            "ja": "持ちます",
            "vi": "mang, cầm",
            "kana": "もちます",
            "hint": "Nhóm I · 荷物を～"
          },
          {
            "n": 8,
            "ja": "取ります",
            "vi": "lấy [muối]",
            "kana": "とります",
            "hint": "Nhóm I · 塩を～"
          },
          {
            "n": 9,
            "ja": "話します",
            "vi": "nói chuyện",
            "kana": "はなします",
            "hint": "Nhóm I · 友達と～"
          },
          {
            "n": 10,
            "ja": "使います",
            "vi": "sử dụng",
            "kana": "つかいます",
            "hint": "Nhóm I · 地図を～"
          },
          {
            "n": 11,
            "ja": "急ぎます",
            "vi": "vội, gấp",
            "kana": "いそぎます",
            "hint": "Nhóm I"
          },
          {
            "n": 12,
            "ja": "立ちます",
            "vi": "đứng dậy",
            "kana": "たちます",
            "hint": "Nhóm I"
          },
          {
            "n": 13,
            "ja": "止めます",
            "vi": "dừng [xe]",
            "kana": "とめます",
            "hint": "Nhóm II · 車を～"
          },
          {
            "n": 14,
            "ja": "見せます",
            "vi": "cho xem",
            "kana": "みせます",
            "hint": "Nhóm II · パスポートを～"
          },
          {
            "n": 15,
            "ja": "教えます",
            "vi": "chỉ, dạy [địa chỉ]",
            "kana": "おしえます",
            "hint": "Nhóm II · 住所を～"
          },
          {
            "n": 16,
            "ja": "座ります",
            "vi": "ngồi xuống",
            "kana": "すわります",
            "hint": "Nhóm I · いすに～"
          },
          {
            "n": 17,
            "ja": "入ります",
            "vi": "đi vào",
            "kana": "はいります",
            "hint": "Nhóm I · 喫茶店に～"
          },
          {
            "n": 18,
            "ja": "出ます",
            "vi": "đi ra, ra khỏi",
            "kana": "でます",
            "hint": "Nhóm II · 喫茶店を～"
          },
          {
            "n": 19,
            "ja": "手伝います",
            "vi": "giúp đỡ",
            "kana": "てつだいます",
            "hint": "Nhóm I · 仕事を～"
          },
          {
            "n": 20,
            "ja": "呼びます",
            "vi": "gọi [tên]",
            "kana": "よびます",
            "hint": "Nhóm I · 名前を～"
          },
          {
            "n": 21,
            "ja": "降ります",
            "vi": "[mưa] rơi",
            "kana": "ふります",
            "hint": "Nhóm I · 雨が～"
          },
          {
            "n": 22,
            "ja": "できます",
            "vi": "[báo cáo] được hoàn thành",
            "hint": "Nhóm II · レポートが～"
          },
          {
            "n": 23,
            "ja": "コピーします",
            "vi": "copy, sao chép",
            "hint": "Nhóm III"
          }
        ]
      },
      {
        "group": "B. Danh từ",
        "items": [
          {
            "n": 24,
            "ja": "電気",
            "vi": "điện, đèn điện",
            "kana": "でんき"
          },
          {
            "n": 25,
            "ja": "エアコン",
            "vi": "điều hòa"
          },
          {
            "n": 26,
            "ja": "パスポート",
            "vi": "hộ chiếu"
          },
          {
            "n": 27,
            "ja": "名前",
            "vi": "tên",
            "kana": "なまえ"
          },
          {
            "n": 28,
            "ja": "住所",
            "vi": "địa chỉ",
            "kana": "じゅうしょ"
          },
          {
            "n": 29,
            "ja": "地図",
            "vi": "bản đồ",
            "kana": "ちず"
          },
          {
            "n": 30,
            "ja": "塩",
            "vi": "muối",
            "kana": "しお"
          },
          {
            "n": 31,
            "ja": "砂糖",
            "vi": "đường",
            "kana": "さとう"
          },
          {
            "n": 32,
            "ja": "問題",
            "vi": "câu hỏi / vấn đề",
            "kana": "もんだい"
          },
          {
            "n": 33,
            "ja": "答え",
            "vi": "câu trả lời",
            "kana": "こたえ"
          },
          {
            "n": 34,
            "ja": "おつり",
            "vi": "tiền thừa",
            "ok": [
              "お釣り"
            ]
          },
          {
            "n": 35,
            "ja": "～方",
            "vi": "cách …",
            "kana": "かた",
            "ok": [
              "方",
              "かた"
            ]
          }
        ]
      },
      {
        "group": "C. Phó từ",
        "items": [
          {
            "n": 36,
            "ja": "まっすぐ",
            "vi": "thẳng"
          },
          {
            "n": 37,
            "ja": "後で",
            "vi": "sau khi / sau đó",
            "kana": "あとで"
          },
          {
            "n": 38,
            "ja": "すぐ",
            "vi": "ngay lập tức"
          },
          {
            "n": 39,
            "ja": "また",
            "vi": "lại, lại nữa"
          },
          {
            "n": 40,
            "ja": "ゆっくり",
            "vi": "từ từ, thong thả"
          },
          {
            "n": 41,
            "ja": "もう少し",
            "vi": "thêm chút nữa",
            "kana": "もうすこし"
          },
          {
            "n": 42,
            "ja": "もう～",
            "vi": "thêm …",
            "ok": [
              "もう"
            ]
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "Vてください",
        "syntax": "Vて ください。",
        "purpose": "Nhờ, chỉ thị hoặc khuyên người nghe làm việc gì.",
        "items": [
          {
            "n": 1,
            "vi": "Xin hãy viết địa chỉ bằng bút bi.",
            "ja": "ボールペンで住所を書いてください。",
            "kana": "ボールペンでじゅうしょをかいてください。"
          },
          {
            "n": 2,
            "vi": "Xin lỗi, xin hãy đóng cửa lại.",
            "ja": "すみませんが、ドアを閉めてください。",
            "kana": "すみませんが、ドアをしめてください。"
          }
        ]
      },
      {
        "group": "V方",
        "syntax": "Vます bỏ ます + 方",
        "purpose": "Nói cách làm một việc gì.",
        "items": [
          {
            "n": 1,
            "vi": "Xin hãy chỉ cho tôi cách dùng máy tính này.",
            "ja": "すみませんが、このパソコンの使い方を教えてください。",
            "kana": "すみませんが、このパソコンのつかいかたをおしえてください。"
          }
        ]
      },
      {
        "group": "Vています",
        "syntax": "Vて います。",
        "purpose": "Nói hành động đang diễn ra tại thời điểm nói.",
        "items": [
          {
            "n": 1,
            "vi": "Anh Kimura đang hút thuốc.",
            "ja": "木村さんはタバコを吸っています。",
            "kana": "きむらさんはタバコをすっています。"
          },
          {
            "n": 2,
            "vi": "Tuyết đang rơi.",
            "ja": "雪が降っています。",
            "kana": "ゆきがふっています。"
          }
        ]
      },
      {
        "group": "Vましょうか",
        "syntax": "Vましょうか。",
        "purpose": "Đề nghị làm giúp người nghe một việc gì.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi chụp ảnh giúp bạn nhé?",
            "ja": "写真を撮りましょうか。",
            "kana": "しゃしんをとりましょうか。"
          },
          {
            "n": 2,
            "vi": "Tôi copy tài liệu này giúp nhé?",
            "ja": "この書類をコピーしましょうか。",
            "kana": "このしょるいをコピーしましょうか。"
          },
          {
            "n": 3,
            "vi": "Không, không cần đâu.",
            "ja": "いいえ、けっこうです。",
            "kana": "いいえ、けっこうです。",
            "ok": [
              "いいえ、大丈夫です。"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": 15,
    "title": "Không được đi học muộn",
    "cando": "Xin phép, đưa ra quy định cấm, diễn tả trạng thái.",
    "vocab": [
      {
        "group": "A. Động từ",
        "items": [
          {
            "n": 1,
            "ja": "置きます",
            "vi": "đặt, để",
            "kana": "おきます",
            "hint": "Nhóm I"
          },
          {
            "n": 2,
            "ja": "作ります",
            "vi": "làm, nấu, sản xuất, chế tạo",
            "kana": "つくります",
            "hint": "Nhóm I"
          },
          {
            "n": 3,
            "ja": "売ります",
            "vi": "bán",
            "kana": "うります",
            "hint": "Nhóm I"
          },
          {
            "n": 4,
            "ja": "知ります",
            "vi": "biết",
            "kana": "しります",
            "hint": "Nhóm I"
          },
          {
            "n": 5,
            "ja": "住みます",
            "vi": "sống, ở",
            "kana": "すみます",
            "hint": "Nhóm I · Nに～"
          },
          {
            "n": 6,
            "ja": "研究します",
            "vi": "nghiên cứu",
            "kana": "けんきゅうします",
            "hint": "Nhóm III"
          }
        ]
      },
      {
        "group": "B. Danh từ",
        "items": [
          {
            "n": 7,
            "ja": "資料",
            "vi": "tài liệu",
            "kana": "しりょう"
          },
          {
            "n": 8,
            "ja": "カタログ",
            "vi": "sách quảng bá sản phẩm (catalog)"
          },
          {
            "n": 9,
            "ja": "時刻表",
            "vi": "bảng giờ tàu, xe chạy",
            "kana": "じこくひょう"
          },
          {
            "n": 10,
            "ja": "服",
            "vi": "quần áo",
            "kana": "ふく"
          },
          {
            "n": 11,
            "ja": "ソフト",
            "vi": "phần mềm"
          },
          {
            "n": 12,
            "ja": "電子辞書",
            "vi": "kim từ điển",
            "kana": "でんしじしょ"
          },
          {
            "n": 13,
            "ja": "製品",
            "vi": "sản phẩm",
            "kana": "せいひん"
          },
          {
            "n": 14,
            "ja": "経済",
            "vi": "kinh tế",
            "kana": "けいざい"
          },
          {
            "n": 15,
            "ja": "市役所",
            "vi": "tòa thị chính",
            "kana": "しやくしょ"
          },
          {
            "n": 16,
            "ja": "高校",
            "vi": "trường cấp 3",
            "kana": "こうこう"
          },
          {
            "n": 17,
            "ja": "歯医者",
            "vi": "nha sĩ",
            "kana": "はいしゃ"
          },
          {
            "n": 18,
            "ja": "独身",
            "vi": "độc thân",
            "kana": "どくしん"
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "Vてもいいですか",
        "syntax": "Vて も いいですか。",
        "purpose": "Xin phép làm một việc gì.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi ngồi ghế này có được không?",
            "ja": "この席に座ってもいいですか。",
            "kana": "このせきにすわってもいいですか。"
          },
          {
            "n": 2,
            "vi": "Vâng, được ạ. Mời ngồi.",
            "ja": "はい、いいですよ。どうぞ。",
            "kana": "はい、いいですよ。どうぞ。"
          },
          {
            "n": 3,
            "vi": "Tôi chạm vào bức tranh này được không?",
            "ja": "絵に触ってもいいですか。",
            "kana": "えにさわってもいいですか。"
          },
          {
            "n": 4,
            "vi": "Không, không được đâu.",
            "ja": "いいえ、だめです。",
            "kana": "いいえ、だめです。"
          }
        ]
      },
      {
        "group": "Vてはいけません",
        "syntax": "Vて は いけません。",
        "purpose": "Nói điều bị cấm. Không dùng với người trên.",
        "items": [
          {
            "n": 1,
            "vi": "Không được dùng điện thoại trong giờ kiểm tra.",
            "ja": "試験中にはスマホを使ってはいけません。",
            "kana": "しけんちゅうにはスマホをつかってはいけません。"
          },
          {
            "n": 2,
            "vi": "Không được đi học muộn.",
            "ja": "学校に遅刻してはいけません。",
            "kana": "がっこうにちこくしてはいけません。"
          }
        ]
      },
      {
        "group": "Vています trạng thái",
        "syntax": "Vて います。",
        "purpose": "Nói trạng thái còn kéo dài đến hiện tại, như kết hôn, sống, sở hữu, biết.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi đang sở hữu ô tô.",
            "ja": "車を持っています。",
            "kana": "くるまをもっています。"
          },
          {
            "n": 2,
            "vi": "Tôi đang sống ở ký túc xá.",
            "ja": "寮に住んでいます。",
            "kana": "りょうにすんでいます。"
          },
          {
            "n": 3,
            "vi": "Bạn có biết địa chỉ của giáo viên không?",
            "ja": "先生の住所を知っていますか。",
            "kana": "せんせいのじゅうしょをしっていますか。"
          },
          {
            "n": 4,
            "vi": "Không, tôi không biết.",
            "ja": "いいえ、知りません。",
            "kana": "いいえ、しりません。"
          }
        ]
      },
      {
        "group": "Thói quen",
        "syntax": "［いつも］Vて います。",
        "purpose": "Nói hành động lặp lại lâu dài hoặc nghề nghiệp.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi thường xuyên đi dạo ở công viên.",
            "ja": "いつも公園で散歩しています。",
            "kana": "いつもこうえんでさんぽしています。"
          },
          {
            "n": 2,
            "vi": "Mùa xuân hàng năm tôi thường đi ngắm hoa.",
            "ja": "毎年春にお花見に行っています。",
            "kana": "まいとしはるにおはなみにいっています。"
          }
        ]
      }
    ]
  },
  {
    "id": 16,
    "title": "Anh ấy độc thân và dịu dàng",
    "cando": "Liệt kê hành động theo trình tự. Miêu tả tính chất người, vật.",
    "vocab": [
      {
        "group": "A. Động từ",
        "items": [
          {
            "n": 1,
            "ja": "乗ります",
            "vi": "đi, lên [tàu]",
            "kana": "のります",
            "hint": "Nhóm I · 電車に～"
          },
          {
            "n": 2,
            "ja": "降ります",
            "vi": "xuống [tàu]",
            "kana": "おります",
            "hint": "Nhóm II · 電車を～"
          },
          {
            "n": 3,
            "ja": "乗り換えます",
            "vi": "chuyển, đổi [tàu, xe]",
            "kana": "のりかえます",
            "hint": "Nhóm II"
          },
          {
            "n": 4,
            "ja": "浴びます",
            "vi": "tắm",
            "kana": "あびます",
            "hint": "Nhóm II · シャワーを～"
          },
          {
            "n": 5,
            "ja": "入れます",
            "vi": "cho vào",
            "kana": "いれます",
            "hint": "Nhóm II · かばんに～"
          },
          {
            "n": 6,
            "ja": "出します",
            "vi": "lấy ra, nộp, gửi",
            "kana": "だします",
            "hint": "Nhóm I · 資料を～"
          },
          {
            "n": 7,
            "ja": "下ろします",
            "vi": "rút [tiền]",
            "kana": "おろします",
            "hint": "Nhóm I · お金を～"
          },
          {
            "n": 8,
            "ja": "入ります",
            "vi": "vào [đại học], nhập học",
            "kana": "はいります",
            "hint": "Nhóm I · 大学に～"
          },
          {
            "n": 9,
            "ja": "出ます",
            "vi": "ra, tốt nghiệp",
            "kana": "でます",
            "hint": "Nhóm II · 大学を～"
          },
          {
            "n": 10,
            "ja": "押します",
            "vi": "bấm, ấn [nút]",
            "kana": "おします",
            "hint": "Nhóm I · ボタンを～"
          },
          {
            "n": 11,
            "ja": "始めます",
            "vi": "bắt đầu",
            "kana": "はじめます",
            "hint": "Nhóm II · 会議を～"
          },
          {
            "n": 12,
            "ja": "見学します",
            "vi": "tham quan (mục đích học tập)",
            "kana": "けんがくします",
            "hint": "Nhóm III"
          },
          {
            "n": 13,
            "ja": "電話します",
            "vi": "gọi điện thoại",
            "kana": "でんわします",
            "hint": "Nhóm III"
          }
        ]
      },
      {
        "group": "B. Tính từ",
        "items": [
          {
            "n": 14,
            "ja": "若い",
            "vi": "trẻ",
            "kana": "わかい"
          },
          {
            "n": 15,
            "ja": "長い",
            "vi": "dài",
            "kana": "ながい"
          },
          {
            "n": 16,
            "ja": "短い",
            "vi": "ngắn",
            "kana": "みじかい"
          },
          {
            "n": 17,
            "ja": "明るい",
            "vi": "sáng",
            "kana": "あかるい"
          },
          {
            "n": 18,
            "ja": "暗い",
            "vi": "tối",
            "kana": "くらい"
          },
          {
            "n": 19,
            "ja": "高い",
            "vi": "cao (cơ thể)",
            "kana": "たかい",
            "hint": "背が～"
          }
        ]
      },
      {
        "group": "C. Danh từ",
        "items": [
          {
            "n": 20,
            "ja": "体",
            "vi": "cơ thể",
            "kana": "からだ"
          },
          {
            "n": 21,
            "ja": "頭",
            "vi": "đầu",
            "kana": "あたま"
          },
          {
            "n": 22,
            "ja": "髪",
            "vi": "tóc",
            "kana": "かみ"
          },
          {
            "n": 23,
            "ja": "顔",
            "vi": "mặt",
            "kana": "かお"
          },
          {
            "n": 24,
            "ja": "目",
            "vi": "mắt",
            "kana": "め"
          },
          {
            "n": 25,
            "ja": "耳",
            "vi": "tai",
            "kana": "みみ"
          },
          {
            "n": 26,
            "ja": "鼻",
            "vi": "mũi",
            "kana": "はな"
          },
          {
            "n": 27,
            "ja": "口",
            "vi": "miệng",
            "kana": "くち"
          },
          {
            "n": 28,
            "ja": "歯",
            "vi": "răng",
            "kana": "は"
          },
          {
            "n": 29,
            "ja": "お腹",
            "vi": "bụng",
            "kana": "おなか"
          },
          {
            "n": 30,
            "ja": "足",
            "vi": "chân",
            "kana": "あし"
          },
          {
            "n": 31,
            "ja": "サービス",
            "vi": "dịch vụ"
          },
          {
            "n": 32,
            "ja": "ジョギング",
            "vi": "chạy bộ",
            "hint": "～をします"
          },
          {
            "n": 33,
            "ja": "シャワー",
            "vi": "vòi hoa sen"
          },
          {
            "n": 34,
            "ja": "緑",
            "vi": "màu xanh lá cây, cây xanh",
            "kana": "みどり"
          },
          {
            "n": 35,
            "ja": "お寺",
            "vi": "chùa",
            "kana": "おてら",
            "ok": [
              "寺",
              "てら"
            ]
          },
          {
            "n": 36,
            "ja": "神社",
            "vi": "đền thờ Thần đạo",
            "kana": "じんじゃ"
          },
          {
            "n": 37,
            "ja": "ボタン",
            "vi": "nút"
          },
          {
            "n": 38,
            "ja": "キャッシュカード",
            "vi": "thẻ rút tiền, thẻ ATM"
          }
        ]
      },
      {
        "group": "D. Phó từ",
        "items": [
          {
            "n": 39,
            "ja": "まず",
            "vi": "trước tiên, đầu tiên"
          },
          {
            "n": 40,
            "ja": "次に",
            "vi": "tiếp theo, sau đó",
            "kana": "つぎに"
          }
        ]
      },
      {
        "group": "E. Câu hội thoại",
        "items": [
          {
            "n": 41,
            "ja": "すごいですね",
            "vi": "Tuyệt vời quá! / Giỏi quá đi!"
          },
          {
            "n": 42,
            "ja": "まだまだです",
            "vi": "[Không,] tôi còn phải cố gắng nhiều nữa.",
            "ok": [
              "いいえ、まだまだです"
            ]
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "Liệt kê hành động",
        "syntax": "V1て、V2て、［それから］Vます。",
        "purpose": "Liệt kê các hành động theo thứ tự thời gian.",
        "items": [
          {
            "n": 1,
            "vi": "Trước tiên tôi lên tàu ở ga Shinjuku, rồi chuyển tàu ở ga Kanda.",
            "ja": "まず、新宿駅で電車に乗って、神田駅で乗り換えます。",
            "kana": "まず、しんじゅくえきででんしゃにのって、かんだえきでのりかえます。",
            "ok": [
              "まず、新宿駅で電車にのって、神田駅でのりかえます。"
            ]
          },
          {
            "n": 2,
            "vi": "Bạn đi bằng cách nào?",
            "ja": "どうやって行きますか。",
            "kana": "どうやっていきますか。"
          }
        ]
      },
      {
        "group": "Vてから",
        "syntax": "V1てから、V2。",
        "purpose": "Nói làm việc thứ hai sau khi việc thứ nhất kết thúc.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi chạy bộ, rồi sau khi tắm thì đến ngôi chùa cổ ở Asakusa.",
            "ja": "ジョギングをして、シャワーを浴びてから、浅草の古いお寺へ行きます。",
            "kana": "ジョギングをして、シャワーをあびてから、あさくさのふるいおてらへいきます。",
            "ok": [
              "ジョギングをして、シャワーをあびてから、浅草の古いお寺へ行きます。",
              "シャワーを浴びてから、浅草の古いお寺へ行きます。",
              "シャワーをあびてから、浅草の古いお寺へ行きます。"
            ]
          }
        ]
      },
      {
        "group": "N1はN2がAです",
        "syntax": "N1 は N2 が Aです。",
        "purpose": "Miêu tả đặc điểm của một phần thuộc về N1.",
        "items": [
          {
            "n": 1,
            "vi": "Và tóc thì ngắn.",
            "ja": "そして、髪が短いです。",
            "kana": "そして、かみがみじかいです。",
            "ok": [
              "そして、かみが短いです。",
              "そして、かみがみじかいです。",
              "兄は髪が短いです。",
              "兄はかみがみじかいです。"
            ]
          }
        ]
      },
      {
        "group": "Nối tính từ và danh từ",
        "syntax": "Aいくて、～／Aな・N で、～",
        "purpose": "Nối nhiều đặc điểm cùng chiều của một đối tượng.",
        "items": [
          {
            "n": 1,
            "vi": "Anh trai tôi cao và trẻ.",
            "ja": "兄は背が高くて、若いです。",
            "kana": "あにはせがたかくて、わかいです。",
            "ok": [
              "兄はせがたかくて、わかいです。",
              "兄はせがたかくて、若いです。"
            ]
          },
          {
            "n": 2,
            "vi": "Thầy Kimura là người nào?",
            "ja": "木村先生はどの人ですか。",
            "kana": "きむらせんせいはどのひとですか。"
          },
          {
            "n": 3,
            "vi": "Takoyaki là cái nào?",
            "ja": "たこやきはどれですか。",
            "kana": "たこやきはどれですか。"
          }
        ]
      }
    ]
  },
  {
    "id": 17,
    "title": "Cuối tuần không cần dậy sớm",
    "cando": "Nói được phép hoặc không cần làm gì. Xác nhận việc phải làm.",
    "vocab": [
      {
        "group": "A. Động từ",
        "items": [
          {
            "n": 1,
            "ja": "覚えます",
            "vi": "nhớ",
            "kana": "おぼえます",
            "hint": "Nhóm II"
          },
          {
            "n": 2,
            "ja": "忘れます",
            "vi": "quên",
            "kana": "わすれます",
            "hint": "Nhóm II"
          },
          {
            "n": 3,
            "ja": "なくします",
            "vi": "làm mất, đánh mất",
            "hint": "Nhóm I"
          },
          {
            "n": 4,
            "ja": "払います",
            "vi": "trả tiền",
            "kana": "はらいます",
            "hint": "Nhóm I"
          },
          {
            "n": 5,
            "ja": "返します",
            "vi": "trả lại",
            "kana": "かえします",
            "hint": "Nhóm I"
          },
          {
            "n": 6,
            "ja": "脱ぎます",
            "vi": "cởi [giày]",
            "kana": "ぬぎます",
            "hint": "Nhóm I · くつを～"
          },
          {
            "n": 7,
            "ja": "出かけます",
            "vi": "ra ngoài",
            "kana": "でかけます",
            "hint": "Nhóm II"
          },
          {
            "n": 8,
            "ja": "持って行きます",
            "vi": "mang đi, mang theo",
            "kana": "もっていきます",
            "hint": "Nhóm I"
          },
          {
            "n": 9,
            "ja": "持って来ます",
            "vi": "mang đến",
            "kana": "もってきます",
            "hint": "Nhóm III"
          },
          {
            "n": 10,
            "ja": "心配します",
            "vi": "lo lắng",
            "kana": "しんぱいします",
            "hint": "Nhóm III"
          },
          {
            "n": 11,
            "ja": "残業します",
            "vi": "làm thêm giờ, tăng ca",
            "kana": "ざんぎょうします",
            "hint": "Nhóm III"
          },
          {
            "n": 12,
            "ja": "出張します",
            "vi": "đi công tác",
            "kana": "しゅっちょうします",
            "hint": "Nhóm III"
          },
          {
            "n": 13,
            "ja": "入ります",
            "vi": "tắm [bồn]",
            "kana": "はいります",
            "hint": "Nhóm I · おふろに～"
          }
        ]
      },
      {
        "group": "B. Tính từ",
        "items": [
          {
            "n": 14,
            "ja": "大切",
            "vi": "quan trọng, quý giá",
            "kana": "たいせつ",
            "ok": [
              "大切な",
              "たいせつな"
            ]
          },
          {
            "n": 15,
            "ja": "大丈夫",
            "vi": "không sao, không vấn đề gì",
            "kana": "だいじょうぶ",
            "ok": [
              "大丈夫な",
              "だいじょうぶな"
            ]
          },
          {
            "n": 16,
            "ja": "危ない",
            "vi": "nguy hiểm",
            "kana": "あぶない"
          },
          {
            "n": 17,
            "ja": "痛い",
            "vi": "đau [đầu]",
            "kana": "いたい",
            "hint": "頭が～"
          }
        ]
      },
      {
        "group": "C. Danh từ",
        "items": [
          {
            "n": 18,
            "ja": "禁煙",
            "vi": "cấm hút thuốc",
            "kana": "きんえん"
          },
          {
            "n": 19,
            "ja": "健康",
            "vi": "sức khỏe",
            "kana": "けんこう"
          },
          {
            "n": 20,
            "ja": "保険証",
            "vi": "bảo hiểm (sức khỏe)",
            "kana": "ほけんしょう",
            "ok": [
              "健康保険証",
              "けんこうほけんしょう"
            ]
          },
          {
            "n": 21,
            "ja": "熱",
            "vi": "sốt",
            "kana": "ねつ"
          },
          {
            "n": 22,
            "ja": "病気",
            "vi": "bệnh",
            "kana": "びょうき"
          },
          {
            "n": 23,
            "ja": "かぜ",
            "vi": "bị cảm",
            "ok": [
              "風邪"
            ]
          },
          {
            "n": 24,
            "ja": "薬",
            "vi": "thuốc",
            "kana": "くすり"
          },
          {
            "n": 25,
            "ja": "上着",
            "vi": "áo khoác",
            "kana": "うわぎ"
          },
          {
            "n": 26,
            "ja": "下着",
            "vi": "quần áo lót",
            "kana": "したぎ"
          }
        ]
      },
      {
        "group": "D. Câu hội thoại",
        "items": [
          {
            "n": 27,
            "ja": "どうしましたか",
            "vi": "Anh (chị) bị làm sao? / Có vấn đề gì không?"
          },
          {
            "n": 28,
            "ja": "お大事に",
            "vi": "Giữ gìn sức khỏe nhé. / Mau khỏi bệnh nhé.",
            "kana": "おだいじに"
          }
        ]
      },
      {
        "group": "E. Từ loại khác",
        "items": [
          {
            "n": 29,
            "ja": "2、3日",
            "vi": "2, 3 ngày",
            "kana": "にさんにち",
            "ok": [
              "２、３日",
              "に、さんにち"
            ]
          },
          {
            "n": 30,
            "ja": "ですから",
            "vi": "vì thế, vì vậy, do đó"
          },
          {
            "n": 31,
            "ja": "～までに",
            "vi": "trước ~, cho đến trước ~",
            "ok": [
              "までに"
            ]
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "Vないでください",
        "syntax": "Vないで ください。",
        "purpose": "Yêu cầu người nghe đừng làm việc gì.",
        "items": [
          {
            "n": 1,
            "vi": "Vì đang bật điều hòa nên xin đừng mở cửa sổ.",
            "ja": "エアコンをつけていますから、窓を開けないでください。",
            "kana": "エアコンをつけていますから、まどをあけないでください。"
          },
          {
            "n": 2,
            "vi": "Đừng chụp ảnh ở bảo tàng mỹ thuật.",
            "ja": "美術館で写真をとらないでください。",
            "kana": "びじゅつかんでしゃしんをとらないでください。"
          }
        ]
      },
      {
        "group": "Vなければなりません",
        "syntax": "Vなければ なりません。",
        "purpose": "Nói việc bắt buộc phải làm.",
        "items": [
          {
            "n": 1,
            "vi": "Mỗi ngày tôi đều phải làm bài tập về nhà.",
            "ja": "毎日宿題をしなければなりません。",
            "kana": "まいにちしゅくだいをしなければなりません。"
          },
          {
            "n": 2,
            "vi": "Vì không biết chữ Hán nên tôi phải viết bằng hiragana.",
            "ja": "漢字が分かりませんから、ひらがなで書かなければなりません。",
            "kana": "かんじがわかりませんから、ひらがなでかかなければなりません。"
          }
        ]
      },
      {
        "group": "Vなくてもいいです",
        "syntax": "Vなくても いいです。",
        "purpose": "Nói không cần phải làm việc gì.",
        "items": [
          {
            "n": 1,
            "vi": "Vì bị cảm nên ngày mai không cần đến công ty.",
            "ja": "風邪ですから、明日会社へ行かなくてもいいです。",
            "kana": "かぜですから、あしたかいしゃへいかなくてもいいです。"
          },
          {
            "n": 2,
            "vi": "Cuối tuần không cần dậy sớm.",
            "ja": "週末は早く起きなくてもいいです。",
            "kana": "しゅうまつははやくおきなくてもいいです。"
          }
        ]
      },
      {
        "group": "までに",
        "syntax": "N thời gian までに V。",
        "purpose": "Nói hạn chót phải hoàn thành việc gì. Khác với まで là đến tận lúc đó.",
        "items": [
          {
            "n": 1,
            "vi": "Mỗi ngày phải đến công ty trước 8 giờ.",
            "ja": "毎日8時までに会社へ行かなければなりません。",
            "kana": "まいにちはちじまでにかいしゃへいかなければなりません。"
          },
          {
            "n": 2,
            "vi": "Trước tuần sau phải nộp báo cáo.",
            "ja": "来週までにレポートを出さなければなりません。",
            "kana": "らいしゅうまでにレポートをださなければなりません。"
          }
        ]
      },
      {
        "group": "Chủ đề hóa tân ngữ",
        "syntax": "N は … Đưa tân ngữ lên đầu và đổi を thành は.",
        "purpose": "Đưa tân ngữ lên làm chủ đề của câu.",
        "items": [
          {
            "n": 1,
            "vi": "Mì thì tôi ăn bằng đũa.",
            "ja": "ラーメンははしで食べます。",
            "kana": "ラーメンははしでたべます。"
          },
          {
            "n": 2,
            "vi": "Xe đạp thì không được để trước nhà ga.",
            "ja": "自転車は駅の前に置かないでください。",
            "kana": "じてんしゃはえきのまえにおかないでください。"
          }
        ]
      }
    ]
  },
  {
    "id": 18,
    "title": "Tôi có thể bơi",
    "cando": "Dùng thể từ điển. Nói về khả năng và sở thích.",
    "vocab": [
      {
        "group": "A. Động từ",
        "items": [
          {
            "n": 1,
            "ja": "できます",
            "vi": "có thể",
            "hint": "Nhóm II"
          },
          {
            "n": 2,
            "ja": "洗います",
            "vi": "rửa",
            "kana": "あらいます",
            "hint": "Nhóm I"
          },
          {
            "n": 3,
            "ja": "ひきます",
            "vi": "chơi [piano, ghita]",
            "hint": "Nhóm I · ピアノを～",
            "ok": [
              "弾きます"
            ]
          },
          {
            "n": 4,
            "ja": "歌います",
            "vi": "hát",
            "kana": "うたいます",
            "hint": "Nhóm I"
          },
          {
            "n": 5,
            "ja": "集めます",
            "vi": "sưu tầm, sưu tập",
            "kana": "あつめます",
            "hint": "Nhóm II"
          },
          {
            "n": 6,
            "ja": "捨てます",
            "vi": "vứt, bỏ, bỏ đi",
            "kana": "すてます",
            "hint": "Nhóm II"
          },
          {
            "n": 7,
            "ja": "換えます",
            "vi": "đổi, trao đổi",
            "kana": "かえます",
            "hint": "Nhóm II"
          },
          {
            "n": 8,
            "ja": "運転します",
            "vi": "lái xe",
            "kana": "うんてんします",
            "hint": "Nhóm III"
          },
          {
            "n": 9,
            "ja": "予約します",
            "vi": "đặt chỗ, đặt trước",
            "kana": "よやくします",
            "hint": "Nhóm III"
          }
        ]
      },
      {
        "group": "B. Danh từ",
        "items": [
          {
            "n": 10,
            "ja": "ピアノ",
            "vi": "đàn piano"
          },
          {
            "n": 11,
            "ja": "現金",
            "vi": "tiền mặt",
            "kana": "げんきん"
          },
          {
            "n": 12,
            "ja": "趣味",
            "vi": "sở thích",
            "kana": "しゅみ"
          },
          {
            "n": 13,
            "ja": "日記",
            "vi": "nhật ký",
            "kana": "にっき"
          },
          {
            "n": 14,
            "ja": "お祈り",
            "vi": "cầu nguyện",
            "kana": "おいのり",
            "hint": "～をします"
          },
          {
            "n": 15,
            "ja": "課長",
            "vi": "trưởng bộ phận, tổ trưởng",
            "kana": "かちょう"
          },
          {
            "n": 16,
            "ja": "部長",
            "vi": "trưởng phòng",
            "kana": "ぶちょう"
          },
          {
            "n": 17,
            "ja": "社長",
            "vi": "giám đốc",
            "kana": "しゃちょう"
          },
          {
            "n": 18,
            "ja": "動物",
            "vi": "động vật",
            "kana": "どうぶつ"
          },
          {
            "n": 19,
            "ja": "馬",
            "vi": "con ngựa",
            "kana": "うま"
          },
          {
            "n": 20,
            "ja": "インターネット",
            "vi": "internet"
          }
        ]
      },
      {
        "group": "C. Phó từ",
        "items": [
          {
            "n": 21,
            "ja": "特に",
            "vi": "đặc biệt là",
            "kana": "とくに"
          },
          {
            "n": 22,
            "ja": "なかなか",
            "vi": "mãi mà, khó mà"
          },
          {
            "n": 23,
            "ja": "ぜひ",
            "vi": "nhất định"
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "Nができます",
        "syntax": "N が できます。",
        "purpose": "Nói có thể làm một việc hoặc có một kỹ năng.",
        "items": [
          {
            "n": 1,
            "vi": "Linh có thể nhảy.",
            "ja": "リンさんはダンスができます。",
            "kana": "リンさんはダンスができます。"
          },
          {
            "n": 2,
            "vi": "Cô ấy nấu ăn được.",
            "ja": "彼女は料理ができます。",
            "kana": "かのじょはりょうりができます。"
          },
          {
            "n": 3,
            "vi": "Tôi không lái được ô tô.",
            "ja": "車の運転ができません。",
            "kana": "くるまのうんてんができません。"
          }
        ]
      },
      {
        "group": "Vることができます",
        "syntax": "Vる ことが できます。",
        "purpose": "Nói có thể hoặc không thể làm một hành động.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi có thể chơi piano.",
            "ja": "ピアノを弾くことができます。",
            "kana": "ピアノをひくことができます。"
          },
          {
            "n": 2,
            "vi": "Tôi không viết được chữ Hán.",
            "ja": "漢字を書くことができません。",
            "kana": "かんじをかくことができません。"
          },
          {
            "n": 3,
            "vi": "Bài tập này mãi mà không xong.",
            "ja": "この宿題はなかなか終わりません。",
            "kana": "このしゅくだいはなかなかおわりません。"
          }
        ]
      },
      {
        "group": "趣味",
        "syntax": "［N người の］趣味は N／Vること です。",
        "purpose": "Nói sở thích của mình hoặc của người khác.",
        "items": [
          {
            "n": 1,
            "vi": "Sở thích của tôi là chụp ảnh hoa.",
            "ja": "私の趣味は花の写真をとることです。",
            "kana": "わたしのしゅみははなのしゃしんをとることです。"
          },
          {
            "n": 2,
            "vi": "Sở thích của mẹ tôi là nấu ăn.",
            "ja": "母の趣味は料理です。",
            "kana": "ははのしゅみはりょうりです。"
          },
          {
            "n": 3,
            "vi": "Sở thích của bạn là gì?",
            "ja": "趣味は何ですか。",
            "kana": "しゅみはなんですか。"
          }
        ]
      },
      {
        "group": "～前に",
        "syntax": "N の前に V。／N thời gian 前に V。／Vる前に V。",
        "purpose": "Nói làm việc gì trước một mốc hoặc trước một hành động.",
        "items": [
          {
            "n": 1,
            "vi": "Trước khi kiểm tra thì phải học.",
            "ja": "テストの前に勉強しなければなりません。",
            "kana": "テストのまえにべんきょうしなければなりません。"
          },
          {
            "n": 2,
            "vi": "Cái đồng hồ này tôi mua 3 năm trước.",
            "ja": "この時計は3年前に買いました。",
            "kana": "このとけいはさんねんまえにかいました。"
          },
          {
            "n": 3,
            "vi": "Mỗi ngày tôi đọc sách trước khi ngủ.",
            "ja": "毎日寝る前に本を読みます。",
            "kana": "まいにちねるまえにほんをよみます。"
          },
          {
            "n": 4,
            "vi": "Trước khi về nước tôi sẽ tặng quà cho mọi người.",
            "ja": "国へ帰る前にみなさんにお土産をあげます。",
            "kana": "くにへかえるまえにみなさんにおみやげをあげます。"
          }
        ]
      }
    ]
  },
  {
    "id": 19,
    "title": "Tôi đã từng tới Nhật",
    "cando": "Nói trải nghiệm, liệt kê hành động không theo trình tự, diễn tả thay đổi.",
    "vocab": [
      {
        "group": "A. Động từ",
        "items": [
          {
            "n": 1,
            "ja": "登ります",
            "vi": "leo, lên [núi]",
            "kana": "のぼります",
            "hint": "Nhóm I · 山に～"
          },
          {
            "n": 2,
            "ja": "泊まります",
            "vi": "trọ [ở khách sạn]",
            "kana": "とまります",
            "hint": "Nhóm I · ホテルに～"
          },
          {
            "n": 3,
            "ja": "掃除します",
            "vi": "dọn dẹp",
            "kana": "そうじします",
            "hint": "Nhóm III"
          },
          {
            "n": 4,
            "ja": "洗濯します",
            "vi": "giặt giũ",
            "kana": "せんたくします",
            "hint": "Nhóm III"
          },
          {
            "n": 5,
            "ja": "なります",
            "vi": "trở thành, trở nên",
            "hint": "Nhóm I"
          },
          {
            "n": 6,
            "ja": "練習します",
            "vi": "luyện tập",
            "kana": "れんしゅうします",
            "hint": "Nhóm III"
          }
        ]
      },
      {
        "group": "B. Tính từ",
        "items": [
          {
            "n": 7,
            "ja": "眠い",
            "vi": "buồn ngủ",
            "kana": "ねむい"
          },
          {
            "n": 8,
            "ja": "強い",
            "vi": "mạnh",
            "kana": "つよい"
          },
          {
            "n": 9,
            "ja": "弱い",
            "vi": "yếu",
            "kana": "よわい"
          },
          {
            "n": 10,
            "ja": "むり",
            "vi": "quá sức, không thể",
            "ok": [
              "無理",
              "むりな",
              "無理な"
            ]
          },
          {
            "n": 11,
            "ja": "体にいい",
            "vi": "tốt cho sức khỏe",
            "kana": "からだにいい"
          }
        ]
      },
      {
        "group": "C. Danh từ",
        "items": [
          {
            "n": 12,
            "ja": "ゴルフ",
            "vi": "[chơi] gôn",
            "hint": "～をします"
          },
          {
            "n": 13,
            "ja": "ホームステイ",
            "vi": "ở trọ cùng gia đình nhà chủ"
          },
          {
            "n": 14,
            "ja": "相撲",
            "vi": "Sumo",
            "kana": "すもう"
          },
          {
            "n": 15,
            "ja": "お茶",
            "vi": "trà",
            "kana": "おちゃ"
          },
          {
            "n": 16,
            "ja": "調子",
            "vi": "tình trạng",
            "kana": "ちょうし",
            "hint": "～がいい / ～が悪い"
          },
          {
            "n": 17,
            "ja": "ダイエット",
            "vi": "ăn kiêng, ăn chế độ giảm cân"
          }
        ]
      },
      {
        "group": "D. Phó từ",
        "items": [
          {
            "n": 18,
            "ja": "一度も",
            "vi": "chưa lần nào, chưa bao giờ",
            "kana": "いちども",
            "hint": "Thường đi với thể phủ định"
          },
          {
            "n": 19,
            "ja": "一度",
            "vi": "một lần",
            "kana": "いちど"
          },
          {
            "n": 20,
            "ja": "だんだん",
            "vi": "dần dần"
          },
          {
            "n": 21,
            "ja": "もうすぐ",
            "vi": "sắp, sắp sửa"
          },
          {
            "n": 22,
            "ja": "でも",
            "vi": "nhưng mà"
          }
        ]
      },
      {
        "group": "E. Câu hội thoại",
        "items": [
          {
            "n": 23,
            "ja": "おかげさまで",
            "vi": "Nhờ ơn / Ơn trời"
          },
          {
            "n": 24,
            "ja": "乾杯",
            "vi": "Cạn chén! / Nâng ly!",
            "kana": "かんぱい"
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "Vたことがあります",
        "syntax": "Vた ことが あります。／ありません。",
        "purpose": "Nói đã từng hoặc chưa từng có trải nghiệm. Không dùng cho việc hàng ngày.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi đã từng tới Nhật.",
            "ja": "日本へ行ったことがあります。",
            "kana": "にほんへいったことがあります。"
          },
          {
            "n": 2,
            "vi": "Tôi đã từng đi karaoke với người Nhật.",
            "ja": "日本人とカラオケに行ったことがあります。",
            "kana": "にほんじんとカラオケにいったことがあります。"
          },
          {
            "n": 3,
            "vi": "Tôi chưa từng uống rượu sake.",
            "ja": "お酒を飲んだことがありません。",
            "kana": "おさけをのんだことがありません。"
          },
          {
            "n": 4,
            "vi": "Bạn đã từng chơi bóng chày chưa?",
            "ja": "野球をしたことがありますか。",
            "kana": "やきゅうをしたことがありますか。"
          }
        ]
      },
      {
        "group": "VたりVたりします",
        "syntax": "V1たり、V2たり します。",
        "purpose": "Liệt kê vài hành động tiêu biểu, không theo thứ tự thời gian.",
        "items": [
          {
            "n": 1,
            "vi": "Kỳ nghỉ hè tôi sẽ gặp bạn, đi du lịch và làm những việc tương tự.",
            "ja": "夏休みに友達に会ったり、旅行したりします。",
            "kana": "なつやすみにともだちにあったり、りょこうしたりします。"
          },
          {
            "n": 2,
            "vi": "Hôm qua tôi đã đi ăn và mua sắm.",
            "ja": "昨日食事に行ったり、買い物したりしました。",
            "kana": "きのうしょくじにいったり、かいものしたりしました。"
          }
        ]
      },
      {
        "group": "なります",
        "syntax": "Aいく／Aなに／Nに なります。",
        "purpose": "Nói sự thay đổi trạng thái: trở nên hoặc trở thành.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi trở nên buồn ngủ.",
            "ja": "眠くなります。",
            "kana": "ねむくなります。"
          },
          {
            "n": 2,
            "vi": "Thành phố này buổi tối trở nên yên tĩnh.",
            "ja": "この町は夜静かになります。",
            "kana": "このまちはよるしずかになります。"
          },
          {
            "n": 3,
            "vi": "Tôi muốn trở thành giáo viên tiếng Anh.",
            "ja": "英語の先生になりたいです。",
            "kana": "えいごのせんせいになりたいです。"
          }
        ]
      }
    ]
  },
  {
    "id": 20,
    "title": "Cậu mua cái này ở đâu thế?",
    "cando": "Nói chuyện thoải mái, gần gũi với bạn bè, người thân.",
    "vocab": [
      {
        "group": "A. Động từ",
        "items": [
          {
            "n": 1,
            "ja": "要ります",
            "vi": "cần",
            "kana": "いります",
            "hint": "Nhóm I · ビザが～"
          },
          {
            "n": 2,
            "ja": "調べます",
            "vi": "tìm hiểu, điều tra, kiểm tra",
            "kana": "しらべます",
            "hint": "Nhóm II"
          },
          {
            "n": 3,
            "ja": "修理します",
            "vi": "sửa chữa, tu sửa",
            "kana": "しゅうりします",
            "hint": "Nhóm III"
          }
        ]
      },
      {
        "group": "B. Danh từ",
        "items": [
          {
            "n": 4,
            "ja": "言葉",
            "vi": "ngôn ngữ, từ vựng",
            "kana": "ことば"
          },
          {
            "n": 5,
            "ja": "着物",
            "vi": "Kimono",
            "kana": "きもの"
          },
          {
            "n": 6,
            "ja": "ビザ",
            "vi": "thị thực / visa"
          },
          {
            "n": 7,
            "ja": "初め",
            "vi": "ban đầu, đầu tiên",
            "kana": "はじめ"
          },
          {
            "n": 8,
            "ja": "終わり",
            "vi": "kết thúc",
            "kana": "おわり"
          }
        ]
      },
      {
        "group": "C. Từ chỉ thị",
        "items": [
          {
            "n": 9,
            "ja": "こっち",
            "vi": "phía này, chỗ này (thân mật của こちら)"
          },
          {
            "n": 10,
            "ja": "そっち",
            "vi": "phía đó, chỗ đó (thân mật của そちら)"
          },
          {
            "n": 11,
            "ja": "あっち",
            "vi": "phía kia, chỗ kia (thân mật của あちら)"
          },
          {
            "n": 12,
            "ja": "どっち",
            "vi": "cái nào, phía nào, ở đâu (thân mật của どちら)"
          }
        ]
      },
      {
        "group": "D. Phó từ",
        "items": [
          {
            "n": 13,
            "ja": "みんなで",
            "vi": "mọi người cùng"
          },
          {
            "n": 14,
            "ja": "～けど",
            "vi": "~, nhưng ~ (thân mật của が)",
            "ok": [
              "けど"
            ]
          }
        ]
      },
      {
        "group": "E. Từ vựng dùng trong giao tiếp",
        "items": [
          {
            "n": 15,
            "ja": "僕",
            "vi": "tôi, tớ (nam giới, thân mật)",
            "kana": "ぼく"
          },
          {
            "n": 16,
            "ja": "君",
            "vi": "cậu, bạn (thân mật)",
            "kana": "きみ"
          },
          {
            "n": 17,
            "ja": "～くん",
            "vi": "dùng sau tên người ngang hàng hoặc ít tuổi hơn",
            "ok": [
              "くん"
            ]
          },
          {
            "n": 18,
            "ja": "よかったら",
            "vi": "Nếu anh/chị thích thì… / Nếu được thì..."
          },
          {
            "n": 19,
            "ja": "おなかがいっぱい",
            "vi": "no (bụng)",
            "ok": [
              "お腹がいっぱい",
              "おなかがいっぱいです"
            ]
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "Thể thông thường của tính từ",
        "syntax": "Aい／Aいくない／Aいかった。 Aなだ／Aなじゃない。",
        "purpose": "Nói thân mật với bạn bè. Tính từ đuôi な và danh từ dùng だ.",
        "items": [
          {
            "n": 1,
            "vi": "Hôm nay trời lạnh.",
            "ja": "今日は寒い。",
            "kana": "きょうはさむい。"
          },
          {
            "n": 2,
            "vi": "Hôm nay trời không lạnh.",
            "ja": "今日は寒くない。",
            "kana": "きょうはさむくない。"
          },
          {
            "n": 3,
            "vi": "Điện thoại thì tiện.",
            "ja": "スマホは便利だ。",
            "kana": "スマホはべんりだ。"
          },
          {
            "n": 4,
            "vi": "Hôm nay tôi không rảnh.",
            "ja": "今日は暇じゃない。",
            "kana": "きょうはひまじゃない。"
          }
        ]
      },
      {
        "group": "Thể thông thường của danh từ và động từ",
        "syntax": "Nだ／Nじゃない。 Vる／Vた／Vない／Vなかった。",
        "purpose": "Dùng thể ngắn khi nói với người thân.",
        "items": [
          {
            "n": 1,
            "vi": "Kem của tôi.",
            "ja": "私のアイスクリームだ。",
            "kana": "わたしのアイスクリームだ。"
          },
          {
            "n": 2,
            "vi": "Hôm qua thời tiết đẹp.",
            "ja": "昨日はいい天気だった。",
            "kana": "きのうはいいてんきだった。"
          },
          {
            "n": 3,
            "vi": "Ngày mai tôi đi siêu thị.",
            "ja": "明日スーパーへ行く。",
            "kana": "あしたスーパーへいく。"
          },
          {
            "n": 4,
            "vi": "Hôm qua tôi đã không đi siêu thị.",
            "ja": "昨日スーパーへ行かなかった。",
            "kana": "きのうスーパーへいかなかった。"
          }
        ]
      },
      {
        "group": "Câu hỏi thể thông thường",
        "syntax": "Thể thông thường［の］？／Vない？",
        "purpose": "Hỏi thân mật. Có thể bỏ か và lên giọng cuối câu.",
        "items": [
          {
            "n": 1,
            "vi": "Cậu mua cái này ở đâu thế?",
            "ja": "どこで買ったの？",
            "kana": "どこでかったの？"
          },
          {
            "n": 2,
            "vi": "Tớ mua ở cửa hàng 100 yên.",
            "ja": "100円ショップで買ったよ。",
            "kana": "ひゃくえんショップでかったよ。"
          },
          {
            "n": 3,
            "vi": "Mai cậu có rảnh không?",
            "ja": "明日暇？",
            "kana": "あしたひま？"
          },
          {
            "n": 4,
            "vi": "Mai đi xem phim không?",
            "ja": "明日映画に行かない？",
            "kana": "あしたえいがにいかない？"
          }
        ]
      },
      {
        "group": "Mẫu câu thân mật",
        "syntax": "Vて／Vている／Vてもいい／Vないで",
        "purpose": "Rút gọn các mẫu đã học khi nói với bạn bè.",
        "items": [
          {
            "n": 1,
            "vi": "Mọi người nói to lên nhé!",
            "ja": "皆さん、大きい声で話して！",
            "kana": "みなさん、おおきなこえではなして！",
            "ok": [
              "皆さん、大きい声で話して。"
            ]
          },
          {
            "n": 2,
            "vi": "Tớ đang học tiếng Nhật.",
            "ja": "日本語を勉強している。",
            "kana": "にほんごをべんきょうしている。"
          },
          {
            "n": 3,
            "vi": "Mình đóng cửa được không?",
            "ja": "窓を閉めてもいい？",
            "kana": "まどをしめてもいい？"
          },
          {
            "n": 4,
            "vi": "Đừng đi!",
            "ja": "行かないで！",
            "kana": "いかないで！"
          },
          {
            "n": 5,
            "vi": "Ngày mai là chủ nhật nên không cần đến.",
            "ja": "明日、日曜日だから、来なくてもいいよ。",
            "kana": "あした、にちようびだから、こなくてもいいよ。"
          }
        ]
      }
    ]
  },
  {
    "id": 21,
    "title": "Bạn nghĩ gì về Việt Nam",
    "cando": "Bày tỏ quan điểm, trích dẫn lời nói, kêu gọi sự đồng tình.",
    "vocab": [
      {
        "group": "A. Động từ",
        "items": [
          {
            "n": 1,
            "ja": "思います",
            "vi": "nghĩ",
            "kana": "おもいます",
            "hint": "Nhóm I"
          },
          {
            "n": 2,
            "ja": "負けます",
            "vi": "thua",
            "kana": "まけます",
            "hint": "Nhóm II"
          },
          {
            "n": 3,
            "ja": "勝ちます",
            "vi": "thắng",
            "kana": "かちます",
            "hint": "Nhóm I"
          },
          {
            "n": 4,
            "ja": "留学します",
            "vi": "du học",
            "kana": "りゅうがくします",
            "hint": "Nhóm III"
          },
          {
            "n": 5,
            "ja": "役に立ちます",
            "vi": "có ích cho",
            "kana": "やくにたちます",
            "hint": "Nhóm I · 会社に～"
          },
          {
            "n": 6,
            "ja": "動きます",
            "vi": "chuyển động, hoạt động",
            "kana": "うごきます",
            "hint": "Nhóm I"
          },
          {
            "n": 7,
            "ja": "やめます",
            "vi": "bỏ, thôi việc",
            "hint": "Nhóm II · 会社を～"
          },
          {
            "n": 8,
            "ja": "気をつけます",
            "vi": "chú ý, cẩn thận",
            "kana": "きをつけます",
            "hint": "Nhóm II · 車に～"
          }
        ]
      },
      {
        "group": "B. Tính từ",
        "items": [
          {
            "n": 9,
            "ja": "むだ",
            "vi": "lãng phí, vô ích",
            "ok": [
              "無駄",
              "むだな"
            ]
          },
          {
            "n": 10,
            "ja": "不便",
            "vi": "bất tiện",
            "kana": "ふべん",
            "ok": [
              "不便な",
              "ふべんな"
            ]
          }
        ]
      },
      {
        "group": "C. Danh từ",
        "items": [
          {
            "n": 11,
            "ja": "本当",
            "vi": "sự thật",
            "kana": "ほんとう"
          },
          {
            "n": 12,
            "ja": "うそ",
            "vi": "sự giả dối, lời nói dối",
            "ok": [
              "嘘"
            ]
          },
          {
            "n": 13,
            "ja": "自動車",
            "vi": "ô tô, xe hơi",
            "kana": "じどうしゃ"
          },
          {
            "n": 14,
            "ja": "交通",
            "vi": "giao thông",
            "kana": "こうつう"
          },
          {
            "n": 15,
            "ja": "物価",
            "vi": "vật giá",
            "kana": "ぶっか"
          },
          {
            "n": 16,
            "ja": "放送",
            "vi": "phát thanh",
            "kana": "ほうそう"
          },
          {
            "n": 17,
            "ja": "ニュース",
            "vi": "tin tức"
          },
          {
            "n": 18,
            "ja": "アニメ",
            "vi": "phim hoạt hình"
          },
          {
            "n": 19,
            "ja": "漫画",
            "vi": "truyện tranh",
            "kana": "まんが"
          },
          {
            "n": 20,
            "ja": "デザイン",
            "vi": "thiết kế"
          },
          {
            "n": 21,
            "ja": "夢",
            "vi": "giấc mơ, ước mơ",
            "kana": "ゆめ"
          },
          {
            "n": 22,
            "ja": "天才",
            "vi": "thiên tài",
            "kana": "てんさい"
          },
          {
            "n": 23,
            "ja": "試合",
            "vi": "trận đấu",
            "kana": "しあい"
          },
          {
            "n": 24,
            "ja": "意見",
            "vi": "ý kiến",
            "kana": "いけん"
          },
          {
            "n": 25,
            "ja": "話",
            "vi": "câu chuyện",
            "kana": "はなし"
          },
          {
            "n": 26,
            "ja": "地球",
            "vi": "trái đất",
            "kana": "ちきゅう"
          },
          {
            "n": 27,
            "ja": "月",
            "vi": "mặt trăng",
            "kana": "つき"
          }
        ]
      },
      {
        "group": "D. Phó từ",
        "items": [
          {
            "n": 28,
            "ja": "最近",
            "vi": "dạo gần đây",
            "kana": "さいきん"
          },
          {
            "n": 29,
            "ja": "多分",
            "vi": "chắc, có lẽ",
            "kana": "たぶん"
          },
          {
            "n": 30,
            "ja": "きっと",
            "vi": "chắc chắn, nhất định"
          },
          {
            "n": 31,
            "ja": "本当に",
            "vi": "thật sự",
            "kana": "ほんとうに"
          }
        ]
      },
      {
        "group": "E. Từ vựng hội thoại",
        "items": [
          {
            "n": 33,
            "ja": "久しぶりです",
            "vi": "Đã lâu không gặp anh/chị.",
            "kana": "ひさしぶりです"
          },
          {
            "n": 34,
            "ja": "もちろん",
            "vi": "Tất nhiên, dĩ nhiên"
          },
          {
            "n": 35,
            "ja": "もう帰らないと",
            "vi": "Tôi phải về rồi …",
            "kana": "もうかえらないと"
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "～と思います",
        "syntax": "Thể thông thường と 思います。",
        "purpose": "Nói suy nghĩ, quan điểm hoặc dự đoán của mình.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi nghĩ có lẽ trời sẽ mưa.",
            "ja": "たぶん雨が降ると思います。",
            "kana": "たぶんあめがふるとおもいます。"
          },
          {
            "n": 2,
            "vi": "Tôi nghĩ món này ngon.",
            "ja": "この食べ物はおいしいと思います。",
            "kana": "このたべものはおいしいとおもいます。"
          },
          {
            "n": 3,
            "vi": "Bạn nghĩ gì về Việt Nam?",
            "ja": "ベトナムについてどう思いますか。",
            "kana": "ベトナムについてどうおもいますか。"
          },
          {
            "n": 4,
            "vi": "Tôi nghĩ áo dài Việt Nam đẹp.",
            "ja": "ベトナムはアオザイがきれいだと思います。",
            "kana": "ベトナムはアオザイがきれいだとおもいます。"
          }
        ]
      },
      {
        "group": "～と言います",
        "syntax": "［N người に］「câu」／thể thông thường と 言います。",
        "purpose": "Trích dẫn lời nói trực tiếp hoặc tóm tắt nội dung.",
        "items": [
          {
            "n": 1,
            "vi": "Người Nhật trước khi ăn sẽ nói Itadakimasu.",
            "ja": "日本人は食べる前に「いただきます」と言います。",
            "kana": "にほんじんはたべるまえにいただきますといいます。"
          },
          {
            "n": 2,
            "vi": "Yamamoto đã nói với bố là muốn đi du học.",
            "ja": "山本くんは父に留学したいと言いました。",
            "kana": "やまもとくんはちちにりゅうがくしたいといいました。"
          }
        ]
      },
      {
        "group": "～でしょう",
        "syntax": "Thể thông thường でしょう？",
        "purpose": "Xác nhận hoặc chờ người nghe đồng ý. Cuối câu lên giọng.",
        "items": [
          {
            "n": 1,
            "vi": "Cà ri ở đây ngon phải không?",
            "ja": "ここのカレーはおいしいでしょう？",
            "kana": "ここのカレーはおいしいでしょう？"
          },
          {
            "n": 2,
            "vi": "Hôm nay nóng phải không?",
            "ja": "今日は暑いでしょう？",
            "kana": "きょうはあついでしょう？"
          }
        ]
      },
      {
        "group": "～でも",
        "syntax": "N でも V",
        "purpose": "Đưa ra một ví dụ khi đề nghị hoặc rủ ai đó.",
        "items": [
          {
            "n": 1,
            "vi": "Trời lạnh, cậu uống gì đó ấm không?",
            "ja": "寒いから、何か温かいものでも飲みませんか。",
            "kana": "さむいから、なにかあたたかいものでものみませんか。"
          },
          {
            "n": 2,
            "vi": "Tối nay ăn món gì đó như thịt không?",
            "ja": "今晩お肉料理でも食べませんか。",
            "kana": "こんばんおニクリょうりでもたべませんか。"
          }
        ]
      }
    ]
  },
  {
    "id": 22,
    "title": "Tôi thích bánh kem mà cô ấy đã làm",
    "cando": "Dùng mệnh đề bổ nghĩa để giải thích chi tiết về danh từ.",
    "vocab": [
      {
        "group": "A. Động từ",
        "items": [
          {
            "n": 1,
            "ja": "着ます",
            "vi": "mặc [áo sơ mi]",
            "kana": "きます",
            "hint": "Nhóm II · シャツを～"
          },
          {
            "n": 2,
            "ja": "はきます",
            "vi": "đi [giày], mặc [quần]",
            "hint": "Nhóm I",
            "ok": [
              "履きます",
              "穿きます"
            ]
          },
          {
            "n": 3,
            "ja": "かぶります",
            "vi": "đội [nón, mũ]",
            "hint": "Nhóm I · ぼうしを～",
            "ok": [
              "被ります"
            ]
          },
          {
            "n": 4,
            "ja": "かけます",
            "vi": "đeo [kính]",
            "hint": "Nhóm II · メガネを～"
          },
          {
            "n": 5,
            "ja": "します",
            "vi": "đeo, thắt [cà vạt]",
            "hint": "Nhóm III · ネクタイを～"
          },
          {
            "n": 6,
            "ja": "生まれます",
            "vi": "[đứa trẻ] được sinh ra",
            "kana": "うまれます",
            "hint": "Nhóm II"
          }
        ]
      },
      {
        "group": "B. Danh từ",
        "items": [
          {
            "n": 7,
            "ja": "コート",
            "vi": "áo khoác"
          },
          {
            "n": 8,
            "ja": "セーター",
            "vi": "áo len"
          },
          {
            "n": 9,
            "ja": "スーツ",
            "vi": "com-lê, vét"
          },
          {
            "n": 10,
            "ja": "帽子",
            "vi": "mũ",
            "kana": "ぼうし"
          },
          {
            "n": 11,
            "ja": "メガネ",
            "vi": "kính",
            "ok": [
              "眼鏡",
              "めがね"
            ]
          },
          {
            "n": 12,
            "ja": "ケーキ",
            "vi": "bánh ngọt"
          },
          {
            "n": 13,
            "ja": "お弁当",
            "vi": "cơm hộp",
            "kana": "おべんとう",
            "ok": [
              "弁当",
              "べんとう"
            ]
          },
          {
            "n": 14,
            "ja": "ロボット",
            "vi": "rô bốt"
          },
          {
            "n": 15,
            "ja": "ユーモア",
            "vi": "có khiếu hài hước",
            "hint": "～があります"
          },
          {
            "n": 16,
            "ja": "都合がいい",
            "vi": "thuận tiện",
            "kana": "つごうがいい"
          },
          {
            "n": "",
            "ja": "都合が悪い",
            "vi": "không thuận tiện",
            "kana": "つごうがわるい"
          }
        ]
      },
      {
        "group": "C. Phó từ",
        "items": [
          {
            "n": 17,
            "ja": "よく",
            "vi": "thường, hay"
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "Mệnh đề bổ nghĩa danh từ",
        "syntax": "V thể thông thường + N",
        "purpose": "Bổ sung thông tin cho danh từ bằng một mệnh đề đứng trước.",
        "items": [
          {
            "n": 1,
            "vi": "Sốt đã mua hôm qua.",
            "ja": "昨日買ったソースです。",
            "kana": "きのうかったソースです。"
          },
          {
            "n": 2,
            "vi": "Con mèo đang ngủ.",
            "ja": "寝ている猫です。",
            "kana": "ねているねこです。"
          },
          {
            "n": 3,
            "vi": "Món ăn tôi đã nấu.",
            "ja": "私が作った料理です。",
            "kana": "わたしがつくったりょうりです。"
          },
          {
            "n": 4,
            "vi": "Người đang mặc đồ màu cam.",
            "ja": "オレンジの服を着ている人です。",
            "kana": "オレンジのふくをきているひとです。"
          }
        ]
      },
      {
        "group": "Cụm danh từ làm vị ngữ",
        "syntax": "N1 は V thể thông thường N2 です。",
        "purpose": "Dùng cụm danh từ có mệnh đề bổ nghĩa làm vị ngữ.",
        "items": [
          {
            "n": 1,
            "vi": "Đây là ảnh tôi đã chụp với bạn.",
            "ja": "これは友達と撮った写真です。",
            "kana": "これはともだちととったしゃしんです。"
          },
          {
            "n": 2,
            "vi": "Chị Linh là người đang mặc đồ màu hồng.",
            "ja": "リンさんはピンクの服を着ている人です。",
            "kana": "リンさんはピンクのふくをきているひとです。"
          }
        ]
      },
      {
        "group": "Cụm danh từ làm chủ ngữ",
        "syntax": "V thể thông thường N は ～です。",
        "purpose": "Dùng cụm danh từ có mệnh đề bổ nghĩa làm chủ đề.",
        "items": [
          {
            "n": 1,
            "vi": "Người đang ngồi là trưởng phòng.",
            "ja": "座っている人は部長です。",
            "kana": "すわっているひとはぶちょうです。"
          }
        ]
      },
      {
        "group": "Cụm danh từ làm tân ngữ",
        "syntax": "[N1は] V1 N2 を／が V2ます。",
        "purpose": "Dùng cụm danh từ có mệnh đề bổ nghĩa làm tân ngữ.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi đi mua quà tặng cho bạn trai.",
            "ja": "彼にあげるプレゼントを買いに行きます。",
            "kana": "かれにあげるプレゼントをかいにいきます。"
          },
          {
            "n": 2,
            "vi": "Tôi không hiểu điều anh Miller đang nói.",
            "ja": "ミラーさんが話していることがわかりません。",
            "kana": "ミラーさんがはなしていることがわかりません。"
          }
        ]
      }
    ]
  },
  {
    "id": 23,
    "title": "Khi không hiểu hãy hỏi giáo viên",
    "cando": "Diễn tả hành động xảy ra khi nào. Hỏi và chỉ đường.",
    "vocab": [
      {
        "group": "A. Động từ",
        "items": [
          {
            "n": 1,
            "ja": "聞きます",
            "vi": "hỏi [giáo viên]",
            "kana": "ききます",
            "hint": "Nhóm I · 先生に～"
          },
          {
            "n": 2,
            "ja": "回します",
            "vi": "vặn",
            "kana": "まわします",
            "hint": "Nhóm I"
          },
          {
            "n": 3,
            "ja": "引きます",
            "vi": "kéo",
            "kana": "ひきます",
            "hint": "Nhóm I"
          },
          {
            "n": 4,
            "ja": "変えます",
            "vi": "đổi",
            "kana": "かえます",
            "hint": "Nhóm II"
          },
          {
            "n": 5,
            "ja": "触ります",
            "vi": "sờ, chạm vào",
            "kana": "さわります",
            "hint": "Nhóm I · ドアに～"
          },
          {
            "n": 6,
            "ja": "出ます",
            "vi": "[tiền thừa] ra",
            "kana": "でます",
            "hint": "Nhóm II · お釣りが～"
          },
          {
            "n": 7,
            "ja": "歩きます",
            "vi": "đi bộ",
            "kana": "あるきます",
            "hint": "Nhóm I"
          },
          {
            "n": 8,
            "ja": "渡ります",
            "vi": "qua, đi qua [cầu]",
            "kana": "わたります",
            "hint": "Nhóm I · 橋を～"
          },
          {
            "n": 9,
            "ja": "曲がります",
            "vi": "rẽ, quẹo",
            "kana": "まがります",
            "hint": "Nhóm I · 右へ～"
          }
        ]
      },
      {
        "group": "B. Tính từ",
        "items": [
          {
            "n": 10,
            "ja": "寂しい",
            "vi": "buồn, cô đơn",
            "kana": "さびしい"
          }
        ]
      },
      {
        "group": "C. Danh từ",
        "items": [
          {
            "n": 11,
            "ja": "お湯",
            "vi": "nước nóng",
            "kana": "おゆ"
          },
          {
            "n": 12,
            "ja": "音",
            "vi": "âm thanh",
            "kana": "おと"
          },
          {
            "n": 13,
            "ja": "サイズ",
            "vi": "cỡ, kích cỡ"
          },
          {
            "n": 14,
            "ja": "故障",
            "vi": "hỏng, hỏng hóc",
            "kana": "こしょう"
          },
          {
            "n": 15,
            "ja": "道",
            "vi": "con đường",
            "kana": "みち"
          },
          {
            "n": 16,
            "ja": "交差点",
            "vi": "ngã tư, giao lộ",
            "kana": "こうさてん"
          },
          {
            "n": 17,
            "ja": "信号",
            "vi": "đèn tín hiệu",
            "kana": "しんごう"
          },
          {
            "n": 18,
            "ja": "角",
            "vi": "góc, góc đường, ngã rẽ",
            "kana": "かど"
          },
          {
            "n": 19,
            "ja": "橋",
            "vi": "cầu",
            "kana": "はし"
          },
          {
            "n": 20,
            "ja": "駐車場",
            "vi": "bãi đỗ xe",
            "kana": "ちゅうしゃじょう"
          },
          {
            "n": 21,
            "ja": "建物",
            "vi": "tòa nhà",
            "kana": "たてもの"
          }
        ]
      },
      {
        "group": "D. Phó từ",
        "items": [
          {
            "n": 22,
            "ja": "何回も",
            "vi": "nhiều lần",
            "kana": "なんかいも"
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "～とき",
        "syntax": "Vる／Vない／Vた／Nの／Aい／Aな とき、～。",
        "purpose": "Nói thời điểm hoặc hoàn cảnh xảy ra việc gì.",
        "items": [
          {
            "n": 1,
            "vi": "Khi không biết cách đọc chữ Hán, hãy hỏi giáo viên.",
            "ja": "漢字の読み方がわからないとき、先生に聞いてください。",
            "kana": "かんじのよみかたがわからないとき、せんせいにきいてください。"
          },
          {
            "n": 2,
            "vi": "Khi rảnh, tôi đọc sách.",
            "ja": "暇なとき本を読みます。",
            "kana": "ひまなときほんをよみます。"
          },
          {
            "n": 3,
            "vi": "Trước khi về nước, tôi đã mua quà Nhật.",
            "ja": "国へ帰るとき、日本のお土産を買いました。",
            "kana": "くにへかえるとき、にほんのおみやげをかいました。"
          },
          {
            "n": 4,
            "vi": "Sau khi về nước, tôi đã tặng quà cho gia đình.",
            "ja": "国へ帰ったとき、家族にお土産をあげました。",
            "kana": "くにへかえったとき、かぞくにおみやげをあげました。"
          }
        ]
      },
      {
        "group": "Vると",
        "syntax": "V1る と V2。",
        "purpose": "Nói việc tất yếu xảy ra khi điều kiện xảy ra. Vế sau không dùng ý chí, lời mời hay yêu cầu.",
        "items": [
          {
            "n": 1,
            "vi": "Hễ uống rượu thì mặt đỏ lên.",
            "ja": "お酒を飲むと顔が赤くなります。",
            "kana": "おさけをのむとかおがあかくなります。"
          },
          {
            "n": 2,
            "vi": "Rẽ phải ở ngã tư thì có quán giải khát.",
            "ja": "交差点を右へ曲がると喫茶店がありますよ。",
            "kana": "こうさてんをみぎへまがるときっさてんがありますよ。"
          }
        ]
      }
    ]
  },
  {
    "id": 24,
    "title": "Em gái tôi cho bạn mượn máy tính",
    "cando": "Dùng くれます và các mẫu câu cho, nhận hành động.",
    "vocab": [
      {
        "group": "A. Động từ",
        "items": [
          {
            "n": 1,
            "ja": "くれます",
            "vi": "cho, tặng",
            "hint": "Nhóm II · 私に～"
          },
          {
            "n": 2,
            "ja": "直します",
            "vi": "sửa, chữa",
            "kana": "なおします",
            "hint": "Nhóm I · 車を～"
          },
          {
            "n": 3,
            "ja": "連れて行きます",
            "vi": "dẫn [ai đó] đi",
            "kana": "つれていきます",
            "hint": "Nhóm I · 人を～"
          },
          {
            "n": 4,
            "ja": "連れて来ます",
            "vi": "dẫn [ai đó] đến",
            "kana": "つれてきます",
            "hint": "Nhóm III · 人を～"
          },
          {
            "n": 5,
            "ja": "送ります",
            "vi": "tiễn [ai đó]",
            "kana": "おくります",
            "hint": "Nhóm I · 人を"
          },
          {
            "n": 6,
            "ja": "案内します",
            "vi": "hướng dẫn",
            "kana": "あんないします",
            "hint": "Nhóm III · 道を～"
          },
          {
            "n": 7,
            "ja": "説明します",
            "vi": "giải thích, trình bày",
            "kana": "せつめいします",
            "hint": "Nhóm III"
          },
          {
            "n": 8,
            "ja": "紹介します",
            "vi": "giới thiệu",
            "kana": "しょうかいします",
            "hint": "Nhóm III"
          }
        ]
      },
      {
        "group": "B. Danh từ",
        "items": [
          {
            "n": 9,
            "ja": "おじいさん",
            "vi": "ông nội/ngoại, ông (cụ/lão)",
            "ok": [
              "祖父"
            ]
          },
          {
            "n": 10,
            "ja": "おばあさん",
            "vi": "bà nội/ngoại, bà (cụ/lão)",
            "ok": [
              "祖母"
            ]
          },
          {
            "n": 11,
            "ja": "引っ越し",
            "vi": "chuyển nhà",
            "kana": "ひっこし",
            "hint": "～をします",
            "ok": [
              "引越し"
            ]
          },
          {
            "n": 12,
            "ja": "準備",
            "vi": "chuẩn bị",
            "kana": "じゅんび",
            "hint": "～をします"
          },
          {
            "n": 13,
            "ja": "お菓子",
            "vi": "bánh kẹo",
            "kana": "おかし"
          }
        ]
      },
      {
        "group": "C. Phó từ",
        "items": [
          {
            "n": 14,
            "ja": "全部",
            "vi": "toàn bộ, tất cả",
            "kana": "ぜんぶ"
          },
          {
            "n": 15,
            "ja": "自分で",
            "vi": "tự (mình)",
            "kana": "じぶんで"
          },
          {
            "n": 16,
            "ja": "他に",
            "vi": "ngoài ra, bên cạnh đó",
            "kana": "ほかに"
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "くれます",
        "syntax": "A は ［Bに］Nを くれます。",
        "purpose": "Nói ai đó cho hoặc tặng đồ cho mình hoặc người phía mình.",
        "items": [
          {
            "n": 1,
            "vi": "Yamada đã tặng tôi máy tính.",
            "ja": "山田さんは私にパソコンをくれました。",
            "kana": "やまださんはわたしにパソコンをくれました。",
            "ok": [
              "山田さんはパソコンをくれました。"
            ]
          },
          {
            "n": 2,
            "vi": "Yamada đã cho em trai tôi nước.",
            "ja": "山田さんは私の弟に水をくれました。",
            "kana": "やまださんはわたしのおとうとにみずをくれました。"
          },
          {
            "n": 3,
            "vi": "Anh Satou đã tặng tôi chai rượu vang này.",
            "ja": "佐藤さんはこのワインをくれました。",
            "kana": "さとうさんはこのワインをくれました。"
          }
        ]
      },
      {
        "group": "Vてくれます",
        "syntax": "A は ［私に］Vて くれます。",
        "purpose": "Nói ai đó làm giúp việc gì cho mình.",
        "items": [
          {
            "n": 1,
            "vi": "Bố đã làm tặng tôi cái bình hoa kia.",
            "ja": "父はあの花瓶を作ってくれました。",
            "kana": "ちちはあのかびんをつくってくれました。"
          },
          {
            "n": 2,
            "vi": "Bữa ăn hôm qua sếp đã trả tiền giúp.",
            "ja": "昨日の食事は、社長が払ってくれました。",
            "kana": "きのうのしょくじは、しゃちょうがはらってくれました。"
          }
        ]
      },
      {
        "group": "Vてあげます",
        "syntax": "A は Bに Vて あげます。",
        "purpose": "Nói mình hoặc ai đó làm giúp người khác. Không dùng với người trên.",
        "items": [
          {
            "n": 1,
            "vi": "Em gái tôi cho bạn mượn máy tính.",
            "ja": "妹は友達にパソコンを貸してあげます。",
            "kana": "いもうとはともだちにパソコンをかしてあげます。"
          }
        ]
      },
      {
        "group": "Vてもらいます",
        "syntax": "B は Aに Vて もらいます。",
        "purpose": "Nói mình hoặc ai đó được người khác làm giúp.",
        "items": [
          {
            "n": 1,
            "vi": "Tôi đã được anh Tanaka chụp ảnh cho.",
            "ja": "田中さんに写真をとってもらいました。",
            "kana": "たなかさんにしゃしんをとってもらいました。"
          },
          {
            "n": 2,
            "vi": "Học sinh đã được cô Yoshida dạy cách viết chữ Hán.",
            "ja": "生徒は吉田先生に漢字の書き方を教えてもらいました。",
            "kana": "せいとはよしだせんせいにかんじのかきかたをおしえてもらいました。"
          }
        ]
      }
    ]
  },
  {
    "id": 25,
    "title": "Nếu có 100 triệu, tôi muốn đi du lịch thế giới",
    "cando": "Đưa ra giả định, thứ tự hành động, kết quả trái với thông thường.",
    "vocab": [
      {
        "group": "A. Động từ",
        "items": [
          {
            "n": 1,
            "ja": "考えます",
            "vi": "nghĩ, suy nghĩ",
            "kana": "かんがえます",
            "hint": "Nhóm II"
          },
          {
            "n": 2,
            "ja": "着きます",
            "vi": "đến, tới [nhà ga]",
            "kana": "つきます",
            "hint": "Nhóm I · 駅に～"
          },
          {
            "n": 3,
            "ja": "足ります",
            "vi": "có đủ, đủ",
            "kana": "たります",
            "hint": "Nhóm II"
          },
          {
            "n": 4,
            "ja": "とります",
            "vi": "có, thêm [tuổi]",
            "hint": "Nhóm I · 年を～",
            "ok": [
              "取ります"
            ]
          },
          {
            "n": 5,
            "ja": "起きます",
            "vi": "thức dậy / xảy ra",
            "kana": "おきます",
            "hint": "Nhóm I"
          }
        ]
      },
      {
        "group": "B. Danh từ",
        "items": [
          {
            "n": 6,
            "ja": "田舎",
            "vi": "quê, nông thôn",
            "kana": "いなか"
          },
          {
            "n": 7,
            "ja": "チャンス",
            "vi": "cơ hội"
          },
          {
            "n": 8,
            "ja": "一億円",
            "vi": "một trăm triệu yên",
            "kana": "いちおくえん"
          },
          {
            "n": 9,
            "ja": "意味",
            "vi": "ý nghĩa",
            "kana": "いみ"
          },
          {
            "n": 10,
            "ja": "転勤",
            "vi": "chuyển công tác, chuyển địa điểm làm việc",
            "kana": "てんきん"
          }
        ]
      },
      {
        "group": "C. Phó từ",
        "items": [
          {
            "n": 11,
            "ja": "もし",
            "vi": "nếu",
            "hint": "もし～たら"
          }
        ]
      },
      {
        "group": "D. Câu hội thoại",
        "items": [
          {
            "n": 12,
            "ja": "いろいろお世話になりました",
            "vi": "Cảm ơn anh/chị đã giúp đỡ tôi rất nhiều.",
            "kana": "いろいろおせわになりました",
            "ok": [
              "お世話になりました"
            ]
          },
          {
            "n": 13,
            "ja": "がんばります",
            "vi": "Cố gắng.",
            "ok": [
              "頑張ります"
            ]
          },
          {
            "n": 14,
            "ja": "どうぞお元気で",
            "vi": "Chúc anh/chị mạnh khỏe. Anh/chị bảo trọng nhé.",
            "kana": "どうぞおげんきで"
          }
        ]
      }
    ],
    "grammar": [
      {
        "group": "N／Aたら",
        "syntax": "Aいかったら／N・Aな だったら、～",
        "purpose": "Đưa ra giả định với tính từ hoặc danh từ: nếu thì.",
        "items": [
          {
            "n": 1,
            "vi": "Nếu rẻ thì tôi muốn mua.",
            "ja": "もし安かったら、買いたいです。",
            "kana": "もしやすかったら、かいたいです。"
          },
          {
            "n": 2,
            "vi": "Nếu thích cà ri thì tối nay ăn cơm cà ri nhé.",
            "ja": "カレーが好きだったら、今晩カレーライスを食べましょうか。",
            "kana": "カレーがすきだったら、こんばんカレーライスをたべましょうか。"
          }
        ]
      },
      {
        "group": "Vたら giả định",
        "syntax": "もし Vたら、～",
        "purpose": "Giả định với động từ: nếu làm hoặc nếu xảy ra thì.",
        "items": [
          {
            "n": 1,
            "vi": "Nếu có 100 triệu yên, tôi muốn đi du lịch thế giới.",
            "ja": "1億円あったら、世界を旅行したいです。",
            "kana": "いちおくえんあったら、せかいをりょこうしたいです。"
          }
        ]
      },
      {
        "group": "Vたら trình tự",
        "syntax": "Vたら、～",
        "purpose": "Nói việc sau xảy ra ngay khi việc trước hoàn tất. Không dùng もし.",
        "items": [
          {
            "n": 1,
            "vi": "Đến 12 giờ thì đi ăn trưa nhé.",
            "ja": "12時になったら、ランチをしましょう。",
            "kana": "じゅうにじになったら、ランチをしましょう。"
          },
          {
            "n": 2,
            "vi": "Về đến nhà thì tôi đi tắm ngay.",
            "ja": "うちへ帰ったら、すぐシャワーを浴びます。",
            "kana": "うちへかえったら、すぐシャワーをあびます。"
          }
        ]
      },
      {
        "group": "～ても",
        "syntax": "Vて／Vなくて／Aいくて／Aなで／Nで も、～",
        "purpose": "Nói kết quả trái với điều thường nghĩ: cho dù thế vẫn.",
        "items": [
          {
            "n": 1,
            "vi": "Dù tra từ điển tôi vẫn không hiểu.",
            "ja": "辞書で調べても、分かりません。",
            "kana": "じしょでしらべても、わかりません。"
          },
          {
            "n": 2,
            "vi": "Dù không tra từ điển tôi vẫn hiểu ngay.",
            "ja": "辞書で調べなくても、すぐ分かります。",
            "kana": "じしょでしらべなくても、すぐわかります。"
          },
          {
            "n": 3,
            "vi": "Dù lạnh tôi vẫn muốn đi du lịch.",
            "ja": "寒くても、旅行に行きたいです。",
            "kana": "さむくても、りょこうにいきたいです。"
          },
          {
            "n": 4,
            "vi": "Dù hát không hay tôi vẫn thích hát.",
            "ja": "上手じゃなくても、歌うことが好きです。",
            "kana": "じょうずじゃなくても、うたうことがすきです。"
          },
          {
            "n": 5,
            "vi": "Dù là chủ nhật tôi vẫn làm việc.",
            "ja": "日曜日でも、働きます。",
            "kana": "にちようびでも、はたらきます。"
          }
        ]
      }
    ]
  }
];
