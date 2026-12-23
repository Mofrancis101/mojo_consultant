"use client";

/**
 * The hero: the visitor types a business name, picks a trade and a format,
 * and the mock-up beside it changes. The business name is always rendered
 * as text by React, never as HTML.
 */
import { flushSync } from "react-dom";
import { FORMS, GOODS, KINDS, type FormId, type KindId } from "@/lib/catalog";
import { useChoices, type View } from "./Choices";

const BIZ_MAX = 28;
const SLOT_TIMES = ["9:00", "10:30", "12:00", "1:30", "3:00", "4:30"];

function Art({ body }: { body: string }) {
  return (
    <svg
      className="art"
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: body }}
    />
  );
}

export function Preview() {
  const { biz, kind, form, set, pickKind, pickForm } = useChoices();
  const k = KINDS[kind];
  return (
    <header className="hero" id="top">
      <div className="left">
        <h1>See your new website before you book it</h1>
        <p className="lead">
          I build websites, online shops and mobile apps for small businesses. Type in your name and watch yours take
          shape.
        </p>
        <div className="try">
          <div>
            <label htmlFor="biz">Your business name</label>
            <input
              className="field"
              id="biz"
              maxLength={BIZ_MAX}
              autoComplete="organization"
              placeholder={k.d}
              value={biz}
              onChange={(e) => set({ biz: e.target.value })}
            />
          </div>
          <div role="group" aria-labelledby="kinds-leg">
            <span className="leg" id="kinds-leg">
              What you do
            </span>
            <div className="chips">
              {(Object.keys(KINDS) as KindId[]).map((id) => (
                <button key={id} type="button" className="chip" aria-pressed={kind === id} onClick={() => pickKind(id)}>
                  {KINDS[id].n}
                </button>
              ))}
            </div>
          </div>
          <div role="group" aria-labelledby="forms-leg">
            <span className="leg" id="forms-leg">
              What you need
            </span>
            <div className="chips">
              {(Object.keys(FORMS) as FormId[]).map((id) => (
                <button key={id} type="button" className="chip" aria-pressed={form === id} onClick={() => pickForm(id)}>
                  {FORMS[id].n}
                </button>
              ))}
            </div>
          </div>
          <div>
            <a className="btn" href="#book">
              Book a call about this
            </a>
          </div>
        </div>
      </div>
      <div className="stage" style={{ "--st": k.st } as React.CSSProperties}>
        <div className="dev">
          <Mock />
        </div>
        <small>Click around, the preview works. Its text and prices are samples.</small>
      </div>
    </header>
  );
}

function Mock() {
  const { biz, kind, form, view, slot, cart, set } = useChoices();
  const k = KINDS[kind];
  const name = biz.trim() || k.d;
  const one = form === "page";
  const app = form === "app";
  const shop = form === "shop";
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  const tabs: [View, string][] = shop
    ? [["home", "Shop"], ["visit", `Cart (${count})`]]
    : [["home", "Home"], ["list", k.l], ["visit", k.v]];
  const cols = [k.c, "#e2543a", "#2f8fb5", "#e0a21b"];

  const go = (v: View, from: HTMLElement) => {
    flushSync(() => set({ view: v }));
    const el = from.closest(".mock")?.querySelector<HTMLElement>(".scr");
    if (!el) return;
    const target = one ? el.querySelector<HTMLElement>("[data-visit]") : null;
    if (target) el.scrollTo({ top: target.offsetTop - el.offsetTop });
    else el.scrollTop = 0;
  };
  const changeCart = (i: number, by: number) => set({ cart: { ...cart, [i]: Math.max(0, (cart[i] || 0) + by) } });

  const tabButtons = tabs.map(([id, label]) => (
    <button key={id} type="button" aria-current={view === id} onClick={(e) => go(id, e.currentTarget)}>
      {label}
    </button>
  ));

  const home = (
    <>
      <Art body={k.a} />
      <div className="mh">
        <strong>{k.h}</strong>
        <button type="button" className="go" onClick={(e) => go("visit", e.currentTarget)}>
          {k.cta}
        </button>
      </div>
    </>
  );
  const list = (
    <div className="mb">
      <b>{k.l}</b>
      {k.it.map((r) => (
        <div className="it" key={r[0]}>
          <span>{r[0]}</span>
          <span>{r[1]}</span>
        </div>
      ))}
    </div>
  );
  const visit = (
    <div className="mb" data-visit>
      <b>{k.cta}</b>Pick a time for tomorrow.
      <div className="sl">
        {SLOT_TIMES.map((t) => (
          <button key={t} type="button" aria-pressed={slot === t} onClick={() => set({ slot: slot === t ? "" : t })}>
            {t}
          </button>
        ))}
      </div>
      <span role="status">{slot ? `${slot} is held for you at ${name}.` : "Open Monday to Saturday, 8 to 6."}</span>
    </div>
  );
  const grid = (
    <div className="gd">
      {k.g.map((x, i) => (
        <div key={x[0]}>
          <svg viewBox="0 0 100 100" aria-hidden="true" dangerouslySetInnerHTML={{ __html: GOODS[x[2]](cols[i]) }} />
          <b>{x[0]}</b>${x[1]}
          <button type="button" aria-label={`Add ${x[0]} to cart`} onClick={() => changeCart(i, 1)}>
            Add
          </button>
        </div>
      ))}
    </div>
  );
  const total = k.g.reduce((a, x, i) => a + x[1] * (cart[i] || 0), 0);
  const cartView = (
    <div className="mb">
      <b>Your cart</b>
      {count ? (
        <>
          {k.g.map((x, i) =>
            cart[i] ? (
              <div className="it" key={x[0]}>
                <span>
                  {x[0]} × {cart[i]}
                </span>
                <span>
                  ${x[1] * cart[i]}{" "}
                  <button type="button" aria-label={`Remove one ${x[0]}`} onClick={() => changeCart(i, -1)}>
                    Remove
                  </button>
                </span>
              </div>
            ) : null,
          )}
          <div className="it tot">
            <span>Total</span>
            <span>${total}</span>
          </div>
          <p style={{ marginTop: 12 }}>On your real shop, customers pay here.</p>
        </>
      ) : (
        <p>Nothing here yet. Add an item from the shop.</p>
      )}
    </div>
  );

  let body: React.ReactNode;
  if (shop)
    body =
      view === "visit" ? (
        cartView
      ) : (
        <>
          {grid}
          <Art body={k.a} />
        </>
      );
  else if (one)
    body = (
      <>
        {home}
        {list}
        {visit}
      </>
    );
  else if (view === "home")
    body = (
      <>
        {home}
        {list}
      </>
    );
  else if (view === "list")
    body = (
      <>
        {list}
        {visit}
      </>
    );
  else
    body = (
      <>
        {visit}
        {list}
      </>
    );

  const url =
    (name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[^a-z0-9]/g, "") || "yourbusiness") + ".com";

  return (
    <div
      className={`mock ${app ? "phone" : "web"}`}
      style={{ "--c": k.c, "--p": k.p } as React.CSSProperties}
      role="region"
      aria-label={`Preview of ${name}`}
    >
      {app ? (
        <div className="stat" aria-hidden="true">
          <span>9:41</span>
          <i />
          <span>5G</span>
        </div>
      ) : (
        <div className="chrome" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>{url}</span>
        </div>
      )}
      <div className="mbar">
        <b>{name}</b>
        {app || one ? null : tabButtons}
      </div>
      <div className="scr" tabIndex={0} aria-label="Preview page">
        {body}
      </div>
      {app ? <div className="tabs">{tabButtons}</div> : null}
    </div>
  );
}
