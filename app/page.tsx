import { statSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import { type Dish, formatPrice, menu, sectionId } from "@/data/menu";
import { AddToCartButton, CartButton } from "./cart";
import { Sidebar } from "./sidebar";

// Changes whenever the picture is replaced or cropped; null if there is no picture
function photoVersion(file: string) {
  const stats = statSync(path.join(process.cwd(), "public", "template", file), {
    throwIfNoEntry: false,
  });
  return stats?.isFile() ? Math.round(stats.mtimeMs) : null;
}

function DishCard({ dish, folder }: { dish: Dish; folder: string }) {
  const file = `${folder}/${dish.photo}`;
  const version = dish.photo ? photoVersion(file) : null;
  const url = file.split("/").map(encodeURIComponent).join("/");

  return (
    <li className="dish">
      <div className="photo">
        {version !== null ? (
          <Image
            src={`${process.env.NEXT_PUBLIC_BASE_PATH}/template/${url}?v=${version}`}
            alt={dish.name}
            fill
            sizes="(max-width: 600px) 100vw, 320px"
          />
        ) : (
          <span>Photo coming soon</span>
        )}
      </div>
      <div className="details">
        <h4>{dish.name}</h4>
        <p className="price">{formatPrice(dish.price)}</p>
        <AddToCartButton name={dish.name} />
      </div>
    </li>
  );
}

export default function MenuPage() {
  return (
    <main className="page">
      <Sidebar />
      <CartButton />
      <header className="header">
        <h1>Hanannana</h1>
        <p>Our Menu</p>
      </header>

      {menu.map((section) => (
        <section
          className="section"
          id={sectionId(section.title)}
          key={section.title}
        >
          <h2>{section.title}</h2>
          {section.groups.map((group, index) => (
            <div
              className="group"
              id={group.title && sectionId(group.title)}
              key={index}
            >
              {group.title && <h3>{group.title}</h3>}
              <ul className="menu">
                {group.dishes.map((dish) => (
                  <DishCard dish={dish} folder={group.folder} key={dish.name} />
                ))}
              </ul>
            </div>
          ))}
        </section>
      ))}
    </main>
  );
}
