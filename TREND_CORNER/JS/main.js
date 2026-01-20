gsap.from("nav", {
  y: -50,
  opacity: 0,
  duration: 1
});

gsap.from(".card, .about p, .whatsapp", {
  opacity: 0,
  y: 40,
  duration: 1,
  stagger: 0.2
});
document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("mouseenter", () => {
    gsap.to(card, { y: -15, duration: 0.3 });
  });

  card.addEventListener("mouseleave", () => {
    gsap.to(card, { y: 0, duration: 0.3 });
  });
});

