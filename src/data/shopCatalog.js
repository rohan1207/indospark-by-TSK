/** ICFS product catalog, categories with products inside. Add products one by one. */

const IMG = {
  mortars: "/images/categories/mortars.png",
  guns: "/images/categories/guns.png",
  capsules: "/images/categories/capsules.png",
  studs: "/images/categories/studs.png",
  mechanical: "/images/categories/mechanical.png",
  foam: "/images/categories/foam.png",
  nylon: "/images/categories/nylon.png",
};

const AGNI360_BASE = "/products/chemical-mortars/agni360-cm360p";
const CM350VESF_BASE = "/products/chemical-mortars/cm350vesf";
const CM360SH_BASE = "/products/chemical-mortars/cm360sh-seismic-hybrid";
const CM585PE_BASE = "/products/chemical-mortars/cm585pe-pure-epoxy";
const CAPSULE_SUPERCAP_BASE = "/products/capsules/chemical-capsule-supercap-epoxy-acrylate";
const CAS_STUD_BASE = "/products/studs/chemical-anchor-stud-cas";
const FOAM_750_BASE = "/products/foam/1k-assembly-foam-750ml";
const FOAM_PRO_BASE = "/products/foam/1k-assembly-foam-pro-gun-grade";
const FOAM_B1_BASE = "/products/foam/1k-fire-rated-foam-b1";
const FOAM_B1_PRO_BASE = "/products/foam/1k-fire-rated-foam-b1-gun-grade-pro";
const FOAM_CLEANER_BASE = "/products/foam/gun-and-foam-cleaner";

/** Category definitions (nav, circles, shop filters) */
export const SHOP_CATEGORIES = [
  { id: "all", label: "All products", href: "/shop", image: IMG.mortars },
  {
    id: "mortars",
    label: "Chemical Mortars",
    href: "/shop?category=mortars",
    image: IMG.mortars,
  },
  {
    id: "guns",
    label: "Chemical Guns",
    href: "/shop?category=guns",
    image: IMG.guns,
  },
  {
    id: "capsules",
    label: "Chemical Capsules",
    href: "/shop?category=capsules",
    image: IMG.capsules,
  },
  {
    id: "studs",
    label: "Chemical Anchor Studs",
    href: "/shop?category=studs",
    image: IMG.studs,
  },
  {
    id: "mechanical",
    label: "Mechanical Anchors",
    href: "/shop?category=mechanical",
    image: IMG.mechanical,
  },
  {
    id: "foam",
    label: "PU Foam",
    href: "/shop?category=foam",
    image: IMG.foam,
  },
  {
    id: "nylon",
    label: "Nylon Frame Anchors",
    href: "/shop?category=nylon",
    image: IMG.nylon,
  },
];

export const CATEGORY_SHORTCUTS = SHOP_CATEGORIES.filter((c) => c.id !== "all");

/**
 * Products by category id.
 * Only real products, no dummy SKUs. Add the next product under its category when ready.
 */
