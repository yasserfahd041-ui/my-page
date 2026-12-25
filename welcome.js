function playWelcomeChime() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    const ctx = new AC();
    const now = ctx.currentTime;
    [392, 523.25, 659.25].forEach((f, i) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(f, now + i * 0.11);
      g.gain.setValueAtTime(0.0001, now + i * 0.11);
      g.gain.exponentialRampToValueAtTime(0.06, now + i * 0.11 + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.11 + 0.65);
      o.connect(g); g.connect(ctx.destination);
      o.start(now + i * 0.11); o.stop(now + i * 0.11 + 0.7);
    });
  } catch (e) {}
}
