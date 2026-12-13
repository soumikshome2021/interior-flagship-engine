// engine.js — Flagship Interior Calculation, Brand Mirror & UPI Dispatch Engine

const ARCHITECT_SIGNATURE = {
  brandName: "SS Systems",   
  quotePrefix: "SS-26"        
};

// Wardrobe area allocation (sq.ft) per property type — tumi nijer market sense onujayi tune korte paro
const WARDROBE_AREA_BY_BHK = {
  "1BHK": 100,
  "2BHK": 165,
  "3BHK": 230,
  "VILLA": 360,
};

// Active Studio Config (5-Second Live Brand Mirror + URL Personalization supported)
const ACTIVE_STUDIO = { ...FLAGSHIP_RULES.studio };

function syncStudioFromURL() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("studio")) ACTIVE_STUDIO.name = params.get("studio").trim();
  if (params.get("city")) ACTIVE_STUDIO.city = params.get("city").trim();
  if (params.get("upi")) ACTIVE_STUDIO.upiId = params.get("upi").trim();
  if (params.get("wa")) ACTIVE_STUDIO.whatsapp = params.get("wa").replace(/\D/g, "");
  if (params.get("fee")) ACTIVE_STUDIO.siteVisitFee = Number(params.get("fee")) || ACTIVE_STUDIO.siteVisitFee;
}

function updateStudioMirror({ name, city, upiId, whatsapp, siteVisitFee }) {
  if (name && name.trim()) ACTIVE_STUDIO.name = name.trim();
  if (city && city.trim()) ACTIVE_STUDIO.city = city.trim();
  if (upiId && upiId.trim()) ACTIVE_STUDIO.upiId = upiId.trim();
  if (whatsapp && whatsapp.trim()) ACTIVE_STUDIO.whatsapp = whatsapp.replace(/\D/g, "");
  if (siteVisitFee && Number(siteVisitFee) > 0) ACTIVE_STUDIO.siteVisitFee = Number(siteVisitFee);
  return { ...ACTIVE_STUDIO };
}

function generateQuoteId() {
  const randomCode = Math.floor(1000 + Math.random() * 9000);
  return `${ARCHITECT_SIGNATURE.quotePrefix}-${randomCode}`;
}

function formatINR(amount) {
  return "₹" + Math.round(amount).toLocaleString("en-IN");
}

function formatLakhs(amount) {
  if (amount >= 100000) {
    return "₹" + (amount / 100000).toFixed(2) + " Lakh";
  }
  return formatINR(amount);
}

