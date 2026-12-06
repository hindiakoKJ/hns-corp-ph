import Link from 'next/link';
import './home.css';
import HomeFinder from '@/components/ui/HomeFinder';
import HomeNav from '@/components/ui/HomeNav';
import HomeFooter from '@/components/ui/HomeFooter';
import { FeatureIcon, type FeatureIconName } from '@/components/brand/FeatureIcons';
import { ECO_PRODUCTS } from '@/components/brand/ecosystem.data';

const APP_LOGIN = 'https://clerque.cc/';

// Gallery-catalogue numbering for the directory (I, II, III …).
function toRoman(n: number) {
  const t: [number, string][] = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  let out = '';
  for (const [v, r] of t) while (n >= v) { out += r; n -= v; }
  return out;
}

const PILLARS = [
  { h: 'Sovereign by design', p: 'Records live on Philippine infrastructure, encrypted, yours to export on day one.' },
  { h: 'BIR-compliant', p: 'OR sequencing, immutable Z-read & X-read, quarterly forms — built to CAS spec.' },
  { h: 'Built for government', p: 'A PhilGEPS Red Member. LGUs procure directly via Small Value Procurement.' },
  { h: 'Offline, always', p: 'Writes locally and syncs on reconnect. A brownout never stops the sale.' },
];

// AIBA: the flagship AI product (aiba.pro). One floor per department, as in the app (ba-agent core/team.py FLOORS);
// w = the floor's wings (rooms). Keep AIBA_WINGS in step when a wing opens.
const AIBA_FLOORS = [
  { n: 'I', w: 1, h: 'Business Analysis', p: 'Process guides, maps and SOPs, written from your own discovery calls.' },
  { n: 'II', w: 5, h: 'Finance & Accounting', p: 'Payroll, inventory, bills, collections, and the month’s journals and tax.' },
  { n: 'III', w: 3, h: 'Sales & Customer', p: 'Posts, customer replies and quotes, drafted in your voice.' },
  { n: 'IV', w: 2, h: 'Operations', p: 'The day’s buy list, and prices that follow your costs.' },
  { n: 'V', w: 3, h: 'Development', p: 'A request turned into options, automation specs and app blueprints.' },
  { n: 'VI', w: 2, h: 'Security', p: 'What the business is connected to, and who did what.' },
];
const AIBA_WINGS = AIBA_FLOORS.reduce((t, f) => t + f.w, 0);
const AIBA_STEPS = [
  { h: 'The AI drafts', p: 'Every room brings its work in and drafts it, around the clock.' },
  { h: 'Plain code checks', p: 'A separate checker recomputes every number. It never grades itself.' },
  { h: 'A person approves', p: 'Nothing is paid, posted or sent until you say yes.' },
];

const CREDS = ['SEC-registered', 'BIR-registered', 'Naga City LGU', 'PhilGEPS Red Member', 'Claude for Startups', 'Google for Startups'];

const CUSTOM: { icon: FeatureIconName; title: string; body: string }[] = [
  { icon: 'calendar', title: 'Booking systems', body: 'Courts, rooms, appointments — reservations that hold up on a busy day.' },
  { icon: 'report', title: 'Internal tools', body: 'The dashboard or workflow your team keeps rebuilding in spreadsheets.' },
  { icon: 'mobile', title: 'Client web apps', body: 'Public sites and apps, shipped under your name — not ours.' },
];

