/* ------------------------------------------------------------------
   Portfolio — Kayo Itakura
   works / snapshots の描画、スクロール演出、ホバー再生
------------------------------------------------------------------ */

(function () {
  'use strict';

  var CORNERS = '<i class="corner tl"></i><i class="corner tr"></i><i class="corner bl"></i><i class="corner br"></i>';

  /* ----------------------------------------------------------------
     スクロールで要素を出現させる
     IntersectionObserver が動く環境でだけ隠す（動かなければそのまま表示）
  ---------------------------------------------------------------- */

  var obs = null;

  function initReveal() {
    if (typeof IntersectionObserver !== 'function') return;

    obs = new IntersectionObserver(function (entries) {
      document.documentElement.classList.add('js-reveal');
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        obs.unobserve(en.target);
      });
    }, { threshold: 0.12 });

    bindReveal();

    // 保険：1.5秒たっても動いていなければ演出をやめて全部表示する
    setTimeout(function () {
      if (!document.documentElement.classList.contains('js-reveal')) {
        obs.disconnect();
        obs = null;
      }
    }, 1500);
  }

  function bindReveal() {
    if (!obs) return;
    var els = document.querySelectorAll('[data-reveal]:not(.is-in)');
    for (var i = 0; i < els.length; i++) obs.observe(els[i]);
  }

  /* ----------------------------------------------------------------
     サムネイルのホバー再生
     イベント委譲なので、あとから描画した要素にも効く
  ---------------------------------------------------------------- */

  function initHoverVideo() {
    document.addEventListener('mouseover', function (ev) {
      var box = ev.target.closest && ev.target.closest('.thumb');
      if (!box || box.contains(ev.relatedTarget)) return;

      var v = box.querySelector('video');
      if (!v || v.dataset.failed) return;

      v.dataset.want = '1';

      if (!v.src) {
        v.addEventListener('error', function () {
          v.dataset.failed = '1';
          v.style.opacity = '0';
          var badge = box.querySelector('.badge');
          if (badge) badge.style.display = 'none';
        }, { once: true });

        v.addEventListener('playing', function () {
          if (v.dataset.want === '1') v.style.opacity = '1';
        });

        v.src = v.dataset.src;
        v.load();
      }

      if (v.readyState >= 2) v.style.opacity = '1';
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    }, true);

    document.addEventListener('mouseout', function (ev) {
      var box = ev.target.closest && ev.target.closest('.thumb');
      if (!box || box.contains(ev.relatedTarget)) return;

      var v = box.querySelector('video');
      if (!v) return;

      v.dataset.want = '0';
      v.style.opacity = '0';
      v.pause();
      if (v.src && !v.dataset.failed) v.currentTime = 0;
    }, true);
  }

  /* ----------------------------------------------------------------
     トップページ：Work 一覧
  ---------------------------------------------------------------- */

  // 種別と区分（ここに並べた順がフィルタの並び順。data.js の type / status と同じ綴りにする）
  var TYPES = ['Webサイト', 'LP', 'バナー', 'POP', 'Graphic'];
  var CATS = ['クライアントワーク', '課題・トレース', '架空', 'QUADRAT'];
  var filt = { type: '', cat: '' };

  // 種別は複数にまたがる作品がある（types: ['POP', 'バナー'] など）。なければ type だけを見る
  function hasType(w, t) {
    return (w.types || [w.type]).indexOf(t) >= 0;
  }

  function matches(w) {
    return (!filt.type || hasType(w, filt.type)) && (!filt.cat || w.status === filt.cat);
  }

  // 一覧の並び順：代表作 → 区分ごと（各グループ内は WORK_LIST の順）
  function groupsOf(list) {
    var groups = [{ label: '代表作', big: true, items: list.filter(function (w) { return w.featured; }) }];
    CATS.forEach(function (c) {
      groups.push({ label: c, big: false, items: list.filter(function (w) { return !w.featured && w.status === c; }) });
    });
    return groups.filter(function (g) { return g.items.length; });
  }

  // 絞り込みに関係なく、全作品を一覧と同じ順に並べた配列（詳細の番号と BACK / NEXT で使う）
  function workOrder() {
    return groupsOf(WORK_LIST.filter(function (w) { return !w.href; })).reduce(function (acc, g) { return acc.concat(g.items); }, []);
  }

  // フィルタの状態を URL（?type=…&cat=…）と同期する
  function qparam(k) {
    var m = location.search.match(new RegExp('[?&]' + k + '=([^&#]*)'));
    if (!m) return '';
    try { return decodeURIComponent(m[1].replace(/\+/g, ' ')); } catch (e) { return ''; }
  }

  function readFilter() {
    var t = qparam('type'), c = qparam('cat');
    filt.type = TYPES.indexOf(t) >= 0 ? t : '';
    filt.cat = CATS.indexOf(c) >= 0 ? c : '';
  }

  function writeFilter() {
    var q = [];
    if (filt.type) q.push('type=' + encodeURIComponent(filt.type));
    if (filt.cat) q.push('cat=' + encodeURIComponent(filt.cat));
    if (window.history && history.replaceState) {
      try { history.replaceState(null, '', location.pathname + (q.length ? '?' + q.join('&') : '') + location.hash); } catch (e) {}
    }
  }

  // そのチップを押したとき何件出るか（もう一方の軸の選択は生かす）
  function countFor(axis, v) {
    return WORK_LIST.filter(function (w) {
      var other = axis === 'type' ? (!filt.cat || w.status === filt.cat) : (!filt.type || hasType(w, filt.type));
      var own = !v || (axis === 'type' ? hasType(w, v) : w.status === v);
      return other && own;
    }).length;
  }

  function renderFilter() {
    var mount = document.getElementById('js-filter');
    if (!mount) return;

    function chip(axis, v, label, cur) {
      var n = countFor(axis, v);
      var on = cur === v;
      return '<button type="button" class="wf-chip tag tag-outline" data-axis="' + axis + '" data-val="' + v + '"' +
        ' aria-pressed="' + (on ? 'true' : 'false') + '"' + (n === 0 && !on ? ' disabled' : '') + '>' +
        label + '<small>' + n + '</small></button>';
    }

    function line(axis, title, vals, cur) {
      return '<div class="wf-row"><h6>' + title + '</h6><div class="wf-chips">' +
        chip(axis, '', 'すべて', cur) +
        vals.map(function (v) { return chip(axis, v, v, cur); }).join('') +
        '</div></div>';
    }

    mount.innerHTML = line('type', '種別', TYPES, filt.type) + line('cat', '区分', CATS, filt.cat);
  }

  function initFilter() {
    var mount = document.getElementById('js-filter');
    if (!mount) return;
    readFilter();
    renderFilter();
    mount.addEventListener('click', function (ev) {
      var b = ev.target.closest && ev.target.closest('.wf-chip');
      if (!b || b.disabled) return;
      var axis = b.getAttribute('data-axis');
      var v = b.getAttribute('data-val');
      var key = axis === 'type' ? 'type' : 'cat';
      filt[key] = filt[key] === v ? '' : v;   // もう一度押すと解除
      renderFilter();
      renderWorks();
      writeFilter();
    });
  }

  function pad2(n) { return ('0' + n).slice(-2); }

  var ARROW = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';

  // 区分ごとのグループを、一覧の行にする（WORK ページとトップで共通）
  function listHTML(groups, numOf) {
    return groups.map(function (g) {
      return '' +
        '<section class="wl-group">' +
          '<div class="wl-head"><h3>' + g.label + '</h3><span>' + pad2(g.items.length) + '</span></div>' +
          g.items.map(function (w) {
            return '' +
              '<a class="wl-row' + (g.big ? ' is-lg' : '') + '" href="' + (w.href || 'work.html?w=' + w.slug) + '" data-reveal="up">' +
                '<span class="wl-num">' + (numOf(w.slug) ? pad2(numOf(w.slug)) : '—') + '</span>' +
                '<span class="blueprint wl-thumb">' + CORNERS +
                  '<img src="' + w.thumb + '" alt="' + w.title + '" loading="lazy">' +
                  // 四角い矢印。PCはホバーで伸びて文字が出る。スマホは最初から文字を出す
                  '<span class="wl-go" aria-hidden="true"><span class="wl-go-t"><span>View more</span></span><span class="wl-go-a">' + ARROW + '</span></span>' +
                '</span>' +
                '<span class="wl-body">' +
                  '<b class="wl-title">' + w.title + '</b>' +
                  '<span class="wl-sum">' + w.summary + '</span>' +
                  // 制作範囲と使用ツール（scope を書いた作品＝サイト・LPだけに出る）
                  (w.scope ? '<span class="wl-meta">' +
                    '<span><i>制作範囲</i><span class="wl-scope">' + w.scope.replace(/・/g, '・<wbr>') + '</span></span>' +
                    '<span><i>使用ツール</i>' + w.tools + '</span>' +
                  '</span>' : '') +
                  '<span class="wl-tags">' +
                    '<span class="tag tag-outline">' + w.status + '</span>' +
                    '<span class="tag tag-outline">' + w.type + '</span>' +
                  '</span>' +
                '</span>' +
              '</a>';
          }).join('') +
        '</section>';
    }).join('');
  }

  function renderWorks() {
    var mount = document.getElementById('js-works');
    if (!mount) return;

    var order = workOrder();
    var shown = WORK_LIST.filter(matches);

    var count = document.getElementById('js-count');
    if (count) {
      count.textContent = (filt.type || filt.cat)
        ? pad2(shown.length) + ' / ' + pad2(WORK_LIST.length) + ' projects'
        : pad2(WORK_LIST.length) + ' projects';
    }

    function numOf(slug) {
      for (var i = 0; i < order.length; i++) if (order[i].slug === slug) return i + 1;
      return 0;
    }

    if (!shown.length) {
      mount.innerHTML = '<p class="wl-empty">この組み合わせの作品は、まだありません。</p>';
      return;
    }

    mount.innerHTML = listHTML(groupsOf(shown), numOf);

    bindReveal();
  }

  /* ----------------------------------------------------------------
     Work 詳細（work.html?w=slug。旧 ?w=01 形式も読み替える）
  ---------------------------------------------------------------- */

  /* ----------------------------------------------------------------
     HOME：代表作と、種別への入口
  ---------------------------------------------------------------- */

  function renderFeatured() {
    var mount = document.getElementById('js-featured');
    if (!mount) return;

    var order = workOrder();

    function numOf(slug) {
      for (var i = 0; i < order.length; i++) if (order[i].slug === slug) return i + 1;
      return 0;
    }

    // 代表作のあとに、区分ごとの作品も並べる（グラフィックなど別ページの作品も含む）
    mount.innerHTML = listHTML(groupsOf(WORK_LIST), numOf);

    bindReveal();
  }

  function renderTypes() {
    var mount = document.getElementById('js-types');
    if (!mount) return;
    mount.innerHTML = TYPES.map(function (t) {
      var n = WORK_LIST.filter(function (w) { return hasType(w, t); }).length;
      return '<a class="tag tag-outline wt-link" href="works.html?type=' + encodeURIComponent(t) + '">' + t + '<small>' + n + '</small></a>';
    }).join('');
  }

  /* ----------------------------------------------------------------
     ナビ：WORK のサブメニュー（PCはホバー、タッチ端末は1回目のタップで開く）
  ---------------------------------------------------------------- */

  function initNav() {
    var subs = document.querySelectorAll('.nav-sub');
    if (!subs.length) return;
    var touch = window.matchMedia && window.matchMedia('(hover: none)').matches;

    for (var i = 0; i < subs.length; i++) {
      (function (sub) {
        var link = sub.firstElementChild;
        if (touch && link) {
          link.addEventListener('click', function (ev) {
            if (!sub.classList.contains('is-open')) {
              ev.preventDefault();
              sub.classList.add('is-open');
            }
          });
        }
        document.addEventListener('click', function (ev) {
          if (!sub.contains(ev.target)) sub.classList.remove('is-open');
        });
        document.addEventListener('keydown', function (ev) {
          if (ev.key === 'Escape') sub.classList.remove('is-open');
        });
      })(subs[i]);
    }
  }

  function row(label, lead, sub) {
    return '' +
      '<div class="det-row">' +
        '<h6>' + label + '</h6>' +
        '<div>' +
          '<div class="lede">' + lead + '</div>' +
          '<p>' + sub + '</p>' +
        '</div>' +
      '</div>';
  }

  // 見出しの記号（A, B, C…）。その作品にあるセクションだけを順に数える
  function secL(w, name) {
    var has = {
      dp: !!(w.designPoints && w.designPoints.length),
      slides: !!w.slides,
      live: !!w.url,
      full: !w.url && !w.hideFull && !!(w.pcFull || w.spFull),
      update: !!w.update,
      history: !!(w.history && w.history.length)
    };
    var seq = ['dp', 'slides', 'live', 'full', 'update', 'history'];
    var n = 2;
    for (var i = 0; i < seq.length; i++) {
      if (seq[i] === name) return 'ABCDEFGH'.charAt(n);
      if (has[seq[i]]) n++;
    }
    return '';
  }

  // 発表資料などのスライド（slides: { note, count, src: 'assets/xxx-{n}.webp' }）。横にめくって見る
  function slidesView(w) {
    var d = w.slides;
    if (!d) return '';
    var imgs = '';
    for (var i = 1; i <= d.count; i++) {
      imgs += '<img src="' + d.src.replace('{n}', pad2(i)) + '" alt="' + (d.title || 'スライド') + ' ' + i + '枚目"' +
        (i > 1 ? ' loading="lazy"' : '') + ' draggable="false">';
    }
    return '' +
      '<section class="det-sec deck">' +
        '<div class="det-sec-head"><span>' + secL(w, 'slides') + '</span><h2>' + (d.title || 'スライド') + '</h2></div>' +
        (d.note ? '<p class="det-notice" style="margin-bottom:24px">' + d.note + '</p>' : '') +
        '<div class="blueprint deck-frame">' + CORNERS +
          '<div class="deck-track" tabindex="0" aria-label="' + (d.title || 'スライド') + '（左右にめくれます）">' + imgs + '</div>' +
        '</div>' +
        '<div class="deck-foot">' +
          '<button type="button" class="btn btn-secondary deck-prev" aria-label="前のスライド">←</button>' +
          '<span class="deck-count"><b>01</b> / ' + pad2(d.count) + '</span>' +
          '<button type="button" class="btn btn-secondary deck-next" aria-label="次のスライド">→</button>' +
          '<span class="deck-hint">スワイプ、または矢印でめくれます</span>' +
        '</div>' +
      '</section>';
  }

  function bindDeck() {
    var decks = document.querySelectorAll('.deck');
    Array.prototype.forEach.call(decks, function (deck) {
      var track = deck.querySelector('.deck-track');
      var count = deck.querySelector('.deck-count b');
      var total = track.children.length;
      var smooth = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      function cur() { return Math.round(track.scrollLeft / Math.max(1, track.clientWidth)); }
      function go(i) {
        i = Math.max(0, Math.min(total - 1, i));
        track.scrollTo({ left: i * track.clientWidth, behavior: smooth ? 'smooth' : 'auto' });
      }
      deck.querySelector('.deck-prev').addEventListener('click', function () { go(cur() - 1); });
      deck.querySelector('.deck-next').addEventListener('click', function () { go(cur() + 1); });
      track.addEventListener('scroll', function () { count.textContent = pad2(cur() + 1); }, { passive: true });
      track.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { e.preventDefault(); go(cur() + 1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(cur() - 1); }
      });
    });
  }

  // 公開URLがある作品は、静止画ではなく公開中のサイトをそのまま埋め込む
  function liveView(w) {
    if (!w.url) return '';
    var L = secL(w, 'live');

    return '' +
      '<section class="full live">' +
        '<div class="det-sec-head"><span>' + L + '</span><h2>公開中のサイト</h2></div>' +
        '<div class="blueprint play-frame">' + CORNERS +
          '<iframe src="' + w.url + '" title="' + w.title + '" loading="lazy"></iframe>' +
        '</div>' +
        '<div class="play-foot">' +
          '<a class="btn btn-secondary" href="' + w.url + '" target="_blank" rel="noopener">別タブで開く</a>' +
          '<span>枠内をスクロールすると全体を確認できます</span>' +
        '</div>' +
      '</section>';
  }

  function fullView(w) {
    if (w.url || w.hideFull || (!w.pcFull && !w.spFull)) return '';
    var L = secL(w, 'full');

    var pc = w.pcFull
      ? '<figure>' +
          '<div class="blueprint">' + CORNERS +
            '<div class="scroller"><img src="' + w.pcFull + '" alt="PC全ページ" loading="lazy"></div>' +
          '</div>' +
          '<figcaption><span class="tag tag-outline">PC</span><span>枠内をスクロールすると全体を確認できます</span></figcaption>' +
        '</figure>'
      : '';

    var sp = w.spFull
      ? '<figure>' +
          '<div class="blueprint">' + CORNERS +
            '<div class="scroller"><img src="' + w.spFull + '" alt="SP全ページ" loading="lazy"></div>' +
          '</div>' +
          '<figcaption><span class="tag tag-outline">SP</span><span>スマートフォン表示</span></figcaption>' +
        '</figure>'
      : '';

    return '' +
      '<section class="full">' +
        '<div class="det-sec-head"><span>' + L + '</span><h2>全ページ</h2></div>' +
        '<div class="full-grid' + (pc && sp ? '' : ' single') + '">' + pc + sp + '</div>' +
      '</section>';
  }

  // 設計のポイント（画像つき4項目）
  // 「その後のアップデート」（w.update があるときだけ表示）
  function updateView(w) {
    var u = w.update;
    if (!u) return '';
    var L = secL(w, 'update');
    return '' +
      '<section class="det-sec">' +
        '<div class="det-sec-head"><span>' + L + '</span><h2>その後のアップデート</h2></div>' +
        '<p class="det-notice" style="margin-bottom:28px"><b>' + u.date + '</b>　' + u.title + '</p>' +
        (u.img
          ? '<div class="blueprint det-hero" style="margin-bottom:28px">' + CORNERS +
              '<img src="' + u.img + '" alt="' + w.title + ' 改善後の画面" loading="lazy">' +
            '</div>'
          : '') +
        '<div class="det-rows">' +
          u.rows.map(function (r) { return row(r[0], r[1], r[2]); }).join('') +
        '</div>' +
        (u.links && u.links.length
          ? '<div class="play-foot" style="margin-top:28px">' +
              u.links.map(function (l) {
                return '<a class="btn btn-secondary" href="' + l.href + '" target="_blank" rel="noopener">' + l.label + '</a>';
              }).join(' ') +
            '</div>'
          : '') +
      '</section>';
  }

  // 変更履歴（history: [[日付, 見出し, 補足], ...]）。ページのいちばん下に、新しい順で並べる
  function historyView(w) {
    if (!w.history || !w.history.length) return '';
    return '' +
      '<section class="det-sec">' +
        '<div class="det-sec-head"><span>' + secL(w, 'history') + '</span><h2>変更履歴</h2></div>' +
        '<div class="det-rows">' +
          w.history.map(function (h) { return row(h[0], h[1], h[2]); }).join('') +
        '</div>' +
      '</section>';
  }

  function designPoints(w) {
    if (!w.designPoints || !w.designPoints.length) return '';

    return '' +
      '<section class="det-sec">' +
        '<div class="det-sec-head"><span>' + secL(w, 'dp') + '</span><h2>設計のポイント</h2></div>' +
        '<div class="dp-grid">' +
          w.designPoints.map(function (p, i) {
            return '' +
              '<figure class="dp">' +
                '<div class="blueprint frame">' + CORNERS +
                  '<img src="' + p.img + '" alt="' + p.h + '" loading="lazy">' +
                '</div>' +
                '<figcaption>' +
                  '<span>0' + (i + 1) + '</span>' +
                  '<div><b>' + p.h + '</b><p>' + p.t + '</p></div>' +
                '</figcaption>' +
              '</figure>';
          }).join('') +
        '</div>' +
      '</section>';
  }

  // 画像を何枚か並べる作品（gallery: [{ src, label, note }]）
  function galleryView(w) {
    if (!w.gallery || !w.gallery.length) return '';
    return '<section class="gal">' + w.gallery.map(function (g) {
      var name = g.title || g.label || '';
      return '<figure>' +
        '<div class="blueprint frame">' + CORNERS + '<img src="' + g.src + '" alt="' + (g.tag ? g.tag + ' ' : '') + name + '" loading="lazy"></div>' +
        '<figcaption>' +
          (g.tag ? '<span class="tag tag-outline">' + g.tag + '</span>' : '') +
          (name ? '<b>' + name + '</b>' : '') +
          (g.note ? '<span>' + g.note + '</span>' : '') +
        '</figcaption>' +
      '</figure>';
    }).join('') + '</section>';
  }

  function renderDetail() {
    var mount = document.getElementById('js-detail');
    if (!mount) return;

    var q = (location.search.match(/[?&]w=([^&#]+)/) || [])[1];
    try { q = q ? decodeURIComponent(q) : q; } catch (e) {}
    var asked = q;
    var legacy = q && LEGACY_IDS[q];          // 旧URL（?w=01 など）は slug に読み替える
    if (legacy) q = legacy;
    var i = 0;
    for (var n = 0; n < WORKS.length; n++) {
      if (WORKS[n].slug === q) { i = n; break; }
    }

    var w = WORKS[i];

    // BACK / NEXT は一覧と同じ順でつなぐ（端は従来どおり反対側へループ）
    var order = workOrder();
    var k = 0;
    for (var o = 0; o < order.length; o++) {
      if (order[o].slug === w.slug) { k = o; break; }
    }
    var prev = { slug: order[(k + order.length - 1) % order.length].slug };
    var next = { slug: order[(k + 1) % order.length].slug };

    // 旧URL・パラメータ無しで開かれたときは、アドレスバーを正しいslugに揃える
    if (window.history && history.replaceState && asked !== w.slug) {
      try { history.replaceState(null, '', 'work.html?w=' + w.slug + location.hash); } catch (e) {}
    }

    document.title = w.title + ' — Kayo Itakura';

    mount.innerHTML = '' +
      '<div class="det-num"><span>' + pad2(k + 1) + '</span></div>' +
      '<h1 class="det-title">' + w.title + '</h1>' +
      '<div class="det-tags">' +
        '<a class="tag tag-outline" href="works.html?type=' + encodeURIComponent(w.type) + '#work">' + w.t1 + '</a>' +
        '<a class="tag tag-outline" href="works.html?cat=' + encodeURIComponent(w.status) + '#work">' + w.status + '</a>' +
        '<span class="tag tag-outline">' + w.t3 + '</span>' +
        (w.url
          ? '<a class="btn btn-primary" style="margin-left:14px" href="' + w.url + '" target="_blank" rel="noopener">View Site</a>'
          : (w.pending ? '<span class="wip">View Site — 準備中</span>' : '')) +
      '</div>' +

      (w.notice ? '<p class="det-notice">' + w.notice + '</p>' : '') +

      (w.goal ? '<div class="blueprint det-sum">' + CORNERS +
        '<div>' +
          '<h6>目的</h6>' +
          '<div class="det-sum-goal">' + w.goal + '</div>' +
        '</div>' +
        '<div>' +
          '<h6>達成のためにしたこと</h6>' +
          '<ol class="det-sum-list">' +
            (w.points || []).map(function (t) { return '<li>' + t + '</li>'; }).join('') +
          '</ol>' +
        '</div>' +
      '</div>' : '') +

      (w.hero ? '<div class="blueprint det-hero' + (w.heroContain ? ' is-contain' : '') + '">' + CORNERS +
        '<img src="' + w.hero + '" alt="' + w.title + ' メインビジュアル">' +
      '</div>' : '') +

      galleryView(w) +

      (w.leadIssue ? '<section class="det-sec">' +
        '<div class="det-sec-head"><span>A</span><h2>なぜ作ったか</h2></div>' +
        '<div class="det-rows">' +
          row('課題', w.leadIssue, w.subIssue) +
          row('目的', w.leadGoal, w.subGoal) +
          row('ターゲット', w.leadTarget, w.subTarget) +
        '</div>' +
      '</section>' : '') +

      (w.leadDesign ? '<section class="det-sec">' +
        '<div class="det-sec-head"><span>B</span><h2>どう作ったか</h2></div>' +
        '<div class="det-rows">' +
          row('デザイン', w.leadDesign, w.subDesign) +
          row('使用ツール', w.tools, w.subTools) +
          row('制作期間', w.term, w.subTerm) +
        '</div>' +
      '</section>' : '') +

      designPoints(w) +

      slidesView(w) +

      (w.before && w.after ? '<section class="ba">' +
        '<figure>' +
          '<div class="blueprint frame">' + CORNERS +
            '<img src="' + w.before + '" alt="' + w.beforeLabel + '" loading="lazy">' +
          '</div>' +
          '<figcaption><span class="tag tag-outline">' + w.beforeLabel + '</span><span>' + w.beforeNote + '</span></figcaption>' +
        '</figure>' +
        '<figure>' +
          '<div class="blueprint frame">' + CORNERS +
            '<img src="' + w.after + '" alt="' + w.afterLabel + '" loading="lazy">' +
          '</div>' +
          '<figcaption><span class="tag tag-outline">' + w.afterLabel + '</span><span>' + w.afterNote + '</span></figcaption>' +
        '</figure>' +
      '</section>' : '') +

      liveView(w) +

      updateView(w) +

      fullView(w) +

      historyView(w) +

      '<nav class="pager">' +
        '<a class="btn btn-secondary" href="work.html?w=' + prev.slug + '">BACK</a>' +
        '<span>' + pad2(k + 1) + ' / ' + pad2(order.length) + '</span>' +
        '<a class="btn btn-secondary" href="work.html?w=' + next.slug + '">NEXT</a>' +
      '</nav>';

    bindDeck();
  }

  /* ----------------------------------------------------------------
     Profile：Snapshots とモーダル
  ---------------------------------------------------------------- */

  function renderSnaps() {
    var mount = document.getElementById('js-snaps');
    if (!mount) return;

    mount.innerHTML = SNAPS.map(function (sn) {
      return '' +
        '<div class="blueprint snap" data-snap="' + sn.i + '" role="button" tabindex="0">' + CORNERS +
          '<img src="' + sn.img + '" alt="' + sn.title + '" loading="lazy">' +
          '<div class="snap-cap">' +
            '<b>' + sn.n + '</b>' +
            '<span>' + sn.title + '</span>' +
          '</div>' +
        '</div>';
    }).join('');

    var modal = document.getElementById('js-modal');
    if (!modal) return;

    function open(i) {
      var sn = SNAPS[i];
      if (!sn) return;
      document.getElementById('js-modal-img').src = sn.img;
      document.getElementById('js-modal-img').alt = sn.title;
      document.getElementById('js-modal-n').textContent = sn.n;
      document.getElementById('js-modal-title').textContent = sn.title;
      document.getElementById('js-modal-body').textContent = sn.body || '';
      modal.classList.add('is-open');
    }

    function close() {
      modal.classList.remove('is-open');
    }

    mount.addEventListener('click', function (ev) {
      var el = ev.target.closest('[data-snap]');
      if (el) open(Number(el.dataset.snap));
    });

    mount.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      var el = ev.target.closest('[data-snap]');
      if (el) { ev.preventDefault(); open(Number(el.dataset.snap)); }
    });

    modal.addEventListener('click', function (ev) {
      if (ev.target === modal || ev.target.hasAttribute('data-close')) close();
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') close();
    });
  }

  /* ---------------------------------------------------------------- */

  function init() {
    initReveal();
    initHoverVideo();
    initNav();
    initFilter();
    renderFeatured();
    renderTypes();
    renderWorks();
    renderDetail();
    renderSnaps();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
