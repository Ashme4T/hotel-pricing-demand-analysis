// Shared navigation toggle, parallax depth engine & data constants
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Smooth scroll + pointer 2.5D parallax (respects reduced motion)
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const heroBg = document.querySelector(".parallax-bg");
  const heroCopy = document.querySelector(".hero-center");
  const bannerImg = document.querySelector(".parallax-banner-img");

  if (!reduceMotion && (heroBg || bannerImg)) {
    let mouseX = 0, mouseY = 0, ticking = false;

    const applyParallax = () => {
      const y = window.scrollY || 0;
      if (heroBg) {
        const shiftY = Math.min(y * 0.28, 180);
        heroBg.style.transform = `translate3d(${mouseX * -14}px, ${shiftY + mouseY * -10}px, 0) scale(1.06)`;
      }
      if (heroCopy) {
        const copyShift = Math.min(y * 0.14, 90);
        const fade = Math.max(1 - y / 520, 0.15);
        heroCopy.style.transform = `translate3d(${mouseX * 6}px, ${copyShift + mouseY * 4}px, 0)`;
        heroCopy.style.opacity = String(fade);
      }
      if (bannerImg) {
        const rect = bannerImg.parentElement.getBoundingClientRect();
        const prog = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        const shift = (prog - 0.5) * 44;
        bannerImg.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      }
      ticking = false;
    };

    const requestTick = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(applyParallax);
      }
    };

    window.addEventListener("scroll", requestTick, { passive: true });
    window.addEventListener("pointermove", (e) => {
      mouseX = (e.clientX / window.innerWidth) - 0.5;
      mouseY = (e.clientY / window.innerHeight) - 0.5;
      requestTick();
    }, { passive: true });
    applyParallax();
  }
});

// Grounded dataset metrics from Group 4 Data Analytics presentation
window.HOTEL_DATA = {
  all: {
    label: "Both Hotels (Combined)",
    revenue: "€25.99M",
    adr: "€102",
    cancelRate: "37.1%",
    bookings: "119,208",
    noteRev: "July 2015 – August 2017",
    noteAdr: "City €107 · Resort €97",
    noteCancel: "44,198 cancelled · 75,010 confirmed",
    noteBookings: "Lisbon & Algarve portfolio"
  },
  city: {
    label: "City Hotel · Lisbon",
    revenue: "Higher Share",
    adr: "€107",
    cancelRate: "41.8%",
    bookings: "2.9 nights",
    noteRev: "Higher average daily rate (+€10 gap)",
    noteAdr: "Monthly range €85 – €122 (€37 spread)",
    noteCancel: "+14.0 pts above Resort Hotel",
    noteBookings: "Average stay per booking"
  },
  resort: {
    label: "Resort Hotel · Algarve",
    revenue: "Seasonal Peak",
    adr: "€97",
    cancelRate: "27.8%",
    bookings: "4.1 nights",
    noteRev: "Driven by peak summer demand",
    noteAdr: "Monthly range €50 – €174 (€124 spread)",
    noteCancel: "−14.0 pts lower than City Hotel",
    noteBookings: "Average stay (+1.2 nights vs City)"
  }
};
