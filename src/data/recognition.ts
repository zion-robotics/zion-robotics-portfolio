export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  kind: string;
  date: string;
  description: string;
  image: string;
  link?: string;
  orientation: "square" | "landscape";
}

export const certificates: Certificate[] = [
  {
    id: "dev3pack",
    title: "Dev3pack Global Hackathon",
    issuer: "Dev3pack",
    kind: "Certificate of Participation",
    date: "November 2026",
    description:
      "Built MedCheck, a Solana program that verifies drug batches on chain, after learning Rust through the Dev3pack Solana Rust bootcamp.",
    image: "/certificates/dev3pack-hackathon.png",
    link: "https://medcheck-solana.vercel.app",
    orientation: "square",
  },
  {
    id: "hacktoberfest-hack-day",
    title: "Hacktoberfest Hack Day Abeokuta",
    issuer: "Hacktoberfest x Build54 Africa Foundation",
    kind: "Certificate of Attendance",
    date: "October 16, 2026",
    description:
      "Attended the in-person Hacktoberfest Hack Day in Abeokuta, powered by MLH and DEV with DigitalOcean as presenting partner.",
    image: "/certificates/hacktoberfest-hack-day.png",
    link: "https://hacktoberfest.com",
    orientation: "landscape",
  },
];

export interface Sticker {
  id: string;
  title: string;
  date?: string;
  image: string;
}

export const stickers: Sticker[] = [
  { id: "fest", title: "Attend an in-person Fest", date: "Oct 16", image: "/stickers/fest.png" },
  { id: "dev-week-4", title: "Hacktoberfest Week 4 DEV Challenge", date: "Oct 26", image: "/stickers/dev-week-4.png" },
  { id: "livestream", title: "Check into a livestream", date: "Oct 26", image: "/stickers/livestream.png" },
  { id: "sticker-pack", title: "Receive an IRL sticker pack", image: "/stickers/sticker-pack.png" },
  { id: "survey-pre", title: "Complete the pre-event survey", date: "Oct 14", image: "/stickers/survey-pre.png" },
  { id: "discord", title: "Join the MLH Community Discord", date: "Oct 13", image: "/stickers/discord.png" },
  { id: "dev-connect", title: "Connect your DEV account", date: "Oct 9", image: "/stickers/dev-connect.png" },
  { id: "signin", title: "Sign into Hacktoberfest.com", date: "Oct 9", image: "/stickers/signin.png" },
  { id: "address", title: "Add your address to MyMLH", image: "/stickers/address.png" },
];
