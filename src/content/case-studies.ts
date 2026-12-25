export type CaseStudy = {
  /** Matches the project's slug in projects.ts. */
  slug: string;
  intro: string;
  decisions: { title: string; body: string[]; code?: { file: string; text: string } }[];
  /** What isn't finished, or what I'd do differently. */
  open: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "rhema-chapel",
    intro:
      "A church website goes stale quickly: services repeat, special events replace them, and last month's flyer stays up. Most of the work here went into making the site keep itself up to date.",
    decisions: [
      {
        title: "The calendar works out its own dates",
        body: [
          "Monthly events are stored as rules, like \"the last Sunday\", not as dates. The code finds the next one that hasn't finished, and past events drop off without anyone editing the site.",
          "A special event at the same time as a weekly service takes over that service's card. On the last Sunday of the month, Thanksgiving shows in place of the usual service, so visitors never see both.",
        ],
        code: {
          file: "lib/schedule.ts",
          text: `const thisMonth = monthlyEvent(rule, year, month);
if (eventEnd(thisMonth) >= nowMs) return thisMonth;
return month === 12
  ? monthlyEvent(rule, year + 1, 1)
  : monthlyEvent(rule, year, month + 1);`,
        },
      },
      {
        title: "Cached pages that still know what day it is",
        body: [
          "Pages are cached and refreshed daily, which keeps them fast, but a cached page can be hours behind. The date rules are plain functions with no server code in them, so the browser runs the same ones again and corrects \"Today\" and \"Next up\".",
          "Every calculation uses Lagos time, so a member reading from another country still sees the right service day.",
        ],
      },
      {
        title: "Words kept apart from code",
        body: [
          "Service times, events, ministries and testimonies live in JSON files, one per topic. Changing a service time is one line in one file, and each push to GitHub updates the live site.",
        ],
      },
      {
        title: "A hero video that knows when to stay away",
        body: [
          "The photo loads first and the video only starts downloading once the page has finished. It's skipped on data saver, on 2G and for anyone who has asked for less motion.",
          "Two copies of the clip take turns and fade into each other, so it loops without a visible jump.",
        ],
      },
    ],
    open: [
      "Members can't send in their own birthdays and photos yet. The form and the approval step are written and there's a Supabase project for them, but nothing has been moved into it and the site isn't switched over, so the birthday list is kept by hand.",
    ],
  },
  {
    slug: "tt-music-academy",
    intro:
      "Plain HTML, CSS and JavaScript with a shop and a Flutterwave checkout. The part worth reading about is the payment, because my first version of it could be cheated.",
    decisions: [
      {
        title: "The browser doesn't get to say what things cost",
        body: [
          "My first checkout confirmed each payment with Flutterwave from a serverless function, which sounds safe. But the function compared the payment with an expected amount sent by the browser, and anyone can edit what their browser sends. Someone could have paid ₦100 for a ₦20,000 book and been told it worked.",
          "Now the browser sends only product ids and quantities. The server looks up the prices, adds the tax and returns the total. The shop pages and the server read the same catalogue file, so they can't disagree.",
        ],
      },
      {
        title: "A signed order instead of a database",
        body: [
          "The server still has to remember what an order should cost until the payment comes back. A database just for that seemed heavy for a small shop, so the order reference carries the items and the total, signed with a key only the server has.",
          "When the payment returns, the function checks the signature, then asks Flutterwave whether that exact reference was paid, in naira, for at least that total. Change a digit of the price and the signature no longer matches.",
        ],
        code: {
          file: "netlify/lib/order-ref.js",
          text: `const list = items.map(({ id, quantity }) => \`\${id}x\${quantity}\`).join('_');
const body = \`TT-\${crypto.randomBytes(8).toString('hex')}-\${list}-\${totalKobo}\`;
return \`\${body}-\${sign(body, secretKey)}\`;`,
        },
      },
      {
        title: "Money in whole kobo",
        body: [
          "Totals are worked out in kobo, as whole numbers, and only turned into naira at the end. Decimal arithmetic picks up tiny errors, and a payment check shouldn't need to allow for them.",
        ],
      },
    ],
    open: [
      "It's a demo shop, so checkout stays in Flutterwave's test mode and no real money moves.",
      "Signed references prove what an order should cost, but they don't keep a list of orders. A shop with real sales would need a database and Flutterwave's webhook, so a payment still counts if the buyer closes the page too early.",
    ],
  },
  {
    slug: "cube",
    intro:
      "A twisty cube you can turn with the keyboard, the mouse or your fingers. Drawing it was the easy part. Making it feel right in the hand took most of the commits.",
    decisions: [
      {
        title: "The cube doesn't know it's being drawn",
        body: [
          "The cube is a list of 54 stickers, and a move is a rearrangement of that list. None of that code touches Three.js, so it can be tested without a browser, and the 3D view only has to show whatever the list says.",
          "I didn't type out where each sticker goes on each turn. The code rotates every sticker's position and looks up where it landed, so the middle slices came from the same function as the sides.",
        ],
        code: {
          file: "src/cube/cube.ts",
          text: `// Clockwise seen from outside is -90° around the face's normal
const turnClockwise = (v: Vec3, n: Vec3): Vec3 =>
  add(scale(n, dot(n, v)), scale(cross(n, v), -1));`,
        },
      },
      {
        title: "Fast fingers never wait for the animation",
        body: [
          "A move changes the cube the moment you press the key. The finished position is painted straight away, with the layer turned back to where it started, and the animation lets it catch up.",
          "Press another key halfway and the current turn jumps to its end, because its end is already there. No key press is ever ignored.",
        ],
      },
      {
        title: "R is always the side on your right",
        body: [
          "Cube notation uses letters for sides: R for right, F for front. If you turn the whole cube round, a fixed R would end up on your left. Each key press first works out which side is facing you and which is on top, then turns the side you meant.",
        ],
      },
      {
        title: "Solve is a rewind",
        body: [
          "The Solve button doesn't work out a solution. It remembers your moves, cancels the ones that undo each other, and plays the rest backwards.",
        ],
      },
    ],
    open: ["A leaderboard for timed solves. The menu already has a place for it, but the scores need a server first."],
  },
];

export const caseStudyFor = (slug: string) => caseStudies.find((study) => study.slug === slug);
