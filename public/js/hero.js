// The moving streaks behind the home page hero. They take the theme's text colour,
// stop when the hero is off screen, and stay still for visitors who ask for less motion.
(function () {
  var canvas = document.querySelector('[data-streaks]');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var streaks = [];
  var width = 0;
  var height = 0;
  var ratio = 1;
  var colour = '0, 0, 0';
  var running = false;
  var frame = 0;

  function readColour() {
    var rgb = getComputedStyle(canvas).color.match(/\d+/g);
    colour = rgb ? rgb.slice(0, 3).join(', ') : '0, 0, 0';
  }

  function seed() {
    var count = Math.round((width * height) / 9000);
    streaks = [];
    for (var i = 0; i < count; i++) {
      streaks.push({
        x: Math.random() * width,
        y: Math.random() * height,
        length: 8 + Math.random() * 26,
        speed: 0.15 + Math.random() * 0.55,
        alpha: 0.05 + Math.random() * 0.18,
      });
    }
  }

  function resize() {
    var box = canvas.getBoundingClientRect();
    ratio = window.devicePixelRatio || 1;
    width = box.width;
    height = box.height;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    seed();
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    ctx.lineWidth = 1;
    ctx.lineCap = 'round';
    for (var i = 0; i < streaks.length; i++) {
      var s = streaks[i];
      ctx.strokeStyle = 'rgba(' + colour + ', ' + s.alpha + ')';
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x + s.length * 0.92, s.y - s.length * 0.38);
      ctx.stroke();
    }
  }

  function step() {
    for (var i = 0; i < streaks.length; i++) {
      var s = streaks[i];
      s.x += s.speed * 0.92;
      s.y -= s.speed * 0.38;
      if (s.x > width + 40 || s.y < -40) {
        s.x = Math.random() * width - 60;
        s.y = height + Math.random() * 40;
      }
    }
    draw();
    frame = running ? requestAnimationFrame(step) : 0;
  }

  function start() {
    if (still || running) return;
    running = true;
    frame = requestAnimationFrame(step);
  }

  function stop() {
    running = false;
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  }

  readColour();
  resize();
  window.addEventListener('resize', resize);

  new MutationObserver(function () {
    readColour();
    draw();
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      entries[0].isIntersecting ? start() : stop();
    }).observe(canvas);
  } else {
    start();
  }
})();
