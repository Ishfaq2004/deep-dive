import Phaser from "phaser";
import { makeTextures } from "../textures";
import { Background } from "../systems/Background";
import { EVT } from "../bus";

const PREVIEW_ZONES = [
  { id: "sunlight", from: 0 }, { id: "twilight", from: 200 },
  { id: "midnight", from: 1000 }, { id: "abyss", from: 4000 },
];

export class BootScene extends Phaser.Scene {
  constructor() {
    super("BootScene");
  }

  create() {
    makeTextures(this);
    this.anims.create({
      key: "swim",
      frames: [0, 1, 2, 3].map((frame) => ({ key: "diver", frame })),
      frameRate: 10,
      repeat: -1,
    });

    this.background = new Background(this, PREVIEW_ZONES);
    this.registry.get("bus").emit(EVT.READY);
  }

  update(time) {
    this.cameras.main.scrollY = time / 25;
    this.background.update(40, time);
  }
}
