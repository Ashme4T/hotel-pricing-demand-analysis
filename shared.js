// Shared navigation toggle & data constants for Group 4 DA Site
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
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
