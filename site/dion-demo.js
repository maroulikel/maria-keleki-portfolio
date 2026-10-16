(function () {
  'use strict';

  var D = '/assets/dion-demo/';
  var LABEL = 'Looping demo of the Dion app. On the left, a profile photo is swiped, the full profile opens, scrolls to the end, closes and gets liked. On the right, a drink is sent from a profile: the drink picker slides up, a drink is chosen, and checkout slides in.';

  function img(src, cls, w, h) {
    return "<img" + (cls ? " class=\"" + cls + "\"" : "") + " src=\"" + D + src + "\" alt=\"\" width=\"" + w + "\" height=\"" + h + "\" decoding=\"async\" draggable=\"false\">";
  }

  function html() {
    var notch = '<span class="dd-notch"></span><span class="dd-tap"><i></i></span>';
    return '<div class="dd" role="img" aria-label="' + LABEL + '"><div class="dd-stage" aria-hidden="true">' +
      // left phone: exported prototype video
      "<div class=\"dd-phone dd-l\"><div class=\"dd-screen\"><div class=\"scr dd-ls\">" +
        "<video class=\"dd-video\" src=\"" + D + "profile-swipe.mp4\" width=\"390\" height=\"844\" muted loop playsinline preload=\"auto\" tabindex=\"-1\"></video>" +
        notch +
      "</div></div></div>" +
      // right phone
      '<div class="dd-phone dd-r"><div class="dd-screen"><div class="scr">' +
        '<div class="dd-under">' + img('profile.png', 'dd-fill', 390, 844) +
          '<img class="dd-dim" src="' + D + 'sheet.png" alt="" width="390" height="844">' +
          '<img class="dd-sheet" src="' + D + 'sheet.png" alt="" width="390" height="844">' +
          '<span class="dd-dimcard"></span><span class="dd-ring"></span>' +
          '<span class="dd-veil"></span></div>' +
        '<div class="dd-checkout">' + img('checkout.png', '', 390, 956) + '</div>' + notch +
      '</div></div></div>' +
      '</div></div>';
  }

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var EASE = 'cubic-bezier(.2,.8,.2,1)';
  var PUSH = 'cubic-bezier(.32,.72,0,1)';
  var INOUT = 'cubic-bezier(.45,0,.25,1)';

  function mount(root) {
    var visible = true, waiters = [];
    function fit() { root.style.setProperty('--k', root.clientWidth / 2026); }
    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(root);
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (es) {
        visible = es[0].isIntersecting;
        if (visible) { var w = waiters; waiters = []; w.forEach(function (f) { f(); }); }
      }).observe(root);
    }
    function alive() { return root.isConnected; }
    function sleep(ms) {
      return new Promise(function (res) {
        setTimeout(function () { if (visible) res(); else waiters.push(res); }, ms);
      });
    }
    function q(s) { return root.querySelector(s); }
    // set styles, optionally transitioning
    function set(el, props, ms, ease) {
      el.style.transition = ms ? 'transform ' + ms + 'ms ' + (ease || EASE) + ', opacity ' + ms + 'ms ' + (ease || EASE) + ', height ' + ms + 'ms ' + (ease || EASE) + ', top ' + ms + 'ms ' + (ease || EASE) + ', background-color ' + ms + 'ms' : 'none';
      Object.keys(props).forEach(function (k) { el.style[k] = props[k]; });
      return ms ? sleep(ms) : Promise.resolve();
    }
    function flush(el) { void el.offsetWidth; }
    function at(x, y, s) { return 'translate(' + (x - 22) + 'px,' + (y - 22) + 'px) scale(' + (s || 1) + ')'; }

    function finger(phone) {
      var dot = phone.querySelector('.dd-tap');
      var shown = false;
      function appear(x, y) {
        if (shown) return;
        set(dot, { transform: at(x, y + 90), opacity: '0' }, 0);
        flush(dot);
        shown = true;
      }
      function ripple(x, y) {
        var ring = document.createElement('b');
        ring.style.cssText = 'left:' + (x - 22) + 'px;top:' + (y - 22) + 'px';
        dot.parentNode.appendChild(ring);
        ring.animate([{ transform: 'scale(.6)', opacity: .7 }, { transform: 'scale(2.1)', opacity: 0 }], { duration: 600, easing: 'ease-out' }).onfinish = function () { ring.remove(); };
      }
      return {
        // glide to a point, press, leave the dot there
        tap: async function (x, y, glide) {
          appear(x, y);
          await set(dot, { transform: at(x, y), opacity: '1' }, glide || 520, EASE);
          dot.firstChild.animate([{ transform: 'scale(1)' }, { transform: 'scale(.78)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'ease-out' });
          ripple(x, y);
          await sleep(130);
        },
        // press at one point and drag to another while `during` runs
        drag: async function (x0, y0, x1, y1, ms, during) {
          appear(x0, y0);
          await set(dot, { transform: at(x0, y0), opacity: '1' }, 480, EASE);
          await set(dot, { transform: at(x0, y0, .86) }, 120, 'ease-out');
          if (during) during();
          await set(dot, { transform: at(x1, y1, .86) }, ms, INOUT);
          await set(dot, { transform: at(x1, y1, 1) }, 120, 'ease-out');
        },
        hide: function () {
          shown = false;
          return set(dot, { opacity: '0' }, 260);
        }
      };
    }

    function left() {
      var v = q(".dd-video");
      if (visible) v.play().catch(function () {});
      new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) v.play().catch(function () {}); else v.pause();
      }).observe(root);
    }

    async function right() {
      var phone = q('.dd-r'), f = finger(phone);
      var under = q('.dd-under'), dim = q('.dd-dim'), sheet = q('.dd-sheet'), ring = q('.dd-ring'), dimcard = q('.dd-dimcard'), veil = q('.dd-veil'), co = q('.dd-checkout');
      while (alive()) {
        set(under, { transform: 'translateX(0)' }, 0); set(veil, { opacity: '0' }, 0);
        set(dim, { opacity: '0' }, 0); set(sheet, { transform: 'translateY(592px)' }, 0);
        set(ring, { opacity: '0' }, 0); set(dimcard, { opacity: '0' }, 0);
        set(co, { transform: 'translateX(100%)' }, 0);
        await sleep(1700);
        await f.tap(195, 781, 700);
        set(dim, { opacity: '1' }, 320, 'ease-out');
        await set(sheet, { transform: 'translateY(0)' }, 480, PUSH);
        await sleep(900);
        await f.tap(195, 612, 560);
        set(ring, { opacity: '1' }, 200); set(dimcard, { opacity: '1' }, 200);
        await sleep(900);
        await f.tap(195, 781, 560);
        set(veil, { opacity: '1' }, 420, PUSH);
        set(under, { transform: 'translateX(-28%)' }, 420, PUSH);
        await set(co, { transform: 'translateX(0)' }, 420, PUSH);
        // the picker is covered now, so close it unseen
        set(dim, { opacity: '0' }, 0); set(sheet, { transform: 'translateY(592px)' }, 0);
        set(ring, { opacity: '0' }, 0); set(dimcard, { opacity: '0' }, 0);
        f.hide();
        await sleep(2600);
        await f.tap(47, 65, 700);
        set(veil, { opacity: '0' }, 420, PUSH);
        set(under, { transform: 'translateX(0)' }, 420, PUSH);
        await set(co, { transform: 'translateX(100%)' }, 420, PUSH);
        f.hide();
        await sleep(2600);
      }
    }

    if (reduce.matches) return;
    left();
    right();
  }

  window.DionDemo = { html: html, mount: mount };
})();
