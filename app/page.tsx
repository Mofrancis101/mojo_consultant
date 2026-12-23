import Image from "next/image";
import { site, type Project } from "@/site.config";
import { FORMS, PROJECT_ART, SERVICE_ART, SHELF_ART, WHO, type FormId } from "@/lib/catalog";
import { ChoiceProvider } from "@/components/Choices";
import { BookFormatLink, PreviewShopLink } from "@/components/ChoiceLinks";
import { ThemeSwitch } from "@/components/ThemeSwitch";
import { Preview } from "@/components/Preview";
import { BookingForm } from "@/components/BookingForm";

const phoneDigits = site.phone.replace(/[^+\d]/g, "");
const callWord = `${site.offer.callIsFree ? "free " : ""}${site.offer.callMinutes}-minute call`;

/** "The Green Lawn Fargo picture is a drawing. The others are screenshots." */
function pictureNote(projects: Project[]): string | null {
  const drawn = projects.filter((p) => !p.screenshot).map((p) => p.name);
  if (drawn.length === 0) return null;
  if (drawn.length === projects.length) return "These pictures are drawings, not screenshots.";
  const names = drawn.length === 1 ? drawn[0] : `${drawn.slice(0, -1).join(", ")} and ${drawn.at(-1)}`;
  const rest = projects.length - drawn.length === 1 ? "The other is a screenshot." : "The others are screenshots.";
  return drawn.length === 1 ? `The ${names} picture is a drawing. ${rest}` : `The ${names} pictures are drawings. ${rest}`;
}

