/** near and center frame each model for the whole turn it makes. */
export const levels = [
  {
    path: '/level/one',
    name: 'NIVEL 1',
    place: "Estación King's Cross",
    collectibles: 'collectibles_level_one',
    model: '/assets/preview/LevelOnePreview.glb',
    camera: [0, 60, 150],
    near: 0.69,
    center: -0.14,
  },
  {
    path: '/level/two',
    name: 'NIVEL 2',
    place: 'Cementerio de Hogsmeade',
    collectibles: 'collectibles_level_two',
    model: '/assets/preview/LevelTwoPreview.glb',
    camera: [-100, 50, 100],
    near: 0.7,
    center: -0.25,
  },
  {
    path: '/level/three',
    name: 'NIVEL 3',
    place: 'Bosque Prohibido',
    collectibles: 'collectibles_level_three',
    model: '/assets/preview/LevelThreePreview.glb',
    camera: [-70, 50, 70],
    near: 0.78,
    center: -0.26,
  },
  {
    path: '/level/four',
    name: 'NIVEL 4',
    place: 'Hogwarts',
    collectibles: 'collectibles_level_four',
    model: '/assets/preview/LevelFourPreview.glb',
    camera: [-100, 400, 300],
    near: 0.88,
    center: -0.03,
  },
]

/** The path of the level that comes after this one, or undefined. */
export const nextLevel = (path) =>
  levels[levels.findIndex((level) => level.path === path) + 1]?.path
