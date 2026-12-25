import { levels, nextLevel } from './levels'

test('each level leads to the next one and the last one leads nowhere', () => {
  expect(levels.map(({ path }) => nextLevel(path))).toEqual([
    '/level/two',
    '/level/three',
    '/level/four',
    undefined,
  ])
})
