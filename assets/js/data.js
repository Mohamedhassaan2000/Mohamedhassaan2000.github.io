// All site content lives here. Edit this file to update the portfolio.

window.PROFILE = {
  name: "Mohamed Hassaan",
  fullName: "Mohamed Hassaan Ahmed",
  title: "Architectural Designer", // keep in line with the CV
  location: "Cairo, Egypt",
  phone: "+20 114 014 8577",
  // first message typed for the visitor when they press "Get in Touch" (opens WhatsApp)
  whatsappText: "Hi Mohamed, I saw your portfolio and would like to get in touch.",
  email: "hassaanm799@gmail.com",
  linkedin: "https://www.linkedin.com/in/mohamed-hassaan-ahmed-5318362a9",
  // Behance profile link — the Behance tile in Contact stays hidden while this is empty
  behance: "https://www.behance.net/mohamedhassaan9",
  photo: "assets/img/me.jpg?v=8",
  cv: "assets/cv/Mohamed-Hassaan-CV.pdf?v=6",
  // page images shown by the in-site "View CV" viewer (regenerate when the CV PDF changes)
  cvPages: ["assets/cv/pages/cv-1.jpg?v=6"],
  status: "Open to full-time roles",
  // About section on the home page (<em> = highlighted words)
  // About section: one lead sentence, then the rest as short paragraphs (<p> per paragraph)
  aboutLead: "I’m Mohamed Hassaan, an architectural engineer from Assiut University.",
  aboutMe:
    "<p>Architectural Designer and Technical Office Engineer at <em>DOSOR STUDIO</em> — design, 3D visualization and working drawings.</p>",
  now: "DOSOR STUDIO, since 2026",
  education: "B.Arch, Assiut University, 2024",
  intro:
    "From concept and renders to working drawings and details.",
  about:
    "B.Arch graduate (Assiut University, Very Good with Honors) with hands-on office experience in <em>design development</em>, <em>working drawings</em> and <em>3D visualization</em>. I care about how a design idea survives the trip to site: coordinated drawings, clear details and outputs that match execution requirements.",
  experience: [
    {
      when: "Jan 2026 — Now",
      title: "Architectural Designer & Technical Office Engineer — DOSOR STUDIO",
      text: "Architectural design office. Working on both sides of the studio: design development and visualization, and technical documentation — working drawings, details and drawing coordination — for large-scale projects in Egypt, KSA and Oman."
    },
    { when: "Dec 2025", title: "Military Service", text: "Completed." },
    {
      when: "2019 — 2024",
      title: "Bachelor of Architecture (B.Arch.)",
      text: "Faculty of Fine Arts, Assiut University — Very Good with Honors."
    }
  ],
  // Expertise list on the home page (img = shown on hover)
  expertise: [
    { title: "Architectural Design", text: "Concept, massing and design development", img: "assets/img/projects/agyad/26.jpg" },
    { title: "Working Drawings", text: "Plans, blow-up elevations, details, schedules", img: "assets/img/projects/kix/01.jpg" },
    { title: "Interior Design", text: "Interior layouts and enhancement studies", img: "assets/img/projects/fitness-time/01.jpg" },
    { title: "3D Visualization", text: "Modeling and architectural rendering", img: "assets/img/projects/airshow/01.jpg" },
    { title: "Landscape Design", text: "Courtyards, open spaces and street furniture", img: "assets/img/projects/rehab-center/09.jpg" }
  ],
  tools: ["SketchUp", "AutoCAD", "D5 Render", "Lumion", "Photoshop", "Revit (basic)"],
  // "Software I use" belt on the home page.
  // logo = file in assets/img/logos (without .svg); programs with no logo file use mark: "D5" / "ai" / "office"
  software: [
    { name: "AutoCAD", logo: "autocad", color: "#e51050" },
    { name: "SketchUp", logo: "sketchup", color: "#1a73c8" },
    { name: "Revit", note: "Basic", logo: "autodeskrevit", color: "#186bff" },
    { name: "D5 Render", mark: "D5", color: "#7b61ff" },
    { name: "Lumion", mark: "Lu", color: "#2aa79b" },
    { name: "Photoshop", logo: "adobephotoshop", color: "#31a8ff" },
    { name: "AI Rendering", mark: "ai", color: "#d16ba5" },
    { name: "Microsoft Office", mark: "office", color: "#e8590c" }
  ],
  // Expertise cards on the home page — only the titles are shown; the item lists keep the CV wording.
  // The "Digital Tools" group is shown as the software belt instead (see software above).
  skillGroups: [
    { title: "Architectural Design", icon: "home", items: ["Architectural Design Development", "Design Analysis & Concept Development", "Landscape Design & Development", "Interior Design Development"] },
    { title: "Technical Documentation", icon: "doc", items: ["Architectural Working Drawings", "Interior Elevations & Details", "Architectural Plans & Elevations", "Drawing Coordination"] },
    { title: "3D Visualization", icon: "cube", items: ["3D Modeling", "Visualization & Rendering", "AI-Assisted Visualization", "Design Presentation"] },
    { title: "Digital Tools", icon: "monitor", items: ["AutoCAD", "SketchUp", "D5 Render", "Lumion", "Adobe Photoshop", "Revit — Basic", "AI Rendering Tools", "Microsoft Office"] }
  ],
  featured: "ftx", // project shown in the small hero card (Agyad already leads Selected Works)
  languages: ["Arabic — Native", "English"],
  // Full-screen images rotating behind the hero title
  hero: [
    "assets/img/projects/agyad/01.jpg",
    "assets/img/projects/airshow/01.jpg",
    "assets/img/projects/rehab-center/01.jpg"
  ]
};