// Core Commercial Calculation Engine
function calculateInteriorQuote(input) {
  const prices = FLAGSHIP_RULES.basePrices;
  const prop = FLAGSHIP_RULES.properties[input.propertyType] || FLAGSHIP_RULES.properties["2BHK"];
  const kitchen = FLAGSHIP_RULES.kitchenLayouts[input.kitchenLayout] || FLAGSHIP_RULES.kitchenLayouts.lshape;
  const tier = FLAGSHIP_RULES.finishTiers[input.finishTier] || FLAGSHIP_RULES.finishTiers.premium;
  const sqft = Number(input.sqft) || prop.defaultSqft;
  const multiplier = tier.multiplier;

  // Smart key check for custom Pooja & Bathroom entries
  const poojaBase = prices.poojaUnit || prices.PoojaUnit || 22000;
  const bathroomBase = prices.bathroomVanity || prices.Bathroom || 30000;

  const lineItems = [];

  if (input.scopes.kitchen) {
    const cost = kitchen.runningFt * prices.kitchenPerRunningFt * multiplier;
    lineItems.push({ label: `Modular ${kitchen.label}`, amount: cost });
  }
  if (input.scopes.wardrobe) {
    const wardrobeSqft = WARDROBE_AREA_BY_BHK[input.propertyType] || 145;
    const cost = wardrobeSqft * prices.wardrobePerSqft * multiplier;
    lineItems.push({ label: `Custom Wardrobes (${wardrobeSqft} sq.ft)`, amount: cost });
  }
  if (input.scopes.falseCeiling) {
    const cost = sqft * prices.falseCeilingPerSqft * multiplier;
    lineItems.push({ label: `False Ceiling (${sqft} sq.ft)`, amount: cost });
  }
  if (input.scopes.tvUnit) {
    const cost = prices.tvAndConsoleUnit * multiplier;
    lineItems.push({ label: "TV & Living Console Unit", amount: cost });
  }
  if (input.scopes.paintLighting) {
    const cost = sqft * prices.paintAndLightingPerSqft * multiplier;
    lineItems.push({ label: "Paint & Warm Profile Lighting", amount: cost });
  }
  if (input.scopes.poojaUnit) {
    const cost = poojaBase * multiplier;
    lineItems.push({ label: "Custom Pooja Unit", amount: cost });
  }
  if (input.scopes.bathroom) {
    const cost = bathroomBase * multiplier;
    lineItems.push({ label: "Bathroom Vanity & Storage (02 Units)", amount: cost });
  }

  const baseTotal = lineItems.reduce((sum, item) => sum + item.amount, 0);
  const lowEstimate = Math.round(baseTotal * FLAGSHIP_RULES.estimateBand.low);
  const highEstimate = Math.round(baseTotal * FLAGSHIP_RULES.estimateBand.high);
  const isQualified = lowEstimate >= ACTIVE_STUDIO.minProjectBudget;

  return {
    quoteId: input.quoteId || generateQuoteId(),
    studio: { ...ACTIVE_STUDIO },
    propertyLabel: prop.label,
    sqft,
    finishLabel: tier.label,
    warranty: tier.warranty,
    lineItems,
    baseTotal,
    lowEstimate,
    highEstimate,
    formattedRange: `${formatLakhs(lowEstimate)} – ${formatLakhs(highEstimate)}`,
    isQualified,
    qualificationBadge: isQualified
      ? "Priority Turnkey Project — Eligible for Senior Designer Site Visit"
      : "Compact Modular Scope — Studio Consultation Recommended",
    siteVisitFee: ACTIVE_STUDIO.siteVisitFee
  };
}

// Dynamic UPI Deep-Link for Paid Site-Visit / Concept Fee
function buildUpiPaymentLink(quote) {
  const params = new URLSearchParams({
    pa: quote.studio.upiId,
    pn: quote.studio.name,
    am: String(quote.siteVisitFee),
    cu: "INR",
    tn: `SiteVisit ${quote.quoteId}`
  });
  return `upi://pay?${params.toString()}`;
}

// 1-Tap Structured WhatsApp Booking Slip
function buildWhatsAppSlipLink(quote, clientName = "", clientCity = "") {
  const scopeText = quote.lineItems
    .map((item) => `• ${item.label}: ${formatINR(item.amount)}`)
    .join("\n");

  const message = [
    `*${quote.studio.name.toUpperCase()} — INTERIOR ESTIMATE*`,
    `Quote ID: *${quote.quoteId}*`,
    clientName ? `Homeowner: ${clientName}` : null,
    clientCity ? `Location: ${clientCity}` : `City: ${quote.studio.city}`,
    `Property: ${quote.propertyLabel} (${quote.sqft} sq.ft)`,
    `Specification: ${quote.finishLabel} (${quote.warranty})`,
    ``,
    `*Selected Scope:*`,
    scopeText || "• Custom Consultation",
    ``,
    `*Estimated Budget Range:* ${quote.formattedRange}`,
    `*Paid Site-Visit Fee:* ${formatINR(quote.siteVisitFee)} (Direct UPI)`,
    `Status: ${quote.qualificationBadge}`
  ]
    .filter(Boolean)
    .join("\n");

  return `https://wa.me/${quote.studio.whatsapp}?text=${encodeURIComponent(message)}`;
}

// Personalized 5-Second Founder Preview Share Link Generator
function buildMirrorShareURL() {
  const baseUrl = window.location.origin + window.location.pathname;
  const params = new URLSearchParams({
    studio: ACTIVE_STUDIO.name,
    city: ACTIVE_STUDIO.city,
    upi: ACTIVE_STUDIO.upiId,
    wa: ACTIVE_STUDIO.whatsapp,
    fee: String(ACTIVE_STUDIO.siteVisitFee)
  });
  return `${baseUrl}?${params.toString()}`;
}
