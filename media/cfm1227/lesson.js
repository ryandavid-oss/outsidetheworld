(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const body = document.body;
  const teacher = body.classList.contains('teacher');
  const stage = $('stage');
  const menu = $('menu');
  const steps = chapters.flatMap((chapter, part) =>
    (teacher ? [{ kind:'notes' }] : chapter.steps).map((step, i) =>
      ({ ...step, part, hash:chapter.id + (i ? '-' + (i + 1) : '') })));
  const start = part => steps.findIndex(s => s.part === part);
  const currentHash = () => Math.max(0, steps.findIndex(s => '#' + s.hash === location.hash));
  const strokes = {
    list:'M3 5h3m4 0h11M3 12h3m4 0h11M3 19h3m4 0h11',
    back:'M20 12H4m7-7-7 7 7 7', forward:'M4 12h16m-7-7 7 7-7 7',
    book:'M12 6C9 4 5 4 2 5v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1v14',
    expand:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',
    shrink:'M4 9h5V4m11 5h-5V4M9 20v-5H4m11 5v-5h5',
    art:'M3 4h18v16H3z M3 17l5-4 3 2 5-6 5 6M8 9h.1',
    show:'M2 12Q12-3 22 12Q12 27 2 12M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
    tv:'M2 4h20v13H2zM8 21h8m-4-4v4',
    print:'M6 7V3h12v4M6 17H2V8h20v9h-4M6 14h12v7H6zM18 11h.5',
    close:'M5 5l14 14M19 5 5 19'
  };
  function icon(key) {
    return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+strokes[key]+'"/></svg>';
  }
  document.querySelectorAll('[data-icon]').forEach(el => el.insertAdjacentHTML('afterbegin', icon(el.dataset.icon)));

  const pictures = new Map();
  chapters.forEach((ch, part) => {
    if (!pictures.has(ch.art)) {
      const img = part === 0 ? $('painting').firstElementChild : new Image();
      if (part) {
        img.src = 'media/cfm1227/' + ch.art + '.webp';
        img.hidden = true;
        $('painting').append(img);
      }
      img.alt = ch.alt;
      pictures.set(ch.art, img);
    }
    for (const id of ['trail', 'chapters']) {
      const link = document.createElement('button');
      link.dataset.part = part;
      link.title = ch.title;
      link.setAttribute('aria-label', (part + 1) + '. ' + ch.title);
      if (id === 'chapters') {
        link.innerHTML = '<span>0' + (part + 1) + '</span><strong>' + ch.title + '</strong>' +
          (teacher ? '<small>' + ch.time + ' min</small>' : icon('forward'));
      }
      link.addEventListener('click', () => {
        if (menu.open) menu.close();
        go(start(part));
      });
      $(id).append(link);
    }
  });

  let index = currentHash(), extra = null;
  let sheets = [], page = 0, size = 1;
  const step = () => extra || steps[index];
  const part = () => chapters[steps[index].part];
  const linkTo = (path, from, to=from) => 'https://www.churchofjesuschrist.org/study/scriptures/' +
    path + '?lang=eng&amp;id=p' + from + (to > from ? '-p' + to : '') + '#p' + from;
  function readButton(key, optional=false) {
    return '<button class="reference" data-open="' + key + '">' + icon('book') +
      (optional ? 'Also read ' : '') + readings[key][0] + '</button>';
  }
  function scene(s) {
    const label = s.kind === 'opening' ? 'Come, Follow Me <b>✦</b> December 27, 2026' : s.label;
    const info = s.gloss ? '<p class="gloss">' + s.gloss + '</p>' : '';
    const foot = s.foot ? '<p class="foot">' + s.foot + '</p>' : '';
    return '<div class="copy ' + s.kind + '">' +
      (label ? '<p class="label">' + label + '</p>' : '') +
      '<h1>' + s.text + '</h1>' + info + foot +
      (s.ref ? readButton(s.ref) : '') + (s.extra ? readButton(s.extra, true) : '') + '</div>';
  }
  function reading(s) {
    const [ref, path, verses, from] = readings[s.read];
    return '<section class="reader"><header><div><p class="label">Read together</p>' +
      '<h1><a title="Open this passage on the Church website" target="_blank" rel="noopener" href="' +
      linkTo(path,from,from + verses.length - 1) + '">' + ref + '</a></h1></div>' +
      '<div class="sizes"><button data-size="-1" aria-label="Smaller scripture text">A−</button>' +
      '<button data-size="1" aria-label="Larger scripture text">A+</button></div></header>' +
      '<div class="pageBox"><div id="words"></div></div><footer><span id="location"></span>' +
      (extra ? '<button id="backToLesson">Return to lesson ×</button>' :
        s.extra ? readButton(s.extra,true) : '<span>King James Version</span>') + '</footer></section>';
  }
  function notes() {
    const ch = part();
    const refs = new Set(ch.steps.flatMap(s => [s.read,s.extra,s.ref]).filter(Boolean));
    const sources = [...refs].map(key => {
      const [name,path,vs,from] = readings[key];
      return '<a href="' + linkTo(path,from,from+vs.length-1) + '" target="_blank" rel="noopener">' + name + '</a>';
    });
    if (ch.id === 'mercy') sources.push(
      '<a href="https://billmounce.com/greek-dictionary/hamartano" target="_blank" rel="noopener">hamartanō</a>',
      '<a href="https://billmounce.com/greek-dictionary/katallage" target="_blank" rel="noopener">katallagē</a>');
    return '<section class="notes"><header><p class="label">Teaching notes &nbsp; / &nbsp; ' + ch.time +
      ' min</p><h1>' + ch.title + '</h1><div class="sources">' + sources.join('') +
      '</div></header><div class="pageBox"><div id="words"></div></div>' +
      '<footer><span id="location"></span></footer></section>';
  }

  // Measure actual lines after fonts load. Keep a whole verse or teacher cue
  // together when possible, splitting at a word only if it exceeds a full page.
  function blocks() {
    if (teacher) return part().notes;
    const [, , verses, first] = readings[step().read];
    return verses.map((text,i) => [first + i, text]);
  }
  function paginate() {
    const words = $('words'), box = words.parentElement;
    words.replaceChildren();
    const over = () => words.offsetHeight > box.clientHeight - 2;
    const groups = [];
    let firstWord = 0, offset = 0;
    function save() {
      if (!words.childElementCount) return;
      groups.push({html:words.innerHTML, firstWord});
      words.replaceChildren();
      firstWord = offset;
    }
    for (const [label, text] of blocks()) {
      const para = document.createElement('p');
      para.className = teacher ? label : 'verse';
      const lead = teacher ? '' : '<span class="number">' + label + '</span>';
      const mark = step().highlight;
      para.innerHTML = lead + (mark ? text.replace(mark, '<em>'+mark+'</em>') : text);
      const parts = text.replace(/<\/?em>/g,'').split(' ');
      words.append(para);
      if (over() && words.childElementCount > 1) {
        para.remove();
        save();
        words.append(para);
      }
      if (!over()) { offset += parts.length; continue; }
      let at = 0;
      while (at < parts.length) {
        let lo = at + 1, hi = parts.length;
        const fragment = n => (at ? '' : lead) + parts.slice(at,n).join(' ');
        while (lo < hi) {
          const pivot = Math.ceil((lo + hi) / 2);
          para.innerHTML = fragment(pivot);
          if (over()) hi = pivot - 1;
          else lo = pivot;
        }
        para.innerHTML = fragment(lo);
        offset += lo - at;
        at = lo;
        if (at < parts.length) { save(); words.append(para); }
      }
    }
    save();
    return groups;
  }

  function showPage(n) {
    page = Math.max(0,Math.min(n,sheets.length - 1));
    if (sheets.length) {
      $('words').innerHTML = sheets[page].html;
      $('location').textContent = sheets.length > 1 ? 'Page ' + (page+1) + ' of ' + sheets.length : '';
    }
    $('prev').disabled = !extra && index === 0 && page === 0;
    $('next').disabled = !extra && index === steps.length - 1 && page >= sheets.length - 1;
    const toLesson = extra && page === sheets.length - 1;
    $('next').title = toLesson ? 'Return to lesson' : 'Next (→)';
    $('prev').title = extra && page === 0 ? 'Return to lesson' : 'Previous (←)';
    $('announce').textContent = stage.innerText;
  }
  function fit(restoreWord=0) {
    if ($('words')) {
      sheets = paginate();
      let resume = sheets.length - 1;
      while (resume > 0 && sheets[resume].firstWord > restoreWord) resume--;
      showPage(resume);
    } else {
      const copy = stage.firstElementChild;
      const heading = copy.querySelector('h1');
      heading.style.fontSize = '';
      let px = parseFloat(getComputedStyle(heading).fontSize);
      while ((copy.offsetHeight > stage.clientHeight || heading.scrollWidth > heading.clientWidth + 1) && px > 18) {
        px -= 1;
        heading.style.fontSize = px + 'px';
      }
      sheets = [];
      showPage(0);
    }
  }
  function display(last=false, restoreWord=0) {
    const s = step(), ch = part();
    body.dataset.art = ch.art;
    body.dataset.mode = s.read ? 'reading' : s.kind;
    for (const [key,img] of pictures) img.hidden = key !== ch.art;
    for (const b of document.querySelectorAll('[data-part]')) {
      if (Number(b.dataset.part) === steps[index].part) b.setAttribute('aria-current','step');
      else b.removeAttribute('aria-current');
    }
    const url = (teacher ? 'cfm1227-otw.html#' : 'cfm1227-teacher.html#') + ch.id;
    $('companion').href = url;
    if (teacher) $('openLesson').href = url;
    stage.innerHTML = teacher ? notes() : s.read ? reading(s) : scene(s);
    if (s.read) {
      stage.style.setProperty('--scale', [0.84,1,1.2][size]);
      for (const b of document.querySelectorAll('[data-size]')) {
        const target = size + Number(b.dataset.size);
        b.disabled = target < 0 || target > 2;
      }
    }
    fit(last ? Infinity : restoreWord);
  }
  function go(target, last=false) {
    if (target < 0 || target >= steps.length) return;
    index = target;
    extra = null;
    picture(false);
    if (location.hash !== '#' + steps[index].hash) {
      history.replaceState(null, '', '#' + steps[index].hash);
    }
    display(last);
    stage.focus({preventScroll:true});
  }
  function closeReading() {
    const returnWord = extra.returnWord;
    extra = null;
    display(false,returnWord);
    stage.focus({preventScroll:true});
  }
  function move(direction) {
    if (body.classList.contains('art-only')) picture(false);
    const next = page + direction;
    if (next >= 0 && next < sheets.length) showPage(next);
    else if (extra) closeReading();
    else go(index+direction, direction < 0);
  }
  function resizeText(delta) {
    if (!step().read) return;
    size = Math.max(0, Math.min(2, size + delta));
    display(false, sheets[page]?.firstWord);
  }
  function openMenu() {
    if (menu.open) return;
    picture(false);
    menu.showModal();
    menu.querySelector('[aria-current]').focus({preventScroll:true});
  }
  function picture(on) {
    if (teacher) return;
    body.classList.toggle('art-only', on);
    $('restore').hidden = !on && !body.classList.contains('quiet');
    if (on) $('restore').focus({preventScroll:true});
  }
  function quiet(on) {
    if (teacher) return;
    picture(false);
    body.classList.toggle('quiet', on);
    $('restore').hidden = !on;
    stage.focus({preventScroll:true});
  }
  function restore() { picture(false); quiet(false); }
  function fullscreenLabel() {
    const full = document.fullscreenElement || document.webkitFullscreenElement;
    const btn = $('screen'), title = full ? 'Exit fullscreen' : 'Fullscreen';
    btn.innerHTML = icon(full ? 'shrink':'expand') + '<span>' + title + '</span>';
    btn.setAttribute('aria-label',title);
    btn.title = title + ' (F)';
  }
  async function toggleScreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (document.webkitFullscreenElement) document.webkitExitFullscreen();
      else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
      else if (document.documentElement.webkitRequestFullscreen) document.documentElement.webkitRequestFullscreen();
      else quiet(true);
    } catch { quiet(true); }
  }
  $('contents').onclick = openMenu;
  $('closeMenu').onclick = () => menu.close();
  $('next').onclick = () => move(1);
  $('prev').onclick = () => move(-1);
  $('restore').onclick = restore;
  if (!teacher) {
    $('screen').onclick = toggleScreen;
    if (!document.documentElement.requestFullscreen && !document.documentElement.webkitRequestFullscreen) $('screen').hidden = true;
    $('art').onclick = () => picture(true);
    $('hideControls').onclick = () => { menu.close(); quiet(true); };
    document.addEventListener('fullscreenchange', fullscreenLabel);
    document.addEventListener('webkitfullscreenchange', fullscreenLabel);
    $('painting').addEventListener('click', () => { if (body.classList.contains('art-only')) restore(); });
  }
  stage.addEventListener('click', event => {
    const btn = event.target.closest('button');
    if (!btn) return;
    if (btn.dataset.open) {
      if (steps[index + 1]?.read === btn.dataset.open) {
        go(index + 1);
        return;
      }
      extra = {read:btn.dataset.open, returnWord:sheets[page]?.firstWord || 0};
      display();
      stage.focus({preventScroll:true});
    } else if (btn.dataset.size) {
      resizeText(Number(btn.dataset.size));
    } else if (btn.id === 'backToLesson') closeReading();
  });

  document.addEventListener('keydown', event => {
    if (event.ctrlKey || event.altKey || event.metaKey || event.isComposing) return;
    const key = event.key.toLowerCase();
    if (menu.open) {
      const links = [...$('chapters').children], where = links.indexOf(document.activeElement);
      if (key === 'm') menu.close();
      else if (/^[1-7]$/.test(key)) links[Number(key)-1].click();
      else if (key.startsWith('arrow')) {
        const delta = ['arrowright','arrowdown'].includes(key) ? 1 : -1;
        links[(where + delta + links.length) % links.length].focus({preventScroll:true});
      } else return;
      event.preventDefault();
      return;
    }
    if (key === ' ' && event.target.closest('button,a')) return;
    if (event.repeat && key !== '+' && key !== '-') return;
    if (['arrowright','arrowdown','pagedown',' '].includes(key)) move(event.shiftKey ? -1 : 1);
    else if (['arrowleft','arrowup','pageup'].includes(key)) move(-1);
    else if (key === 'home') go(0);
    else if (key === 'end') go(steps.length-1,true);
    else if (/^[1-7]$/.test(key)) go(start(Number(key) - 1));
    else if (key === 'm') openMenu();
    else if (key === 'escape') {
      if (body.classList.contains('art-only')) picture(false);
      else if (extra) closeReading();
      else restore();
    } else if (key === 'h') quiet(!body.classList.contains('quiet'));
    else if (key === 'i') picture(!body.classList.contains('art-only'));
    else if (key === 'f' && !teacher) toggleScreen();
    else if (key === '+' || key === '=') resizeText(1);
    else if (key === '-') resizeText(-1);
    else return;
    event.preventDefault();
  });
  window.addEventListener('hashchange', () => go(currentHash()));
  const refit = () => fit(sheets[page]?.firstWord);
  window.addEventListener('resize',refit);
  display();
  document.fonts.ready.then(refit);
})();