// assets/img/projects/<slug>/01.jpg … NN.jpg  (01 is the cover)
// Bump IMG_V whenever project images are replaced, so browsers drop their cached copies.
const IMG_V = "7";
const img = (slug, n) => `assets/img/projects/${slug}/${String(n).padStart(2, "0")}.jpg?v=${IMG_V}`;
const imgs = (slug, n) => Array.from({ length: n }, (_, i) => img(slug, i + 1));

/*
  category : "design" | "technical" | "academic"   (filter on the home page)
  tags     : disciplines shown on the card and the project page
  concept  : the design idea (paragraph)
  decisions: key design decisions (optional list, shown under the design idea)
  stages   : work phases, in order — add  mine: true  to the phases you worked on
  roleLine : your role in ONE sentence (top "At a glance" card)
  stage    : project stages you took part in, e.g. ["Concept", "Design Development"]
  team     : e.g. "Individual" or "DOSOR STUDIO design team"
  hidden   : true to keep a project in this file without showing it on the site
  cover    : optional — the image used as the cover (defaults to the first image)
  software : tools YOU used on this project
  role     : "What I did" — 3 to 5 lines, each starting with a verb
  work     : YOUR sheets, as [image number, caption] — shown under "My work".
             Images not listed here appear under "Project context" (team work).
*/
const work = (slug, list) => list.map(([n, caption]) => ({ src: img(slug, n), caption }));
const PROJECTS = [
  {
    slug: "agyad",
    category: "design",
    title: "Agyad Al Masafi",
    tags: ["Concept & Massing Design", "Landscape & Public Realm", "Architectural Design", "Landscape"], // first two show on the card
    type: "High-rise mixed-use towers",
    location: "Makkah, KSA",
    year: "2026",
    summary: "A cluster of towers facing the Haram and the Clock Tower — built on the massing option I designed.",
    concept: "Slender towers on a terraced podium, stepping in height to frame views toward the Haram.",
    decisions: [
      "Seven massing alternatives were developed by the team — one per designer — for the client presentation",
      "Option 6, which I designed, was the one the client selected",
      "The final design keeps its idea: slender towers on a flowing, terraced podium",
      "Each option was tested against the skyline and the view corridors toward the Haram and the Clock Tower",
      "The public realm — landscape, signage and lighting — shares one design language with the façades"
    ],
    stages: [
      { title: "Massing alternatives", text: "Seven planning and massing options tested against skyline and Haram views — option 6 was mine and was selected.", mine: true },
      { title: "Site & façade logic", text: "Master site plan, façade design principles and material distribution." },
      { title: "Exterior design", text: "Day, sunset and night renders of towers, podium and plazas." },
      { title: "Public realm", text: "Landscape, street furniture, signage, light poles and lighting units.", mine: true }
    ],
    roleLine: "Designed the massing idea the client selected, then the landscape and its elements: seating, signage and lighting.",
    stage: ["Concept", "Design Development"],
    team: "DOSOR STUDIO design team — each designer developed one massing option",
    software: ["SketchUp"],
    role: [
      "Designed massing option 6 — selected by the client",
      "Designed the landscape and plazas",
      "Designed the landscape elements: seating units, signage and lighting"
    ],
    images: [44, 45, 1, 13, 14, 15, 21, 17, 19, 20, 51, 53, 55, 26, 28, 30, 32, 34, 37].map(n => img("agyad", n)), // his own sheets, plus 01: the finished project
    cover: img("agyad", 1),
    // 44–45 option 6 · 13–21 landscape · 51–55 seating · 26–34 signage. Removed sheets are kept in _old-agyad
    work: work("agyad", [
      [44, "Option 6 — the towers against the Clock Tower (selected by the client)"],
      [45, "Option 6 — massing model on the site"],
      [1, "The final project — developed by the team from option 6"],
      [13, "Hotel forecourt — fountains and planting"],
      [14, "Hotel entrance plaza"],
      [15, "Shaded walkway toward the Clock Tower"],
      [21, "Podium gardens — aerial view"],
      [17, "Central plaza at night"],
      [19, "Street-level landscape at night"],
      [20, "Landscaped plazas at night"],
      [51, "Seating unit 1 — plan, elevations and materials"],
      [53, "Seating unit 2 — plan, elevations and materials"],
      [55, "Seating unit 3 — plan, elevations and materials"],
      [26, "Signage — the wayfinding sign family"],
      [28, "Wayfinding sign 1 — plan, elevations and materials"],
      [30, "Wayfinding sign 2 — plan, elevations and materials"],
      [32, "Wayfinding sign 3 — plan, elevations and materials"],
      [34, "Wayfinding sign 4 — plan, elevations and materials"],
      [37, "Lighting — the family of poles and lighting units"]
    ])
  },
  {
    slug: "airshow",
    category: "design",
    title: "El Alamein International Airshow",
    tags: ["Landscape Design", "Promenade"], // your part, shown on the card
    type: "Exhibition & aviation hub",
    location: "El Alamein, Egypt",
    year: "",
    summary: "Egypt's international airshow hub — I designed the landscape and the promenade.",
    concept: "An aviation gateway: an arrival plaza and a central drum lead into a light-filled exhibition hall, wrapped by a landscaped promenade.",
    stages: [
      { title: "Zoning & site layout", text: "Concept zoning diagram, site layout and visitor flows." },
      { title: "Floor plans", text: "Ground and mezzanine floor plans with area schedules." },
      { title: "Massing & systems", text: "Evolution of the massing, anatomy of the form and integrated building systems." },
      { title: "Exterior & landscape", text: "Arrival, aerial and promenade views; landscape and welcome-visitor areas.", mine: true },
      { title: "Interiors", text: "Registration hall, presidential stand, welcome hall, atrium and exhibition levels." },
      { title: "Sections & presidential route", text: "Architectural sections through the halls and the VIP sequence." }
    ],
    roleLine: "Landscape and promenade design, and 3D modeling of the surrounding buildings.",
    stage: ["Design Development"],
    team: "DOSOR STUDIO design team",
    software: ["SketchUp"],
    role: [
      "Designed the landscape and the promenade",
      "Modeled the surrounding buildings in 3D"
    ],
    cover: img("airshow", 14), // ceremonial entrance
    images: [14, 1, 3, 18, 9, 16, 55, 2, 11, 15, 29, 30, 22, 25, 26, 27, 28, 23, 24, 13, 10, 17, 53, 54].map(n => img("airshow", n)),
    // AIRSHOW-503 · image numbers refer to assets/img/projects/airshow/NN.jpg
    work: work("airshow", [
      [14, "Ceremonial entrance — arches, palms and flags"],
      [1, "Arrival plaza — fountain and planting"],
      [3, "Ceremonial entrance"],
      [9, "Front landscape — plaza, gardens and shaded parking"],
      [18, "Entrance plaza — aerial view"],
      [16, "Front landscape and parking"],
      [55, "Arrival plaza at night"],
      [2, "Site lighting at night"],
      [11, "The site from the airfield"],
      [15, "Landscape — aerial view"],
      [29, "Landscape zoning and promenade"],
      [30, "Landscape — visitor welcome areas"],
      [22, "The back promenade"],
      [25, "Promenade"],
      [26, "Promenade"],
      [27, "Promenade"],
      [28, "Promenade — views along the route"],
      [23, "Surrounding buildings — 3D model"],
      [24, "Surrounding buildings — night"],
      [13, "Site model — landscape and surrounding buildings"],
      [10, "Aerial perspective"],
      [17, "Aerial view"],
      [53, "Aerial view"],
      [54, "Aerial view from the airfield"]
    ])
  },
  {
    slug: "airshow-vip",
    category: "design",
    title: "Airshow VIP Restaurant",
    tags: ["Interior Design", "3D Visualization"], // your part, shown on the card
    type: "Restaurant interior",
    location: "El Alamein, Egypt",
    year: "",
    summary: "The interior of the VIP restaurant at Egypt's international airshow.",
    concept: "A double-height hall under a dome skylight, in warm stone, timber and marble.",
    stages: [
      { title: "Dining hall", text: "Ground-floor dining under the dome skylight.", mine: true },
      { title: "Mezzanine", text: "VIP lounge overlooking the hall.", mine: true },
      { title: "Entrance & lounge", text: "Lobby, lounge and spiral stair.", mine: true }
    ],
    roleLine: "Designed the interior of the VIP restaurant.",
    stage: ["Interior Design"],
    team: "DOSOR STUDIO",
    software: ["SketchUp", "AI Rendering"],
    role: [
      "Designed the restaurant interior: dining hall, mezzanine and lounge",
      "Set the materials: stone, timber and marble",
      "Modeled in SketchUp and rendered with AI"
    ],
    cover: img("airshow-vip", 5), // lounge by the spiral stair
    images: imgs("airshow-vip", 10),
    // images follow the file numbers 101 (1) … 101 (10)
    work: work("airshow-vip", [
      [1, "Dining hall under the dome skylight"],
      [2, "Double-height dining hall"],
      [3, "Dining hall — mezzanine and tall windows"],
      [4, "Dining area — marble inlay floor"],
      [5, "Lounge by the spiral stair"],
      [6, "Lounge and spiral stair"],
      [7, "Main axis toward the entrance"],
      [8, "Dining hall — timber and stone wall"],
      [9, "View from the mezzanine"],
      [10, "Mezzanine — VIP lounge"]
    ])
  },
  {
    slug: "airshow-offices",
    category: "design",
    title: "Airshow Offices",
    tags: ["Interior Design", "3D Visualization"], // your part, shown on the card
    type: "Office interiors",
    location: "El Alamein, Egypt",
    year: "",
    summary: "Two offices at Egypt's international airshow: a commander's office and an officer's office.",
    concept: "One material language for both rooms: warm timber, stone and tan leather.",
    stages: [
      { title: "Commander's office", text: "Desk, lounge, display wall and rough stone feature wall.", mine: true },
      { title: "Officer's office", text: "Desk, meeting table, library and timber wall.", mine: true }
    ],
    roleLine: "Designed the interiors of the two offices.",
    stage: ["Interior Design"],
    team: "Individual design — DOSOR STUDIO",
    software: ["AutoCAD", "SketchUp", "AI Rendering"],
    role: [
      "Designed the commander's office and the officer's office",
      "Set the materials: timber, stone and leather",
      "Modeled in SketchUp and rendered with AI"
    ],
    images: imgs("airshow-offices", 7),
    cover: img("airshow-offices", 4),
    // 01-04: commander's office · 05-07: officer's office (file-number order)
    work: work("airshow-offices", [
      [1, "Commander's office — desk and stone feature wall"],
      [2, "Commander's office — lounge from the desk"],
      [3, "Commander's office — timber wall and lounge"],
      [4, "Commander's office — display wall"],
      [5, "Officer's office — desk and timber wall"],
      [6, "Officer's office — desk, library and meeting table"],
      [7, "Officer's office — view toward the windows"]
    ])
  },
  {
    slug: "sohag-villa",
    category: "design",
    title: "New Sohag Villa",
    tags: ["Architectural Design", "Floor Plans", "Façade Design"], // first two show on the card
    type: "Classic residential villa",
    location: "New Sohag, Egypt",
    year: "2026",
    summary: "A classic villa I designed, from the floor plans to the façades.",
    concept: "Corinthian columns, arched balconies and warm cream stone, with a full-height glazed stair.",
    stages: [
      { title: "Floor plans", text: "Basement, ground, upper floors and roof.", mine: true },
      { title: "Façades", text: "Classic façades, entrance and boundary wall.", mine: true }
    ],
    roleLine: "Designed the villa: floor plans and classic façades.",
    stage: ["Concept", "Design Development"],
    team: "Individual — NASAQ STUDIO",
    software: ["AutoCAD", "SketchUp", "AI Rendering"],
    role: [
      "Planned the floors around the main stair and elevator core",
      "Designed the classic façades",
      "Designed the entrance, gates and boundary wall"
    ],
    images: imgs("sohag-villa", 9),
    // 01-04: renders · 05-09: floor plans
    work: work("sohag-villa", [
      [1, "Main façade — front perspective"],
      [2, "Main façade — street perspective"],
      [3, "Entrance and boundary wall"],
      [4, "Side perspective"],
      [5, "Basement plan"],
      [6, "Ground floor plan"],
      [7, "First floor plan"],
      [8, "Second floor plan"],
      [9, "Roof floor plan"]
    ])
  },
  {
    slug: "eltawhed",
    category: "design",
    title: "Eltawhed Admin Building",
    tags: ["Façade Design", "Interior Design"], // your part, shown on the card
    type: "Factory administration building",
    location: "Sadat City, Egypt",
    year: "",
    summary: "The administration building of an industrial detergents factory: façades and prayer room.",
    concept: "The brand's blue against raw concrete, with a white perforated screen.",
    stages: [
      { title: "Façades", text: "Street façade, boundary wall, gates and signage.", mine: true },
      { title: "Prayer room", text: "Timber walls, patterned mihrab and carved calligraphy.", mine: true }
    ],
    roleLine: "Designed the façades and the prayer room interior.",
    stage: ["Design Development"],
    team: "Individual — NASAQ STUDIO",
    software: ["AutoCAD", "SketchUp", "AI Rendering"],
    role: [
      "Designed the façades and the boundary wall",
      "Designed the prayer room interior"
    ],
    images: imgs("eltawhed", 7),
    // 01-03: façades · 04-07: prayer room
    work: work("eltawhed", [
      [1, "Main façade"],
      [2, "Street view — factory gate"],
      [3, "Main façade — street life"],
      [4, "Prayer room — mihrab wall"],
      [5, "Prayer room — mihrab and timber wall"],
      [6, "Prayer room — entrance wall"],
      [7, "Prayer room — carpet and patterned screen"]
    ])
  },
  {
    slug: "abraj-khaznah",
    category: "design",
    title: "Abraj Khaznah",
    tags: ["3D Modeling & Façade Skins", "Façade Studies", "Visualization"], // your part, shown on the card
    type: "High-rise residential towers",
    location: "Makkah, KSA",
    year: "",
    summary: "Residential towers with a classical, layered façade language.",
    concept: "Residential towers around a central boulevard, with an arcaded base, rhythmic shaft and crowned top.",
    stages: [
      { title: "Massing", text: "Master layout and tower massing." },
      { title: "Façade & materials", text: "Façade layers, design vocabulary, lighting and material distribution.", mine: true },
      { title: "Visualization", text: "Aerial, street-level, day and night renders — built on the 3D model.", mine: true },
      { title: "Public realm", text: "Wayfinding signage and street furniture details." }
    ],
    roleLine: "3D modeling of the buildings and façade skins (with two teammates), and façade studies.",
    stage: ["Visualization"],
    team: "DOSOR STUDIO — modeling by a team of three",
    software: ["SketchUp"],
    role: [
      "Modeled the buildings and façade skins in 3D (team of three)",
      "Prepared the façade layers and design vocabulary studies",
      "Studied façade lighting and signage locations"
    ],
    images: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 16, 17, 18, 19].map(n => img("abraj-khaznah", n)),
    // 01–13: renders (team) · 16–19: my studies
    work: work("abraj-khaznah", [
      [16, "Façade layers analysis"],
      [17, "Façade design vocabulary — rawasheen, podium arcades, gates and entrances"],
      [18, "Lighting distribution study on the façades"],
      [19, "Signage types on the buildings"]
    ])
  },
  {
    slug: "fitness-time",
    category: "design",
    title: "Fitness Time — Al Aared",
    tags: ["Interior Design", "Gym Area"], // first two show on the card
    type: "Fitness club interior",
    location: "KSA",
    year: "",
    summary: "Interior enhancement of a full-scale fitness club — I designed the gym area.",
    concept: "A brand-led interior: dark surfaces, red accents and linear lighting.",
    decisions: [
      "One brand language across the gym: dark walls, red bands and the FT mark",
      "Linear and grid lighting in the ceiling to give each training zone its own rhythm",
      "A BOX12 feature wall with lit graphics for the boxing zone",
      "Turf flooring for the functional training areas",
      "A running track along the edge of the gym, under a skylight"
    ],
    stages: [
      { title: "Arrival", text: "Main reception, entrance and lounge." },
      { title: "Gym area", text: "PT desk, boxing, cardio, strength and running track.", mine: true },
      { title: "Studios", text: "Pilates, spinning and GX studio." },
      { title: "Wet areas", text: "Pool and lockers." }
    ],
    roleLine: "Designed the interior of the gym area — PT desk, boxing, cardio, strength and running track.",
    stage: ["Design"],
    team: "DOSOR STUDIO design team — other areas by teammates",
    software: ["SketchUp", "D5 Render"],
    role: [
      "Designed the gym area: PT desk, boxing, cardio, strength and running track",
      "Set the lighting, materials and graphics",
      "Modeled in SketchUp, rendered in D5 Render"
    ],
    images: imgs("fitness-time", 14),
    // 01–14: gym area (mine) — the team sheets are kept in _old-fitness-time
    work: work("fitness-time", [
      [1, "PT desk — gym reception"],
      [2, "PT desk and gym entrance"],
      [3, "PT desk — view into the gym"],
      [4, "Boxing zone"],
      [5, "Boxing zone — BOX12 feature wall"],
      [6, "Boxing zone — general view"],
      [7, "Cardio and functional training"],
      [8, "Functional training on turf"],
      [9, "Functional training on turf"],
      [10, "Cardio — bikes"],
      [11, "Cardio — treadmills and ellipticals"],
      [12, "Pure strength zone"],
      [13, "Running track"],
      [14, "Running track under the skylight"]
    ])
  },
  {
    slug: "ftx",
    category: "design",
    title: "FT", // renamed from FTX; the slug and image folder keep the old name
    tags: ["Façade Design", "Client-approved Design", "3D Visualization"], // first two show on the card
    type: "Gym façade design",
    location: "KSA",
    year: "",
    summary: "A gym façade I designed and the client approved — after four earlier options of mine.",
    concept: "Stepped volumes and perforated screens in a warm sandy-orange finish.",
    decisions: [
      "Approved design — stepped vertical volumes that create depth and rhythm along the street",
      "Patterned perforated screens between the volumes for texture, shading and a strong visual identity",
      "A warm sandy-orange palette against dark glazing and a dark base",
      "Solid & void study to balance the masses against the openings",
      "Lighting study: warm grazing light that picks out the folds and screens at night",
      "After approval: four colour options and three material variations sent for the client's choice",
      "Earlier round — option 1: perforated white screens with a red, flowing canopy over the entrance",
      "Earlier round — option 3: red and black vertical panels with large-scale branding",
      "Earlier round — option 4: alternating red and black bands that wrap the whole building",
      "Earlier round — option 5: a pixelated, checkerboard skin of red and black panels"
    ],
    stages: [
      { title: "First round", text: "Six façade options — 1, 3, 4 and 5 by me.", mine: true },
      { title: "New design", text: "Dynamic perforated façade — approved by the client.", mine: true },
      { title: "Façade studies", text: "Solid & void and lighting studies.", mine: true },
      { title: "Colour & material", text: "Four colour options and three material variations.", mine: true }
    ],
    roleLine: "Designed the client-approved façade, and 4 of the 6 options in the first round.",
    stage: ["Concept", "Design development"],
    team: "DOSOR STUDIO design team",
    software: ["SketchUp", "AI Rendering"],
    role: [
      "Designed the client-approved façade",
      "Developed 4 colour options and 3 material variations",
      "Designed 4 of the 6 first-round options"
    ],
    images: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45].map(n => img("ftx", n)),
    cover: img("ftx", 36), // approved design — corner view
    // 01: option 4 · 02–20: options 1, 3, 4, 5 (mine) · 35–45: approved design (mine)
    // splits "My work" under separate headings; `from` is the position in the list below
    groups: [
      { from: 0, tag: "Approved", ok: true, title: "Approved design", text: "The façade the client approved, with its colour and material options." },
      { from: 11, tag: "Not approved", title: "Earlier options", text: "First-round proposals. The client did not choose these." }
    ],
    work: work("ftx", [
      [36, "Approved design — corner view"],
      [37, "Approved design — street elevation"],
      [38, "Approved design — side view"],
      [39, "Approved design — night view"],
      [35, "Approved design — design concept and façade layers"],
      [40, "Approved design — solid & void and lighting studies"],
      [41, "Colour option 1"],
      [42, "Colour option 2"],
      [43, "Colour option 3"],
      [44, "Colour option 4"],
      [45, "Material variations"],
      [2, "Option 1 — street view"],
      [3, "Option 1 — front view"],
      [4, "Option 1 — corner view"],
      [5, "Option 1 — night view"],
      [6, "Option 1 — design concept"],
      [7, "Option 3 — corner view"],
      [8, "Option 3 — front view"],
      [9, "Option 3 — street view"],
      [10, "Option 3 — night view"],
      [11, "Option 3 — design concept"],
      [1, "Option 4 — front view"],
      [12, "Option 4 — corner view"],
      [13, "Option 4 — street view"],
      [14, "Option 4 — night view"],
      [15, "Option 4 — design concept"],
      [16, "Option 5 — corner view"],
      [17, "Option 5 — front view"],
      [18, "Option 5 — street view"],
      [19, "Option 5 — night view"],
      [20, "Option 5 — design concept"]
    ])
  },
  {
    slug: "kix",
    category: "technical",
    title: "KIX Futsal Complex",
    tags: ["Working Drawings", "Elevations & Counter Details"], // your part, shown on the card
    type: "Interior working drawings",
    location: "KSA",
    year: "",
    summary: "Interior working drawings for a futsal complex.",
    concept: "Turning the interior design into buildable drawings.",
    stages: [
      { title: "Plans", text: "Floor, ceiling and finishes plans." },
      { title: "Blow-up elevations", text: "Room-by-room interior elevations — reception and speed lap by me.", mine: true },
      { title: "Stadium & courts", text: "Stadium and court elevations and sections." },
      { title: "Details & schedules", text: "Reception counters, joinery, wall details and door schedules — the counter details by me.", mine: true }
    ],
    roleLine: "Prepared the interior elevations of the reception and the speed lap, and the counter details.",
    stage: ["Working Drawings"],
    team: "DOSOR STUDIO technical team — other zones by teammates",
    software: ["AutoCAD"],
    role: [
      "Interior elevations — reception (3 sheets) and speed lap (17 sheets)",
      "Details of the reception, juice bar and speed lap counters"
    ],
    images: imgs("kix", 33),
    cover: img("kix", 2), // reception elevations, sheet 1
    // 01: cover (speed lap sheet 10) · 02–04 reception · 05–20 speed lap · 29–33 counter details — all mine · 21–28 other zones (team)
    work: work("kix", [
      [2, "Reception — interior elevations, sheet 1"],
      [3, "Reception — interior elevations, sheet 2"],
      [4, "Reception — interior elevations, sheet 3"],
      [5, "Speed lap — interior elevations, sheet 1"],
      [6, "Speed lap — interior elevations, sheet 2"],
      [7, "Speed lap — interior elevations, sheet 3"],
      [8, "Speed lap — interior elevations, sheet 4"],
      [9, "Speed lap — interior elevations, sheet 5"],
      [10, "Speed lap — interior elevations, sheet 6"],
      [11, "Speed lap — interior elevations, sheet 7"],
      [12, "Speed lap — interior elevations, sheet 8"],
      [13, "Speed lap — interior elevations, sheet 9"],
      [1, "Speed lap — interior elevations, sheet 10"],
      [14, "Speed lap — interior elevations, sheet 11"],
      [15, "Speed lap — interior elevations, sheet 12"],
      [16, "Speed lap — interior elevations, sheet 13"],
      [17, "Speed lap — interior elevations, sheet 14"],
      [18, "Speed lap — interior elevations, sheet 15"],
      [19, "Speed lap — interior elevations, sheet 16"],
      [20, "Speed lap — interior elevations, sheet 17"],
      [29, "Reception desk — counter elevations and detail (ID-404)"],
      [30, "Reception desk — counter sections (ID-405)"],
      [31, "Juice bar — café counter elevations and detail (ID-406)"],
      [32, "Juice bar — café counter elevations, section and detail (ID-407)"],
      [33, "Speed lap reception — counter elevations and section (ID-408)"]
    ])
  },
  {
    slug: "faisal-gym",
    category: "technical",
    title: "Mr. Faisal Gym",
    tags: ["Working Drawings", "Interior Elevations"], // your part, shown on the card
    type: "Interior working drawings",
    location: "Riyadh, KSA",
    year: "",
    summary: "Interior working drawings for a private gym.",
    concept: "A full interior set for pricing and construction.",
    stages: [
      { title: "General", text: "Cover sheet, drawing list and general notes." },
      { title: "Plans", text: "Builder, flooring, ceiling, electrical and lighting plans." },
      { title: "Elevations", text: "Corridor, room and gym interior elevations — drafted by me.", mine: true },
      { title: "Details", text: "Joinery, general details and doors." }
    ],
    roleLine: "Drafted the interior elevations in AutoCAD — technical drawings, not the interior design.",
    stage: ["Working Drawings"],
    team: "DOSOR STUDIO technical team — plans and details by teammates",
    software: ["AutoCAD"],
    role: [
      "Drafted the interior elevation sheets in AutoCAD (ID-201 to ID-210)",
      "Worked with the technical office at DOSOR STUDIO; the interior design is by others"
    ],
    images: imgs("faisal-gym", 17),
    // 01–10: interior elevations (mine) · 11–17: cover, plans and details (team)
    work: work("faisal-gym", [
      [2, "Corridor — plan and elevations (ID-201)"],
      [3, "Corridor — elevations, sheet 2 (ID-202)"],
      [4, "Hair salon — plan and elevations (ID-203)"],
      [5, "Massage room — elevations (ID-204)"],
      [6, "Rest room — plan and elevations (ID-205)"],
      [7, "Shower — plan and elevations (ID-206)"],
      [8, "Wash area and cold plunge — elevations (ID-207)"],
      [9, "Wash area and cold plunge — elevations, sheet 2 (ID-208)"],
      [1, "Gym — interior elevations (ID-209)"],
      [10, "Gym — interior elevations, sheet 2 (ID-210)"]
    ])
  },
  {
    slug: "cardiology-hospital",
    category: "academic",
    title: "Cardiology Hospital",
    tags: ["Architectural Design", "Landscape", "3D Visualization"],
    type: "Graduation project · 150-bed cardiology hospital",
    location: "Assiut City, Egypt",
    year: "2024",
    team: "Individual",
    summary: "A cardiology hospital on the Nile, designed as a healing environment — not just a hospital.",
    concept: "A Nile-front hospital designed for patients' visual, acoustic and psychological comfort.",
    decisions: [
      "A Nile-front site — direct river views support patients' psychological recovery",
      "Six blocks — emergency, outpatient clinics, radiology, labs, administration and reception — linked by one main spine",
      "Separate circulation for patients, visitors and medical staff, following hospital design principles",
      "The mass follows the long shape of the site to make the most of the land",
      "All inpatient rooms face north",
      "A heavily articulated south façade that shades itself, with few openings — mostly service spaces — protected by louvers",
      "Louvers and a GRC screen in front of the windows to cut solar heat gain",
      "A courtyard in every block for natural light and natural ventilation of every space",
      "Green roofs for climate and appearance, and solar power for a measure of sustainability",
      "Site constraints — a nearby bridge and a single street on the short side — studied and resolved in the layout"
    ],
    stages: [
      { title: "Site selection & studies", text: "A Nile-front plot; north, sun path, traffic and noise studies.", mine: true },
      { title: "Program & zoning", text: "Six departments on one main spine; separate patient, visitor and staff routes.", mine: true },
      { title: "Climate-driven form", text: "North-facing rooms, a self-shading south façade, louvers and GRC screens.", mine: true },
      { title: "Courtyards & sustainability", text: "A courtyard in every block, green roofs and solar power.", mine: true },
      { title: "Plans & visualization", text: "Site layout, floor plans, 3D model and renders.", mine: true }
    ],
    roleLine: "Individual graduation project — I designed it from brief to final presentation.",
    stage: ["Site Analysis", "Concept", "Design Development", "Presentation"],
    software: ["AutoCAD", "Revit", "SketchUp", "Lumion", "Photoshop"],
    role: [
      "Site analysis: orientation, sun, traffic and noise",
      "Six blocks on one spine, with separate circulation",
      "Climate-driven façades, courtyards and green roofs"
    ],
    images: imgs("cardiology-hospital", 23),
    work: work("cardiology-hospital", [
      [1, "Aerial view of the hospital"],
      [2, "Project cover"],
      [3, "Site location — Assiut City, Egypt"],
      [4, "Environmental studies — wind, sun and temperature"],
      [5, "Site analysis — sun path, wind, traffic and noise"],
      [6, "Environmental ideas — louvers, green roof, solar panels, courtyards"],
      [7, "Form generation — from one block to six blocks with courtyards"],
      [8, "Structural system — flat slab"],
      [9, "3D functional zoning"],
      [10, "Site layout"],
      [11, "Floor plans"],
      [12, "Floor plans and site plan"],
      [13, "Site entrance and signage"],
      [14, "Entrance plaza with water feature"],
      [15, "Approach to the hospital"],
      [16, "Approach and drop-off canopy"],
      [17, "Street along the site"],
      [18, "Main entrance"],
      [19, "View across the landscape"],
      [20, "Street along the site"],
      [21, "Entrance plaza"],
      [22, "Glazed main façade"],
      [23, "Perspective sketch view"]
    ])
  },
  {
    slug: "rehab-center",
    category: "academic",
    title: "Rehabilitation Center for Street Children",
    tags: ["Architectural Design", "Landscape", "3D Visualization"],
    type: "Graduation project · 20-feddan campus (≈ 84,000 m²)",
    location: "New Qena, Egypt",
    year: "2024",
    team: "Individual",
    summary: "A campus that recreates the freedom of street life in a safe setting — so children choose to stay.",
    concept: "A campus that recreates the freedom of street life in a safe setting, adding education and a craft.",
    decisions: [
      "A site in New Qena, central to Upper Egypt, to serve children across the region",
      "Three communities to rebuild social and family ties: a large one (children with visitors), a medium one (children together in play and gathering areas) and a small one (children in their home)",
      "Visitors come in — to the exhibitions, open gallery and bazaars — so the child never feels locked away, and their visits bring income that eases the funding problem",
      "A small rehabilitation building first, near the entrance, with its own housing for new children — small so it doesn't feel intimidating",
      "The entertainment zone sits a little further away, so new children get to know the campus and make friends on the way",
      "Children's route: rehabilitation → entertainment → education, restaurant and laundry (near the street for services) → housing, mosque, recreation and courts",
      "Visitors' route: theatre, administration and visits → exhibitions of the children's workshop products → open gallery → bazaars",
      "Simple, straight-lined masses so nothing feels strange or intimidating, with arches on the façades to soften them",
      "Generous green open spaces — a cleaner, healthier environment and a sense of freedom",
      "The exhibition zone is visible from the street and angled toward passers-by to draw people in",
      "Apartment-style housing instead of dormitory rooms, to give the child a sense of family"
    ],
    stages: [
      { title: "Research & goals", text: "Why similar projects stop: children's fear of an unfamiliar place and dependence on donor funding.", mine: true },
      { title: "Site & routes", text: "New Qena, central to Upper Egypt; separate routes for children and visitors.", mine: true },
      { title: "Concept & communities", text: "Simulating street life — freedom, gathering, mixing — in large, medium and small communities.", mine: true },
      { title: "Form & zoning", text: "From the hand concept to simple masses, arched façades and the final zoning.", mine: true },
      { title: "Environment", text: "Green open spaces, shading, ventilation and passive treatments.", mine: true },
      { title: "Visualization", text: "Courtyard and campus renders.", mine: true }
    ],
    roleLine: "Individual graduation project — I designed it from brief to final presentation.",
    stage: ["Research", "Concept", "Design Development", "Presentation"],
    software: ["AutoCAD", "Revit", "SketchUp", "Lumion", "AI Rendering", "Photoshop"],
    role: [
      "Researched why similar projects stop",
      "Planned separate routes for children and visitors",
      "Designed three communities, simple arched masses and green spaces"
    ],
    images: imgs("rehab-center", 17),
    work: work("rehab-center", [
      [1, "Aerial view of the campus"],
      [2, "Project identity"],
      [3, "Concept"],
      [4, "Project goals"],
      [8, "User scenarios — children and visitors"],
      [5, "Site analysis decisions"],
      [6, "Form generation — from the hand concept"],
      [7, "Layout zoning"],
      [17, "Environmental treatments"],
      [9, "Arched courtyard"],
      [10, "Craft exhibition courtyard"],
      [11, "Courtyard promenade"],
      [12, "Cultural plaza"],
      [13, "School courtyard"],
      [14, "Mosque courtyard"],
      [15, "School gathering space"],
      [16, "Sports court"]
    ])
  }
];

// projects marked  hidden: true  stay in this file but are not shown anywhere on the site
window.PROJECTS = PROJECTS.filter(p => !p.hidden).map(p => ({ cover: p.images[0], ...p }));
