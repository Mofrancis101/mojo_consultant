/**
 * Everything about you and your business lives here.
 * Change a value, save, and the whole site updates.
 *
 * Anything marked SAMPLE is a placeholder: replace it with your real
 * figures before you launch, then set the matching flag in `samples` to false
 * so the "sample" notes disappear from the page.
 */

/** Colour combination for the whole site. One of: "blue", "sage", "plum", "gold". */
export type ColorName = "blue" | "sage" | "plum" | "gold";

export type ProjectDrawing = "barber" | "spa" | "lawn" | "ice";

export type Project = {
  name: string;
  label: string;
  description: string;
  builtWith: string;
  link: string;
  linkText: string;
  /** A screenshot in /public. Leave out (or null) to show the drawing instead. */
  screenshot?: { src: string; width: number; height: number } | null;
  /** The drawing shown when there is no screenshot. */
  drawing: ProjectDrawing;
};

/**
 * The barber shop screenshot shows your client's name.
 * Keep this false until the client agrees. When they do:
 *   1. move private/barber-app.jpg to public/work/barber-app.jpg
 *   2. set this to true
 */
const showClientScreenshot = false;

export const site = {
  color: "blue" as ColorName,

  name: "Moses Francis",
  tagline: "Websites, online shops and mobile apps",
  description:
    "Websites, online shops and mobile apps for small businesses. Preview yours, then book a call.",

  /** For text messages and calls. Any format works; it is cleaned up for links. */
  phone: "+1 701-219-0674",
  email: "mosesfrancis783@gmail.com",
  portfolio: "https://moses-francis-portfolio.vercel.app/",

  photo: { src: "/moses.jpg", width: 720, height: 900, alt: "Moses Francis" },

  /** Short, true sentences about you. */
  facts: [
    "Computer Science student at North Dakota State University, graduating in December 2027",
    "Based in Fargo, North Dakota",
    "I work with React, Next.js, React Native, Angular, Django and PostgreSQL",
  ],

  showClientScreenshot,

  /** Shown in this order. */
  projects: [
    {
      name: "Barber shop app",
      label: "Client work, in development",
      description:
        "A mobile app for booking appointments, scheduling staff and selling products. I design and build all of it.",
      builtWith: "React Native, Expo, Django",
      link: "https://moses-francis-portfolio.vercel.app/projects",
      linkText: "Read about it",
      screenshot: showClientScreenshot
        ? { src: "/work/barber-app.jpg", width: 1100, height: 618 }
        : null,
      drawing: "barber",
    },
    {
      name: "Fargo Spa & Wellness",
      label: "Team project",
      description:
        "A web app for running a spa, with a service list, staff schedules, bookings, reports and a dashboard for each role.",
      builtWith: "Blazor, C#, SQLite, Google Cloud",
      link: "https://fargospa.duckdns.org/",
      linkText: "Open the site",
      screenshot: { src: "/work/fargo-spa.jpg", width: 1280, height: 720 },
      drawing: "spa",
    },
    {
      name: "Green Lawn Fargo",
      label: "Team project",
      description:
        "A lawn care site where customers request a service and book it. I built the backend and the database.",
      builtWith: "PHP, MySQL",
      link: "https://students.cs.ndsu.nodak.edu/~moses.francis/green_lawn_web/about.php",
      linkText: "Open the site",
      // Add a screenshot later, e.g. { src: "/work/green-lawn.jpg", width: 1280, height: 720 }
      screenshot: null,
      drawing: "lawn",
    },
    {
      name: "Ice cream ordering",
      label: "Team project",
      description:
        "An online ordering site. I worked on the admin dashboard, sign-in, menu and order management.",
      builtWith: "Angular, TypeScript, Firebase",
      link: "https://mosesfrancis-source.github.io/My-IceCreamWeb/",
      linkText: "Open the site",
      screenshot: { src: "/work/ice-cream.jpg", width: 1280, height: 720 },
      drawing: "ice",
    },
  ] satisfies Project[],

  /** SAMPLE: how long each kind of project takes. */
  timings: {
    page: "About 1 week",
    shop: "About 4 weeks",
    site: "About 3 weeks",
    app: "About 8 weeks",
  },

  /** SAMPLE: the first call and what follows it. */
  offer: {
    callMinutes: 30,
    callIsFree: true,
    /** What the visitor gets after the call. */
    afterCall: "one written price",
  },

  /**
   * SAMPLE: when people can ask for a call. Times are in your time zone;
   * visitors see them converted to theirs.
   */
  availability: {
    timeZone: "America/Chicago",
    /** 0 = Sunday … 6 = Saturday */
    weekdays: [1, 2, 3, 4, 5],
    /** 24-hour "HH:MM" in your time zone. */
    times: ["09:00", "10:30", "13:00", "14:30", "16:00"],
    /** "MM-DD" dates with no calls, every year. */
    closedDates: ["12-25", "01-01"],
    /** The earliest call is at least this many hours away. */
    minNoticeHours: 24,
    /** How many months past the current one visitors can browse. */
    monthsAhead: 3,
  },

  /** Set a flag to false once that part is final, to hide its "sample" note. */
  samples: {
    timings: true,
    availability: true,
    offer: true,
  },
};

export type Site = typeof site;
