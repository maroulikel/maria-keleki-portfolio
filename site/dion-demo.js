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
    explore: 'Dion map of members in New York next to the Explore tab, which swipes through members and scrolls through the sections of the tab.',
    access: 'Mooving Doors booking details screen with check-in, check-out and the cancellation policy, next to the My Stays screen with the Property access details sheet open.',
    requests: 'Mooving Doors Requests screen listing a booking cancelation request, a cleaning and housekeeping request, an issue report and a general inquiry, next to the flow for making a cleaning request: make, fill in, send and success.',
    prosperty: 'Prosperty Marketability Report on a tablet, scrolling down through the input and the area sections and quickly back, with the mobile version of the report scrolling and tapping through the same sections beside it.',
    modo: 'Mooving Doors My Stays screen walking through the stay, copy, details and access information, next to the Payments screen tapping through the balance and the payment timeline.'
  };
  // each mockup: where its files live and the height of its screens (390 wide); anything not listed is a Dion mockup
  var KINDS = {
    drinks: { dir: '/img/dion/', left: ['video', 'drinks-scroll', 844, true], right: ['img', 'drink-detail.png', 844] },
    explore: { dir: '/img/dion/', left: ['img', 'explore-map.png', 844], right: ['video', 'explore-tour', 844, true] },
    modo: { dir: '/img/modo/', left: ['video', 'stay-walkthrough', 844, true], right: ['video', 'payments', 844, true] },
    requests: { dir: '/img/modo/', left: ['img', 'requests.png', 844], right: ['video', 'cleaning-request', 844] },
    access: { dir: '/img/modo/', left: ['img', 'booking-details.png', 844], right: ['img', 'access-details.png', 844] }
  };

  function media(spec, dir, big, full) {
    var kind = spec[0], name = spec[1], h = spec[2];
    var cls = full ? 'lb-video' : 'dd-video';
    var style = h !== 844 ? ' style="aspect-ratio: 390 / ' + h + (full ? '' : '; height: ' + h + 'px') + '"' : '';
    if (kind === 'img') return '<img' + (full ? ' class="lb-video"' : '') + ' src="' + dir + name + '" alt="" width="390" height="' + h + '"' + style + '>';
    // videos with a poster (spec[3]) show a light still until they play, so a blocked or slow autoplay never leaves a blank screen
    var poster = spec[3] ? ' poster="' + dir + name + '-poster.webp"' : '';
    return '<video class="' + cls + '" src="' + dir + name + (big || full ? '' : '-sm') + '.mp4#t=0.1"' + poster + ' width="390" height="' + h + '" muted loop playsinline preload="' + (poster ? 'metadata' : 'auto') + '" tabindex="-1"' + style + '></video>';
  }

  // the light Solution mockups: two phones on one line, tops aligned. big = full-resolution video (used full screen)
  // Prosperty: a tablet playing the report video beside the mobile report. Laid out in container units, so the video is
  // scaled once by layout and the whole picture fits any box (cover in cards)
  function shotPro(big) {
    var P = '/img/prosperty/', poster = big ? '' : ' poster="' + P + 'report-poster.webp"';
    return '<div class="dd dd-pro" role="img" aria-label="' + SHOT_LABELS.prosperty + '"><div class="pro-stage" aria-hidden="true">' +
      '<div class="pro-tablet"><video class="dd-video" src="' + P + (big ? 'report' : 'report-sm') + '.mp4#t=0.1"' + poster + ' width="1080" height="702" muted loop playsinline preload="metadata" tabindex="-1"></video></div>' +
      '<div class="pro-phone"><video class="dd-video" src="' + P + (big ? 'phone' : 'phone-sm') + '.mp4#t=0.1"' + (big ? '' : ' poster="' + P + 'phone-poster.webp"') + ' width="390" height="844" muted loop playsinline preload="metadata" tabindex="-1"></video><span class="pro-notch"></span></div>' +
      '</div></div>';
  }

  function shot(kind, big) {
    if (kind === 'prosperty') return shotPro(big);    var k = KINDS[kind || 'drinks'], notch = '<span class="dd-notch"></span>';
    return '<div class="dd dd-light' + (k.dir === '/img/modo/' ? ' dd-modo' : '') + '" role="img" aria-label="' + SHOT_LABELS[kind || 'drinks'] + '"><div class="dd-stage" aria-hidden="true">' +
      '<div class="dd-phone dd-l"><div class="dd-screen"><div class="scr">' + media(k.left, k.dir, big) + notch + '</div></div></div>' +
      '<div class="dd-phone dd-r"><div class="dd-screen"><div class="scr">' + media(k.right, k.dir, big) + notch + '</div></div></div>' +
      '</div></div>';
  }
  // phones: the two screens of a Solution mockup as a swipe row, same layout as the hero demo's full screen
  function fullShot(kind) {
    var k = KINDS[kind || 'drinks'];
    return '<div class="lb-phones" role="img" aria-label="' + SHOT_LABELS[kind || 'drinks'] + '">' + media(k.left, k.dir, true, true) + media(k.right, k.dir, true, true) + '</div>';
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
      if (!stage) return;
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
