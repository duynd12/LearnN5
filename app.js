const STORE_KEY = "n5-riki-checklist-v2";
const LESSON16_GRAMMAR_RESET = "n5-lesson16-grammar-dialogue";

const state = {
  view: "home",
  lessonId: null,
  filter: "all",
};

function loadStore() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveStore(store) {
  localStorage.setItem(STORE_KEY, JSON.stringify(store));
}

function itemKey(lessonId, kind, groupIndex, itemIndex) {
  return `${lessonId}:${kind}:${groupIndex}:${itemIndex}`;
}

const CHOON = {
  あ: "あ", か: "あ", さ: "あ", た: "あ", な: "あ", は: "あ", ま: "あ", や: "あ", ら: "あ", わ: "あ", が: "あ", ざ: "あ", だ: "あ", ば: "あ", ぱ: "あ",
  い: "い", き: "い", し: "い", ち: "い", に: "い", ひ: "い", み: "い", り: "い", ぎ: "い", じ: "い", ぢ: "い", び: "い", ぴ: "い",
  う: "う", く: "う", す: "う", つ: "う", ぬ: "う", ふ: "う", む: "う", ゆ: "う", る: "う", ぐ: "う", ず: "う", づ: "う", ぶ: "う", ぷ: "う",
  え: "え", け: "え", せ: "え", て: "え", ね: "え", へ: "え", め: "え", れ: "え", げ: "え", ぜ: "え", で: "え", べ: "え", ぺ: "え",
  お: "う", こ: "う", そ: "う", と: "う", の: "う", ほ: "う", も: "う", よ: "う", ろ: "う", ご: "う", ぞ: "う", ど: "う", ぼ: "う", ぽ: "う",
};

function expandChoon(text) {
  let out = "";
  for (const ch of text) {
    if ((ch === "ー" || ch === "ｰ") && out) out += CHOON[out[out.length - 1]] || "";
    else out += ch;
  }
  return out;
}

