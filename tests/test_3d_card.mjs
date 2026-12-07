import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import {
  CONSTELLATIONS_3D,
  computeMoonPhase,
  computePlanetPositions,
  computeUpcomingEvents,
  equatorialToCartesian,
  kpVisibilityKey,
  latLonToGlobePoint,
  localize,
} from "../astronomical-3d-card.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

test("GLB 3D models exist and have valid glTF binary headers", () => {
  for (const name of ["earth.glb", "moon.glb", "sun.glb"]) {
    const buf = fs.readFileSync(path.join(rootDir, "models", name));
    assert.ok(buf.length > 50000, `${name} should contain mesh and texture`);
    assert.equal(buf.readUInt32LE(0), 0x46546c67, `${name} magic must be glTF`);
    assert.equal(buf.readUInt32LE(4), 2, `${name} version must be 2`);
  }
});

test("computeMoonPhase returns valid range and phase key", () => {
  const phase = computeMoonPhase(new Date("2026-12-07T00:00:00Z"));
  assert.ok(phase.fraction >= 0 && phase.fraction < 1);
  assert.ok(phase.illumination >= 0 && phase.illumination <= 100);
  assert.ok(phase.phaseKey.length > 0);
});

test("kpVisibilityKey and computeUpcomingEvents work properly", () => {
  assert.equal(kpVisibilityKey(2), "aurora_low");
  assert.equal(kpVisibilityKey(3.5), "aurora_moderate");
  assert.equal(kpVisibilityKey(5), "aurora_high");
  assert.equal(kpVisibilityKey(7), "aurora_storm");

  const events = computeUpcomingEvents(new Date("2026-12-07T00:00:00Z"), 4);
  assert.equal(events.length, 4);
  assert.ok(events[0].days <= events[1].days);
});

test("localize resolves German, English, and singular/plural params", () => {
  assert.equal(localize("sun", "de"), "Sonne");
  assert.equal(localize("in_days_one", "de", { days: 1 }), "in 1 Tag");
  assert.equal(localize("in_days_other", "de", { days: 17 }), "in 17 Tagen");
  assert.equal(localize("planets.saturn", "de"), "Saturn");
  assert.equal(localize("constellations.ursa_major", "de"), "Großer Bär");
  assert.equal(localize("sun", "unknown-lang"), "Sun");
});

test("3D constellations and planet positions compute valid coordinates", () => {
  assert.ok(CONSTELLATIONS_3D.length >= 16);
  const pt = equatorialToCartesian(6.0, 0.0, 26);
  assert.ok(Math.abs(Math.hypot(pt.x, pt.y, pt.z) - 26) < 0.01);

  const planets = computePlanetPositions(new Date("2026-12-07T00:00:00Z"));
  assert.equal(planets.length, 5);
  const venus = planets.find((p) => p.key === "venus");
  const mars = planets.find((p) => p.key === "mars");
  const saturn = planets.find((p) => p.key === "saturn");
  assert.ok(venus && venus.orbitR < 7.5, "Venus orbits inside Earth distance");
  assert.ok(mars && mars.orbitR > 7.5, "Mars orbits outside Earth distance");
  assert.ok(saturn && saturn.hasRings);

  const np = latLonToGlobePoint(90, 0, 1.02);
  assert.ok(Math.abs(np.y - 1.02) < 0.001 && Math.abs(np.x) < 0.001);
  const eq = latLonToGlobePoint(0, 0, 1.02);
  assert.ok(Math.abs(eq.x - 1.02) < 0.001 && Math.abs(eq.y) < 0.001);
});
