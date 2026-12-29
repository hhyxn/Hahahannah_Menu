// Funny money: [for one, for more than one]. Add your own here!
export const currencies = {
  kiss: ["kiss", "kisses"],
  hug: ["hug", "hugs"],
  token: ["million Claude tokens", "million Claude tokens"],
  compliment: ["compliment", "compliments"],
  highFive: ["high five", "high fives"],
  backRub: ["back rub", "back rubs"],
  dishes: ["sink of washed dishes", "sinks of washed dishes"],
  dance: ["silly dance", "silly dances"],
  boba: ["boba run", "boba runs"],
  meme: ["quality meme", "quality memes"],
} as const;

export type Price = [amount: number, currency: keyof typeof currencies];

export type Dish = {
  name: string;
  // File name of a picture in the group's folder, e.g. "pancakes.jpg"
  photo: string;
  // e.g. [5, "kiss"] shows as "5 kisses"
  price: Price;
};

export type Group = {
  // Smaller heading inside a section, e.g. "Soup"
  title?: string;
  // Where this group's pictures go, inside public/template
  folder: string;
  dishes: Dish[];
};

export type Section = {
  title: string;
  groups: Group[];
};

// Write your dishes here. Copy a line to add more.
// Give every dish a different name, because the cart uses it to tell them apart.
export const menu: Section[] = [
  {
    title: "Appetizers",
    groups: [
      {
        folder: "appetizers",
        dishes: [
          { name: "Baked Potato", photo: "baked_potato.jpeg", price: [3, "hug"] },
          { name: "Crab Meat with Egg", photo: "crab_meat_with_egg.jpeg", price: [5, "kiss"] },
          { name: "Cucumber Carrot Chicken", photo: "cucumber_carrot_chicken.jpeg", price: [2, "compliment"] },
          { name: "Cucumber Salad", photo: "cucumber_salad.jpeg", price: [2, "hug"] },
          { name: "Dill Pickle Salad", photo: "dill_pickle_salad.jpeg", price: [1, "meme"] },
          { name: "Fried Chicken", photo: "fried_chicken.jpeg", price: [1, "token"] },
          { name: "Fried Mushrooms", photo: "fried_mushrooms.jpeg", price: [4, "highFive"] },
        ],
      },
    ],
  },
  {
    title: "Mains",
    groups: [
      {
        title: "Soup",
        folder: "mains/soup",
        dishes: [
          { name: "Chicken Noodle Soup", photo: "chicken_noddle_soup.jpeg", price: [4, "hug"] },
          { name: "Chili", photo: "chili.jpeg", price: [3, "kiss"] },
          { name: "Lotus Pork Ribs Soup", photo: "lotus_pork_ribs_soup.jpeg", price: [1, "backRub"] },
          { name: "Mushroom Beef Soup", photo: "mushroom_beef_soup.jpeg", price: [6, "hug"] },
          { name: "Napa Cabbage Soup", photo: "napa_cabbage_soup.jpeg", price: [3, "compliment"] },
          { name: "Seaweed Soup", photo: "seaweed_soup.jpeg", price: [2, "kiss"] },
          { name: "Soondubu Jjigae", photo: "soondubu_jigae.jpeg", price: [2, "token"] },
        ],
      },
      {
        title: "Western",
        folder: "mains/western",
        dishes: [
          { name: "Bacon Mushroom Alfredo Pasta", photo: "bacon_mushroom_alfredo_pasta.jpeg", price: [7, "kiss"] },
          { name: "French Onion Pasta", photo: "french_onion_pasta.jpeg", price: [2, "backRub"] },
          { name: "MedSci Pasta Dupe", photo: "medsci_pasta_dupe.jpeg", price: [3, "token"] },
        ],
      },
      {
        title: "Asian",
        folder: "mains/asian",
        dishes: [
          { name: "Beef Ribs", photo: "beef_ribs.jpeg", price: [10, "kiss"] },
          { name: "Beef with Garlic Shoots", photo: "beef_with_garlic_shoots.jpeg", price: [5, "hug"] },
          { name: "Bolognese Pasta", photo: "bolognese_pasta.jpeg", price: [4, "kiss"] },
          { name: "Chicken Curry Udon", photo: "chicken_curry_udon.jpeg", price: [6, "compliment"] },
          { name: "Chicken Rice", photo: "chicken_rice.jpeg", price: [3, "highFive"] },
          { name: "Clay Pot Rice", photo: "clay_pot_rice.jpeg", price: [1, "dishes"] },
          { name: "Curry Rice", photo: "curry_rice.jpeg", price: [5, "hug"] },
          { name: "DIY Malatang", photo: "diy_malatang.jpeg", price: [2, "dishes"] },
          { name: "Dumpling Egg", photo: "dumpling_egg.jpeg", price: [3, "kiss"] },
          { name: "Dumpling Soup", photo: "dumpling_soup.jpeg", price: [4, "hug"] },
          { name: "Egg Tofu", photo: "egg_tofu.jpeg", price: [2, "highFive"] },
          { name: "Fishcake Soup", photo: "fishcake_soup.jpeg", price: [2, "meme"] },
          { name: "Fried Fish in Hotpot", photo: "fried_fish_in_hotpot.jpeg", price: [5, "token"] },
          { name: "Fried Flat Noodles", photo: "fried_flat_noodles.jpeg", price: [2, "dance"] },
          { name: "Fried Lotus", photo: "fried_lotus.jpeg", price: [3, "compliment"] },
          { name: "Fried Udon", photo: "fried_udon.jpeg", price: [6, "kiss"] },
          { name: "Garlic Crawfish", photo: "garlic_crawfish.jpeg", price: [3, "backRub"] },
          { name: "Luosifen", photo: "luosifen.jpeg", price: [3, "dance"] },
          { name: "Luosifen with Sausage", photo: "luosifen_with_sausage.jpeg", price: [4, "dance"] },
          { name: "Mapo Tofu Udon", photo: "mapo_tofu_udon.jpeg", price: [7, "hug"] },
          { name: "Oden Soup", photo: "oden_soup.jpeg", price: [4, "compliment"] },
          { name: "Shin Ramen", photo: "shin_ramen.jpeg", price: [1, "hug"] },
          { name: "Spam Fried Rice with Egg", photo: "spam_fried_rice_with_egg.jpeg", price: [5, "highFive"] },
          { name: "Spicy Chicken with Bamboo Shoots", photo: "spicy_chicken_with_bamboo_sho0ts.jpeg", price: [8, "kiss"] },
          { name: "Spinach Salad", photo: "spinach_salad.jpeg", price: [1, "compliment"] },
          { name: "Steak", photo: "steak.jpeg", price: [100, "token"] },
          { name: "Steamed Egg", photo: "steamed_egg.jpeg", price: [2, "hug"] },
          { name: "Tomato Egg", photo: "tomato_egg.jpeg", price: [3, "hug"] },
          { name: "Tteokbokki", photo: "tteokbokki.jpeg", price: [3, "meme"] },
          { name: "Wonton Soup", photo: "wonton_soup.jpeg", price: [5, "kiss"] },
        ],
      },
    ],
  },
  {
    title: "Desserts",
    groups: [
      {
        folder: "desserts",
        dishes: [
          { name: "Grass Jelly with Mochi", photo: "grass_jelly_with_mochis.jpeg", price: [4, "kiss"] },
          { name: "Mango Oreo Mochi", photo: "mango_oreo_mochi.jpeg", price: [3, "hug"] },
          { name: "Milk Tea with Mochi", photo: "milk_tea_with_mochi.jpeg", price: [1, "boba"] },
          { name: "Tiramisu", photo: "tiramisu.jpeg", price: [1, "token"] },
          { name: "Yogurt Bowl", photo: "yogurt_bowl.jpeg", price: [2, "compliment"] },
        ],
      },
    ],
  },
  {
    title: "Drinks",
    groups: [
      {
        folder: "drinks",
        dishes: [
          { name: "Iced Coffee", photo: "iced_coffee.jpeg", price: [2, "kiss"] },
          { name: "Mango Slushee", photo: "mango_slushee.jpeg", price: [2, "hug"] },
          { name: "Matcha", photo: "matcha.jpeg", price: [1, "dance"] },
          { name: "Strawberry Matcha", photo: "strawberry_matcha.jpeg", price: [2, "boba"] },
        ],
      },
    ],
  },
];

// Every dish in one list, used by the cart
export const dishes = menu.flatMap((section) =>
  section.groups.flatMap((group) => group.dishes),
);

// Used to jump to a section or group from the sidebar
export function sectionId(title: string) {
  return title.trim().toLowerCase().replace(/\s+/g, "-");
}

export function formatPrice([amount, currency]: Price) {
  const [one, many] = currencies[currency];
  return `${amount} ${amount === 1 ? one : many}`;
}