function normalize(text) {
  const hira = String(text || "")
    .normalize("NFKC")
    .replace(/[\u30a1-\u30f6]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
  return expandChoon(hira)
    .replace(/[〜～~]/g, "")
    .replace(/[‐‑‒–—―－-]/g, "")
    .replace(/[。．.、，,？?！!・]/g, "")
    .replace(/[「」『』【】\[\]（）()]/g, "")
    .replace(/\s+/g, "")
    .toLowerCase();
}

function kataToHira(text) {
  return String(text || "").replace(/[\u30a1-\u30f6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

function acceptedAnswers(item) {
  const raw = [item.ja, item.kana, ...(item.ok || [])].filter(Boolean);
  const set = new Set();
  for (const ans of raw) {
    const parts = String(ans)
      .split(/[／\/]/)
      .map((p) => p.trim())
      .filter(Boolean);
    for (const part of parts.length ? parts : [ans]) {
      set.add(normalize(part));
      set.add(normalize(kataToHira(part)));
      const shortWord = part.length <= 16 && !/[。．.？?]/.test(part);
      if (shortWord) {
        const noNa = part.replace(/\[な\]/g, "").replace(/な$/g, "");
        if (part.includes("[な]") || /な$/.test(part)) {
          set.add(normalize(noNa));
          set.add(normalize(noNa + "な"));
        }
        const noO = part.replace(/^\[お\]/, "").replace(/^お/, "");
        if (part.startsWith("[お]") || part.startsWith("お")) {
          set.add(normalize(noO));
          set.add(normalize("お" + noO.replace(/^お/, "")));
        }
      }
    }
  }
  set.delete("");
  return set;
}

function checkAnswer(item, value) {
  const typed = normalize(value);
  if (!typed) return null;
  const answers = acceptedAnswers(item);
  if (answers.has(typed)) return true;
  // allow optional leading ～／~
  const stripped = typed.replace(/^[~〜～]+/, "");
  if (answers.has(stripped)) return true;
  for (const ans of answers) {
    if (ans.replace(/^[~〜～]+/, "") === stripped) return true;
  }
  return false;
}

function lessonStats(lesson, store) {
  let total = 0;
  let done = 0;
  let wrong = 0;
  const walk = (kind, groups) => {
    groups.forEach((g, gi) => {
      g.items.forEach((_, ii) => {
        total += 1;
        const rec = store[itemKey(lesson.id, kind, gi, ii)];
        if (rec && rec.status === "ok") done += 1;
        if (rec && rec.status === "bad") wrong += 1;
      });
    });
  };
  walk("v", lesson.vocab);
  walk("g", lesson.grammar);
  return { total, done, wrong };
}

function renderHome() {
  const store = loadStore();
  const app = document.getElementById("app");
  const mock = window.N5Exam ? window.N5Exam.last(null) : null;
  const cards = LESSONS.map((lesson) => {
    const s = lessonStats(lesson, store);
    const pct = s.total ? Math.round((s.done / s.total) * 100) : 0;
    const badge = window.N5Exam ? window.N5Exam.badge(lesson.id) : "";
    return `
      <article class="card">
        <button class="card-main" data-lesson="${lesson.id}">
          <span class="num">${String(lesson.id).padStart(2, "0")}</span>
          <h2>${lesson.title}</h2>
          <p>${s.done}/${s.total} mục đúng · ${s.wrong} sai</p>
          <div class="bar"><span style="width:${pct}%"></span></div>
        </button>
        <div class="card-foot">
          ${badge}
          <button type="button" class="ghost exam-btn" data-exam="${lesson.id}">Kiểm tra</button>
        </div>
      </article>`;
  }).join("");
  app.innerHTML = `
    <section class="exam-banner">
      <div>
        <p class="eyebrow">Dạng đề N5</p>
        <h2>Thi thử N5</h2>
        <p>Đề rút gọn theo 3 phần của N5: chữ và từ vựng, ngữ pháp và đọc hiểu, nghe. Lấy từ cả 25 bài.</p>
        ${mock ? `<p class="meta">Lần trước: ${mock.correct}/${mock.total} · ${mock.pct}%</p>` : ""}
      </div>
      <button type="button" class="primary" id="btn-mock">Bắt đầu thi thử</button>
    </section>
    <div class="grid">${cards}</div>`;
  app.querySelectorAll("[data-lesson]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.view = "lesson";
      state.lessonId = Number(btn.dataset.lesson);
      state.filter = "all";
      render();
    });
  });
  app.querySelectorAll("[data-exam]").forEach((btn) => {
    btn.addEventListener("click", () => window.N5Exam.start(Number(btn.dataset.exam)));
  });
  const mockBtn = document.getElementById("btn-mock");
  if (mockBtn) mockBtn.addEventListener("click", () => window.N5Exam.start(null));
}

function shouldShow(rec) {
  if (state.filter === "todo") return !rec || rec.status !== "ok";
  if (state.filter === "wrong") return rec && rec.status === "bad";
  return true;
}

function pronunciationText(item) {
  const source = item.kana || item.ja || "";
  return String(source)
    .replace(/\[な\]/g, "")
    .replace(/\[お\]/g, "お")
    .replace(/[〜～~]/g, "")
    .replace(/[（(][^）)]*[）)]/g, "")
    .replace(/[／\/].*$/g, "")
    .replace(/\s+/g, "")
    .trim();
}

function hasJapanese(text) {
  return /[\u3040-\u30ff\u3400-\u9fff]/.test(text);
}

function japaneseVoice() {
  const voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
  return voices.find((v) => v.lang === "ja-JP") || voices.find((v) => v.lang && v.lang.startsWith("ja")) || null;
}

