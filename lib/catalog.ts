/**
 * Content and drawings for the live preview, the services and the shop section.
 * Drawings are fixed SVG markup written here, never built from visitor input.
 */
import { site, type ProjectDrawing } from "@/site.config";

export type KindId = "cafe" | "barber" | "clean" | "gym" | "wear";
export type FormId = "page" | "shop" | "site" | "app";
export type GoodShape = "bag" | "mug" | "jar" | "bottle" | "tee" | "box";

export type Kind = {
  n: string;
  /** sample business name */
  d: string;
  /** stage background */
  st: string;
  /** brand colour */
  c: string;
  /** pale brand colour */
  p: string;
  h: string;
  cta: string;
  l: string;
  v: string;
  g: [string, number, GoodShape][];
  it: [string, string][];
  /** inner SVG markup for a 400x240 drawing */
  a: string;
};

const barberArt = (clip: string) =>
  `<path fill="#9fdcd3" d="M0 0h400v240H0z"/><path fill="#1d6f6a" d="M0 196h400v44H0z"/><rect x="136" y="22" width="130" height="150" rx="65" fill="#12524f"/><rect x="146" y="32" width="110" height="130" rx="55" fill="#e3f7f4"/><path fill="#fff" d="M168 146l66-98 12 14-62 92z"/><clipPath id="${clip}"><rect x="48" y="52" width="40" height="122"/></clipPath><rect x="48" y="52" width="40" height="122" fill="#fff"/><g clip-path="url(#${clip})"><path fill="#d8402b" d="M40 86l56-34v20L40 106zM40 146l56-34v20l-56 34zM40 206l56-34v20l-56 34z"/><path fill="#234f9e" d="M40 116l56-34v14l-56 34zM40 176l56-34v14l-56 34z"/><path fill="#12524f" opacity=".18" d="M75 52h13v122H75z"/></g><rect x="40" y="40" width="56" height="14" rx="5" fill="#f3b73c"/><rect x="40" y="172" width="56" height="14" rx="5" fill="#f3b73c"/><circle cx="68" cy="28" r="14" fill="#f3b73c"/><ellipse cx="318" cy="222" rx="56" ry="8" fill="#0d3d3b"/><rect x="308" y="180" width="20" height="38" fill="#c9d6d5"/><rect x="284" y="212" width="68" height="9" rx="4" fill="#e9f1f0"/><path fill="#c6402c" d="M286 66q0-14 14-14h42q14 0 14 14v84h-70z"/><path fill="#98291a" d="M336 52h6q14 0 14 14v84h-20z"/><rect x="298" y="34" width="46" height="24" rx="9" fill="#c6402c"/><rect x="266" y="146" width="104" height="36" rx="12" fill="#c6402c"/><path fill="#98291a" d="M266 166h104v4q0 12-12 12h-80q-12 0-12-12z"/><rect x="258" y="114" width="16" height="44" rx="8" fill="#e9f1f0"/><rect x="364" y="114" width="16" height="44" rx="8" fill="#c9d6d5"/>`;

