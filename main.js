const prefersReduced = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

const { gsap } = window;

if (!gsap || prefersReduced) {
  // markup is already visible/correct with no JS or reduced motion
} else {
  const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

  tl.from('[data-anim="eyebrow"]', { opacity: 0, y: 12, duration: 0.5 });

  tl.from(
    ".hero_heading [data-line]",
    {
      opacity: 0,
      y: 24,
      duration: 0.65,
      stagger: 0.12,
    },
    "-=0.25",
  );

  tl.from(
    '[data-anim="paragraph"]',
    { opacity: 0, y: 16, duration: 0.55 },
    "-=0.35",
  );

  tl.from(
    '[data-anim="cta"] .button',
    {
      opacity: 0,
      y: 14,
      duration: 0.5,
      stagger: 0.08,
    },
    "-=0.3",
  );

  tl.from(
    ".hero_globe",
    { opacity: 0, scale: 1.04, duration: 0.9 },
    "-=0.5",
  );

  tl.from(
    '[data-anim="metrics"]',
    { opacity: 0, y: 20, duration: 0.5 },
    "-=0.3",
  );
}
