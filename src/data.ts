import { PortfolioItem, ServiceItem } from "./types";

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: "s1",
    title: "Pencil Sketch",
    description: "Bespoke, hand-drawn realism sketches, portrait drawings, and traditional pencil art designs crafted with graphite and precision.",
    iconName: "PenTool",
    features: [
      "Photo-realistic portraiture",
      "Traditional line art and shading",
      "Character drawings & sketches",
      "Custom framed art commissions",
      "Graphite and charcoal illustrations"
    ]
  },
  {
    id: "s2",
    title: "Engineering Works",
    description: "Highly precise engineering layouts, structural schematics, GD&T application, and industrial blueprints conforming to ASME/ISO standards.",
    iconName: "FileSpreadsheet",
    features: [
      "AutoCAD technical drafting",
      "Detailed manufacturing projections",
      "Geometric Dimensioning & Tolerancing (GD&T)",
      "Patent drawing preparation",
      "Clearance & tolerance verification"
    ]
  },
  {
    id: "s3",
    title: "Animations",
    description: "Engaging 2D and 3D visual animations, mechanical loop motions, exploded assemblies, and YouTube video tutorials.",
    iconName: "Film",
    features: [
      "Exploded CAD assembly animations",
      "3D motion walkthroughs",
      "Product presentation loops",
      "Dynamic YouTube art content",
      "Sequential story animation"
    ]
  },
  {
    id: "s4",
    title: "2D Works",
    description: "Scalable vector designs, technical layout illustrations, 2D CAD drafting, and mechanical/functional projections.",
    iconName: "Layers",
    features: [
      "2D mechanical projection sheets",
      "Scalable vector graphics & logos",
      "Technical diagrams for manuals",
      "Flat schematic layouts",
      "Custom graphic profiles"
    ]
  },
  {
    id: "s5",
    title: "3D Modelling",
    description: "Parametric solid & surface modeling for physical products, complex CAD assemblies, and photorealistic 3D rendering.",
    iconName: "Box",
    features: [
      "High-precision 3D CAD design",
      "3D printing STL file optimization",
      "Sheet metal & weldment parts",
      "Photorealistic KeyShot rendering",
      "Reverse engineering of components"
    ]
  },
  {
    id: "s6",
    title: "Navel Writing",
    description: "Creative narrative copy and writing services for character-driven stories, brand narratives, and conceptual world-building.",
    iconName: "BookOpen",
    features: [
      "Narrative concept development",
      "Brand story and literary copy",
      "Character biography writing",
      "Creative script and storyboard text",
      "Polished editorial storytelling"
    ]
  }
];