function speakJapanese(text) {
  if (!text || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.9;
  const voice = japaneseVoice();
  if (voice) utter.voice = voice;
  window.speechSynthesis.speak(utter);
}

function renderItem(lesson, kind, groupIndex, itemIndex, item, store) {
  const key = itemKey(lesson.id, kind, groupIndex, itemIndex);
  const rec = store[key] || {};
  if (!shouldShow(rec)) return "";
  const status = rec.status || "";
  const answer = item.kana && item.kana !== item.ja ? `${item.ja}（${item.kana}）` : item.ja;
  const speak = pronunciationText(item);
  const canSpeak = hasJapanese(speak);
  return `
    <div class="item ${status}" data-key="${key}">
      <div class="idx">${item.n || itemIndex + 1}</div>
      <div class="vi">${escapeHtml(item.vi)}${item.hint ? `<span class="hint">${escapeHtml(item.hint)}</span>` : ""}</div>
      <div class="answer-row">
        <input class="jp" lang="ja" autocomplete="off" spellcheck="false"
          value="${escapeAttr(rec.value || "")}" />
        <button type="button" class="speak" data-speak="${escapeAttr(speak)}" ${canSpeak ? "" : "disabled"} title="Nghe phát âm" aria-label="Nghe phát âm">♪</button>
        <button type="button" class="mic" data-speak="${escapeAttr(speak)}" ${canSpeak ? "" : "disabled"} title="Kiểm tra phát âm" aria-label="Kiểm tra phát âm">Đọc</button>
      </div>
      <div class="status ${status}">${status === "ok" ? "Đúng" : status === "bad" ? "Sai" : ""}</div>
      ${status === "bad" ? `<div class="answer">Đáp án: ${escapeHtml(answer)}</div>` : ""}
    </div>`;
}

function renderLesson() {
  const lesson = LESSONS.find((l) => l.id === state.lessonId);
  const store = loadStore();
  const stats = lessonStats(lesson, store);
  const app = document.getElementById("app");

  const vocabHtml = lesson.vocab
    .map((group, gi) => {
      const items = group.items
        .map((item, ii) => renderItem(lesson, "v", gi, ii, item, store))
        .join("");
      if (!items) return "";
      return `<section class="section"><h3>Từ vựng · ${escapeHtml(group.group)}</h3>${group.note ? `<p class="cluster-note">${escapeHtml(group.note)}</p>` : ""}${items}</section>`;
    })
    .join("");

  const grammarHtml = lesson.grammar
    .map((group, gi) => {
      const items = group.items
        .map((item, ii) => renderItem(lesson, "g", gi, ii, item, store))
        .join("");
      if (!items) return "";
      const note = [
        group.syntax ? `<p><b>Cú pháp:</b> ${escapeHtml(group.syntax)}</p>` : "",
        group.purpose ? `<p><b>Mục đích:</b> ${escapeHtml(group.purpose)}</p>` : "",
        group.note ? `<p>${escapeHtml(group.note)}</p>` : "",
      ].join("");
      return `<section class="section"><h3>Ngữ pháp · ${escapeHtml(group.group)}</h3>${note ? `<div class="cluster-note">${note}</div>` : ""}${items}</section>`;
    })
    .join("");

  app.innerHTML = `
    <section class="lesson-head">
      <h2>Bài ${String(lesson.id).padStart(2, "0")} · ${escapeHtml(lesson.title)}</h2>
      <p class="meta">${escapeHtml(lesson.cando || "")}</p>
      <div class="summary">
        <span>Đúng: <b>${stats.done}</b>/${stats.total}</span>
        <span>Sai: <b>${stats.wrong}</b></span>
      </div>
      <div class="toolbar">
        <label><input type="radio" name="filter" value="all" ${state.filter === "all" ? "checked" : ""}/> Tất cả</label>
        <label><input type="radio" name="filter" value="todo" ${state.filter === "todo" ? "checked" : ""}/> Chưa đúng</label>
        <label><input type="radio" name="filter" value="wrong" ${state.filter === "wrong" ? "checked" : ""}/> Đang sai</label>
        <button type="button" class="ghost" id="reset-lesson">Làm lại bài này</button>
        <button type="button" class="primary" id="start-exam">Kiểm tra bài này</button>
      </div>
    </section>
    ${vocabHtml}
    ${grammarHtml}
  `;

  app.querySelectorAll('input[name="filter"]').forEach((el) => {
    el.addEventListener("change", () => {
      state.filter = el.value;
      render();
    });
  });
  app.querySelector("#reset-lesson").addEventListener("click", () => {
    clearLessonProgress(lesson.id);
    render();
  });
  app.querySelector("#start-exam").addEventListener("click", () => window.N5Exam.start(lesson.id));

  bindInputs(lesson);
  app.querySelectorAll(".speak").forEach((btn) => {
    btn.addEventListener("click", () => speakJapanese(btn.dataset.speak));
  });
  app.querySelectorAll(".mic").forEach((btn) => {
    btn.addEventListener("click", () => startPronunciationCheck(lesson, btn));
  });
}

let activeRecognition = null;

function readingKey(text) {
  return normalize(text).replace(/を/g, "お");
}

function splitMora(text) {
  const small = "ぁぃぅぇぉゃゅょゎ";
  const morae = [];
  for (const ch of readingKey(text)) {
    if (small.includes(ch) && morae.length) morae[morae.length - 1] += ch;
    else morae.push(ch);
  }
  return morae;
}

function moraNotes(expected, heard) {
  const a = splitMora(expected);
  const b = splitMora(heard);
  const n = a.length;
  const m = b.length;
  const dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  for (let i = 0; i <= n; i++) dp[i][0] = i;
  for (let j = 0; j <= m; j++) dp[0][j] = j;
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  const ops = [];
  let i = n;
  let j = m;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && a[i - 1] === b[j - 1] && dp[i][j] === dp[i - 1][j - 1]) {
      i--;
      j--;
    } else if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + 1) {
      ops.push(`Bạn đọc 「${b[j - 1]}」, cần đọc 「${a[i - 1]}」.`);
      i--;
      j--;
    } else if (j > 0 && (i === 0 || dp[i][j] === dp[i][j - 1] + 1)) {
      ops.push(`Thừa 「${b[j - 1]}」. Bỏ âm này.`);
      j--;
    } else {
      ops.push(`Thiếu 「${a[i - 1]}」. Thêm 「${a[i - 1]}」.`);
      i--;
    }
  }
  ops.reverse();
  if (ops.length > 6) return ops.slice(0, 6).concat(`Còn ${ops.length - 6} chỗ cần sửa.`);
  return ops;
}