export const KINDS: Record<KindId, Kind> = {
  cafe: {
    n: "Café", d: "Juniper Café", st: "#f8bfa8", c: "#8c2f1b", p: "#fbe3d8",
    h: "Fresh bread and good coffee, every morning", cta: "Reserve a table", l: "Menu", v: "Visit",
    g: [["House beans", 14, "bag"], ["Stoneware mug", 18, "mug"], ["Berry jam", 9, "jar"], ["Gift box", 32, "box"]],
    it: [["Flat white", "$4.50"], ["Butter croissant", "$3.75"], ["Tomato toast", "$9.00"], ["Cinnamon bun", "$4.25"]],
    a: `<path fill="#ffd9a8" d="M0 0h400v240H0z"/><circle cx="292" cy="70" r="46" fill="#fff3d1"/><path fill="#f3ad78" d="M0 130q90-50 190-14t210-22v90H0z"/><path fill="#a9442c" d="M0 172h400v68H0z"/><path fill="#8c2f1b" d="M0 172h400v9H0z"/><ellipse cx="152" cy="204" rx="104" ry="13" fill="#6f2212"/><ellipse cx="142" cy="197" rx="92" ry="12" fill="#fff"/><path fill="#fff" d="M82 98h120q0 92-42 96h-36q-42-4-42-96z"/><path fill="#e6d3cd" d="M172 98h30q0 92-42 96h-14q26-20 26-96z"/><ellipse cx="142" cy="98" rx="60" ry="13" fill="#f3e4de"/><ellipse cx="142" cy="99" rx="51" ry="9" fill="#7a3a1e"/><path d="M201 112q40-4 32 28-7 24-42 22" fill="none" stroke="#e6d3cd" stroke-width="11"/><path d="M122 74q-13-16 0-30t0-28M157 74q-13-16 0-30t0-28" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".85"/><ellipse cx="308" cy="207" rx="66" ry="9" fill="#6f2212"/><path fill="#e08a33" d="M244 202q-4-52 62-58 68 6 66 58-16-22-34-20-30-10-60 0-20-2-34 20z"/><path fill="#b9641d" d="M272 152q-6 18 6 30l14-3q-8-16-4-32zM322 147q6 16-2 32l16 4q10-14 4-30z"/>`,
  },
  barber: {
    n: "Barber", d: "Northside Barbers", st: "#a9d9d1", c: "#12524f", p: "#d5efeb",
    h: "A sharp cut from people who take their time", cta: "Book a chair", l: "Cuts", v: "Book",
    g: [["Matte clay", 16, "jar"], ["Beard oil", 19, "bottle"], ["Shop tee", 26, "tee"], ["Shave kit", 48, "box"]],
    it: [["Classic cut", "$28"], ["Skin fade", "$34"], ["Beard trim", "$18"], ["Cut and beard", "$44"]],
    a: barberArt("pl-mock"),
  },
  clean: {
    n: "Cleaning", d: "Bright Side Cleaning", st: "#f5de9f", c: "#1c4691", p: "#dceafb",
    h: "Come home to a house that is already clean", cta: "Get a clean booked", l: "Services", v: "Book",
    g: [["Glass spray", 8, "bottle"], ["Scrub paste", 11, "jar"], ["Refill pack", 15, "bag"], ["Starter box", 36, "box"]],
    it: [["Weekly clean", "$95"], ["Deep clean", "$210"], ["Move-out clean", "$260"], ["Windows", "$70"]],
    a: `<path fill="#cfe5fb" d="M0 0h400v240H0z"/><rect x="34" y="20" width="156" height="134" rx="6" fill="#fff"/><path fill="#ffe08a" d="M44 30h136v114H44z"/><circle cx="142" cy="66" r="21" fill="#fff6d6"/><path fill="#78b98b" d="M44 116q34-30 70-8t66-10v46H44z"/><path fill="#fff" d="M108 30h8v114h-8zM44 82h136v7H44z"/><path fill="#2f64b8" d="M0 194h400v46H0z"/><path fill="#fff" d="M210 154l70 40h-94l-76-40z" opacity=".35"/><ellipse cx="238" cy="216" rx="62" ry="9" fill="#1c4691"/><path fill="#f2553d" d="M186 134h104l-12 80h-80z"/><path fill="#c23a25" d="M262 134h28l-12 80h-24z"/><ellipse cx="238" cy="134" rx="52" ry="11" fill="#fff"/><circle cx="214" cy="124" r="16" fill="#fff"/><circle cx="240" cy="117" r="20" fill="#fff"/><circle cx="264" cy="125" r="14" fill="#eaf4ff"/><path d="M186 136q52-104 104 0" fill="none" stroke="#1c4691" stroke-width="5"/><ellipse cx="340" cy="216" rx="34" ry="7" fill="#1c4691"/><path fill="#ffc83d" d="M314 214v-68q0-20 18-26v-18h20v18q18 6 18 26v68z"/><path fill="#d99b12" d="M354 122q16 7 16 24v68h-16z"/><path fill="#1c4691" d="M322 82h44v20h-34l-12 10-6-6z"/><rect x="322" y="154" width="32" height="34" rx="4" fill="#fff"/>`,
  },
  gym: {
    n: "Fitness", d: "Ironwood Fitness", st: "#dcc8ef", c: "#4f2380", p: "#ecdffa",
    h: "Small classes that make you stronger", cta: "Try a free class", l: "Classes", v: "Join",
    g: [["Club tee", 28, "tee"], ["Protein mix", 34, "bag"], ["Water bottle", 22, "bottle"], ["Shaker mug", 17, "mug"]],
    it: [["Strength basics", "45 min"], ["Kettlebell", "30 min"], ["Mobility", "40 min"], ["Open gym", "60 min"]],
    a: `<path fill="#e7d2f7" d="M0 0h400v240H0z"/><circle cx="206" cy="112" r="92" fill="#ff9c5b"/><path fill="#b88bdc" d="M0 158h400v40H0z"/><path fill="#4f2380" d="M0 192h400v48H0z"/><ellipse cx="206" cy="214" rx="82" ry="11" fill="#371560"/><path d="M168 108q-18-66 38-68 56 2 38 68" fill="none" stroke="#2b2140" stroke-width="20"/><circle cx="206" cy="150" r="63" fill="#3b2e58"/><path fill="#251b3a" d="M234 94a63 63 0 0 1-60 110 63 63 0 0 0 60-110z"/><circle cx="198" cy="152" r="27" fill="#ffd23f"/><path fill="#fff" opacity=".25" d="M160 120q12-22 34-24-20 12-26 32z"/><g><ellipse cx="66" cy="214" rx="54" ry="7" fill="#371560"/><rect x="24" y="180" width="84" height="12" fill="#c8bcd8"/><rect x="18" y="158" width="18" height="56" rx="6" fill="#e2543a"/><rect x="92" y="158" width="18" height="56" rx="6" fill="#e2543a"/><rect x="8" y="168" width="12" height="36" rx="5" fill="#b53b25"/><rect x="108" y="168" width="12" height="36" rx="5" fill="#b53b25"/></g><g><ellipse cx="342" cy="214" rx="42" ry="7" fill="#371560"/><path fill="#2f9aa3" d="M306 122q0-9 9-9h50q9 0 9 9v82q0 10-10 10h-48q-10 0-10-10z"/><path fill="#1f747c" d="M356 113h9q9 0 9 9v82q0 10-10 10h-8z"/><rect x="322" y="90" width="36" height="24" rx="6" fill="#fff"/><path fill="#fff" d="M306 146h68v24h-68z"/></g>`,
  },
  wear: {
    n: "Clothing", d: "Marlow & Thread", st: "#b9dfd3", c: "#1f5a50", p: "#dcefe9",
    h: "Everyday clothes, made in small batches", cta: "Book a fitting", l: "Collection", v: "Visit",
    it: [["Linen shirt", "$58"], ["Heavy tee", "$32"], ["Wool scarf", "$44"], ["Canvas tote", "$26"]],
    g: [["Heavy tee", 32, "tee"], ["Canvas tote", 26, "bag"], ["Wash soap", 12, "bottle"], ["Gift box", 64, "box"]],
    a: `<path fill="#f8e6b4" d="M0 0h400v240H0z"/><path fill="#fff6dc" d="M210 0h120L230 194H70z"/><path fill="#1f5a50" d="M0 194h400v46H0z"/><ellipse cx="190" cy="212" rx="160" ry="9" fill="#153f38"/><path d="M46 212V40h288v172" fill="none" stroke="#3b2e2a" stroke-width="8"/><path fill="#e2543a" d="M66 62l28-14 28 14 20 26-18 14-8-8v92H72V94l-8 8-18-14z"/><path fill="#b53b25" d="M102 58l20 4 20 26-18 14-8-8v92h-18z"/><path fill="#fff" d="M158 62l28-14 28 14 20 26-18 14-8-8v84h-44V94l-8 8-18-14z"/><path fill="#d9e2df" d="M194 58l20 4 20 26-18 14-8-8v84h-18z"/><path fill="#2f8f9a" d="M250 62l26-14 26 14 18 74-14 4-6-34 10 82h-68l10-82-6 34-14-4z"/><path fill="#20666e" d="M284 56l18 6 18 74-14 4-6-34 10 82h-28z"/><path d="M94 48v-8M186 48v-8M276 48v-8" stroke="#3b2e2a" stroke-width="4"/><rect x="346" y="152" width="46" height="62" rx="5" fill="#fff"/><path fill="#d9e2df" d="M374 152h13q5 0 5 5v52q0 5-5 5h-13z"/><path d="M357 152q0-24 12-24t12 24" fill="none" stroke="#3b2e2a" stroke-width="4"/>`,
  },
};

