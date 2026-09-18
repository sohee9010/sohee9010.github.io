/* ===================================
   Ribbon Glow - vanilla JS WebGL2 background
   (ported from Originkit React component)
   =================================== */
(function () {
  'use strict';

  var MAX_DPR = 2;
  var NAME = 'RibbonGlow';

  var LAYERS = 84;
  var TWIST = 1.25;
  var DRAG = 0.18;

  var VERT_SRC = [
    '#version 300 es',
    'const vec2 P[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));',
    'void main() { gl_Position = vec4(P[gl_VertexID], 0.0, 1.0); }'
  ].join('\n');

  var FIELD_SRC = [
    '#version 300 es',
    'precision highp float;',
    'uniform vec2 uRes;',
    'uniform float uTime;',
    'uniform vec3 uC1;',
    'uniform vec3 uC2;',
    'uniform float uSize;',
    'uniform float uAngle;',
    'uniform vec2 uMouse;',
    'uniform float uOn;',
    'uniform float uReach;',
    'uniform vec2 uVel;',
    'out vec4 o;',
    '',
    'const float TAU = 6.28318530718;',
    'const float LAYERS = ' + LAYERS.toFixed(1) + ';',
    'const float TWIST = ' + TWIST.toFixed(3) + ';',
    'const float DRAG = ' + DRAG.toFixed(3) + ';',
    'const float GAIN = 0.62;',
    'const vec2 CENTRE = vec2(-0.62, 0.24);',
    'const float TILT = 0.6;',
    'const float ZOOM = 1.05;',
    'const float THETA = 2.13;',
    'const float SHEAR = 0.963;',
    'const float SHRINK = 0.953;',
    'const vec2 WARP_FREQ = vec2(0.42, 2.4);',
    'const vec2 WARP_AMP = vec2(0.13, 0.027);',
    'const vec2 ASPECT = vec2(2.1, 0.17);',
    'const float OFFSET = 0.36;',
    'const float GLOW = 0.0021;',
    'const float SOFT = 0.0019;',
    'const float FALLOFF = 0.37;',
    'const float PHASE = 12.0;',
    'const float CYCLE = 0.16;',
    'const float HUE_TRAVEL = 2.0;',
    '',
    'mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }',
    '',
    'void main() {',
    '  vec2 R = uRes;',
    '  vec2 pos = (gl_FragCoord.xy - 0.5 * R) / R.y;',
    '',
    '  vec2 d = pos - uMouse;',
    '  float w = uOn * exp(-dot(d, d) / (uReach * uReach));',
    '  if (w > 1e-4) pos = uMouse + rot(w * TWIST) * d * (1.0 - 0.3 * min(w, 1.0)) - uVel * min(w, 1.0) * DRAG;',
    '',
    '  pos = rot(uAngle) * pos / uSize;',
    '  float t = uTime * 0.49 + PHASE;',
    '  float breath = (-sin(uTime * 0.735) + sin(uTime * 0.49 + 1.0)) * 0.25 + 0.5;',
    '  vec2 u = rot(TILT) * ((pos - CENTRE) * (ZOOM - breath * 0.085));',
    '  mat2 fold = mat2(cos(THETA), sin(THETA), -SHEAR, cos(THETA));',
    '',
    '  vec3 col = vec3(0.0);',
    '  for (float i = 1.0; i <= LAYERS; i += 1.0) {',
    '    u.x -= sin(u.y * WARP_FREQ.x + t + i * 0.007) * WARP_AMP.x;',
    '    u.y -= sin(u.x * WARP_FREQ.y - t + i * 0.02) * WARP_AMP.y;',
    '    u = fold * u * SHRINK;',
    '    vec2 q = (u - vec2(OFFSET + breath * 0.1, 0.0)) * ASPECT;',
    '    float g = GLOW / (dot(q, q) + SOFT) * (0.25 + breath * 0.4);',
    '    float r = length(u);',
    '    float k = sin(i * CYCLE + t * 1.2 + r * HUE_TRAVEL) * 0.5 + 0.5;',
    '    col += g * mix(uC1, uC2, k) * (0.62 + 0.5 * k) * exp2(-r * FALLOFF);',
    '  }',
    '  vec3 x = max(col * GAIN, 0.0);',
    '  col = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14);',
    '  col = pow(clamp(col, 0.0, 1.0), vec3(0.85, 0.92, 0.98));',
    '  col *= 1.0 - smoothstep(0.5, 1.6, length(pos)) * 0.07;',
    '  o = vec4(col, 1.0);',
    '}'
  ].join('\n');

  var FINISH_SRC = [
    '#version 300 es',
    'precision highp float;',
    'uniform sampler2D uField;',
    'uniform vec2 uRes;',
    'uniform float uTime;',
    'uniform vec3 uBg;',
    'uniform float uPaper;',
    'out vec4 o;',
    '',
    'float ign(vec2 p, float f) { p += 5.588238 * mod(f, 64.0); return fract(52.9829189 * fract(0.06711056 * p.x + 0.00583715 * p.y)); }',
    '',
    'void main() {',
    '  vec2 frag = gl_FragCoord.xy;',
    '  vec3 L = max(texture(uField, frag / uRes).rgb, 0.0);',
    '',
    '  vec3 dark = uBg + L * (1.0 - uBg);',
    '  float strength = clamp(max(L.r, max(L.g, L.b)), 0.0, 1.0);',
    '  vec3 paper = uBg * (1.0 - strength) + L * 0.96;',
    '  vec3 col = mix(dark, paper, uPaper);',
    '  col += (ign(frag, floor(uTime * 24.0)) - 0.5) / 255.0;',
    '  o = vec4(clamp(col, 0.0, 1.0), 1.0);',
    '}'
  ].join('\n');

  var colorCache = {};

  function parseColor(input) {
    if (!input) return null;
    var key = String(input);
    if (Object.prototype.hasOwnProperty.call(colorCache, key)) return colorCache[key];
    var s = key.trim();
    var out = null;
    if (s.charAt(0) === '#') {
      var h = s.slice(1);
      if (h.length === 3 || h.length === 4) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
      if (h.length >= 6) {
        var r = parseInt(h.slice(0, 2), 16);
        var g = parseInt(h.slice(2, 4), 16);
        var b = parseInt(h.slice(4, 6), 16);
        if (isFinite(r) && isFinite(g) && isFinite(b)) out = [r / 255, g / 255, b / 255];
      }
    } else {
      var m = s.match(/^(rgba?|hsla?)\(([^)]*)\)/i);
      if (m) {
        var parts = m[2].split(/[\s,/]+/).filter(Boolean);
        var f = function (i) { return parseFloat(parts[i]); };
        if (parts.length >= 3 && [0, 1, 2].every(function (i) { return isFinite(f(i)); })) {
          if (m[1].toLowerCase().indexOf('rgb') === 0) {
            var ch = function (i) { return parts[i].slice(-1) === '%' ? f(i) / 100 : f(i) / 255; };
            out = [ch(0), ch(1), ch(2)];
          } else {
            var hh = (((f(0) % 360) + 360) % 360) / 360;
            var ss = f(1) / 100;
            var ll = f(2) / 100;
            var q = ll < 0.5 ? ll * (1 + ss) : ll + ss - ll * ss;
            var p = 2 * ll - q;
            var hue = function (t) {
              if (t < 0) t += 1;
              if (t > 1) t -= 1;
              if (t < 1 / 6) return p + (q - p) * 6 * t;
              if (t < 1 / 2) return q;
              if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
              return p;
            };
            out = [hue(hh + 1 / 3), hue(hh), hue(hh - 1 / 3)];
          }
          out = out.map(function (c) { return Math.min(1, Math.max(0, c)); });
        }
      }
    }
    colorCache[key] = out;
    return out;
  }

  function color(input, fallback) {
    return parseColor(input) || parseColor(fallback);
  }

  function num(v, fb) {
    return typeof v === 'number' && isFinite(v) ? v : fb;
  }

  function clampN(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function compileShader(gl, type, src, label) {
    var sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error(NAME + ' ' + label + ' shader:', gl.getShaderInfoLog(sh));
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  }

  function link(gl, frag, label) {
    var vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC, label);
    var fs = compileShader(gl, gl.FRAGMENT_SHADER, frag, label);
    if (!vs || !fs) return null;
    var prog = gl.createProgram();
    if (!prog) return null;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error(NAME + ' ' + label + ' link:', gl.getProgramInfoLog(prog));
      gl.deleteProgram(prog);
      return null;
    }
    return prog;
  }

  function locations(gl, prog, names) {
    var out = {};
    for (var i = 0; i < names.length; i++) out[names[i]] = gl.getUniformLocation(prog, names[i]);
    return out;
  }

  function fieldTarget(gl) {
    var fbo = gl.createFramebuffer();
    var tex = null;
    var w = 0, h = 0;
    var half = !!gl.getExtension('EXT_color_buffer_float');
    return {
      fbo: fbo,
      texture: function () { return tex; },
      width: function () { return w; },
      height: function () { return h; },
      resize: function (nw, nh) {
        if (nw === w && nh === h && tex) return;
        for (var attempt = 0; attempt < 2; attempt++) {
          if (tex) gl.deleteTexture(tex);
          tex = gl.createTexture();
          gl.bindTexture(gl.TEXTURE_2D, tex);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
          gl.texImage2D(gl.TEXTURE_2D, 0, half ? gl.RGBA16F : gl.RGBA8, nw, nh, 0, gl.RGBA, half ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE, null);
          gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
          gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
          var ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
          gl.bindFramebuffer(gl.FRAMEBUFFER, null);
          if (ok || !half) break;
          half = false;
        }
        w = nw;
        h = nh;
      },
      dispose: function () {
        if (tex) gl.deleteTexture(tex);
        gl.deleteFramebuffer(fbo);
      }
    };
  }

  function trackPointer(root) {
    var p = { tx: 0, ty: 0, inside: false };
    function read(e) {
      var r = root.getBoundingClientRect();
      var sx = root.offsetWidth / (r.width || 1);
      var sy = root.offsetHeight / (r.height || 1);
      p.tx = (e.clientX - r.left) * sx;
      p.ty = (e.clientY - r.top) * sy;
      p.inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    }
    function out(e) {
      if (!e.relatedTarget) p.inside = false;
    }
    window.addEventListener('pointermove', read, { passive: true });
    window.addEventListener('pointerdown', read, { passive: true });
    document.addEventListener('pointerout', out);
    return {
      p: p,
      dispose: function () {
        window.removeEventListener('pointermove', read);
        window.removeEventListener('pointerdown', read);
        document.removeEventListener('pointerout', out);
      }
    };
  }

  var DEFAULTS = {
    background: '#0B0A10',
    color1: '#2FD3F2',
    color2: '#7B61FF'
  };

  function initRibbonGlow(container, props) {
    props = props || {};
    if (typeof container === 'string') container = document.getElementById(container);
    if (!container) return null;

    var opts = {
      background: props.background || DEFAULTS.background,
      color1: props.color1 || DEFAULTS.color1,
      color2: props.color2 || DEFAULTS.color2,
      speed: clampN(num(props.speed, 50), 0, 100) / 50,
      size: clampN(num(props.size, 100), 50, 200) / 100,
      angle: (clampN(num(props.angle, -180), -180, 180) * Math.PI) / 180,
      hover: clampN(num(props.hover, 100), 0, 200) / 100,
      reach: clampN(num(props.reach, 240), 10, 800)
    };

    if (window.getComputedStyle(container).position === 'static') {
      container.style.position = 'relative';
    }
    container.style.overflow = 'hidden';

    var canvas = document.createElement('canvas');
    canvas.style.position = 'absolute';
    canvas.style.inset = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.display = 'block';
    container.appendChild(canvas);

    var gl = canvas.getContext('webgl2', { antialias: false, alpha: false, depth: false, stencil: false });
    if (!gl) {
      console.error(NAME + ': WebGL2 unavailable');
      canvas.remove();
      return null;
    }

    var field = link(gl, FIELD_SRC, 'field');
    var finish = link(gl, FINISH_SRC, 'finish');
    if (!field || !finish) return null;

    var uf = locations(gl, field, ['uRes', 'uTime', 'uC1', 'uC2', 'uSize', 'uAngle', 'uMouse', 'uOn', 'uReach', 'uVel']);
    var un = locations(gl, finish, ['uField', 'uRes', 'uTime', 'uBg', 'uPaper']);
    var vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    var target = fieldTarget(gl);
    var pointer = trackPointer(container);
    var ptr = pointer.p;

    var mx = 0, my = 0, vx = 0, vy = 0, on = 0;
    var raf = 0, last = -1, clock = 0;

    function render(now) {
      raf = requestAnimationFrame(render);
      var dt = last < 0 ? 0 : clampN((now - last) / 1000, 0, 0.05);
      last = now;
      clock = (clock + dt * opts.speed) % 3600;

      var dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      var cw = canvas.clientWidth || 1200;
      var ch = canvas.clientHeight || 800;
      var bw = Math.max(1, Math.round(cw * dpr));
      var bh = Math.max(1, Math.round(ch * dpr));
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw;
        canvas.height = bh;
      }
      target.resize(Math.max(1, Math.round(bw / 2)), Math.max(1, Math.round(bh / 2)));

      var present = ptr.inside ? 1 : 0;
      if (present && on < 0.02) {
        mx = ptr.tx;
        my = ptr.ty;
      }
      on += (present - on) * (1 - Math.exp(-dt * 5));
      var k = 1 - Math.exp(-dt * 16);
      var nx = mx + (ptr.tx - mx) * k;
      var ny = my + (ptr.ty - my) * k;
      if (dt > 0) {
        var kv = 1 - Math.exp(-dt * 8);
        vx += ((nx - mx) / dt - vx) * kv;
        vy += ((ny - my) / dt - vy) * kv;
      }
      mx = nx;
      my = ny;
      var vLen = Math.hypot(vx, vy) / ch;
      var vCap = vLen > 3 ? 3 / vLen : 1;

      var c1 = color(opts.color1, DEFAULTS.color1);
      var c2 = color(opts.color2, DEFAULTS.color2);
      var bg = color(opts.background, DEFAULTS.background);
      var bgLum = 0.2126 * bg[0] + 0.7152 * bg[1] + 0.0722 * bg[2];

      gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
      gl.viewport(0, 0, target.width(), target.height());
      gl.useProgram(field);
      gl.uniform2f(uf.uRes, target.width(), target.height());
      gl.uniform1f(uf.uTime, clock);
      gl.uniform3f(uf.uC1, c1[0], c1[1], c1[2]);
      gl.uniform3f(uf.uC2, c2[0], c2[1], c2[2]);
      gl.uniform1f(uf.uSize, opts.size);
      gl.uniform1f(uf.uAngle, opts.angle);
      gl.uniform2f(uf.uMouse, (mx - cw / 2) / ch, (ch / 2 - my) / ch);
      gl.uniform1f(uf.uOn, on * opts.hover);
      gl.uniform1f(uf.uReach, opts.reach / ch);
      gl.uniform2f(uf.uVel, (vx / ch) * vCap, (-vy / ch) * vCap);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, bw, bh);
      gl.useProgram(finish);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, target.texture());
      gl.uniform1i(un.uField, 0);
      gl.uniform2f(un.uRes, bw, bh);
      gl.uniform1f(un.uTime, clock);
      gl.uniform3f(un.uBg, bg[0], bg[1], bg[2]);
      gl.uniform1f(un.uPaper, clampN((bgLum - 0.35) / 0.3, 0, 1));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    raf = requestAnimationFrame(render);

    return {
      canvas: canvas,
      destroy: function () {
        cancelAnimationFrame(raf);
        pointer.dispose();
        target.dispose();
        gl.deleteVertexArray(vao);
        gl.deleteProgram(field);
        gl.deleteProgram(finish);
        if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
      }
    };
  }

  window.initRibbonGlow = initRibbonGlow;
})();
