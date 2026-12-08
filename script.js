const anio = document.getElementById("anio");
if (anio) anio.textContent = new Date().getFullYear();

const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Si GSAP no carga o la persona pidió menos movimiento, el contenido se muestra sin animación.
if (window.gsap && window.ScrollTrigger && !sinMovimiento) {
  gsap.registerPlugin(ScrollTrigger);

  gsap.set(".reveal-up", { opacity: 0, y: 42 });
  gsap.set(".reveal-left", { opacity: 0, x: -56, y: 20 });
  gsap.set(".reveal-right", { opacity: 0, x: 56, y: 20 });
  gsap.set(".product-card", { opacity: 0, y: 28, scale: 0.9 });

  gsap.to(".hero-copy .reveal-up", {
    opacity: 1,
    y: 0,
    duration: 1.05,
    stagger: 0.12,
    ease: "power3.out",
  });

  ScrollTrigger.matchMedia({
    "(min-width: 761px)": () => {
      gsap.timeline({
        scrollTrigger: {
          trigger: "#inicio",
          start: "top top",
          end: "+=40%",
          scrub: 0.5,
          pin: ".hero-pin",
          anticipatePin: 1,
        },
      }).to(".hero-copy", { y: -18, ease: "none" });
    },
  });

  const aparecer = (selector) => {
    gsap.utils.toArray(selector).forEach((elemento) => {
      if (elemento.closest(".hero-copy") || elemento.classList.contains("product-card")) return;
      gsap.to(elemento, {
        opacity: 1,
        x: 0,
        y: 0,
        duration: 0.72,
        ease: "power3.out",
        scrollTrigger: {
          trigger: elemento,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });
    });
  };

  aparecer(".reveal-up");
  aparecer(".reveal-left");
  aparecer(".reveal-right");

  gsap.to(".product-card", {
    opacity: 1,
    y: 0,
    scale: 1,
    duration: 0.78,
    ease: "power3.out",
    stagger: 0.14,
    scrollTrigger: {
      trigger: ".product-grid",
      start: "top 82%",
      toggleActions: "play none none reverse",
    },
  });
}

if (!sinMovimiento && window.matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".product-tilt").forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      const bounds = card.getBoundingClientRect();
      const rotateX = ((event.clientY - bounds.top) / bounds.height - 0.5) * -10;
      const rotateY = ((event.clientX - bounds.left) / bounds.width - 0.5) * 12;
      card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}
