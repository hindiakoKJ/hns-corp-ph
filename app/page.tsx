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

      {/* hero — the moving sky (Studio art: public/art/sky-hero.mp4, poster sky-hero.jpg) */}
      <section className="hs-ohero">
        <div className="hs-ohero-art" aria-hidden="true">
          <video autoPlay muted loop playsInline preload="metadata" poster="/art/sky-hero.jpg">
            <source src="/art/sky-hero.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="hs-ohero-scrim" aria-hidden="true" />
        <div className="hs-ohero-in">
          <div className="hs-ohero-copy">
            <div className="hs-badge"><span className="d" /> SEC · BIR · Naga City LGU · PhilGEPS Red Member</div>
            <h1 className="hs-h1">Clear skies for your back office.</h1>
            <p className="hs-sub">
              HNS PH Solutions builds AIBA, an AI back office, and the apps Filipino businesses run on. The AI drafts the
              work, plain code checks every number, and you give the green light.
            </p>
            <div className="hs-acts">
              <a href="#aiba" className="hs-btn hs-btn-indigo">Meet AIBA</a>
              <a href="#directory" className="hs-btn hs-btn-ghost">Browse the apps</a>
            </div>
            <div className="hs-stats">
              <div className="hs-stat"><b>12</b><span>Shipped</span></div>
              <div className="hs-stat"><b>100%</b><span>PH-hosted</span></div>
              <div className="hs-stat"><b>6</b><span>Backers</span></div>
            </div>
          </div>
        </div>
        <aside className="hs-glance" aria-label="Example of an AIBA morning list">
          <div className="t">This morning in AIBA</div>
          <ul>
            <li><i className="g" />Payroll, Dec 16 to 31<span>Checked</span></li>
            <li><i className="g" />Stock count<span>Checked</span></li>
            <li><i className="a" />Supplier bills<span>Needs you</span></li>
          </ul>
          <div className="f">Example only. Nothing is paid or sent until you approve.</div>
        </aside>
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

        <div className="hs-wrap">
          <div className="hs-aiba-top">
            <div>
              <div className="hs-eyebrow">Flagship · Artificial intelligence</div>
              <p className="hs-sec-h" style={{ fontFamily: "'Josefin Sans', Georgia, serif", color: 'var(--head)' }}>
                <span className="mk">AIBA</span>A whole back office, staffed by AI.
              </p>
              <p className="hs-sec-p">
                {AIBA_FLOORS.length} floors and {AIBA_WINGS} wings, each wing running one part of the business: payroll,
                stock, bills, posts, customer replies, process guides. You walk in each morning to one short list of what
                needs you.
              </p>
            </div>
            <figure className="hs-aiba-plate">
              <video autoPlay muted loop playsInline preload="metadata" poster="/art/aiba-diorama.jpg"
                aria-label="A miniature AIBA office building cut open: small AI staff at their desks with payroll sheets, receipts and stock boxes, a garden on the roof">
                <source src="/art/aiba-diorama.mp4" type="video/mp4" />
              </video>
            </figure>
          </div>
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
            <Link href="/contact?topic=aiba" className="hs-btn hs-btn-ghost">Talk to us about AIBA</Link>
            <span className="hs-aiba-note">Early access, by invitation</span>
          </div>
        </div>
      </section>

      {/* Lobstorm — spotlight with both ways to play */}
      <section className="hs-sec hs-lob" id="lobstorm" aria-labelledby="lob-h">
        <div className="hs-wrap hs-lob-in">
          <a href="https://lobstorm.com" className="hs-lob-art">
            <img src="/art/lobstorm-share.jpg" width={1200} height={630} loading="lazy" decoding="async"
              alt="Lobstorm, a turn-based multiplayer artillery game for Android" />
          </a>
          <div className="hs-lob-copy">
            <div className="hs-lob-brand">
              <img src="/logos/lobstorm-icon.png" width={56} height={56} alt="" />
              <div className="hs-eyebrow">On Google Play · Free to play</div>
            </div>
            <h2 className="hs-sec-h" id="lob-h">Lobstorm</h2>
            <p className="hs-sec-p">
              A free turn-based multiplayer artillery game for Android. Pick a ride, read the wind, set your angle and
              power, and blast the ground out from under your rivals.
            </p>
            <div className="hs-lob-acts">
              <a href="https://play.google.com/store/apps/details?id=com.lobstorm" className="hs-btn hs-btn-indigo">Get it on Google Play ↗</a>
              <a href="https://lobstorm.com" className="hs-btn hs-btn-ghost">Play in your browser ↗</a>
            </div>
            <p className="hs-lob-note">Free to play, with optional in-app purchases. The browser version at lobstorm.com is for fun matches.</p>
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

          {/* PicklePop — the proof, with two real screens from the app (courtside public/guide) */}
          <div className="hs-proof hs-pp">
            <a href="https://picklepop.cc" target="_blank" rel="noopener noreferrer" className="hs-pp-shots" aria-label="PicklePop on picklepop.cc">
              <img src="/art/picklepop-booking.jpg" width={520} height={1125} loading="lazy" decoding="async"
                alt="PicklePop's booking screen: three courts by the hour, open slots at ₱250 an hour" />
              <img src="/art/picklepop-openplay.jpg" width={520} height={1125} loading="lazy" decoding="async"
                alt="PicklePop's Open Play screen: join a club-run session by the seat, by skill level and date" />
            </a>
            <div className="hs-pp-copy">
              <div className="hs-eyebrow">One we shipped</div>
              <h3>PicklePop</h3>
              <p>
                A court-booking app we built for a Philippine pickleball club, live and taking reservations today at{' '}
                <a href="https://picklepop.cc" target="_blank" rel="noopener noreferrer">picklepop.cc</a>. Players book courts by the
                hour, join Open Play by the seat, and pay by QR.
              </p>
              <div className="acts">
                <Link href="/contact?topic=custom" className="hs-btn hs-btn-indigo">Start a build</Link>
                <a href="https://picklepop.cc" target="_blank" rel="noopener noreferrer" className="hs-btn hs-btn-ghost">See PicklePop ↗</a>
              </div>
            </div>
          </div>

          {/* YMS — Yard Control, the second proof (manual screenshots from yms-platform, demo data) */}
          <div className="hs-proof hs-pp hs-yms">
            <div className="hs-yms-shots">
              <img className="desk" src="/art/yms-board.jpg" width={800} height={531} loading="lazy" decoding="async"
                alt="Yard Control's Yard Board: boxes in the yard, room left for 40ft and 20ft boxes, today's gate moves and collections" />
              <img className="phone" src="/art/yms-spotter.jpg" width={390} height={640} loading="lazy" decoding="async"
                alt="Yard Control's Spotter screen on a phone: the next box to move and where it stands" />
            </div>
            <div className="hs-pp-copy">
              <div className="hs-eyebrow">Built for a container yard</div>
              <h3>Yard Control <span className="tag">YMS</span></h3>
              <p>
                A yard management system we built for Glorick Container Yard in Valenzuela City. It shows how many boxes still
                fit, finds any container by its spot, prices lift-off, storage and lift-on automatically at a cashier counter
                with printed slips, and tells the crane crew which boxes to move on their phones.
              </p>
              <div className="acts">
                <Link href="/contact?topic=custom" className="hs-btn hs-btn-indigo">Start a build</Link>
              </div>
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
