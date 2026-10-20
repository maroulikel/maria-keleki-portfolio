(function () {
  'use strict';

  var D = '/assets/dion-demo/';
  var LABEL = 'Looping demo of the Dion app. On the left, a profile photo is swiped, the full profile opens, scrolls to the end, closes and gets liked. On the right, a drink is sent from a profile: the drink picker slides up, a Negroni is chosen, checkout slides in, and the user goes back to the profile.';

  function html() {
    var notch = '<span class="dd-notch"></span>';
    function phone(cls, name) {
      return '<div class="dd-phone ' + cls + '"><div class="dd-screen"><div class="scr"><video class="dd-video" src="' + D + name + '.mp4" poster="' + D + name + '-poster.webp" width="390" height="844" muted loop playsinline preload="metadata" tabindex="-1"></video>' + notch + '</div></div></div>';
    }
    return '<div class="dd" role="img" aria-label="' + LABEL + '"><div class="dd-stage" aria-hidden="true">' +
      phone('dd-l', 'profile-swipe') + phone('dd-r', 'send-drink') +
      '</div></div>';
  }

  var SHOT = '/img/dion/';
  var SHOT_LABEL = 'Dion Drinks tab scrolling through pending drinks, drinks ready to redeem, upcoming plans and past drinks, next to the drink details screen with a Redeem your drink button.';

  // the Drinks mockup: light grid background, two phones on one line. Sized in container units
  // (no transforms), so the video is scaled once, by layout, and stays sharp
  function shot(big) {
    var notch = '<span class="mock-notch"></span>';
    return '<div class="dd-mock" role="img" aria-label="' + SHOT_LABEL + '">' +
      '<div class="mock-phone"><div class="mock-screen"><video class="mock-media" src="' + SHOT + (big ? 'drinks-scroll.mp4' : 'drinks-scroll-sm.mp4') + '#t=0.1" muted loop playsinline preload="auto" tabindex="-1"></video>' + notch + '</div></div>' +
      '<div class="mock-phone"><div class="mock-screen"><img class="mock-media" src="' + SHOT + 'drink-detail.png" alt="" width="390" height="844">' + notch + '</div></div>' +
      '</div>';
  }
  // play only while on screen (and never with reduced motion)
  function mountMock(root) {
    var vids = [].slice.call(root.querySelectorAll('video'));
    if (reduce.matches) return;
    function set(on) { vids.forEach(function (v) { if (on) v.play().catch(function () {}); else v.pause(); }); }
    if (window.IntersectionObserver) new IntersectionObserver(function (es) { set(es[0].isIntersecting); }, { threshold: 0.25 }).observe(root); else set(true);
  }
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  // full-screen viewer: the two screens as large as the viewport allows (swipe sideways when they do not fit)
  function fullHtml() {
    return '<div class="lb-phones" role="img" aria-label="' + LABEL + '">' + ['profile-swipe', 'send-drink'].map(function (name) {
      return '<video class="lb-video" src="' + D + name + '.mp4" poster="' + D + name + '-poster.webp" width="390" height="844" muted loop playsinline preload="auto" tabindex="-1"></video>';
    }).join('') + '</div>';
  }
  function playFull(root) {
    if (reduce.matches) return;
    root.querySelectorAll('video').forEach(function (v) { v.play().catch(function () {}); });
  }
  // opts.cover: fill a box of any shape, cropping like object-fit: cover (card use)
  // opts.hover: stay paused until root.ddSetActive(true) is called
  function mount(root, opts) {
    opts = opts || {};
    var visible = true, active = !opts.hover;
    var stage = root.querySelector('.dd-stage');
    function fit() {
      var w = root.clientWidth, h = root.clientHeight;
      var k = opts.cover ? Math.max(w / 2026, h / 1260) : w / 2026;
      root.style.setProperty('--k', k);
      if (opts.cover) { stage.style.left = (w - 2026 * k) / 2 + 'px'; stage.style.top = (h - 1260 * k) / 2 + 'px'; }
    }
    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(root);
    if (window.IntersectionObserver) {
      // pause once more than half of the demo is off screen; a demo taller than the screen counts as in view while it fills the viewport
      new IntersectionObserver(function (es) {
        var e = es[0];
        visible = e.intersectionRatio >= 0.5 || e.intersectionRect.height >= window.innerHeight * 0.98;
        syncVideo();
      }, { threshold: [0, 0.5, 1] }).observe(root);
    }
    function syncVideo() {
      root.querySelectorAll('.dd-video').forEach(function (v) {
        if (visible && active) v.play().catch(function () {}); else v.pause();
      });
    }
    // hover cards: leaving rewinds both phones to their first frame
    root.ddSetActive = function (on) {
      if (reduce.matches) return;
      active = on;
      if (!on && opts.hover) root.querySelectorAll('.dd-video').forEach(function (v) { v.currentTime = 0; });
      syncVideo();
    };
    if (reduce.matches) return;
    syncVideo();
  }

  window.DionDemo = { html: html, shot: shot, mountMock: mountMock, mount: mount, fullHtml: fullHtml, playFull: playFull };
})();
