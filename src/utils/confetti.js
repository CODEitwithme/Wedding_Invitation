import confetti from 'canvas-confetti';

export const triggerAkshataShower = () => {
  // Flower petals and gold confetti
  const count = 120;
  const defaults = {
    origin: { y: 0.3 },
    zIndex: 9999,
  };

  function fire(particleRatio, opts) {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio),
    });
  }

  // Marigold yellow, haldi, crimson rose, and royal gold
  const colors = ['#D4AF37', '#FFA500', '#FF4D6D', '#FFD166', '#800020', '#FFF8DC'];

  fire(0.25, {
    spread: 26,
    startVelocity: 55,
    colors,
  });

  fire(0.2, {
    spread: 60,
    colors,
  });

  fire(0.35, {
    spread: 100,
    decay: 0.91,
    scalar: 1.2,
    colors,
  });

  fire(0.1, {
    spread: 120,
    startVelocity: 25,
    decay: 0.92,
    scalar: 1.4,
    colors,
  });

  fire(0.1, {
    spread: 120,
    startVelocity: 45,
    colors,
  });
};