function heardIsKana(text) {
  const key = readingKey(text);
  return Boolean(key) && [...key].every((ch) => /[\u3040-\u309f]/.test(ch));
}

function pronunciationMatches(item, heard) {
  if (checkAnswer(item, heard) === true) return true;
  const heardKey = readingKey(heard);
  if (!heardKey) return false;
  const targets = [pronunciationText(item), item.kana, item.ja, ...(item.ok || [])].filter(Boolean);
  return targets.some((target) =>
    String(target)
      .split(/[／\/]/)
      .some((part) => readingKey(part) === heardKey)
  );
}

function judgePronunciation(item, heard) {
  const expected = pronunciationText(item);
  if (pronunciationMatches(item, heard)) {
    return { ok: true, heard, expected, notes: [] };
  }
  const notes = heardIsKana(heard)
    ? moraNotes(expected, heard)
    : [`Máy nghe thành 「${heard}」. Đọc lại theo 「${expected}」.`];
  return { ok: false, heard, expected, notes };
}

function showPronunciation(row, result) {
  let box = row.querySelector(".pronounce");
  if (!box) {
    box = document.createElement("div");
    box.className = "pronounce";
    row.appendChild(box);
  }
  if (result.pending) {
    box.className = "pronounce";
    box.innerHTML = `<p>${escapeHtml(result.message)}</p>`;
    return;
  }
  if (result.ok) {
    box.className = "pronounce ok";
    box.innerHTML = `<p>Phát âm đúng. Máy nghe thành 「${escapeHtml(result.heard)}」.</p>`;
    return;
  }
  const notes = result.notes.map((note) => `<p class="fix">${escapeHtml(note)}</p>`).join("");
  box.className = "pronounce bad";
  box.innerHTML = `
    <p>Phát âm chưa chuẩn. Máy nghe thành 「${escapeHtml(result.heard)}」.</p>
    <p>Cách đọc chuẩn: 「${escapeHtml(result.expected)}」.</p>
    ${notes}
    <button type="button" class="ghost" data-replay="${escapeAttr(result.expected)}">Nghe cách đọc chuẩn</button>
  `;
  box.querySelector("[data-replay]").addEventListener("click", () => speakJapanese(result.expected));
}