/** Product drawings in a 100x100 box. `c` is a fixed colour from this file. */
export const GOODS: Record<GoodShape, (c: string) => string> = {
  bag: (c) => `<path fill="${c}" d="M26 32h48l6 56H20z"/><path fill="#0002" d="M62 32h12l6 56H62z"/><path d="M38 38V24q12-14 24 0v14" fill="none" stroke="var(--night)" stroke-width="3.5"/><rect x="33" y="52" width="26" height="18" rx="2" fill="#fff"/>`,
  mug: (c) => `<path d="M68 42q20-2 16 16-3 13-18 12" fill="none" stroke="${c}" stroke-width="7"/><path fill="${c}" d="M22 32h48v44q0 12-12 12H34q-12 0-12-12z"/><path fill="#0002" d="M56 32h14v44q0 12-12 12h-8q6-6 6-16z"/><ellipse cx="46" cy="32" rx="24" ry="5" fill="#fff"/>`,
  jar: (c) => `<rect x="26" y="34" width="48" height="54" rx="9" fill="${c}"/><path fill="#0002" d="M62 34h3q9 0 9 9v36q0 9-9 9h-3z"/><rect x="24" y="20" width="52" height="14" rx="4" fill="var(--night)"/><rect x="26" y="50" width="48" height="22" fill="#fff"/>`,
  bottle: (c) => `<path fill="${c}" d="M43 26h14v10q13 5 13 18v28q0 6-6 6H36q-6 0-6-6V54q0-13 13-18z"/><path fill="#0002" d="M56 36q14 4 14 18v28q0 6-6 6h-8z"/><rect x="40" y="12" width="20" height="14" rx="3" fill="var(--night)"/><rect x="36" y="58" width="22" height="18" rx="2" fill="#fff"/>`,
  tee: (c) => `<path fill="${c}" d="M36 20q14 10 28 0l24 14-10 18-8-4v40H30V48l-8 4-10-18z"/><path fill="#0002" d="M64 20l24 14-10 18-8-4v40H58z"/>`,
  box: (c) => `<path fill="${c}" d="M18 44h64v44H18z"/><path fill="#0002" d="M64 44h18v44H64z"/><rect x="14" y="32" width="72" height="14" rx="2" fill="${c}"/><path fill="#fff" d="M45 32h10v56H45z"/><path d="M50 32q-22-4-16-16 12-6 16 16 4-22 16-16 6 12-16 16" fill="none" stroke="#fff" stroke-width="5"/>`,
};

