import { intro } from "../introConfig";
const colors = {
  k: "#100e29",
  h: "#28203e",
  j: "#493269",
  s: "#faad74",
  f: "#ffda9c",
  b: "#5443bd",
  v: "#957aff",
  w: "#fffcea",
  m: "#54ffda",
  t: "#0daba4",
  r: intro.colors.danger,
  p: "#ff91af",
  d: "#891656",
  y: "#ffbf48",
};

export function sprite(ctx, rows, x, y, scale = 1) {
  rows.forEach((row, i) =>
    [...row].forEach((pixel, j) => {
      if (!colors[pixel]) return;
      ctx.fillStyle = colors[pixel];
      ctx.fillRect(
        Math.round(x) + j * scale,
        Math.round(y) + i * scale,
        scale,
        scale,
      );
    }),
  );
}

export const virus = [
  "..rr........rr..",
  "..prr......rrp..",
  "....rrrrrrrr....",
  "rr.rrpppprrrr.rr",
  ".rrrprrrrrrrdrr.",
  "..rkkkrrrrkkkd..",
  "..rrkwkrrkwkrd..",
  "rrdrkkkrrkkkrdrr",
  "..drrrrrrrrrdd..",
  "..rddrkkkkrddr..",
  ".rr.dddddddd.rr.",
  "rr..rr....rr..rr",
  "....r......r....",
];

export function hero(c, x, y, frame = 0, scale = 1) {
  const boots = [
    [
      "...khhhhhhkk...",
      "...kkkhhkhhk...",
      "...kmkkkkmmk...",
      "...kkkkkkkkk...",
    ],
    [
      "..khhhkkhhk....",
      ".kmhkk..khhk...",
      "kmmk.....kmmk..",
      "kkk......kkkk..",
    ],
    [
      "...khhhhhhkk...",
      "....kkhhkhk....",
      "....kmkkkmk....",
      "....kkkkkkk....",
    ],
    [
      "...khhkkhhk....",
      "..khhk..kkhk...",
      "..kmmk...kmmk..",
      "..kkkk...kkkk..",
    ],
  ];
  sprite(
    c,
    [
      ".....kk..kk....",
      "...kkhhkkhhkk..",
      "..khjjhhhhhhkk.",
      ".kkjhhhhhhhhhkk",
      "..khhhkhhkhkk..",
      "..khhkfkkfffk..",
      "..khskfwwkkwkk.",
      ".kmhfsfkkmkmmk.",
      ".kmtkkssffsfk..",
      ".kmtkvvvvvvkk..",
      "..kkvbvvbbbk...",
      ".kkkbvbkbvmk...",
      ".kbbkbbkvvvksk.",
      ".kbkkbbbksskkk.",
      ".kk.ktttkkkk...",
      ...boots[frame],
    ],
    x,
    y,
    scale,
  );
}
