export type Dish = {
  name: string;
  // File name of a picture in the group's folder, e.g. "pancakes.jpg"
  photo: string;
  // Cost in dollars, e.g. 8.5 for $8.50
  price: number;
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
          { name: "Appetizer 1", photo: "appetizer-1.jpg", price: 10 },
          { name: "Appetizer 2", photo: "appetizer-2.jpg", price: 10 },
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
          { name: "Soup 1", photo: "soup-1.jpg", price: 10 },
          { name: "Soup 2", photo: "soup-2.jpg", price: 10 },
        ],
      },
      {
        title: "Western",
        folder: "mains/western",
        dishes: [
          { name: "Western dish 1", photo: "western-1.jpg", price: 10 },
          { name: "Western dish 2", photo: "western-2.jpg", price: 10 },
        ],
      },
      {
        title: "Asian",
        folder: "mains/asian",
        dishes: [
          { name: "Asian dish 1", photo: "asian-1.jpg", price: 10 },
          { name: "Asian dish 2", photo: "asian-2.jpg", price: 10 },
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
          { name: "Dessert 1", photo: "dessert-1.jpg", price: 10 },
          { name: "Dessert 2", photo: "dessert-2.jpg", price: 10 },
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
          { name: "Drink 1", photo: "drink-1.jpg", price: 10 },
          { name: "Drink 2", photo: "drink-2.jpg", price: 10 },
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

export function formatPrice(price: number) {
  return `$${price.toFixed(2)}`;
}