// Curated high-quality Unsplash image credits for technical and artistic topics
// Curated list of portfolio items mapping exactly to the user's uploaded work folders
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  // --- 2D Works ---
  {
    id: "2d-1",
    title: "Cockdine Restaurant Poster 01",
    category: "twod",
    imageUrl: "/assets-art/2D WORKS/COCKDINE RESTAURANT POSTER 01.jpg",
    description: "Custom graphic illustration and modern branding poster layout designed for restaurant promotions.",
    year: "2025",
    details: "Adobe Illustrator & Photoshop"
  },
  {
    id: "2d-2",
    title: "Daredevil Layout Revision 01",
    category: "twod",
    imageUrl: "/assets-art/2D WORKS/Daredevil REV 01_page-0001.jpg",
    description: "Detailed thematic 2D design layout focusing on graphic comic aesthetics and vector line work.",
    year: "2024",
    details: "Vector Design / Line Art"
  },
  {
    id: "2d-3",
    title: "Double Exposure Creative Composition",
    category: "twod",
    imageUrl: "/assets-art/2D WORKS/DOUBLE EXPOSURE.jpg",
    description: "Artistic multi-layered graphic fusion combining organic elements with human silhouette profiles.",
    year: "2024",
    details: "Digital Compositing"
  },
  {
    id: "2d-4",
    title: "Falcon Pens Layout Revision 2",
    category: "twod",
    imageUrl: "/assets-art/2D WORKS/FALCON PENS rev 2_page-0001.jpg",
    description: "Technical 2D drafting and vector outline sheets for mechanical pen housings.",
    year: "2025",
    details: "CorelDRAW & AutoCAD"
  },
  {
    id: "2d-5",
    title: "John Wick Vector Tribute",
    category: "twod",
    imageUrl: "/assets-art/2D WORKS/JOHN WICK_page-0001.jpg",
    description: "High-contrast dynamic digital outline and poster layout inspired by graphic novel illustrations.",
    year: "2024",
    details: "Vector Line Work"
  },
  {
    id: "2d-6",
    title: "Minimalist Portrait Line Art",
    category: "twod",
    imageUrl: "/assets-art/2D WORKS/LINE ART_page-0001.jpg",
    description: "Elegant single-weight vector stroke illustration focusing on contour line dynamics.",
    year: "2023",
    details: "Adobe Illustrator"
  },
  {
    id: "2d-7",
    title: "Geometric Pyramid Perspective",
    category: "twod",
    imageUrl: "/assets-art/2D WORKS/PYRAMID_page-0001 (1).jpg",
    description: "Symmetrical layout and isometric 2D perspective drafting with complex shade grids.",
    year: "2024",
    details: "2D Layout Grid"
  },
  {
    id: "2d-8",
    title: "Sabersport Tattoo Concept 01",
    category: "twod",
    imageUrl: "/assets-art/2D WORKS/SABERSPORT TATTOO 01_page-0001.jpg",
    description: "Dynamic mechanical-organic tattoo line art concept focusing on geometric symmetry.",
    year: "2024",
    details: "Concept Line Art"
  },
  {
    id: "2d-9",
    title: "Terminator Cobra Edition Layout",
    category: "twod",
    imageUrl: "/assets-art/2D WORKS/TERMINATOR (Version - COBRA)_page-0001.jpg",
    description: "Advanced technical mechanical-themed vector illustration detailing mechanical parts and cybernetic lines.",
    year: "2025",
    details: "Digital Technical Illustration"
  },
  {
    id: "2d-10",
    title: "The Trap Thematic Vector Layout",
    category: "twod",
    imageUrl: "/assets-art/2D WORKS/THE TRAP_page-0001.jpg",
    description: "Thematic conceptual drafting representing spatial constraints and symbolic line constructs.",
    year: "2024",
    details: "Adobe Illustrator"
  },
  {
    id: "2d-11",
    title: "Creative Outline Composition",
    category: "twod",
    imageUrl: "/assets-art/2D WORKS/Untitled-1.jpg",
    description: "Experimental 2D design canvas detailing outline graphics and clean typographic grids.",
    year: "2023",
    details: "Graphic Layout Draft"
  },
  {
    id: "2d-12",
    title: "Zoa Geometric Character Blueprint",
    category: "twod",
    imageUrl: "/assets-art/2D WORKS/ZOA_page-0001 (1).jpg",
    description: "Symmetrical character outline layout with stylized features and vector guides.",
    year: "2024",
    details: "Digital Character Drafting"
  },

  // --- 3D Modelling ---
  {
    id: "3d-1",
    title: "Parametric Joint Component (02)",
    category: "threed",
    imageUrl: "/assets-art/3D MODELLING/02.png",
    description: "High-precision parametric modeling of an industrial linkage bracket with optimized weight distribution.",
    year: "2025",
    details: "SolidWorks"
  },
  {
    id: "3d-2",
    title: "Complex Mechanical Valve (14)",
    category: "threed",
    imageUrl: "/assets-art/3D MODELLING/14.jpg",
    description: "Solid modeling of a pressure-regulated hydraulic flow valve, verifying core cavities and port geometry.",
    year: "2025",
    details: "Autodesk Fusion 360"
  },
  {
    id: "3d-3",
    title: "Threaded Shaft Assembly (2)",
    category: "threed",
    imageUrl: "/assets-art/3D MODELLING/2.png",
    description: "Precision machined spindle model with detailed internal thread pitches and keyway dimensions.",
    year: "2024",
    details: "Creo Parametric"
  },
  {
    id: "3d-4",
    title: "Flanged Duct Adaptor (4)",
    category: "threed",
    imageUrl: "/assets-art/3D MODELLING/4.jpg",
    description: "Symmetrical ventilation flange casting with uniform mounting clearances and draft angles.",
    year: "2024",
    details: "SolidWorks Model"
  },
  {
    id: "3d-5",
    title: "Rotary Gear Hub (5)",
    category: "threed",
    imageUrl: "/assets-art/3D MODELLING/5.jpg",
    description: "Spur gear model with detailed tolerance mapping, concentricity checks, and hub bore cuts.",
    year: "2025",
    details: "SolidWorks Render"
  },
  {
    id: "3d-6",
    title: "Industrial Cylinder Bracket (6)",
    category: "threed",
    imageUrl: "/assets-art/3D MODELLING/6.jpg",
    description: "Sheet metal bracket model featuring uniform bend radii, relief cuts, and punch guides.",
    year: "2025",
    details: "Inventor Pro"
  },
  {
    id: "3d-7",
    title: "Support Rib Enclosure (7)",
    category: "threed",
    imageUrl: "/assets-art/3D MODELLING/7.jpg",
    description: "Structural support chassis featuring internal stiffener ribs, boss clearances, and draft angles for injection molding.",
    year: "2025",
    details: "Siemens NX"
  },
  {
    id: "3d-8",
    title: "Camero Mechanism Assembly",
    category: "threed",
    imageUrl: "/assets-art/3D MODELLING/CAMERO 2.jpg",
    description: "Kinematic sub-assembly modeling and mechanical motion analysis of a twin-cam rotary rocker setup.",
    year: "2025",
    details: "Autodesk Fusion 360"
  },
  {
    id: "3d-9",
    title: "Custom Choco Mold Tooling",
    category: "threed",
    imageUrl: "/assets-art/3D MODELLING/CHOCO 8.jpg",
    description: "Surface-modeled thermoforming mold cavity featuring seamless fillets and complex organic shapes.",
    year: "2024",
    details: "SolidWorks Surface"
  },
  {
    id: "3d-10",
    title: "Dev Mechanical Instrument Housing",
    category: "threed",
    imageUrl: "/assets-art/3D MODELLING/DEV 02.jpg",
    description: "Two-part protective hardware instrument casing with interlocking tongue-and-groove water-resistant seals.",
    year: "2025",
    details: "SolidWorks Assembly"
  },
  {
    id: "3d-11",
    title: "Fluid Impeller Centrifugal Rotor",
    category: "threed",
    imageUrl: "/assets-art/3D MODELLING/FF.jpg",
    description: "Multi-blade curved centrifugal fan impeller featuring surface-lofted blades for efficient fluid dynamics.",
    year: "2025",
    details: "SolidWorks CAD"
  },
  {
    id: "3d-12",
    title: "GS Bike Protective Cowling",
    category: "threed",
    imageUrl: "/assets-art/3D MODELLING/GS BIKE COVER copy.jpg",
    description: "Ergonomic protective shield cowling, surface modeled for sports bike frame and aerodynamic wind-routing.",
    year: "2025",
    details: "KeyShot Render"
  },
  {
    id: "3d-13",
    title: "MD Connector Terminal Interface",
    category: "threed",
    imageUrl: "/assets-art/3D MODELLING/MD 3.jpg",
    description: "Multi-pin electrical terminal connector plug housing modeled with alignment keyways and locking snaps.",
    year: "2024",
    details: "SolidWorks Part"
  },
  {
    id: "3d-14",
    title: "PB Pneumatic Actuator Block",
    category: "threed",
    imageUrl: "/assets-art/3D MODELLING/PB 05.jpg",
    description: "Double-acting piston housing block with integrated air-inlet channels, O-ring groove slots, and bore clearances.",
    year: "2025",
    details: "Autodesk Fusion 360"
  },
  {
    id: "3d-15",
    title: "PK Retaining Plate Hub",
    category: "threed",
    imageUrl: "/assets-art/3D MODELLING/PK 1.jpg",
    description: "Heavy-duty machined retention flange plate with radial countersunk fastener holes and uniform bolt circles.",
    year: "2024",
    details: "Creo Parametric"
  },
  {
    id: "3d-16",
    title: "Revolver Cylinder Pivot Setup",
    category: "threed",
    imageUrl: "/assets-art/3D MODELLING/REVOLVER 1.jpg",
    description: "Rotating mechanical cylinder indexing mechanism modeled with motion constraint checks and lock pins.",
    year: "2025",
    details: "SolidWorks Motion"
  },
  {
    id: "3d-17",
    title: "Solider Protective Outer Shielding",
    category: "threed",
    imageUrl: "/assets-art/3D MODELLING/SOLIDER COVER copy.jpg",
    description: "Complex curved ergonomic surface-modeled casing shroud for rugged handheld electronic terminals.",
    year: "2025",
    details: "SolidWorks Surface"
  },

  // --- Engineering Works ---
  {
    id: "eng-1",
    title: "Deep Groove Ball Bearing Layout",
    category: "engineering",
    imageUrl: "/assets-art/ENGINEERING WORKS/ball bearing DWG_page-0001.jpg",
    description: "2D orthographic section blueprint detailing internal clearance limits, race diameters, and rolling element specs.",
    year: "2025",
    details: "AutoCAD Technical Drawing"
  },
  {
    id: "eng-2",
    title: "6mm Helical Drill Bit Blueprint",
    category: "engineering",
    imageUrl: "/assets-art/ENGINEERING WORKS/Drill bit 6mm_page-0001.jpg",
    description: "Manufacturing drawing specifying the 6mm helical flute angle, lead pitch, and Morse taper mounting parameters.",
    year: "2024",
    details: "AutoCAD Drafting"
  },
  {
    id: "eng-3",
    title: "Complete Engine Block Schematic",
    category: "engineering",
    imageUrl: "/assets-art/ENGINEERING WORKS/ENGINE ASSEMBLY.jpg",
    description: "Orthographic technical assembly drawing detailing combustion piston clearances, parts list schedule, and GD&T values.",
    year: "2025",
    details: "ASME Y14.5 Projection Sheets"
  },
  {
    id: "eng-4",
    title: "Flange Coupling Orthographic DWG",
    category: "engineering",
    imageUrl: "/assets-art/ENGINEERING WORKS/FLANGE COUPLING DWG_page-0001.jpg",
    description: "Standard industrial shaft coupling schematic detailing keyway width tolerances, concentricity controls, and coupling faces.",
    year: "2025",
    details: "AutoCAD Layout"
  },
  {
    id: "eng-5",
    title: "Self Defence Stick Patent Drawing",
    category: "engineering",
    imageUrl: "/assets-art/ENGINEERING WORKS/SELF DEFENCE STICK.jpg",
    description: "Mechanical schematic drawing illustrating sliding sleeves, locking mechanisms, and structural components of a multi-stage expandable stick.",
    year: "2024",
    details: "Technical Patent Draft"
  },
  {
    id: "eng-6",
    title: "Shock Absorber Assembly Blueprint",
    category: "engineering",
    imageUrl: "/assets-art/ENGINEERING WORKS/SHOCK ABOSORB ASSEMBLY_page-0001.jpg",
    description: "Engineering projection drawing illustrating the piston rod damper, spring rate formulas, and seal specifications.",
    year: "2025",
    details: "DraftSight 2D Schematic"
  },

  // --- Animations / Speed Sketches (Your Dynamic Drawing Videos) ---
  {
    id: "anim-1",
    title: "Donart Artistry - Fine Art Realism Showcase",
    category: "animation",
    imageUrl: "/assets-art/PENCIL SKETCH/KRATOS.jpg",
    youtubeId: "FYWvUkjl7j4",
    description: "Step-by-step drawing video showcasing traditional graphite blending, highlight strokes, and rendering.",
    year: "2026",
    details: "YouTube Speed Sketch Tutorial"
  },
  {
    id: "anim-2",
    title: "Comics Character Sketch Time-Lapse",
    category: "animation",
    imageUrl: "/assets-art/PENCIL SKETCH/TOM HOLLAND.jpg",
    youtubeId: "9f5GR_F2mbk",
    description: "Timelapse video showcasing anatomy construction, dynamic line weights, and high-impact shadows.",
    year: "2026",
    details: "YouTube Drawing Walkthrough"
  }
];

