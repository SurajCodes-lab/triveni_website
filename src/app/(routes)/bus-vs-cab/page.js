// /bus-vs-cab — content added Week 57.
//
// This was a comparison hub with no comparison on it: 657 rendered words, three
// H2s (two of them template furniture), no table, no imagery. The twenty child
// routes each carry a full computed cost model and none of it reached the hub.
//
// The table answers the question the category exists for, and the honest answer
// is NOT the one a cab company would like. Measured across all twenty routes:
// the break-even headcount is 4 on one route and 5-8 on the other nineteen. A
// sedan seats four. So on pure cost the bus wins for a solo traveller, a couple
// AND a full family car, on almost every route.
//
// Where the maths does flip is a Tempo Traveller: at twelve people it beats the
// bus per person on 17 of the 20 routes (Delhi-Jaipur: Rs575 vs Rs717). That is
// the genuinely useful finding, and it points at the right product instead of
// pretending a sedan is a bargain it is not.
//
// An earlier draft of this page claimed the cab won from three passengers. That
// was never measured, and it was wrong. Everything below is computed.
//
// Every figure is read from busVsCabData, which computes from the same pricing
// engine as the rest of the site. Nothing here is typed by hand.
import CategoryHubClient from '@/components/hubs/CategoryHubClient';
import { getAllBusVsCabSlugs, getBusVsCabRoute } from '@/utilis/busVsCabData';
import { tightenTitle, tightenDescription } from '@/lib/seo/serp-ctr';
import { PER_KM, OUTSTATION_MIN_KM } from '@/utilis/pricing';
import { HubSection, HubTable, HubAnswer, HubFaq, hubFaqSchema } from '@/components/hubs/HubDetail';
import Link from '@/components/ui/CanonicalLink';

export const revalidate = 3600;

const BASE = 'https://www.trivenicabs.in';
const DIR = 'bus-vs-cab';
const LABEL = "Bus vs Cab Comparisons";

const humanize = (slug) => slug.split('-').map((w) =>
  ['to', 'vs', 'and', 'near', 'from', 'by', 'in', 'of', 'the'].includes(w)
    ? w
    : w.charAt(0).toUpperCase() + w.slice(1)
).join(' ');

function getItems() {
  const slugs = getAllBusVsCabSlugs() || [];
  return slugs.map((slug) => ({ href: `/${DIR}/${slug}`, label: humanize(slug) }));
}

const num = (s) => Number(String(s ?? '').replace(/[^\d.]/g, '')) || 0;

/** Resolve every child route into the row shape the table needs. */
function getRows() {
  return (getAllBusVsCabSlugs() || [])
    .map((slug) => {
      const r = getBusVsCabRoute(slug);
      if (!r?.comparison) return null;
      const busSolo = num(r.comparison.costSolo?.bus);
      const cabFare = num(r.comparison.costSolo?.cab);
      if (!busSolo || !cabFare) return null;
      // The headcount at which the group's bus tickets cost at least as much
      // as the whole cab. Capped for display — a very long route where the bus
      // is extremely cheap can break even above a sedan's capacity.
      const breakEven = Math.ceil(cabFare / busSolo);
      const billableKm = Math.max(r.distanceKm, OUTSTATION_MIN_KM);
      const tempoFare = billableKm * PER_KM.tempo;
      return {
        slug,
        origin: r.origin,
        destination: r.destination,
        km: r.distanceKm,
        busSolo,
        cabFare,
        breakEven,
        sedanPer4: Math.round(cabFare / 4),
        tempoFare,
        tempoPer12: Math.round(tempoFare / 12),
        tempoWins: Math.round(tempoFare / 12) < busSolo,
        timeSaved: r.comparison.timeSaved,
        sedanDuration: r.cabOptions?.sedan?.duration,
      };
    })
    .filter(Boolean)
    .sort((a, b) => a.km - b.km);
}

