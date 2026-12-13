import type { Scene, SceneObject } from './model';

/**
 * PROTOTYPE PLACEHOLDERS (build step 2, D-157).
 *
 * Rough sizes and layouts used only to exercise the engine across the full range.
 * None of these numbers is a sourced value: every object is marked `placeholder: true`
 * and is labelled "placeholder" on screen. They will be replaced by the owner-approved
 * dataset (D-165), which carries sources, uncertainties and status labels.
 */

const C = {
  life: '#7fd6a4',
  matter: '#4fd1e8',
  particle: '#e8ecf2',
  earth: '#6fa8ff',
  star: '#ffd27f',
  galaxy: '#c9a7ff',
  region: '#a7b0be',
};

const R_EARTH = 6.371e6;

const o = (
  id: string,
  name: string,
  parentId: string | null,
  offsetM: [number, number, number],
  sizeM: number,
  shape: SceneObject['shape'],
  role: SceneObject['role'],
  color: string,
): SceneObject => ({ id, name, parentId, offsetM, sizeM, shape, role, color, placeholder: true });

export const PLACEHOLDER_SCENE: Scene = {
  startId: 'person',
  gapUpperM: 4e-19,
  objects: [
    // Outward main path, largest first so parents precede children.
    o('observable-universe', 'Observable universe', null, [0, 0, 0], 8.8e26, 'region', 'path', C.galaxy),
    o('supercluster', 'Home supercluster', 'observable-universe', [0, 0, 0], 5e24, 'region', 'path', C.galaxy),
    o('local-group', 'Local Group', 'supercluster', [7e23, 2e23, 0], 9e22, 'region', 'path', C.galaxy),
    o('andromeda', 'Andromeda Galaxy', 'local-group', [1.6e22, 1.5e22, 0], 2e21, 'region', 'side-trip', C.galaxy),
    o('milky-way', 'Milky Way', 'local-group', [-8e21, -6e21, 0], 9.5e20, 'region', 'path', C.galaxy),
    o('solar-neighbourhood', 'Solar neighbourhood', 'milky-way', [2.6e20, 0, 0], 2e17, 'region', 'path', C.star),
    o('alpha-centauri', 'Alpha Centauri', 'solar-neighbourhood', [3e16, -2.8e16, 0], 3.5e12, 'region', 'side-trip', C.star),
    o('oort-cloud', 'Oort cloud', 'solar-neighbourhood', [0, 0, 0], 3e15, 'region', 'path', C.region),
    o('heliosphere', 'Heliosphere', 'oort-cloud', [0, 0, 0], 3.6e13, 'region', 'path', C.region),
    o('planet-orbits', 'Orbits of the planets', 'heliosphere', [0, 0, 0], 9e12, 'region', 'path', C.region),
    o('sun', 'Sun', 'planet-orbits', [0, 0, 0], 1.39e9, 'sphere', 'side-trip', C.star),
    o('jupiter', 'Jupiter', 'planet-orbits', [-5.5e11, 5.5e11, 0], 1.4e8, 'sphere', 'side-trip', C.star),
    o('earth-moon', 'Earth and Moon', 'planet-orbits', [1.5e11, 0, 0], 7.7e8, 'region', 'path', C.earth),
    o('moon', 'Moon', 'earth-moon', [3.84e8, 0, 0], 3.47e6, 'sphere', 'side-trip', C.region),
    o('earth', 'Earth', 'earth-moon', [0, 0, 0], 1.2742e7, 'sphere', 'path', C.earth),
    o('usa', 'United States', 'earth', [0, 0, R_EARTH], 4.5e6, 'region', 'path', C.region),
    o('texas', 'Texas', 'usa', [-2e5, -8e5, 0], 1.2e6, 'region', 'path', C.region),
    o('austin', 'Austin', 'texas', [2e5, 0, 0], 5e4, 'region', 'path', C.region),
    o('campus', 'University campus', 'austin', [3e3, 4e3, 0], 1.6e3, 'region', 'path', C.region),
    o('tower', 'Tower', 'campus', [-60, 40, 0], 94, 'region', 'side-trip', C.region),
    o('person', 'A person', 'campus', [0, 0, 0], 1.7, 'sphere', 'path', C.life),

    // Inward main path through a fingertip (D-019).
    o('fingertip', 'Fingertip', 'person', [0.25, 0.2, 0.9], 1.6e-2, 'sphere', 'path', C.life),
    o('red-blood-cell', 'Red blood cell', 'fingertip', [2e-3, -1e-3, 0], 7.5e-6, 'sphere', 'side-trip', '#ff7f7f'),
    o('epidermis', 'Epidermis', 'fingertip', [0, 0, 7.5e-3], 1e-4, 'region', 'path', C.life),
    o('bacterium', 'Bacterium', 'epidermis', [4e-5, 2e-5, 0], 2e-6, 'sphere', 'side-trip', C.life),
    o('skin-cell', 'Skin cell', 'epidermis', [0, 0, 0], 3e-5, 'sphere', 'path', C.life),
    o('virus', 'Virus', 'skin-cell', [1.8e-5, 0, 0], 1e-7, 'sphere', 'side-trip', '#ffb27f'),
    o('nucleus', 'Cell nucleus', 'skin-cell', [2e-6, 1e-6, 0], 6e-6, 'sphere', 'path', C.life),
    o('nucleosome', 'Chromatin', 'nucleus', [5e-7, 0, 0], 3e-8, 'region', 'path', C.matter),
    o('dna', 'DNA double helix', 'nucleosome', [0, 0, 0], 2e-9, 'region', 'path', C.matter),
    o('water', 'Water molecule', 'dna', [2e-9, 1e-9, 0], 2.8e-10, 'sphere', 'side-trip', C.matter),
    o('carbon-atom', 'Carbon atom', 'dna', [0, 0, 0], 3.4e-10, 'sphere', 'path', C.matter),
    o('carbon-nucleus', 'Carbon nucleus', 'carbon-atom', [0, 0, 0], 5e-15, 'sphere', 'path', C.particle),
    o('proton', 'Proton', 'carbon-nucleus', [1.2e-15, 0.6e-15, 0], 1.7e-15, 'sphere', 'path', C.particle),
    o('quark', 'Quark', 'proton', [2e-16, 1e-16, 0], 4e-19, 'limit', 'path', C.particle),
    o('planck-length', 'Planck length', 'quark', [0, 0, 0], 1.616255e-35, 'marker', 'path', C.particle),
  ],
};