function stopRecognition() {
  if (!activeRecognition) return;
  try {
    activeRecognition.abort();
  } catch {
    /* already stopped */
  }
  activeRecognition = null;
}

function startPronunciationCheck(lesson, btn) {
  const row = btn.closest(".item");
  const item = findItem(lesson, row.dataset.key);
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (location.protocol === "file:") {
    showPronunciation(row, { pending: true, message: "Hãy mở trang bằng http://127.0.0.1:8765/ để trình duyệt cho phép dùng micro." });
    return;
  }
  if (!SpeechRecognition) {
    showPronunciation(row, { pending: true, message: "Trình duyệt này chưa nhận giọng nói. Hãy dùng Chrome hoặc Edge." });
    return;
  }
  if (btn.classList.contains("listening")) {
    stopRecognition();
    btn.classList.remove("listening");
    showPronunciation(row, { pending: true, message: "Đã dừng nghe." });
    return;
  }
  stopRecognition();
  document.querySelectorAll(".mic.listening").forEach((el) => el.classList.remove("listening"));
  const recognition = new SpeechRecognition();
  recognition.lang = "ja-JP";
  recognition.interimResults = false;
  recognition.maxAlternatives = 3;
  activeRecognition = recognition;
  btn.classList.add("listening");
  showPronunciation(row, { pending: true, message: "Đang nghe. Hãy đọc mục này bằng tiếng Nhật." });
  recognition.onresult = (event) => {
    const alts = [...event.results[0]].map((alt) => alt.transcript.trim()).filter(Boolean);
    const heard = alts.find((text) => pronunciationMatches(item, text)) || alts[0] || "";
    btn.classList.remove("listening");
    activeRecognition = null;
    if (!heard) {
      showPronunciation(row, { pending: true, message: "Không nghe rõ. Bấm Đọc rồi nói lại." });
      return;
    }
    showPronunciation(row, judgePronunciation(item, heard));
  };
  recognition.onerror = (event) => {
    btn.classList.remove("listening");
    activeRecognition = null;
    const messages = {
      "not-allowed": "Trình duyệt chưa được phép dùng micro. Hãy cho phép micro rồi thử lại.",
      "no-speech": "Không nghe thấy tiếng. Bấm Đọc rồi đọc to hơn.",
      network: "Nhận giọng nói cần mạng. Hãy kiểm tra kết nối rồi thử lại.",
      aborted: "Đã dừng nghe.",
    };
    showPronunciation(row, { pending: true, message: messages[event.error] || "Chưa kiểm tra được phát âm. Hãy thử lại." });
  };
  recognition.onend = () => {
    btn.classList.remove("listening");
    if (activeRecognition === recognition) activeRecognition = null;
  };
  try {
    recognition.start();
  } catch {
    btn.classList.remove("listening");
    activeRecognition = null;
    showPronunciation(row, { pending: true, message: "Không bật được micro. Hãy thử lại." });
  }
}

function findItem(lesson, key) {
  const [, kind, gi, ii] = key.split(":");
  const groups = kind === "v" ? lesson.vocab : lesson.grammar;
  return groups[Number(gi)].items[Number(ii)];
}