// Complete array of filenames representing your 150 pencil sketches
const UPLOADED_SKETCHES = [
  "IMG_20200403_131736_523.jpg",
  "IMG_20200405_101437_320.jpg",
  "IMG_20200405_192309_208.jpg",
  "IMG_20200406_205256_184.jpg",
  "IMG_20200407_200757_923.jpg",
  "IMG_20200412_111803_610.jpg",
  "IMG_20200413_185403_450.jpg",
  "IMG_20200415_173918_602.jpg",
  "IMG_20200418_173134_534.jpg",
  "IMG_20200419_200018.jpg",
  "IMG_20200422_120405_341.jpg",
  "IMG_20200423_105013_833.jpg",
  "IMG_20200423_195409_196.jpg",
  "IMG_20200426_205602_270.jpg",
  "IMG_20200428_164930_957.jpg",
  "IMG_20200429_223243_237.jpg",
  "IMG_20200502_215748_034.jpg",
  "IMG_20200504_123705_490.jpg",
  "IMG_20200505_213608_148.jpg",
  "IMG_20200507_194420_972.jpg",
  "IMG_20200511_162420_262.jpg",
  "IMG_20200517_233610_822.jpg",
  "IMG_20200520_222843_381.jpg",
  "IMG_20200521_220553_103.jpg",
  "IMG_20200522_224201_968.jpg",
  "IMG_20200526_232233_201.jpg",
  "IMG_20200529_221648_304.jpg",
  "IMG_20200602_141813_621.jpg",
  "IMG_20200605_235753_949.jpg",
  "IMG_20200609_132136_701.jpg",
  "IMG_20200614_232407_495.jpg",
  "IMG_20200619_125337_912.jpg",
  "IMG_20200621_122145_519.jpg",
  "IMG_20200623_202538_201.jpg",
  "IMG_20200629_222758_939.jpg",
  "IMG_20200629_234019_172.jpg",
  "IMG_20200703_193041_831.jpg",
  "IMG_20200705_230921_786.jpg",
  "IMG_20200711_192155_730.jpg",
  "IMG_20200717_213334_411.jpg",
  "IMG_20200723_235521_926.jpg",
  "IMG_20200728_231900_724.jpg",
  "IMG_20200803_231243_967.jpg",
  "IMG_20200803_231243_968.jpg",
  "IMG_20200803_231243_969.jpg",
  "IMG_20200808_130209_194.jpg",
  "IMG_20200809_195514_641.jpg",
  "IMG_20200809_195514_645.jpg",
  "IMG_20200811_215907_770.jpg",
  "IMG_20200814_195027_429.jpg",
  "IMG_20200819_214639_150.jpg",
  "IMG_20200822_113417_274.jpg",
  "IMG_20200827_213028_047.jpg",
  "IMG_20200907_214248_323.jpg",
  "IMG_20200912_222219_179.jpg",
  "IMG_20200920_193117_170.jpg",
  "IMG_20201006_222636_299.jpg",
  "IMG_20201011_221242_169.jpg",
  "IMG_20201018_182537_992.jpg",
  "IMG_20201030_054315_401.jpg",
  "IMG_20201101_171713_483.jpg",
  "IMG_20201114_171934_377.jpg",
  "IMG_20201124_140419_174.jpg",
  "IMG_20201127_074450_148.jpg",
  "IMG_20201205_155042_626.jpg",
  "IMG_20201209_135843_042.jpg",
  "IMG_20201214_111935_647.jpg",
  "IMG_20201219_212436_421.jpg",
  "IMG_20201222_141035_825.jpg",
  "IMG_20201226_140047_824.jpg",
  "IMG_20201230_214745_702.jpg",
  "IMG_20210112_160728_939.jpg",
  "IMG_20210124_220151_157.jpg",
  "IMG_20210126_201038_554.jpg",
  "IMG_20210129_175329_839.jpg",
  "IMG_20210222_133621_004.jpg",
  "IMG_20210302_211359_142.jpg",
  "IMG_20210307_052736_152.jpg",
  "IMG_20210313_133824_150.jpg",
  "IMG_20210319_220944_409.jpg",
  "IMG_20210323_060748_156.jpg",
  "IMG_20210328_045651_297.jpg",
  "IMG_20210411_211644_350.jpg",
  "IMG_20210417_203218_879.jpg",
  "IMG_20210425_104133_700.jpg",
  "IMG_20210504_141103_888.jpg",
  "IMG_20210514_175754_505.jpg",
  "IMG_20210519_202643_113.jpg",
  "IMG_20210604_121325_482.jpg",
  "IMG_20210606_204928_575.jpg",
  "IMG_20210610_215413_889.jpg",
  "IMG_20210618_194139_183.jpg",
  "IMG_20210621_210753_903.jpg",
  "IMG_20210705_231217_798.jpg",
  "IMG_20210710_234159_047.jpg",
  "IMG_20210721_125245_928.jpg",
  "IMG_20210728_142626_774.jpg",
  "IMG_20210730_220003_192.jpg",
  "IMG_20210805_200501_627.jpg",
  "IMG_20210807_222809_998.jpg",
  "IMG_20210815_132955_871.jpg",
  "IMG_20210820_145132_340.jpg",
  "IMG_20210825_193120_054.webp",
  "IMG_20210903_085527_870.jpg",
  "IMG_20210908_194204_897.webp",
  "IMG_20210925_080439_269.webp",
  "IMG_20210929_211011_216.webp",
  "IMG_20211013_062443_132.jpg",
  "IMG_20211023_082230_291.jpg",
  "IMG_20211029_055152_490.jpg",
  "IMG_20211127_061609_936.webp",
  "IMG_20211207_060421_909.webp",
  "IMG_20211215_075601_354.webp",
  "IMG_20220118_081532_424.jpg",
  "IMG_20220201_133506_337.jpg",
  "IMG_20220306_211129_039.jpg",
  "IMG_20220410_194854_504.jpg",
  "IMG_20220416_090731_027.jpg",
  "IMG_20220502_184351_050.jpg",
  "IMG_20220512_075752_145.jpg",
  "IMG_20220609_191423_598.jpg",
  "IMG_20220623_064349_591.jpg",
  "IMG_20220629_212235_445.jpg",
  "IMG_20220714_104519_634.jpg",
  "IMG_20220807_214102_860.jpg",
  "IMG_20220819_205559_334.jpg",
  "IMG_20221007_214114_841.jpg",
  "IMG_20221101_184349_671.jpg",
  "IMG_20221102_212035_375.jpg",
  "IMG_20221104_225507_187.jpg",
  "IMG_20221127_183721_996.jpg",
  "IMG_20221130_212903_502.jpg",
  "IMG_20221204_170128_356.jpg",
  "IMG_20221218_170531_639.jpg",
  "IMG_20230108_141835_267.jpg",
  "IMG_20230115_203156_844.jpg",
  "IMG_20230129_113724_491.jpg",
  "IMG_20230208_221100_793.jpg",
  "IMG_20230212_183247_159.jpg",
  "IMG_20230224_072746_794.jpg",
  "IMG_20230319_162300_552.jpg",
  "IMG_20230325_073035_514.jpg",
  "IMG_20230507_075651_254.jpg",
  "IMG_20230604_093203_663.jpg",
  "IMG_20230718_080413_713.jpg",
  "IMG_20230807_190036_785.jpg",
  "IMG_20231023_080525_870.jpg",
  "KRATOS.jpg",
  "TOM HOLLAND.jpg",
  "TOM HW.jpg"
];

