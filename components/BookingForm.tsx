"use client";

/**
 * "Book your free call": three steps (project, day and time, details) with a
 * summary beside them. Sends a request to /api/booking, which emails it.
 * It is a request, not a booking: the time is confirmed later by email.
 */
import { useEffect, useRef, useState, type FormEvent } from "react";
import { site } from "@/site.config";
import { FORMS, KINDS, type FormId } from "@/lib/catalog";
import { clockTime, localKey, longDate, openSlots } from "@/lib/slots";
import type { BookingResponse } from "@/lib/booking";
import { useChoices } from "./Choices";

type Status = "idle" | "sending" | "sent" | "failed";
type Clock = { now: number; tz: string; slots: Date[] };

const STEPS = ["Your project", "Day and time", "Your details"];
const WEEK = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const phoneDigits = site.phone.replace(/[^+\d]/g, "");
const callLength = `${site.offer.callMinutes} minutes${site.offer.callIsFree ? ", free" : ""}`;
const fromKey = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};

export function BookingForm() {
  const { biz, kind, form, set, bookingReset } = useChoices();

  const [step, setStep] = useState(0);
  const [mo, setMo] = useState(0);
  const [day, setDay] = useState("");
  const [slot, setSlot] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [hp, setHp] = useState("");
  const [err, setErr] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [failMsg, setFailMsg] = useState("");
  const [clock, setClock] = useState<Clock | null>(null);
  const startedAt = useRef(0);
  const focusId = useRef<string | null>(null);

  // A "Book a …" link elsewhere on the page starts the form over at step one.
  const [seenReset, setSeenReset] = useState(bookingReset);
  if (seenReset !== bookingReset) {
    setSeenReset(bookingReset);
    setStep(0);
    setErr("");
    if (status !== "sending") setStatus("idle");
  }

  useEffect(() => {
    const id = focusId.current;
    if (!id) return;
    focusId.current = null;
    document.getElementById(id)?.focus({ preventScroll: true });
  });

  const refreshClock = () => {
    const now = Date.now();
    const c = { now, tz: Intl.DateTimeFormat().resolvedOptions().timeZone || "Unknown", slots: openSlots(now) };
    setClock(c);
    return c;
  };

  const slotDate = slot ? new Date(slot) : null;
  const dayLabel = day ? longDate(fromKey(day)) : "";
  const timeLabel = slotDate ? clockTime(slotDate) : "";
  const tzLabel = (clock?.tz ?? "").replace(/_/g, " ");
  const k = KINDS[kind];

  const goTo = (n: number, focus: string) => {
    setStep(n);
    focusId.current = focus;
    if (window.innerWidth < 901) document.getElementById("book")?.scrollIntoView();
  };

  async function send() {
    setStatus("sending");
    setFailMsg("");
    let res: BookingResponse;
    try {
      const r = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          form,
          kind,
          biz: biz.trim(),
          msg: msg.trim(),
          slot,
          tz: clock?.tz,
          name: name.trim(),
          email: email.trim(),
          website: hp,
          elapsedMs: Date.now() - startedAt.current,
        }),
      });
      res = await r.json().catch(() => ({ ok: false, code: "send_failed", message: "The server sent back an unexpected reply." }) as BookingResponse);
    } catch {
      res = { ok: false, code: "send_failed", message: "Your connection dropped before it reached me." };
    }

    if (res.ok) {
      setStatus("sent");
      focusId.current = "ok";
      return;
    }
    if (res.code === "invalid" && res.field === "slot") {
      refreshClock();
      setSlot("");
      setStatus("idle");
      setErr(res.message);
      goTo(1, "step-title");
      return;
    }
    if (res.code === "invalid" && (res.field === "name" || res.field === "email")) {
      setStatus("idle");
      setErr(res.message);
      focusId.current = `b-${res.field}`;
      return;
    }
    if (res.code === "invalid" && res.field) {
      setStatus("idle");
      setErr(res.message);
      goTo(0, `b-${res.field}`);
      return;
    }
    setStatus("failed");
    setFailMsg(res.message);
    focusId.current = "fail";
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === "sending") return;
    setErr("");
    if (step === 0) {
      const c = clock ?? refreshClock();
      if (!startedAt.current) startedAt.current = Date.now();
      // drop a chosen time that has slipped out of the window
      if (slot && !c.slots.some((s) => s.toISOString() === slot)) setSlot("");
      return goTo(1, "step-title");
    }
    if (step === 1) {
      if (!(day && slot)) {
        setErr("Choose a day and a time to continue.");
        return;
      }
      return goTo(2, "step-title");
    }
    if (!name.trim()) {
      setErr("Add your name so I know who I am calling.");
      focusId.current = "b-name";
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setErr("Check the email address. It should look like name@example.com.");
      focusId.current = "b-email";
      return;
    }
    void send();
  }

  function again() {
    setStep(0);
    setDay("");
    setSlot("");
    setMsg("");
    setErr("");
    setStatus("idle");
    startedAt.current = 0;
    focusId.current = "step-title";
  }

  const summary = `Project: ${FORMS[form].n}\nBusiness: ${biz.trim() || "Not given"}\nDay: ${dayLabel}\nTime: ${timeLabel} (${tzLabel})\nName: ${name.trim()}\nEmail: ${email.trim()}\n\n${msg.trim()}`;
  const mailHref = `mailto:${site.email}?subject=${encodeURIComponent("Call request")}&body=${encodeURIComponent(summary)}`;

  const errBox = err ? (
    <p className="err" role="alert">
      {err}
    </p>
  ) : null;

  const nav = (back: boolean, label: string) => (
    <div className="nav">
      {back ? (
        <button
          type="button"
          className="btn plain"
          onClick={() => {
            setErr("");
            setStatus((s) => (s === "failed" ? "idle" : s));
            goTo(step - 1, "next");
          }}
        >
          Back
        </button>
      ) : null}
      <button type="submit" className="btn next" id="next" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : label}
      </button>
    </div>
  );

  let content: React.ReactNode;
  if (status === "sent") {
    content = (
      <>
        <h3 id="ok" tabIndex={-1} style={{ fontSize: 36 }}>
          Request sent
        </h3>
        <p>
          Thanks, {name.trim()}. You asked for a call on {dayLabel} at {timeLabel} ({tzLabel}).
        </p>
        <p>
          This is a request, not a booking yet. I will confirm the time by email at {email.trim()}, and I&apos;ll look at
          what you wrote before we speak.
        </p>
        <div className="nav">
          <button type="button" className="btn next" onClick={again}>
            Send another request
          </button>
        </div>
      </>
    );
  } else {
    content = (
      <>
        <div className="prog">
          {STEPS.map((t, i) => (
            <span key={t} className={i <= step ? "on" : ""} aria-current={i === step ? "step" : undefined}>
              {t}
            </span>
          ))}
        </div>

        {step === 0 ? (
          <>
            <h3 id="step-title" tabIndex={-1}>
              What are we building?
            </h3>
            <div role="group" aria-labelledby="bf-leg">
              <span className="leg" id="bf-leg">
                Type of project
              </span>
              <div className="chips">
                {(Object.keys(FORMS) as FormId[]).map((id) => (
                  <button
                    key={id}
                    type="button"
                    className="chip"
                    aria-pressed={form === id}
                    onClick={() => set({ form: id, view: "home" })}
                  >
                    {FORMS[id].n}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label htmlFor="b-biz">Business name</label>
              <input
                className="field"
                id="b-biz"
                maxLength={28}
                value={biz}
                placeholder={k.d}
                autoComplete="organization"
                onChange={(e) => set({ biz: e.target.value })}
              />
            </div>
            <div>
              <label htmlFor="b-msg">What should it do for you? (optional)</label>
              <textarea
                className="field"
                id="b-msg"
                rows={4}
                maxLength={600}
                placeholder="People should be able to see prices and book online"
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
              />
            </div>
            {errBox}
            {nav(false, "Choose a time")}
          </>
        ) : null}

        {step === 1 && clock ? <When clock={clock} mo={mo} setMo={setMo} day={day} slot={slot} onDay={(d) => { setDay(d); setSlot(""); setErr(""); }} onSlot={(s) => { setSlot(s); setErr(""); }} tzLabel={tzLabel} err={errBox} nav={nav(true, "Add your details")} /> : null}

        {step === 2 ? (
          <>
            <h3 id="step-title" tabIndex={-1}>
              Where do I reach you?
            </h3>
            <div className="two">
              <div>
                <label htmlFor="b-name">Your name</label>
                <input
                  className="field"
                  id="b-name"
                  maxLength={60}
                  autoComplete="name"
                  value={name}
                  aria-invalid={err.startsWith("Add your name") || undefined}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="b-email">Email</label>
                <input
                  className="field"
                  id="b-email"
                  type="email"
                  maxLength={120}
                  autoComplete="email"
                  value={email}
                  aria-invalid={err.startsWith("Check the email") || undefined}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            {/* Hidden from people; bots that fill every field give themselves away. */}
            <div className="hp" aria-hidden="true">
              <label htmlFor="b-website">Leave this empty</label>
              <input id="b-website" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} />
            </div>
            <p style={{ color: "var(--soft)" }}>
              I&apos;ll use your email only to confirm this call and send the link to join it.
            </p>
            {errBox}
            {status === "failed" ? (
              <div className="fail" id="fail" role="alert" tabIndex={-1}>
                <p>
                  <b>Your request did not send.</b> {failMsg} Everything you typed is still here, so you can try again, or
                  reach me directly:
                </p>
                <div className="row">
                  {phoneDigits ? (
                    <a className="btn" href={`sms:${phoneDigits}`}>
                      Text me
                    </a>
                  ) : null}
                  <a className="btn" href={mailHref}>
                    Email me
                  </a>
                </div>
              </div>
            ) : null}
            {nav(true, status === "failed" ? "Try again" : "Send request")}
          </>
        ) : null}
      </>
    );
  }

  return (
    <div className="bk">
      <form className="form" noValidate onSubmit={onSubmit} aria-label="Book your free call">
        {content}
      </form>
      <aside className="tick">
        <h3>Your request</h3>
        <dl aria-live="polite">
          {(
            [
              ["Project", FORMS[form].n],
              ["For", biz.trim() || `${k.d} (sample name)`],
              ["Day", dayLabel || "Not chosen yet"],
              ["Time", timeLabel || "Not chosen yet"],
              ["Length", callLength],
            ] as const
          ).map(([dt, dd]) => (
            <div key={dt}>
              <dt>{dt}</dt>
              <dd>{dd}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  );
}

function When({
  clock,
  mo,
  setMo,
  day,
  slot,
  onDay,
  onSlot,
  tzLabel,
  err,
  nav,
}: {
  clock: Clock;
  mo: number;
  setMo: (n: number) => void;
  day: string;
  slot: string;
  onDay: (d: string) => void;
  onSlot: (s: string) => void;
  tzLabel: string;
  err: React.ReactNode;
  nav: React.ReactNode;
}) {
  const byDay = new Map<string, Date[]>();
  for (const s of clock.slots) {
    const key = localKey(s);
    const list = byDay.get(key);
    if (list) list.push(s);
    else byDay.set(key, [s]);
  }
  const today = new Date(clock.now);
  const first = new Date(today.getFullYear(), today.getMonth() + mo, 1);
  const y = first.getFullYear();
  const m = first.getMonth();
  const len = new Date(y, m + 1, 0).getDate();
  const times = day ? (byDay.get(day) ?? []) : [];

  return (
    <>
      <h3 id="step-title" tabIndex={-1}>
        When suits you?
      </h3>
      <div className="when">
        <div>
          <div className="mon">
            <button type="button" aria-label="Previous month" disabled={mo < 1} onClick={() => setMo(mo - 1)}>
              ‹
            </button>
            <b aria-live="polite">{first.toLocaleDateString("en-US", { month: "long", year: "numeric" })}</b>
            <button
              type="button"
              aria-label="Next month"
              disabled={mo >= site.availability.monthsAhead}
              onClick={() => setMo(mo + 1)}
            >
              ›
            </button>
          </div>
          <div className="cal">
            {WEEK.map((d) => (
              <span key={d} aria-hidden="true">
                {d}
              </span>
            ))}
            {Array.from({ length: first.getDay() }, (_, i) => (
              <i key={`pad${i}`} />
            ))}
            {Array.from({ length: len }, (_, i) => {
              const date = new Date(y, m, i + 1);
              const key = localKey(date);
              const open = byDay.has(key);
              return (
                <button
                  key={key}
                  type="button"
                  disabled={!open}
                  aria-label={longDate(date) + (open ? "" : ", no times")}
                  aria-pressed={day === key}
                  onClick={() => onDay(key)}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <p style={{ margin: "10px 0 14px", fontWeight: 700 }}>{day ? longDate(fromKey(day)) : "Pick a day first"}</p>
          {day ? (
            <div className="times" role="group" aria-label="Times">
              {times.map((s) => {
                const iso = s.toISOString();
                return (
                  <button key={iso} type="button" className="chip" aria-pressed={slot === iso} onClick={() => onSlot(iso)}>
                    {clockTime(s)}
                  </button>
                );
              })}
            </div>
          ) : null}
          <p className="note" style={{ marginTop: 14 }}>
            {site.offer.callMinutes} minutes, in your time zone ({tzLabel}).
            {site.samples.availability ? " Sample availability." : ""}
          </p>
        </div>
      </div>
      {err}
      {nav}
    </>
  );
}
