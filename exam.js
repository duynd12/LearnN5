const EXAM_STORE = "n5-riki-exam-v1";
const LESSON_PLAN = {
  kanjiRead: 3,
  orthography: 2,
  context: 3,
  paraphrase: 2,
  grammarForm: 3,
  star: 2,
  textGrammar: 2,
  reading: 2,
  info: 1,
  listenTask: 1,
  listenPoint: 1,
  listenSpeech: 1,
  listenReply: 2,
};
const MOCK_PLAN = {
  kanjiRead: 5,
  orthography: 4,
  context: 5,
  paraphrase: 3,
  grammarForm: 6,
  star: 3,
  textGrammar: 3,
  reading: 3,
  info: 1,
  listenTask: 2,
  listenPoint: 2,
  listenSpeech: 2,
  listenReply: 3,
};
const PARTICLES = ["から", "まで", "より", "は", "が", "を", "に", "で", "と", "の", "へ", "も"];
const GRAMMAR_MARKERS = [
  "ことがありますか", "ことがありません", "ことがあります", "ことができます",
  "なければなりません", "なくてもいいです", "ないでください", "てもいいですか",
  "てはいけません", "じゃありません", "ではありません", "になりたいです",
  "くなります", "になります", "てください", "ています", "ましょうか",
  "ませんでした", "たいです", "ほしいです", "ませんか", "ましょう",
  "しました", "します", "ました", "ません", "でした", "だった",
  "じゃない", "くない", "なかった", "ている", "ないで",
  "より", "一番", "前に", "たり", "です", "ます",
].sort((a, b) => b.length - a.length);
const MARKER_FAMILIES = [
  ["ことがあります", "ことがありません", "ことがありますか", "ことができます"],
  ["ました", "ません", "ます", "ませんでした", "しました", "します"],
  ["です", "でした", "じゃありません", "ではありません", "だった", "じゃない"],
  ["たいです", "ほしいです", "ましょう", "ませんか", "ましょうか"],
  ["てください", "ないでください", "ています", "てもいいですか", "てはいけません"],
  ["くなります", "になります", "になりたいです", "くない"],
  ["から", "まで", "より", "は", "が", "を", "に", "で", "と", "の", "へ", "も"],
];
const KEEP_WORDS = [
  "これから", "この", "その", "あの", "どの", "ここ", "そこ", "あそこ", "どこ",
  "これ", "それ", "あれ", "どれ", "わたし", "あなた", "きのう", "きょう", "あした",
  "まいにち", "ひとりで", "いっしょに", "どうして", "どうやって", "すみません",
  "ありがとう", "はじめまして", "おはよう", "こんにちは", "さようなら",
].sort((a, b) => b.length - a.length);
const SYNONYMS = {
  "わたし": "わたくし", "あなた": "そちら", "きょう": "ほんじつ", "きのう": "さくじつ",
  "あした": "あす", "まいにち": "いつも", "ときどき": "たまに", "たくさん": "いっぱい",
  "すこし": "ちょっと", "とても": "たいへん", "すぐ": "すぐに", "また": "ふたたび",
  "でも": "しかし", "そして": "それから", "どうして": "なぜ", "いくら": "どのくらい",
  "だれ": "どなた", "どこ": "どちら", "いい": "よい", "おいしい": "うまい",
  "きれい": "うつくしい", "しずか": "おとなしい", "にぎやか": "さわがしい",
  "むずかしい": "こんなん", "やさしい": "かんたん", "たかい": "こうか",
  "やすい": "あんか", "おおきい": "おおきな", "ちいさい": "ちいさな",
  "はやい": "すばやい", "おそい": "ゆっくり", "あたらしい": "しん",
  "ふるい": "きゅう", "いそがしい": "いそぐ", "ひま": "じかんがある",
  "げんき": "じょうぶ", "びょうき": "ぐあいがわるい", "すき": "このむ",
  "きらい": "いや", "じょうず": "うまい", "へた": "にがて",
  "べんきょうします": "まなびます", "しごと": "おしごと", "いえ": "うち",
  "ともだち": "ゆうじん", "せんせい": "きょうし", "がくせい": "せいと",
  "くるま": "じどうしゃ", "でんしゃ": "れっしゃ", "えいが": "映画",
  "ほん": "しょもつ", "みず": "おみず", "ごはん": "しょくじ",
  "もうすぐ": "まもなく", "だんだん": "すこしずつ", "いちど": "いっかい",
  "いちども": "かいも", "だいじょうぶ": "へいき", "けっこう": "じゅうぶん",
  "だめ": "いけない", "むり": "できない", "たいへん": "とても",
  "たぶん": "おそらく", "もちろん": "いうまでもなく", "ぜひ": "かならず",
  "ゆっくり": "のんびり", "はっきり": "あきらかに", "まっすぐ": "ちょくせつ",
  "はじめて": "しょにち", "おわり": "しまい", "はじめ": "さいしょ",
  "うえ": "じょう", "した": "か", "まえ": "ぜん", "うしろ": "あと",
  "みぎ": "みぎがわ", "ひだり": "ひだりがわ", "なか": "うち", "そと": "がい",
  "ちかく": "そば", "とおい": "えんぽう", "こちら": "こっち", "そちら": "そっち",
  "あちら": "あっち", "どちら": "どっち", "ここ": "こちら", "そこ": "そちら",
  "あそこ": "あちら", "これ": "こちら", "それ": "そちら", "あれ": "あちら",
  "はい": "ええ", "いいえ": "いえ", "ありがとう": "どうも", "すみません": "ごめんなさい",
  "さようなら": "しつれいします", "おはよう": "おはようございます",
  "こんにちは": "やあ", "こんばんは": "ばんは", "おやすみ": "おやすみなさい",
  "いただきます": "ごちそうさま", "いってきます": "いってらっしゃい",
  "ただいま": "おかえり", "おめでとう": "おめでとうございます",
};
const SPEECH_BANK = [
  { situation: "はじめて あいました。なんと いいますか。", answer: "はじめまして。", wrong: ["さようなら。", "いただきます。", "おやすみなさい。"] },
  { situation: "あさ、かぞくに あいました。なんと いいますか。", answer: "おはようございます。", wrong: ["こんばんは。", "ごちそうさま。", "いってきます。"] },
  { situation: "ごはんを たべる まえに、なんと いいますか。", answer: "いただきます。", wrong: ["ごちそうさま。", "ただいま。", "おめでとう。"] },
  { situation: "ごはんを たべた あとで、なんと いいますか。", answer: "ごちそうさまでした。", wrong: ["いただきます。", "いってらっしゃい。", "はじめまして。"] },
  { situation: "いえを でる とき、なんと いいますか。", answer: "いってきます。", wrong: ["ただいま。", "おかえりなさい。", "おやすみなさい。"] },
  { situation: "いえに かえった とき、なんと いいますか。", answer: "ただいま。", wrong: ["いってきます。", "いってらっしゃい。", "おはようございます。"] },
  { situation: "よる、ねる まえに、なんと いいますか。", answer: "おやすみなさい。", wrong: ["おはようございます。", "こんにちは。", "いただきます。"] },
  { situation: "ひとが にもつを おとしました。なんと いいますか。", answer: "だいじょうぶですか。", wrong: ["いただきます。", "おめでとう。", "さようなら。"] },
  { situation: "ともだちが たんじょうびです。なんと いいますか。", answer: "おめでとうございます。", wrong: ["ごめんなさい。", "いってきます。", "ごちそうさま。"] },
  { situation: "ひとを まちがえて おして しまいました。なんと いいますか。", answer: "すみません。", wrong: ["おめでとう。", "いただきます。", "ただいま。"] },
];

