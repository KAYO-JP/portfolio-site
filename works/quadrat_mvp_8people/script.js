(function() {
  var TOTAL = 8;
  var current = 0;
  var videoA = document.getElementById('video-a');
  var videoB = document.getElementById('video-b');
  var frontIsA = true;
  var isTransitioning = false;

  function srcFor(i) { return 'assets/bg' + (i+1) + '.mp4'; }

  videoA.src = srcFor(0);
  videoB.src = srcFor(1 % TOTAL);

  // iOS Low Power Mode etc. can silently pause the "autoplay" video.
  // Resume it on the first touch/click the page gets, since that
  // counts as a user gesture and play() will no longer be blocked.
  function resumeActiveVideo() {
    var active = frontIsA ? videoA : videoB;
    if (active.paused) {
      var p = active.play();
      if (p && p.catch) p.catch(function(){});
    }
  }
  window.addEventListener('touchstart', resumeActiveVideo, { passive:true, once:true });
  window.addEventListener('click', resumeActiveVideo, { once:true });

  function updateDots() {
    document.querySelectorAll('#progress .dot').forEach(function(d) {
      d.classList.toggle('on', parseInt(d.dataset.i,10) === current);
    });
  }
  updateDots();

  function goTo(nextIndex) {
    if (isTransitioning) return;
    nextIndex = ((nextIndex % TOTAL) + TOTAL) % TOTAL;
    if (nextIndex === current) return;
    isTransitioning = true;

    var incoming = frontIsA ? videoB : videoA;
    var outgoing = frontIsA ? videoA : videoB;

    incoming.src = srcFor(nextIndex);
    incoming.currentTime = 0;
    var p = incoming.play();
    if (p && p.catch) p.catch(function(){});

    incoming.classList.add('active');
    outgoing.classList.remove('active');

    current = nextIndex;
    frontIsA = !frontIsA;
    updateDots();

    setTimeout(function() {
      outgoing.pause();
      isTransitioning = false;
    }, 950);
  }

  // Wheel / scroll gesture -> next / prev (debounced)
  var wheelLock = false;
  window.addEventListener('wheel', function(e) {
    e.preventDefault();
    if (wheelLock) return;
    if (Math.abs(e.deltaY) < 12) return;
    wheelLock = true;
    goTo(current + (e.deltaY > 0 ? 1 : -1));
    setTimeout(function(){ wheelLock = false; }, 700);
  }, { passive:false });

  // Touch swipe -> next / prev
  var touchStartY = null;
  window.addEventListener('touchstart', function(e) {
    if (e.target.closest('.part')) return;
    touchStartY = e.touches[0].clientY;
  }, { passive:true });
  window.addEventListener('touchend', function(e) {
    if (touchStartY === null) return;
    var dy = touchStartY - e.changedTouches[0].clientY;
    touchStartY = null;
    if (Math.abs(dy) < 40) return;
    goTo(current + (dy > 0 ? 1 : -1));
  }, { passive:true });

  // Keyboard arrows (handy for desktop testing)
  window.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowDown') goTo(current+1);
    if (e.key === 'ArrowUp') goTo(current-1);
  });

  // --- Hotspot interactions (same as before) ---
  var DEFAULT_HTML = "Try touching<br>the face<br>and<br>the little items!";
  var TAP_HTML = "Tap to<br>explore!";
  var bubbleText = document.getElementById('bubble-text-inner');
  var isTouch = window.matchMedia('(hover: none)').matches;
  if (isTouch) bubbleText.innerHTML = TAP_HTML;

  function setActive(el, active) {
    if (active) el.classList.add('is-active');
    else el.classList.remove('is-active');
  }
  var allParts = Array.prototype.slice.call(document.querySelectorAll('.part[data-link]'));
  function resetAllParts(except) {
    allParts.forEach(function(p) { if (p !== except) setActive(p, false); });
    bubbleText.innerHTML = isTouch ? TAP_HTML : DEFAULT_HTML;
  }

  function navigate(p) {
    window.open(p.dataset.link, '_blank', 'noopener');
  }

  if (!isTouch) {
    allParts.forEach(function(p) {
      p.addEventListener('mouseenter', function() {
        setActive(p, true);
        bubbleText.textContent = p.dataset.label;
      });
      p.addEventListener('mouseleave', function() {
        setActive(p, false);
        bubbleText.innerHTML = DEFAULT_HTML;
      });
      p.addEventListener('click', function() {
        navigate(p);
      });
    });
  } else {
    var activePart = null;
    allParts.forEach(function(p) {
      p.addEventListener('touchstart', function(e) {
        e.stopPropagation();
        if (activePart !== p) {
          resetAllParts(p);
          setActive(p, true);
          bubbleText.textContent = p.dataset.label;
          activePart = p;
        }
      }, {passive:true});
      // Fire the actual navigation from a real "click" (fired after
      // touchend), not "touchstart" — mobile Safari/Chrome can silently
      // block window.open() for external links when it's triggered from
      // touchstart, which was why the social icons looked tappable but
      // never opened.
      p.addEventListener('click', function(e) {
        e.stopPropagation();
        if (activePart === p) {
          navigate(p);
        }
      });
    });
    document.getElementById('stage').addEventListener('touchstart', function(e) {
      if (!e.target.closest('.part')) { resetAllParts(null); activePart = null; }
    }, {passive:true});
  }
})();
