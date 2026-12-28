const mathMagicPublication = '2026-12-26T19:14:35Z';

export const mathNotes = [
  {
    title: 'How large can the determinant of a sign matrix be?',
    date: '2026-12-28T10:37:16Z',
    url: 'https://leapsinbounds.org/contributors/lostden/',
    summary: 'Fill a 65 by 65 matrix with 1s and −1s. By comparing the rows and columns together, I got an upper bound on the absolute determinant about 0.58% below the previous one. The same argument works for 11 other sizes. I used OpenAI Codex to develop the argument and write the Lean proofs.',
    sourceLinks: [
      ['Order 65', 'https://leapsinbounds.org/constants/hadamard-maxdet-65/'],
      ['Maximal determinants', 'https://leapsinbounds.org/families/hadamard-maxdet/'],
      ['12 accepted proofs', 'https://github.com/daniel-munro/leaps-in-bounds/pull/975'],
      ['Verification', 'https://github.com/daniel-munro/leaps-in-bounds/pull/976'],
      ['Three-page note and exact bounds', 'https://github.com/lostden/recreational-math/tree/main/matrices/determinant-bounds'],
    ],
  },
  {
    title: 'How large can the smallest triangle be?',
    date: '2026-12-28T09:26:04Z',
    url: 'https://leapsinbounds.org/contributors/lostden/',
    summary: 'Place nine points in a triangle. Three of them must form a triangle covering at most 697/7241 of its area. I used OpenAI Codex to improve 55 upper bounds for the Heilbronn triangle problem, 28 for a triangle and 27 for a square.',
    sourceLinks: [
      ['Nine points', 'https://leapsinbounds.org/constants/heilbronn-triangle-9/'],
      ['28 triangle bounds', 'https://leapsinbounds.org/families/heilbronn-triangle/'],
      ['27 square bounds', 'https://leapsinbounds.org/families/heilbronn-square/'],
      ['Accepted proofs', 'https://github.com/daniel-munro/leaps-in-bounds/pull/973'],
      ['Three-page note and Lean code', 'https://github.com/lostden/recreational-math/tree/main/geometry/heilbronn'],
    ],
  },
  {
    title: 'Why 39 blocks cannot cover every triple of 14 points',
    date: '2026-12-28T08:10:51Z',
    url: 'https://leapsinbounds.org/contributors/lostden/',
    summary: 'How many five-point sets do you need to cover every triple of 14 points? I used OpenAI Codex to find a counting argument that rules out 39. Leaps in Bounds accepted the Lean proofs of this lower bound of 40 and two more, 100 and 229.',
    sourceLinks: [
      ['Accepted proofs', 'https://github.com/daniel-munro/leaps-in-bounds/pull/971'],
      ['C(14,5,3) ≥ 40', 'https://leapsinbounds.org/constants/covering-design-14-5-3/'],
      ['C(15,6,4) ≥ 100', 'https://leapsinbounds.org/constants/covering-design-15-6-4/'],
      ['C(16,7,5) ≥ 229', 'https://leapsinbounds.org/constants/covering-design-16-7-5/'],
      ['Two-page proof and Lean code', 'https://github.com/lostden/recreational-math/tree/main/designs/covering-plane'],
    ],
  },
  {
    title: 'Two minimum rectangles with isolated pentominoes',
    date: '2026-12-27T18:00:03Z',
    url: 'https://sicherman.net/n5rectpairsep/index.html',
    summary: 'I tiled a 32 × 35 rectangle with 194 V’s and 30 isolated I’s, and a 30 × 40 rectangle with 196 T’s and 44 isolated L’s. George Sicherman credits both solutions and my proofs for the 56 impossible pairs marked × in his table.',
    sourceLinks: [
      ['Diagrams and checks', 'https://github.com/lostden/recreational-math/tree/main/tilings/isolated-pentominoes'],
    ],
  },
  {
    title: 'Six impossible tilings with isolated trominoes',
    date: '2026-12-27T16:39:52Z',
    url: 'https://sicherman.net/n3iso-6rect2/index.html',
    summary: 'George Sicherman credits my proof that three hexomino shapes each fail to tile either a rectangle or an L-shaped board with isolated trominoes. The trominoes may be straight or bent, but no two can touch, even at a corner.',
    sourceLinks: [
      ['Rectangle credit', 'https://sicherman.net/n3iso-6rect2/index.html'],
      ['L-shape credit', 'https://sicherman.net/n3iso6l/index.html'],
      ['Proof on page 4', 'https://github.com/lostden/recreational-math/blob/main/solids/pentacubes/pair-oddities-and-tilings.pdf'],
    ],
  },
  {
    title: 'The Prime Queen Attacking Problem',
    date: '2026-12-27T01:17:47Z',
    url: 'https://www.cadaeic.net/primeq.htm',
    summary: 'Mike Keith’s December update on Cadaeic.net features my four knight’s tour diagrams. The queen attacks 29 primes on an 11 × 11 board and 32 on a 12 × 12 board. Both scores are optimal.',
    sourceLinks: [
      ['December 2026 update', 'https://www.cadaeic.net/primeq.htm#:~:text=2026%20December%20Update'],
      ['Diagrams and proof', 'https://github.com/lostden/recreational-math/tree/main/boards/prime-queen'],
    ],
  },
  {
    title: 'A symmetric solid built from Q tetracubes and X pentacubes',
    date: '2026-12-26T22:59:30Z',
    url: 'https://sicherman.net/c45odd2/',
    summary: 'George Sicherman credits my solution for 4Q + 5X. I used 12 square tetracubes and 57 X pentacubes to make a solid with all 48 symmetries of a cube.',
  },
  {
    title: 'Common divisors of digit grids',
    date: mathMagicPublication,
    url: 'https://erich-friedman.github.io/mathmagic/0603.html',
    summary: 'Erich Friedman’s Math Magic credits my construction of a digit grid for every positive common divisor except multiples of 10.',
  },
  {
    title: 'Integer cube dissections',
    date: mathMagicPublication,
    url: 'https://erich-friedman.github.io/mathmagic/0714.html',
    summary: 'Math Magic credits a 177-piece dissection of a side-17 cube and a side-133 counterexample to a proposed scaling rule.',
  },
  {
    title: 'Powers of seven in digit matrices',
    date: mathMagicPublication,
    url: 'https://erich-friedman.github.io/mathmagic/0611.html',
    summary: 'Math Magic credits a lower bound of 42 billion rows and columns for a solution using powers of seven.',
  },
  {
    title: 'Tiling rectangles with combinations of squares',
    date: mathMagicPublication,
    url: 'https://erich-friedman.github.io/mathmagic/0520.html',
    summary: 'My search rules out rectangles with fewer than 168 pairs of 4 × 4 and 7 × 7 squares. Math Magic also lists my infinite family of tilings with three square sizes.',
  },
  {
    title: 'G pentacube oddities without reflections',
    date: '2026-12-26T20:23:38Z',
    url: 'https://sicherman.net/c5odd/c5cf6odd.html',
    summary: 'George Sicherman lists my two 63-piece solids under seven symmetry classes. Each solid uses just one handedness of the G pentacube.',
    sourceLinks: [
      ['CF6', 'https://sicherman.net/c5odd/c5cf6odd.html'],
      ['H12', 'https://sicherman.net/c5odd/c5h12odd.html'],
      ['BBC2', 'https://sicherman.net/c5odd/c5kodd.html'],
      ['AE8', 'https://sicherman.net/c5odd/c5ae8odd.html'],
      ['BFF8', 'https://sicherman.net/c5odd/c5bff8odd.html'],
      ['EF6', 'https://sicherman.net/c5odd/c5fodd.html'],
      ['EEE6', 'https://sicherman.net/c5odd/c5eee6odd.html'],
    ],
  },
  {
    title: 'A 91-piece G/X pentacube oddity',
    date: '2026-12-26T10:13:20Z',
    url: 'https://sicherman.net/c5odd2/',
    summary: 'George Sicherman’s pair oddities table credits a construction using 91 pentacubes of shapes G and X.',
  },
];