function gradeInput(lesson, input) {
  const row = input.closest(".item");
  const key = row.dataset.key;
  const item = findItem(lesson, key);
  const value = input.value;
  const result = checkAnswer(item, value);
  const store = loadStore();
  if (result === null) {
    delete store[key];
  } else {
    store[key] = { value, status: result ? "ok" : "bad" };
  }
  saveStore(store);

  row.classList.toggle("ok", result === true);
  row.classList.toggle("bad", result === false);
  const status = row.querySelector(".status");
  status.className = "status " + (result === true ? "ok" : result === false ? "bad" : "");
  status.textContent = result === true ? "Đúng" : result === false ? "Sai" : "";

  let answerEl = row.querySelector(".answer");
  if (result === false) {
    const answer = item.kana && item.kana !== item.ja ? `${item.ja}（${item.kana}）` : item.ja;
    if (!answerEl) {
      answerEl = document.createElement("div");
      answerEl.className = "answer";
      row.appendChild(answerEl);
    }
    answerEl.textContent = "Đáp án: " + answer;
  } else if (answerEl) {
    answerEl.remove();
  }

  const stats = lessonStats(lesson, store);
  const summary = document.querySelector(".summary");
  if (summary) {
    summary.innerHTML = `<span>Đúng: <b>${stats.done}</b>/${stats.total}</span><span>Sai: <b>${stats.wrong}</b></span>`;
  }
}

function bindInputs(lesson) {
  const inputs = [...document.querySelectorAll("input.jp")];
  inputs.forEach((input, index) => {
    let composing = false;
    input.addEventListener("compositionstart", () => {
      composing = true;
    });
    input.addEventListener("compositionend", () => {
      composing = false;
      const item = findItem(lesson, input.closest(".item").dataset.key);
      if (checkAnswer(item, input.value) === true) gradeInput(lesson, input);
    });
    input.addEventListener("input", () => {
      if (composing) return;
      const item = findItem(lesson, input.closest(".item").dataset.key);
      if (checkAnswer(item, input.value) === true) gradeInput(lesson, input);
    });
    input.addEventListener("blur", () => {
      if (!composing) gradeInput(lesson, input);
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        gradeInput(lesson, input);
        const next = inputs[index + 1];
        if (next) next.focus();
      }
    });
  });
}

function clearLessonProgress(lessonId) {
  const next = loadStore();
  Object.keys(next).forEach((k) => {
    if (k.startsWith(lessonId + ":")) delete next[k];
  });
  saveStore(next);
}

function syncResetButton() {
  const btn = document.getElementById("btn-reset-all");
  const onLesson = state.view === "lesson" && state.lessonId;
  btn.textContent = onLesson ? "Xóa tiến độ" : "Xóa toàn bộ";
  btn.hidden = state.view === "exam";
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
function escapeAttr(text) {
  return escapeHtml(text).replace(/"/g, "&quot;");
}

function render() {
  const y = window.scrollY;
  stopRecognition();
  if (state.view === "exam" && window.N5Exam) window.N5Exam.render();
  else if (state.view === "lesson" && state.lessonId) renderLesson();
  else renderHome();
  syncResetButton();
  if (state.view === "exam") window.scrollTo(0, y);
}

document.getElementById("btn-home").addEventListener("click", () => {
  if (state.view === "exam" && window.N5Exam) {
    window.N5Exam.leave(true);
    return;
  }
  state.view = "home";
  state.lessonId = null;
  state.exam = null;
  render();
});
document.getElementById("btn-reset-all").addEventListener("click", () => {
  if (state.view === "exam") return;
  if (state.view === "lesson" && state.lessonId) {
    const lesson = LESSONS.find((l) => l.id === state.lessonId);
    const label = String(lesson.id).padStart(2, "0");
    if (!confirm(`Xóa tiến độ bài ${label}?`)) return;
    clearLessonProgress(lesson.id);
    render();
    return;
  }
  if (confirm("Xóa toàn bộ tiến độ đã lưu?")) {
    localStorage.removeItem(STORE_KEY);
    if (window.N5Exam) window.N5Exam.clearAll();
    render();
  }
});

if (window.speechSynthesis) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.addEventListener("voiceschanged", () => {
    window.speechSynthesis.getVoices();
  });
}

if (!localStorage.getItem(LESSON16_GRAMMAR_RESET)) {
  const store = loadStore();
  Object.keys(store).forEach((key) => {
    if (key.startsWith("16:g:")) delete store[key];
  });
  saveStore(store);
  localStorage.setItem(LESSON16_GRAMMAR_RESET, "1");
}

render();