const PRODUCTS_BY_CAT = {
  mortars: [
    {
      id: "agni360-cm360p",
      slug: "icfs-agni360-cm360p-polyester-350ml",
      name: "ICFS AGNI360 / CM360P Anchor Bolt Chemical Injection Mortar (Polyester) 350ML",
      shortName: "AGNI360 / CM360P Polyester 350ML",
      sku: "ICFS-AGNI360-CM360P-350",
      tag: "Polyester",
      price: 675,
      compareAtPrice: 1114,
      inStock: true,
      image: `${AGNI360_BASE}/hero.jpg`,
      gallery: [
        `${AGNI360_BASE}/hero.jpg`,
        `${AGNI360_BASE}/product-1.png`,
        `${AGNI360_BASE}/gallery-1.jpg`,
        `${AGNI360_BASE}/gallery-3.jpg`,
        `${AGNI360_BASE}/gallery-5.jpg`,
        `${AGNI360_BASE}/gallery-2.jpg`,
        `${AGNI360_BASE}/gallery-6.jpg`,
        `${AGNI360_BASE}/typical.jpg`,
      ],
      shortDescription:
        "High-performance rapid-curing two-component polyester injection mortar for anchor bolt fixing: 350 ml side-by-side cartridge.",
      description: [
        "The CM360P / AGNI360 is a high performance rapid curing two-component chemical injection anchoring system based on high reactivity unsaturated Polyester resin. The side by side cartridge format comprises of a resin and hardening agent in separated internal compartments that are mixed to the correct ratio when triggered using the required manual dispenser.",
        "The resin is available in grey colour. All features combined make Polyester anchoring resin a versatile and cost effective anchoring system. Polyester CM360P is available in CiC (foil pack), C-CN (co-axial) and S-SN (side-by-side) cartridges.",
      ],
      variant: "350ml side by side cartridge",
      material: "Polyester",
      applications: [
        "Suitable for medium loads in re-baring for non-critical applications",
        "Fast working times for early loading in time-sensitive applications",
        "Use in outdoor environments and anchor bolt fixing",
        "Extremely versatile in masonry, hollow, aerated concrete",
        "Crack and gap-filling repairs in concrete vertical or horizontal",
      ],
      features: [
        "Rapid curing two-component polyester system",
        "Side-by-side cartridge, resin and hardener mixed on dispense",
        "Cost-effective for medium-load anchoring",
        "Grey resin colour for clean site identification",
        "Compatible with ICFS chemical dispenser guns",
      ],
      advantages: [
        "Early loading on time-sensitive jobs",
        "Works in outdoor environments",
        "Versatile across masonry, hollow and aerated concrete",
        "Useful for crack and gap-filling repairs",
      ],
      specs: [
        { label: "Product code", value: "AGNI360 / CM360P" },
        { label: "Material", value: "Polyester" },
        { label: "Variant", value: "350 ml side-by-side cartridge" },
        { label: "System", value: "Two-component chemical injection" },
        { label: "Resin colour", value: "Grey" },
        { label: "Formats", value: "CiC / C-CN / S-SN" },
        { label: "Dispenser", value: "Manual chemical gun (compatible)" },
        { label: "Use", value: "Anchor bolt & rebar fixing" },
      ],
      documents: [
        {
          title: "Product catalogue",
          type: "PDF",
          href: `${AGNI360_BASE}/documents/catalogue.pdf`,
        },
      ],
      loadCharts: [
        { title: "Load chart / technical data", src: `${AGNI360_BASE}/load-chart.jpg` },
        { title: "Technical data (continued)", src: `${AGNI360_BASE}/load-chart-2.jpg` },
      ],
      applicationImage: `${AGNI360_BASE}/applications.jpg`,
      installationImage: `${AGNI360_BASE}/installation.jpg`,
      installationSteps: [
        "Drill the hole to the specified diameter and depth for the stud / rebar.",
        "Clean the hole thoroughly, brush and blow out dust until clear.",
        "Fit the mixing nozzle and dispense a small amount until resin is evenly mixed.",
        "Inject from the bottom of the hole while withdrawing the nozzle.",
        "Insert the stud or rebar with a twisting motion to the required embedment.",
        "Leave undisturbed until the gel / cure time for the site temperature is reached.",
      ],
    },
    {
      id: "cm350vesf",
      slug: "icfs-cm350vesf-vinylester-350ml",
      name: "ICFS CM350VESF Anchor Bolt Chemical Injection Mortar (Vinylester) 350ml",
      shortName: "CM350VESF Vinylester 350ml",
      sku: "ICFS-CM350VESF-350",
      tag: "Vinylester",
      price: 1115,
      compareAtPrice: 1656,
      inStock: true,
      image: `${CM350VESF_BASE}/hero.jpg`,
      gallery: [
        { type: "image", src: `${CM350VESF_BASE}/hero.jpg` },
        { type: "video", src: `${CM350VESF_BASE}/video.mp4`, poster: `${CM350VESF_BASE}/hero.jpg` },
        { type: "image", src: `${CM350VESF_BASE}/gallery-1.jpg` },
        { type: "image", src: `${CM350VESF_BASE}/gallery-2.jpg` },
        { type: "image", src: `${CM350VESF_BASE}/gallery-3.jpg` },
        { type: "image", src: `${CM350VESF_BASE}/gallery-4.jpg` },
        { type: "image", src: `${CM350VESF_BASE}/applications.jpg` },
      ],
      shortDescription:
        "Styrene-free vinylester injection mortar for high-load anchoring in concrete and masonry: 350 ml cartridge with ETA approvals.",
      description: [
        "ICFS CM350VESF is a high-performance styrene-free vinylester chemical injection anchoring system for medium to heavy-duty fixing in concrete and masonry. The dual-component cartridge mixes resin and hardener through the nozzle for consistent bond strength on site.",
        "Engineered for demanding installs, including damp and wet holes, close-to-edge fixing, and outdoor environments: CM350VESF delivers fast working times for early loading when the schedule is tight.",
      ],
      variant: "350ml cartridge",
      material: "Vinylester (styrene free)",
      applications: [
        "Suitable for high load values in concrete and masonry for medium to heavy-duty applications",
        "Fast working times for early loading in time-sensitive applications",
        "Use in outdoor environments and anchor bolt fixing",
        "Suitable for close to edge and reduced anchor center fixing",
        "Usable in damp and wet environment and submerged drill holes",
      ],
      features: [
        "Styrene-free vinylester resin system",
        "ETA bonded injection type anchor approval",
        "ETA approval for rebar connection",
        "Certificate of Constancy of Performance",
        "100-year working life claim (as per product literature)",
        "Compatible with ICFS chemical dispenser guns",
      ],
      advantages: [
        "High load performance in concrete and masonry",
        "Reliable in damp, wet, and submerged holes",
        "Close-to-edge and reduced spacing capability",
        "Fast gel/cure windows for early loading",
        "Outdoor and structural rebar applications",
      ],
      specs: [
        { label: "Product code", value: "CM350VESF" },
        { label: "Material", value: "Vinylester (styrene free)" },
        { label: "Variant", value: "350 ml cartridge" },
        { label: "System", value: "Two-component chemical injection" },
        { label: "Approvals", value: "ETA + Certificate of Constancy" },
        { label: "Use", value: "High-load anchor bolt & rebar fixing" },
        { label: "Environments", value: "Dry / damp / wet / submerged" },
        { label: "Dispenser", value: "Manual chemical gun (compatible)" },
      ],
      documents: [
        {
          title: "Certificate of Constancy of Performance",
          type: "PDF: Approval",
          href: `${CM350VESF_BASE}/documents/certificate-constancy-of-performance.pdf`,
        },
        {
          title: "ETA 14/0170: Bonded injection type anchor",
          type: "PDF: Approval",
          href: `${CM350VESF_BASE}/documents/eta-bonded-injection-anchor.pdf`,
        },
        {
          title: "ETA: Rebar connection",
          type: "PDF: Approval",
          href: `${CM350VESF_BASE}/documents/eta-rebar-connection.pdf`,
        },
        {
          title: "Product catalogue: CM350VESF",
          type: "PDF: Catalogue",
          href: `${CM350VESF_BASE}/documents/product-catalogue.pdf`,
        },
      ],
      loadCharts: [
        { title: "Gel & cure time table", src: `${CM350VESF_BASE}/gel-cure-table.jpg` },
      ],
      technicalDatasheets: [
        {
          title: "Technical datasheet 1",
          type: "PDF",
          href: `${CM350VESF_BASE}/documents/technical-datasheet.pdf`,
        },
        {
          title: "Technical datasheet 2",
          type: "PDF",
          href: `${CM350VESF_BASE}/documents/technical-datasheet-2.pdf`,
        },
      ],
      applicationImage: `${CM350VESF_BASE}/applications.jpg`,
      installationImage: `${CM350VESF_BASE}/installation.jpg`,
      installationSteps: [
        "Drill the hole to the specified diameter and depth for the stud / rebar.",
        "Clean the hole thoroughly, blow and brush until dust-free (follow datasheet cycles).",
        "Fit the mixing nozzle; discard the first mixed resin until colour is uniform.",
        "Inject from the bottom of the hole while withdrawing the nozzle slowly.",
        "Insert the stud or rebar with a twisting motion to full embedment.",
        "Respect gel and cure times for the site temperature before loading.",
      ],
    },
    {
      id: "cm360sh-seismic-hybrid",
      slug: "icfs-cm360sh-seismic-hybrid-360ml",
      name: "ICFS CM360SH Seismic Hybrid Injection Resin 360ML",
      shortName: "CM360SH Seismic Hybrid 360ML",
      sku: "ICFS-CM360SH-360",
      tag: "Seismic Hybrid",
      price: 1385,
      compareAtPrice: 1890,
      inStock: true,
      image: `${CM360SH_BASE}/hero.jpg`,
      gallery: [
        { type: "image", src: `${CM360SH_BASE}/hero.jpg` },
        { type: "video", src: `${CM360SH_BASE}/video.mp4`, poster: `${CM360SH_BASE}/hero.jpg` },
      ],
      shortDescription:
        "High-performance hybrid resin for cracked and uncracked concrete with strong seismic suitability.",
      description: [
        "CM360SH is a new-generation hybrid anchoring resin with very low VOC and very high performance for cracked and uncracked concrete.",
        "It is designed for structural work where seismic behavior, wet/dry/flooded hole reliability, and consistent site performance are required.",
      ],
      variant: "360ml cartridge",
      material: "Hybrid resin",
      applications: [
        "Cracked and uncracked concrete anchoring",
        "Seismic-rated structural fixings",
        "Rebar and threaded stud anchoring",
      ],
      features: [
        "Very low VOC formulation",
        "High performance in seismic conditions",
        "Suitable for wet, dry, and flooded holes",
        "Fire-tested for demanding jobs",
      ],
      advantages: [
        "Reliable for critical structural loads",
        "Strong option where seismic performance is required",
      ],
      specs: [
        { label: "Product code", value: "CM360SH" },
        { label: "Material", value: "Hybrid resin" },
        { label: "Variant", value: "360 ml cartridge" },
        { label: "System", value: "Two-component chemical injection" },
        { label: "Approvals", value: "ETA / seismic references (as provided)" },
      ],
      documents: [
        { title: "Product details", type: "DOCX", href: `${CM360SH_BASE}/details.docx` },
      ],
    },
    {
      id: "cm585pe-pure-epoxy",
      slug: "icfs-cm585pe-pure-epoxy-585ml",
      name: "ICFS CM585PE-PRO Pure Epoxy Chemical Anchoring Resin 585ML",
      shortName: "CM585PE Pure Epoxy 585ML",
      sku: "ICFS-CM585PE-585",
      tag: "Pure Epoxy",
      price: 1890,
      compareAtPrice: 2490,
      inStock: true,
      image: `${CM585PE_BASE}/hero.jpg`,
      gallery: [
        { type: "image", src: `${CM585PE_BASE}/hero.jpg` },
        { type: "video", src: `${CM585PE_BASE}/video.mp4`, poster: `${CM585PE_BASE}/hero.jpg` },
      ],
      shortDescription:
        "High-strength pure epoxy resin for deep embedment, large diameter holes, and heavy-duty structural anchoring.",
      description: [
        "CM585PE is a two-component pure epoxy anchoring system built for large diameter holes and deep embedment.",
        "It is suited to high-load applications, including damp/flooded holes, and demanding environments such as marine or chemically exposed sites.",
      ],
      variant: "585ml cartridge",
      material: "Pure epoxy",
      applications: [
        "Deep embedment and large diameter anchoring",
        "Diamond-drilled hole anchoring",
        "High chemical exposure environments",
      ],
      features: [
        "Very high load capacity",
        "Zero-shrink behavior",
        "Longer working time",
        "Suitable in dry, wet, and flooded holes",
      ],
      advantages: [
        "Preferred for critical heavy-duty installations",
        "Strong resistance in aggressive environments",
      ],
      specs: [
        { label: "Product code", value: "CM585PE-PRO" },
        { label: "Material", value: "Pure epoxy" },
        { label: "Variant", value: "585 ml cartridge" },
        { label: "System", value: "Two-component chemical injection" },
      ],
      documents: [
        { title: "Product details", type: "DOCX", href: `${CM585PE_BASE}/details.docx` },
      ],
    },
  ],
  guns: [],
  capsules: [
    {
      id: "chemical-capsule-supercap",
      slug: "icfs-chemical-capsule-supercap-epoxy-acrylate",
      name: "ICFS Chemical Capsule Supercap (Epoxy Acrylate)",
      shortName: "Supercap Epoxy Acrylate",
      sku: "ICFS-CCS-SUPERCAP",
      tag: "Epoxy Acrylate",
      price: 420,
      compareAtPrice: 560,
      inStock: true,
      image: `${CAPSULE_SUPERCAP_BASE}/hero.jpg`,
      gallery: [
        { type: "image", src: `${CAPSULE_SUPERCAP_BASE}/hero.jpg` },
        { type: "video", src: `${CAPSULE_SUPERCAP_BASE}/video.mp4`, poster: `${CAPSULE_SUPERCAP_BASE}/hero.jpg` },
      ],
      shortDescription:
        "Rapid-cure spin-in capsule system for strong stress-free anchoring in concrete and solid masonry.",
      description: [
        "Supercap is a glass capsule anchoring system with epoxy acrylate resin, activator, and aggregate in measured proportions.",
        "It is designed for fast install anchor fixing in concrete and solid masonry using chisel-ended studs.",
      ],
      variant: "M8 to M30 drill-hole specific capsules",
      material: "Epoxy acrylate capsule",
      applications: ["Heavy-duty anchoring in concrete", "Solid masonry anchoring", "Stud-based spin-in installations"],
      features: ["Rapid cure", "No special tools beyond standard rotary setup", "High-strength stress-free bond"],
      documents: [{ title: "Product details", type: "DOCX", href: `${CAPSULE_SUPERCAP_BASE}/details.docx` }],
    },
  ],
  studs: [
    {
      id: "chemical-anchor-stud-cas",
      slug: "icfs-chemical-anchor-stud-cas",
      name: "ICFS Chemical Anchor Stud CAS (Steel / SS A4-316)",
      shortName: "CAS Chemical Anchor Stud",
      sku: "ICFS-CAS-STUD",
      tag: "Steel / SS A4-316",
      price: 95,
      compareAtPrice: 140,
      inStock: true,
      image: `${CAS_STUD_BASE}/hero.jpg`,
      gallery: [
        { type: "image", src: `${CAS_STUD_BASE}/hero.jpg` },
        { type: "video", src: `${CAS_STUD_BASE}/video.mp4`, poster: `${CAS_STUD_BASE}/hero.jpg` },
      ],
      shortDescription:
        "Chisel-ended stud for use with injection systems and glass capsules in masonry and concrete.",
      description: [
        "CAS studs are chemically bonded anchor studs for concrete and masonry with high loading capability.",
        "The stud can be removed and re-tightened at nut level without disturbing bonded anchorage.",
      ],
      variant: "External hex drive compatible variants",
      material: "Steel zinc plated / stainless steel A4-316",
      applications: ["Concrete fastening", "Machine foundation installations", "General chemical anchor stud applications"],
      features: ["High loading capacity", "Suitable for dry and water-saturated concrete", "Available in long lengths on request"],
      documents: [{ title: "Product details", type: "DOCX", href: `${CAS_STUD_BASE}/details.docx` }],
    },
  ],
  mechanical: [
    {
      id: "mech-wedge-bolt-hzb",
      slug: "icfs-wedge-bolt-hzb",
      name: "ICFS Wedge Bolt HZB (Zinc Plated)",
      shortName: "Wedge Bolt HZB",
      sku: "ICFS-HZB",
      tag: "Through / wedge bolt",
      price: 28,
      compareAtPrice: 42,
      inStock: true,
      image: IMG.mechanical,
      gallery: [{ type: "image", src: IMG.mechanical }],
      shortDescription:
        "Heavy-duty mechanical wedge bolt for concrete fixing. Choose size, length, and pack while ordering.",
      description: [
        "HZB wedge bolts deliver reliable expansion fixing in cracked and non-cracked concrete for medium to heavy loads.",
        "Torque-controlled installation with zinc-plated steel for dry indoor and sheltered outdoor use.",
      ],
      variant: "Configurable size / length / pack",
      material: "Carbon steel, zinc plated",
      applications: [
        "Steel base plates and machinery",
        "Handrails and structural brackets",
        "Facade and MEP supports",
      ],
      features: [
        "High load capacity for the diameter class",
        "Simple drill–clean–torque install",
        "Wide size and length matrix",
      ],
      specs: [
        { label: "Type", value: "Wedge / through bolt" },
        { label: "Finish", value: "Zinc plated" },
      ],
      optionGroups: [
        {
          id: "size",
          label: "Anchor size",
          type: "pills",
          required: true,
          values: [
            { id: "m8", label: "M8" },
            { id: "m10", label: "M10" },
            { id: "m12", label: "M12" },
            { id: "m16", label: "M16" },
            { id: "m20", label: "M20" },
          ],
        },
        {
          id: "length",
          label: "Anchor length",
          type: "pills",
          required: true,
          values: [
            50, 60, 65, 70, 75, 80, 85, 90, 95, 100, 105, 110, 115, 125, 130, 135, 145, 160, 165, 170,
            180, 190, 200, 220, 260,
          ].map((mm) => ({ id: String(mm), label: `${mm} mm` })),
        },
        {
          id: "pack",
          label: "Pack size",
          type: "pills",
          required: true,
          values: [
            { id: "5", label: "5 pc", pieces: 5 },
            { id: "12", label: "12 pc", pieces: 12 },
            { id: "20", label: "20 pc", pieces: 20 },
            { id: "32", label: "32 pc", pieces: 32 },
            { id: "40", label: "40 pc", pieces: 40 },
            { id: "60", label: "60 pc", pieces: 60 },
            { id: "72", label: "72 pc", pieces: 72 },
            { id: "100", label: "100 pc", pieces: 100 },
          ],
        },
        {
          id: "finish",
          label: "Product options",
          type: "select",
          required: false,
          values: [
            { id: "zinc", label: "Zinc plated (standard)" },
            { id: "hdg", label: "Hot-dip galvanized" },
            { id: "ss304", label: "Stainless steel A2-304" },
          ],
        },
      ],
    },
    {
      id: "mech-drop-in-hdi",
      slug: "icfs-drop-in-anchor-hdi",
      name: "ICFS Drop-In Anchor HDI",
      shortName: "Drop-In Anchor HDI",
      sku: "ICFS-HDI",
      tag: "Internally threaded",
      price: 18,
      compareAtPrice: 26,
      inStock: true,
      image: IMG.mechanical,
      gallery: [{ type: "image", src: IMG.mechanical }],
      shortDescription:
        "Internally threaded drop-in anchor for flush fixing. Size and length selectable on order.",
      description: [
        "HDI drop-in anchors suit suspended services and removable fixtures with a machine bolt.",
        "Set with a setting tool for a flush finish in concrete.",
      ],
      variant: "Configurable size / length",
      material: "Carbon steel, zinc plated",
      applications: ["Pipe hangers", "Cable trays", "Suspended equipment"],
      features: ["Flush finish", "Removable bolt", "Compact embedment"],
      specs: [
        { label: "Type", value: "Drop-in / internally threaded" },
        { label: "Finish", value: "Zinc plated" },
      ],
      optionGroups: [
        {
          id: "size",
          label: "Anchor size",
          type: "pills",
          required: true,
          values: [
            { id: "m8", label: "M8" },
            { id: "m10", label: "M10" },
            { id: "m12", label: "M12" },
            { id: "m16", label: "M16" },
          ],
        },
        {
          id: "length",
          label: "Anchor length",
          type: "pills",
          required: true,
          values: [25, 30, 40, 50].map((mm) => ({ id: String(mm), label: `${mm} mm` })),
        },
      ],
    },
  ],
  foam: [
    {
      id: "foam-1k-assembly-750",
      slug: "icfs-1k-assembly-foam-750ml",
      name: "ICFS 1K Assembly Foam 750ML",
      shortName: "1K Assembly Foam 750ML",
      sku: "ICFS-1K-FOAM-750",
      tag: "One-component PU Foam",
      price: 480,
      compareAtPrice: 650,
      inStock: true,
      image: `${FOAM_750_BASE}/hero.jpg`,
      gallery: [
        { type: "image", src: `${FOAM_750_BASE}/hero.jpg` },
        { type: "video", src: `${FOAM_750_BASE}/video.mp4`, poster: `${FOAM_750_BASE}/hero.jpg` },
      ],
      shortDescription: "General-purpose expanding PU foam for installation and sealing tasks.",
      description: [
        "One-component self-expanding polyurethane foam with CFC-free propellant.",
        "Used for filling, sealing, and insulation in common site installation work.",
      ],
      variant: "750ml can",
      material: "Polyurethane foam",
      applications: ["Window and door frame installation", "Filling cavities", "Thermal and acoustic sealing"],
      features: ["Good adhesion on most substrates", "High filling capacity", "Stable expansion behavior"],
      documents: [{ title: "Product details", type: "DOCX", href: `${FOAM_750_BASE}/details.docx` }],
    },
    {
      id: "foam-1k-assembly-pro",
      slug: "icfs-1k-assembly-foam-pro-gun-grade",
      name: "ICFS 1K Assembly Foam Pro (Gun Grade)",
      shortName: "1K Assembly Foam Pro",
      sku: "ICFS-1K-FOAM-PRO",
      tag: "Gun grade PU Foam",
      price: 560,
      compareAtPrice: 740,
      inStock: true,
      image: `${FOAM_PRO_BASE}/hero.jpg`,
      gallery: [
        { type: "image", src: `${FOAM_PRO_BASE}/hero.jpg` },
        { type: "video", src: `${FOAM_PRO_BASE}/video.mp4`, poster: `${FOAM_PRO_BASE}/hero.jpg` },
      ],
      shortDescription: "Gun-grade expanding PU foam with better control and precision application.",
      description: [
        "Single-component PU foam for controlled gun application where cleaner bead quality is needed.",
        "Supports installation, insulation, and sealing work across construction joints and openings.",
      ],
      variant: "Gun-grade can",
      material: "Polyurethane foam",
      applications: ["Door and window frame mounting", "Roof opening sealing", "Insulation gap filling"],
      features: ["Controlled expansion with foam gun", "Good thermal and acoustic insulation", "Low shrink and stable curing"],
      documents: [{ title: "Product details", type: "DOCX", href: `${FOAM_PRO_BASE}/details.docx` }],
    },
    {
      id: "foam-fire-rated-b1",
      slug: "icfs-1k-fire-rated-foam-b1",
      name: "ICFS 1K Fire Rated Foam B1",
      shortName: "Fire Rated Foam B1",
      sku: "ICFS-1K-FIRE-B1",
      tag: "Fire Rated PU Foam",
      price: 520,
      compareAtPrice: 690,
      inStock: true,
      image: `${FOAM_B1_BASE}/hero.jpg`,
      gallery: [
        { type: "image", src: `${FOAM_B1_BASE}/hero.jpg` },
        { type: "video", src: `${FOAM_B1_BASE}/video.mp4`, poster: `${FOAM_B1_BASE}/hero.jpg` },
      ],
      shortDescription: "Fire-rated one-component PU foam with straw applicator for fire-seal applications.",
      description: [
        "Fire insulation foam with low post-expansion designed for demanding passive fire-seal work.",
        "Suitable for doors, joints, and service penetrations where fire resistance is required.",
      ],
      variant: "Straw-grade can",
      material: "Fire rated polyurethane foam",
      applications: ["Fire door and window installation", "Fire-rated wall joint sealing", "Pipe/cable feed-through sealing"],
      features: ["Fire class references as provided by client", "Good moisture and mold resistance", "Fast curing and easy application"],
      documents: [{ title: "Product details", type: "DOCX", href: `${FOAM_B1_BASE}/details.docx` }],
    },
    {
      id: "foam-fire-rated-b1-pro",
      slug: "icfs-1k-fire-rated-foam-b1-gun-grade-pro",
      name: "ICFS 1K Fire Rated Foam B1 Gun Grade Pro",
      shortName: "Fire Rated Foam B1 Pro",
      sku: "ICFS-1K-FIRE-B1-PRO",
      tag: "Gun grade fire foam",
      price: 640,
      compareAtPrice: 820,
      inStock: true,
      image: `${FOAM_B1_PRO_BASE}/hero.jpg`,
      gallery: [
        { type: "image", src: `${FOAM_B1_PRO_BASE}/hero.jpg` },
        { type: "video", src: `${FOAM_B1_PRO_BASE}/video.mp4`, poster: `${FOAM_B1_PRO_BASE}/hero.jpg` },
      ],
      shortDescription:
        "High-performance gun-grade fire-rated PU foam for controlled installation and sealing.",
      description: [
        "Gun-grade B1 fire-rated foam developed for installers who need better control and finish quality.",
        "Supports thermal and acoustic insulation with fire-resistant joint sealing usage.",
      ],
      variant: "Gun-grade can",
      material: "Fire rated polyurethane foam",
      applications: ["Fire-rated door/window installations", "Joint sealing in fire-rated walls", "Service penetration sealing"],
      features: ["Low post-expansion", "Strong substrate adhesion", "Good low-temperature behavior"],
      documents: [{ title: "Product details", type: "DOCX", href: `${FOAM_B1_PRO_BASE}/details.docx` }],
    },
    {
      id: "gun-and-foam-cleaner",
      slug: "icfs-gun-and-foam-cleaner",
      name: "ICFS Gun and Foam Cleaner",
      shortName: "Gun & Foam Cleaner",
      sku: "ICFS-FOAM-CLEANER",
      tag: "Cleaning spray",
      price: 290,
      compareAtPrice: 390,
      inStock: true,
      image: `${FOAM_CLEANER_BASE}/hero.jpg`,
      gallery: [
        { type: "image", src: `${FOAM_CLEANER_BASE}/hero.jpg` },
        { type: "video", src: `${FOAM_CLEANER_BASE}/video.mp4`, poster: `${FOAM_CLEANER_BASE}/hero.jpg` },
      ],
      shortDescription:
        "Ready-to-use spray cleaner for uncured PU foam on guns, valves, and nearby surfaces.",
      description: [
        "Cleaning spray formulated for PU foam gun maintenance and uncured foam removal.",
        "Helps keep valves and dispensing parts clean for repeatable foam application quality.",
      ],
      variant: "Aerosol cleaning can",
      material: "Foam cleaning solvent system",
      applications: ["Cleaning PU foam guns", "Cleaning foam valves", "Removing uncured foam residue"],
      features: ["Fast maintenance support", "Use with ICFS PU foam systems", "Ready-to-use can format"],
      documents: [{ title: "Product details", type: "DOCX", href: `${FOAM_CLEANER_BASE}/details.docx` }],
    },
  ],
  nylon: [],
};

