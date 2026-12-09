
/* =========================================
   1. CONFIGURATION — EDIT HERE
========================================= */

const CFG = {
  password: "2027",
  song: "song.mp3", // put your song next to index.html
  photos: n => `photos/${n}.jpg`, // photos/1.jpg ... photos/12.jpg
  title: "Happy New Year",
  year: "2027",

  letter: "A year passed filled with all our little moments, our laughter, our ups and downs, and every memory we made together. Every picture holds a story I love, and having you by my side was the best part of my days. I hope we keep making memories, loving each other more, and choosing each other every single year. No matter how many years pass, I hope it's always you and me.",

  final: "The sweetest 365 days, and the sweetest person in every single one of them is you.",

  months: [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
  ]
};


/* =========================================
   2. HELPER FUNCTIONS
========================================= */

const $ = id => document.getElementById(id);

const img = n => {
  const i = new Image();

  i.className = "ph";
  i.alt = "";
  i.loading = "lazy";
  i.src = CFG.photos(n);

  i.onerror = () => {
    i.onerror = null;

    i.src = "data:image/svg+xml," + encodeURIComponent(`
      <svg xmlns='http://www.w3.org/2000/svg' width='300' height='400'>
        <rect width='300' height='400' fill='#2a3d6b'/>
        <text x='150' y='200' font-size='54' text-anchor='middle'>📷</text>
        <text x='150' y='250' font-size='18' fill='#dbeaff' text-anchor='middle' font-family='sans-serif'>photos/${n}.jpg</text>
      </svg>
    `);
  };

  return i;
};


/* =========================================
   3. CANVASES — SNOW & FIREWORKS
========================================= */

const sc = $("snow");
const sx = sc.getContext("2d");

const fc = $("fw");
const fx = fc.getContext("2d");

const fit = () => {
  sc.width = fc.width = innerWidth;
  sc.height = fc.height = innerHeight;
};

fit();
addEventListener("resize", fit);


/* Snowflakes */

const flakes = Array.from({ length: 90 }, () => ({
  x: Math.random() * innerWidth,
  y: Math.random() * innerHeight,
  r: 1 + Math.random() * 2.8,
  s: .3 + Math.random() * .9,
  d: Math.random() * 6
}));


/* Fireworks particles */

let P = [];

function fire(x, y) {
  const h = Math.random() * 360;

  for (let i = 0; i < 80; i++) {
    const a = Math.random() * 6.283;
    const s = 1 + Math.random() * 5;

    P.push({
      x,
      y,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s,
      l: 1,
      h: h + Math.random() * 40
    });
  }
}


function show() {
  for (let i = 0; i < 6; i++) {
    setTimeout(() => {
      fire(
        innerWidth * (.15 + Math.random() * .7),
        innerHeight * (.15 + Math.random() * .4)
      );
    }, i * 350);
  }
}


/* Animation loop */

(function loop() {
  sx.clearRect(0, 0, sc.width, sc.height);
  sx.fillStyle = "rgba(255,255,255,.8)";

  flakes.forEach(f => {
    f.y += f.s;
    f.d += .01;
    f.x += Math.sin(f.d) * .5;

    if (f.y > sc.height) {
      f.y = -5;
      f.x = Math.random() * sc.width;
    }

    sx.beginPath();
    sx.arc(f.x, f.y, f.r, 0, 6.283);
    sx.fill();
  });


  fx.globalCompositeOperation = "destination-out";
  fx.fillStyle = "rgba(0,0,0,.22)";
  fx.fillRect(0, 0, fc.width, fc.height);

  fx.globalCompositeOperation = "lighter";

  P = P.filter(p => p.l > 0);

  P.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += .06;
    p.vx *= .985;
    p.l -= .014;

    fx.fillStyle = `hsla(${p.h},100%,65%,${p.l})`;

    fx.beginPath();
    fx.arc(p.x, p.y, 2.2, 0, 6.283);
    fx.fill();
  });

  requestAnimationFrame(loop);
})();


