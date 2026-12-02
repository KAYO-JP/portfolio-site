/**
 * QUADRAT - Main Script
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. ブラウザのスクロール復元を無効化（リロード時のズレ防止） ---
    if ('scrollRestoration' in history) {
        history.scrollRestoration = 'manual';
    }

    // --- 3. ギャラリー関連の初期化 ---
    setupGallery();
    initGalleryTabs();

    // --- 4. お花の浮遊アニメーション初期実行 & ON/OFF切り替え ---
    initFloatingFlowers();
    initFlowerToggle();
});

// ==========================================
// jQuery 依存の初期化・イベント処理
// ==========================================
$(function () {
    // --- メインビジュアル / スライダー初期化 ---
    $('.slider').slick({
        infinite: true,
        speed: 300,
        slidesToShow: 1,
        centerMode: true,
        centerPadding: '20%',
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: true,
        responsive: [
            {
                breakpoint: 769,
                settings: {
                    centerPadding: '10%',
                },
            },
        ],
    });

    $('.about-slider').slick({
        infinite: true,
        dots: true,
        arrows: true,
        fade: true,
        speed: 800,
        autoplay: true,
        autoplaySpeed: 6000,
    });

    // --- スクロールフェードイン ---
    $(window).on('scroll', function () {
        $('.fade-in').each(function () {
            var elemPos = $(this).offset().top;
            var scroll = $(window).scrollTop();
            var windowHeight = $(window).height();

            if (scroll > elemPos - windowHeight + 100) {
                $(this).addClass('is-show');
            }
        });
    });

    // --- トップページのロゴアニメーション ---
    $('.fv-logo-anim').each(function () {
        var $this = $(this);
        var text = $this.text();
        var html = '';

        for (var i = 0; i < text.length; i++) {
            html += text[i] === ' ' ? ' ' : '<span>' + text[i] + '</span>';
        }
        $this.html(html);

        $this.find('span').each(function (i) {
            $(this).css('transition-delay', (i * 0.1) + 'sec');
        });
    });

    setTimeout(function () {
        $('.fv-logo-anim').addClass('is-animated');
    }, 300);

    // --- スマホ用ハンバーガーメニュー ---
    const $hamburger = $('.hamburger-btn');
    const $nav = $('.side-nav');
    const $navLinks = $('.side-nav a');

    $hamburger.on('click', function () {
        $(this).toggleClass('active');
        $nav.toggleClass('active');
    });

    $navLinks.on('click', function () {
        $hamburger.removeClass('active');
        $nav.removeClass('active');
    });

    // --- トップに戻るボタンの表示・非表示 & スムーズスクロール ---
    const $pageTop = $('#page-top');
    $(window).on('scroll', function () {
        if ($(this).scrollTop() > 300) {
            $pageTop.addClass('is-show');
        } else {
            $pageTop.removeClass('is-show');
        }
    });

    $(document).on('click', '#page-top', function (e) {
        e.preventDefault();
        $('html, body').animate({ scrollTop: 0 }, 600);
    });
});

// --- ローディング画面の非表示 ＆ FVアニメーション発火 ---
$(window).on('load', function () {
    window.scrollTo(0, 0);

    setTimeout(function () {
        $('#loading').addClass('is-loaded');
        $('body').addClass('is-loaded');
    }, 800);
});

// ==========================================
// マウスホバーで丸く浮かび上がる演出（Profile用）
// ==========================================
$(function () {
    const $container = $('.mask-profile-container');
    const $jpLayer = $('#revealText');

    if ($container.length === 0 || $jpLayer.length === 0) return;

    const isTouchDevice = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    if (isTouchDevice) return;

    let isInside = false;

    $container.on('mouseenter', () => { isInside = true; });
    $container.on('mouseleave', () => {
        isInside = false;
        $jpLayer.css('clip-path', 'circle(0px at -100px -100px)');
    });

    $container.on('mousemove', function (e) {
        if (!isInside) return;
        const rect = $container[0].getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        $jpLayer.css('clip-path', `circle(200px at ${x}px ${y}px)`);
    });
});


// ==========================================
// 便利な自動生成用の関数
// ==========================================
function generateImages(folder, prefix, count, ext = 'webp') {
    const list = [];
    for (let i = 1; i <= count; i++) {
        list.push(`${folder}/${prefix}${i}.${ext}`);
    }
    return list;
}

// ==========================================
// ギャラリー関連のデータ・ロジック ＆ モーダル画像送り
// ==========================================
const galleryData = {
    // 1. ポスター (frame-natural_1080x1080-1.webp 〜 30.webp)
    poster: generateImages("img/frame-natural", "frame-natural_1080x1080-", 30),

    // 2. キャンバス (canvas_1.JPG 〜 3.JPG)
    // ※拡張子が .JPG の場合は第4引数に 'JPG' を指定できます
    canvas: generateImages("img/canvas", "canvas_", 8, "JPG"),

    // 3. A4 (a4_1.JPG 〜 27.JPG)
    a4: generateImages("img/a4", "a4_", 27, "JPG"),

    // 4. はたらく人GIFアニメ (ファイル名がバラバラなので個別記載)
    hataraku: [
        "img/hatarakuhito-GIF/hataraku-hito_pc_megane-on.gif",
        "img/hatarakuhito-GIF/hataraku-hito_pc_megane-off.gif",
        "img/hatarakuhito-GIF/hataraku-hito_drawing_megane-off.gif",
        "img/hatarakuhito-GIF/hataraku-hito_writeing_megane-off.gif",
        "img/hatarakuhito-GIF/hataraku-hito_qriting_megane-on.gif",
        "img/hatarakuhito-GIF/hataraku-hito_nayamu_megane-off.gif",
        "img/hatarakuhito-GIF/hataraku-hito_nayamu_megane-on.gif",
        "img/hatarakuhito-GIF/hataraku-hito_sagasu_megane-on.gif",
        "img/hatarakuhito-GIF/hataraku-hito_sagasu_megane-off.gif",
    ],

    // 5. もちもの1 (material_goods001_1.webp 〜 22.webp)
    // ※画像リストに抜け番（20がないなど）がある場合は注意が必要ですが、綺麗に連番ならこれでOKです
    mochimono1: generateImages("img/mochimono1", "material_goods001_", 22),

    // 6. もちもの2 (material_goods002_1.webp 〜 23.webp)
    mochimono2: generateImages("img/mochimono2", "material_goods002_", 23),

    // 7. 顔・アイコン等 (これまで通り個別)
    kao: [

    ],

    // 8. その他
    other: [
        "img/living_vector.jpeg",
    ],

    // 9. ステッカー
    sticker: generateImages("img/sticker", "sticker_", 9, "JPG"),
};

function getDisplayLimit() {
    const path = window.location.pathname;
    if (path.endsWith('index.html') || path.endsWith('/') || !path.includes('work.html')) {
        return 8; // トップページは8枚
    }
    return 24; // WORKページは24枚
}

function setupGallery() {
    const limit = getDisplayLimit();
    const isWorkPage = window.location.pathname.includes('work.html');
    $('.view-more-btn').remove();
    $('.custom-view-more').remove();

    for (const key in galleryData) {
        const images = galleryData[key];
        const $grid = $('[data-sub-content="' + key + '"]');

        if ($grid.length === 0) continue;

        if (images.length > 0) {
            let html = '';
            images.forEach(function (src, index) {
                const hiddenClass = index >= limit ? ' is-hidden' : '';
                html += `
                    <div class="gallery-item${hiddenClass}">
                        <img src="${src}" alt="${key} art ${index + 1}" data-key="${key}" data-index="${index}">
                    </div>
                `;
            });
            $grid.html(html);

            let $customBtn;
            if (isWorkPage) {
                $customBtn = $(`
                    <button type="button" class="custom-view-more js-load-more" data-target="${key}">
                        VIEW MORE
                        <span class="arrow-circle"><span>→</span></span>
                    </button>
                `);
            } else {
                $customBtn = $(`
                    <a href="work.html" class="custom-view-more" data-target="${key}">
                        VIEW MORE
                        <span class="arrow-circle"><span>→</span></span>
                    </a>
                `);
            }
            $grid.after($customBtn);

            if ($grid.closest('.sub-pane').is(':hidden')) {
                $customBtn.hide();
            }
        } else {
            $grid.html('<div class="gallery-item placeholder">準備中の画像が入ります</div>');
        }
    }
}

// WORKページでの「MORE」ボタンクリック時、残りの画像を表示する処理
$(document).on('click', '.custom-view-more.js-load-more', function (e) {
    e.preventDefault();
    const targetKey = $(this).attr('data-target');
    const $grid = $('[data-sub-content="' + targetKey + '"]');

    const $hiddenItems = $grid.find('.gallery-item.is-hidden');
    if ($hiddenItems.length > 0) {
        $hiddenItems.removeClass('is-hidden');
        $(this).fadeOut(300, function () {
            $(this).remove();
        });
    }
});

// タブ切り替え時に、画像のトップまでスムーズにスクロールする関数
function scrollToTab() {
    // 今表示されているタブ＆サブタブの中にある一番最初の画像を取得
    const $target = $('.tab-pane:visible .sub-pane:visible .gallery-item').first();

    if ($target.length) {
        // 画像の位置から上部に140pxの余裕を持たせて（タブが隠れないように）スクロール
        const targetTop = $target.offset().top - 140;
        $('html, body').animate({ scrollTop: targetTop }, 400);
    }
}

// ギャラリータブ・フィルター切り替え設定 ＆ モーダル画像送り機能
function initGalleryTabs() {
    // 初期表示設定
    $('.filter-item').removeClass('active');
    $('.filter-item[data-target="painting"]').addClass('active');

    $('.tab-pane').hide();
    $('[data-content="painting"]').fadeIn();

    $('.sub-filter-group').removeClass('is-show').hide();
    $('.painting-sub-filter').fadeIn().addClass('is-show');

    $('.sub-pane').hide();
    $('[data-sub-content="poster"]').fadeIn();

    // メインタブ切り替え (PAINTING / DIGITAL / GOODS)
    $('.filter-item').on('click', function () {
        $('.filter-item').removeClass('active');
        $(this).addClass('active');

        var target = $(this).data('target');

        $('.tab-pane').hide();
        $('.sub-filter-group').removeClass('is-show').hide();

        $('[data-content="' + target + '"]').fadeIn();

        var $activeGroup = $('.' + target + '-sub-filter');
        if ($activeGroup.length) {
            $activeGroup.fadeIn().addClass('is-show');
            $activeGroup.find('.sub-filter-item').removeClass('active');
            var $firstSub = $activeGroup.find('.sub-filter-item').first();
            $firstSub.addClass('active');

            var subTarget = $firstSub.data('sub-target');
            $('[data-content="' + target + '"] .sub-pane').hide();
            $('[data-content="' + target + '"] [data-sub-content="' + subTarget + '"]').fadeIn();
        }

        setTimeout(function () {
            var $activeSubPane = $('.tab-pane:visible .sub-pane:visible');
            var activeKey = $activeSubPane.attr('data-sub-content');
            $('.custom-view-more').hide();
            $('.custom-view-more[data-target="' + activeKey + '"]').show();
        }, 50);

        // タブの位置までスクロール
        scrollToTab();
    });

    // サブタブ切り替え
    $('.sub-filter-item').on('click', function () {
        var $group = $(this).closest('.sub-filter-group');
        $group.find('.sub-filter-item').removeClass('active');
        $(this).addClass('active');

        var subTarget = $(this).data('sub-target');

        var $activeTabPane = $('.tab-pane:visible');
        $activeTabPane.find('.sub-pane').hide();
        $activeTabPane.find('[data-sub-content="' + subTarget + '"]').fadeIn();

        $('.custom-view-more').hide();
        $('.custom-view-more[data-target="' + subTarget + '"]').show();

        // タブの位置までスクロール
        scrollToTab();
    });

    // ==========================================
    // モーダル ＆ 画像送り機能
    // ==========================================
    let currentModalKey = '';
    let currentModalIndex = 0;

    // 画像クリックでモーダルを開く
    $(document).on('click', '.gallery-item img', function () {
        currentModalKey = $(this).attr('data-key');
        currentModalIndex = parseInt($(this).attr('data-index'), 10);

        updateModalImage();
        $('#imageModal').css('display', 'flex').hide().fadeIn(200);
    });

    // モーダルの画像を更新する関数
    function updateModalImage() {
        if (currentModalKey && galleryData[currentModalKey]) {
            const imgSrc = galleryData[currentModalKey][currentModalIndex];
            $('#modalImg').attr('src', imgSrc);
        }
    }

    // 左矢印（前の画像へ）
    $(document).on('click', '#modalPrev, .modal-prev', function (e) {
        e.stopPropagation();
        if (!currentModalKey || !galleryData[currentModalKey]) return;
        const listLength = galleryData[currentModalKey].length;
        currentModalIndex = (currentModalIndex - 1 + listLength) % listLength;
        updateModalImage();
    });

    // 右矢印（次の画像へ）
    $(document).on('click', '#modalNext, .modal-next', function (e) {
        e.stopPropagation();
        if (!currentModalKey || !galleryData[currentModalKey]) return;
        const listLength = galleryData[currentModalKey].length;
        currentModalIndex = (currentModalIndex + 1 + listLength) % listLength;
        updateModalImage();
    });

    // モーダル背景または閉じるボタンで閉じる
    $(document).on('click', '#imageModal, .modal-close', function (e) {
        if (e.target === this || $(e.target).hasClass('modal-close')) {
            $('#imageModal').fadeOut(200);
        }
    });
}


// ==========================================
// お花のアニメーション関連
// ==========================================
function initFloatingFlowers() {
    const $container = $('.floating-flowers-container');
    if ($container.length === 0) return;

    $container.empty();

    const flowerImages = [
        'img/flower/flower01.webp',
        'img/flower/flower02.webp',
        'img/flower/flower03.webp',
        'img/flower/flower04.webp',
        'img/flower/flower05.webp',
    ];

    const flowerCount = 10;

    for (let i = 0; i < flowerCount; i++) {
        const randomImg = flowerImages[Math.floor(Math.random() * flowerImages.length)];
        const $flower = $('<img src="' + randomImg + '" class="floating-flower" alt="">');

        const randomLeft = Math.random() * 100;
        const randomDuration = 12 + Math.random() * 10;
        const randomDelay = Math.random() * 12;
        const randomSize = 40 + Math.random() * 40;
        const swayDuration = 3 + Math.random() * 4;

        $flower.css({
            left: randomLeft + '%',
            animationDuration: randomDuration + 's, ' + swayDuration + 's',
            animationDelay: '-' + randomDelay + 's, 0s',
            width: randomSize + 'px',
            'pointer-events': 'auto'
        });

        // マウスホバーで花を弾き飛ばす演出
        $flower.on('mouseenter', function () {
            const randomX = (Math.random() - 0.5) * 800;
            const randomY = (Math.random() - 0.5) * 800;
            const randomRotate = Math.random() * 1080 - 540;

            $(this).css({
                'transform': `translate(${randomX}px, ${randomY}px) rotate(${randomRotate}deg) scale(0.8)`,
                'opacity': '0'
            });

            const $el = $(this);
            setTimeout(function () {
                $el.css({
                    'transform': 'translate(0px, 0px) rotate(0deg) scale(1)',
                    'opacity': '0.85'
                });
            }, 800);
        });

        $container.append($flower);
    }
}

function initFlowerToggle() {
    const toggleBtn = document.getElementById('flowerToggleBtn');
    const flowersContainer = document.querySelector('.floating-flowers-container');

    if (toggleBtn && flowersContainer) {
        let isFlowerActive = true;

        toggleBtn.addEventListener('click', () => {
            isFlowerActive = !isFlowerActive;
            const statusText = toggleBtn.querySelector('.status-text');

            if (isFlowerActive) {
                flowersContainer.style.display = 'block';
                statusText.textContent = 'ON';
                toggleBtn.classList.remove('is-off');
                initFloatingFlowers();
            } else {
                flowersContainer.style.display = 'none';
                statusText.textContent = 'OFF';
                toggleBtn.classList.add('is-off');
                flowersContainer.innerHTML = '';
            }
        });
    }
}


// ==========================================
// ナビゲーションのアンダーラインアニメーション
// ==========================================
function initNavUnderlines() {
    const items = document.querySelectorAll(".sampleItem");
    const underlines = document.querySelectorAll(".underline");
    const easeOutQuart = "cubic-bezier(0.25, 1, 0.5, 1)";

    const enterAnimationKeyframes = [
        { width: 0, easing: easeOutQuart },
        { width: "100%" },
    ];
    const leaveAnimationKeyframes = [
        { width: "100%", easing: easeOutQuart },
        { width: 0 },
    ];

    const underlineAnimations = Array.from(underlines).map((underline) => {
        const enterAnimation = underline.animate(enterAnimationKeyframes, {
            duration: 500,
            iterations: 1,
            fill: "forwards",
        });

        const leaveAnimation = underline.animate(leaveAnimationKeyframes, {
            duration: 750,
            iterations: 1,
            fill: "forwards",
        });

        enterAnimation.cancel();
        leaveAnimation.finish();
        return { enterAnimation, leaveAnimation };
    });

    items.forEach((item, index) => {
        item.addEventListener("mouseenter", () => {
            if (underlineAnimations[index]) {
                underlineAnimations[index].leaveAnimation.cancel();
                underlineAnimations[index].enterAnimation.play();
            }
        });
        item.addEventListener("mouseleave", () => {
            if (underlineAnimations[index]) {
                underlineAnimations[index].enterAnimation.cancel();
                underlineAnimations[index].leaveAnimation.play();
            }
        });
    });
}

