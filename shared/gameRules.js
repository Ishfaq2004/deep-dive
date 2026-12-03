const ZONES = [
  { id: 'sunlight', name: 'Sunlight Zone', from: 0,    drainPerSec: 1.2, scoreMult: 1 },
  { id: 'twilight', name: 'Twilight Zone', from: 200,  drainPerSec: 1.5, scoreMult: 2 },
  { id: 'midnight', name: 'Midnight Zone', from: 1000, drainPerSec: 1.8, scoreMult: 3 },
  { id: 'abyss',    name: 'The Abyss',     from: 4000, drainPerSec: 2.2, scoreMult: 5 },
];

const GATES = { fixed: [200, 1000, 2000, 3000, 4000], every: 1000 };

function gateDepth(index) {
  if (index < GATES.fixed.length) return GATES.fixed[index];
  const last = GATES.fixed[GATES.fixed.length - 1];
  return last + (index - GATES.fixed.length + 1) * GATES.every;
}

function zoneIndexAt(depth) {
  let index = 0;
  ZONES.forEach((zone, i) => { if (depth >= zone.from) index = i; });
  return index;
}

const OXYGEN = {
  start: 100,
  startStormy: 90,
  max: 100,
  bubble: 8,
  wrongAnswer: 15,
  gateReward: 35,
  chestReward: 15,
  airTank: 25,
};

const HAZARDS = { jelly: 12, puffer: 15, angler: 20, urchin: 15 };

const SCORE = {
  coin: 10,
  perMeter: 1,
  gate: 150,
  chest: 75,
  chestTreasure: 25,
  maxCombo: 5,
  comboWindowMs: 2000,
};


const LIMITS = {
  maxMetersPerSec: 60,
  maxCollectsPerSec: 12,
  chunkMeters: 60,
  hitCooldownMs: 900,
};

const POWERUP_EFFECTS = { timeFreezeMs: 5000, sonarMs: 2500 };

const TICK_MS = 250;

function clientRules() {
  return {
    zones: ZONES.map(({ id, name, from }) => ({ id, name, from })),
    gates: GATES,
    chunkMeters: LIMITS.chunkMeters,
  };
}

module.exports = {
  ZONES, GATES, OXYGEN, HAZARDS, SCORE, LIMITS, POWERUP_EFFECTS, TICK_MS,
  gateDepth, zoneIndexAt, clientRules,
};
