import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Leaf,
  Heart,
  ShieldCheck,
  Handshake,
  Milk,
  Factory,
  Package,
  Truck,
  Globe,
  BadgeCheck,
} from "lucide-react";

/*********************************
 * Minimal SPA with Hash Routing *
 *********************************/
const useHashRoute = () => {
  const [route, setRoute] = useState(() => (typeof window !== 'undefined' ? window.location.hash.replace('#/', '') || 'home' : 'home'));
  useEffect(() => {
    const onHash = () => setRoute(window.location.hash.replace('#/', '') || 'home');
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  const navigate = (path) => {
    if (typeof window !== 'undefined') window.location.hash = `#/${path}`;
  };
  return { route, navigate };
};

// UI Primitives
const Section = ({ id, className = "", children }) => (
  <section id={id} className={`py-16 md:py-24 ${className}`}>{children}</section>
);

const Container = ({ children, className = "" }) => (
  <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

const Pill = ({ icon: Icon, children }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/50 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-800">
    <Icon className="h-4 w-4" />
    {children}
  </span>
);

const Card = ({ children, className = "" }) => (
  <div className={`rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:shadow-md ${className}`}>{children}</div>
);

const Title = ({ eyebrow, title, kicker, align = "left" }) => (
  <div className={align === "center" ? "text-center" : "text-left"}>
    {eyebrow && (
      <div className="mb-3">
        <Pill icon={Leaf}>{eyebrow}</Pill>
      </div>
    )}
    <h2 className="text-2xl font-bold tracking-tight text-zinc-900 md:text-3xl">
      {title}
    </h2>
    {kicker && (
      <p className="mt-3 text-zinc-600 md:text-lg">{kicker}</p>
    )}
  </div>
);

/**************
 * HOME PAGE  *
 **************/
function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-white text-zinc-900">
      {/* HERO */}
      <Section id="top" className="pt-12">
        <Container>
          <div className="grid items-center gap-10 md:grid-cols-2">
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <Pill icon={BadgeCheck}>Halal‑certified • Humane • Jordan‑made</Pill>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-zinc-900 md:text-5xl">
                Halal & Ethical Italian Cheese — from Jordan to the Muslim world
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-zinc-600">
                We craft fresh mozzarella and ricotta that honour Islamic values: <span className="font-semibold">rahma</span> (compassion), <span className="font-semibold">adl</span> (justice), and <span className="font-semibold">khilafa</span> (stewardship). 20% of our budget supports Muslim village farmers with training, fair contracts, and sustainable practices.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#/contact" className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-emerald-700">Partner with Us</a>
                <a href="#products" className="rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 hover:border-emerald-300 hover:text-emerald-700">Explore Products</a>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-zinc-600">
                <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-600"/> Halal assurance</div>
                <div className="flex items-center gap-2"><Leaf className="h-4 w-4 text-emerald-600"/> Ethical supply chain</div>
                <div className="flex items-center gap-2"><Handshake className="h-4 w-4 text-emerald-600"/> Fair farmer contracts</div>
              </div>
            </motion.div>
            {/* Illustrative hero card */}
            <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.08 }}>
              <div className="relative isolate rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm md:p-8">
                <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-emerald-100 blur-2xl" />
                <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-emerald-50 blur-2xl" />
                <div className="relative">
                  <div className="grid grid-cols-3 gap-3">
                    {["Curd", "Stretch", "Shape", "Brine", "Pack", "Deliver"].map((stage) => (
                      <div key={stage} className="aspect-square rounded-2xl border border-zinc-200 bg-gradient-to-br from-white to-emerald-50/40 p-3">
                        <div className="flex h-full w-full items-center justify-center rounded-xl bg-white/60 text-sm font-semibold text-zinc-700">
                          {stage}
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-3 text-xs text-zinc-600">
                    <div className="flex items-center gap-2"><Milk className="h-4 w-4 text-emerald-700"/>Fresh Jordanian milk</div>
                    <div className="flex items-center gap-2"><Factory className="h-4 w-4 text-emerald-700"/>Artisanal vats</div>
                    <div className="flex items-center gap-2"><Package className="h-4 w-4 text-emerald-700"/>Preservative‑free</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* VALUES */}
      <Section id="values" className="bg-white">
        <Container>
          <Title eyebrow="Our Islamic Ethos" title="Values that shape every batch" kicker="Rahma (compassion), Adl (justice), and Khilafa (stewardship) guide how we source, make, and deliver." align="center" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <Card>
              <div className="flex items-center gap-3"><Heart className="h-6 w-6 text-emerald-700"/><h3 className="text-lg font-semibold">Rahma — Compassion</h3></div>
              <p className="mt-2 text-zinc-600">Humane animal care; banning early calf separation; respectful handling; continuous training for suppliers in welfare‑first practices.</p>
            </Card>
            <Card>
              <div className="flex items-center gap-3"><Handshake className="h-6 w-6 text-emerald-700"/><h3 className="text-lg font-semibold">Adl — Justice</h3></div>
              <p className="mt-2 text-zinc-600">Fair, multi‑year farmer contracts; quality bonuses; 20% budget dedicated to Muslim village farmer support, tooling, and skills.</p>
            </Card>
            <Card>
              <div className="flex items-center gap-3"><Leaf className="h-6 w-6 text-emerald-700"/><h3 className="text-lg font-semibold">Khilafa — Stewardship</h3></div>
              <p className="mt-2 text-zinc-600">Local sourcing reduces import miles; eco‑friendly packaging; cold‑chain efficiency; measuring carbon savings vs imported cheese.</p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* PRODUCTS */}
      <Section id="products" className="bg-emerald-50/40">
        <Container>
          <Title eyebrow="Products" title="Fresh Italian‑style, halal‑assured" kicker="Small batches daily. Preservative‑free. Chef‑approved." align="center" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <Card>
              <div className="flex items-center gap-3"><BadgeCheck className="h-6 w-6 text-emerald-700"/><h3 className="text-lg font-semibold">Mozzarella (Fior di Latte)</h3></div>
              <p className="mt-2 text-zinc-600">125g balls in light brine • Shelf life 10–14 days • Stretchy melt, clean flavour.</p>
            </Card>
            <Card>
              <div className="flex items-center gap-3"><BadgeCheck className="h-6 w-6 text-emerald-700"/><h3 className="text-lg font-semibold">Ricotta (Fresh)</h3></div>
              <p className="mt-2 text-zinc-600">Whole‑milk ricotta • Shelf life 7 days • Silky texture, lightly sweet dairy notes.</p>
            </Card>
            <Card>
              <div className="flex items-center gap-3"><BadgeCheck className="h-6 w-6 text-emerald-700"/><h3 className="text-lg font-semibold">Coming Soon</h3></div>
              <p className="mt-2 text-zinc-600">Burrata • Smoked Provola • Mascarpone • Low‑moisture pizza cheese.</p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* FARMERS PROGRAMME */}
      <Section id="farmers" className="bg-white">
        <Container>
          <Title eyebrow="Farmers Programme" title="Training and fair income for Muslim village suppliers" kicker="We reinvest to uplift: skills, equipment, husbandry, and market access." />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Card>
              <h3 className="text-lg font-semibold">What support looks like</h3>
              <ul className="mt-2 space-y-2 text-zinc-600">
                <li>• On‑farm training in humane, Islamic‑aligned practices</li>
                <li>• Quality‑linked bonuses and guaranteed off‑take</li>
                <li>• Tooling upgrades to improve milk quality and hygiene</li>
                <li>• Pathways to organic conversion; stewardship education</li>
              </ul>
            </Card>
            <Card>
              <h3 className="text-lg font-semibold">How it benefits everyone</h3>
              <ul className="mt-2 space-y-2 text-zinc-600">
                <li>• Better welfare → better milk → better cheese</li>
                <li>• Stable farmer income; stronger rural economies</li>
                <li>• Transparent supply chain that customers can trust</li>
                <li>• A living example of Muslim values in commerce</li>
              </ul>
            </Card>
          </div>
          <p className="mt-6 text-sm text-zinc-500">We reference global best‑practice guidance for livestock welfare and organic conversion; contact us to learn more about our curriculum and audit checklist.</p>
        </Container>
      </Section>

      {/* IMPACT */}
      <Section id="impact" className="bg-emerald-50/60">
        <Container>
          <Title eyebrow="Impact" title="Measuring what matters" kicker="Faith‑aligned KPIs reported quarterly: integrity, welfare, justice, stewardship." align="center" />
          <div className="mt-10 grid gap-6 md:grid-cols-4">
            {[{
              icon: <ShieldCheck className="h-6 w-6 text-emerald-700"/>, label: "Halal assurance", text: "Input vetting, rennet certification, batch traceability, segregated flows."
            }, {
              icon: <Heart className="h-6 w-6 text-emerald-700"/>, label: "Animal welfare", text: "Supplier charter; audits; continuous training and corrective actions."
            }, {
              icon: <Handshake className="h-6 w-6 text-emerald-700"/>, label: "Farmer justice", text: "% budget to training; bonus uptake; average farmer income uplift."
            }, {
              icon: <Globe className="h-6 w-6 text-emerald-700"/>, label: "Stewardship", text: "Emissions avoided vs imports; cold‑chain efficiency; food waste reduced."
            }].map((kpi) => (
              <Card key={kpi.label}>
                <div className="flex items-center gap-3">{kpi.icon}<h3 className="text-base font-semibold">{kpi.label}</h3></div>
                <p className="mt-2 text-sm text-zinc-600">{kpi.text}</p>
              </Card>
            ))}
          </div>
        </Container>
      </Section>

      {/* LOGISTICS */}
      <Section id="logistics" className="bg-white">
        <Container>
          <Title eyebrow="Operations" title="Cold‑chain done right" kicker="From milk intake to last‑mile delivery, quality is protected." />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <Card>
              <div className="flex items-center gap-3"><Factory className="h-6 w-6 text-emerald-700"/><h3 className="text-lg font-semibold">Artisanal plant</h3></div>
              <p className="mt-2 text-zinc-600">Small‑batch vats; precise pH/temperature control; preservative‑free processes.</p>
            </Card>
            <Card>
              <div className="flex items-center gap-3"><Package className="h-6 w-6 text-emerald-700"/><h3 className="text-lg font-semibold">Clean packaging</h3></div>
              <p className="mt-2 text-zinc-600">Clear labelling (ingredients, allergens, dates) with QR batch traceability.</p>
            </Card>
            <Card>
              <div className="flex items-center gap-3"><Truck className="h-6 w-6 text-emerald-700"/><h3 className="text-lg font-semibold">Reliable delivery</h3></div>
              <p className="mt-2 text-zinc-600">Refrigerated vans; chef‑friendly order windows; HoReCa standing orders.</p>
            </Card>
          </div>
        </Container>
      </Section>

      {/* FOOTER */}
      <footer className="border-t border-emerald-100/60 bg-white py-8 text-sm text-zinc-600">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>© {new Date().getFullYear()} Amman Artisanal Cheese Co. — Halal • Ethical • Fresh</div>
            <div className="flex gap-6">
              <a href="#/home" className="hover:text-emerald-700">Home</a>
              <a href="#/contact" className="hover:text-emerald-700">Contact</a>
            </div>
          </div>
        </Container>
      </footer>
    </div>
  );
}
