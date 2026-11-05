# Market-pricing review and planned update

Requested by the owner on 4 November 2026. Research date: 4 November 2026.
Status: research and implementation preparation; new pricing is not live yet.

## What the public rate cards show

These are a small set of published operator offers, not a statistically
representative market average or confirmed quotes for Triveni's dates.
Compare capacity, minimum kilometres, tax and driver charges before using them.
Triveni's own pages are excluded from competitor evidence.

| Vehicle / offer | Observed published evidence | Comparison limit |
|---|---|---|
| Sedan / Ertiga / Crysta | Journey Partner lists outstation ₹14 / ₹17 / ₹20 per km | The local-package and extra-km columns are separate |
| Sedan / Ertiga / Crysta | Singh PK lists ₹11 / ₹14 / ₹18 per km | 250 km/day minimum; driver allowance and actual road charges separate |
| 12-seat Tempo | Singh PK lists ₹24/km; Delhi Tempo Travels advertises from ₹23/km | Confirm actual configuration and inclusions |
| Force Urbania | Singh PK lists ₹34/km for 13–17 seats; Urbania Hire home lists ₹33/km for 12 seats and ₹38/km for 17 seats | Different minimum billing and extra-charge arrangements |
| Maharaja Traveller | Urbania Hire lists 9/12-seat semi-sleeper at ₹35/km | Do not equate this with every standard 17-seat or sleeper specification |
| Fortuner | Unity Tram lists a ₹35/km starting rate | Model/configuration and dates still need a written quote |
| Local car hire | Savaari publishes separate 4h/40km and 8h/80km packages | Do not compare an 8-hour quote with Triveni's 4-hour package |

Sources:
[Journey Partner rate card](https://journeypartners.in/RATE.HTML),
[Singh PK operator tariff](https://www.singhpktourtravels.com/delhi-taxi-tempo-traveller-bus-rental.php),
[Delhi Tempo Travels](https://delhitempotravels.com/),
[Urbania Hire vehicle offers](https://www.urbaniahire.com/),
[Urbania Hire detailed rate card](https://www.urbaniahire.com/urbania-rental-rates/),
[Unity Tram vehicle offers](https://www.unitytram.com/car-rental),
[Savaari Delhi rental packages](https://www.savaari.com/delhi/car-rental).

The Urbania Hire rate page and home page are one supplier, not two independent
observations. Some inclusion statements on that site differ, so its rates are
used as broad benchmarks, not copied as identical all-inclusive products.
Older corporate procurement PDFs and outlier day-package multiplications are
not treated as current like-for-like consumer offers.

## Pricing decisions to implement

- Keep the standard outstation card at sedan ₹11/km, Ertiga/SUV ₹15/km,
  Innova/Crysta ₹18/km and standard 12-seat Tempo ₹23/km. These remain within
  the competitive operator listings checked; a market review does not require
  raising every rate.
- Introduce an explicit Fortuner rate of ₹35/km and use it consistently across
  vehicle hire, corridor hire and pilgrimage calculations. The site currently
  conflicts between ₹22/km and ₹25/km for the same model.
- Update Force Urbania to seat-specific rates: 10-seat ₹32/km, 12-seat ₹33/km,
  13-seat ₹34/km, 17-seat ₹38/km. Correct the generic vehicle page to the
  configuration it actually advertises.
- Align Maharaja Traveller published configuration rates: 12-seat ₹30/km,
  17-seat ₹32/km. These are Triveni's revised starting rates informed by the
  observed premium segment, not a claim that every competitor sells the same
  interior at those amounts.
- Keep the established 300 km/day outstation billing rule in calculations and
  labels. Remove contradictory 250 km claims where those pages calculate 300.
- Resolve duplicate half-day package quotes against the existing rental card:
  sedan ₹1,500, SUV ₹2,200, Crysta ₹2,800 for 4h/40km. Preserve the distinction
  between an included package allowance and the actual journey distance.

## Consistency checks required before release

The same rate must reach the visible table, calculator, FAQ, metadata,
structured-data offer and assistant directory. Recalculate affected derived
route fares; do not merely replace the advertised per-kilometre number.
Fixed tours, wedding-day offers, monthly contracts and activity prices are
different products and must not be multiplied by a global rate-change factor.

Monthly, wedding and adventure package totals remain evidence-dependent where
the available competitor offer has different inclusions or no comparable model.
No external tariff is presented as an official regulated rate. Booking remains
subject to the actual itinerary and confirmation of the vehicle and extras.
