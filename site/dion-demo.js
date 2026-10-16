(function () {
  'use strict';

  var D = '/assets/dion-demo/';
  var LABEL = 'Looping demo of the Dion app. On the left, a profile photo is swiped, the full profile opens, scrolls to the end, closes and gets liked. On the right, a drink is sent from a profile: the drink picker slides up, a Negroni is chosen, checkout slides in, and the user goes back to the profile.';

  function html() {
    var notch = '<span class="dd-notch"></span>';
    function phone(cls, src) {
      return '<div class="dd-phone ' + cls + '"><div class="dd-screen"><div class="scr"><video class="dd-video" src="' + D + src + '#t=0.001" width="390" height="844" muted loop playsinline preload="auto" tabindex="-1"></video>' + notch + '</div></div></div>';
    }
    return '<div class="dd" role="img" aria-label="' + LABEL + '"><div class="dd-stage" aria-hidden="true">' +
      phone('dd-l', 'profile-swipe.mp4') + phone('dd-r', 'send-drink.mp4') +
      '</div></div>';
  }

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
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
      new IntersectionObserver(function (es) {
        visible = es[0].isIntersecting;
        syncVideo();
      }).observe(root);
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

  window.DionDemo = { html: html, mount: mount };
})();
