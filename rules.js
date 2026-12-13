// rules.js — Flagship Indian Interior Pricing Architecture
const FLAGSHIP_RULES = {
  studio: {
    name: "Studio Aurelia Interiors",
    city: "Kolkata & Siliguri",
    upiId: "soumik0933@ptyes",
    whatsapp: "918250560933",
    siteVisitFee: 1500,        // Paid Consultation / Site-Visit UPI Fee (INR)
    minProjectBudget: 500000   // Minimum serious homeowner budget gate (₹5 Lakh)
  },

  properties: {
    "1BHK": { label: "1 BHK Residence", defaultSqft: 550 },
    "2BHK": { label: "2 BHK Residence", defaultSqft: 950 },
    "3BHK": { label: "3 BHK Residence", defaultSqft: 1350 },
    "VILLA": { label: "4 BHK / Duplex Villa", defaultSqft: 2000 }
  },

  kitchenLayouts: {
    straight: { label: "Straight Kitchen (10 ft)", runningFt: 10 },
    lshape:   { label: "L-Shape Kitchen (14 ft)",  runningFt: 14 },
    parallel: { label: "Parallel Kitchen (16 ft)", runningFt: 16 },
    ushape:   { label: "U-Shape Kitchen (20 ft)",  runningFt: 20 }
  },

  basePrices: {
    kitchenPerRunningFt: 12500, // Base modular carcass + shutter per running ft
    wardrobePerSqft: 1650,      // Master + bedroom wardrobe area per sq.ft
    falseCeilingPerSqft: 115,   // Gypsum / POP ceiling per sq.ft
    tvAndConsoleUnit: 48000,    // Living room TV + crockery console module
    paintAndLightingPerSqft: 65, // Royal emulsion + warm profile lighting
    PoojaUnit: 10000,  // Custom CNC / Laminate pooja Unit
    BathroomVanity: 20000,  // 02 Units (Vanity+Mirror) 
  },

  finishTiers: {
    essential: {
      label: "Essential (BWP Ply + Matte Laminate)",
      multiplier: 1.0,
      warranty: "5-Year Warranty"
    },
    premium: {
      label: "Premium (HDHMR + Acrylic + Hettich Soft-Close)",
      multiplier: 1.32,
      warranty: "8-Year Warranty"
    },
    luxury: {
      label: "Luxury (Marine Ply + PU / Veneer + Hafele)",
      multiplier: 1.68,
      warranty: "10-Year Warranty"
    }
  },

  estimateBand: { low: 0.93, high: 1.07 } // Realistic +/-7% studio quote band
};
