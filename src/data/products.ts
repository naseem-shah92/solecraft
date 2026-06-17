export interface Product {
  id: string;
  name: string;
  category: 'Oxfords & Derbies' | 'Loafers' | 'Boots' | 'Sneakers' | 'Monk Straps';
  material: 'Full-Grain Leather' | 'Suede' | 'Cordovan';
  colorName: string;
  colors: { name: string; hex: string; images: string[] }[];
  price: number; // in PKR
  labels?: 'NEW ARRIVAL' | 'LIMITED' | 'BESTSELLER' | 'CRITICAL_CRAFT';
  description: string;
  story: string;
  specifications: string[];
  materialsCare: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: "outlaw-moto",
    name: "Outlaw Moto Boot",
    category: "Boots",
    material: "Full-Grain Leather",
    colorName: "Charcoal Gray",
    colors: [
      {
        name: "Charcoal Gray",
        hex: "#3E3E3E",
        images: ["https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=1200"]
      }
    ],
    price: 22999,
    labels: "NEW ARRIVAL",
    description: "Rugged yet refined motorcycle boot silhouette featuring dual functional gunmetal side zippers and heavily burnished charcoal black finish.",
    story: "An rebel statement styled for contemporary modern high-end tailoring. The Outlaw has dual side zippers for easy entry, a stout structured ankle support, and hand-scored calfskin that shows stunning charcoal-ash visual texture.",
    specifications: [
      "Sleek visual custom biker profile with dual functional zips",
      "Premium heavy-gauge burnished Italian steerhide",
      "Double zippered design with heavy-duty YKK gunmetal hardware",
      "Extremely robust Goodyear storm-welted build",
      "Handmade in Porto, Portugal"
    ],
    materialsCare: [
      "Apply protective wax cream to build up defensive outer layers.",
      "Wipe zipper teeth with fine paraffin wax if zip slide feels snug.",
      "Store safely with boot-lasts intact."
    ]
  },
  {
    id: "retro-zenith",
    name: "Retro Zenith Sneaker",
    category: "Sneakers",
    material: "Suede",
    colorName: "Sand & White",
    colors: [
      {
        name: "Sand & White",
        hex: "#ECE5DB",
        images: ["https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=1200"]
      }
    ],
    price: 12999,
    labels: "NEW ARRIVAL",
    description: "A sports-heritage trainer mixing ivory full-grain leather and soft sand suede overlays for casual ease.",
    story: "A masterful reconstruction of a classic 1970s running trainer. We have taken the iconic runner shape and elevated it with luxury textures, including brushed sand suede overlays layered over milk-white calf skin uppers.",
    specifications: [
      "Classic multi-piece athletic running upper layout",
      "Ivory full-grain calf skin with sand suede support blocks",
      "Gum-colored natural rubber traction outsoles",
      "Breathable organic cotton weave fabric lining",
      "Expertly crafted in Spain"
    ],
    materialsCare: [
      "Clean leather segments cleanly using damp cloth fibers.",
      "Brush suede panels gently with dry short-bristled brush.",
      "Do not leave in highly humid storage spaces."
    ]
  },
  {
    id: "aero-court",
    name: "Aero Court Sneaker",
    category: "Sneakers",
    material: "Full-Grain Leather",
    colorName: "Off-White & Forest",
    colors: [
      {
        name: "Off-White & Forest",
        hex: "#ECE8E1",
        images: ["https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=1200"]
      }
    ],
    price: 12999,
    labels: "NEW ARRIVAL",
    description: "Vintage court tennis profile in off-white leather accented by a deep forest green heel counter.",
    story: "Drawing inspiration from retro clay-court tennis aesthetics. We’ve rebuilt the classic silhouette using luxury artisan materials, providing a highly structured sneaker that holds its elegant lines after heavy walking.",
    specifications: [
      "Vintage retro court sneaker structure",
      "Supple full-grain Cowhide upper in premium Off-White",
      "Hand-stitched deep forest green contrasting heel detail",
      "Stitched Margom rubber cupsole for extreme longevity",
      "Crafted inside our premium Spanish studio"
    ],
    materialsCare: [
      "Wipe down leather uppers regularly using soft shoe moist toweling.",
      "Allow to air out naturally between long walks.",
      "Never put in direct tumble dryers."
    ]
  },
  {
    id: "specter-runner",
    name: "Specter Minimalist Runner",
    category: "Sneakers",
    material: "Suede",
    colorName: "Charcoal",
    colors: [
      {
        name: "Charcoal",
        hex: "#4F4F4F",
        images: ["https://images.unsplash.com/photo-1600269452121-4f2416e55c28?q=80&w=1200"]
      }
    ],
    price: 12999,
    labels: "NEW ARRIVAL",
    description: "Extremely understated, ultra-sleek lifestyle runner in charcoal grey premium suede and breathable weave.",
    story: "Crafted for high-net-worth modern digital nomads who require structural visual peace on long flights. Melding athletic arch support with absolute couture restraint.",
    specifications: [
      "Streamlined running silhouette with minimal panelling",
      "Buttery-soft charcoal calf suede paired with cotton weave",
      "Ergonomic lightweight athletic EVA midsole",
      "Orthopedic grade removable calfskin memory insole",
      "Made in Spain"
    ],
    materialsCare: [
      "Clean the suede inserts using soft delicate suede brushes.",
      "Clean the EVA sole edges with soapy warm water using toothbrush.",
      "Do not submerge in standard washing machines."
    ]
  },
  {
    id: "curator-chukka",
    name: "The Curator Chukka",
    category: "Boots",
    material: "Suede",
    colorName: "Sand",
    colors: [
      {
        name: "Sand",
        hex: "#E5D3B3",
        images: ["https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=1200"]
      }
    ],
    price: 15999,
    labels: "NEW ARRIVAL",
    description: "Lightweight, sophisticated Chukka boots in soft brushed sand suede, perfect for transitional seasons.",
    story: "Characterized by its easy two-eyelet structure and supple, desert-inspired sand shade. Developed specifically to provide a high-caliber shoe that behaves optimally during seasonal shifts, bridging sophisticated slacks and clean denim alike.",
    specifications: [
      "Uncluttered 2-eyelet minimal Chukka boot profile",
      "English cashmere-nap calf suede",
      "Extremely comfortable natural crepe rubber block sole",
      "Reinforced micro-canvas interior structural counter",
      "Authentic hand-made stitchdown construction"
    ],
    materialsCare: [
      "Avoid wearing in heavy precipitation due to unsealed crepe sole.",
      "Gently scrub dirt away with premium suede sand blocks.",
      "Spray every six wears with standard waterproof suede barrier."
    ]
  },
  {
    id: "zenith-sneaker",
    name: "The Zenith Sneaker",
    category: "Sneakers",
    material: "Full-Grain Leather",
    colorName: "Optic White",
    colors: [
      {
        name: "Optic White",
        hex: "#F5F5F5",
        images: ["https://images.unsplash.com/photo-1549298916-f52d724204b4?q=80&w=1200"]
      }
    ],
    price: 12999,
    labels: "NEW ARRIVAL",
    description: "Architectural lines paired with effortless comfort. Full-grain white leather with a sculpted vulcanized sole.",
    story: "Created to redefine the everyday footwear standard, The Zenith Sneaker is clean enough for the boardroom yet comfortable enough for travel. Combining luxury design sensibilities with casual minimalism, it is crafted from pristine drum-dyed full-grain leather.",
    specifications: [
      "Drum-dyed selected full-grain Italian leather",
      "Sculpted light vulcanized high-performance rubber outsole",
      "Cushioned memory-foam insole clad in glove-soft calfskin",
      "Cotton waxed modular tonal flat laces",
      "Understated gold hot-stamped individual serial code on dynamic heel"
    ],
    materialsCare: [
      "Gently rub off soil stains with a premium specialist sneaker cleanser block.",
      "Wipe clean with dynamic soft microfibre fibers.",
      "To retain brilliant optic white, avoid persistent wet soil and mud exposure."
    ]
  },
  {
    id: "gallery-penny-loafer",
    name: "Gallery Penny Loafer",
    category: "Loafers",
    material: "Suede",
    colorName: "Espresso",
    colors: [
      {
        name: "Espresso",
        hex: "#4E3629",
        images: ["https://images.unsplash.com/photo-1549298916-f52d724204b4?q=80&w=1200"]
      }
    ],
    price: 18999,
    labels: "NEW ARRIVAL",
    description: "Italian suede loafer in deep espresso, built for modern curation and effortless ease.",
    story: "An homage to high-end gallery openings and casual editorial weekends, the Gallery Penny Loafer bridges relaxed lounging with high formality. It's built with super-supple calf suede.",
    specifications: [
      "Saddle strap penny loafer detailing",
      "Ultra-soft unlined Italian calf suede",
      "Hand-stitched apron seam and moccasin toe profile",
      "Stitched leather sole with low-profile anti-slip rubber insert",
      "Mastercrafted in Tuscany, Italy"
    ],
    materialsCare: [
      "Brush gently with a clean brass or stiff nylon suede brush to raise the nap.",
      "Treat immediately with premium hydroforce suede water-repellent spray.",
      "Do not expose to high heat or direct steam."
    ]
  },
  {
    id: "architect-oxford",
    name: "The Architect Oxford",
    category: "Oxfords & Derbies",
    material: "Full-Grain Leather",
    colorName: "Nero",
    colors: [
      {
        name: "Nero",
        hex: "#111111",
        images: ["https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1200"]
      }
    ],
    price: 29999,
    labels: "NEW ARRIVAL",
    description: "Architectural precision meets unwavering traditional heritage. Crafted with meticulous detail from full-grain calfskin.",
    story: "Begun as an exercise in structural geometry, The Architect Oxford features an ultra-sleek, clean closed-lacing pattern and hand-burnished details that echo historical industrial design.",
    specifications: [
      "Closed-channel lacing silhouette",
      "Full-grain burnished Italian calfskin leather",
      "Goodyear-welted double-midsole construction",
      "Reinforced brass-pin shank support",
      "Sourced and hand-tailored in Milan, Italy"
    ],
    materialsCare: [
      "Wipe clean with a damp, non-abrasive cotton cloth.",
      "Apply high-grade black or neutral cream beeswax conditioner once a month.",
      "Always insert solid red cedar shoe trees between wearings to preserve shape."
    ]
  },
  {
    id: "monolith-chelsea",
    name: "Monolith Chelsea",
    category: "Boots",
    material: "Cordovan",
    colorName: "Oxblood",
    colors: [
      {
        name: "Oxblood",
        hex: "#6B1D2F",
        images: ["https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=1200"]
      }
    ],
    price: 29999,
    labels: "LIMITED",
    description: "Sturdy yet sophisticated Chelsea boot in brilliant polished oxblood, built for absolute visual prestige.",
    story: "Named after the sheer monoliths of contemporary industrial architecture, this Chelsea Boot features incredibly resilient Shell Cordovan leather. It possesses an indestructible Goodyear welt finish.",
    specifications: [
      "Twin elasticated lateral gussets with premium weave",
      "Genuine Shell Cordovan box-calf finish leather",
      "Double oak-bark tanned solid leather sole",
      "Hand-pulled editorial rear grosgrain heel loop",
      "Built on our legendary bespoke anatomical square last"
    ],
    materialsCare: [
      "Buff vigorously with an exclusive pure horsehair brush back and forth.",
      "Avoid heavy standard wax paste; apply cordovan specific cream sparingly.",
      "Wipe away wet spots immediately with dry flannel."
    ]
  },
  {
    id: "imperium-derby",
    name: "The Imperium Derby",
    category: "Oxfords & Derbies",
    material: "Full-Grain Leather",
    colorName: "Chestnut",
    colors: [
      {
        name: "Chestnut",
        hex: "#8B5A2B",
        images: ["https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?q=80&w=1200"]
      }
    ],
    price: 22999,
    labels: "BESTSELLER",
    description: "A majestic open-laced Derby masterwork in premium hand-burnished tan leather with heavy stacked sole.",
    story: "A masterful balance of rugged utility and crisp prestige. The Imperium features double-stitch detailing across traditional quarter panels and is buffed with raw walnut pigments.",
    specifications: [
      "Traditional open-lacing Derby construction",
      "Hand-finished veg-tan European bovine calfskin",
      "Triple layered premium stacked leather heel with brass clinches",
      "Breathable calf leather lining with natural dye",
      "Constructed entirely by hand"
    ],
    materialsCare: [
      "Condition with moisturizing milk to nourish the deep calf tissue.",
      "Polish in brief concentric circles with high-quality carnauba shine wax.",
      "Avoid storing in direct sunlight to maintain the exquisite tan hues."
    ]
  },
  {
    id: "noir-monk-strap",
    name: "Noir Monk Strap",
    category: "Monk Straps",
    material: "Full-Grain Leather",
    colorName: "Nero",
    colors: [
      {
        name: "Nero",
        hex: "#111111",
        images: ["https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?q=80&w=1200"]
      }
    ],
    price: 22999,
    labels: "LIMITED",
    description: "Sleek double-strapped monk in Nero calfskin featuring hand-polished brass hardware.",
    story: "Emanating unparalleled power and presence, the Noir Monk Strap is crafted from deeply pigmented Nero box-calf. Styled with customized solid nickel buckles.",
    specifications: [
      "Premium tailored double-strap buckle system",
      "Selected high-grade mirror-shined Box Calfskin",
      "Custom gunmetal solid brass hardware with high-grade lock",
      "Channel-stitched leather outsole with premium edge dressing",
      "Sourced and engineered in Milanic workshops"
    ],
    materialsCare: [
      "Buff often using specialized wool glove brushes.",
      "Clean carefully near metal buckles with fine detailing cotton buds.",
      "Apply black shine compound regularly for the ultimate finish."
    ]
  },
  {
    id: "bespoke-oxford",
    name: "Bespoke Oxford",
    category: "Oxfords & Derbies",
    material: "Cordovan",
    colorName: "Auburn",
    colors: [
      {
        name: "Auburn",
        hex: "#AA381E",
        images: ["https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?q=80&w=1200"]
      }
    ],
    price: 29999,
    labels: "CRITICAL_CRAFT",
    description: "Masterfully hand-lasted Oxford crafted from Shell Cordovan, representing the pinnacle of artisanal luxury.",
    story: "Representing SoleCraft's commitment to ancestral masterclass processes. Built on an anatomical custom wooden last carved individually by our senior shoemaker.",
    specifications: [
      "Full closed whole-cut style profile",
      "Unbelievably rare Shell Cordovan hide cut from select areas",
      "Custom hand-painted mahogany edge detail",
      "Seamless clean upper with zero visible side-seam interruptions",
      "Each pair individually numbered on sole plate"
    ],
    materialsCare: [
      "Wipe clean with damp cloth only. Do not wash.",
      "Polish with custom proprietary cordovan marrow oil.",
      "Keep away from excessive moisture; store in soft flannel dustbags."
    ]
  },
  {
    id: "estate-tassel-loafer",
    name: "Estate Tassel Loafer",
    category: "Loafers",
    material: "Suede",
    colorName: "Navy",
    colors: [
      {
        name: "Navy",
        hex: "#1E293B",
        images: ["https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?q=80&w=1200"]
      }
    ],
    price: 18999,
    labels: "BESTSELLER",
    description: "Playful yet deeply dignified, this tasseled loafer is tailored in ultra-rich deep navy Italian suede.",
    story: "Evoking classic yacht-club evenings and Mediterranean lifestyle, the Estate Tassel Loafer is accented with perfectly proportioned hand-slashed twin tassels.",
    specifications: [
      "Slashed dual leather tassels with hand-tied knot",
      "Selected waterproof-treated deep indigo English suede",
      "Custom lightweight flexible leather welt",
      "Supple shock-absorbing cork interlining midsole",
      "Crafted in Florence, Italy"
    ],
    materialsCare: [
      "Brush systematically with soft crêpe rubber brush to retain nap fluidity.",
      "Steam gently if suede leather gets compacted, then brush outwards.",
      "Keep away from direct liquid chemical spills."
    ]
  },
  {
    id: "meridian-combat",
    name: "Meridian Combat Boot",
    category: "Boots",
    material: "Full-Grain Leather",
    colorName: "Noir",
    colors: [
      {
        name: "Noir",
        hex: "#111111",
        images: ["https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=1200"]
      }
    ],
    price: 29999,
    labels: "CRITICAL_CRAFT",
    description: "A premium rugged silhouette rendered in thick, waterproof full-grain leather, combining military heritage with elite execution.",
    story: "Designed to assert heavy elegance, the Meridian Combat Boot features custom tactical eyelets alongside a thick, custom-engineered Commando lugged sole.",
    specifications: [
      "High-profile 8-eyelet combat lace system",
      "Chrome-tanned heavy waterproof steerhide leather",
      "Italian heavy-duty Vibram rubber lugged outsole",
      "Double Goodyear storm-welt layout",
      "Handmade in Porto, Portugal"
    ],
    materialsCare: [
      "Remove laces before cleaning boots.",
      "Clean mud thoroughly using heavy fiber bristled boot-brush.",
      "Apply specialized waterproof wax oil helper."
    ]
  },
  {
    id: "tribeca-double",
    name: "Tribeca Double Strap",
    category: "Monk Straps",
    material: "Cordovan",
    colorName: "Nero",
    colors: [
      {
        name: "Nero",
        hex: "#111111",
        images: ["https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?q=80&w=1200"]
      }
    ],
    price: 22999,
    labels: "LIMITED",
    description: "A commanding double strap monk carved from rare black Shell Cordovan with matching hand-painted soles.",
    story: "A showpiece of elite Manhattan tailoring. Named after Tribeca’s cast-iron modern facades, showcasing incredibly glossy cordovan.",
    specifications: [
      "Double-monk strap design with hand-painted edges",
      "Exquisite vegetable-tanned Shell Cordovan leather",
      "Custom polished platinum-finish steel buckles",
      "Hand-inked black leather sole with bespoke anti-wear brass tacks",
      "Individually hand-lasted over twelve weeks"
    ],
    materialsCare: [
      "Keep in a climate-controlled premium cedar chest when not worn.",
      "Never rush dry wet shoes next to direct heat sources.",
      "Moisturize only using specialist natural shell oils."
    ]
  },
  {
    id: "vanguard-brogue",
    name: "Vanguard Brogue Derby",
    category: "Oxfords & Derbies",
    material: "Full-Grain Leather",
    colorName: "Whiskey",
    colors: [
      {
        name: "Whiskey",
        hex: "#A0522D",
        images: ["https://images.unsplash.com/photo-1614252369475-531eba835eb1?q=80&w=1200"]
      }
    ],
    price: 15999,
    labels: "BESTSELLER",
    description: "Classic full broguing detail coupled with a stout leather block heel, hand-finished in rich warm whiskey.",
    story: "Combining classic heritage wingtip broguing geometry with an uncompromised stout stance. The Vanguard captures the heavy heritage English countryside lifestyle.",
    specifications: [
      "Full traditional English wingtip perforation architecture",
      "Heavy grain hand-stained scotch calf leather",
      "Goodyear storm-welt construction for total moisture sealing",
      "Durable studded Dainite rubber sole for wet pavements",
      "Handmade in Northamptonshire, England"
    ],
    materialsCare: [
      "Wipe clean of road grit using dry wool cloth.",
      "Work wax deeply into wingtip holes using a specialized narrow brush.",
      "Condition every three months with intensive leather rich moisturizer."
    ]
  },
  {
    id: "legacy-wholecut",
    name: "Legacy Wholecut Oxford",
    category: "Oxfords & Derbies",
    material: "Full-Grain Leather",
    colorName: "Espresso",
    colors: [
      {
        name: "Espresso",
        hex: "#4E3629",
        images: ["https://images.unsplash.com/photo-1449505278894-297fdb3edbc1?q=80&w=1200"]
      }
    ],
    price: 29999,
    labels: "CRITICAL_CRAFT",
    description: "An engineering marvel, carved from a single, flawless piece of premium calfskin with no side seams.",
    story: "This masterpiece represents the peak of technical shoemaking. Because there are no seams along the sides or quarters, only the most uniform section of hide can be used.",
    specifications: [
      "Ultra-demanding seamless single-piece wholecut leather",
      "Prime hand-selected flawless Italian full-grain hide",
      "Hand-painted beveled waist leather sole for ultimate sleekness",
      "Glove-grade French leather interior structural lining",
      "Signature minimalist blind-eyelet profile"
    ],
    materialsCare: [
      "Insert premium custom-fit shoe trees immediately after each slip-off.",
      "Work in leather cream with your fingertips to let body temperature aid absorbency.",
      "Buff rigorously with soft flannel to restore the deep editorial gloss."
    ]
  },
  {
    id: "signature-belgian",
    name: "Signature Belgian Loafer",
    category: "Loafers",
    material: "Suede",
    colorName: "Sage Green",
    colors: [
      {
        name: "Sage Green",
        hex: "#7A8275",
        images: ["https://images.unsplash.com/photo-1549298916-f52d724204b4?q=80&w=1200"]
      }
    ],
    price: 18999,
    labels: "LIMITED",
    description: "Slender profile Belgian loafer with micro-piping, crafted in specialized sage grey-green suede.",
    story: "A symbol of classic high-luxury lounging. Characterized by its lower profile, elegant hand-turned soft apron, and tiny detailing that represents contemporary elite comfort.",
    specifications: [
      "Belgian classic low-vamp visual structure",
      "Rich sage green English brushed suede upper",
      "Finely bound leather piping in contrasting espresso calf skin",
      "Stitched flexible leather soul with soft comfort heel pad",
      "Made in Brussels, Belgium"
    ],
    materialsCare: [
      "Keep away from wet grass and muddy pavements.",
      "Brush systematically in short outwards strokes with a pure crêpe brush.",
      "Protect regularly with professional fabric/suede spray."
    ]
  },
  {
    id: "nomad-chelsea",
    name: "Nomad Chelsea",
    category: "Boots",
    material: "Suede",
    colorName: "Taupe",
    colors: [
      {
        name: "Taupe",
        hex: "#B3A296",
        images: ["https://images.unsplash.com/photo-1539185441755-769473a23570?q=80&w=1200"]
      }
    ],
    price: 18999,
    labels: "BESTSELLER",
    description: "Warm, earthy taupe suede Chelsea boot, perfect for structured casual layering.",
    story: "A versatile boot that easily moves between sleek tailoring and structured casual wear. Built in soft earthy taupe suede.",
    specifications: [
      "Sleek visual taper Chelsea boot design",
      "Lightweight, flexible Blake-stitch outsole construction",
      "Waterproofing pre-treated fine calf suede",
      "Hand-finished visual stacking on heel edge",
      "Extremely robust pull loop"
    ],
    materialsCare: [
      "Renew protective water repellent coating every two months.",
      "Let wet spots dry completely before attempting to brush or correct.",
      "Avoid heavy grease or standard boot-oils."
    ]
  },
  {
    id: "garrison-captoe",
    name: "Garrison Captoe Boot",
    category: "Boots",
    material: "Full-Grain Leather",
    colorName: "Mahogany",
    colors: [
      {
        name: "Mahogany",
        hex: "#5C2614",
        images: ["https://images.unsplash.com/photo-1520639888713-7851133b1ed0?q=80&w=1200"]
      }
    ],
    price: 22999,
    labels: "LIMITED",
    description: "An enduring lace-up boot featuring traditional cap toe stitching and structured hand-crafted Goodyear welt.",
    story: "Reminiscent of 1920s workwear aesthetics, polished and reshaped for high-end modern tailoring. Created with gorgeous hand-rubbed mahogany brown bovine hide.",
    specifications: [
      "Traditional cap-toe lace-up boot profile",
      "Goodyear premium welted double layer leather outsole",
      "High-grade nickel non-wear speed hooks for convenient lacing",
      "Hand-finished visual edge stains",
      "Custom orthotic leather-beds inbuilt"
    ],
    materialsCare: [
      "Rinse salt or winter road stains immediately with fresh damp cloth.",
      "Protect leather with dense high-grade waterproofing boot paste.",
      "Let boots dry away from internal radiators."
    ]
  },
  {
    id: "savile-row-oxford",
    name: "Savile Row Oxford",
    category: "Oxfords & Derbies",
    material: "Cordovan",
    colorName: "Bordeaux",
    colors: [
      {
        name: "Bordeaux",
        hex: "#4C1C24",
        images: ["https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=1200"]
      }
    ],
    price: 29999,
    labels: "CRITICAL_CRAFT",
    description: "Exquisite wholecut profile in deep bordeaux shell cordovan, exuding ultimate executive power.",
    story: "Representing absolute boardroom authority, this Savile Row edition features stunning bordeaux Shell Cordovan built on an ultra-classic narrow English silhouette.",
    specifications: [
      "Boardroom-grade premium wholecut lace architecture",
      "Finest hand-finished select Bordeaux Shell Cordovan leather",
      "Single-channel stitched leather sole with black satin waist finish",
      "Waxed silk round hand-tied boot-laces",
      "Made by master cordwainers in Northampton, England"
    ],
    materialsCare: [
      "Buff extensively with dry clean fine wool cloths.",
      "Condition selectively using high purity non-wax animal oils.",
      "Maintain strict cedar wood tree placement."
    ]
  },
  {
    id: "palazzo-slip-on",
    name: "Palazzo Slip-on Loafer",
    category: "Loafers",
    material: "Suede",
    colorName: "Crimson",
    colors: [
      {
        name: "Crimson",
        hex: "#9E1B32",
        images: ["https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=1200"]
      }
    ],
    price: 15999,
    labels: "LIMITED",
    description: "Regal slippers in rich crimson suede designed for elite lounge or distinguished formal gatherings.",
    story: "An extravagant visual asset designed to demand attention in palatial interior environments. Built on an incredibly flexible low profile sole featuring a rich crimson suede.",
    specifications: [
      "Regal loungewear slip-on visual profile",
      "Imported deep crimson English suede upper",
      "Quilted satin interior linings for supreme comfort",
      "Featherweight modern leather sole plates",
      "Crafted exclusively for SoleCraft Private Label"
    ],
    materialsCare: [
      "Never expose to heavy dirt or rain paths.",
      "Brush nap with soft velvet brushes only.",
      "Store inside individually custom labeled velvet dust cases."
    ]
  },
  {
    id: "equinox-monk",
    name: "Equinox Monk Strap",
    category: "Monk Straps",
    material: "Suede",
    colorName: "Dark Chocolate",
    colors: [
      {
        name: "Dark Chocolate",
        hex: "#3D2314",
        images: ["https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=1200"]
      }
    ],
    price: 18999,
    labels: "BESTSELLER",
    description: "Double buckle monk strap in luxurious dark chocolate suede, offering unmatched textural charm.",
    story: "Offering elegant casual versatility, this Equinox edition pairs the double buckle of traditional formal monk straps with the rich, relaxed texture of dark chocolate suede.",
    specifications: [
      "Double buckle strap layout",
      "Premium cashmere-nap dark chocolate calf suede",
      "Antiqued solid bronze heavy metal buckles",
      "Flexible leather sole with Blake stitching details",
      "Handcrafted in Porto, Portugal"
    ],
    materialsCare: [
      "Gently comb suede fibers in a single direction utilizing suede wire combs.",
      "Apply specialized dark brown suede color refresher spray once seasonal.",
      "Keep shoes dry using robust pine trees."
    ]
  },
  {
    id: "ascot-evening",
    name: "Ascot Evening Oxford",
    category: "Oxfords & Derbies",
    material: "Full-Grain Leather",
    colorName: "Nero Patent",
    colors: [
      {
        name: "Nero Patent",
        hex: "#050505",
        images: ["https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1200"]
      }
    ],
    price: 29999,
    labels: "LIMITED",
    description: "The absolute black-tie essential. Ultra-high gloss glass finish patent leather with visual silk grosgrain laces.",
    story: "The ultimate formal shoe, designed strictly for formal tuxedos and black-tie galas. It utilizes custom-stretched ultra-high gloss patent calf skin that acts as a perfect visual mirror.",
    specifications: [
      "Seamless blind-laced ultra sleek oxford profile",
      "Highest luster glass-patent Italian patent box calf",
      "Luxe satin-faced premium silk laces",
      "Fully polished piano-black leather sole plates",
      "Hand-finished in Milan, Italy"
    ],
    materialsCare: [
      "Wipe meticulously after each wearing with clean moist silk fibers.",
      "Buff using clean dry cotton gloves only to avoid fingerprint smudges.",
      "Keep away from highly abrasive objects to prevent patent scratching."
    ]
  }
];
