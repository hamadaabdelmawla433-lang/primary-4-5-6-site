/* ===== النماذج الاسترشادية — إنجليزي تالتة إعدادي ===== */
(function () {
  'use strict';

  /* ---------------- إعدادات ---------------- */
  /* ---------------- إعدادات الموقع (بتتولّد من build.py) ---------------- */
  var CFG = window.BOOK || {};
  var CHANNEL_URL = CFG.channel || '';
  var SECTION_VIDEOS = CFG.videos || {};
  var SECTION_AR = {};
  var SECTION_ICONS = {};
  var MASCOT = '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="62" r="50" fill="#fff"/><circle cx="60" cy="62" r="50" fill="none" stroke="#ffd166" stroke-width="6"/><circle cx="45" cy="55" r="7.5" fill="#22355c"/><circle cx="75" cy="55" r="7.5" fill="#22355c"/><circle cx="47.5" cy="52.5" r="2.5" fill="#fff"/><circle cx="77.5" cy="52.5" r="2.5" fill="#fff"/><path d="M42 76q18 16 36 0" stroke="#22355c" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="30" cy="70" r="9" fill="#ffb3c1" opacity=".75"/><circle cx="90" cy="70" r="9" fill="#ffb3c1" opacity=".75"/></svg>';
  var LS_KEY = 'primary-' + (CFG.grade || 'x') + '-v1';

  /* أيقونات الأقسام — رسم بسيط للولاد */
  var ICONS = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l2 2 4-4"/><rect x="3" y="4" width="18" height="16" rx="4"/></svg>',
    pencil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h4L20 8l-4-4L4 16v4z"/><path d="M14 6l4 4"/></svg>',
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 016.5 3H20v15H6.5A2.5 2.5 0 004 20.5z"/><path d="M4 5.5v15"/><path d="M8 7h8M8 11h6"/></svg>',
    arrows: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 01-8 8H8l-4 3v-5.5A8 8 0 0113 4a8 8 0 018 8z"/></svg>',
    write: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h10M4 18h7"/></svg>',
    ear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9a6 6 0 1112 0c0 3-2 4-3.5 5.5S13 18 13 20"/><path d="M9 9a3 3 0 116 0"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3.1-5.8 3.1 1.1-6.5L2.6 9.8l6.5-.9z"/></svg>'
  };
  (function () {
    var secs = CFG.sections || {};
    Object.keys(secs).forEach(function (k) {
      SECTION_AR[k] = secs[k].ar || '';
      SECTION_ICONS[k] = ICONS[secs[k].icon] || ICONS.star;
    });
  })();

  /* ---------------- أدوات ---------------- */
  var app = document.getElementById('app');
  var topbar = document.getElementById('topbar');
  var topbarTitle = document.getElementById('topbarTitle');
  var backBtn = document.getElementById('backBtn');
  var ytBtn = document.getElementById('ytBtn');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pl(n) { return (n >= 3 && n <= 10) ? ' أسئلة' : ' سؤال'; }
  function pagesLabel(p) { return p[0] === p[1] ? ('صفحة ' + p[0]) : ('صفحات ' + p[0] + ' إلى ' + p[1]); }
  function blanks(html) {
    return html.replace(/_{3,}/g, '<span class="blank"></span>').replace(/\.{4,}/g, '<span class="blank"></span>');
  }
  function en(html) {
    return '<span class="en" dir="ltr">' + html + '</span>';
  }
  function qs(sel, root) { return (root || document).querySelector(sel); }

  /* ---------------- تعليمات وكلمة مطلوبة ---------------- */
  var INSTR_ANY = /\b(rewrite|correct|punctuate|complete|choose|write|put|change|use|answer|read|match|copy|listen|give|mention|find|describe|name|summari[sz]e|rephrase|reorder|arrange|fill|select|circle|tick|report|express|state|explain|suggest|tell|order)\b/i;
  var OPEN_TYPES = { paragraph: 1, writing: 1, open: 1, 'reading-open': 1, reading_open: 1, reading_question: 1, reading: 1, short_answer: 1, dialogue: 1 };
  var TRANSFORM = { punctuate: 1, punctuation: 1, rewrite: 1, rephrase: 1, reorder: 1, correction: 1, correct: 1, error_correction: 1 };
  var DIR_START = /^\s*(put|rewrite|re-?write|reorder|re-order|arrange|punctuate|correct|complete|choose|write|use|change|order|make|form|build|join|combine|fill|select|match|give|answer|read|listen|copy|describe|mention|find|explain|report)\b/i;
  function qtype(it) { return String(it.questionType || '').toLowerCase().replace(/\s+/g, '_'); }
  function wordParts(it) {
    var q = String(it.question || '').trim();
    var t = qtype(it);
    if (OPEN_TYPES[t]) return null;
    if (/_{2,}/.test(q) || q.indexOf('……') !== -1 || q.indexOf('...') !== -1) return null;
    if (/[\[\]]/.test(q) || /\([^)]{1,40}\)/.test(q)) return null;
    if (DIR_START.test(q)) return null;
    var parts = null;
    var d = q.split(/\s+[-\u2013\u2014]\s+/);
    if (d.length >= 3) parts = d;
    if (!parts) { var sl = q.split(/\s*\/\s*/); if (sl.length >= 3) parts = sl; }
    if (!parts && (t === 'reorder' || t === 'arrange')) {
      var d2 = q.split(/\s*[-\u2013\u2014\/]\s*/).filter(Boolean);
      if (d2.length >= 2) parts = d2;
    }
    if (!parts) return null;
    parts = parts.map(function (x) { return x.trim(); }).filter(Boolean);
    return parts.length >= 2 ? parts : null;
  }
  function cueOf(it) {
    if (it.cue) return '';
    var m = /الكلمة المطلوبة\s*:\s*\(?([^)）]+)\)?/.exec(String(it.translation || ''));
    return m ? m[1].trim() : '';
  }
  function instructionLine(it) {
    var q = String(it.question || '').trim();
    var t = qtype(it);
    if (!q) return '';
    if (it.options && it.options.length) return '';
    if (OPEN_TYPES[t]) return '';
    if (/_{2,}/.test(q) || q.indexOf('……') !== -1 || q.indexOf('...') !== -1) return '';
    if (/[\[\]]/.test(q) || /\([^)]{1,40}\)/.test(q)) return '';
    if (wordParts(it)) return 'رتّب الكلمات وكوّن جملة صحيحة.';
    if (INSTR_ANY.test(q)) return '';
    if (it.blockTitle || it.topic) return '';
    if (!TRANSFORM[t]) return '';
    if (t === 'punctuate' || t === 'punctuation') return 'اضبط الحروف الكبيرة وعلامات الترقيم، واكتب الجملة كاملة.';
    if (t === 'correction' || t === 'correct' || t === 'error_correction') return 'صحّح الكلمة الغلط في الجملة.';
    if (/^[a-z]/.test(q) || !/[.!?]\s*$/.test(q)) return 'اضبط الحروف الكبيرة وعلامات الترقيم، واكتب الجملة كاملة.';
    return 'أعد كتابة الجملة بالشكل المطلوب' + ((it.cue || cueOf(it)) ? ' باستخدام الكلمة المطلوبة' : '') + '.';
  }
  function instructionHTML(it, type) {
    if (type !== 'text') return '';
    var line = instructionLine(it);
    if (!line) return '';
    var h = '<div class="qinstr">' + esc(line) + '</div>';
    var cue = cueOf(it);
    if (cue) h += '<div class="cue">المطلوب: <b class="en" dir="ltr">' + esc(cue) + '</b></div>';
    return h;
  }

  var UND_STOP = /^(means|mean|is|are|was|were|refers?|refer|can|could|has|have|had|in|from|here|there|the|a|an|opposite|same|as|to|of|for|and|or|most|likely|probably|replace|replaced|by|word|phrase|pronoun|expression|verb|noun|adjective|best|describe|describes)$/i;
  function cleanTgt(w) {
    return String(w || '').replace(/^[\s'"\u2018\u2019\u201c\u201d]+|[\s'"\u2018\u2019\u201c\u201d]+$/g, '').trim();
  }
  function underTarget(it) {
    var q = String(it.question || '');
    if (!/underlin|italic|تحتها خط|المسطر|مظلل|مائل/i.test(q)) return '';
    var m = /["\u201c\u2018']([A-Za-z][A-Za-z'\- ]{0,20})["\u201d\u2019']/.exec(q);
    if (m) return cleanTgt(m[1]);
    m = /underlined\s+(?:word|phrase|pronoun|expression|verb|noun|adjective)?\s*["'\u2018\u201c]?\s*([A-Za-z][A-Za-z'\- ]{0,30})/i.exec(q);
    if (!m) return '';
    var words = m[1].trim().split(/\s+/), out = [];
    for (var i = 0; i < words.length && i < 3; i++) {
      if (UND_STOP.test(words[i])) break;
      out.push(words[i]);
    }
    return cleanTgt(out.join(' '));
  }
  function markUnder(html, target, firstOnly) {
    if (!target) return html;
    var t = esc(target).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    var re = new RegExp('(^|[^A-Za-z])(' + t + ')(?![A-Za-z])', 'gi');
    var done = false;
    return html.replace(re, function (all, pre, word) {
      if (firstOnly && done) return all;
      done = true;
      return pre + '<u class="und">' + word + '</u>';
    });
  }

  function ctxMissing(it) {
    var t = qtype(it), q = String(it.question || '');
    if (it.passageText) return '';
    if (t === 'dialogue') {
      var seen = {}, n = 0, re = /(?:^|[.!?\u2014\n]\s*)([A-Z][A-Za-z.'\u2019]*(?:\s+[A-Za-z.'\u2019]+){0,2})\s*:/g, m;
      while ((m = re.exec(q))) { var k = m[1]; if (!seen[k]) { seen[k] = 1; n++; } }
      return n < 2 ? 'dialogue' : '';
    }
    if (t === 'reading_question' || t === 'reading-open' || t === 'reading_open' || t === 'open') {
      var r = String(it.reason || '');
      var lab = String(it.questionLabel || '');
      if (/Zeina|القصة|ملخص|الفصل|الحكاية/.test(q + ' ' + r) || /(^|-)Ch\d/.test(lab)) return 'story';
      return 'passage';
    }
    return '';
  }

  function icon(kind) {
    if (kind === 'check') return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.6l5 5L20 6.4"/></svg>';
    if (kind === 'cross') return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
    if (kind === 'pen') return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L20 8l-4-4L4 16v4z"/><path d="M14 6l4 4"/></svg>';
    return '';
  }

  function norm(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[\u2019\u2018`\u00b4]/g, "'")
      .replace(/[\u201c\u201d]/g, '"')
      .replace(/[\u2013\u2014]/g, '-')
      .replace(/[.,!?;:\u2026\s]+$/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }
  function loose(s) {
    return norm(s).replace(/['\-]/g, '').replace(/\s+/g, ' ');
  }
  var NUM_WORDS = { 0:'zero',1:'one',2:'two',3:'three',4:'four',5:'five',6:'six',7:'seven',8:'eight',9:'nine',10:'ten',11:'eleven',12:'twelve',13:'thirteen',14:'fourteen',15:'fifteen',16:'sixteen',17:'seventeen',18:'eighteen',19:'nineteen',20:'twenty' };
  /* أشكال إجابة بديلة مقبولة لنفس السؤال (مش تساهل زيادة) */
  function extraForms(it) {
    var out = [];
    var t = String(it.questionType || '').toLowerCase();
    var q = String(it.question || '');
    var a = String(it.answer || '');
    var at = String(it.answerText || '');
    if (!a && !at) return out;
    /* correction: الكلمة لوحدها أو الجملة كاملة بعد ملء الفراغ وشيل الكلمة بين قوسين */
    if (t === 'correction') {
      var filled = q.replace(/_{2,}/g, ' ' + a + ' ').replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
      if (filled && filled !== q) out.push(filled);
      if (at && at !== a) out.push(at);
    }
    /* عدّ: الرقم أو كلمته */
    if (/^\d{1,2}$/.test(a) && NUM_WORDS[Number(a)]) out.push(NUM_WORDS[Number(a)]);
    /* حرف ناقص: الحرف لوحده أو الكلمة كاملة (سؤال فيه شرطة واحدة بس) */
    if (/^[^_]*_[^_]*$/.test(q) && a) {
      var pre = q.indexOf('_'), post = q.length - pre - 1;
      if (pre + post < a.length) {
        var letter = a.slice(pre, a.length - post);
        if (letter && letter.length <= 2) out.push(letter);
      }
    }
    return out;
  }
  function answerMatches(it, typed) {
    if (isCorrectTyped(typed, it.answer || it.answerText)) return true;
    var alts = extraForms(it);
    for (var i = 0; i < alts.length; i++) {
      if (alts[i] && isCorrectTyped(typed, alts[i])) return true;
    }
    return false;
  }
  function isCorrectTyped(input, answer) {
    var a = norm(answer), b = norm(input);
    if (!b) return false;
    if (a === b) return true;
    return loose(input) === loose(answer);
  }

  /* ---------------- بيانات ---------------- */
  var BOOK = window.BOOK;
  var ITEMS = BOOK.items;
  /* بعض الملفات فيها أسئلة صح/غلط من غير اختيارات — نضيف زرارين True/False */
  ITEMS.forEach(function (it) {
    if (!it) return;
    var t = String(it.questionType || '');
    if ((t === 'true_false' || t === 'true-false') && (!it.options || !it.options.length)) {
      it.options = [{ letter: 'T', text: 'True' }, { letter: 'F', text: 'False' }];
      if (!it.answerLetter) it.answerLetter = /^t/i.test(String(it.answer || '')) ? 'T' : 'F';
    }
  });
  /* أولى ابتدائي: أسئلة الاستماع اللي ملهاش نص استماع بتتشال، وأسئلة الصور بيطلع فوقها تنبيه الصفحة */
  if (String(BOOK.grade) === 'Primary 1') {
    ITEMS = BOOK.items = ITEMS.filter(function (it) {
      return !/^\s*1\.\s*Listen/.test(String((it && it.blockTitle) || ''));
    });
    ITEMS.forEach(function (it) {
      if (/^\s*(2\.\s*Match the picture|3\.\s*Put|4\.\s*Count and write)/.test(String((it && it.blockTitle) || ''))) it.imgNote = true;
    });
    if (BOOK.counts) {
      var bs = {};
      ITEMS.forEach(function (it) { bs[it.section] = (bs[it.section] || 0) + 1; });
      BOOK.counts.total = ITEMS.length;
      BOOK.counts.bySection = bs;
    }
  }
  var SECTIONS = {};
  ITEMS.forEach(function (it) {
    var s = it.section;
    if (!SECTIONS[s]) SECTIONS[s] = { no: s, items: [], models: {}, pages: [it.page, it.page] };
    var sec = SECTIONS[s];
    sec.items.push(it);
    (sec.models[it.model] = sec.models[it.model] || []).push(it);
    sec.pages[0] = Math.min(sec.pages[0], it.page);
    sec.pages[1] = Math.max(sec.pages[1], it.page);
  });
  var SEC_NOS = Object.keys(SECTIONS).map(Number).sort(function (a, b) { return a - b; });

  var WRITE_TYPES = { paragraph: 1, writing: 1 };
  function itemType(it) {
    var t = String(it.questionType || '').toLowerCase();
    if (WRITE_TYPES[t]) return 'write';
    if (it.options && it.options.length) return 'mcq';
    return 'text';
  }

  /* ---------------- نتائج محفوظة ---------------- */
  function loadScores() {
    try { return JSON.parse(localStorage.getItem(LS_KEY)) || {}; } catch (e) { return {}; }
  }
  function saveScore(key, correct, total) {
    try {
      var all = loadScores();
      var prev = all[key];
      if (!prev || correct > prev.c) all[key] = { c: correct, t: total };
      localStorage.setItem(LS_KEY, JSON.stringify(all));
    } catch (e) { /* التخزين مش متاح — مش مشكلة */ }
  }
  function scoreOf(sec, model) {
    var s = loadScores()[sec + '-' + model];
    return s || null;
  }

  /* ---------------- توجيه الصفحات ---------------- */
  function go(hash) {
    if (location.hash === hash) render(); else location.hash = hash;
  }
  function parse() {
    var h = location.hash.replace(/^#\/?/, '');
    var p = h.split('/').filter(Boolean);
    if (p[0] === 's' && p[1]) {
      var sec = Number(p[1]);
      if (p[2] === 'm' && p[3]) return { view: 'quiz', sec: sec, model: p[3] === 'all' ? 'all' : Number(p[3]) };
      return { view: 'section', sec: sec };
    }
    return { view: 'home' };
  }

  var st = null; // حالة الاختبار الحالية

  function render() {
    var r = parse();
    window.scrollTo(0, 0);
    if (r.view === 'home') renderHome();
    else if (r.view === 'section') renderSection(r.sec);
    else if (r.view === 'quiz') renderQuiz(r.sec, r.model);
    else renderHome();
  }

  function setBar(title) {
    if (title) { topbar.hidden = false; topbarTitle.textContent = title; }
    else topbar.hidden = true;
  }
  if (CHANNEL_URL) { ytBtn.href = CHANNEL_URL; } else { ytBtn.style.display = 'none'; }
  if (CFG.pageTitle) document.title = CFG.pageTitle;

  /* ---------------- الصفحة الرئيسية ---------------- */
  function unitName() { return CFG.unit || 'القسم'; }
  function arCount(n, sing, plur) { return (n >= 3 && n <= 10) ? plur : sing; }
  function secMeta(n) { return (CFG.sections || {})[n] || {}; }
  function secLabel(n) { return secMeta(n).ar || (unitName() + ' ' + n); }
  function secGroup(n) { return secMeta(n).group || 'model'; }
  function labelDup(sec, it) {
    var s = SECTIONS[sec];
    if (!s || !it || !it.questionLabel) return false;
    var n = 0;
    s.items.forEach(function (x) { if (x.questionLabel === it.questionLabel) n++; });
    return n > 1;
  }
  function qRef(sec, it) {
    if (it.questionBlock) return 'سؤال ' + it.questionBlock + ' · ' + it.questionLabel;
    return labelDup(sec, it) ? ('صفحة ' + it.page) : ('سؤال ' + it.questionLabel);
  }
  function qModel(sec, it) {
    if (it.questionBlock) return 'صفحة ' + it.page + ' · ' + it.questionBlock + ' · ' + it.questionLabel;
    return 'صفحة ' + it.page + (labelDup(sec, it) ? '' : ' · رقم ' + it.questionLabel);
  }

  function cardHTML(n) {
    var sec = SECTIONS[n];
    var models = Object.keys(sec.models).length;
    var first = sec.items[0];
    var html = '';
    html += '<div class="scard">';
    html += '<a class="scard-main" href="#/s/' + n + '">';
    html += '<div class="snum">' + (SECTION_ICONS[n] || n) + '</div>';
    html += '<div class="sbody">';
    html += '<div class="sn">' + esc(secMeta(n).groupName || unitName()) + '</div>';
    html += '<div class="sar">' + esc(secLabel(n)) + '</div>';
    html += '<div class="sen">' + esc(first.sectionTitle) + '</div>';
    html += '<div class="smeta">' + sec.items.length + pl(sec.items.length) + (models > 1 ? (' · ' + models + ' نموذج') : '') + ' · ' + pagesLabel(sec.pages) + '</div>';
    html += '</div></a>';
    if (videoOf(n)) {
      html += '<div class="scard-foot"><a class="vbtn" href="' + videoUrl(n) + '" target="_blank" rel="noopener">' + ytIcon() + ' شوف الفيديو</a></div>';
    }
    html += '</div>';
    return html;
  }

  function renderHome() {
    setBar('');
    var total = BOOK.counts.total;
    var html = '';
    html += '<section class="hero">';
    html += '<div class="kicker">' + esc(CFG.kicker || 'English') + '</div>';
    html += '<h1>' + esc(CFG.heroTitle || 'هيا نحلّ إنجليزي') + '</h1>';
    if (CFG.subAr) html += '<p class="subar">' + esc(CFG.subAr) + '</p>';
    html += '<div class="mascot" aria-hidden="true">' + MASCOT + '</div>';
    html += '<p class="sub" dir="ltr">' + esc(BOOK.book) + '</p>';
    html += '<p class="author">' + esc(BOOK.author) + '</p>';
    html += '<div class="meta">' + total + ' سؤال محلول · ' + SEC_NOS.length + ' ' + esc(arCount(SEC_NOS.length, unitName(), CFG.unitPlural || 'أقسام')) + ' · إجابة وسبب وترجمة</div>';
    html += '<div class="hero-actions">';
    html += '<a class="btn btn-primary" href="#/s/' + SEC_NOS[0] + '">ابدأ الحل</a>';
    if (CHANNEL_URL) html += '<a class="btn btn-ghost" href="' + CHANNEL_URL + '" target="_blank" rel="noopener">قناة اليوتيوب</a>';
    html += '</div></section>';

    if (CFG.demo) {
      html += '<div class="notice"><span class="icinfo" aria-hidden="true">i</span><div><b>نموذج تصميم — المحتوى تجريبي.</b> اختار القسم، وجاوب سؤال سؤال.</div></div>';
    } else {
      html += '<div class="notice"><span class="icinfo" aria-hidden="true">i</span><div>اختار ' + esc(unitName()) + '، وجاوب سؤال سؤال. أول ما تجاوب هتعرف <b>صح ولا غلط</b>، وتشوف <b>الإجابة الصح والسبب والترجمة</b>، وفي الآخر نتيجتك.</div></div>';
    }

    var groups = (CFG.groups && CFG.groups.length) ? CFG.groups : [{ key: 'all', name: 'الأقسام' }];
    groups.forEach(function (g) {
      var nos = SEC_NOS.filter(function (n) { return g.key === 'all' || secGroup(n) === g.key; });
      if (!nos.length) return;
      html += '<div class="sec-head"><h2>' + esc(g.name) + '</h2><span class="hint">' + nos.length + ' ' + esc(arCount(nos.length, unitName(), CFG.unitPlural || 'قسم')) + '</span></div>';
      html += '<div class="grid">';
      nos.forEach(function (n) { html += cardHTML(n); });
      html += '</div>';
    });

    app.innerHTML = html;
    document.getElementById('footText').innerHTML =
      '<div class="foot-l1">' + esc(CFG.footerTitle || '') + '</div>' +
      '<div class="foot-l2" dir="ltr">' + esc(BOOK.book) + ' · ' + esc(BOOK.author) + '</div>' +
      '<div class="foot-l3">' + esc(BOOK.source) + '</div>';
  }

  function ytIcon() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.6 7.2s-.2-1.4-.8-2c-.7-.8-1.6-.8-2-.9C16 4 12 4 12 4h-.1s-4 0-6.8.3c-.4.1-1.3.1-2 .9-.6.6-.8 2-.8 2S2 8.9 2 10.5v1.6c0 1.6.2 3.3.2 3.3s.2 1.4.8 2c.7.8 1.7.8 2.1.9 1.5.1 6.4.2 6.4.2s4 0 6.8-.3c.4-.1 1.3-.1 2-.9.6-.6.8-2 .8-2s.2-1.7.2-3.3v-1.6c0-1.6-.2-3.3-.2-3.3zM10 14.6V8.9l5.2 2.9-5.2 2.8z"/></svg>';
  }
  function videoUrl(n) { return videoOf(n) || CHANNEL_URL; }
  /* فيديو الامتحان: من بيانات القسم أولاً، وبعدين الخريطة القديمة */
  function videoOf(n) { var m = secMeta(n); return (m && m.video) || SECTION_VIDEOS[n] || ''; }

  /* ---------------- صفحة القسم ---------------- */
  function renderSection(secNo) {
    var sec = SECTIONS[secNo];
    if (!sec) { renderHome(); return; }
    var models = Object.keys(sec.models).map(Number).sort(function (a, b) { return a - b; });
    setBar(secLabel(secNo));
    var html = '';
    html += '<div class="crumbs"><a href="#/">الرئيسية</a> <span>›</span> <span>' + esc(secLabel(secNo)) + '</span></div>';
    html += '<div class="panel">';
    html += '<span class="qtag">' + esc(secLabel(secNo)) + '</span>';
    html += '<h1>' + esc(secLabel(secNo)) + '</h1>';
    html += '<p class="p-sub en" dir="ltr" style="text-align:right">' + esc(sec.items[0].sectionTitle) + '</p>';
    html += '<p class="p-sub" style="margin-top:6px">' + sec.items.length + pl(sec.items.length) + (models.length > 1 ? (' · ' + models.length + ' نموذج') : '') + ' · ' + pagesLabel(sec.pages) + '</p>';
    html += '<div class="panel-actions">';
    if (models.length > 1) {
      html += '<a class="btn btn-brand" href="#/s/' + secNo + '/m/' + models[0] + '">ابدأ من النموذج 1</a>';
      html += '<a class="btn btn-soft" href="#/s/' + secNo + '/m/all">حل ' + esc(unitName()) + ' كله (' + sec.items.length + pl(sec.items.length) + ')</a>';
    } else {
      html += '<a class="btn btn-brand" href="#/s/' + secNo + '/m/all">ابدأ الحل (' + sec.items.length + pl(sec.items.length) + ')</a>';
    }
    if (videoOf(secNo)) {
      html += '<a class="btn btn-line" href="' + videoUrl(secNo) + '" target="_blank" rel="noopener">' + ytIcon() + ' شوف فيديو القسم</a>';
    }
    html += '<a class="btn btn-line" href="#/">رجوع</a>';
    html += '</div></div>';

    var best = scoreOf(secNo, 'all');
    if (best) html += '<div class="allbest">أفضل نتيجة: <b>' + best.c + ' من ' + best.t + '</b></div>';

    if (models.length > 1) {
      html += '<div class="sec-head"><h2>النماذج</h2><span class="hint">اختار نموذج وابدأ</span></div>';
      html += '<div class="models">';
      models.forEach(function (m) {
        var list = sec.models[m];
        var sc = scoreOf(secNo, m);
        html += '<a class="mcard" href="#/s/' + secNo + '/m/' + m + '">';
        html += '<span class="mnum">نموذج ' + m + '</span>';
        html += '<span class="mcount">' + list.length + pl(list.length) + ' · صفحة ' + list[0].page + '</span>';
        html += '<span class="mbest' + (sc ? '' : ' empty') + '">' + (sc ? 'أفضل نتيجة: ' + sc.c + '/' + sc.t : 'لسه ما حلّتوش') + '</span>';
        html += '</a>';
      });
      html += '</div>';
    }
    app.innerHTML = html;
  }

  /* ---------------- الاختبار ---------------- */
  function renderQuiz(secNo, model) {
    var sec = SECTIONS[secNo];
    if (!sec || (model !== 'all' && !sec.models[model])) { renderHome(); return; }
    var items = model === 'all' ? sec.items : sec.models[model];
    if (!st || st.sec !== secNo || st.model !== model) {
      st = { sec: secNo, model: model, items: items, i: 0, answers: [], picks: {}, done: false };
    }
    setBar(secLabel(secNo));
    if (st.done) { renderResult(); return; }
    renderQuestion();
  }

  function gradable() {
    return st.items.filter(function (it) { return itemType(it) !== 'write'; });
  }
  function scoreNow() {
    var c = 0, t = 0;
    st.items.forEach(function (it, idx) {
      if (itemType(it) === 'write') return;
      t++;
      if (st.answers[idx] === 'correct') c++;
    });
    return { c: c, t: t };
  }

  function renderQuestion() {
    var it = st.items[st.i];
    var type = itemType(it);
    var n = st.items.length;
    var answered = st.answers[st.i];
    var isWrite = type === 'write';
    var html = '';

    html += '<div class="crumbs"><a href="#/">الرئيسية</a> <span>›</span> <a href="#/s/' + st.sec + '">' + esc(secLabel(st.sec)) + '</a> <span>›</span> <span>سؤال ' + (st.i + 1) + '</span></div>';
    html += '<div class="qbar"><span class="qmeta">سؤال ' + (st.i + 1) + ' من ' + n + '</span><span class="qmodel">' + esc(qModel(st.sec, it)) + '</span></div>';
    html += '<div class="progress"><i style="width:' + Math.round((st.i / n) * 100) + '%"></i></div>';
    if (videoOf(st.sec)) {
      html += '<div class="vtop"><a class="vbtn" href="' + videoUrl(st.sec) + '" target="_blank" rel="noopener">' + ytIcon() + ' شوف شرح الامتحان على يوتيوب</a></div>';
    }

    html += '<div class="qcard">';
    html += '<span class="qtag">' + esc(secLabel(st.sec)) + ' · ' + esc(qRef(st.sec, it)) + '</span>';
    if (it.blockTitle) html += '<div class="btitle" dir="ltr">' + esc(it.blockTitle) + '</div>';

    var undT = underTarget(it);
    if (it.passageText) {
      html += '<details class="passage" open><summary>النص</summary><div class="passage-body en" dir="ltr">' + markUnder(esc(it.passageText), undT, true) + '</div></details>';
    }
    if (undT) html += '<div class="cue undcue">الكلمة المسطر عليها: <b class="en" dir="ltr">' + esc(undT) + '</b></div>';
    if (it.dialogue) {
      html += dialogueHTML(it);
    }
    if (it.topic && !isWrite) {
      html += '<div class="qtext" style="margin-bottom:8px">' + esc(it.topic) + '</div>';
    }
    html += instructionHTML(it, type);
    if (it.imgNote) {
      html += '<div class="ctxmiss">الصورة في الكتاب' + (it.page ? (' — صفحة ' + esc(it.page)) : '') + '</div>';
    }
    var miss = ctxMissing(it);
    if (miss) {
      html += '<div class="ctxmiss">' + (miss === 'dialogue' ? 'نص الحوار في الكتاب' : miss === 'story' ? 'نص القصة في الكتاب' : 'نص القطعة في الكتاب') + (it.page ? (' — صفحة ' + esc(it.page)) : '') + '</div>';
    }
    var wparts = (type === 'text') ? wordParts(it) : null;
    if (wparts) {
      html += '<div class="qtext wordlist">';
      wparts.forEach(function (w) { html += '<span class="wchip en" dir="ltr">' + esc(w) + '</span>'; });
      html += '</div>';
    } else {
      html += '<div class="qtext en" dir="ltr">' + blanks(esc(it.question)) + '</div>';
    }

    if (it.needsReview) {
      html += '<div class="qflag">' + (it.reviewWhy === 'note'
        ? 'محتاج مراجعة المدرس — الإجابة مبنية على قراءة غير مؤكدة في الكتاب'
        : 'محتاج مراجعة المدرس — الإجابة محتاجة تأكيد') + '</div>';
    }
    var wb = it.wordBox;
    if (typeof wb === 'string') wb = wb.split(/\s*[-\u2013\u2014\/]\s*|\s*,\s*/).filter(Boolean);
    if (wb && wb.length && typeof wb.forEach === 'function') {
      html += '<div class="wordbox" id="wbox"><span class="wbl">اختار من الصندوق:</span>';
      wb.forEach(function (w) { html += '<button type="button" class="wchip en" dir="ltr" data-w="' + esc(w) + '">' + esc(w) + '</button>'; });
      html += '</div>';
    }
    if (it.keywords && it.keywords.length) {
      html += '<div class="wordbox"><span class="wbl">الكلمات المطلوبة:</span>';
      it.keywords.forEach(function (w) { html += '<span class="wchip en" dir="ltr">' + esc(w) + '</span>'; });
      html += '</div>';
    }
    if (it.cue) html += '<div class="cue">الكلمة المطلوبة: <b class="en" dir="ltr">' + esc(it.cue) + '</b></div>';
    if (it.targetWords) html += '<div class="cue">عدد الكلمات المطلوب: <b>' + esc(it.targetWords) + '</b></div>';
    if (it.passageSummary) {
      html += '<details class="ctx"><summary>ملخص القطعة</summary><div class="ctx-body">' + esc(it.passageSummary) + '</div></details>';
    }
    html += '</div>';

    if (type === 'mcq') {
      html += '<div class="opts" id="opts">';
      it.options.forEach(function (o, idx) {
        html += '<button class="opt" type="button" data-idx="' + idx + '"><span class="ol">' + esc(o.letter) + '</span><span class="ot">' + esc(o.text) + '</span></button>';
      });
      html += '</div>';
    } else if (isWrite) {
      html += '<div class="qcard answerbox" style="margin-top:0">';
      html += '<label for="ans">اكتب موضوعك هنا (إنجليزي)</label>';
      html += '<textarea id="ans" placeholder="Write your paragraph here..."></textarea>';
      html += '<div class="row"><span class="wc" id="wc">0 كلمة</span>';
      html += '<button class="btn btn-brand" id="checkBtn" type="button">شوف النموذج</button></div>';
      html += '<div class="amsg" id="ansMsg" hidden>اكتب إجابتك الأول</div>';
      html += '</div>';
    } else {
      html += '<div class="qcard answerbox" style="margin-top:0">';
      html += '<label for="ans">اكتب إجابتك (إنجليزي)</label>';
      html += '<input id="ans" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type your answer...">';
      html += '<div class="row"><button class="btn btn-brand" id="checkBtn" type="button">تحقّق من الإجابة</button>';
      html += '<span class="wc">مش لازم تكتب النقطة في الآخر</span></div>';
      html += '<div class="amsg" id="ansMsg" hidden>اكتب إجابتك الأول</div>';
      html += '</div>';
    }

    html += '<div id="fbSlot"></div>';
    html += '<div class="actions"><div class="right"><a class="btn btn-line" href="#/s/' + st.sec + '">خروج</a></div><div class="right" id="nextSlot"></div></div>';

    app.innerHTML = html;
    wireQuestion(it, type);

    if (answered) restoreAnswer(it, type, answered);
  }

  function dialogueHTML(it) {
    var out = '<div class="dbox">';
    it.dialogue.forEach(function (d) {
      var isB = String(d.line).indexOf('(' + it.blankNo + ')') !== -1;
      out += '<div class="dline' + (isB ? ' dline-blank' : '') + '">';
      out += '<span class="dspk">' + esc(d.speaker) + '</span>';
      out += '<span class="dtxt en" dir="ltr">' + blanks(esc(d.line)) + '</span>';
      out += '</div>';
    });
    out += '</div>';
    return out;
  }

  function wireQuestion(it, type) {
    if (type === 'mcq') {
      var opts = document.getElementById('opts');
      opts.addEventListener('click', function (e) {
        var b = e.target.closest('.opt');
        if (!b || b.disabled) return;
        answerMcq(it, Number(b.dataset.idx));
      });
    } else if (type === 'text') {
      var btn = document.getElementById('checkBtn');
      var input = document.getElementById('ans');
      var wbox = document.getElementById('wbox');
      if (wbox) wbox.addEventListener('click', function (e) {
        var chip = e.target.closest('.wchip');
        if (!chip || input.disabled) return;
        e.preventDefault();
        input.value = chip.dataset.w || chip.textContent.trim();
        input.focus();
      });
      btn.addEventListener('click', function () { answerText(it, input.value); });
      input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); answerText(it, input.value); } });
      input.addEventListener('input', function () {
        var msg = document.getElementById('ansMsg');
        if (msg) msg.hidden = true;
      });
      input.focus();
    } else {
      var wbtn = document.getElementById('checkBtn');
      var ta = document.getElementById('ans');
      var wc = document.getElementById('wc');
      ta.addEventListener('input', function () {
        var msg = document.getElementById('ansMsg');
        if (msg) msg.hidden = true;
        var w = ta.value.trim().split(/\s+/).filter(Boolean).length;
        wc.textContent = w + ' كلمة';
      });
      wbtn.addEventListener('click', function () { answerWrite(it, ta.value); });
    }
  }

  /* ---------------- التصحيح ---------------- */
  function markOptions(chosenIdx) {
    var it = st.items[st.i];
    var opts = document.querySelectorAll('.opt');
    opts.forEach(function (b) {
      var idx = Number(b.dataset.idx);
      var o = it.options[idx];
      b.disabled = true;
      if (o.letter === it.answerLetter) b.classList.add('correct');
      else if (idx === chosenIdx) b.classList.add('wrong');
      else b.classList.add('dim');
    });
  }

  function answerMcq(it, idx) {
    if (st.answers[st.i]) return;
    var o = it.options[idx];
    var ok = o.letter === it.answerLetter;
    st.picks[st.i] = idx;
    st.answers[st.i] = ok ? 'correct' : 'wrong';
    markOptions(idx);
    showFeedback(it, ok ? 'ok' : 'bad', ok
      ? 'صح! إجابة مظبوطة'
      : 'غلط — إجابتك كانت: ' + o.text);
    showNext();
  }

  function answerText(it, value) {
    if (st.answers[st.i]) return;
    var typed = String(value || '').trim();
    if (!typed) {
      var msg = document.getElementById('ansMsg');
      if (msg) msg.hidden = false;
      document.getElementById('ans').focus();
      return;
    }
    var ok = answerMatches(it, typed);
    st.picks[st.i] = typed;
    st.answers[st.i] = ok ? 'correct' : 'wrong';
    var inp = document.getElementById('ans');
    inp.readOnly = true;
    inp.style.background = ok ? 'var(--ok-soft)' : 'var(--bad-soft)';
    inp.style.borderColor = ok ? '#9bdcc0' : '#f3b9bc';
    document.getElementById('checkBtn').disabled = true;
    showFeedback(it, ok ? 'ok' : 'bad', ok
      ? 'صح! إجابتك مطابقة للنموذج'
      : 'إجابتك مش مطابقة للنموذج — شوف الإجابة الصح تحت', typed);
    showNext();
  }

  function answerWrite(it, value) {
    var typed = String(value || '').trim();
    if (!typed) {
      var msg = document.getElementById('ansMsg');
      if (msg) msg.hidden = false;
      document.getElementById('ans').focus();
      return;
    }
    var w = typed.split(/\s+/).filter(Boolean).length;
    st.picks[st.i] = typed;
    st.answers[st.i] = 'seen';
    var ta = document.getElementById('ans');
    ta.readOnly = true;
    document.getElementById('checkBtn').disabled = true;
    showFeedback(it, 'info', 'ده النموذج المقترح للموضوع' + (w ? ' — انت كتبت ' + w + ' كلمة' : ''), typed);
    showNext();
  }

  function showFeedback(it, kind, head, typed) {
    var slot = document.getElementById('fbSlot');
    if (!slot) return;
    var cls = kind === 'reveal' ? 'info' : kind;
    var h = '<div class="fb fb-' + cls + '" id="fb">';
    h += '<div class="fb-head">' + (kind === 'ok' ? icon('check') : kind === 'bad' ? icon('cross') : icon('pen')) + esc(head) + '</div>';

    if (kind !== 'info') {
      h += row('الإجابة الصح', it.answer || it.answerText, true);
      if (it.answerText && it.answer && norm(it.answerText) !== norm(it.answer)) {
        h += row('الجملة كاملة', it.answerText, true);
      }
      if (typed && kind === 'bad') h += row('إجابتك', typed, true);
    } else {
      h += '<div class="fb-row"><div class="lab">الموضوع</div><div class="val en" dir="ltr">' + esc(it.topic || it.question) + '</div></div>';
      h += '<div class="fb-row"><div class="lab">النموذج</div><div class="val en" dir="ltr">' + esc(it.answerText || it.answer) + '</div></div>';
    }
    if (it.reason) h += row('السبب', it.reason, false);
    if (it.translation) h += row('الترجمة', it.translation, false);
    if (it.note) h += '<div class="note">⚠️ ملاحظة: ' + esc(it.note) + '</div>';

    if (kind === 'bad' && itemType(it) !== 'mcq') {
      h += '<div class="selfrow">إجابتك مختلفة بس قريبة من المعنى؟ <button class="btn btn-soft" type="button" id="selfBtn">اعتبرها صح</button></div>';
    }
    if (kind === 'info') {
      h += '<div class="selfrow">قارن اللي كتبته بالنموذج وقدّر لنفسك: <button class="btn btn-soft" type="button" id="selfBtn">كتبت حاجة قريبة</button></div>';
    }
    h += '</div>';
    slot.innerHTML = h;

    var selfBtn = document.getElementById('selfBtn');
    if (selfBtn) {
      selfBtn.addEventListener('click', function () {
        st.answers[st.i] = 'correct';
        selfBtn.outerHTML = '<span class="selfok">' + icon('check') + ' اتحسبت صح</span>';
        var fbx = document.getElementById('fb');
        if (fbx) { fbx.classList.remove('fb-bad', 'fb-info'); fbx.classList.add('fb-ok'); }
        var nx = document.getElementById('nextBtn');
        if (nx) nx.dataset.dirty = '1';
      });
    }

    var fb = document.getElementById('fb');
    if (fb) {
      var r = fb.getBoundingClientRect();
      if (r.bottom > window.innerHeight) fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }

  function row(label, value, isEn) {
    return '<div class="fb-row"><div class="lab">' + esc(label) + '</div><div class="val' + (isEn ? ' en' : '') + '"' + (isEn ? ' dir="ltr"' : '') + '>' + esc(value) + '</div></div>';
  }

  function showNext() {
    var slot = document.getElementById('nextSlot');
    if (!slot) return;
    var last = st.i === st.items.length - 1;
    slot.innerHTML = '<button class="btn btn-brand" id="nextBtn" type="button">' + (last ? 'شوف النتيجة' : 'السؤال اللي بعده') + '</button>';
    document.getElementById('nextBtn').addEventListener('click', function () {
      if (st.i >= st.items.length - 1) { st.done = true; renderResult(); }
      else { st.i++; renderQuestion(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    });
  }

  function restoreAnswer(it, type, status) {
    var pick = st.picks[st.i];
    if (type === 'mcq') {
      markOptions(typeof pick === 'number' ? pick : -1);
      showFeedback(it, status === 'correct' ? 'ok' : 'bad', status === 'correct' ? 'صح! إجابة مظبوطة' : 'غلط — شوف الإجابة الصح تحت');
    } else if (type === 'text') {
      var inp = document.getElementById('ans');
      inp.value = pick || '';
      inp.readOnly = true;
      document.getElementById('checkBtn').disabled = true;
      showFeedback(it, status === 'correct' ? 'ok' : 'bad', status === 'correct' ? 'صح! إجابتك مطابقة للنموذج' : 'إجابتك مش مطابقة للنموذج', pick);
    } else {
      var ta = document.getElementById('ans');
      ta.value = pick || '';
      ta.readOnly = true;
      document.getElementById('checkBtn').disabled = true;
      showFeedback(it, 'info', 'ده النموذج المقترح للموضوع');
    }
    showNext();
  }

  /* ---------------- النتيجة ---------------- */
  function renderResult() {
    var sc = scoreNow();
    var n = st.items.length;
    var models = Object.keys(SECTIONS[st.sec].models).map(Number).sort(function (a, b) { return a - b; });
    var nextModel = st.model === 'all' ? null : models[models.indexOf(st.model) + 1];
    var html = '<div class="crumbs"><a href="#/">الرئيسية</a> <span>›</span> <a href="#/s/' + st.sec + '">' + esc(secLabel(st.sec)) + '</a> <span>›</span> <span>النتيجة</span></div>';

    if (sc.t === 0) {
      html += '<div class="panel result">';
      html += '<div class="bigic">' + icon('pen') + '</div>';
      html += '<h2>خلصت ' + esc(secLabel(st.sec)) + '</h2>';
      html += '<p>' + n + pl(n) + ' — قارنت إجابتك بالنموذج في كل واحد.</p>';
      if (videoOf(st.sec)) html += '<div class="vtop" style="justify-content:center"><a class="vbtn" href="' + videoUrl(st.sec) + '" target="_blank" rel="noopener">' + ytIcon() + ' شوف شرح الامتحان على يوتيوب</a></div>';
      html += '<div class="result-actions">';
      html += '<button class="btn btn-brand" type="button" id="againBtn">أعد من الأول</button>';
      if (nextModel) html += '<a class="btn btn-soft" href="#/s/' + st.sec + '/m/' + nextModel + '">النموذج ' + nextModel + '</a>';
      html += '<a class="btn btn-line" href="#/s/' + st.sec + '">رجوع للقسم</a></div>';
      html += '</div>';
      app.innerHTML = html;
      document.getElementById('againBtn').addEventListener('click', restart);
      return;
    }

    var pct = Math.round((sc.c / sc.t) * 100);
    saveScore(st.sec + '-' + st.model, sc.c, sc.t);
    var msg = pct === 100 ? 'كامل — كل الإجابات صح' : pct >= 80 ? 'نتيجة حلوة جدًا' : pct >= 60 ? 'كويس — راجع الغلطات اللي تحت' : 'محتاج ترجع للقسم تاني، وبعدها أعِد النموذج';

    html += '<div class="panel result">';
    html += '<div class="ring" style="--p:' + pct + '"><div><span class="rv">' + sc.c + '/' + sc.t + '</span><span class="rl">' + pct + '%</span></div></div>';
    html += '<h2>' + esc(msg) + '</h2>';
    html += '<p>' + esc(secLabel(st.sec)) + ' · ' + n + pl(n) + '</p>';
    if (st.items.some(function (it) { return itemType(it) === 'write'; })) {
      html += '<p class="note-unscored">أسئلة الكتابة بتتقارن بالنموذج ومش داخلة في الدرجة.</p>';
    }
    if (videoOf(st.sec)) html += '<div class="vtop" style="justify-content:center"><a class="vbtn" href="' + videoUrl(st.sec) + '" target="_blank" rel="noopener">' + ytIcon() + ' شوف شرح الامتحان على يوتيوب</a></div>';

    var wrong = [];
    st.items.forEach(function (it, idx) {
      if (st.answers[idx] === 'wrong') wrong.push(it);
    });
    if (wrong.length) {
      html += '<div class="review"><h3>اللي محتاج مراجعة (' + wrong.length + ')</h3><ol>';
      wrong.forEach(function (it) {
        var q = String(it.question || '').replace(/_{3,}/g, '____');
        html += '<li><span class="rnum">' + esc(qRef(st.sec, it)) + '</span>';
        html += '<span class="rq en" dir="ltr">' + esc(q) + '</span>';
        html += '<span class="ra">الإجابة الصح: <b class="en" dir="ltr">' + esc(it.answerText || it.answer) + '</b></span></li>';
      });
      html += '</ol></div>';
    }

    html += '<div class="result-actions">';
    html += '<button class="btn btn-brand" type="button" id="againBtn">أعد من الأول</button>';
    if (nextModel) html += '<a class="btn btn-soft" href="#/s/' + st.sec + '/m/' + nextModel + '">النموذج ' + nextModel + '</a>';
    html += '<a class="btn btn-line" href="#/s/' + st.sec + '">رجوع للقسم</a>';
    html += '</div></div>';

    app.innerHTML = html;
    document.getElementById('againBtn').addEventListener('click', restart);
  }

  function restart() {
    st = { sec: st.sec, model: st.model, items: SECTIONS[st.sec].models[st.model], i: 0, answers: [], picks: {}, done: false };
    renderQuiz(st.sec, st.model);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /* ---------------- تشغيل ---------------- */
  st = null;
  window.addEventListener('hashchange', render);
  backBtn.addEventListener('click', function () {
    var r = parse();
    if (r.view === 'quiz') location.hash = '#/s/' + r.sec;
    else if (r.view === 'section') location.hash = '#/';
    else if (history.length > 1) history.back();
    else location.hash = '#/';
  });

  document.addEventListener('keydown', function (e) {
    var r = parse();
    if (r.view !== 'quiz' || !st || st.done) return;
    var it = st.items[st.i];
    if (!it) return;
    if (itemType(it) === 'mcq' && !st.answers[st.i] && /^[1-4]$/.test(e.key)) {
      var idx = Number(e.key) - 1;
      if (it.options[idx]) { e.preventDefault(); answerMcq(it, idx); }
    }
    if (e.key === 'Enter' && st.answers[st.i]) {
      var nx = document.getElementById('nextBtn');
      if (nx) { e.preventDefault(); nx.click(); }
    }
  });

  /* نُسخة الأجوبة بنفس ترتيب الأقسام (للتصحيح) */
  window.__prep3 = { SECTIONS: SECTIONS, itemType: itemType };

  render();
})();