function loadExamStore() {
  try {
    return JSON.parse(localStorage.getItem(EXAM_STORE) || "{}");
  } catch {
    return {};
  }
}

function saveExamStore(store) {
  localStorage.setItem(EXAM_STORE, JSON.stringify(store));
}

function examKey(lessonId) {
  return lessonId ? String(lessonId) : "mock";
}

function lastExam(lessonId) {
  return loadExamStore()[examKey(lessonId)] || null;
}

function shuffle(list) {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function uniqueBy(list, keyFn) {
  const seen = new Set();
  const out = [];
  for (const item of list) {
    const key = keyFn(item);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}

function cleanWord(text) {
  return String(text || "")
    .replace(/\[な\]/g, "")
    .replace(/\[お\]/g, "お")
    .replace(/[〜～~]/g, "")
    .replace(/[（(][^）)]*[）)]/g, "")
    .split(/[／\/]/)[0]
    .replace(/\s+/g, "")
    .trim();
}

const EXAM_CHOON = {
  あ: "あ", か: "あ", さ: "あ", た: "あ", な: "あ", は: "あ", ま: "あ", や: "あ", ら: "あ", わ: "あ", が: "あ", ざ: "あ", だ: "あ", ば: "あ", ぱ: "あ",
  い: "い", き: "い", し: "い", ち: "い", に: "い", ひ: "い", み: "い", り: "い", ぎ: "い", じ: "い", ぢ: "い", び: "い", ぴ: "い",
  う: "う", く: "う", す: "う", つ: "う", ぬ: "う", ふ: "う", む: "う", ゆ: "う", る: "う", ぐ: "う", ず: "う", づ: "う", ぶ: "う", ぷ: "う",
  え: "え", け: "え", せ: "え", て: "え", ね: "え", へ: "え", め: "え", れ: "え", げ: "え", ぜ: "え", で: "え", べ: "え", ぺ: "え",
  お: "う", こ: "う", そ: "う", と: "う", の: "う", ほ: "う", も: "う", よ: "う", ろ: "う", ご: "う", ぞ: "う", ど: "う", ぼ: "う", ぽ: "う",
};

function toHira(text) {
  const hira = String(text || "").replace(/[\u30a1-\u30f6]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
  let out = "";
  for (const ch of hira) {
    if (ch === "ー" && out) out += EXAM_CHOON[out[out.length - 1]] || "";
    else out += ch;
  }
  return out;
}

function hasKanji(text) {
  return /[\u3400-\u9fff]/.test(text);
}

function hasKata(text) {
  return /[\u30a0-\u30ff]/.test(text);
}

function writingOf(item) {
  return cleanWord(item.ja);
}

function readingOf(item) {
  const raw = cleanWord(item.kana || item.ja);
  return toHira(raw);
}

function speakOf(item) {
  return readingOf(item) || writingOf(item);
}

function lessonVocab(lesson) {
  return lesson.vocab.flatMap((group) => group.items.map((item) => ({ ...item, group: group.group }))).filter((item) => item.ja && item.vi);
}

function lessonGrammar(lesson) {
  return lesson.grammar.flatMap((group) => group.items.map((item) => ({ ...item, group: group.group, syntax: group.syntax }))).filter((item) => item.ja && item.vi);
}

function allVocab() {
  return LESSONS.flatMap(lessonVocab);
}

function allGrammar() {
  return LESSONS.flatMap(lessonGrammar);
}

function pickDistractors(pool, answer, count, keyFn) {
  const answerKey = keyFn(answer);
  return uniqueBy(
    shuffle(pool).filter((item) => keyFn(item) && keyFn(item) !== answerKey),
    keyFn
  ).slice(0, count);
}

function makeChoices(correct, distractors) {
  const labels = uniqueBy([correct, ...distractors].filter(Boolean), (label) => label).slice(0, 4);
  return shuffle(labels).map((label, index) => ({
    id: String(index),
    label,
  }));
}

function choiceIdFor(choices, label) {
  return (choices.find((choice) => choice.label === label) || {}).id;
}

function makeChoiceQuestion(fields) {
  const choices = makeChoices(fields.correct, fields.distractors || []);
  if (choices.length < 3 || !choiceIdFor(choices, fields.correct)) return null;
  return {
    section: fields.section,
    mondai: fields.mondai,
    mondaiTitle: fields.mondaiTitle,
    instruction: fields.instruction,
    type: "choice",
    prompt: fields.prompt,
    stem: fields.stem || "",
    passage: fields.passage || "",
    passageId: fields.passageId || "",
    speak: fields.speak || "",
    hideStem: Boolean(fields.hideStem),
    star: Boolean(fields.star),
    choices,
    answer: choiceIdFor(choices, fields.correct),
    note: fields.note || "",
    reveal: fields.reveal || fields.correct,
  };
}

function sameKindPool(item, pool) {
  const writing = writingOf(item);
  const kind = hasKanji(writing) ? "kanji" : hasKata(writing) ? "kata" : "kana";
  const same = pool.filter((row) => {
    const text = writingOf(row);
    if (kind === "kanji") return hasKanji(text);
    if (kind === "kata") return hasKata(text) && !hasKanji(text);
    return !hasKanji(text) && !hasKata(text);
  });
  return same.length >= 3 ? same : pool;
}

function buildKanjiReadQuestions(pool, fallback, count) {
  const items = uniqueBy(pool.filter((item) => hasKanji(writingOf(item)) && readingOf(item) && readingOf(item) !== toHira(writingOf(item))), (item) => writingOf(item));
  const extra = uniqueBy(fallback.filter((item) => readingOf(item)), (item) => readingOf(item));
  const questions = [];
  shuffle(items).forEach((item) => {
    if (questions.length >= count) return;
    const source = items.length >= 4 ? items : extra;
    const distractors = pickDistractors(source, item, 3, (row) => readingOf(row)).map((row) => readingOf(row));
    const question = makeChoiceQuestion({
      section: "vocab",
      mondai: "kanji-read",
      mondaiTitle: "問題1　漢字読み",
      instruction: "＿＿の ことばは どう よみますか。１・２・３・４から いちばん いい ものを ひとつ えらんで ください。",
      prompt: `【${writingOf(item)}】`,
      stem: writingOf(item),
      correct: readingOf(item),
      distractors,
      reveal: `${writingOf(item)}（${readingOf(item)}）`,
    });
    if (question) questions.push(question);
  });
  return questions;
}

function buildOrthographyQuestions(pool, fallback, count) {
  const items = uniqueBy(pool.filter((item) => {
    const writing = writingOf(item);
    return (hasKanji(writing) || hasKata(writing)) && readingOf(item);
  }), (item) => writingOf(item));
  const extra = uniqueBy(fallback.filter((item) => writingOf(item)), (item) => writingOf(item));
  const questions = [];
  shuffle(items).forEach((item) => {
    if (questions.length >= count) return;
    const same = sameKindPool(item, items.length >= 4 ? items : extra);
    const source = same.length >= 4 ? same : extra;
    const distractors = pickDistractors(source, item, 3, (row) => writingOf(row)).map((row) => writingOf(row));
    const question = makeChoiceQuestion({
      section: "vocab",
      mondai: "orthography",
      mondaiTitle: "問題2　表記",
      instruction: "＿＿の ことばは どう かきますか。１・２・３・４から いちばん いい ものを ひとつ えらんで ください。",
      prompt: `【${readingOf(item)}】`,
      stem: readingOf(item),
      correct: writingOf(item),
      distractors,
      reveal: `${writingOf(item)}（${readingOf(item)}）`,
    });
    if (question) questions.push(question);
  });
  return questions;
}

function hintFrame(item) {
  const hint = String(item.hint || "");
  const hit = hint.match(/([\u3040-\u30ff\u3400-\u9fffー]+[にでをがはへと])/);
  const writing = writingOf(item);
  const vi = String(item.vi || "");
  if (hit && /ます$/.test(writing)) return `${hit[1]}（　）。`;
  if (/ます$/.test(writing)) {
    if (/dọn/.test(vi)) return "へやを（　）。";
    if (/giặt/.test(vi)) return "ふくを（　）。";
    if (/luyện|học/.test(vi)) return "まいにち にほんごを（　）。";
    if (/uống/.test(vi)) return "みずを（　）。";
    if (/ăn/.test(vi)) return "あさごはんを（　）。";
    if (/đọc/.test(vi)) return "ほんを（　）。";
    if (/viết/.test(vi)) return "てがみを（　）。";
    if (/mua/.test(vi)) return "デパートで（　）。";
    if (/đi|đến|về/.test(vi)) return "がっこうへ（　）。";
    return "にちようびに（　）。";
  }
  if (/い$/.test(writing) || /形容|Tính từ/.test(String(item.group || ""))) return "とても（　）です。";
  if (/副詞|Phó từ/.test(String(item.group || ""))) {
    if (/chưa|không|bao giờ/.test(vi)) return "（　）いったことが ありません。";
    return "（　）なつやすみです。";
  }
  if (/を のみます|trà|cà phê|nước|rượu/.test(vi + writing)) return "（　）を のみます。";
  return "これは（　）です。";
}

function blankWord(sentence, item) {
  const forms = uniqueBy([writingOf(item), item.ja, item.kana, readingOf(item)].filter(Boolean).map(cleanWord), (text) => text)
    .sort((a, b) => b.length - a.length);
  for (const form of forms) {
    if (form && sentence.includes(form)) return sentence.replace(form, "（　）");
  }
  return "";
}

function buildContextQuestions(vocabPool, grammarPool, fallbackVocab, count) {
  const questions = [];
  const used = new Set();
  shuffle(vocabPool).forEach((item) => {
    if (questions.length >= count) return;
    const writing = writingOf(item);
    if (!writing || used.has(writing)) return;
    const sentenceHit = shuffle(grammarPool).find((row) => blankWord(row.ja, item));
    const stem = sentenceHit ? blankWord(sentenceHit.ja, item) : hintFrame(item);
    const groupPool = vocabPool.filter((row) => row.group === item.group);
    const source = groupPool.length >= 4 ? groupPool : (vocabPool.length >= 4 ? vocabPool : fallbackVocab);
    const distractors = pickDistractors(source, item, 3, (row) => writingOf(row)).map((row) => writingOf(row));
    const question = makeChoiceQuestion({
      section: "vocab",
      mondai: "context",
      mondaiTitle: "問題3　文脈規定",
      instruction: "（　）に なにを いれますか。１・２・３・４から いちばん いい ものを ひとつ えらんで ください。",
      prompt: stem,
      stem,
      correct: writing,
      distractors,
      note: item.vi,
      reveal: `${writing}（${readingOf(item)}） · ${item.vi}`,
    });
    if (question) {
      used.add(writing);
      questions.push(question);
    }
  });
  return questions;
}

function synonymOf(item) {
  const keys = [readingOf(item), toHira(writingOf(item)), writingOf(item)];
  for (const key of keys) {
    if (SYNONYMS[key]) return SYNONYMS[key];
  }
  return "";
}

function buildParaphraseQuestions(pool, fallback, count) {
  const items = uniqueBy(pool.filter((item) => synonymOf(item)), (item) => writingOf(item));
  const extraWords = uniqueBy(
    pool.map((item) => writingOf(item)).concat(fallback.map((item) => synonymOf(item)).filter(Boolean)),
    (word) => word
  );
  const questions = [];
  shuffle(items).forEach((item) => {
    if (questions.length >= count) return;
    const correct = synonymOf(item);
    const distractors = shuffle(extraWords.filter((word) => word !== correct && word !== writingOf(item) && word !== readingOf(item))).slice(0, 3);
    const question = makeChoiceQuestion({
      section: "vocab",
      mondai: "paraphrase",
      mondaiTitle: "問題4　言い換え類義",
      instruction: "＿＿の ことばと だいたい おなじ いみの ことばは どれですか。１・２・３・４から いちばん いい ものを ひとつ えらんで ください。",
      prompt: `【${writingOf(item)}】と だいたい おなじ いみの ことば`,
      stem: writingOf(item),
      correct,
      distractors,
      note: item.vi,
      reveal: `${writingOf(item)} ≒ ${correct}`,
    });
    if (question) questions.push(question);
  });
  return questions;
}

function findMarker(sentence) {
  return GRAMMAR_MARKERS.find((marker) => sentence.includes(marker))
    || PARTICLES.find((particle) => sentence.includes(particle))
    || "";
}

function grammarDistractors(marker) {
  const family = MARKER_FAMILIES.find((row) => row.includes(marker));
  const pool = (family || GRAMMAR_MARKERS).filter((item) => item !== marker);
  return shuffle(pool).slice(0, 3);
}

function buildGrammarFormQuestions(pool, count) {
  const questions = [];
  shuffle(pool).forEach((item) => {
    if (questions.length >= count) return;
    const marker = findMarker(item.ja);
    if (!marker) return;
    const stem = item.ja.replace(marker, "（　）");
    if (stem === item.ja) return;
    const question = makeChoiceQuestion({
      section: "grammar",
      mondai: "grammar-form",
      mondaiTitle: "問題1　文の文法1（文法形式の判断）",
      instruction: "（　）に なにを いれますか。１・２・３・４から いちばん いい ものを ひとつ えらんで ください。",
      prompt: stem,
      stem,
      correct: marker,
      distractors: grammarDistractors(marker),
      reveal: item.ja + (item.kana ? "（" + item.kana + "）" : ""),
    });
    if (question) questions.push(question);
  });
  return questions;
}

function startsWithAny(text, index, list) {
  return list.find((part) => text.startsWith(part, index)) || "";
}

function chunkSentence(sentence, splitParticles) {
  const text = String(sentence || "").replace(/[。．.!！?？、,，\s]/g, "");
  const chunks = [];
  let i = 0;
  while (i < text.length) {
    const keep = startsWithAny(text, i, KEEP_WORDS) || startsWithAny(text, i, GRAMMAR_MARKERS);
    if (keep) {
      chunks.push(keep);
      i += keep.length;
      continue;
    }
    let j = i + 1;
    while (j < text.length) {
      if (startsWithAny(text, j, KEEP_WORDS) || startsWithAny(text, j, GRAMMAR_MARKERS) || startsWithAny(text, j, PARTICLES)) break;
      j += 1;
    }
    let piece = text.slice(i, j);
    const particle = startsWithAny(text, j, PARTICLES);
    if (particle && piece && !splitParticles) {
      piece += particle;
      j += particle.length;
    } else if (particle && !piece) {
      piece = particle;
      j += particle.length;
    }
    if (piece) chunks.push(piece);
    if (particle && splitParticles && piece !== particle) {
      chunks.push(particle);
      j += particle.length;
    }
    i = j;
  }
  const merged = [];
  chunks.filter(Boolean).forEach((chunk) => {
    if (chunk === "たり" && merged.length) merged[merged.length - 1] += chunk;
    else merged.push(chunk);
  });
  return merged;
}

function mergeToFour(chunks) {
  const parts = chunks.slice();
  while (parts.length > 4) {
    let best = 0;
    let bestLen = Infinity;
    for (let i = 0; i < parts.length - 1; i++) {
      const len = parts[i].length + parts[i + 1].length;
      if (len < bestLen) {
        bestLen = len;
        best = i;
      }
    }
    parts.splice(best, 2, parts[best] + parts[best + 1]);
  }
  return parts.length === 4 ? parts : null;
}

function buildStarQuestions(pool, count) {
  const questions = [];
  shuffle(pool).forEach((item) => {
    if (questions.length >= count) return;
    let chunks = chunkSentence(item.ja, false);
    if (chunks.length < 4) chunks = chunkSentence(item.ja, true);
    if (chunks.length < 4) return;
    let prefix = "";
    let suffix = "";
    let blanks = chunks;
    if (chunks.length > 4) {
      prefix = chunks[0];
      suffix = chunks[chunks.length - 1];
      blanks = mergeToFour(chunks.slice(1, -1));
    } else {
      blanks = chunks;
    }
    if (!blanks) return;
    const starIndex = 2;
    const stem = [prefix, "＿＿", "＿＿", "★", "＿＿"].filter(Boolean).join("　") + (suffix ? "　" + suffix : "");
    const question = makeChoiceQuestion({
      section: "grammar",
      mondai: "star",
      mondaiTitle: "問題2　文の文法2（文の組み立て）",
      instruction: "つぎの ぶんの ★ に はいる ものは どれですか。１・２・３・４から いちばん いい ものを ひとつ えらんで ください。",
      prompt: stem,
      stem,
      star: true,
      correct: blanks[starIndex],
      distractors: blanks.filter((_, index) => index !== starIndex),
      reveal: item.ja + (item.kana ? "（" + item.kana + "）" : ""),
    });
    if (question) questions.push(question);
  });
  return questions;
}

function passageFrom(items, size) {
  return uniqueBy(items, (item) => item.ja).slice(0, size);
}

function buildTextGrammarQuestions(pool, count) {
  const sentences = passageFrom(shuffle(pool), 3);
  if (sentences.length < 2) return [];
  const passage = sentences.map((item) => item.ja).join("");
  const questions = [];
  sentences.forEach((item, index) => {
    if (questions.length >= count) return;
    const marker = findMarker(item.ja);
    if (!marker) return;
    const blanked = passage.replace(item.ja, item.ja.replace(marker, "（　）"));
    const question = makeChoiceQuestion({
      section: "grammar",
      mondai: "text-grammar",
      mondaiTitle: "問題3　文章の文法",
      instruction: "ぶんしょうを よんで、（　）に なにを いれますか。１・２・３・４から いちばん いい ものを ひとつ えらんで ください。",
      prompt: `（　）${index + 1}`,
      stem: item.ja.replace(marker, "（　）"),
      passage: blanked,
      passageId: "text-grammar",
      correct: marker,
      distractors: grammarDistractors(marker),
      reveal: item.ja,
    });
    if (question) questions.push(question);
  });
  return questions;
}

function buildReadingQuestions(grammarPool, fallback, count) {
  const sentences = passageFrom(shuffle(grammarPool), 3);
  if (sentences.length < 2) return [];
  const passage = sentences.map((item) => item.ja).join("");
  const extra = uniqueBy(fallback.concat(grammarPool), (item) => item.ja).filter((item) => !sentences.some((row) => row.ja === item.ja));
  const questions = [];
  shuffle(sentences).forEach((item) => {
    if (questions.length >= count) return;
    const correct = item.kana || item.ja;
    const distractors = pickDistractors(extra, item, 3, (row) => row.kana || row.ja).map((row) => row.kana || row.ja);
    const question = makeChoiceQuestion({
      section: "reading",
      mondai: "reading-short",
      mondaiTitle: "問題4　読解（短文）",
      instruction: "ぶんしょうを よんで、しつもんに こたえて ください。１・２・３・４から いちばん いい ものを ひとつ えらんで ください。",
      prompt: "ぶんしょうの ないようと あって いるものは どれですか。",
      passage,
      passageId: "reading-short",
      correct,
      distractors,
      reveal: item.ja,
    });
    if (question) questions.push(question);
  });
  return questions;
}

function buildInfoQuestion(vocabPool) {
  const nouns = uniqueBy(
    vocabPool.filter((item) => writingOf(item).length >= 2 && /名詞|Danh từ/.test(String(item.group || ""))),
    (item) => writingOf(item)
  );
  const items = (nouns.length >= 4 ? nouns : uniqueBy(vocabPool, (item) => writingOf(item))).slice(0, 4);
  if (items.length < 4) return [];
  const days = ["きんようび", "どようび", "にちようび", "げつようび"];
  const passage = "【おしらせ】\n" + items.map((item, index) => `・${writingOf(item)}：${days[index]}`).join("\n");
  const target = items[2];
  const question = makeChoiceQuestion({
    section: "reading",
    mondai: "info",
    mondaiTitle: "問題6　情報検索",
    instruction: "おしらせを みて、しつもんに こたえて ください。１・２・３・４から いちばん いい ものを ひとつ えらんで ください。",
    prompt: "にちようびに ある ものは どれですか。",
    passage,
    passageId: "info",
    correct: writingOf(target),
    distractors: items.filter((item) => item !== target).map((item) => writingOf(item)),
    reveal: `${days[2]}：${writingOf(target)}`,
  });
  return question ? [question] : [];
}

function sentenceChoices(pool, answerItem, fallback) {
  const source = pool.length >= 4 ? pool : fallback;
  return pickDistractors(source, answerItem, 3, (row) => row.ja).map((row) => row.ja);
}

function buildListenTaskQuestions(pool, fallback, count) {
  const questions = [];
  shuffle(pool).forEach((item) => {
    if (questions.length >= count) return;
    const question = makeChoiceQuestion({
      section: "listen",
      mondai: "listen-task",
      mondaiTitle: "問題1　課題理解",
      instruction: "しつもんを きいて、あとで はなしを きいて ください。１・２・３・４から いちばん いい ものを ひとつ えらんで ください。",
      prompt: "この ひとは このあと なにを しますか。",
      speak: "このあと なにを しますか。" + (item.kana || item.ja),
      hideStem: true,
      correct: item.ja,
      distractors: sentenceChoices(pool, item, fallback),
      reveal: item.ja,
    });
    if (question) questions.push(question);
  });
  return questions;
}

function buildListenPointQuestions(pool, fallback, count) {
  const questions = [];
  shuffle(pool).forEach((item) => {
    if (questions.length >= count) return;
    const question = makeChoiceQuestion({
      section: "listen",
      mondai: "listen-point",
      mondaiTitle: "問題2　ポイント理解",
      instruction: "しつもんを きいて、あとで はなしを きいて ください。１・２・３・４から いちばん いい ものを ひとつ えらんで ください。",
      prompt: "ただしい ものは どれですか。",
      speak: item.kana || speakOf(item) || item.ja,
      hideStem: true,
      correct: item.ja,
      distractors: sentenceChoices(pool, item, fallback),
      reveal: item.ja,
    });
    if (question) questions.push(question);
  });
  return questions;
}

function buildListenSpeechQuestions(count) {
  return shuffle(SPEECH_BANK).slice(0, count).map((row) => makeChoiceQuestion({
    section: "listen",
    mondai: "listen-speech",
    mondaiTitle: "問題3　発話表現",
    instruction: "ばめんを よんで、ただしい はつげんを えらんで ください。１・２・３・４から いちばん いい ものを ひとつ えらんで ください。",
    prompt: row.situation,
    speak: row.situation,
    correct: row.answer,
    distractors: row.wrong,
    reveal: row.answer,
  })).filter(Boolean);
}

function replyFor(sentence) {
  if (/ことがありますか/.test(sentence)) return { correct: "はい、あります。", wrong: ["いいえ、ちがいます。", "どういたしまして。", "おめでとうございます。"] };
  if (/ですか|ますか|か。$/.test(sentence)) return { correct: "はい、そうです。", wrong: ["どういたしまして。", "おめでとうございます。", "おやすみなさい。"] };
  return { correct: "はい、わかりました。", wrong: ["いただきます。", "はじめまして。", "さようなら。"] };
}

function buildListenReplyQuestions(pool, count) {
  const questions = [];
  const asks = shuffle(pool.filter((item) => /[？?]$|か。$|ますか|ですか|ない？|の？/.test(item.ja)));
  const fallbackAsks = [
    { ja: "お元気ですか。", kana: "おげんきですか。" },
    { ja: "これは何ですか。", kana: "これはなんですか。" },
    { ja: "明日、暇ですか。", kana: "あした、ひまですか。" },
  ];
  const source = asks.concat(fallbackAsks);
  source.forEach((item) => {
    if (questions.length >= count) return;
    const reply = /元気/.test(item.ja)
      ? { correct: "はい、元気です。", wrong: ["どういたしまして。", "おめでとうございます。", "おやすみなさい。"] }
      : /何ですか/.test(item.ja)
        ? { correct: "ほんです。", wrong: ["はい、そうです。", "どういたしまして。", "さようなら。"] }
        : replyFor(item.ja);
    const question = makeChoiceQuestion({
      section: "listen",
      mondai: "listen-reply",
      mondaiTitle: "問題4　即時応答",
      instruction: "みじかい はなしを きいて、へんじを えらんで ください。１・２・３・４から いちばん いい ものを ひとつ えらんで ください。",
      prompt: "ただしい へんじは どれですか。",
      speak: item.kana || item.ja,
      hideStem: true,
      correct: reply.correct,
      distractors: reply.wrong,
      reveal: `${item.ja} → ${reply.correct}`,
    });
    if (question) questions.push(question);
  });
  return questions;
}

function fillQuestions(current, extra) {
  return current.concat(extra.filter(Boolean));
}

function buildExam(lessonId) {
  const lesson = lessonId ? LESSONS.find((row) => row.id === lessonId) : null;
  const plan = lesson ? LESSON_PLAN : MOCK_PLAN;
  const vocab = lesson ? lessonVocab(lesson) : allVocab();
  const grammar = lesson ? lessonGrammar(lesson) : allGrammar();
  const vocabFallback = allVocab();
  const grammarFallback = allGrammar();
  let paraphrase = buildParaphraseQuestions(vocab, vocabFallback, plan.paraphrase);
  if (paraphrase.length < plan.paraphrase) {
    paraphrase = fillQuestions(paraphrase, buildContextQuestions(vocab, grammar, vocabFallback, plan.paraphrase - paraphrase.length).map((question) => ({
      ...question,
      mondai: "paraphrase",
      mondaiTitle: "問題4　言い換え類義",
    })));
  }
  const questions = [
    ...buildKanjiReadQuestions(vocab, vocabFallback, plan.kanjiRead),
    ...buildOrthographyQuestions(vocab, vocabFallback, plan.orthography),
    ...buildContextQuestions(vocab, grammar, vocabFallback, plan.context),
    ...paraphrase,
    ...buildGrammarFormQuestions(grammar, plan.grammarForm),
    ...buildStarQuestions(grammar, plan.star),
    ...buildTextGrammarQuestions(grammar, plan.textGrammar),
    ...buildReadingQuestions(grammar, grammarFallback, plan.reading),
    ...buildInfoQuestion(vocab).slice(0, plan.info),
    ...buildListenTaskQuestions(grammar, grammarFallback, plan.listenTask),
    ...buildListenPointQuestions(grammar, grammarFallback, plan.listenPoint),
    ...buildListenSpeechQuestions(plan.listenSpeech),
    ...buildListenReplyQuestions(grammar, plan.listenReply),
  ];
  return {
    lessonId: lessonId || null,
    title: lesson ? `Kiểm tra bài ${String(lesson.id).padStart(2, "0")}` : "Thi thử N5",
    subtitle: lesson
      ? `${lesson.title} · Đề theo dạng N5 để làm quen: chữ và từ vựng, ngữ pháp, đọc hiểu, nghe.`
      : "Đề rút gọn theo 3 phần của N5: chữ và từ vựng, ngữ pháp và đọc hiểu, nghe.",
    phase: "intro",
    index: 0,
    questions,
  };
}

function sectionLabel(section) {
  return {
    vocab: "文字・語彙",
    grammar: "文法",
    reading: "読解",
    listen: "聴解",
  }[section] || section;
}

function sectionCounts(questions) {
  const counts = { vocab: 0, grammar: 0, reading: 0, listen: 0 };
  questions.forEach((q) => {
    counts[q.section] += 1;
  });
  return counts;
}

function questionAnswered(question) {
  return Boolean(question && question.selected);
}

function gradeQuestion(question) {
  return question.selected === question.answer;
}

function startExam(lessonId) {
  state.view = "exam";
  state.lessonId = lessonId || null;
  state.exam = buildExam(lessonId || null);
  render();
}

function examInProgress() {
  return state.view === "exam" && state.exam && state.exam.phase === "quiz";
}

function renderExamIntro() {
  const exam = state.exam;
  const counts = sectionCounts(exam.questions);
  const last = lastExam(exam.lessonId);
  return `
    <section class="lesson-head">
      <p class="eyebrow">${exam.lessonId ? "Kiểm tra theo bài · dạng N5" : "Dạng đề N5"}</p>
      <h2>${escapeHtml(exam.title)}</h2>
      <p class="meta">${escapeHtml(exam.subtitle)}</p>
      ${last ? `<p class="meta">Lần trước: ${last.correct}/${last.total} · ${last.pct}%</p>` : ""}
      <div class="exam-parts exam-parts-3">
        <div><b>${counts.vocab}</b><span>文字・語彙</span></div>
        <div><b>${counts.grammar + counts.reading}</b><span>文法・読解</span></div>
        <div><b>${counts.listen}</b><span>聴解</span></div>
      </div>
      <p class="meta">Tất cả câu hiện thành danh sách theo từng 問題. Phần nghe bấm Nghe để phát. Nộp bài khi làm xong.</p>
      <div class="toolbar">
        <button type="button" class="primary" id="exam-start" ${exam.questions.length ? "" : "disabled"}>Bắt đầu làm bài</button>
        <button type="button" class="ghost" id="exam-back">Quay lại</button>
      </div>
    </section>`;
}

function renderChoice(question, index) {
  return `
    <div class="choice-list">
      ${question.choices.map((choice, choiceIndex) => `
        <button type="button" class="choice ${question.selected === choice.id ? "picked" : ""}" data-q="${index}" data-choice="${escapeAttr(choice.id)}">
          ${choiceIndex + 1}　${escapeHtml(choice.label)}
        </button>`).join("")}
    </div>`;
}

function renderExamItem(question, index, showPassage) {
  return `
    ${showPassage && question.passage ? `<div class="exam-passage">${escapeHtml(question.passage).replace(/\n/g, "<br>")}</div>` : ""}
    <div class="exam-item ${questionAnswered(question) ? "answered" : ""}" id="exam-q-${index}">
      <div class="exam-item-head">
        <span class="idx">${index + 1}</span>
        <p class="exam-prompt">${escapeHtml(question.prompt).replace(/\n/g, "<br>")}</p>
      </div>
      ${question.note ? `<p class="exam-note">${escapeHtml(question.note)}</p>` : ""}
      ${question.stem && question.stem !== question.prompt && !question.passage && !String(question.prompt).includes(question.stem) ? `<p class="exam-stem ${question.star ? "exam-star" : ""}">${escapeHtml(question.stem)}</p>` : ""}
      ${question.speak ? `<button type="button" class="${question.section === "listen" ? "primary" : "ghost"} listen-btn" data-speak="${escapeAttr(question.speak)}">${question.section === "listen" ? "Nghe" : "Nghe phát âm"}</button>` : ""}
      ${renderChoice(question, index)}
    </div>`;
}

function renderExamQuiz() {
  const exam = state.exam;
  const answered = exam.questions.filter(questionAnswered).length;
  const total = exam.questions.length;
  const pct = total ? Math.round((answered / total) * 100) : 0;
  const blocks = [
    { key: "vocab", title: "言語知識（文字・語彙）" },
    { key: "grammar", title: "言語知識（文法）" },
    { key: "reading", title: "読解" },
    { key: "listen", title: "聴解" },
  ];
  const sections = blocks.map((block) => {
    const items = exam.questions
      .map((question, index) => ({ question, index }))
      .filter((row) => row.question.section === block.key);
    if (!items.length) return "";
    let lastMondai = "";
    let lastPassage = "";
    const body = items.map((row) => {
      const mondaiHead = row.question.mondai !== lastMondai
        ? `<div class="exam-mondai"><b>${escapeHtml(row.question.mondaiTitle)}</b><p>${escapeHtml(row.question.instruction)}</p></div>`
        : "";
      lastMondai = row.question.mondai;
      const showPassage = Boolean(row.question.passageId && row.question.passageId !== lastPassage);
      if (row.question.passageId) lastPassage = row.question.passageId;
      return mondaiHead + renderExamItem(row.question, row.index, showPassage);
    }).join("");
    return `<section class="section"><h3>${block.title}</h3>${body}</section>`;
  }).join("");
  return `
    <section class="lesson-head">
      <p class="eyebrow">${escapeHtml(exam.title)}</p>
      <h2>問題一覧</h2>
      <p class="meta">Đã chọn ${answered}/${total}</p>
      <div class="bar"><span style="width:${pct}%"></span></div>
      <div class="toolbar">
        <button type="button" class="primary" id="exam-submit">Nộp bài</button>
      </div>
    </section>
    ${sections}
    <div class="toolbar exam-submit-bar">
      <button type="button" class="primary" id="exam-submit-bottom">Nộp bài</button>
    </div>`;
}

function gradeExam() {
  const exam = state.exam;
  const sections = {
    vocab: { correct: 0, total: 0 },
    grammar: { correct: 0, total: 0 },
    reading: { correct: 0, total: 0 },
    listen: { correct: 0, total: 0 },
  };
  let correct = 0;
  exam.questions.forEach((question) => {
    const ok = gradeQuestion(question);
    question.ok = ok;
    sections[question.section].total += 1;
    if (ok) {
      sections[question.section].correct += 1;
      correct += 1;
    }
  });
  const total = exam.questions.length;
  const pct = total ? Math.round((correct / total) * 100) : 0;
  const result = { correct, total, pct, at: Date.now(), sections };
  const store = loadExamStore();
  store[examKey(exam.lessonId)] = result;
  saveExamStore(store);
  exam.result = result;
  exam.phase = "result";
}

function renderExamResult() {
  const exam = state.exam;
  const result = exam.result;
  const rows = exam.questions.map((question, index) => `
    <div class="review-row ${question.ok ? "ok" : "bad"}">
      <b>Câu ${index + 1} · ${escapeHtml(question.mondaiTitle || sectionLabel(question.section))} · ${question.ok ? "Đúng" : "Sai"}</b>
      <p>${escapeHtml(question.prompt).replace(/\n/g, "<br>")}</p>
      <p>Đáp án: ${escapeHtml(question.reveal)}</p>
    </div>`).join("");
  return `
    <section class="lesson-head">
      <p class="eyebrow">${escapeHtml(exam.title)}</p>
      <h2>${result.correct}/${result.total} · ${result.pct}%</h2>
      <p class="meta">${result.pct >= 80 ? "Làm tốt. Có thể sang bài tiếp theo." : result.pct >= 60 ? "Đạt mức luyện. Nên xem lại các câu sai." : "Cần ôn lại bài này rồi làm lại."}</p>
      <div class="exam-parts">
        ${["vocab", "grammar", "reading", "listen"].map((section) => {
          const row = result.sections[section] || { correct: 0, total: 0 };
          return `<div><b>${row.correct}/${row.total}</b><span>${sectionLabel(section)}</span></div>`;
        }).join("")}
      </div>
      <div class="toolbar">
        <button type="button" class="primary" id="exam-retry">Làm lại đề mới</button>
        <button type="button" class="ghost" id="exam-back">Quay lại</button>
      </div>
    </section>
    <section class="section">${rows}</section>`;
}

function bindExam() {
  const exam = state.exam;
  const start = document.getElementById("exam-start");
  if (start) {
    start.addEventListener("click", () => {
      exam.phase = "quiz";
      exam.index = 0;
      render();
    });
  }
  const back = document.getElementById("exam-back");
  if (back) {
    back.addEventListener("click", () => leaveExam(false));
  }
  const retry = document.getElementById("exam-retry");
  if (retry) {
    retry.addEventListener("click", () => startExam(exam.lessonId));
  }
  document.querySelectorAll("[data-choice]").forEach((btn) => {
    btn.addEventListener("click", () => {
      exam.questions[Number(btn.dataset.q)].selected = btn.dataset.choice;
      render();
    });
  });
  document.querySelectorAll("[data-speak]").forEach((btn) => {
    btn.addEventListener("click", () => speakJapanese(btn.dataset.speak));
  });
  const submit = () => {
    const missing = exam.questions.findIndex((question) => !questionAnswered(question));
    if (missing >= 0) {
      const row = document.getElementById("exam-q-" + missing);
      if (row) row.scrollIntoView({ behavior: "smooth", block: "center" });
      alert("Còn câu chưa làm. Hãy chọn đáp án cho tất cả câu rồi nộp bài.");
      return;
    }
    gradeExam();
    render();
  };
  ["exam-submit", "exam-submit-bottom"].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener("click", submit);
  });
}

