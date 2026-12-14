export type Book = { slug: string; title: string; audience: string; description: string; cover: string; previews: string[]; asin?: string };
// Add the paperback ASIN once a title is live.
export const books: Book[] = [
{
  "slug": "christmas-at-tinselwood",
  "title": "Christmas at Tinselwood",
  "audience": "Ages 4–8",
  "description": "Join eight woodland friends for Christmas coloring adventures, from baking cookies to snowy sled rides. The cover advertises 40 coloring pages.",
  "cover": "/publishing/tinselwood-cover.webp",
  "previews": [
    "/publishing/tinselwood-preview-01.webp",
    "/publishing/tinselwood-preview-02.webp",
    "/publishing/tinselwood-preview-03.webp",
    "/publishing/tinselwood-preview-04.webp",
    "/publishing/tinselwood-preview-05.webp",
    "/publishing/tinselwood-preview-06.webp"
  ],
  "asin": "B0HTXX8TKZ"
},
{
  "slug": "hollybell-hollow",
  "title": "Christmas in Hollybell Hollow",
  "audience": "Detailed Christmas coloring book",
  "description": "Explore a whimsical Christmas village with snowy streets, charming shops and cozy interiors. Includes 43 detailed coloring pages as advertised on the cover.",
  "cover": "/publishing/hollybell-cover.webp",
  "previews": [
    "/publishing/hollybell-preview-01.webp",
    "/publishing/hollybell-preview-02.webp",
    "/publishing/hollybell-preview-03.webp",
    "/publishing/hollybell-preview-04.webp",
    "/publishing/hollybell-preview-05.webp",
    "/publishing/hollybell-preview-06.webp"
  ],
  "asin": "B0HTSCVHTZ"
},
{
  "slug": "secrets-of-moonbriar-woods",
  "title": "Secrets of Moonbriar Woods",
  "audience": "Detailed fantasy coloring book",
  "description": "Escape into mystical woodland paths, magical cottages, enchanted gardens and crystal-filled caves. The cover advertises 40 detailed coloring pages.",
  "cover": "/publishing/moonbriar-cover.webp",
  "previews": [
    "/publishing/moonbriar-preview-01.webp",
    "/publishing/moonbriar-preview-02.webp",
    "/publishing/moonbriar-preview-03.webp",
    "/publishing/moonbriar-preview-04.webp",
    "/publishing/moonbriar-preview-05.webp",
    "/publishing/moonbriar-preview-06.webp"
  ],
  "asin": "B0HV7ZD8BH"
},
{
  "slug": "buttonpaw-lane",
  "title": "The Pets of Buttonpaw Lane",
  "audience": "Bold & easy animal coloring book",
  "description":
    "Welcome to Buttonpaw Lane! Meet six adorable animal families and explore their cozy everyday adventures. Enjoy 40 bold and easy coloring illustrations, with a tiny hidden button waiting to be discovered in every scene.",
  "cover": "/publishing/buttonpaw-cover.webp",
  "previews": [
    "/publishing/buttonpaw-preview-01.webp",
    "/publishing/buttonpaw-preview-02.webp",
    "/publishing/buttonpaw-preview-03.webp",
    "/publishing/buttonpaw-preview-04.webp",
    "/publishing/buttonpaw-preview-05.webp",
    "/publishing/buttonpaw-preview-06.webp"
  ],
  "asin": "B0HVY4ZHCL"
},
{
  "slug": "the-oddlings-of-bumblegloom",
  "title": "The Oddlings of Bumblegloom",
  "audience": "Cute & spooky fantasy coloring book",
  "description": "Discover the whimsical world of Bumblegloom and meet eight adorable little monsters. Explore magical cottages, cozy adventures and playful mysteries across 40 bold and easy coloring illustrations, with a tiny hidden eyeball charm waiting to be discovered in every scene.",
  "cover": "/publishing/bumblegloom-cover.webp",
  "previews": [
    "/publishing/bumblegloom-preview-01.webp",
    "/publishing/bumblegloom-preview-02.webp",
    "/publishing/bumblegloom-preview-03.webp",
    "/publishing/bumblegloom-preview-04.webp",
    "/publishing/bumblegloom-preview-05.webp",
    "/publishing/bumblegloom-preview-06.webp"
  ],
  "asin": "B0HVYPV6L3"
}
];