export type Format = { n: string; w: string; l: string[]; t: string };

export const FORMS: Record<FormId, Format> = {
  page: { n: "Landing page", w: "One strong page that explains what you do and gets people to contact you.", l: ["One scrolling page", "Contact or sign-up form", "Fits every phone"], t: site.timings.page },
  shop: { n: "Online shop", w: "Your items on their own site, with a cart and payments built in.", l: ["Photos, prices and stock", "Card payments", "Pickup, delivery or shipping"], t: site.timings.shop },
  site: { n: "Website", w: "Several pages for customers who compare, read and then book or buy.", l: ["Home, services, about and contact", "Online booking and enquiries", "Set up to be found on Google"], t: site.timings.site },
  app: { n: "Mobile app", w: "For regulars who come back to order, book or check something each week.", l: ["Runs on iPhone and Android", "Customer accounts and reminders", "Help with the app store listing"], t: site.timings.app },
};

export const isKind = (v: unknown): v is KindId => typeof v === "string" && Object.hasOwn(KINDS, v);
export const isForm = (v: unknown): v is FormId => typeof v === "string" && Object.hasOwn(FORMS, v);

/** Service drawings, 400x230. */
export const SERVICE_ART: Record<FormId, string> = {
  shop: `<rect width="400" height="230" fill="#ffd36b"/><path fill="#d79f2c" d="M116 58h216v172H116z"/><rect x="98" y="42" width="216" height="188" fill="#fff"/><path fill="var(--night)" d="M98 42h216v20H98z"/><rect x="112" y="76" width="88" height="86" fill="#ffd9ce"/><rect x="212" y="76" width="88" height="86" fill="#cdeaf6"/><g transform="translate(116 78) scale(.8)">${GOODS.tee("#d93a22")}</g><g transform="translate(216 78) scale(.8)">${GOODS.bag("#2f8fb5")}</g><path fill="var(--night)" d="M112 170h54v8h-54zM212 170h46v8h-46z"/><rect x="112" y="188" width="88" height="22" rx="5" fill="#d93a22"/><rect x="212" y="188" width="88" height="22" rx="5" fill="#d93a22"/>`,
  page: `<rect width="400" height="230" fill="#ff8f70"/><path fill="#d9634a" d="M136 40h150v190H136z"/><rect x="122" y="26" width="150" height="204" fill="#fff"/><path fill="var(--night)" d="M122 26h150v14H122z"/><path fill="var(--sun)" d="M122 40h150v64H122z"/><path fill="var(--night)" d="M138 118h104v11H138zM138 136h76v11h-76z"/><path fill="#d5cfe0" d="M138 160h118v6H138zM138 172h104v6H138z"/><rect x="138" y="190" width="58" height="20" rx="5" fill="#d93a22"/>`,
  site: `<rect width="400" height="230" fill="#8fd0ea"/><path fill="#5ba6c4" d="M56 62h244v168H56z"/><rect x="150" y="26" width="206" height="150" fill="#fff"/><path fill="#d93a22" d="M150 26h206v14H150z"/><path fill="#ffd9ce" d="M262 54h80v60h-80z"/><rect x="44" y="50" width="244" height="180" fill="#fff"/><path fill="var(--night)" d="M44 50h244v16H44zM60 82h40v8H60z"/><path fill="#d5cfe0" d="M178 82h26v8h-26zM212 82h26v8h-26zM246 82h26v8h-26z"/><path fill="var(--sun)" d="M60 102h212v66H60z"/><path fill="var(--night)" d="M74 118h90v11H74zM74 136h60v11H74z"/><path fill="#8fd0ea" d="M60 180h64v50H60z"/><path fill="#ff8f70" d="M134 180h64v50h-64z"/><path fill="#c9a2e8" d="M208 180h64v50h-64z"/>`,
  app: `<rect width="400" height="230" fill="#c9a2e8"/><path fill="#9d72c2" d="M150 40h126v190H150z"/><rect x="134" y="22" width="126" height="240" rx="22" fill="var(--night)"/><rect x="142" y="30" width="110" height="220" rx="15" fill="#fff"/><path fill="var(--sun)" d="M142 45a15 15 0 0 1 15-15h80a15 15 0 0 1 15 15v55H142z"/><rect x="178" y="35" width="38" height="9" rx="5" fill="var(--night)"/><path fill="var(--night)" d="M154 62h64v10h-64zM154 78h42v8h-42z"/><rect x="152" y="112" width="90" height="30" rx="8" fill="#ffd9ce"/><rect x="152" y="150" width="90" height="30" rx="8" fill="#cdeaf6"/><rect x="152" y="188" width="90" height="30" rx="8" fill="#ecdffa"/><circle cx="258" cy="66" r="25" fill="#d93a22"/><path d="M247 66l8 8 14-16" fill="none" stroke="#fff" stroke-width="6"/>`,
};

