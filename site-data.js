/* ==========================================================================
   M.A. Construction Services — site content
   --------------------------------------------------------------------------
   This is the only file you need to touch to update the website's content.

   PHOTOS: every image field takes either
     - a placeholder illustration, written as "scene:<room>:<state>:<finish>:<cabinet>"
     - or a real photo path, e.g. "photos/trianon-before.jpg"
   To use a real photo, drop the file in the photos/ folder and replace the
   "scene:..." text with its path. Nothing else changes.
   ========================================================================== */

window.MA = {
  company: {
    name: "M.A. Construction Services",
    phone: "(512) 763-2391",
    email: "m.aconstructionserve1@gmail.com",
    area: "San Marcos to Killeen",
    instagram: "#",                      // placeholder
    facebook: "#",                       // placeholder
    google: "#"                          // placeholder (Google Business page pending)
  },

  /* Hero before/after (top of the page) */
  hero: {
    before: "scene:kitchen:before",
    after: "scene:kitchen:after:black:white",
    caption: "The Trianon Project",
    place: "Kyle, TX"
  },

  /* ---------------- Projects (the gallery) ----------------
     type: flip | rental | makeready | prelisting
     stats: shown on the placard + case study. Leave a value "" to hide it. */
  projects: [
    {
      id: "trianon",
      name: "The Trianon Project",
      city: "Kyle",
      type: "flip",
      days: 26,
      purchase: 218000,
      arv: 349000,
      before: "scene:kitchen:before",
      after: "scene:kitchen:after:black:white",
      progress: ["scene:kitchen:before", "scene:interior:rough", "scene:kitchen:after:black:white"],
      scope: ["Full kitchen", "LVP throughout", "Interior paint", "New roof", "HVAC replacement", "Lighting package", "Landscaping"],
      summary: "A 1990s three-bedroom with original oak cabinets and a failing roof. Purchased with a hard-money loan, rehabbed top to bottom, and listed right after we handed back the keys."
    },
    {
      id: "backyard",
      name: "The Backyard Project",
      city: "San Marcos",
      type: "rental",
      days: 21,
      purchase: 172000,
      arv: 268000,
      before: "scene:exterior:before",
      after: "scene:exterior:after:black:sage",
      progress: ["scene:exterior:before", "scene:exterior:rough", "scene:exterior:after:black:sage"],
      scope: ["Exterior paint", "Windows", "Roof", "Front door", "Gutters", "Sod & irrigation", "Driveway repair"],
      summary: "Bought to refinance with a DSCR loan. We brought the exterior and systems up so it would appraise, then turned it rent-ready for the first tenant."
    },
    {
      id: "cedar-elm",
      name: "The Cedar Elm Project",
      city: "Round Rock",
      type: "flip",
      days: 24,
      purchase: 289000,
      arv: 425000,
      before: "scene:bath:before",
      after: "scene:bath:after:nickel:greige",
      progress: ["scene:bath:before", "scene:interior:rough", "scene:bath:after:nickel:greige"],
      scope: ["Two full baths", "Tile shower", "Double vanity", "Plumbing updates", "Interior paint", "LVP"],
      summary: "Both bathrooms were taken to the studs. The client chose the Brushed Nickel finish set and never needed to visit during the build."
    },
    {
      id: "bluebonnet",
      name: "The Bluebonnet Project",
      city: "Killeen",
      type: "makeready",
      days: 6,
      purchase: "",
      arv: "",
      rentBefore: 1395,
      rentAfter: 1650,
      before: "scene:living:before",
      after: "scene:living:after:black:charcoal",
      progress: ["scene:living:before", "scene:interior:rough", "scene:living:after:black:charcoal"],
      scope: ["Patch & paint", "Carpet to LVP", "Fixture swap", "Deep clean", "Re-key"],
      summary: "A tenant turnover for a property manager. A quick turn from keys to listing photos, and the rent went up at re-lease."
    },
    {
      id: "old-settlers",
      name: "The Old Settlers Project",
      city: "Georgetown",
      type: "prelisting",
      days: 9,
      purchase: "",
      arv: 389000,
      before: "scene:living:before",
      after: "scene:living:after:nickel:sage",
      progress: ["scene:living:before", "scene:interior:rough", "scene:living:after:nickel:sage"],
      scope: ["Interior paint", "Inspection repairs", "Lighting", "Carpet cleaning", "Listing photos"],
      summary: "The owners had already moved out. Their agent brought us in to get the house photo-ready before it hit the market."
    },
    {
      id: "mesquite",
      name: "The Mesquite Project",
      city: "Temple",
      type: "rental",
      days: 27,
      purchase: 151000,
      arv: 246000,
      before: "scene:kitchen:before",
      after: "scene:kitchen:after:copper:navy",
      progress: ["scene:kitchen:before", "scene:interior:rough", "scene:kitchen:after:copper:navy"],
      scope: ["Full kitchen", "Full bath", "Windows", "Electrical panel", "Interior paint", "LVP"],
      summary: "A buy, rehab, rent, refinance deal. The client picked the Brushed Copper set and a navy cabinet from the selections sheet."
    },
    {
      id: "harker",
      name: "The Harker Project",
      city: "Harker Heights",
      type: "flip",
      days: 18,
      purchase: 198000,
      arv: 297000,
      before: "scene:bath:before",
      after: "scene:bath:after:copper:oak",
      progress: ["scene:bath:before", "scene:interior:rough", "scene:bath:after:copper:oak"],
      scope: ["Primary bath", "Guest bath refresh", "Paint", "Fixtures", "Exterior touch-up"],
      summary: "A cosmetic-plus flip. Our walk before purchase caught a rotted subfloor under the toilet, so it was in the bid instead of a change order."
    }
  ],

  /* ---------- Room by Room (single-room / small jobs) ----------
     Shown in the sideways-scrolling row under the main gallery. */
  rooms: [
    { name: "Shower retile", city: "Kyle", days: 4, before: "scene:bath:before", after: "scene:bath:after:nickel:greige", tags: ["Tile", "Glass panel", "Fixtures"] },
    { name: "Backsplash & hardware", city: "Round Rock", days: 2, before: "scene:kitchen:before", after: "scene:kitchen:after:black:white", tags: ["Subway tile", "Pulls", "Faucet"] },
    { name: "Flooring & paint", city: "Killeen", days: 5, before: "scene:living:before", after: "scene:living:after:black:charcoal", tags: ["Carpet to LVP", "Interior paint"] },
    { name: "Primary bath remodel", city: "San Marcos", days: 9, before: "scene:bath:before", after: "scene:bath:after:copper:oak", tags: ["Vanity", "Tile shower", "Lighting"] },
    { name: "Cabinet paint & counters", city: "Temple", days: 4, before: "scene:kitchen:before", after: "scene:kitchen:after:copper:sage", tags: ["Cabinet paint", "Quartz", "Hardware"] },
    { name: "Exterior paint & front door", city: "Pflugerville", days: 4, before: "scene:exterior:before", after: "scene:exterior:after:black:navy", tags: ["Exterior paint", "Front door", "Lighting"] },
    { name: "Living room refresh", city: "Georgetown", days: 3, before: "scene:living:before", after: "scene:living:after:nickel:sage", tags: ["Paint", "Lighting", "Trim"] }
  ],

  /* ---------------- Testimonials ----------------
     PLACEHOLDERS — replace with real client quotes. No names, per client privacy. */
  testimonials: [
    { quote: "Placeholder quote. Replace with what a client says about speed, for example how fast the estimate came back after the walk.", who: "Fix & flip investor", where: "Kyle", sample: true },
    { quote: "Placeholder quote. Replace with a client's words about the daily photo updates and not having to visit the job.", who: "Out-of-town investor", where: "Round Rock", sample: true },
    { quote: "Placeholder quote. Replace with a property manager's words about make-ready turn times.", who: "Property manager", where: "Killeen", sample: true }
  ],
  videos: [
    { title: "Video testimonial", note: "Upload coming soon" },
    { title: "Project walkthrough", note: "Upload coming soon" }
  ]
};
