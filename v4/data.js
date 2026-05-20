// Atomic Funnels — Ad Creative Data Bank (v4.3)
// Brand-aligned: purple→cyan gradient (#8B5CF6 → #06B6D4) matches atomicfunnels.com.
// Focus: outcomes (qualify leads, automate lead-gen, automate course sales, high-ticket specialists).
// Qualifiers: Top 1%, globally ranked, 320/320 5-star reviews, 2CCX winner.
// Removed: "Upwork" word from all copy. Dennis ($120K) + Wardogs ($100K) case studies.

window.HEADSHOTS = [
  { f: "6a0d5ad64ddccead95abcc62.jpg", vibe: "formal_stage" },
  { f: "6a0d5ad64ddccead95abcc69.jpg", vibe: "outdoor_park" },
  { f: "6a0d5ad64ddccead95abcc75.jpg", vibe: "hotel_hallway" },
  { f: "6a0d5ad64ddccead95abcc8c.jpg", vibe: "modern_apt" },
  { f: "6a0d5ad64ddccead95abcc8e.jpg", vibe: "window_office" },
  { f: "6a0d5ad64ddccead95abcc90.jpg", vibe: "hotel_lifestyle" },
  { f: "6a0d5ad64ddccead95abcc9a.jpg", vibe: "ornate_hall" },
  { f: "6a0d5ad64ddccead95abccaa.jpg", vibe: "minimal_window" },
  { f: "6a0d5ad64ddccead95abccae.jpg", vibe: "window_seated" },
  { f: "6a0d5ad64ddccead95abccb4.jpg", vibe: "studio_suit" },
  { f: "6a0d5ad64ddccead95abccba.jpg", vibe: "casual_hoodie" },
  { f: "6a0d5ad64ddccead95abccbc.jpg", vibe: "leather_jacket" },
  { f: "6a0d5ad64ddccead95abccc4.jpg", vibe: "scene_13" },
  { f: "6a0d5ad64ddccead95abccc6.jpg", vibe: "scene_14" },
  { f: "6a0d5ad64ddccead95abccda.jpg", vibe: "scene_15" },
  { f: "6a0d5ad64ddccead95abccf6.jpg", vibe: "scene_16" },
  { f: "6a0d5ad64ddccead95abccfc.jpg", vibe: "scene_17" },
  { f: "6a0d6e4a482eb5e0de98e194.jpg", vibe: "scene_18" },
  { f: "6a0d6e4a4ddccead95abeda2.jpg", vibe: "scene_19" },
  { f: "6a0d6e4a4ddccead95abeda6.jpg", vibe: "scene_20" },
  { f: "6a0d6e4a4ddccead95abedbb.jpg", vibe: "scene_21" },
  { f: "6a0d6e4a8c840d3fff2af4d9.jpg", vibe: "scene_22" },
  { f: "6a0d6e4a9c3f5e501351c14f.jpg", vibe: "scene_23" },
  { f: "6a0d6e4a9c3f5e501351c163.jpg", vibe: "studio_suit_2" }
];

// Case studies — outcomes from funnels WE built (no ad-spend management — we don't do that).
window.CASE_STUDIES = [
  {
    client: "Globally ranked",
    niche: "High-ticket funnel specialists",
    big: "#1",
    big_label: "Rated funnel agency",
    detail: "Out of 18,000,000+ accounts worldwide",
    outcome: "The top-ranked funnel build team"
  },
  {
    client: "Service Business Client",
    niche: "Qualify leads automatically",
    big: "82",
    big_label: "qualified calls in 2 hours",
    detail: "Full breakeven in 24h · 17 same-day appointments",
    outcome: "Automated appointment booking"
  },
  {
    client: "DFY Agency Coach",
    niche: "Automate high-ticket sales",
    big: "$55K",
    big_label: "per sale on autopilot",
    detail: "Fully automated checkout · 4 customer-journey funnels",
    outcome: "Automate high-ticket course sales"
  }
];

// Before / After variants — show different funnel-build outcomes, only 1× the Wardogs example
window.BEFORE_AFTER_VARIANTS = [
  // 1. Wardogs documented (only 1×)
  { eyebrow: "4× conversion in 22 days", beforeLbl: "Old funnel", afterLbl: "New build", before: "0.3", after: "1.2", unit: "%", beforeSub: "conversion rate", afterSub: "4× lift", tagline: "Automate qualified lead generation", caseLine: "Wardogs Academy · 22 days · documented case study" },
  // 2. Opt-in rate lift
  { eyebrow: "4× opt-in rate", beforeLbl: "Old funnel", afterLbl: "New build", before: "8", after: "34", unit: "%", beforeSub: "opt-in rate", afterSub: "4.25× lift", tagline: "Convert more cold traffic", caseLine: "Coaching client · 30-day window" },
  // 3. Show-up rate
  { eyebrow: "2.5× show-up rate", beforeLbl: "Old funnel", afterLbl: "New build", before: "28", after: "72", unit: "%", beforeSub: "show-up rate", afterSub: "2.5× lift", tagline: "Qualify higher-intent leads", caseLine: "High-ticket consultant · 60-day window" },
  // 4. VSL completion
  { eyebrow: "2.8× VSL retention", beforeLbl: "Old funnel", afterLbl: "New build", before: "18", after: "51", unit: "%", beforeSub: "VSL completion", afterSub: "2.8× lift", tagline: "Hold attention to the offer", caseLine: "Course creator · 30-day window" },
  // 5. Close rate on calls
  { eyebrow: "2.75× close rate", beforeLbl: "Old funnel", afterLbl: "New build", before: "8", after: "22", unit: "%", beforeSub: "close rate on calls", afterSub: "2.75× lift", tagline: "Pre-sell before the call", caseLine: "Agency client · 90-day window" },
  // 6. Booked calls per week
  { eyebrow: "4.5× booked calls", beforeLbl: "Old funnel", afterLbl: "New build", before: "4", after: "18", unit: "/wk", beforeSub: "calls booked per week", afterSub: "4.5× lift", tagline: "Fill the calendar on autopilot", caseLine: "Coaching client · same ad spend" }
];