const safeLink = (u: string) => (/^https:\/\//.test(u) ? u : "#");

export default function Home() {
  const note = pictureNote(site.projects);
  return (
    <ChoiceProvider>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <div className="top">
        <nav className="bar" aria-label="Main">
          <a className="brand" href="#top">
            {site.name}
          </a>
          <a className="hide" href="#services">
            Services
          </a>
          <a className="hide" href="#shops">
            Online shops
          </a>
          <a className="hide" href="#about">
            About
          </a>
          <a className="hide" href="#contact">
            Contact
          </a>
          <a className="bk1" href="#book">
            Book a call
          </a>
          <ThemeSwitch />
        </nav>
      </div>

      <Preview />

      <main id="main" tabIndex={-1}>
        <section className="band" id="services" aria-labelledby="services-h">
          <div className="in">
            <h2 id="services-h">Four things I build</h2>
            <div className="svc">
              {(Object.keys(FORMS) as FormId[]).map((id) => {
                const f = FORMS[id];
                return (
                  <article key={id}>
                    <svg viewBox="0 0 400 230" aria-hidden="true" dangerouslySetInnerHTML={{ __html: SERVICE_ART[id] }} />
                    <h3>{f.n}</h3>
                    <p>{f.w}</p>
                    <ul>
                      {f.l.map((t) => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                    <p className="t">{f.t}</p>
                    <BookFormatLink form={id}>
                      Book {id === "shop" ? "an" : "a"} {f.n.toLowerCase()}
                    </BookFormatLink>
                  </article>
                );
              })}
            </div>
            {site.samples.timings ? <p className="note">Timings are sample figures.</p> : null}
          </div>
        </section>

        <section className="band sell" id="shops" aria-labelledby="shops-h">
          <div className="in">
            <div>
              <h2 id="shops-h">Sell your items online</h2>
              <p>
                If you sell clothes, food, crafts or anything else people can hold, I can put it on a website where
                customers pay you directly.
              </p>
              <ul>
                <li>A photo, price and stock count for every item</li>
                <li>A cart and card payments</li>
                <li>Pickup, local delivery or shipping</li>
                <li>An order alert each time something sells</li>
              </ul>
              <div className="row">
                <PreviewShopLink>Preview a shop</PreviewShopLink>
                <BookFormatLink form="shop" className="btn plain">
                  Book an online shop
                </BookFormatLink>
              </div>
            </div>
            <svg
              className="shelf"
              viewBox="0 0 600 470"
              role="img"
              aria-label="Shelves of products with price tags"
              dangerouslySetInnerHTML={{ __html: SHELF_ART }}
            />
          </div>
        </section>

        <section className="band" id="who" aria-labelledby="who-h">
          <div className="in">
            <h2 id="who-h">Made for small businesses</h2>
            <div className="who">
              {WHO.map(([h, p]) => (
                <div key={h}>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="band how" id="how" aria-labelledby="how-h">
          <div className="in">
            <h2 id="how-h">From first call to live site</h2>
            <ol>
              <li>
                <h3>We talk</h3>
                <p>A {callWord} about your business, your customers and what the site has to do.</p>
              </li>
              <li>
                <h3>You get a plan</h3>
                <p>A written list of pages and features, with {site.offer.afterCall} and a finish date.</p>
              </li>
              <li>
                <h3>I build, you react</h3>
                <p>You open a private link on your own phone and tell me what to change.</p>
              </li>
              <li>
                <h3>It goes live</h3>
                <p>I connect your domain, publish it and show you how everything works.</p>
              </li>
            </ol>
          </div>
        </section>

        <section className="band about" id="about" aria-labelledby="about-h">
          <div className="in me">
            <div>
              <Image
                className="pic"
                src={site.photo.src}
                width={site.photo.width}
                height={site.photo.height}
                alt={site.photo.alt}
                sizes="(max-width: 900px) 90vw, 380px"
              />
            </div>
            <div>
              <h2 id="about-h">You work with me, start to finish</h2>
              <p>
                I&apos;m {site.name}. I design and build websites, online shops and mobile apps, and I&apos;m the person
                you talk to from the first call to the day it goes live.
              </p>
              <div className="facts">
                <ul>
                  {site.facts.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="band" id="work" aria-labelledby="work-h">
          <div className="in">
            <h2 id="work-h">My work</h2>
            <div className="work">
              {site.projects.map((w) => (
                <a key={w.name} href={safeLink(w.link)} target="_blank" rel="noopener noreferrer">
                  {w.screenshot ? (
                    <Image
                      src={w.screenshot.src}
                      width={w.screenshot.width}
                      height={w.screenshot.height}
                      alt={`Screenshot of ${w.name}`}
                      sizes="(max-width: 560px) 90vw, 600px"
                    />
                  ) : (
                    <svg
                      className="art"
                      viewBox="0 0 400 240"
                      preserveAspectRatio="xMidYMid slice"
                      role="img"
                      aria-label={`Drawing for ${w.name}`}
                      dangerouslySetInnerHTML={{ __html: PROJECT_ART[w.drawing] }}
                    />
                  )}
                  <small>{w.label}</small>
                  <h3>{w.name}</h3>
                  <p>{w.description}</p>
                  <p className="by">{w.builtWith}</p>
                  <u>
                    {w.linkText}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </u>
                </a>
              ))}
            </div>
            {note ? (
              <p className="note" style={{ margin: "0 0 24px" }}>
                {note}
              </p>
            ) : null}
            <a className="btn" href={safeLink(site.portfolio)}>
              See my full portfolio
            </a>
          </div>
        </section>

        <section className="band book" id="book" aria-labelledby="book-h">
          <div className="in">
            <h2 id="book-h">Book your {site.offer.callIsFree ? "free " : ""}call</h2>
            <BookingForm />
          </div>
        </section>

        <section className="band" id="contact" aria-labelledby="contact-h">
          <div className="in">
            <h2 id="contact-h">Rather just message me?</h2>
            <div className="touch">
              <a href={`sms:${phoneDigits}`}>
                <b>Text me</b>
                {site.phone}
              </a>
              <a href={`tel:${phoneDigits}`}>
                <b>Call me</b>
                {site.phone}
              </a>
              <a href={`mailto:${site.email}?subject=${encodeURIComponent("A website for my business")}`}>
                <b>Email me</b>
                {site.email}
              </a>
            </div>
          </div>
        </section>

        <section className="band" style={{ paddingTop: 0 }} aria-labelledby="qa-h">
          <div className="in qa">
            <h2 id="qa-h">Before you book</h2>
            <div>
              <details open>
                <summary>What does it cost?</summary>
                <p>
                  It depends on the pages and features you need. After the call you get {site.offer.afterCall}, and
                  nothing starts until you agree to it.
                </p>
              </details>
              <details>
                <summary>What should I bring to the call?</summary>
                <p>
                  Your logo and photos if you have them, plus one or two websites you like. If you have none of that yet,
                  come anyway.
                </p>
              </details>
              <details>
                <summary>Should I get a website or an app?</summary>
                <p>
                  Start with a website if people need to find you. Choose an app if the same customers come back often
                  to order, book or check something.
                </p>
              </details>
              <details>
                <summary>Can I change things later?</summary>
                <p>
                  Yes. We decide on the call which parts you want to edit yourself, such as prices, photos and opening
                  hours, and I build it that way.
                </p>
              </details>
            </div>
          </div>
        </section>
      </main>

      <footer className="band">
        <div className="in">
          <div>
            <h2>{site.name}</h2>
            <p>{site.tagline}</p>
          </div>
          <a className="btn" href="#book">
            Book a call
          </a>
        </div>
      </footer>
    </ChoiceProvider>
  );
}
