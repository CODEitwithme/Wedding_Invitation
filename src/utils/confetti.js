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

/**
 * Gentle localized petal burst on button clicks (Calendar, Maps, Copy Address)
 */
export const triggerMiniPetalShower = (event) => {
  const x = event?.clientX ? event.clientX / window.innerWidth : 0.5;
  const y = event?.clientY ? event.clientY / window.innerHeight : 0.6;
  const colors = ['#D4AF37', '#FFA500', '#FF4D6D', '#800020', '#FFF8DC'];

  confetti({
    particleCount: 35,
    spread: 60,
    startVelocity: 28,
    decay: 0.93,
    scalar: 1.1,
    origin: { x, y },
    colors,
    zIndex: 9999,
  });
};
