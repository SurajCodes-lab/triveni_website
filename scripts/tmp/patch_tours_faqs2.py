import io

P = 'src/utilis/toursWithGuideEnrichment.js'
s = io.open(P, encoding='utf-8').read()

# 1. the double period: the excludes line already ends in "etc."
old = r"""      `No. They are paid at the gate: ${ticketExclusion.replace(/^Monument entry tickets\s*/i, '').replace(/[()]/g, '').trim()}. ` +"""
new = r"""      // The excludes line often already ends in "etc." — appending a stop gave
      // "Agra Fort ₹650 etc.." on every Agra tour.
      `No. They are paid at the gate: ${ticketExclusion.replace(/^Monument entry tickets\s*/i, '').replace(/[()]/g, '').trim().replace(/\.+$/, '')}. ` +"""
assert old in s, 'ticket line not found'
s = s.replace(old, new, 1)

# 2. compress the universal answers. Each keeps its facts and loses the padding.
#    Measured: eight universal answers at ~250 characters each are ~2,000
#    characters of necessarily-identical text per page, against seven
#    tour-specific questions. That ratio is what holds the block at 87.9%.
compress = [
    (
        "\"Yes, an active India Tourism licence from the Ministry of Tourism. We send the guide's photo and licence proof on WhatsApp when the booking is confirmed, so you can check it before the day rather than at the gate.\"",
        "\"Yes, an active Ministry of Tourism licence. The guide's photo and licence proof come on WhatsApp at confirmation.\"",
    ),
    (
        "'Yes, in the designated parking at each stop, and the driver is reachable by phone the moment you come out. There is no hourly waiting charge during the tour - the day is the hire, so the waiting is already paid for.'",
        "'Yes, in the parking at each stop, reachable by phone. No hourly waiting charge: the day is the hire.'",
    ),
    (
        "'Yes. What is on this page is the default rather than a fixed package: add a monument, skip one, move the lunch stop, extend the finish. Tell us at booking so the guide and driver are briefed, rather than renegotiating it on the day.'",
        "'Yes - add a monument, skip one, move the lunch stop, extend the finish. Tell us at booking so the guide and driver are briefed.'",
    ),
    (
        "'The Taj Mahal closes every Friday, and most monuments close on some national holidays. If a closure falls on your date we substitute something of comparable interest at no extra charge, and we tell you before the day rather than on it.'",
        "'The Taj Mahal closes every Friday and most monuments close on some national holidays. A closure on your date gets a comparable substitute at no extra charge, told to you beforehand.'",
    ),
    (
        "'The published one, at /cancellation-and-refund-policy: the advance is refunded in full 7 or more days before, half at 3 to 6 days, and nothing inside 72 hours or on a no-show. Rescheduling to another date is free subject to a guide and vehicle being available, which is usually the better option if plans move.'",
        "'The published one at /cancellation-and-refund-policy: full refund 7+ days before, half at 3 to 6 days, nothing inside 72 hours. Rescheduling is free subject to availability.'",
    ),
    (
        "'Call or WhatsApp +91 7668570551. You get a written quote, a small advance confirms it, and the driver and guide details come through 12 hours before the tour. UPI, card, net banking, transfer or cash, with the balance settled at the end of the day.'",
        "'Call or WhatsApp +91 7668570551. A written quote, a small advance to confirm, driver and guide details 12 hours ahead. UPI, card, transfer or cash.'",
    ),
    (
        "`Yes - hotel, station, airport or home, anywhere in ${record.pickupCity || city}, and the drop at the end. The driver carries a name board.`",
        "`Yes - hotel, station, airport or home anywhere in ${record.pickupCity || city}, and the drop. The driver carries a name board.`",
    ),
    (
        "`Yes. English is the default and the guides we use in ${city} work in it daily. For another language, ask when you book - we have Ministry-licensed guides in several, and the confirmation names the one assigned to you.`",
        "`Yes - English is the default for ${city} guides. For another language ask at booking; the confirmation names your guide.`",
    ),
]

applied = 0
for a, b in compress:
    if a in s:
        s = s.replace(a, b, 1)
        applied += 1
    else:
        print('  MISSED:', a[:60])

io.open(P, 'w', encoding='utf-8', newline='').write(s)
print('applied %d/%d compressions' % (applied, len(compress)))
