// The home page scene: a small solar system with Bitcoin as the sun. In dark mode the sun is the
// glowing coin; in light mode it is a black hole with a turning disc of light.
// Planets keep their real order and pace: Earth (with its moon, a satellite, a space station with an
// astronaut on a spacewalk, and a network of linked nodes), then Mars, then a ringed giant.
// Every so often a rocket launches from Earth and flies to Mars.
// It is drawn on a canvas in perspective, takes the theme's colours, stops when the hero
// is off screen, and shows one still frame for visitors who ask for less motion.
(function () {
  var box = document.querySelector('[data-space]');
  if (!box) return;
  var canvas = box.querySelector('canvas');
  var coin = box.querySelector('img');
  if (!canvas || !canvas.getContext || !coin) return;
  var ctx = canvas.getContext('2d');
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var ORANGE = '#f7931a';
  var GREEN = '#12a150';
  var ink = '#0a0a0a';
  var bg = '#ffffff';
  var width = 0; // the drawing box in CSS pixels
  var height = 0;
  var padX = 0; // extra canvas around the box, so objects can swing past its edge
  var padY = 0;
  var unit = 0; // pixels per world unit
  var running = false;
  var frame = 0;
  var start = 0;

  var CAMERA = 16; // distance from the camera to the sun, in world units
  var PITCH = 0.3; // how far above the orbits we look from
  var SUN = 0.55;
  var EARTH = 0.3;
  var MARS = 0.17;

  var RED_PLANET = ['#f6b08a', '#d3603a', '#7a2a15'];
  var MOON = ['#f4f4f4', '#bdbdbd', '#6f6f6f'];
  var GIANT = ['#fbe3b0', '#d9a860', '#8a5a24'];

  function isDark() {
    var theme = document.documentElement.getAttribute('data-theme');
    if (theme) return theme === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function readColours() {
    ink = getComputedStyle(box).color;
    bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#ffffff';
  }

  // ---------- the world ----------

  var orbits = {
    earth: { r: 1.95, tilt: -0.03, speed: 0.08, phase: 0.6, wide: 1.3 },
    mars: { r: 2.95, tilt: 0.05, speed: 0.05, phase: 1.2, wide: 1.3 },
    giant: { r: 3.9, tilt: 0.04, speed: 0.028, phase: 4.4, wide: 1.3 },
  };

  var satellites = [
    { r: 0.5, tilt: 0.9, speed: 0.7, phase: 0 },
    { r: 0.62, tilt: -0.5, speed: 0.5, phase: 2.5 },
  ];
  var STATION = 1; // the second satellite is the space station the astronaut works on
  var moon = { r: 0.75, tilt: 0.25, speed: 0.32, phase: 1 };
  var TRIP = 18; // seconds between two launches to Mars
  var FLIGHT = 0.6; // share of that time the rocket is in flight

  // Nodes spread evenly over Earth (a Fibonacci lattice), linked to their two nearest neighbours.
  var nodes = [];
  var NODE_COUNT = 16;
  for (var i = 0; i < NODE_COUNT; i++) {
    var ny = 1 - (i / (NODE_COUNT - 1)) * 2;
    var nr = Math.sqrt(1 - ny * ny);
    var na = i * 2.399963;
    nodes.push([Math.cos(na) * nr, ny, Math.sin(na) * nr]);
  }
  var links = [];
  var seen = {};
  nodes.forEach(function (n, i) {
    nodes
      .map(function (m, j) {
        return { j: j, d: (n[0] - m[0]) * (n[0] - m[0]) + (n[1] - m[1]) * (n[1] - m[1]) + (n[2] - m[2]) * (n[2] - m[2]) };
      })
      .filter(function (o) {
        return o.j !== i;
      })
      .sort(function (p, q) {
        return p.d - q.d;
      })
      .slice(0, 2)
      .forEach(function (o) {
        var key = Math.min(i, o.j) + '-' + Math.max(i, o.j);
        if (!seen[key]) {
          seen[key] = true;
          links.push([i, o.j]);
        }
      });
  });

  // Faint stars on a far sphere.
  var stars = [];
  for (var s = 0; s < 80; s++) {
    var sy = Math.random() * 2 - 1;
    var sr = Math.sqrt(1 - sy * sy);
    var sa = Math.random() * Math.PI * 2;
    stars.push({ x: Math.cos(sa) * sr * 8, y: sy * 5, z: Math.sin(sa) * sr * 8, twinkle: Math.random() * 6 });
  }

  // ---------- geometry ----------

  function project(x, y, z) {
    var cp = Math.cos(PITCH);
    var sp = Math.sin(PITCH);
    var y2 = y * cp - z * sp;
    var z2 = y * sp + z * cp;
    var f = CAMERA / (CAMERA + z2);
    return { x: padX + width / 2 + x * f * unit, y: padY + height / 2 + y2 * f * unit, z: z2, f: f };
  }

  // A point on a circle of radius r, tilted and turned, around a centre.
  function circlePoint(o, angle, centre) {
    var x = o.r * Math.cos(angle);
    var z = o.r * Math.sin(angle);
    var y = -z * Math.sin(o.tilt);
    z = z * Math.cos(o.tilt);
    var turn = o.turn || 0;
    var c = Math.cos(turn);
    var s = Math.sin(turn);
    var p = [x * c - z * s, y, x * s + z * c];
    // Orbits around the sun are drawn wider than they are deep, so they spread across the hero.
    if (o.wide) p[0] *= o.wide;
    if (centre) {
      p[0] += centre[0];
      p[1] += centre[1];
      p[2] += centre[2];
    }
    return p;
  }

  function spinY(p, a) {
    var c = Math.cos(a);
    var s = Math.sin(a);
    return [p[0] * c - p[2] * s, p[1], p[0] * s + p[2] * c];
  }

  // Further away means fainter.
  function fade(z) {
    var t = (z + 4.5) / 9;
    return Math.max(0.25, Math.min(1, 1 - t * 0.65));
  }

  // ---------- the drawings (each fits a box from -50 to 50) ----------

  function shape(fn, x, y, px, angle, alpha, t) {
    var k = px / 100;
    ctx.save();
    ctx.translate(x, y);
    if (angle) ctx.rotate(angle);
    ctx.scale(k, k);
    ctx.globalAlpha = alpha;
    ctx.lineWidth = Math.max(1.1, 1.5 * (px / 40)) / k;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = ink;
    ctx.fillStyle = bg;
    fn(t);
    ctx.restore();
  }

  function rounded(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function line(x1, y1, x2, y2) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  var draw = {
    computer: function () {
      rounded(-34, -26, 68, 42, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ORANGE;
      ctx.fillRect(-18, -14, 12, 12);
      line(2, -12, 22, -12);
      line(2, -2, 16, -2);
      line(0, 16, 0, 26);
      line(-14, 28, 14, 28);
    },
    miner: function (t) {
      rounded(-40, -24, 80, 48, 5);
      ctx.fill();
      ctx.stroke();
      [-18, 18].forEach(function (cx) {
        ctx.beginPath();
        ctx.arc(cx, 0, 14, 0, Math.PI * 2);
        ctx.stroke();
        for (var b = 0; b < 3; b++) {
          var a = t * 9 + (b * Math.PI * 2) / 3;
          line(cx, 0, cx + Math.cos(a) * 11, Math.sin(a) * 11);
        }
      });
      ctx.fillStyle = GREEN;
      ctx.fillRect(31, -19, 5, 5);
    },
    dish: function (t) {
      line(-14, 30, 0, 8);
      line(14, 30, 0, 8);
      line(-20, 30, 20, 30);
      ctx.save();
      ctx.rotate(-0.5 + Math.sin(t * 0.6) * 0.15);
      ctx.beginPath();
      ctx.moveTo(-32, -8);
      ctx.quadraticCurveTo(0, 30, 32, -8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      line(0, 6, 0, -28);
      ctx.fillStyle = ORANGE;
      ctx.beginPath();
      ctx.arc(0, -30, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    },
    satellite: function (t) {
      [-52, 22].forEach(function (x) {
        ctx.fillStyle = bg;
        ctx.fillRect(x, -13, 30, 26);
        ctx.strokeRect(x, -13, 30, 26);
        line(x + 10, -13, x + 10, 13);
        line(x + 20, -13, x + 20, 13);
        line(x, 0, x + 30, 0);
      });
      line(-22, 0, -12, 0);
      line(12, 0, 22, 0);
      ctx.fillStyle = bg;
      rounded(-12, -15, 24, 30, 4);
      ctx.fill();
      ctx.stroke();
      line(0, -15, 0, -24);
      ctx.beginPath();
      ctx.ellipse(0, -27, 11, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      line(0, -27, 7, -38);
      ctx.fillStyle = Math.sin(t * 4) > 0 ? ORANGE : bg;
      ctx.beginPath();
      ctx.arc(7, -39, 3.5, 0, Math.PI * 2);
      ctx.fill();
    },
    spaceship: function (t) {
      var flame = 12 + Math.sin(t * 22) * 4;
      ctx.fillStyle = ORANGE;
      ctx.beginPath();
      ctx.moveTo(-30, -7);
      ctx.lineTo(-30 - flame, 0);
      ctx.lineTo(-30, 7);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.moveTo(-14, -11);
      ctx.lineTo(-34, -26);
      ctx.lineTo(-28, -10);
      ctx.closePath();
      ctx.moveTo(-14, 11);
      ctx.lineTo(-34, 26);
      ctx.lineTo(-28, 10);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.moveTo(48, 0);
      ctx.bezierCurveTo(30, -15, -10, -16, -30, -11);
      ctx.lineTo(-30, 11);
      ctx.bezierCurveTo(-10, 16, 30, 15, 48, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(16, 0, 6, 0, Math.PI * 2);
      ctx.stroke();
      line(-4, -9, -4, 9);
    },
    astronaut: function () {
      rounded(-22, -6, 44, 38, 7);
      ctx.fill();
      ctx.stroke();
      ctx.lineWidth *= 2.2;
      line(-17, 6, -32, 20);
      line(17, 4, 33, -8);
      line(-8, 30, -11, 46);
      line(8, 30, 13, 44);
      ctx.lineWidth /= 2.2;
      rounded(-16, -2, 32, 34, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ORANGE;
      ctx.fillRect(-5, 6, 10, 10);
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(0, -18, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.ellipse(2, -18, 12, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = bg;
      ctx.beginPath();
      ctx.arc(2, -18, 7, -2.6, -1.9);
      ctx.stroke();
    },
  };

  // ---------- the sun and Earth ----------

  // Light mode: a black hole. A disc of light turns around it, the far half behind the hole and the near half in front.
  function blackHole(c, r, t) {
    var rx = r * 2.4;
    var ry = r * 0.52;
    var tilt = -0.1;
    function disc(from, to) {
      ctx.strokeStyle = ORANGE;
      ctx.setLineDash([r * 0.45, r * 0.16]);
      [0.95, 0.65, 0.4, 0.22].forEach(function (alpha, k) {
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 2.2 - k * 0.4;
        // Positive offset runs the dashes against the drawing direction, so the disc turns the way the planets do.
        ctx.lineDashOffset = t * r * (1.6 - k * 0.25);
        ctx.beginPath();
        ctx.ellipse(c.x, c.y, rx * (0.72 + k * 0.14), ry * (0.72 + k * 0.14), tilt, from, to);
        ctx.stroke();
      });
      ctx.setLineDash([]);
      ctx.globalAlpha = 1;
    }
    disc(Math.PI, Math.PI * 2);
    // Light bent over the top of the hole.
    ctx.strokeStyle = ORANGE;
    ctx.globalAlpha = 0.5;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(c.x, c.y, r * 1.32, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#0a0a0a';
    ctx.beginPath();
    ctx.arc(c.x, c.y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(c.x, c.y, r * 1.05, 0, Math.PI * 2);
    ctx.stroke();
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(0.24);
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 ' + Math.round(r * 1.2) + 'px system-ui, -apple-system, "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('\u20bf', 0, r * 0.05);
    ctx.restore();
    disc(0, Math.PI);
  }

  function drawSun(t) {
    var c = project(0, 0, 0);
    var r = SUN * unit * c.f;
    ctx.globalAlpha = 1;
    if (!isDark()) {
      blackHole(c, r, t);
      return;
    }
    // A sun's light: a wide warm haze that breathes slowly around the coin.
    var breathe = 1 + 0.05 * Math.sin(t * 1.1);
    var haze = ctx.createRadialGradient(c.x, c.y, r, c.x, c.y, r * 3.2 * breathe);
    haze.addColorStop(0, 'rgba(255, 176, 64, 0.24)');
    haze.addColorStop(0.35, 'rgba(247, 147, 26, 0.08)');
    haze.addColorStop(1, 'rgba(247, 147, 26, 0)');
    ctx.fillStyle = haze;
    ctx.beginPath();
    ctx.arc(c.x, c.y, r * 3.2 * breathe, 0, Math.PI * 2);
    ctx.fill();
    if (coin.complete && coin.naturalWidth) ctx.drawImage(coin, c.x - r, c.y - r, r * 2, r * 2);
  }

  // A round body lit from the sun's side: Mars, the moon and the giant.
  function ball(centre, radius, colours) {
    var c = project(centre[0], centre[1], centre[2]);
    var r = radius * unit * c.f;
    var sun = project(0, 0, 0);
    var dx = sun.x - c.x;
    var dy = sun.y - c.y;
    var dl = Math.sqrt(dx * dx + dy * dy) || 1;
    var lx = c.x + (dx / dl) * r * 0.5;
    var ly = c.y + (dy / dl) * r * 0.5;
    var fill = ctx.createRadialGradient(lx, ly, r * 0.05, c.x, c.y, r * 1.1);
    fill.addColorStop(0, colours[0]);
    fill.addColorStop(0.55, colours[1]);
    fill.addColorStop(1, colours[2]);
    ctx.globalAlpha = 1;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(c.x, c.y, r, 0, Math.PI * 2);
    ctx.fill();
    return { c: c, r: r };
  }

  // The giant and its ring: the far half of the ring behind the planet, the near half in front.
  function giant(centre) {
    var c = project(centre[0], centre[1], centre[2]);
    var r = 0.34 * unit * c.f;
    function ring(from, to) {
      ctx.globalAlpha = 1;
      ctx.strokeStyle = '#c9a15e';
      ctx.lineWidth = Math.max(1.5, r * 0.16);
      ctx.beginPath();
      ctx.ellipse(c.x, c.y, r * 1.9, r * 0.45, -0.28, from, to);
      ctx.stroke();
      ctx.strokeStyle = '#e8cf9c';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(c.x, c.y, r * 2.25, r * 0.55, -0.28, from, to);
      ctx.stroke();
    }
    ring(Math.PI, Math.PI * 2);
    ball(centre, 0.34, GIANT);
    ring(0, Math.PI);
  }

  // Earth: a blue globe lit from the sun's side, with turning lines of latitude and longitude,
  // and its network of nodes on the side that faces us.
  function drawEarth(centre, t) {
    var c = project(centre[0], centre[1], centre[2]);
    var r = EARTH * unit * c.f;
    var sun = project(0, 0, 0);
    var dx = sun.x - c.x;
    var dy = sun.y - c.y;
    var dl = Math.sqrt(dx * dx + dy * dy) || 1;
    var lx = c.x + (dx / dl) * r * 0.5;
    var ly = c.y + (dy / dl) * r * 0.5;
    var spin = t * 0.25;

    ctx.globalAlpha = 1;
    var sea = ctx.createRadialGradient(lx, ly, r * 0.1, c.x, c.y, r * 1.1);
    sea.addColorStop(0, '#7cc0f2');
    sea.addColorStop(0.55, '#2f7fd0');
    sea.addColorStop(1, '#14427e');
    ctx.fillStyle = sea;
    ctx.beginPath();
    ctx.arc(c.x, c.y, r, 0, Math.PI * 2);
    ctx.fill();

    // Lines on the globe, only where they face us.
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.lineWidth = 0.8;
    function globeLine(pointAt) {
      ctx.beginPath();
      var drawing = false;
      for (var k = 0; k <= 32; k++) {
        var p = pointAt((k / 32) * Math.PI * 2);
        var q = project(centre[0] + p[0] * EARTH, centre[1] + p[1] * EARTH, centre[2] + p[2] * EARTH);
        if (q.z < c.z) {
          if (drawing) ctx.lineTo(q.x, q.y);
          else ctx.moveTo(q.x, q.y);
          drawing = true;
        } else {
          drawing = false;
        }
      }
      ctx.stroke();
    }
    for (var m = 0; m < 4; m++) {
      globeLine(function (a) {
        return spinY([Math.cos(a), Math.sin(a), 0], spin + (m * Math.PI) / 4);
      });
    }
    [-0.5, 0, 0.5].forEach(function (lat) {
      var ry = Math.sin(lat);
      var rr = Math.cos(lat);
      globeLine(function (a) {
        return [Math.cos(a) * rr, ry, Math.sin(a) * rr];
      });
    });

    // The network: orange links and nodes on the near side.
    var placed = nodes.map(function (n) {
      var p = spinY(n, spin);
      return project(centre[0] + p[0] * EARTH * 1.02, centre[1] + p[1] * EARTH * 1.02, centre[2] + p[2] * EARTH * 1.02);
    });
    ctx.strokeStyle = ORANGE;
    ctx.lineWidth = 1.2;
    links.forEach(function (l) {
      var a1 = placed[l[0]];
      var a2 = placed[l[1]];
      if (a1.z >= c.z || a2.z >= c.z) return;
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.moveTo(a1.x, a1.y);
      ctx.lineTo(a2.x, a2.y);
      ctx.stroke();
    });
    placed.forEach(function (q, i) {
      if (q.z >= c.z) return;
      ctx.globalAlpha = 1;
      ctx.fillStyle = i === 5 ? GREEN : ORANGE;
      var w = 2.4 * q.f;
      ctx.fillRect(q.x - w / 2, q.y - w / 2, w, w);
    });

    // Night side: shade away from the sun.
    var shade = ctx.createRadialGradient(lx, ly, r * 0.6, c.x, c.y, r * 1.35);
    shade.addColorStop(0, 'rgba(0, 0, 0, 0)');
    shade.addColorStop(1, 'rgba(0, 0, 0, 0.45)');
    ctx.globalAlpha = 1;
    ctx.fillStyle = shade;
    ctx.beginPath();
    ctx.arc(c.x, c.y, r, 0, Math.PI * 2);
    ctx.fill();

  }

  // ---------- one frame ----------

  function render(time) {
    var t = time / 1000;
    ctx.clearRect(0, 0, width + padX * 2, height + padY * 2);
    var items = [];
    function add(z, fn) {
      items.push({ z: z, fn: fn });
    }

    stars.forEach(function (st) {
      var q = project(st.x, st.y, st.z);
      add(50, function () {
        ctx.globalAlpha = 0.1 + 0.12 * Math.sin(t * 1.3 + st.twinkle);
        ctx.fillStyle = ink;
        ctx.fillRect(q.x - 0.8, q.y - 0.8, 1.6, 1.6);
      });
    });

    // In light mode the orbits show as dotted lines.
    if (!isDark()) {
      Object.keys(orbits).forEach(function (name) {
        var o = orbits[name];
        var steps = 150;
        for (var k = 0; k < steps; k++) {
          var p = circlePoint(o, (k / steps) * Math.PI * 2);
          var q = project(p[0], p[1], p[2]);
          add(q.z + 0.01, (function (q) {
            return function () {
              ctx.globalAlpha = 0.5 * fade(q.z);
              ctx.fillStyle = ink;
              ctx.beginPath();
              ctx.arc(q.x, q.y, 0.9, 0, Math.PI * 2);
              ctx.fill();
            };
          })(q));
        }
      });
    }

    add(0, function () {
      drawSun(t);
    });

    // Earth, its moon, a satellite, and the space station with an astronaut on a tether.
    var e = orbits.earth;
    var earthAt = circlePoint(e, e.phase + t * e.speed);
    var ec = project(earthAt[0], earthAt[1], earthAt[2]);
    add(ec.z, function () {
      drawEarth(earthAt, t);
    });

    var mp = circlePoint(moon, moon.phase + t * moon.speed, earthAt);
    var mq = project(mp[0], mp[1], mp[2]);
    add(mq.z, function () {
      ball(mp, 0.08, MOON);
    });

    satellites.forEach(function (sat, n) {
      var angle = sat.phase + t * sat.speed;
      var p = circlePoint(sat, angle, earthAt);
      var q = project(p[0], p[1], p[2]);
      add(q.z, function () {
        shape(draw.satellite, q.x, q.y, unit * 0.3 * q.f, Math.sin(t * 0.4 + sat.phase) * 0.3, fade(q.z), t);
      });
      if (n !== STATION) return;
      var a = circlePoint(sat, angle - 0.32, earthAt);
      a[1] -= 0.06 + Math.sin(t * 0.8) * 0.03;
      var aq = project(a[0], a[1], a[2]);
      add((q.z + aq.z) / 2, function () {
        ctx.globalAlpha = 0.6 * fade(aq.z);
        ctx.strokeStyle = ink;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(q.x, q.y);
        ctx.quadraticCurveTo((q.x + aq.x) / 2, Math.max(q.y, aq.y) + 6, aq.x, aq.y);
        ctx.stroke();
      });
      add(aq.z, function () {
        shape(draw.astronaut, aq.x, aq.y, unit * 0.26 * aq.f, Math.sin(t * 0.6) * 0.5, fade(aq.z), t);
      });
    });

    // Mars and the ringed giant.
    var ma = orbits.mars;
    var marsAt = circlePoint(ma, ma.phase + t * ma.speed);
    var mrq = project(marsAt[0], marsAt[1], marsAt[2]);
    add(mrq.z, function () {
      ball(marsAt, MARS, RED_PLANET);
    });

    var go = orbits.giant;
    var gp = circlePoint(go, go.phase + t * go.speed);
    var gq = project(gp[0], gp[1], gp[2]);
    add(gq.z, function () {
      giant(gp);
    });

    // A rocket leaves Earth, swings outward and lands on Mars, then the next one launches.
    var u = (t % TRIP) / TRIP;
    if (u < FLIGHT) {
      var flight = u / FLIGHT;
      var eased = 0.5 - 0.5 * Math.cos(Math.PI * flight);
      var mid = [(earthAt[0] + marsAt[0]) / 2, 0, (earthAt[2] + marsAt[2]) / 2];
      var ml = Math.sqrt(mid[0] * mid[0] + mid[2] * mid[2]) || 1;
      var far = Math.max(
        Math.sqrt(earthAt[0] * earthAt[0] + earthAt[2] * earthAt[2]),
        Math.sqrt(marsAt[0] * marsAt[0] + marsAt[2] * marsAt[2])
      );
      var bulge = (far * 1.1) / ml;
      var ctrl = [mid[0] * bulge, 0, mid[2] * bulge];
      var toward = function (from, to, by) {
        var dx = to[0] - from[0];
        var dz = to[2] - from[2];
        var d = Math.sqrt(dx * dx + dz * dz) || 1;
        return [from[0] + (dx / d) * by, from[1], from[2] + (dz / d) * by];
      };
      var p0 = toward(earthAt, ctrl, EARTH * 1.15);
      var p1 = toward(marsAt, ctrl, MARS * 1.4);
      var along = function (k) {
        var a = (1 - k) * (1 - k);
        var b = 2 * (1 - k) * k;
        var c = k * k;
        return [a * p0[0] + b * ctrl[0] + c * p1[0], a * p0[1] + b * ctrl[1] + c * p1[1], a * p0[2] + b * ctrl[2] + c * p1[2]];
      };
      var rp = along(eased);
      var rn = along(Math.min(1, eased + 0.01));
      var rq = project(rp[0], rp[1], rp[2]);
      var rq2 = project(rn[0], rn[1], rn[2]);
      var grow = Math.max(0.3, Math.min(1, flight / 0.12, (1 - flight) / 0.12));
      add(rq.z, function () {
        // The trail it leaves behind.
        ctx.fillStyle = ORANGE;
        for (var k = 1; k <= 14; k++) {
          var back = eased - k * 0.022;
          if (back < 0) break;
          var tp = along(back);
          var tq = project(tp[0], tp[1], tp[2]);
          ctx.globalAlpha = 0.55 * (1 - k / 15);
          ctx.fillRect(tq.x - 1, tq.y - 1, 2, 2);
        }
        shape(draw.spaceship, rq.x, rq.y, unit * 0.42 * rq.f * grow, Math.atan2(rq2.y - rq.y, rq2.x - rq.x), 1, t);
      });
    }

    items.sort(function (p, q) {
      return q.z - p.z;
    });
    items.forEach(function (d) {
      d.fn();
    });
    ctx.globalAlpha = 1;
  }

  // ---------- sizing and running ----------

  function resize() {
    var rect = box.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    padX = width * 0.06;
    padY = height * 0.1;
    unit = width / 2 / 5.6;
    var ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round((width + padX * 2) * ratio);
    canvas.height = Math.round((height + padY * 2) * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    render(still ? 9000 : performance.now() - start);
  }

  function loop(now) {
    if (!running) return;
    render(now - start);
    frame = requestAnimationFrame(loop);
  }

  function play() {
    if (running || still) return;
    running = true;
    frame = requestAnimationFrame(loop);
  }

  function pause() {
    running = false;
    cancelAnimationFrame(frame);
  }

  readColours();
  start = performance.now();
  box.classList.add('is-3d');
  resize();
  if (!coin.complete) coin.addEventListener('load', resize);
  window.addEventListener('resize', resize);

  new MutationObserver(function () {
    readColours();
    if (!running) resize();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) play();
      else pause();
    }).observe(box);
  } else {
    play();
  }

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) pause();
    else if (box.getBoundingClientRect().bottom > 0) play();
  });
})();
