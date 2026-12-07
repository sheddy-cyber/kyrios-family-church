"use client";

import { useState } from "react";
import { ArrowRight, ArrowLeft, Lock } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { pageImages } from "@/lib/pageImages";
import Rubric from "@/components/Rubric";
import Reveal from "@/components/Reveal";
import SitePlan from "@/components/SitePlan";

const presets = [500, 1000, 2500, 5000, 10000, 25000];
const funds = [
  { id: "building", label: "Building Fund", desc: "Our permanent place of worship, on the new land" },
  { id: "tithe", label: "General Giving & Tithe", desc: "The church's weekly operations and ministry" },
  { id: "welfare", label: "Welfare & Benevolence", desc: "Members of our community in financial need" },
  { id: "missions", label: "Missions & Outreach", desc: "Taking the gospel beyond our local community" },
];

const BANK = [
  ["Bank", "Providus Bank"],
  ["Account name", "Kyrios Family Church"],
  ["Account number", "5401849931"],
];

function CopyButton({ value }: { value: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="copy-btn"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setDone(true);
          setTimeout(() => setDone(false), 1600);
        } catch {}
      }}
    >
      {done ? "Copied" : "Copy"}
    </button>
  );
}

export default function GivePageClient() {
  const [amount, setAmount] = useState("");
  const [custom, setCustom] = useState("");
  const [fund, setFund] = useState("building");
  const [freq, setFreq] = useState<"once" | "monthly">("once");
  const [method, setMethod] = useState<"card" | "bank" | "ussd">("card");
  const [step, setStep] = useState(1);
  const value = custom || amount;
  const fundLabel = funds.find((f) => f.id === fund)?.label;
  const naira = (n: string | number) => `₦${Number(n || 0).toLocaleString()}`;

  return (
    <>
      <PageHeader
        image={pageImages.give}
        crumb="Give"
        title={
          <>
            Give, and <span className="it red">build with us.</span>
          </>
        }
        lede={
          <>
            “God loves a cheerful giver.” <span className="muted">2 Corinthians 9:7</span>
          </>
        }
      />

      {/* Priority: the building */}
      <section className="band on-night">
        <div className="wrap offering-grid">
          <Reveal>
            <Rubric name="Priority need" note="building fund" />
            <h2 className="display t-2" style={{ color: "var(--paper)" }}>
              Help us build <span className="it red">our home.</span>
            </h2>
            <div className="body-copy" style={{ marginTop: 24, fontSize: 18 }}>
              <p>
                Kyrios Family Church has acquired land at Golf Estate, Lakowe, Ibeju-Lekki. This is a tremendous
                milestone for our young church. We are now trusting God, and our community, to raise the funds needed to
                begin building our permanent place of worship.
              </p>
              <p>Your gift, whatever the size, is an act of faith and partnership in something that will outlast us all.</p>
            </div>
            <p className="it" style={{ marginTop: 28, fontSize: 20, color: "var(--red-glow)" }}>
              “Unless the Lord builds the house, those who build it labour in vain.”
            </p>
            <p className="meta" style={{ marginTop: 6 }}>
              Psalm 127:1
            </p>
          </Reveal>
          <Reveal delay={150}>
            <SitePlan />
          </Reveal>
        </div>
      </section>

      {/* Form + bank details */}
      <section className="band">
        <div className="wrap give-wrap">
          <aside className="give-aside">
            <Reveal>
              <Rubric name="Give online" />
              <h2 className="display t-2">
                Two steps, <span className="it">no fuss.</span>
              </h2>
              <p className="lede" style={{ marginTop: 20, maxWidth: "34ch" }}>
                Choose where your gift goes and how much, then pay by card, bank transfer, or USSD.
              </p>
            </Reveal>
            <Reveal id="bank" style={{ marginTop: 48, scrollMarginTop: "calc(var(--nav-h) + 24px)" }}>
              <Rubric name="Bank transfer" note="any time" />
              <table className="bank-table">
                <tbody>
                  {BANK.map(([k, v]) => (
                    <tr key={k}>
                      <th scope="row">{k}</th>
                      <td>
                        {v}
                        {k === "Account number" && <CopyButton value={v} />}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="meta" style={{ marginTop: 12 }}>
                Add the fund (e.g. “Building”) to your transfer narration so we can allocate it correctly.
              </p>
            </Reveal>
          </aside>

          <Reveal>
            <div className="giveform">
              <div className="giveform-steps" role="tablist" aria-label="Giving steps">
                {[
                  { n: 1, l: "Your gift" },
                  { n: 2, l: "Payment" },
                ].map((s) => (
                  <button
                    key={s.n}
                    type="button"
                    role="tab"
                    aria-selected={step === s.n}
                    aria-current={step === s.n ? "step" : undefined}
                    disabled={s.n === 2 && !value}
                    onClick={() => setStep(s.n)}
                    className="label"
                  >
                    <span className="red">{s.n}</span> {s.l}
                  </button>
                ))}
              </div>

              {step === 1 && (
                <div className="giveform-body">
                  <fieldset style={{ border: 0 }}>
                    <legend className="label label-sm muted" style={{ marginBottom: 10 }}>
                      Give to
                    </legend>
                    {funds.map((f) => (
                      <label key={f.id} className="fund-opt">
                        <input type="radio" name="fund" checked={fund === f.id} onChange={() => setFund(f.id)} />
                        <span className="fund-opt-name">{f.label}</span>
                        <span className="fund-opt-desc">{f.desc}</span>
                      </label>
                    ))}
                  </fieldset>

                  <div>
                    <p className="label label-sm muted" style={{ marginBottom: 10 }}>
                      How often
                    </p>
                    <div className="chips">
                      {(["once", "monthly"] as const).map((f) => (
                        <button key={f} type="button" className="chip" aria-pressed={freq === f} onClick={() => setFreq(f)}>
                          {f === "once" ? "One time" : "Monthly"}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="label label-sm muted" style={{ marginBottom: 10 }}>
                      Amount
                    </p>
                    <div className="amounts">
                      {presets.map((p) => (
                        <button
                          key={p}
                          type="button"
                          className="chip"
                          aria-pressed={amount === String(p) && !custom}
                          onClick={() => {
                            setAmount(String(p));
                            setCustom("");
                          }}
                        >
                          {naira(p)}
                        </button>
                      ))}
                    </div>
                    <label className="naira">
                      <span aria-hidden>₦</span>
                      <span className="sr-only">Custom amount in naira</span>
                      <input
                        className="input"
                        type="number"
                        inputMode="numeric"
                        min={1}
                        placeholder="Another amount"
                        value={custom}
                        onChange={(e) => {
                          setCustom(e.target.value);
                          setAmount("");
                        }}
                      />
                    </label>
                  </div>

                  <div className="summary">
                    <div>
                      <p className="meta">{value ? `${freq === "monthly" ? "Monthly" : "One-time"} gift to ${fundLabel}` : "Choose an amount"}</p>
                      <p className="summary-amt" style={{ color: value ? "var(--ink)" : "var(--paper-3)" }}>
                        {naira(value)}
                      </p>
                    </div>
                    <button type="button" className="btn btn-red" disabled={!value} onClick={() => setStep(2)} style={{ opacity: value ? 1 : 0.4 }}>
                      Continue <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="giveform-body">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12, flexWrap: "wrap" }}>
                    <p>
                      <span className="t-4">{naira(value)}</span> <span className="meta">· {fundLabel}{freq === "monthly" ? " · monthly" : ""}</span>
                    </p>
                    <button type="button" className="link" style={{ background: "none", border: 0, cursor: "pointer" }} onClick={() => setStep(1)}>
                      <ArrowLeft size={14} /> Change
                    </button>
                  </div>

                  <div>
                    <p className="label label-sm muted" style={{ marginBottom: 10 }}>
                      Pay with
                    </p>
                    <div className="chips">
                      {(["card", "bank", "ussd"] as const).map((m) => (
                        <button key={m} type="button" className="chip" aria-pressed={method === m} onClick={() => setMethod(m)}>
                          {m === "card" ? "Card" : m === "bank" ? "Bank transfer" : "USSD"}
                        </button>
                      ))}
                    </div>
                  </div>

                  {method === "card" && (
                    <form className="stack-sm" onSubmit={(e) => e.preventDefault()}>
                      <input className="input" type="text" placeholder="Full name" autoComplete="name" />
                      <input className="input" type="email" placeholder="Email address" autoComplete="email" />
                      <input className="input" type="text" inputMode="numeric" placeholder="Card number" autoComplete="cc-number" />
                      <div className="form-row" style={{ gridTemplateColumns: "1fr 1fr" }}>
                        <input className="input" type="text" placeholder="MM / YY" autoComplete="cc-exp" />
                        <input className="input" type="text" inputMode="numeric" placeholder="CVV" autoComplete="cc-csc" />
                      </div>
                      <button type="submit" className="btn btn-red btn-block" style={{ marginTop: 18 }}>
                        <Lock size={15} /> Give {naira(value)}
                      </button>
                      <p className="meta" style={{ textAlign: "center" }}>
                        Secured by Paystack
                      </p>
                    </form>
                  )}

                  {method === "bank" && (
                    <div>
                      <table className="bank-table">
                        <tbody>
                          {[...BANK, ["Reference", `KFC-${fund.toUpperCase()}`]].map(([k, v]) => (
                            <tr key={k}>
                              <th scope="row">{k}</th>
                              <td>
                                {v}
                                {(k === "Account number" || k === "Reference") && <CopyButton value={v} />}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <p className="meta" style={{ marginTop: 12 }}>
                        Transfer {naira(value)} and use the reference above as your narration.
                      </p>
                    </div>
                  )}

                  {method === "ussd" && (
                    <div style={{ textAlign: "center", padding: "12px 0" }}>
                      <p className="label label-sm muted">Dial</p>
                      <p className="display" style={{ fontSize: "clamp(28px, 4vw, 42px)", marginTop: 10, fontVariantNumeric: "tabular-nums" }}>
                        *737*1*{Number(value || 0)}*890#
                      </p>
                      <p className="meta" style={{ marginTop: 8 }}>
                        On any Nigerian network.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Other ways */}
      <section className="band on-paper-2">
        <div className="wrap">
          <Reveal>
            <Rubric name="Other ways to give" />
          </Reveal>
          <Reveal className="ways">
            {[
              { title: "In person", desc: "Drop your offering in the designated boxes at any service, or give at the welcome desk." },
              { title: "Cheque", desc: "Payable to ‘Kyrios Family Church’. Delivered to the church office Mon–Fri, 9 AM–5 PM." },
              { title: "Pledge", desc: "Make a pledge toward our building fund. Contact the office to discuss a commitment." },
            ].map((w) => (
              <div key={w.title} className="way">
                <h3 className="t-4">{w.title}</h3>
                <p className="body-copy">{w.desc}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
