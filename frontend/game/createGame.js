import Phaser from "phaser";
import { GAME_W, GAME_H } from "./config";
import { BootScene } from "./scenes/BootScene";
import { DiveScene } from "./scenes/DiveScene";

export function createGame(parent, bus) {
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent,
    width: GAME_W,
    height: GAME_H,
    backgroundColor: "#020814",
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    physics: { default: "arcade", arcade: { gravity: { x: 0, y: 0 }, debug: false } },
    scene: [BootScene, DiveScene],
    callbacks: { preBoot: (g) => g.registry.set("bus", bus) },
  });

  return {
    game,
    startDive(run) {
      if (game.scene.isActive("BootScene")) game.scene.stop("BootScene");
      game.scene.start("DiveScene", run);
    },
    destroy() {
      game.destroy(true);
    },
  };
}
