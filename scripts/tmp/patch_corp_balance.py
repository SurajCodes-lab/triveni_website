import io

P = 'src/utilis/corporateComboFaqs.js'
s = io.open(P, encoding='utf-8').read()

# ---------------------------------------------------------------------------
# The first version of these answers was city-driven: corridors, shift pattern,
# permit note, airport timings and industry mix all read from corporateCityLocal
# with only a thin industry clause. Measured across the 126 combo pages that
# traded one problem for another:
#
#     same industry, different city   96.8% -> 49.5%   (fixed)
#     same city, different industry   46.9% -> 86.3%   (made worse)
#
# Delhi x IT and Delhi x BPO ended up sharing five of nine questions almost
# verbatim, because five answers were pure city facts.
#
# The fix is to make every answer carry BOTH halves, with the industry half
# leading and substantial, so changing either axis changes the text. The city
# facts are not selected per industry — there is no data saying which industry
# sits on which corridor, and picking a subset would imply one.
# ---------------------------------------------------------------------------

edits = [
    # corridors: lead with the industry's own operating problem
    (
        """    () =>
      `${list(corridors.slice(0, 4).map(corridorName))}` +
      `${corridors.length > 4 ? `, and ${corridors.length - 4} more` : ''} — those are the corridors ${cityName} rosters actually run on, ` +
      `rather than a list of postcodes. ` +
      `${clean(corridors[0])}. ` +
      `Send us your addresses and we route against those corridors instead of starting from scratch.`""",
        """    () =>
      `${challenges.length ? `${what} rosters are shaped by ${clean(challenges[0].title).toLowerCase()} — ${clean(challenges[0].description)} ` : ''}` +
      `Against that, the ${cityName} corridors a roster actually runs on are ` +
      `${list(corridors.slice(0, 4).map(corridorName))}` +
      `${corridors.length > 4 ? `, and ${corridors.length - 4} more` : ''}. ` +
      `${clean(corridors[0])}. ` +
      `${challenges.length > 1 ? `Routing has to hold ${clean(challenges[1].title).toLowerCase()} as well, which is what decides the vehicle count rather than the headcount. ` : ''}` +
      `Send us your addresses and we route against those corridors rather than starting from scratch.`""",
    ),
    # permits: the city note, then what it means for this industry's fleet
    (
        """    () =>
      `${note} ` +
      `We raise it before the contract rather than after the first month's invoice, because it changes which vehicles can serve which legs.`""",
        """    () =>
      `${note} ` +
      `${fleet.length ? `For ${what} that lands on the fleet mix — ${list(fleet.slice(0, 3).map((f) => `${clean(f.type)} for ${clean(f.useCase || f.capacity).toLowerCase()}`))} — because the compliance question is per vehicle, not per contract. ` : ''}` +
      `We raise it before the contract rather than after the first month's invoice.`""",
    ),
    # airport: the city's timings, then this industry's actual airport pattern
    (
        """    () =>
      `${clean(air.airport)}. ${clean(air.note)} ` +
      `Executive and visitor transfers are quoted against those timings rather than against a map distance, which is why an airport run costs what it does in office hours.`""",
        """    () =>
      `${clean(air.airport)}. ${clean(air.note)} ` +
      `${mix ? `${firstSentence(mix)} ` : ''}` +
      `How much of a ${what} contract is airport work follows from that — on some the transfers are the contract and on others they are an occasional executive run, and the two are priced differently.`""",
    ),
    # industry mix: lead with this industry's challenges in this city
    (
        """    () =>
      `${mix} ` +
      `That shapes what a ${what} contract here looks like in practice — the mix of employee shuttle, executive travel and visitor transfer is different city to city, and the pricing model that suits follows from it.`""",
        """    () =>
      `${mix} ` +
      `${challenges.length ? `A ${what} contract here therefore has to solve ${list(challenges.slice(0, 3).map((c) => clean(c.title).toLowerCase()))} against that backdrop, ` : `A ${what} contract here has to work against that backdrop, `}` +
      `which is why the shuttle, executive-travel and visitor-transfer split differs city to city even within one industry.`""",
    ),
    # shift: industry challenge first, city pattern second
    (
        """    () =>
      `${shift} ` +
      `For ${what} that matters because ${clean(challenges[0].description || challenges[0].title).toLowerCase()} ` +
      `A roster built on the city's general pattern and one built on round-the-clock cover are different operations, and the vehicle count and the per-trip cost differ with them.`""",
        """    () =>
      `${what} runs into this first: ${clean(challenges[0].description || challenges[0].title)} ` +
      `In ${cityName} specifically — ${shift} ` +
      `${challenges.length > 2 ? `${clean(challenges[2].title)} is the other one that changes the shape of the roster. ` : ''}` +
      `A roster built on a general shift and one built on round-the-clock cover are different operations, and the vehicle count and the per-trip cost differ with them.`""",
    ),
]

applied = 0
for old, new in edits:
    if old in s:
        s = s.replace(old, new, 1)
        applied += 1
    else:
        print('  MISSED:', old.strip().split('\n')[1][:64] if '\n' in old.strip() else old[:64])

io.open(P, 'w', encoding='utf-8', newline='').write(s)
print('applied %d/%d' % (applied, len(edits)))
