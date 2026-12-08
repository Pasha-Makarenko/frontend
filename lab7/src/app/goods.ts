export interface Goods {
  name: string;
  price: number;
  photo: string;
  author: string;
  license: string;
}

export const GOODS: Goods[] = [
  {
    name: "Крейда для кия",
    price: 60,
    photo: "goods/chalk.jpg",
    author: "Fcb981",
    license: "CC BY-SA 3.0",
  },
  {
    name: "Набір куль для пулу",
    price: 2400,
    photo: "goods/balls.jpg",
    author: "Stuart Kerr",
    license: "CC BY 2.0",
  },
  {
    name: "Трикутник для куль",
    price: 350,
    photo: "goods/rack.jpg",
    author: "1sttimeright",
    license: "CC BY-SA 3.0",
  },
  {
    name: "Більярдний стіл",
    price: 38000,
    photo: "goods/table.jpg",
    author: "Kurt Kaiser",
    license: "CC0",
  },
  {
    name: "Біток",
    price: 280,
    photo: "goods/cue-ball.jpg",
    author: "Stuart Kerr",
    license: "CC BY 2.0",
  },
  {
    name: "Куля для піраміди",
    price: 450,
    photo: "goods/pyramid-ball.jpg",
    author: "Alexei Kouprianov",
    license: "CC BY-SA 3.0",
  },
];