/* =========================================
   4. SLEIGH ANIMATION
========================================= */

$("sleigh").addEventListener("animationiteration", e => {
  if (e.animationName === "fly") {
    $("sleigh").style.top = (6 + Math.random() * 40) + "vh";
  }
});


/* =========================================
   5. SNOW GLOBE
========================================= */

for (let i = 0; i < 22; i++) {
  const e = document.createElement("i");

  e.style.cssText = `
    left:${Math.random() * 100}%;
    animation-delay:${-Math.random() * 3.2}s;
    animation-duration:${2.4 + Math.random() * 2}s;
    transform:scale(${.6 + Math.random()});
  `;

  $("globe").append(e);
}


/* =========================================
   6. CHRISTMAS TREE — PHOTO ORNAMENTS
========================================= */

/* y, left edge, right edge, count — all in % of the tree image */

const tree = $("tree");

let n = 1;

const bg = new Image();

bg.src = "assets/tree-real.webp";
bg.className = "bg";
bg.alt = "";

tree.append(bg);


[[34, 25, 75, 2], [48, 19, 86, 3], [63, 8, 92, 3], [78, 5, 95, 4]]
  .forEach(([y, l, r, c]) => {
    const a = l + 9;
    const b = r - 9;

    for (let k = 0; k < c; k++) {
      const o = document.createElement("div");

      o.className = "orn";

      o.style.left = (
        c === 1
          ? 50
          : a + (b - a) * k / (c - 1)
      ) + "%";

      o.style.top = y + "%";

      o.append(img(n++));
      tree.append(o);
    }
  });


/* =========================================
   7. TEXT CONTENT
========================================= */

$("ltitle").textContent = CFG.title;
$("ltext").textContent = CFG.letter;
$("fin").textContent = CFG.final;
$("yr").textContent = CFG.year;


/* =========================================
   8. MONTHS TIMELINE
========================================= */

CFG.months.forEach((m, i) => {
  const d = document.createElement("div");

  d.className = "mo reveal";

  d.innerHTML = `
    <div class="tag script">${m}</div>
    <div class="frame"></div>
  `;

  d.querySelector(".frame").append(img(i + 1));

  $("months").append(d);
});


/* =========================================
   9. SCROLL REVEAL
========================================= */

const io = new IntersectionObserver(
  es => es.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add("in");
      io.unobserve(e.target);
    }
  }),
  { threshold: .15 }
);

const watch = () => {
  document.querySelectorAll(".reveal").forEach(e => {
    io.observe(e);
  });
};


/* =========================================
   10. MUSIC PLAYER
========================================= */

const aud = $("aud");
const pl = $("play");

aud.src = CFG.song;

pl.onclick = () => {
  if (aud.paused) {
    aud.play().catch(() => {});
  } else {
    aud.pause();
  }
};

aud.onplay = () => {
  pl.textContent = "❚❚";
  pl.classList.add("on");
};

aud.onpause = () => {
  pl.textContent = "▶";
  pl.classList.remove("on");
};


/* =========================================
   11. WISH BUTTON
========================================= */

$("wish").onclick = () => show();


/* =========================================
   12. PASSWORD GATE
========================================= */

$("pw").onsubmit = e => {
  e.preventDefault();

  const g = $("gate");

  if ($("code").value.trim() === CFG.password) {
    g.classList.add("open");

    $("code").blur();

    aud.play().catch(() => {});

    setTimeout(show, 900);

    setTimeout(() => {
      $("main").classList.add("show");
      window.scrollTo(0, 0);
      watch();
    }, 2000);

    setTimeout(() => {
      g.classList.add("fade");
    }, 2200);

    setTimeout(() => {
      g.remove();
    }, 3200);

  } else {
    g.classList.remove("bad");

    void g.offsetWidth;

    g.classList.add("bad");

    $("hint").textContent = "Wrong password, try again.";

    $("code").select();
  }
};
