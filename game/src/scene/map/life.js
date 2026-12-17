// Sea-life layer: five small glyphs (fish, birds, turtles, stars, shells, crabs).
import { pick } from '../../util/rng.js';
import { fish, bird, turtle, star, shell, crab } from '../../kinds/shapes/primitives.js';

const LIFE = [fish, bird, turtle, star, shell, crab];
const COLORS = ['#ffe9a8', '#ffd166', '#ff8a5c', '#fff3d1'];

export function lifeGlyphs(rng, w, h) {
  const out = [];
  for (let i = 0; i < 5; i += 1) {
    const x = 20 + rng() * (w - 40);
    const y = 24 + rng() * (h - 48);
    out.push(...pick(rng, LIFE)(x, y, pick(rng, COLORS), 0.72));
  }
  return out;
}
