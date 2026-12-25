# Portfolio

My portfolio site, built around a 3D house you can look around. Live at https://oluwadabira-portfolio.vercel.app.

- The sky and light follow the time of day in Lagos, and the weather is the real weather there. Visitors can switch to their own place.
- The mailbox, fridge, coffee, monitor and bookshelf can be clicked. Every one also has an ordinary button, so nothing depends on finding it in the 3D scene.
- `/work/[slug]` pages explain how some of the projects were built.

Built with Next.js, TypeScript, Tailwind CSS and react-three-fiber.

## Running it

```bash
npm install
npm run dev     # http://localhost:3000
npm test
npm run build
```

## The API

Messages, fridge names and coffees go through a separate service, `portfolio-api`. Set its address in `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:4000
```

Without it the site still works: the mailbox offers my email address, and the fridge and coffee are left out.

The API runs on a free server that sleeps when nobody visits. The site wakes it on arrival and says so if it takes a while.

## Where things are

| Folder | What's in it |
| --- | --- |
| `src/content` | Projects, case studies, experience, skills |
| `src/components/house` | The 3D house, its lighting and weather, and the panels its objects open |
| `src/app/api/weather` | Weather from Open-Meteo, cached so visitors don't each ask for it |
| `src/lib` | Time of day, weather, the API client, analytics rules |

Weather data by [Open-Meteo](https://open-meteo.com) (CC BY 4.0).