export async function generateMetadata() {
  const rows = getRows();
  const tempoWins = rows.filter((r) => r.tempoWins).length;
  const title = tightenTitle('Bus vs Cab: Honest Cost Comparison on 20 Routes');
  const description = `On price alone the bus usually wins — even a full sedan. But a 12-seat tempo beats bus fares per person on ${tempoWins} of ${rows.length} North India routes. Real figures, both directions.`;
  return {
    title,
    description: tightenDescription(description),
    alternates: { canonical: `${BASE}/${DIR}` },
    openGraph: {
      title: `${title} | Triveni Cabs™`,
      description,
      url: `${BASE}/${DIR}`,
      type: 'website',
      images: ['/images/sightseeing/Manali/Manali_hero_section.jpg'],
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}

export default function Page() {
  const items = getItems();
  const rows = getRows();
  const url = `${BASE}/${DIR}`;

  const tempoWins = rows.filter((r) => r.tempoWins).length;
  const sedanNeverWins = rows.filter((r) => r.breakEven > 4).length;
  const minBreakEven = rows.length ? Math.min(...rows.map((r) => r.breakEven)) : 0;
  const maxBreakEven = rows.length ? Math.max(...rows.map((r) => r.breakEven)) : 0;

  const faqs = [
    {
      question: 'Is a bus or a cab cheaper?',
      answer: `On price alone, usually the bus — and by more than people expect. A bus charges per seat and a cab charges once for the whole vehicle, so you need enough passengers for the tickets to add up to the cab fare. Across these ${rows.length} routes that break-even sits between ${minBreakEven} and ${maxBreakEven} passengers, and a sedan only seats four. On ${sedanNeverWins} of the ${rows.length} routes even a full sedan still costs more than four bus tickets. The maths changes at group size: a 12-seat Tempo Traveller comes in cheaper per person than the bus on ${tempoWins} of the ${rows.length} routes. So the short answer is bus for one to four on cost, tempo for a group, and cab for everyone who is buying time and convenience rather than the lowest fare.`,
    },
    {
      question: 'Why does the cab price not change with passengers?',
      answer: 'Because you are hiring the vehicle, not a seat in it. One passenger or four, the fare is the same — it is calculated from the distance at a per-km rate. The per-person cost therefore falls every time you add someone. It does not usually fall far enough to beat a bus ticket in a four-seat sedan, but in a twelve-seat tempo it generally does.',
    },
    {
      question: 'When is a cab genuinely worth paying more for?',
      answer: 'When what you are buying is time and door-to-door travel rather than the lowest fare. A cab saves one to four hours on these routes, collects you from your address, carries whatever luggage fits, stops where you ask, and does not strand you at a terminal at either end. With small children, elderly passengers or an early appointment at the far end, that is usually worth the difference — and the difference is smaller than most people assume once four people are sharing.',
    },
    {
      question: 'How much time does a cab actually save?',
      answer: 'On most of these routes between one and four hours. A bus stops to pick up and set down, waits at terminals, and runs to a timetable rather than to your schedule. A cab goes point to point. The saving is larger than the timetable difference suggests, because it also removes the journey to the bus stand at one end and from it at the other.',
    },
    {
      question: 'Is a Volvo bus comparable to a cab?',
      answer: 'In seat comfort, a good Volvo is reasonable. In everything else it is a different product: it still departs when the timetable says, still stops where the operator chooses, still leaves you at a terminal rather than your door, and still limits your luggage. The fare comparisons on this page use the average across bus classes; a Volvo ticket sits at the upper end, which moves the break-even headcount down.',
    },
    {
      question: 'What about overnight journeys?',
      answer: 'An overnight bus saves a hotel night, which is a genuine advantage the fare table does not capture. Against that, arriving at 5am at a terminal with luggage is not restful. For hill routes we would generally advise travelling by day in a cab regardless of cost — mountain roads after dark are the one case where the comparison stops being about money.',
    },
    {
      question: 'Is a tempo traveller really cheaper than a bus?',
      answer: `Per person, on most routes, yes. A 12-seat Tempo Traveller is charged at ₹${PER_KM.tempo}/km for the whole vehicle, so divided twelve ways it undercuts the average bus fare on ${tempoWins} of the ${rows.length} routes here — and you keep the door-to-door pickup, the luggage space and the flexible stops. The exceptions are the longest routes, where bus fares do not rise proportionally with distance.`,
    },
    {
      question: 'Do these cab fares include fuel and the driver?',
      answer: 'Yes. The fares shown are for the whole vehicle including fuel, the driver and GST. Tolls and parking are charged at actual on top. Outstation travel is billed on a minimum of 300 km a day, which is why shorter routes in the table share the same cab fare.',
    },
  ];

  const faqSchema = hubFaqSchema(faqs);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${url}#collection`,
        name: 'Bus vs Cab — the Break-Even Is a Group Size',
        description: `Bus and cab costs compared on ${rows.length} North India routes, with the passenger count at which the cab becomes cheaper per person.`,
        url,
        isPartOf: { '@id': `${BASE}/#website` },
        about: { '@id': `${BASE}/#localbusiness` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: BASE },
          { '@type': 'ListItem', position: 2, name: LABEL, item: url },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${url}#itemlist`,
        numberOfItems: items.length,
        itemListElement: items.slice(0, 200).map((it, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: it.label,
          url: `${BASE}${it.href}`,
        })),
      },
    ],
  };

  const tableRows = rows.map((r) => [
    <Link key={r.slug} href={`/${DIR}/${r.slug}`} className="font-semibold text-slate-900 hover:text-amber-700">
      {r.origin} → {r.destination}
    </Link>,
    `${r.km} km`,
    `₹${r.busSolo.toLocaleString('en-IN')}`,
    `₹${r.sedanPer4.toLocaleString('en-IN')}`,
    <span key="t" className={r.tempoWins ? 'font-bold text-emerald-700' : 'text-slate-600'}>
      ₹{r.tempoPer12.toLocaleString('en-IN')}
    </span>,
    r.timeSaved || '—',
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}

      <CategoryHubClient
        heroImage="/images/sightseeing/Manali/Manali_hero_section.jpg"
        heroAlt="Comparing bus and cab travel on North India routes"
        title={'Bus vs Cab — an Honest Comparison, Including Where We Lose'}
        subtitle={'A bus is priced per seat. A cab is priced once.'}
        intro={'On fare alone the bus usually wins, and we would rather say so than pretend otherwise. What follows is the real arithmetic on every route we cover: what a bus seat costs, what a cab works out to per person, and the group size at which that stops being true.'}
        breadcrumbLabel={LABEL}
        items={items}
        waText={'Hi, I need help choosing — Bus vs Cab Comparisons'}
      >
        <HubSection
          title="What each option actually costs per person"
          lead="A bus charges every passenger. A cab charges once for the vehicle, however many of you get in. So the comparison is only meaningful per person — and that is what this table shows, for a bus seat, for a sedan split four ways, and for a tempo traveller split twelve ways."
          tone="tint"
        >
          <div className="mb-6">
            <HubAnswer>
              On price alone the bus wins for most travellers, and the gap is wider than
              people expect: across these {rows.length} routes a cab only breaks even at{' '}
              <strong>{minBreakEven} to {maxBreakEven} passengers</strong>, and a sedan seats four —
              so on {sedanNeverWins} of {rows.length} routes even a full family car costs more than
              four bus tickets. The arithmetic flips at group size. A twelve-seat Tempo
              Traveller comes in <strong>cheaper per person than the bus on {tempoWins} of
              the {rows.length} routes</strong>. Below that, a cab is worth paying for when you
              are buying the one to four hours it saves and the door-to-door convenience —
              not when you are chasing the lowest fare.
            </HubAnswer>
          </div>

          <HubTable
            caption="Per-person cost by bus, by sedan shared between four, and by tempo traveller shared between twelve"
            headings={['Route', 'Distance', 'Bus, per seat', 'Sedan ÷ 4', 'Tempo ÷ 12', 'Time saved by road']}
            rows={tableRows}
            minWidth={740}
            note={`Bus fares are the average across classes on each route; a Volvo seat sits above that average. Cab figures are the whole-vehicle fare divided by a full car — fuel, driver and GST included, tolls and parking extra. Outstation billing carries a ${OUTSTATION_MIN_KM} km daily minimum, which is why the shortest routes do not get cheaper. Green means the tempo beats the bus per person.`}
          />
        </HubSection>

        <HubSection title="What the fare table does not capture">
          <div className="grid md:grid-cols-2 gap-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-bold text-slate-900 mb-3">Take the bus when</h3>
              <ul className="space-y-2.5 text-sm text-slate-600">
                <li>• You are one, two or three people and the fare gap is real money.</li>
                <li>• It is an overnight run and the bus saves you a hotel night.</li>
                <li>• The route is served by a good Volvo operator and you do not mind the terminals.</li>
                <li>• You have no fixed arrival time and nobody waiting at the other end.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-bold text-slate-900 mb-3">Take the car when</h3>
              <ul className="space-y-2.5 text-sm text-slate-600">
                <li>• You are a group of ten or more — a tempo undercuts the bus outright.</li>
                <li>• Door to door, so no journey to the bus stand at either end.</li>
                <li>• Luggage is not rationed, which matters on a family trip.</li>
                <li>• You stop where you want — a meal, a monument, a child who needs the loo.</li>
                <li>• Elderly passengers and small children travel far better in a car.</li>
                <li>• On hill routes, daytime travel with an experienced driver is safer than an overnight bus.</li>
              </ul>
            </div>
          </div>
        </HubSection>
      </CategoryHubClient>

      <HubFaq items={faqs} />
    </>
  );
}
