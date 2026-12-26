const december26 = '2026-12-26';

export const mathNotes = [
  {
    id: 'tantrix-loop-scores',
    title: 'How long can the Tantrix loops be?',
    date: december26,
    summary: 'The maximum combined loop scores are 136 on 56 tiles and 25 on 14 tiles. On the smaller board, three loops of lengths 9, 8, and 8 reach the maximum.',
    paper: 'Manas-Agarwal-Loop-scores.pdf',
    sections: [
      ['Counting the loops',
        'In this Tantrix challenge, the score is the sum of the longest closed loop of each color. For the 14-tile set, Neil O’Rourke reached 25 with lengths 12, 9, and 4. The note gives another way to reach 25, with the length spread more evenly among the three colors. The full note lists the tile positions and colors for each arrangement.',
      ],
      ['Bounding the four-color score',
        'A loop enters and exits each tile it visits. Draw the selected loops on a graph of tile centers and every vertex has even degree. Counting edges along the three lattice directions shows that any board with at least 137 selected edges can fit into a strip at most ten rows high after compressing gaps. A finite-state calculation on that strip bounds the score at 136. That matches the score already achieved by Milan Kuchtiak and Jack Kuipers.',
      ],
      ['Bringing the tile colors back in',
        'On the smaller set, the even-degree graph still allows candidate scores of 26 and 27. The enumeration tests the actual tiles, including their touching sides, and rules out both candidates. It finds five arrangements that reach 25 under the equivalence used in the note, which allows board symmetries and a single renaming of the colors.',
      ],
    ],
    sources: [
      ['Jaap Scherphuis’s Tantrix puzzles', 'https://www.jaapsch.net/puzzles/tantrix.htm'],
      ['Tantrix record history', 'https://www.tantrix.com/english/TantrixUnsolved.html'],
    ],
    materials: [
      ['Strip bound (C#)', 'Manas-Agarwal-Loop-bound.txt'],
      ['Independent face check (C#)', 'Manas-Agarwal-Face-count.txt'],
      ['Three-loop enumeration (Python)', 'Manas-Agarwal-Three-loops.txt'],
    ],
  },
  {
    id: 'isolated-pentomino-rectangles',
    title: 'Isolated pentomino pair rectangles',
    date: december26,
    summary: 'The smallest rectangle with V pieces and isolated I bars uses 224 pieces. With T pieces and isolated L pieces, the minimum is 240.',
    paper: 'Manas-Agarwal-Isolated-pentomino-rectangles.pdf',
    sections: [
      ['What isolation means',
        'A pentomino covers five squares. Choose two shapes to tile a rectangle and designate one as isolated. Two pieces of the isolated shape can meet neither along an edge nor at a corner. Switching which shape must be isolated gives a different problem.',
      ],
      ['Two minimum rectangles',
        'In the 32 × 35 rectangle, 194 V pieces fill the space around 30 isolated I bars. The bars appear in orange in the full proof note so their separation is easy to see. A second construction uses 196 T pieces and 44 isolated L pieces on a 30 × 40 board, improving the earlier 252-piece construction listed by George Sicherman.',
        'The drawings show that both sizes are achievable. The accompanying searches rule out smaller rectangles, and the coordinate file gives a tiling for each of the 75 ordered pairs known to work in the table.',
      ],
      ['The remaining case',
        'The table covers all 132 ordered pairs of distinct pentominoes. It records 75 possible pairs, 56 impossible pairs, and one open pair, V with isolated W pieces. One of the impossibility arguments uses the separate proof about an X pentomino and a straight bar.',
      ],
    ],
    sources: [
      ['George Sicherman’s problem and table', 'https://sicherman.net/n5rectpairsep/index.html'],
      ['X pentomino and straight bar proof (PDF)', 'assets/math-notes/Manas-Agarwal-Cross-and-bar.pdf'],
    ],
    materials: [
      ['Minimum-size searches (C#)', 'Manas-Agarwal-Minimum-rectangles.txt'],
      ['Tiling checks (Python)', 'Manas-Agarwal-Pentomino-rectangles-checks.txt'],
      ['Placement data (CSV)', 'Manas-Agarwal-Isolated-pentomino-placements.csv'],
    ],
  },
  {
    title: 'Vee-21 with 40 holes', date: december26, paper: 'Manas-Agarwal-Locked-Vees.pdf',
    summary: 'Two locked tray packings leave 40 and 37 holes.',
  },
  {
    title: 'An eighth way to arrange Vee-21', date: december26, paper: 'Manas-Agarwal-Vee-21.pdf',
    summary: 'An enumeration gives eight arrangements up to symmetry, including a new one with a single same-color contact.',
  },
  {
    title: 'How long is the wait for a palindrome?', date: december26, paper: 'Manas-Agarwal-Palindromic-multiples.pdf',
    summary: 'A search computes the least palindromic multiple for each of the 362,880 permutations of nine digits.',
  },
  {
    title: 'Three decimal patterns', date: december26, paper: 'Manas-Agarwal-Number-patterns.pdf',
    summary: 'A proof rules out squares such as 56, 556, and 5556, alongside results on digit frequencies and palindrome sums.',
  },
  {
    title: 'A 20 × 21 rectangle for the Nebula Problem', date: december26, paper: 'Manas-Agarwal-Hexomino-guide.pdf',
    summary: 'Seventy hexominoes fill a rectangle that can be cut into three rectangles without separating any matched pair.',
  },
  {
    title: 'Two oddities made entirely of G pentacubes', date: december26, paper: 'Manas-Agarwal-Two-G-oddities.pdf',
    summary: 'Two solids use 63 same-handed G pentacubes each and have different symmetry groups.',
  },
  {
    title: 'The X pentomino and a straight bar', date: december26, paper: 'Manas-Agarwal-Cross-and-bar.pdf',
    summary: 'A proof rules out tiling a finite rectangle with an X pentomino and straight bars of length four or more.',
  },
  {
    title: 'Isolated hexomino pairs', date: december26, paper: 'Manas-Agarwal-Hexomino-pairs.pdf',
    summary: 'A search fills 21 previously blank entries, finds 32 smaller packings, and proves minimum sizes for 49 of 53 results.',
  },
  {
    title: 'Non-intersecting knight tours with rotational symmetry', date: december26, paper: 'Manas-Agarwal-Knight-tours.pdf',
    summary: 'Quarter-turn symmetric tours have sharp lengths of 76 and 116 on the 12 × 12 and 14 × 14 boards.',
  },
  {
    title: 'Four spare squares on a chessboard', date: december26, paper: 'Manas-Agarwal-Chessboard-dissections.pdf',
    summary: 'An enumeration finds 648 fixed-board dissections with one tromino and one single spare square.',
  },
  {
    title: 'A 34-piece lockout in Interplay', date: december26, paper: 'Manas-Agarwal-Interplay.pdf',
    summary: 'A computer-assisted enumeration establishes 34 pieces as the minimum for a lockout and gives two examples.',
  },
  {
    title: 'The prime queen problem on a knight’s tour', date: december26, paper: 'Manas-Agarwal-Prime-queen.pdf',
    summary: 'Sharp scores of 29 and 32 for the 11 × 11 and 12 × 12 boards.',
  },
  {
    title: 'Can You Find 41? Updated counts', date: december26, paper: 'Manas-Agarwal-CYF-41-update.pdf',
    summary: 'Updated counts of distinct twin-prime pairs at three search limits for the quadratic puzzle.',
  },
  {
    title: 'How often can a domino pair occur?', date: december26, paper: 'Manas-Agarwal-Dominoes.pdf',
    summary: 'The maximum is 21 once-occurring domino pairs, or 15 when doubles are excluded.',
  },
  {
    title: 'Two tilings of the same rectangle', date: december26, paper: 'Manas-Agarwal-Pentominoes.pdf',
    summary: 'Two overlapping pentomino tilings of a 6 × 10 rectangle meet the color constraints.',
  },
  {
    title: 'Two pair oddities and some impossible tilings', date: december26, paper: 'Manas-Agarwal-Pair-oddities-and-tilings.pdf',
    summary: 'Constructions give symmetric solids with 69 Q/X pieces and 91 G/X pieces, with both minima open.',
  },
  {
    title: 'Which divisors can a digit grid have?', date: '2026-12-25', paper: 'Manas-Agarwal-Math-Magic.pdf',
    summary: 'A digit-grid divisor characterization appears alongside a cube dissection and other puzzle results.',
  },
];
