# Hanannana Menu

A menu website built with Next.js, TypeScript and CSS.

## Run it

Install [Node.js](https://nodejs.org) (the LTS version), then:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Add your food

1. Put each picture in its section's folder inside [`public/template`](public/template): `appetizers`, `mains/soup`, `mains/western`, `mains/asian`, `desserts` or `drinks` (`.jpg`, `.jpeg`, `.png` or `.webp`; export iPhone `.heic` photos as JPEG).
2. In [`data/menu.ts`](data/menu.ts), find the section (Appetizers, Mains: Soup, Western, Asian, Desserts or Drinks) and write each dish name, its picture's file name and its funny price:

   ```ts
   { name: "Banana Pancakes", photo: "pancakes.jpg", price: [5, "kiss"] },
   ```

   The price words (`kiss`, `hug`, `token` and more) are listed in `currencies` at the top of that file, where you can add your own.

Give every dish a different name. The cart is saved in the visitor's browser; it does not send orders or take payment.

A dish without a matching picture shows "Photo coming soon". If you add a picture while the site is running, refresh the page.

## Publish build

```bash
npm run build
npm run start
```

Run `npm run build` again after changing dishes or pictures.

## Publish on GitHub Pages

In the repository on GitHub, set **Settings → Pages → Source** to **GitHub Actions**. After that, every push to `main` updates https://hhyxn.github.io/Hahahannah_Menu/.

## View on your phone

With the phone on the same Wi-Fi as your computer, stop `npm run dev`, run `npm run build` and `npm run start`, then open `http://YOUR-COMPUTER-IP:3000` on the phone. On a Mac, `ipconfig getifaddr en0` shows the IP address.
