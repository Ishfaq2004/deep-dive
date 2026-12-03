// client-side game-feel constants (server rules are in shared/gameRules.js)
export const GAME_W = 1280;
export const GAME_H = 720;
export const PX_PER_METER = 10;
export const SURFACE_Y = 0;
export const PLAY_LEFT = 70;
export const PLAY_RIGHT = GAME_W - 70;

export const DIVER = {
  accel: 1500,
  maxSpeed: 330,
  drag: 0.1,
  sink: 45,
  dashSpeed: 640,
  dashMs: 200,
  dashCooldownMs: 1100,
  invulnMs: 900,
  knockback: 420,
};

export const CURRENT_ACCEL = 150;
export const MAGNET = { radius: 95, pull: 1100 };
export const CHUNK_PX = 600;
export const DEPTH_REPORT_MS = 200;
export const CAMERA_LOOKAHEAD = 140;
export const HEADLAMP = { clear: 300, murky: 230, stormy: 190 };