/** Project drawings, 400x240. */
export const PROJECT_ART: Record<ProjectDrawing, string> = {
  spa: `<path fill="#d3e9e4" d="M0 0h400v240H0z"/><circle cx="300" cy="78" r="46" fill="#fff6e0"/><path fill="#a9d3ca" d="M0 150q100-44 200-10t200-20v120H0z"/><path fill="#9a6a45" d="M0 196h400v44H0z"/><ellipse cx="128" cy="212" rx="96" ry="9" fill="#6f482c"/><rect x="48" y="172" width="160" height="38" rx="19" fill="#fff"/><rect x="58" y="138" width="140" height="36" rx="18" fill="#f2a08c"/><rect x="70" y="106" width="116" height="34" rx="17" fill="#fff"/><path fill="#0001" d="M176 172h13a19 19 0 0 1 0 38h-13zM168 138h12a18 18 0 0 1 0 36h-12zM156 106h13a17 17 0 0 1 0 34h-13z"/><ellipse cx="302" cy="214" rx="62" ry="8" fill="#6f482c"/><ellipse cx="302" cy="198" rx="56" ry="15" fill="#4b5563"/><ellipse cx="302" cy="174" rx="42" ry="13" fill="#6b7686"/><ellipse cx="302" cy="153" rx="29" ry="11" fill="#8b96a5"/><path fill="#e2607e" d="M302 142q-34-6-36-36 24 4 36 36zM302 142q34-6 36-36-24 4-36 36z"/><path fill="#f58ea5" d="M302 142q-22-28 0-54 22 26 0 54z"/>`,
  barber: barberArt("pl-work"),
  lawn: `<path fill="#bfe4f4" d="M0 0h400v240H0z"/><circle cx="330" cy="54" r="28" fill="#ffd36b"/><path fill="#8cc48f" d="M0 130q100-40 210-10t190-14v134H0z"/><path fill="#fff" d="M60 84h110v74H60z"/><path fill="#d9e4ea" d="M136 84h34v74h-34z"/><path fill="#c8472f" d="M46 88l69-52 69 52z"/><rect x="78" y="110" width="26" height="48" fill="var(--night)"/><rect x="120" y="106" width="30" height="24" fill="#8fd0ea"/><path fill="#4f9a57" d="M0 158h400v82H0z"/><path fill="#6db873" d="M0 184h236v26H0z"/><ellipse cx="270" cy="216" rx="70" ry="8" fill="#37733e"/><path d="M296 176l64-86h22" fill="none" stroke="var(--night)" stroke-width="7" stroke-linecap="round"/><path fill="#d93a22" d="M208 176h96l14 28H204z"/><path fill="#a82a16" d="M280 176h24l14 28h-26z"/><rect x="230" y="156" width="46" height="22" rx="5" fill="var(--night)"/><circle cx="222" cy="206" r="14" fill="var(--night)"/><circle cx="302" cy="206" r="14" fill="var(--night)"/><circle cx="222" cy="206" r="5" fill="#fff"/><circle cx="302" cy="206" r="5" fill="#fff"/>`,
  ice: `<path fill="#f7b8c6" d="M0 0h400v240H0z"/><path fill="#fbd3db" d="M230 0h110L190 240H40z"/><path fill="#8f3a55" d="M0 206h400v34H0z"/><path fill="#e0a052" d="M88 118h72l-36 104z"/><path fill="#b97a30" d="M136 118h24l-36 104z"/><circle cx="106" cy="100" r="27" fill="#fff3dc"/><circle cx="144" cy="100" r="27" fill="#7a3f2a"/><circle cx="125" cy="66" r="28" fill="#e8587a"/><circle cx="125" cy="36" r="8" fill="#c22a22"/><ellipse cx="280" cy="216" rx="70" ry="8" fill="#6d2940"/><circle cx="252" cy="112" r="30" fill="#8fd6bd"/><circle cx="308" cy="112" r="30" fill="#fff3dc"/><circle cx="280" cy="88" r="31" fill="#e8587a"/><path fill="#fff" d="M212 126h136l-16 88H228z"/><path fill="#e4d6da" d="M318 126h30l-16 88h-28z"/><path fill="#2f8fb5" d="M217 152h126l-5 28H222z"/><path d="M322 96l28-58" stroke="#c9d3da" stroke-width="8" stroke-linecap="round"/>`,
};

