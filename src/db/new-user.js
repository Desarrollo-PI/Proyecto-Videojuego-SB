const items = (...names) =>
  Object.fromEntries(names.map((name) => [name, false]))
const checkpoints = () => items(1, 2, 3, 4)
const start = () => ({ x: 0, y: 10, z: 0 })

/** The data of a player who has not played yet. */
export const newUser = ({ uid, name, email, hogwartsHouse }) => ({
  uid,
  name,
  email,
  hogwartsHouse,
  level: 1,
  collectibles: 0,
  collectibles_level_one: items(
    'glasses',
    'greenPotion',
    'sword',
    'thunderLight',
    'witchHat'
  ),
  collectibles_level_two: items('wand', 'broom', 'cup', 'diary', 'map'),
  collectibles_level_three: items(
    'fawkes',
    'diadem',
    'chocolateFrog',
    'prongs',
    'nagini'
  ),
  collectibles_level_four: items(
    'EyeOjoLoco',
    'TimeTurner',
    'PhilosopherStone',
    'ResurrectionStone',
    'Profeta'
  ),
  checkpoint_level_one: checkpoints(),
  checkpoint_level_two: checkpoints(),
  checkpoint_level_three: checkpoints(),
  checkpoint_level_four: checkpoints(),
  lives: 3,
  pos_level_one: start(),
  pos_level_two: start(),
  pos_level_three: start(),
  pos_level_four: start(),
})