function leaveExam(toHome) {
  if (examInProgress() && !confirm("Bài đang làm dở. Thoát và bỏ các câu đã chọn?")) return;
  const lessonId = state.exam && state.exam.lessonId;
  state.exam = null;
  if (!toHome && lessonId) {
    state.view = "lesson";
    state.lessonId = lessonId;
  } else {
    state.view = "home";
    state.lessonId = null;
  }
  render();
}

function renderExam() {
  const app = document.getElementById("app");
  if (!state.exam) {
    state.view = "home";
    renderHome();
    return;
  }
  if (state.exam.phase === "intro") app.innerHTML = renderExamIntro();
  else if (state.exam.phase === "result") app.innerHTML = renderExamResult();
  else app.innerHTML = renderExamQuiz();
  bindExam();
}

function examBadge(lessonId) {
  const last = lastExam(lessonId);
  if (!last) return `<span class="exam-score">Chưa kiểm tra</span>`;
  return `<span class="exam-score">Kiểm tra: ${last.correct}/${last.total} · ${last.pct}%</span>`;
}

window.N5Exam = {
  start: startExam,
  render: renderExam,
  inProgress: examInProgress,
  leave: leaveExam,
  badge: examBadge,
  last: lastExam,
  clearAll() {
    localStorage.removeItem(EXAM_STORE);
  },
};
