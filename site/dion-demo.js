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
  var SHOT_LABELS = {
    drinks: 'Dion Drinks tab scrolling through pending drinks, drinks ready to redeem, upcoming plans and past drinks, next to the drink details screen with a Redeem your drink button.',
    explore: 'Dion map of members in New York next to the Explore tab, which swipes through members and scrolls through the sections of the tab.'
  };

  function video(name, big) {
    return '<video class="dd-video" src="' + SHOT + name + (big ? '' : '-sm') + '.mp4#t=0.1" width="390" height="844" muted loop playsinline preload="auto" tabindex="-1"></video>';
  }
  function still(file) { return '<img src="' + SHOT + file + '" alt="" width="390" height="844">'; }

  // the light Solution mockups: two phones on one line. kind 'drinks' = scrolling video + drink screen,
  // 'explore' = map screen + swiping video. big = the full-resolution video, used when opened full screen
  function shot(kind, big) {
    var notch = '<span class="dd-notch"></span>';
    var left = kind === 'explore' ? still('explore-map.png') : video('drinks-scroll', big);
    var right = kind === 'explore' ? video('explore-tour', big) : still('drink-detail.png');
    return '<div class="dd dd-light" role="img" aria-label="' + SHOT_LABELS[kind || 'drinks'] + '"><div class="dd-stage" aria-hidden="true">' +
      '<div class="dd-phone dd-l"><div class="dd-screen"><div class="scr">' + left + notch + '</div></div></div>' +
      '<div class="dd-phone dd-r"><div class="dd-screen"><div class="scr">' + right + notch + '</div></div></div>' +
      '</div></div>';
  }
  // phones: the two screens of a Solution mockup as a swipe row, same layout as the hero demo's full screen
  function fullShot(kind) {
    function vid(name) { return '<video class="lb-video" src="' + SHOT + name + '.mp4#t=0.1" width="390" height="844" muted loop playsinline preload="auto" tabindex="-1"></video>'; }
    function img(file) { return '<img class="lb-video" src="' + SHOT + file + '" alt="" width="390" height="844">'; }
    var a = kind === 'explore' ? img('explore-map.png') : vid('drinks-scroll');
    var b = kind === 'explore' ? vid('explore-tour') : img('drink-detail.png');
    return '<div class="lb-phones" role="img" aria-label="' + SHOT_LABELS[kind || 'drinks'] + '">' + a + b + '</div>';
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

  window.DionDemo = { html: html, shot: shot, fullShot: fullShot, mount: mount, fullHtml: fullHtml, playFull: playFull };
})();
