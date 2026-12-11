import * as THREE from "three";
import { PARTIES, createRandomGenome, randomParty } from "./genetics.js";

export function createPigeonAgent({ id, position, party = randomParty(), genome = createRandomGenome(), groundY = 18 }) {
  const velocity = new THREE.Vector3(
    Math.random() - 0.5,
    0,
    Math.random() - 0.5
  );
  if (velocity.lengthSq() === 0) velocity.set(1, 0, 0);
  velocity.setLength(0.3 + Math.random() * 0.3);
  const wanderDirection = velocity.clone().normalize();

  return {
    id,

    // partie boids (mouvement continu)
    position: position.clone().setY(groundY),
    velocity,
    acceleration: new THREE.Vector3(),
    wanderDirection,
    wanderTarget: wanderDirection.clone(),
    wanderTimer: 0.5 + Math.random(),

    // partie génétique / politique
    genome,
    baseGenome: new Float32Array(genome),
    party,

    // partie cerveau / clustering
    clusterId: 0,

    // meta
    state: "alive", // | "dying" | "born"
    age: 0,
    stats: {
      timeAlive: 0,
      foodEaten: 0,
      damageTaken: 0,
      conversionsDone: 0,
      kills: 0,
      energySpent: 0,
    },
  };
}

export function createRandomPigeon({ id, worldHalfSize, groundY = 18, party }) {
  const radius = worldHalfSize - 1;
  const r = Math.sqrt(Math.random()) * radius;
  const theta = Math.random() * Math.PI * 2;
  const position = new THREE.Vector3(
    Math.cos(theta) * r,
    groundY,
    Math.sin(theta) * r
  );
  return createPigeonAgent({ id, position, groundY, party: party ?? randomParty() });
}

export function createNeutralPigeon({ id, position, groundY = 18 }) {
  return createPigeonAgent({
    id,
    position,
    party: PARTIES.NEUTRAL,
    groundY,
  });
}
