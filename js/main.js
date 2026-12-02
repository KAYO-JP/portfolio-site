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

  function renderWorks() {
    var mount = document.getElementById('js-works');
    if (!mount) return;

    var count = document.getElementById('js-count');
    if (count) {
      count.textContent = ('0' + WORKS.length).slice(-2) + ' projects';
    }

    mount.innerHTML = WORKS.map(function (w, i) {
      var href = 'work.html?w=' + w.num;

      var video = w.video
        ? '<video data-src="' + w.video + '" muted loop playsinline preload="none"></video>' +
          '<span class="badge">Hover to play</span>'
        : '';

      return '' +
        '<article class="work-item" data-reveal="' + (i % 2 === 0 ? 'left' : 'right') + '">' +
          '<a class="blueprint thumb" href="' + href + '">' + CORNERS +
            '<img src="' + w.thumb + '" alt="' + w.title + '" loading="lazy">' +
            video +
          '</a>' +
          '<div>' +
            '<div class="num">' + w.num + '</div>' +
            
            '<h3>' + w.title + '</h3>' +
            '<div class="tags">' +
              '<span class="tag tag-outline">' + w.t1 + '</span>' +
              '<span class="tag tag-outline">' + w.t2 + '</span>' +
              '<span class="tag tag-outline">' + w.t3 + '</span>' +
            '</div>' +
            '<p>' + w.lede + '</p>' +
            '<a class="btn btn-secondary" href="' + href + '">View More</a>' +
          '</div>' +
        '</article>';
    }).join('');

    bindReveal();
  }

  /* ----------------------------------------------------------------
     Work 詳細（work.html?w=01）
  ---------------------------------------------------------------- */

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

  // 公開URLがある作品は、静止画ではなく公開中のサイトをそのまま埋め込む
  function liveView(w) {
    if (!w.url) return '';

    return '' +
      '<section class="full live">' +
        '<div class="det-sec-head"><span>C</span><h2>公開中のサイト</h2></div>' +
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
        '<div class="det-sec-head"><span>C</span><h2>全ページ</h2></div>' +
        '<div class="full-grid' + (pc && sp ? '' : ' single') + '">' + pc + sp + '</div>' +
      '</section>';
  }

  function renderDetail() {
    var mount = document.getElementById('js-detail');
    if (!mount) return;

    var q = (location.search.match(/[?&]w=(\d+)/) || [])[1];
    var i = 0;
    for (var n = 0; n < WORKS.length; n++) {
      if (WORKS[n].num === q) { i = n; break; }
    }

    var w = WORKS[i];
    var prev = WORKS[(i + WORKS.length - 1) % WORKS.length];
    var next = WORKS[(i + 1) % WORKS.length];

    document.title = w.title + ' — Kayo Itakura';

    mount.innerHTML = '' +
      '<div class="det-num"><span>' + w.num + '</span></div>' +
      '<h1 class="det-title">' + w.title + '</h1>' +
      '<div class="det-tags">' +
        '<span class="tag tag-outline">' + w.t1 + '</span>' +
        '<span class="tag tag-outline">' + w.t2 + '</span>' +
        '<span class="tag tag-outline">' + w.t3 + '</span>' +
        (w.url
          ? '<a class="btn btn-primary" style="margin-left:14px" href="' + w.url + '" target="_blank" rel="noopener">View Site</a>'
          : (w.pending ? '<span class="wip">View Site — 準備中</span>' : '')) +
      '</div>' +

      '<div class="blueprint det-sum">' + CORNERS +
        '<div>' +
          '<h6>目的</h6>' +
          '<div class="det-sum-goal">' + w.goal + '</div>' +
        '</div>' +
        '<div>' +
          '<h6>達成のためにしたこと</h6>' +
          '<ol class="det-sum-list">' +
            w.points.map(function (t) { return '<li>' + t + '</li>'; }).join('') +
          '</ol>' +
        '</div>' +
      '</div>' +

      '<div class="blueprint det-hero">' + CORNERS +
        '<img src="' + w.hero + '" alt="' + w.title + ' メインビジュアル">' +
      '</div>' +

      '<section class="det-sec">' +
        '<div class="det-sec-head"><span>A</span><h2>なぜ作ったか</h2></div>' +
        '<div class="det-rows">' +
          row('課題', w.leadIssue, w.subIssue) +
          row('目的', w.leadGoal, w.subGoal) +
          row('ターゲット', w.leadTarget, w.subTarget) +
        '</div>' +
      '</section>' +

      '<section class="det-sec">' +
        '<div class="det-sec-head"><span>B</span><h2>どう作ったか</h2></div>' +
        '<div class="det-rows">' +
          row('デザイン', w.leadDesign, w.subDesign) +
          row('使用ツール', w.tools, w.subTools) +
          row('制作期間', w.term, w.subTerm) +
        '</div>' +
      '</section>' +

      '<section class="ba">' +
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
      '</section>' +

      liveView(w) +

      fullView(w) +

      '<nav class="pager">' +
        '<a class="btn btn-secondary" href="work.html?w=' + prev.num + '">BACK</a>' +
        '<span>' + w.num + ' / ' + ('0' + WORKS.length).slice(-2) + '</span>' +
        '<a class="btn btn-secondary" href="work.html?w=' + next.num + '">NEXT</a>' +
      '</nav>';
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