/** The shelf drawing in "Sell your items online", 600x470. */
export const SHELF_ART =
  `<rect width="600" height="470" rx="20" fill="#ffd9ae"/><path fill="#ffe8cc" d="M330 0h180L300 470H60z"/>` +
  ([
    [["tee", "#d93a22", "$32"], ["bag", "#1f5a50", "$26"], ["jar", "#7a3fa8", "$9"]],
    [["mug", "#2f8fb5", "$18"], ["box", "#d93a22", "$64"], ["bottle", "#1f8a7d", "$12"]],
  ] as [GoodShape, string, string][][])
    .map(
      (row, y) =>
        `<path fill="#7a3420" d="M30 ${196 + y * 212}h540v16H30z"/><path fill="#5b2414" d="M30 ${212 + y * 212}h540v7H30z"/>` +
        row
          .map(
            (g, x) =>
              `<g transform="translate(${50 + x * 176} ${46 + y * 212}) scale(1.7)">${GOODS[g[0]](g[1])}</g><g transform="translate(${106 + x * 176} ${204 + y * 212})"><rect width="66" height="34" rx="6" fill="#fff"/><text x="33" y="24" text-anchor="middle" style="font-family:var(--font-gabarito),sans-serif" font-weight="700" font-size="20" fill="var(--night)">${g[2]}</text></g>`,
          )
          .join(""),
    )
    .join("");

export const WHO: [string, string][] = [
  ["Shops and makers", 'Show what you sell, take payment and stop answering "how much?" all day.'],
  ["Restaurants and cafés", "Put up a menu that is always current, with table bookings or pickup orders."],
  ["Barbers and salons", "Let clients choose their own time, even when you are busy with someone."],
  ["Cleaners and trades", "Collect the address, the job and photos before you give a quote."],
  ["Gyms and coaches", "Fill classes with online sign-ups and automatic reminders."],
  ["Churches and community groups", "Share events, updates and ways to give in one place."],
];