export default function HomePage() {
  return (
    <div className="hs-root">
      {/* nav */}
      <HomeNav />

      {/* hero — the harbour painting */}
      <section className="hs-ohero">
        <div className="hs-ohero-art" role="img" aria-label="Oil painting of a Bicol harbour at dusk: a bangka on the water below Mt. Isarog, the sun setting on the horizon" />
        <div className="hs-ohero-scrim" aria-hidden="true" />
        <div className="hs-ohero-in">
          <div className="hs-ohero-copy">
            <div className="hs-badge"><span className="d" /> SEC · BIR · Naga City LGU · PhilGEPS Red Member</div>
            <h1 className="hs-sr">HNS PH Solutions</h1>
            <div className="hs-acts">
              <a href="#directory" className="hs-btn hs-btn-indigo">Browse the apps</a>
            </div>
            <div className="hs-stats">
              <div className="hs-stat"><b>12</b><span>Shipped</span></div>
              <div className="hs-stat"><b>100%</b><span>PH-hosted</span></div>
              <div className="hs-stat"><b>6</b><span>Backers</span></div>
            </div>
          </div>

          {/* AIBA, the flagship: the headline, then the whole building, every floor at once (drawn by ba-agent tools/hns_building.py) */}
          <div className="hs-ohero-aiba">
          <div className="hs-ohero-aiba-head">
            <div className="hs-eyebrow">Flagship · Artificial intelligence</div>
            <p className="hs-ohero-aiba-h">
              <span className="mk">AIBA</span> A whole back office, staffed by AI.
            </p>
            <p className="hs-ohero-aiba-p">
              {AIBA_FLOORS.length} floors and {AIBA_WINGS} wings, each wing running one part of the business: payroll,
              stock, bills, posts, customer replies, process guides. You walk in each morning to one short list of
              what needs you.
            </p>
          </div>
          <figure className="hs-ohero-aiba-fig">
            <a href="https://aiba.pro" className="hs-ohero-aiba-art">
              <img
                src="/art/aiba-building.svg"
                width={1440}
                height={1490}
                fetchPriority="high"
                alt={`The AIBA building cut open: ${AIBA_FLOORS.length} floors of AI teams at their desks, from Business Analysis on Floor 1 to Security on Floor 6, reception and a café on the ground, the owner's office on the roof`}
              />
            </a>
            <figcaption className="hs-ohero-aiba-cap">
              <span className="t"><b>Plate II · AIBA</b>The AI back office</span>
              <span className="c"><b>{AIBA_FLOORS.length}</b> floors <i>·</i> <b>{AIBA_WINGS}</b> wings</span>
              <a href="https://aiba.pro" className="go">aiba.pro ↗</a>
            </figcaption>
          </figure>
          </div>
        </div>
        <div className="hs-plaque" aria-hidden="true"><b>Plate I</b>Harbour at dusk, below Mt. Isarog</div>
      </section>

      {/* the directory — a framed placard hung over the painting's lower edge */}
      <section className="hs-gallery" id="directory">
        <div className="hs-hero-dir">
          <nav className="hs-dir-index" aria-label="All products">
            <div className="hs-dir-head">
              <div className="hs-eyebrow">The collection · Live and coming soon</div>
            </div>
            <ol className="hs-dir-list">
              {ECO_PRODUCTS.map((p, i) => {
                const inner = (
                  <>
                    <span className="n">{toRoman(i + 1)}</span>
                    <span className="mid">
                      <span className="nm">{p.name}</span>
                      <span className="kd">{p.kind}</span>
                    </span>
                    <span className={`st ${p.isNew ? 'new' : p.status}`}>{p.isNew ? 'New' : p.status === 'live' ? 'Live' : 'Soon'}</span>
                  </>
                );
                return (
                  <li key={p.key}>
                    {p.href.startsWith('/')
                      ? <Link href={p.href} className="row">{inner}</Link>
                      : p.href.startsWith('http')
                        ? <a href={p.href} className="row">{inner}</a>
                        : <span className="row row-na">{inner}</span>}
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>
      </section>

      {/* AIBA — the flagship, full width */}
      <section className="hs-aiba" id="aiba" aria-labelledby="aiba-h">
        <h2 className="hs-sr" id="aiba-h">AIBA: the floors and how the work is checked</h2>

        <figure className="hs-aiba-plate">
          <img
            src="/art/aiba-office.jpg"
            width={2452}
            height={1534}
            loading="lazy"
            decoding="async"
            alt="The AIBA office at dusk, drawn from above: rows of desks for GL & Tax, Payroll, Inventory, Accounts Payable and Accounts Receivable, a glass meeting room, a pantry and reception, city lights in the windows"
          />
          <figcaption className="hs-plaque hs-aiba-plaque"><b>Plate III</b>The AIBA office, Floor II: Finance &amp; Accounting</figcaption>
        </figure>

        <div className="hs-wrap">
          <ol className="hs-aiba-floors">
            {AIBA_FLOORS.map((f) => (
              <li key={f.n}><span className="n">Floor {f.n} · {f.w} {f.w === 1 ? 'wing' : 'wings'}</span><h3>{f.h}</h3><p>{f.p}</p></li>
            ))}
          </ol>

          <div className="hs-aiba-steps">
            {AIBA_STEPS.map((x, i) => (
              <div key={x.h}><span className="k">{i + 1}</span><div><h4>{x.h}</h4><p>{x.p}</p></div></div>
            ))}
          </div>

          <div className="hs-aiba-acts">
            <a href="https://aiba.pro" className="hs-btn hs-btn-indigo">Visit aiba.pro ↗</a>
            <Link href="/contact" className="hs-btn hs-btn-ghost">Talk to us about AIBA</Link>
            <span className="hs-aiba-note">Early access, by invitation</span>
          </div>
        </div>
      </section>

      {/* finder + products */}
      <section className="hs-sec" id="find">
        <div className="hs-wrap" id="products">
          <div className="hs-eyebrow" style={{ marginBottom: 14 }}>The ecosystem</div>
          <h2 className="hs-sec-h">What are you here for?</h2>
          <p className="hs-sec-p">Ten products across three worlds. Tell us yours, and we&apos;ll show the ones that fit.</p>
          <HomeFinder />
        </div>
      </section>

      {/* sovereignty + credibility band */}
      <section className="hs-band" id="sovereign">
        <div className="hs-wrap hs-sec">
          <div className="hs-eyebrow">Why sovereign</div>
          <h2 className="hs-sec-h">Foreign software treats sovereignty as an add-on. We built it into the foundation.</h2>
          <p className="hs-sec-p">Every product inherits the same core — so a sari-sari store and a city hall get the same guarantees.</p>
          <div className="hs-pillars">
            {PILLARS.map((c) => (
              <div className="hs-pillar" key={c.h}><h3>{c.h}</h3><p>{c.p}</p></div>
            ))}
          </div>
          <div style={{ marginTop: 64 }}>
            <div className="hs-eyebrow">Registered where it counts</div>
            <div className="hs-creds">{CREDS.map((c) => <span className="hs-cred" key={c}>{c}</span>)}</div>
          </div>
        </div>
      </section>

      {/* commissioned / custom builds */}
      <section className="hs-sec" id="custom">
        <div className="hs-wrap">
          <div className="hs-eyebrow" style={{ marginBottom: 14 }}>Commissioned builds</div>
          <h2 className="hs-sec-h">The same hands build yours.</h2>
          <p className="hs-sec-p">
            Ten products carry our name. Commission a build and it&apos;s the same founder, the same code,
            PH-hosted — no agency layers between your idea and the person who ships it.
          </p>

          <div className="hs-fgrid">
            {CUSTOM.map((c) => (
              <div className="hs-fcard" key={c.title}>
                <div className="ic"><FeatureIcon name={c.icon} size={22} /></div>
                <div><h4>{c.title}</h4><p>{c.body}</p></div>
              </div>
            ))}
          </div>

          <div className="hs-proof">
            <p>
              <strong>PicklePop</strong> (<a href="https://picklepop.cc" target="_blank" rel="noopener noreferrer">picklepop.cc</a>) is one we shipped —
              a court-booking app we built for a Philippine pickleball club, live and taking reservations today.
            </p>
            <div className="acts">
              <Link href="/contact?topic=custom" className="hs-btn hs-btn-indigo">Start a build</Link>
              <a href="https://picklepop.cc" target="_blank" rel="noopener noreferrer" className="hs-btn hs-btn-ghost">See PicklePop ↗</a>
            </div>
          </div>
        </div>
      </section>

      {/* partner offer — Enters affiliate */}
      <section className="hs-sec" id="enters">
        <div className="hs-wrap">
          <div className="hs-eyebrow" style={{ marginBottom: 14 }}>Partner offer</div>
          <h2 className="hs-sec-h">Press your own magnets.</h2>
          <p className="hs-sec-p">
            Enters builds the presses, dies, and blanks behind small-batch magnet- and badge-making — the
            hardware side of what Magnet Moments does for you. We&apos;re now an official Enters affiliate, so
            kitting out your own bench comes with perks.
          </p>

          <div className="hs-enters">
            <div className="hs-enters-shot">
              <img
                src="/enters-kit.jpg"
                width={1000}
                height={1000}
                loading="lazy"
                decoding="async"
                alt="Enters 63.5mm magnetic fridge-magnet making kit — two presses and consumable blanks on a table"
              />
            </div>
            <div className="hs-enters-body">
              <ul className="hs-enters-perks">
                <li>
                  <span className="pk">5% off</span>
                  <span>Five percent off everything at enters.cn — apply code <b>HNS</b> at checkout.</span>
                </li>
                <li>
                  <span className="pk air">Free air freight</span>
                  <span>Philippine orders placed through the HNS code get a free air-freight shipping upgrade from us — for faster delivery.</span>
                </li>
              </ul>
              <div className="hs-enters-foot">
                <div className="hs-enters-code">CODE <b>HNS</b></div>
                <a href="https://www.enters.cn/HNS" target="_blank" rel="noopener noreferrer" className="hs-btn hs-btn-indigo">Shop Enters ↗</a>
                <span className="hs-enters-url">enters.cn/HNS</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* story */}
      <section className="hs-sec">
        <div className="hs-wrap hs-story">
          <div>
            <div className="hs-eyebrow" style={{ marginBottom: 16 }}>The studio</div>
            <div className="big">
              Built by <span className="em">one founder</span>, in Naga City — because the tools Filipino businesses,
              families, and LGUs actually needed were too expensive, dollar-priced, or offline-hostile.
            </div>
          </div>
          <div>
            <p className="hs-sec-p" style={{ maxWidth: 'none', margin: 0 }}>
              HNS PH Solutions started with one accounting tool and grew into a twelve-product ecosystem — from the
              sari-sari counter to the barangay hall. Everything is built, shipped, and hosted in the Philippines.
              Every record stays in-country.
            </p>
            <div style={{ marginTop: 26 }}>
              <Link href="/about" className="hs-btn hs-btn-ghost">The full story</Link>
            </div>
          </div>
        </div>
      </section>

      {/* contact CTA */}
      <section className="hs-sec hs-cta">
        <div className="hs-wrap">
          <h2>Procuring for an LGU? Building a partnership? Press?</h2>
          <p>We work with governments, businesses, and partners across the Philippines. Tell us what you&apos;re building.</p>
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/contact" className="hs-btn hs-btn-indigo">Talk to us</Link>
            <a href="#products" className="hs-btn hs-btn-ghost">Browse products</a>
          </div>
        </div>
      </section>

      <HomeFooter />
    </div>
  );
}
