(function () {
  'use strict';

  const openBtn = document.getElementById('openLetter');
  const openLetterOuter = document.getElementById('openLetterOuter');
  const letter = document.getElementById('letter');
  const letterPaper = document.getElementById('letterPaper');
  const replayBtn = document.getElementById('replayBtn');
  const letterDateEl = document.getElementById('letterDate');
  const petalsLayer = document.getElementById('petalsLayer');
  const burstContainer = document.getElementById('burstContainer');
  const cursorGlow = document.getElementById('cursorGlow');
  const cursorSunflower = document.getElementById('cursorSunflower');
  const cursorTrail = document.getElementById('cursorTrail');
  const loader = document.getElementById('loader');
  const loaderText = document.getElementById('loaderText');
  const sendSunshineBtn = document.getElementById('sendSunshineBtn');
  const sunshineOverlay = document.getElementById('sunshineOverlay');
  const signature = document.getElementById('signature');
  const secretMessage = document.getElementById('secretMessage');
  const sparkle = document.getElementById('sparkle');
  const sunflowersBg = document.getElementById('sunflowersBg');
  const body = document.getElementById('body');
  const dailyExtraEl = document.getElementById('dailyExtra');
  const moodWrap = document.getElementById('moodWrap');
  const moodMessageEl = document.getElementById('moodMessage');
  const complimentEl = document.getElementById('littleCompliment');
  const memoryForm = document.getElementById('memoryForm');
  const memoryInput = document.getElementById('memoryInput');
  const memoryList = document.getElementById('memoryList');
  const memoryJarVisual = document.getElementById('memoryJarVisual');
  const memoryRandom = document.getElementById('memoryRandom');
  const memoryRandomText = document.getElementById('memoryRandomText');
  const memoryRandomDate = document.getElementById('memoryRandomDate');
  const copySunshineBtn = document.getElementById('copySunshineBtn');

  var mx = window.innerWidth / 2;
  var my = window.innerHeight / 2;
  var TRAIL_LEN = 6;
  var trail = [];
  var memories = [];

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  // Weekly letters: edit this array to change text over time
  const weeklyLetters = [
    {
      greeting: 'Dear Jojo,',
      body: [
        'I wanted to send you something warm—like a field of sunflowers on a late summer afternoon. So here it is: this little corner of the internet, just for you.',
        'Whenever you need a reminder that you are cared for, come back here. The sunflowers will be waiting, and so will this letter.',
        'You deserve all the warmth and light, even on the days when you cannot feel it yourself.'
      ],
      closing: 'With warmth and sunflowers,',
      signature: 'With all the sunshine in the world'
    },
    {
      greeting: 'Hey sunshine,',
      body: [
        'Some days feel a little heavier, like clouds drifting in front of the sun. Even then, you are still the same bright, gentle soul underneath.',
        'You have this soft kind of strength—the kind that keeps showing up, keeps caring, keeps loving, even when you are tired.',
        'If all you did today was breathe and exist, that was already enough.'
      ],
      closing: 'Still cheering for you, always,',
      signature: 'Someone who is very proud of you'
    },
    {
      greeting: 'My favourite sunflower,',
      body: [
        'Like a sunflower, you keep turning toward the little bits of light you can find: a song, a message, a small act of kindness.',
        'You may not notice it, but you have already grown through so much that once felt impossible. Future-you is quietly thanking you for not giving up.',
        'Please remember: you do not have to shine for anyone. You are allowed to simply be, and that is already beautiful.'
      ],
      closing: 'With gentle sunshine and soft hugs,',
      signature: 'The person who made this little field for you'
    }
  ];

  // Active source for letters: starts as the built-in array but can be
  // replaced by data loaded from JSON/CSV (e.g. exported from Excel/Word).
  let activeLetters = weeklyLetters.slice();

  function getWeeklyIndex() {
    // Anchor week to a Sunday so it changes every Sunday.
    // This is a fixed Sunday you can adjust if you like.
    const anchor = new Date('2026-01-04T00:00:00'); // Sunday
    const now = new Date();
    const diffMs = now.getTime() - anchor.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const week = Math.max(0, Math.floor(diffDays / 7));
    return week;
  }

  function applyWeeklyLetter() {
    const bodyEl = document.querySelector('.letter-body');
    if (!bodyEl) return;

    const weekIndex = getWeeklyIndex();

    let letterData;

    // Case 1: external letters loaded (from JSON/CSV)
    if (activeLetters !== weeklyLetters && activeLetters.length) {
      if (weekIndex < activeLetters.length) {
        // Use the Excel/Word-provided letter for this Sunday
        letterData = activeLetters[weekIndex];
      } else {
        // No new row for this Sunday → fall back to built-in weekly letters
        const extraIndex = (weekIndex - activeLetters.length) % weeklyLetters.length;
        letterData = weeklyLetters[extraIndex];
      }
    } else {
      // Case 2: only built-in letters available
      const base = activeLetters.length ? activeLetters : weeklyLetters;
      const idx = base.length ? (weekIndex % base.length) : 0;
      letterData = base[idx] || weeklyLetters[0];
    }

    bodyEl.innerHTML = '';

    const greetingP = document.createElement('p');
    greetingP.className = 'greeting';
    greetingP.textContent = letterData.greeting;
    bodyEl.appendChild(greetingP);

    letterData.body.forEach(function (text, i) {
      const p = document.createElement('p');
      if (i === 0) p.className = 'letter-first';
      p.textContent = text;
      bodyEl.appendChild(p);
    });

    const closingP = document.createElement('p');
    closingP.className = 'closing';
    closingP.textContent = letterData.closing;
    bodyEl.appendChild(closingP);

    const orn = document.createElement('div');
    orn.className = 'orn';
    orn.textContent = '· · · ✦ · · ·';
    bodyEl.appendChild(orn);

    const sigWrap = document.createElement('div');
    sigWrap.className = 'signature-wrap';

    const sigLines = document.createElement('div');
    sigLines.className = 'sig-lines';

    const leftLine = document.createElement('span');
    leftLine.className = 'sig-line';
    const sunSpan = document.createElement('span');
    sunSpan.className = 'sig-sun';
    sunSpan.setAttribute('aria-hidden', 'true');
    sunSpan.textContent = '🌻';
    const rightLine = document.createElement('span');
    rightLine.className = 'sig-line';

    sigLines.appendChild(leftLine);
    sigLines.appendChild(sunSpan);
    sigLines.appendChild(rightLine);

    const sigBtn = document.createElement('button');
    sigBtn.type = 'button';
    sigBtn.className = 'signature';
    sigBtn.id = 'signature';
    sigBtn.textContent = letterData.signature;

    sigWrap.appendChild(sigLines);
    sigWrap.appendChild(sigBtn);
    bodyEl.appendChild(sigWrap);
  }

  function setLetterDate() {
    if (!letterDateEl) return;
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    letterDateEl.textContent = now.toLocaleDateString('en-US', options);
  }

  function setDailyExtra() {
    if (!dailyExtraEl) return;
    const lines = [
      'Today is already softer because you are in it.',
      'You have made it through 100% of your hard days so far.',
      'Somewhere, someone is quietly grateful that you exist.',
      'You are allowed to rest without earning it.',
      'Tiny steps still count as progress.',
      'Your feelings are real, and they matter here.',
      'The world is a little kinder with you in it.'
    ];
    const idx = new Date().getDay() % lines.length;
    dailyExtraEl.textContent = lines[idx];
  }

  function setTimeOfDay() {
    if (!body) return;
    const h = new Date().getHours();
    if (h >= 5 && h < 12) body.classList.add('time-morning');
    else if (h >= 12 && h < 17) body.classList.add('time-afternoon');
    else body.classList.add('time-evening');
  }

  function openLetter() {
    if (!openBtn || !letter) return;
    openBtn.classList.add('breaking');
    burstAtElement(openBtn, 14);
    setTimeout(function () {
      openBtn.classList.remove('breaking');
      openBtn.classList.add('hidden');
      letter.classList.remove('hidden');
      letter.setAttribute('tabindex', '-1');
      letter.focus({ preventScroll: true });
      applyWeeklyLetter();
      attachSignatureSecret();
      setLetterDate();
      setDailyExtra();
      animateLetterParagraphs();
      setTimeout(startLetterTilt, 900);
    }, 400);
  }

  function replayLetter() {
    if (!openBtn || !letter) return;
    stopLetterTilt();
    letter.classList.add('hidden');
    openBtn.classList.remove('hidden');
    openBtn.focus();
  }

  function animateLetterParagraphs() {
    if (!letter) return;
    const paragraphs = letter.querySelectorAll('.letter-body p');
    paragraphs.forEach(function (p, i) {
      p.style.opacity = '0';
      p.style.transform = 'translateY(14px)';
      p.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      setTimeout(function () {
        p.style.opacity = '1';
        p.style.transform = 'translateY(0)';
      }, 180 + i * 100);
    });
  }

  function burstAtElement(el, count) {
    if (!burstContainer || !el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
      const dist = 80 + Math.random() * 60;
      const tx = Math.cos(angle) * dist;
      const ty = Math.sin(angle) * dist;
      const petal = document.createElement('div');
      petal.className = 'burst-petal';
      petal.style.left = cx + 'px';
      petal.style.top = cy + 'px';
      petal.style.setProperty('--tx', tx + 'px');
      petal.style.setProperty('--ty', ty + 'px');
      burstContainer.appendChild(petal);
      setTimeout(function () {
        petal.remove();
      }, 1300);
    }
  }

  function createFallingPetals() {
    if (!petalsLayer) return;
    const petalShapes = ['', 'petal-2', 'petal-3'];
    function addOne() {
      const p = document.createElement('div');
      p.className = 'petal ' + (petalShapes[Math.floor(Math.random() * petalShapes.length)]);
      p.style.left = Math.random() * 100 + 'vw';
      p.style.animationDuration = (8 + Math.random() * 8) + 's';
      p.style.animationDelay = -(Math.random() * 15) + 's';
      p.style.width = (8 + Math.random() * 8) + 'px';
      p.style.height = (12 + Math.random() * 12) + 'px';
      petalsLayer.appendChild(p);
      setTimeout(function () {
        if (p.parentNode) p.remove();
      }, 20000);
    }
    for (let i = 0; i < 12; i++) {
      setTimeout(addOne, i * 400);
    }
    setInterval(addOne, 2200);
  }

  createFallingPetals();
  setTimeOfDay();

  /* Loader (from sunflower-ultimate): show text then fade out and reveal content */
  if (loader && loaderText && openLetterOuter) {
    body.classList.add('loader-active');
    setTimeout(function () {
      loaderText.classList.add('lit');
    }, 400);
    setTimeout(function () {
      loader.classList.add('gone');
      body.classList.remove('loader-active');
      openLetterOuter.classList.add('visible');
    }, 2600);
  } else if (openLetterOuter) {
    openLetterOuter.classList.add('visible');
  }

  /* Sunflower cursor + trail (from sunflower-ultimate), only on pointer devices */
  if (window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    if (cursorSunflower) {
      trail = Array.from({ length: TRAIL_LEN }, function () { return { x: mx, y: my }; });
      for (var i = 0; i < TRAIL_LEN; i++) {
        var d = document.createElement('div');
        d.className = 'trail-dot';
        d.style.opacity = (1 - i / TRAIL_LEN) * 0.5;
        d.style.width = d.style.height = (6 - i * 0.4) + 'px';
        if (cursorTrail) cursorTrail.appendChild(d);
      }
    }
    document.addEventListener('mousemove', function (e) {
      mx = e.clientX;
      my = e.clientY;
    });
    function animCursor() {
      if (cursorSunflower) {
        cursorSunflower.style.left = mx + 'px';
        cursorSunflower.style.top = my + 'px';
      }
      if (trail.length === TRAIL_LEN && cursorTrail) {
        trail[0].x = lerp(trail[0].x, mx, 0.35);
        trail[0].y = lerp(trail[0].y, my, 0.35);
        for (var j = 1; j < TRAIL_LEN; j++) {
          trail[j].x = lerp(trail[j].x, trail[j - 1].x, 0.5);
          trail[j].y = lerp(trail[j].y, trail[j - 1].y, 0.5);
        }
        var dots = cursorTrail.querySelectorAll('.trail-dot');
        dots.forEach(function (dot, k) {
          dot.style.left = trail[k].x + 'px';
          dot.style.top = trail[k].y + 'px';
        });
      }
      requestAnimationFrame(animCursor);
    }
    animCursor();
  } else if (cursorSunflower) {
    cursorSunflower.style.display = 'none';
  }
  if (cursorTrail && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    cursorTrail.style.display = 'none';
  }

  var tiltRAF = null;
  var tiltX = 0, tiltY = 0;
  var currentX = 0, currentY = 0;

  function startLetterTilt() {
    if (!letterPaper) return;
    document.addEventListener('mousemove', onMouseMoveTilt);
  }

  function stopLetterTilt() {
    document.removeEventListener('mousemove', onMouseMoveTilt);
    if (tiltRAF) cancelAnimationFrame(tiltRAF);
    if (letterPaper) {
      letterPaper.style.transform = '';
    }
  }

  function onMouseMoveTilt(e) {
    var w = window.innerWidth;
    var h = window.innerHeight;
    currentX = (e.clientX / w - 0.5) * 2;
    currentY = (e.clientY / h - 0.5) * 2;
    if (!tiltRAF) {
      tiltRAF = requestAnimationFrame(applyTilt);
    }
  }

  function applyTilt() {
    tiltRAF = null;
    tiltX += (currentX - tiltX) * 0.08;
    tiltY += (currentY - tiltY) * 0.08;
    if (letterPaper) {
      var rotY = tiltX * 6;
      var rotX = -tiltY * 4;
      letterPaper.style.transform = 'perspective(800px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) scale(1.02)';
    }
    if (letter && !letter.classList.contains('hidden')) {
      tiltRAF = requestAnimationFrame(applyTilt);
    }
  }

  document.querySelectorAll('[data-sunflower]').forEach(function (wrap) {
    wrap.addEventListener('click', function () {
      wrap.classList.add('bloom');
      var rect = wrap.getBoundingClientRect();
      var cx = rect.left + rect.width / 2;
      var cy = rect.top + rect.height / 2;
      if (burstContainer) {
        for (var i = 0; i < 8; i++) {
          var angle = (Math.PI * 2 * i) / 8 + Math.random();
          var dist = 40 + Math.random() * 30;
          var tx = Math.cos(angle) * dist;
          var ty = Math.sin(angle) * dist;
          var petal = document.createElement('div');
          petal.className = 'burst-petal';
          petal.style.left = cx + 'px';
          petal.style.top = cy + 'px';
          petal.style.setProperty('--tx', tx + 'px');
          petal.style.setProperty('--ty', ty + 'px');
          burstContainer.appendChild(petal);
          setTimeout(function () {
            petal.remove();
          }, 1300);
        }
      }
      setTimeout(function () {
        wrap.classList.remove('bloom');
      }, 600);

      if (complimentEl) {
        var notes = [
          'Somewhere, a sunflower would choose to face you.',
          'You are softer and stronger than you realise.',
          'If kindness were a colour, you would be golden.',
          'The world is quietly brighter because you are in it.',
          'Even when you cannot see it, you are still growing.'
        ];
        var pick = notes[Math.floor(Math.random() * notes.length)];
        complimentEl.textContent = pick;
      }
    });
  });

  if (cursorGlow) {
    document.addEventListener('mousemove', function (e) {
      cursorGlow.style.left = e.clientX + 'px';
      cursorGlow.style.top = e.clientY + 'px';
    });
    document.addEventListener('mouseleave', function () {
      cursorGlow.style.opacity = '0';
    });
    document.addEventListener('mouseenter', function () {
      cursorGlow.style.opacity = '1';
    });
  }

  if (sendSunshineBtn && sunshineOverlay) {
    sendSunshineBtn.addEventListener('click', function () {
      sunshineOverlay.classList.remove('hidden');
      setTimeout(function () {
        sunshineOverlay.classList.add('hidden');
      }, 2500);
    });
  }

  if (moodWrap && moodMessageEl) {
    var moods = {
      tired: [
        'If all you managed today was to keep breathing, that was already more than enough. You do not have to turn every day into a masterpiece.',
        'Your body is allowed to be tired; your worth is not measured in how much you can carry at once.',
        'Rest is not you giving up. Rest is you quietly choosing to stay.',
        'Even when you slow down, the people who truly love you are still right here.'
      ],
      anxious: [
        'It is okay if your thoughts are a little loud right now. You are not your worries; you are the gentle one walking through them.',
        'You do not have to believe every scary story your mind tells you. You are allowed to pause and breathe.',
        'Right now, in this exact moment, you are safe enough to breathe in and out, one soft breath at a time.',
        'You are not behind. You are not failing. You are simply a human doing their best in a noisy world.'
      ],
      lonely: [
        'Even when the room feels empty, you are still held in more hearts than you know. You have never truly been alone in this world.',
        'Some people think of you more often than they manage to say out loud. You matter in quiet ways you cannot see yet.',
        'The version of you that feels lonely is still worthy of every hug, every soft word, every bit of love.',
        'One day, you will look back at this lonely version of you with so much tenderness and pride.'
      ],
      proud: [
        'Please pause here for a second and really feel it: you have come such a long way. Future-you is already thankful for you.',
        'You are allowed to be proud of yourself for things that seem small to other people.',
        'The way you keep going, even after hard days, is one of the bravest things about you.',
        'Some parts of you that once hurt so much are slowly healing because you kept choosing yourself.'
      ]
    };

    var lastMoodIndex = {};

    function pickMoodLine(key) {
      var arr = moods[key];
      if (!arr || !arr.length) return '';
      if (arr.length === 1) return arr[0];
      var prev = typeof lastMoodIndex[key] === 'number' ? lastMoodIndex[key] : -1;
      var idx;
      do {
        idx = Math.floor(Math.random() * arr.length);
      } while (idx === prev && arr.length > 1);
      lastMoodIndex[key] = idx;
      return arr[idx];
    }

    var buttons = moodWrap.querySelectorAll('.mood-btn');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var mood = btn.getAttribute('data-mood');
        if (moods[mood]) {
          moodMessageEl.textContent = pickMoodLine(mood);
        }
        buttons.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
      });
    });
  }

  function renderMemories() {
    if (!memoryList) return;
    memoryList.innerHTML = '';
    memories.forEach(function (item, index) {
      var li = document.createElement('li');
      li.className = 'memory-item';
      var label = item.date ? (item.date + ' — ' + item.text) : item.text;
      li.textContent = label;
      li.setAttribute('data-index', String(index));
      memoryList.appendChild(li);
    });
  }

  function loadMemories() {
    try {
      var raw = localStorage.getItem('sunflower_memories');
      if (!raw) {
        memories = [];
        return;
      }
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        memories = parsed.map(function (x) {
          if (typeof x === 'string') {
            return { text: x, date: '' };
          }
          if (x && typeof x.text === 'string') {
            return { text: x.text, date: typeof x.date === 'string' ? x.date : '' };
          }
          return null;
        }).filter(function (x) { return x && x.text.trim().length; });
      } else {
        memories = [];
      }
    } catch (e) {
      memories = [];
    }
    renderMemories();
  }

  function saveMemories() {
    try {
      localStorage.setItem('sunflower_memories', JSON.stringify(memories));
    } catch (e) {
      // ignore
    }
  }

  function showRandomMemory() {
    if (!memoryRandom || !memoryRandomText || !memoryRandomDate) return;
    if (!memories.length) {
      memoryRandomText.textContent = 'Your jar is still empty. You can add a tiny good thing whenever you feel ready.';
      memoryRandomDate.textContent = '';
    } else {
      var pick = memories[Math.floor(Math.random() * memories.length)];
      memoryRandomText.textContent = pick.text;
      memoryRandomDate.textContent = pick.date || '';
    }
    memoryRandom.classList.add('visible');
  }

  if (memoryForm && memoryInput && memoryList) {
    loadMemories();
    memoryForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var text = memoryInput.value.trim();
      if (!text) return;
      var now = new Date();
      var dateStr = now.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
      memories.unshift({ text: text, date: dateStr });
      if (memories.length > 50) memories.length = 50;
      memoryInput.value = '';
      saveMemories();
      renderMemories();
    });
  }

  if (memoryJarVisual) {
    var triggerRandom = function () {
      showRandomMemory();
      memoryJarVisual.classList.add('active');
      setTimeout(function () {
        memoryJarVisual.classList.remove('active');
      }, 600);
    };
    memoryJarVisual.addEventListener('click', triggerRandom);
    memoryJarVisual.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerRandom();
      }
    });
  }

  if (copySunshineBtn) {
    copySunshineBtn.addEventListener('click', function () {
      var target = letterPaper || letter;
      var text = target ? target.innerText.trim() : document.body.innerText.trim();
      function onDone() {
        var original = copySunshineBtn.textContent;
        copySunshineBtn.textContent = 'Copied to clipboard';
        copySunshineBtn.disabled = true;
        setTimeout(function () {
          copySunshineBtn.textContent = original;
          copySunshineBtn.disabled = false;
        }, 1800);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(onDone).catch(function () {
          window.prompt('Copy this text:', text);
        });
      } else {
        window.prompt('Copy this text:', text);
      }
    });
  }

  var signatureClicks = 0;
  function attachSignatureSecret() {
    var sig = document.getElementById('signature');
    if (!sig || !secretMessage) return;
    sig.addEventListener('click', function () {
      signatureClicks++;
      if (signatureClicks >= 3) {
        secretMessage.classList.remove('hidden');
      }
    });
  }
  attachSignatureSecret();

  // Try to load letters from an external file so non‑developers can
  // update letters via Excel/Word exports.
  // Priority: letters.json (array of objects), then letters.csv (simple CSV).
  (function loadExternalLetters() {
    // Helper to validate letter objects
    function isValidLetter(obj) {
      return obj && typeof obj === 'object' &&
        typeof obj.greeting === 'string' &&
        Array.isArray(obj.body) &&
        typeof obj.closing === 'string' &&
        typeof obj.signature === 'string';
    }

    // JSON first (best option – easy to generate from many tools)
    fetch('letters.json', { cache: 'no-store' }).then(function (res) {
      if (!res.ok) throw new Error('no letters.json');
      return res.json();
    }).then(function (data) {
      if (Array.isArray(data)) {
        var cleaned = data.filter(isValidLetter);
        if (cleaned.length) {
          activeLetters = cleaned;
        }
      }
    }).catch(function () {
      // Fallback: simple CSV at /letters.csv
      fetch('letters.csv', { cache: 'no-store' }).then(function (res) {
        if (!res.ok) return;
        return res.text();
      }).then(function (text) {
        if (!text) return;
        // Expect header: greeting,body1,body2,body3,closing,signature
        var lines = text.split(/\r?\n/).filter(function (l) { return l.trim().length; });
        if (lines.length <= 1) return;
        var header = lines[0].split(',');
        var letters = [];
        for (var i = 1; i < lines.length; i++) {
          var cols = lines[i].split(',');
          if (!cols.length) continue;
          var greeting = cols[0] || 'Dear you,';
          var bodyParts = cols.slice(1, cols.length - 2).filter(function (s) { return s && s.trim().length; });
          if (!bodyParts.length) continue;
          var closing = cols[cols.length - 2] || 'With warmth and sunflowers,';
          var signature = cols[cols.length - 1] || 'With all the sunshine in the world';
          var letter = {
            greeting: greeting,
            body: bodyParts,
            closing: closing,
            signature: signature
          };
          if (isValidLetter(letter)) {
            letters.push(letter);
          }
        }
        if (letters.length) {
          activeLetters = letters;
        }
      }).catch(function () {
        // If everything fails, stay with built‑in weeklyLetters.
      });
    });
  })();

  document.querySelectorAll('.word-magic[data-word]').forEach(function (word) {
    word.addEventListener('mouseenter', function (e) {
      if (!sparkle) return;
      sparkle.style.left = e.clientX + 'px';
      sparkle.style.top = e.clientY + 'px';
      sparkle.classList.add('visible');
      setTimeout(function () {
        sparkle.classList.remove('visible');
      }, 500);
    });
  });

  if (sunflowersBg) {
    document.addEventListener('mousemove', function (e) {
      var w = window.innerWidth;
      var h = window.innerHeight;
      var x = (e.clientX / w - 0.5) * 12;
      var y = (e.clientY / h - 0.5) * 12;
      sunflowersBg.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
    });
  }

  /* Sunflowers canvas (ultimate-style: outer/inner petals, dark center, seeds) */
  var sunflowersCanvas = document.getElementById('sunflowersCanvas');
  if (sunflowersCanvas) {
    var sctx = sunflowersCanvas.getContext('2d');
    var sW = 0, sH = 0;
    var PI2 = Math.PI * 2;
    var phi = Math.PI * (3 - Math.sqrt(5));

    function sunflowersResize() {
      sunflowersCanvas.width = sunflowersCanvas.offsetWidth;
      sunflowersCanvas.height = sunflowersCanvas.offsetHeight;
      sW = sunflowersCanvas.width;
      sH = sunflowersCanvas.height;
    }
    sunflowersResize();
    window.addEventListener('resize', sunflowersResize);

    function drawOneSunflower(ctx, cx, cy, R, t) {
      var i;
      for (var layer = 3; layer >= 1; layer--) {
        var aura = ctx.createRadialGradient(cx, cy, R * 0.2, cx, cy, R * (1.4 + layer * 0.3));
        aura.addColorStop(0, 'rgba(255,215,50,' + (0.06 / layer) + ')');
        aura.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(cx, cy, R * (1.4 + layer * 0.3), 0, PI2);
        ctx.fillStyle = aura;
        ctx.globalAlpha = 1;
        ctx.fill();
      }
      var rayCount = 20;
      for (i = 0; i < rayCount; i++) {
        var angle = (i / rayCount) * PI2 + t * 0.00018;
        var len = R * (2.2 + Math.sin(t * 0.001 + i * 0.7) * 0.3);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.globalAlpha = 0.025 + Math.sin(t * 0.0008 + i) * 0.01;
        ctx.beginPath();
        ctx.moveTo(-len * 0.06, 0);
        ctx.lineTo(len * 0.06, 0);
        ctx.lineTo(0, -len);
        ctx.closePath();
        var rg = ctx.createLinearGradient(0, 0, 0, -len);
        rg.addColorStop(0, '#FFD740');
        rg.addColorStop(1, 'transparent');
        ctx.fillStyle = rg;
        ctx.fill();
        ctx.restore();
      }
      var op = 18;
      for (i = 0; i < op; i++) {
        var a = (i / op) * PI2 + t * 0.0002;
        var px = cx + Math.cos(a) * R * 0.78;
        var py = cy + Math.sin(a) * R * 0.78;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(a + Math.PI / 2);
        var breathe = Math.sin(t * 0.0009 + i * 0.35) * 2;
        var pw = R * 0.24 + breathe;
        var ph = R * 0.56 + breathe;
        ctx.globalAlpha = 0.82 + Math.sin(t * 0.0007 + i) * 0.1;
        ctx.beginPath();
        ctx.ellipse(0, 0, pw / 2, ph / 2, 0, 0, PI2);
        var pg = ctx.createLinearGradient(0, -ph / 2, 0, ph / 2);
        pg.addColorStop(0, '#FFF176');
        pg.addColorStop(0.4, '#FFD740');
        pg.addColorStop(0.8, '#F5A000');
        pg.addColorStop(1, 'rgba(200,100,0,.15)');
        ctx.fillStyle = pg;
        ctx.fill();
        ctx.restore();
      }
      var ip = 12;
      for (i = 0; i < ip; i++) {
        var ai = (i / ip) * PI2 - t * 0.00025 + 0.26;
        var pix = cx + Math.cos(ai) * R * 0.55;
        var piy = cy + Math.sin(ai) * R * 0.55;
        ctx.save();
        ctx.translate(pix, piy);
        ctx.rotate(ai + Math.PI / 2);
        ctx.globalAlpha = 0.65;
        ctx.beginPath();
        ctx.ellipse(0, 0, R * 0.1, R * 0.28, 0, 0, PI2);
        var ig = ctx.createLinearGradient(0, -R * 0.28, 0, R * 0.28);
        ig.addColorStop(0, '#FFE840');
        ig.addColorStop(1, 'rgba(200,120,0,.1)');
        ctx.fillStyle = ig;
        ctx.fill();
        ctx.restore();
      }
      var dr = R * 0.3;
      var diskGrad = ctx.createRadialGradient(cx - dr * 0.2, cy - dr * 0.2, 0, cx, cy, dr);
      diskGrad.addColorStop(0, '#1A0500');
      diskGrad.addColorStop(0.35, '#4A2000');
      diskGrad.addColorStop(0.7, '#7A3C10');
      diskGrad.addColorStop(1, 'rgba(61,20,0,.4)');
      ctx.beginPath();
      ctx.arc(cx, cy, dr, 0, PI2);
      ctx.globalAlpha = 1;
      ctx.fillStyle = diskGrad;
      ctx.fill();
      var seedN = Math.floor(dr * dr / 6);
      for (i = 0; i < seedN; i++) {
        var sr = Math.sqrt(i / seedN) * dr * 0.88;
        var sa = i * phi + t * 0.0003;
        var sx = cx + Math.cos(sa) * sr;
        var sy = cy + Math.sin(sa) * sr;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.2, 0, PI2);
        ctx.globalAlpha = 0.5 + 0.3 * (i / seedN);
        var b = 60 + 40 * (i / seedN);
        ctx.fillStyle = 'rgb(' + (b | 0) + ',' + ((b * 0.4) | 0) + ',0)';
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      var rim = ctx.createRadialGradient(cx, cy, dr * 0.85, cx, cy, dr * 1.08);
      rim.addColorStop(0, 'transparent');
      rim.addColorStop(1, 'rgba(255,200,60,' + (0.12 + Math.sin(t * 0.001) * 0.04) + ')');
      ctx.beginPath();
      ctx.arc(cx, cy, dr * 1.08, 0, PI2);
      ctx.fillStyle = rim;
      ctx.fill();
    }

    var sunflowerPositions = [
      [0.05, 0.18, 0.065],
      [0.22, 0.10, 0.07],
      [0.82, 0.14, 0.065],
      [0.96, 0.22, 0.06],
      [0.50, 0.06, 0.08],
      [0.12, 0.82, 0.065],
      [0.88, 0.88, 0.06]
    ];

    function sunflowersLoop(ts) {
      if (!sctx || sW <= 0 || sH <= 0) {
        requestAnimationFrame(sunflowersLoop);
        return;
      }
      sctx.clearRect(0, 0, sW, sH);
      var base = Math.min(sW, sH);
      for (var p = 0; p < sunflowerPositions.length; p++) {
        var pos = sunflowerPositions[p];
        var cx = pos[0] * sW;
        var cy = pos[1] * sH;
        var scale = pos[2] || 0.065;
        var R = base * scale;
        drawOneSunflower(sctx, cx, cy, R, ts);
      }
      requestAnimationFrame(sunflowersLoop);
    }
    requestAnimationFrame(sunflowersLoop);
  }

  if (openBtn) openBtn.addEventListener('click', openLetter);
  if (replayBtn) replayBtn.addEventListener('click', replayLetter);

  setLetterDate();
})();