// Dynamic font sizing — prevent display-num overflow on long strings ("Top 0.00014%", "320/320")
window.fitNumFont = function(text, baseSize) {
  const len = String(text).length;
  if (len >= 12) return Math.round(baseSize * 0.48);
  if (len >= 10) return Math.round(baseSize * 0.58);
  if (len >= 8)  return Math.round(baseSize * 0.68);
  if (len >= 7)  return Math.round(baseSize * 0.80);
  if (len >= 6)  return Math.round(baseSize * 0.90);
  return baseSize;
};

// Universal proof numbers — "Upwork" word removed. Outcomes + qualifiers.
window.PROOF_NUMBERS = [
  { big: "320/320", big_label: "five-star reviews", caption: "100% client satisfaction" },
  { big: "2CCX", big_label: "Award winner", caption: "$10M through a single funnel" },
  { big: "Top 1%", big_label: "globally ranked", caption: "Of funnel builders worldwide" },
  { big: "Top 0.00014%", big_label: "Expert Vetted globally", caption: "Less than 2,500 of 18M" },
  { big: "100%", big_label: "Job Success Score", caption: "Built by top-rated specialists" },
  { big: "#1", big_label: "Rated funnel development agency", caption: "Out of 18,000,000+ accounts" },
  { big: "3–4 wks", big_label: "to launch", caption: "Done-for-you build" },
  { big: "9-figure", big_label: "playbook", caption: "Used by 9-figure businesses" }
];

// Outcome-focused taglines — what we DO, not who we are
window.TAGLINES = [
  "Automate qualified lead generation",
  "Done-for-you funnels that qualify leads",
  "High-ticket funnel specialists",
  "Automate course sales — no calls needed",
  "Globally ranked funnel specialists",
  "The 9-figure funnel playbook — done for you",
  "We build the funnel. You bring the offer.",
  "Funnel + VSL + offer stack — fully done for you"
];

// Service tags (the small caps label after brand name)
window.SERVICE_TAGS = [
  "DFY Funnels",
  "Automate Lead-Gen",
  "Qualify Leads",
  "High-Ticket Specialists",
  "Course Sales Automation",
  "2CCX Award Agency"
];

// Reputation-defense captions
window.DEFENSE_CAPTIONS = [
  "BUT I'VE TRIED PAID ADS BEFORE AND IT DIDN'T WORK",
  "BUT MY FUNNEL ALREADY WORKS",
  "BUT WHAT IF MY OFFER ISN'T READY YET",
  "BUT I'VE BEEN BURNED BY AGENCIES BEFORE",
  "BUT WHAT IF I DON'T HAVE TESTIMONIALS YET",
  "BUT MY NICHE IS REALLY SPECIFIC"
];

// UGC mid-sentence curiosity-loop captions
window.UGC_CAPTIONS = [
  "BUT WHAT IF YOU COULD AUTOMATE THE WHOLE THING",
  "MOST COACHES DON'T REALIZE THIS",
  "AND THAT'S WHY MOST FUNNELS DON'T CONVERT",
  "BUT IF YOU WANT A POSITIVE ROAS YOU NEED THIS",
  "HERE'S WHAT NOBODY TELLS YOU ABOUT VSLS",
  "THE SPLIT-TEST ARCHITECTURE CHANGES EVERYTHING",
  "AND THIS IS WHERE MOST FUNNELS LEAK",
  "BUT THE BIGGEST MISTAKE THEY MADE WAS",
  "WHICH IS WHY YOU NEED MULTIPLE CUSTOMER JOURNEYS",
  "AND THAT'S HOW YOU FILL YOUR CALENDAR"
];

// Atomic Funnels brand system — matches updated dark mode CSS tokens
window.BRAND = {
  bg:        "#09071A",
  bg2:       "#0F0C28",
  panel:     "#16123A",
  card:      "#141224",
  border:    "#1f1d2e",
  purple:    "#8B5CF6",
  purple2:   "#A78BFA",
  teal:      "#06B6D4",
  teal2:     "#22D3EE",
  white:     "#FFFFFF",
  off:       "#C8D0E8",
  muted:     "#7A7FA8",
  gold:      "#C9A84C",
  gold2:     "#F5C451",
  yellow:    "#FBBF24",
  grad1:     "linear-gradient(135deg, #8B5CF6 0%, #06B6D4 100%)",
  grad2:     "linear-gradient(135deg, #A78BFA 0%, #22D3EE 100%)"
};
