export const SITE = {
  title: "Ramón Garcia Gomez",
  description: "Ramón Garcia Gomez — San Francisco, CA.",
  author: "Ramón Garcia Gomez",
  url: "https://www.ramongarciagomez.com",
  // Set PUBLIC_CONTACT_EMAIL in .env (local) and Vercel env vars (production).
  // Never put real secrets in PUBLIC_* variables — they're embedded in public HTML.
  email: import.meta.env.PUBLIC_CONTACT_EMAIL ?? "",
  github: "https://github.com/RamonGarciaGomez",
  strava: "https://www.strava.com/athletes/17310346",
  repo: "https://github.com/RamonGarciaGomez/ramongarciagomez.github.io",
};
