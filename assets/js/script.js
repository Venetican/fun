const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;

document.documentElement.classList.add("js");

const revealElements = document.querySelectorAll(".reveal");

if (reducedMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => element.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.14, rootMargin: "0px 0px -6%" },
  );

  revealElements.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index % 4, 3) * 65}ms`;
    revealObserver.observe(element);
  });
}

const progressBar = document.querySelector(".scroll-progress span");
const heroImage = document.querySelector(".hero__image");
const pan = document.querySelector(".pan");
let scrollTicking = false;

function updateScrollEffects() {
  const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = documentHeight > 0 ? window.scrollY / documentHeight : 0;
  progressBar.style.transform = `scaleX(${Math.min(Math.max(progress, 0), 1)})`;

  if (!reducedMotion) {
    const heroProgress = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);
    heroImage.style.transform = `translate3d(0, ${heroProgress * 4.5}%, 0)`;
    if (pan) pan.style.rotate = `${-10 + progress * 45}deg`;
  }

  scrollTicking = false;
}

window.addEventListener(
  "scroll",
  () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(updateScrollEffects);
  },
  { passive: true },
);
updateScrollEffects();

function scrambleText(element) {
  if (reducedMotion) return;
  const finalText = element.dataset.text || element.textContent;
  const glyphs = "CARBONARÆØ△✦";
  let frame = 0;
  const totalFrames = 36;

  const draw = () => {
    const resolved = Math.floor((frame / totalFrames) * finalText.length);
    element.textContent = finalText
      .split("")
      .map((character, index) => {
        if (index < resolved || character === " ") return character;
        return glyphs[Math.floor(Math.random() * glyphs.length)];
      })
      .join("");

    frame += 1;
    if (frame <= totalFrames) requestAnimationFrame(draw);
    else element.textContent = finalText;
  };

  window.setTimeout(draw, 350);
}

document.querySelectorAll(".text-scramble").forEach(scrambleText);

if (finePointer && !reducedMotion) {
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;

  window.addEventListener("pointermove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    dot.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`;
  });

  const followCursor = () => {
    ringX += (mouseX - ringX) * 0.14;
    ringY += (mouseY - ringY) * 0.14;
    ring.style.transform = `translate3d(${ringX - ring.offsetWidth / 2}px, ${ringY - ring.offsetHeight / 2}px, 0)`;
    requestAnimationFrame(followCursor);
  };
  followCursor();

  document.querySelectorAll("a, .tilt").forEach((element) => {
    element.addEventListener("pointerenter", () => ring.classList.add("is-hovering"));
    element.addEventListener("pointerleave", () => ring.classList.remove("is-hovering"));
  });

  document.querySelectorAll(".tilt").forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      const bounds = element.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      const baseRotation = element.classList.contains("ticket") ? -1.5 : 0;
      element.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg) rotateZ(${baseRotation}deg)`;
    });
    element.addEventListener("pointerleave", () => {
      element.style.transform = "";
    });
  });

  document.querySelectorAll(".magnetic").forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      const bounds = element.getBoundingClientRect();
      const x = event.clientX - bounds.left - bounds.width / 2;
      const y = event.clientY - bounds.top - bounds.height / 2;
      element.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
    });
    element.addEventListener("pointerleave", () => {
      element.style.transform = "";
    });
  });
}

function launchConfetti(originX, originY) {
  if (reducedMotion) return;
  const colors = ["#f7ba08", "#ff6b1a", "#fff7df", "#8f1e17"];
  const count = finePointer ? 30 : 18;

  for (let index = 0; index < count; index += 1) {
    const piece = document.createElement("i");
    const angle = (Math.PI * 2 * index) / count + Math.random() * 0.4;
    const distance = 70 + Math.random() * 150;
    piece.className = "confetti";
    piece.style.left = `${originX}px`;
    piece.style.top = `${originY}px`;
    piece.style.background = colors[index % colors.length];
    piece.style.setProperty("--tx", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--ty", `${Math.sin(angle) * distance - 35}px`);
    piece.style.setProperty("--rot", `${Math.random() * 720 - 360}deg`);
    document.body.appendChild(piece);
    window.setTimeout(() => piece.remove(), 950);
  }
}

document.querySelectorAll("[data-confetti]").forEach((button) => {
  let hasPreviewed = false;
  button.addEventListener("pointerenter", () => {
    if (hasPreviewed) return;
    hasPreviewed = true;
    const bounds = button.getBoundingClientRect();
    launchConfetti(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
  });
  button.addEventListener("click", () => {
    const bounds = button.getBoundingClientRect();
    launchConfetti(bounds.left + bounds.width / 2, bounds.top + bounds.height / 2);
  });
});

const canvas = document.querySelector("#pasta-canvas");

if (canvas && !reducedMotion) {
  const context = canvas.getContext("2d");
  const strands = Array.from({ length: 7 }, (_, index) => ({
    offset: Math.random() * Math.PI * 2,
    speed: 0.0025 + Math.random() * 0.002,
    width: 0.6 + Math.random() * 1.2,
    y: 0.12 + index * 0.13,
  }));
  let width = 0;
  let height = 0;
  let pointerX = 0.5;
  let pointerY = 0.5;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener("resize", resizeCanvas, { passive: true });
  window.addEventListener(
    "pointermove",
    (event) => {
      pointerX = event.clientX / Math.max(window.innerWidth, 1);
      pointerY = event.clientY / Math.max(window.innerHeight, 1);
    },
    { passive: true },
  );
  resizeCanvas();

  function drawStrands(time) {
    context.clearRect(0, 0, width, height);
    strands.forEach((strand, index) => {
      const movement = time * strand.speed + strand.offset;
      const baseY = height * strand.y;
      context.beginPath();
      context.moveTo(-40, baseY);
      context.bezierCurveTo(
        width * (0.18 + pointerX * 0.12),
        baseY + Math.sin(movement) * 90,
        width * (0.55 + pointerX * 0.08),
        baseY + Math.cos(movement * 0.8) * 130 + pointerY * 30,
        width + 40,
        baseY + Math.sin(movement * 1.2) * 65,
      );
      context.strokeStyle = index % 3 === 0 ? "rgba(247,186,8,.52)" : "rgba(255,247,223,.2)";
      context.lineWidth = strand.width;
      context.stroke();
    });
    requestAnimationFrame(drawStrands);
  }

  requestAnimationFrame(drawStrands);
}