// Dynamically generate all 150 pencil sketches from the uploaded file list!
export function getAllSketches(): PortfolioItem[] {
  return UPLOADED_SKETCHES.map((filename, index) => {
    // Generate beautiful descriptive titles based on content or serial sketch index
    let title = `Pencil Sketch — Series No. ${(index + 1).toString().padStart(3, "0")}`;
    let year = "2024";

    // Detect year from standard filename prefixes
    if (filename.startsWith("IMG_2020")) {
      year = "2020";
    } else if (filename.startsWith("IMG_2021")) {
      year = "2021";
    } else if (filename.startsWith("IMG_2022")) {
      year = "2022";
    } else if (filename.startsWith("IMG_2023")) {
      year = "2023";
    }

    // Special custom titles for high-profile master portrait drawings
    if (filename === "KRATOS.jpg") {
      title = "Kratos Realism Portrait";
      year = "2025";
    } else if (filename === "TOM HOLLAND.jpg") {
      title = "Tom Holland Portrait Sketch";
      year = "2025";
    } else if (filename === "TOM HW.jpg") {
      title = "Tom Hardy Portrait Study";
      year = "2025";
    } else if (filename === "IMG_20231023_080525_870.jpg") {
      title = "High-Fidelity Realism Portrait 01";
      year = "2023";
    }

    return {
      id: `sketch-${index + 1}`,
      title,
      category: "sketch",
      imageUrl: `/assets-art/PENCIL SKETCH/${filename}`,
      description: `A fine, high-realism traditional hand-drawn graphite pencil portrait, showcasing sophisticated shading, light dynamics, and fine textured details.`,
      year,
      details: "Premium A3 Fine Grain Paper — Graphite & Charcoal Pencils"
    };
  });
}