function formatInr(n) {
  return `₹${Number(n).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function normalizeGalleryItem(item, fallbackPoster) {
  if (!item) return null;
  if (typeof item === "string") {
    const isVideo = /\.(mp4|webm|ogg|mov)$/i.test(item);
    return {
      type: isVideo ? "video" : "image",
      src: item,
      poster: isVideo ? fallbackPoster || null : null,
    };
  }
  const type =
    item.type || (/\.(mp4|webm|ogg|mov)$/i.test(item.src || "") ? "video" : "image");
  return {
    type,
    src: item.src,
    poster: item.poster || (type === "video" ? fallbackPoster || null : null),
  };
}

function enrich(categoryId, product) {
  const cat = SHOP_CATEGORIES.find((c) => c.id === categoryId);
  const rawGallery = product.gallery?.length ? product.gallery : [product.image];
  const gallery = rawGallery.map((item) => normalizeGalleryItem(item, product.image)).filter(Boolean);
  return {
    ...product,
    categoryId,
    categoryLabel: cat?.label || categoryId,
    href: `/shop/${product.slug}`,
    priceLabel: formatInr(product.price),
    compareAtLabel: product.compareAtPrice ? formatInr(product.compareAtPrice) : null,
    gallery,
    inStock: product.inStock !== false,
  };
}

/** Flat catalog */
export const ALL_PRODUCTS = Object.entries(PRODUCTS_BY_CAT).flatMap(([categoryId, items]) =>
  items.map((p) => enrich(categoryId, p))
);

export function getProductBySlug(slug) {
  return ALL_PRODUCTS.find((p) => p.slug === slug) || null;
}

export function getProductById(id) {
  return ALL_PRODUCTS.find((p) => p.id === id) || null;
}

export function getRelatedProducts(product, limit = 4) {
  if (!product) return [];
  return ALL_PRODUCTS.filter(
    (p) => p.categoryId === product.categoryId && p.id !== product.id
  ).slice(0, limit);
}

/** Card-friendly lists for home ProductShop */
export const PRODUCTS_BY_CATEGORY = Object.fromEntries(
  Object.keys(PRODUCTS_BY_CAT).map((id) => [
    id,
    ALL_PRODUCTS.filter((p) => p.categoryId === id).map((p) => ({
      id: p.id,
      slug: p.slug,
      href: p.href,
      name: p.name,
      shortName: p.shortName,
      image: p.image,
      price: p.priceLabel,
      priceLabel: p.priceLabel,
      compareAtLabel: p.compareAtLabel,
      tag: p.tag,
      categoryLabel: p.categoryLabel,
      inStock: p.inStock,
    })),
  ])
);

export const HOME_SHOP_TABS = SHOP_CATEGORIES.filter((c) => c.id !== "all").map((c) => ({
  id: c.id,
  label: c.label,
  href: c.href,
}));

export const SORT_OPTIONS = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: Low to high" },
  { id: "price-desc", label: "Price: High to low" },
  { id: "name-asc", label: "Name: A-Z" },
  { id: "name-desc", label: "Name: Z-A" },
];

export function filterShopProducts({
  categoryId = "all",
  query = "",
  sort = "featured",
  taggedOnly = false,
}) {
  let list = ALL_PRODUCTS;

  if (categoryId && categoryId !== "all") {
    list = list.filter((p) => p.categoryId === categoryId);
  }

  const q = query.trim().toLowerCase();
  if (q) {
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        (p.tag && p.tag.toLowerCase().includes(q)) ||
        p.sku.toLowerCase().includes(q) ||
        (p.shortName && p.shortName.toLowerCase().includes(q))
    );
  }

  if (taggedOnly) {
    list = list.filter((p) => Boolean(p.tag));
  }

  const sorted = [...list];
  switch (sort) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "name-asc":
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "name-desc":
      sorted.sort((a, b) => b.name.localeCompare(a.name));
      break;
    default:
      break;
  }

  return sorted;
}
