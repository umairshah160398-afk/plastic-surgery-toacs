// Additional FCPS Plastic Surgery TOACS Practice Stations — Categories A–D (12 stations)
// All stations are explicitly labelled AI-Generated Practice Cases referencing established textbooks & guidelines.

export const STATIONS_C = [
  // ===================== A. BURNS (+3) =====================
  {
    id: 'st-burn-04',
    slug: 'chemical-burn-hydrofluoric-acid-alkali',
    category_id: 'cat-burns',
    subtopic: 'Chemical burns',
    title: 'Industrial Chemical Burn: Hydrofluoric Acid & Systemic Hypocalcaemia',
    patient_age: '35 years',
    patient_gender: 'Male',
    presenting_complaint: 'Severe progressive throbbing pain in right forearm and fingers 30 minutes after industrial glass-etching fluid splash.',
    scenario: 'A 35-year-old factory technician spilled concentrated hydrofluoric (HF) acid onto his right forearm, palm, and fingernails while cleaning equipment. Despite minimal initial blanching, he complains of agonizing, disproportionate burning pain.',
    history: 'Wore torn latex gloves; rinsed briefly for 2 minutes before transport. No eye exposure reported. No cardiac history.',
    exam_findings: 'Right volar forearm and index–middle fingers show faint erythema with a central pale waxy patch and subungual discolouration. Skin pain is severe out of proportion to visible injury. Airway clear, lungs clear.',
    vitals: { HR: '112 bpm', BP: '122/76 mmHg', RR: '22 /min', SpO2: '98% on air', Temp: '36.8°C' },
    investigations_text: 'ECG shows prolonged QTc interval (498 ms). Serum ionized Ca2+ 0.88 mmol/L (low), K+ 5.2 mmol/L, Mg2+ 0.65 mmol/L.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Right Forearm, Palm & Digits',
    procedure_name: 'Copious irrigation + topical/intra-arterial calcium gluconate neutralization',
    diagnosis_name: 'Hydrofluoric Acid Chemical Burn with Acute Systemic Hypocalcaemia & QTc Prolongation',
    difficulty: 'High-Yield FCPS',
    estimated_minutes: 7,
    tags: ['burns', 'chemical', 'hydrofluoric acid', 'alkali', 'hypocalcaemia', 'calcium gluconate'],
    media: [],
    tasks: [
      { id: 't1', question: 'Explain the pathophysiology of HF acid toxicity and why pain is out of proportion to skin appearance.', marks: 4 },
      { id: 't2', question: 'Contrast acute mechanisms of acid vs alkali burns (coagulative vs liquefactive necrosis).', marks: 3 },
      { id: 't3', question: 'Outline your immediate first-aid, decontamination, and systemic resuscitation steps (including rescuer PPE!).', marks: 5 },
      { id: 't4', question: 'Describe the specific topical, subcutaneous, and intra-arterial antidote regimens for HF acid burns.', marks: 4 },
      { id: 't5', question: 'How do you manage chemical ocular exposure if splashed in the eye?', marks: 2 }
    ],
    model_answer: {
      diagnosis: 'Acute Hydrofluoric (HF) acid burn complicated by life-threatening systemic hypocalcaemia, hypomagnesaemia, hyperkalaemia, and QTc prolongation.',
      key_findings: [
        'Disproportionate deep pain with deceptively mild surface erythema/waxy blanching.',
        'Free fluoride ions penetrate deeply and chelate intracellular/serum Ca2+ and Mg2+ causing cell death & ventricular arrhythmias.'
      ],
      differentials: ['Strong alkali burn (cement, NaOH — deeper liquefactive progression)', 'Thermal contact burn', 'Formic/phosphoric acid burn'],
      classification: 'Acid burns = coagulative necrosis (eschar limits depth — EXCEPT HF acid!); Alkali burns = liquefactive necrosis (saponifies fats & denatures proteins → relentless deeper penetration!).',
      investigations: ['Continuous cardiac telemetry + serial 12-lead ECG (QTc, QRS widening, peaked T waves).', 'Serial ionized calcium, magnesium, potassium, ABG, renal function.'],
      management: [
        'Protect healthcare team FIRST (chemical-resistant gloves, goggles, apron); remove all contaminated clothing.',
        'Immediate copious irrigation with lukewarm running water for **at least 30–60 minutes** (or until pH normalizes to neutral on litmus/pH paper). NEVER attempt acid-base neutralization with opposing strong chemicals (exothermic heat worsens burn!).',
        'Correct systemic electrolyte emergencies immediately: **IV 10% calcium gluconate** (titrated to ECG normalization & serum Ca2+), IV magnesium sulfate, treat hyperkalaemia.'
      ],
      procedure: 'Topical 2.5% Calcium Gluconate Gel ± Intradermal/Subcutaneous Calcium Gluconate ± Intra-Arterial Radial Infusion.',
      operative_steps: [
        'Apply **2.5% calcium gluconate gel** liberally under loose nitrile glove; massage continuously (pain relief tracks fluoride binding!).',
        'Avoid routine digital intradermal injections (risk of compartment ischaemia in tight pulp spaces) — reserve subcutaneous injection (5% Ca gluconate, max ~0.5 mL/cm²) for severe resistant forearm/trunk burns.',
        'For severe digital/subungual HF burns with refractory pain: remove nail plate if subungual exposure; consider **intra-arterial calcium gluconate** (10 mL of 10% Ca gluconate in 40 mL D5W via radial artery over 4 h) under ICU monitoring.',
        'Debride non-viable tissue only after stabilization & fluoride neutralization.'
      ],
      anatomy: ['Subungual bed traps concentrated HF beneath nail plate, resisting simple surface washing — nail avulsion may be needed to access fluoride.'],
      complications: [
        'Refractory ventricular fibrillation / torsades de pointes / cardiac arrest from hypocalcaemia & hyperkalaemia.',
        'Deep digital necrosis, fingertip loss, severe contractures.'
      ],
      examiner_points: [
        'Pain relief is the single best clinical marker that topical/intra-arterial calcium gluconate has successfully neutralized free fluoride ions!',
        'Ocular chemical splash: immediate continuous irrigation with normal saline / Ringer\'s lactate (Morgan lens) for ≥30 min, check conjunctival pH (target 7.0–7.4), urgent ophthalmology review.',
        'Cement burn = classic insidious **alkali burn** (calcium oxide + sweat → calcium hydroxide!).'
      ]
    },
    references: [
      'American Burn Association (ABA). ABLS Course Manual — Chemical Burns.',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Chemical Burns.',
      'Neligan PC. Plastic Surgery (Vol. 1: Principles) — Chemical Injuries.'
    ]
  },
  {
    id: 'st-burn-05',
    slug: 'circumferential-chest-limb-escharotomy',
    category_id: 'cat-burns',
    subtopic: 'Escharotomy',
    title: 'Circumferential Full-Thickness Chest & Limb Burn — Emergent Escharotomy',
    patient_age: '40 years',
    patient_gender: 'Male',
    presenting_complaint: 'Rising ventilator peak pressures and loss of distal Doppler signals 5 hours after major torso and arm flame burn.',
    scenario: 'A 40-year-old intubated patient with 55% TBSA deep full-thickness flame burns encircling the anterior/posterior thorax and entire left upper limb develops sudden tachycardia, hypoxia, peak airway pressures rising from 26 to 48 cmH2O, and absent left radial Doppler signal.',
    history: 'Active Parkland resuscitation running. Right chest auscultates bilaterally equal but severely diminished chest excursion. No chest trauma.',
    exam_findings: 'Leathery, inelastic circumferential charred eschar encasing thorax and left upper limb. Thoracic cage barely expands with mechanical breaths. Left hand cool, mottled, capillary refill >5 s, biphasic radial Doppler lost.',
    vitals: { HR: '132 bpm', BP: '84/52 mmHg', 'Peak Airway P': '48 cmH2O', SpO2: '86%', Temp: '35.8°C' },
    investigations_text: 'Bedside clinical emergency — confirm ETT patency & exclude tension pneumothorax clinically first, then DO NOT delay escharotomy for imaging.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Thoracic Wall & Left Upper Limb',
    procedure_name: 'Emergent bilateral thoracic & left upper limb mid-axial escharotomies',
    diagnosis_name: 'Restrictive Thoracic Eschar & Acute Left Upper Limb Burn-Induced Ischaemia',
    difficulty: 'Core FCPS',
    estimated_minutes: 6,
    tags: ['burns', 'escharotomy', 'chest', 'circumferential', 'airway pressure', 'ischaemia'],
    media: [],
    tasks: [
      { id: 't1', question: 'Confirm immediate differential causes of rising peak airway pressure before incising the chest.', marks: 3 },
      { id: 't2', question: 'Describe the exact anatomical incision lines for a CHEST ("breastplate") escharotomy.', marks: 5 },
      { id: 't3', question: 'Describe the mid-axial incision lines and key nerves to protect during UPPER LIMB escharotomy.', marks: 5 },
      { id: 't4', question: 'How deep must an escharotomy incision go, and how do you confirm adequate release?', marks: 3 },
      { id: 't5', question: 'Contrast escharotomy vs fasciotomy in burn care.', marks: 2 }
    ],
    model_answer: {
      diagnosis: 'Acute restrictive thoracic burn eschar (extrinsic ventilation failure & reduced venous return) plus circumferential left upper limb vascular compromise.',
      key_findings: [
        'Inelastic charred cuirass + rising peak airway pressures + hypotension + ↓SpO2 = classic thoracic eschar restriction.',
        'Loss of arterial Doppler signal in burned circumferential limb mandates immediate escharotomy.'
      ],
      differentials: ['Tension pneumothorax (check unilateral breath sounds/hyperresonance/tracheal shift)', 'Mucus plugging / kinked or displaced ETT', 'Severe bronchospasm / abdominal compartment syndrome'],
      classification: 'Escharotomy = division of full-thickness dermal burn **eschar** ONLY (usually bedside/ICU, minimal analgesia needed through insensate eschar). Fasciotomy = division of **deep muscular fascia** (theatre procedure, GA, electrical/crush/refractory compartment syndrome).',
      investigations: ['Handheld Doppler signal monitoring (arterial & venous), ventilator peak/plateau pressures, ABG, bladder pressure (rule out abdominal compartment syndrome).'],
      management: [
        'Perform immediately at bedside/ICU with **electrocautery** (preferred to minimize bleeding from subcutaneous veins!) or scalpel.',
        'Give brief analgesia/sedation for anxiety and live edges; ensure blood products available (deep fat bleeds once released!).'
      ],
      procedure: 'Bilateral anterior axillary line + costal margin + upper thoracic ("shield/breastplate") escharotomies AND medial/lateral mid-axial upper limb escharotomies.',
      operative_steps: [
        'Check ETT suction/position & rule out tension pneumothorax first.',
        'Thorax: Incise along **bilateral anterior axillary lines** (from clavicle down to costal margin), connect transversely along the **subcostal margin** (and upper sternal/infraclavicular line if tight — forming a classic anterior chest "shield" or "checkerboard" release).',
        'Observe immediate gaping of eschar (often 2–4 cm!), drop in peak airway pressure, and rise in SpO2/BP.',
        'Left Upper Limb: Incise along **radial (lateral) AND ulnar (medial) mid-axial lines** crossing joints gently obliquely, extending from healthy skin proximally to healthy skin/hand distally.',
        'Carry incision strictly through full thickness of leathery eschar **until soft bulging subcutaneous fat is seen** — do NOT cut deep fascia unless signs of deep compartment syndrome persist.',
        'Control pinpoint bleeding with cautery/haemostatic gauze; dress with antimicrobial non-adherent dressing, elevate limb, recheck Doppler signal immediately.'
      ],
      anatomy: [
        'Medial elbow danger: **Ulnar nerve** posterior to medial epicondyle (place medial incision slightly **anterior** to medial epicondyle!).',
        'Lateral knee/fibular neck (lower limb): **Common peroneal nerve** — keep lateral incision anterior to fibular head.',
        'Wrist: protect **radial artery** & superficial radial/ulnar nerves.'
      ],
      complications: [
        'Substantial bleeding once perfusion returns (ensure haemostasis & crossmatched blood).',
        'Inadequate depth/length leaving residual tight band → persistent ischaemia.',
        'Iatrogenic nerve/vessel laceration, infection, severe cosmetic scarring.'
      ],
      examiner_points: [
        'Always verify **adequate length** — an escharotomy must extend from unburned skin to unburned skin (or across the entire rigid band), leaving NO uncut bridges!',
        'If Doppler signals or compartment pressures remain abnormal after complete escharotomy, proceed straight to theatre for **fasciotomy**.'
      ]
    },
    references: [
      'ABA ABLS Manual — Escharotomy & Circumferential Burns.',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Thermal Burns.'
    ]
  },
  {
    id: 'st-burn-06',
    slug: 'burn-depth-tangential-excision-grafting',
    category_id: 'cat-burns',
    subtopic: 'Burn wound excision and skin grafting',
    title: 'Burn Depth Assessment, Early Tangential Excision & Scar Management',
    patient_age: '19 years',
    patient_gender: 'Female',
    presenting_complaint: 'Deep dermal and full-thickness scald burns over anterior chest and thighs assessed on post-burn day 3.',
    scenario: 'A 19-year-old student sustained hot-oil burns covering 16% TBSA over her anterior thighs and lower abdomen 3 days ago. She is haemodynamically stable and off vasopressors. The surgical team must decide which zones require excision and grafting versus conservative dressing.',
    history: 'Healthy, non-smoker. Painful blisters in peripheral margins; central zones are waxy pale-red and dry with blunted sensation.',
    exam_findings: 'Peripheral zones: bright pink, brisk blanching, moist, intensely painful (superficial partial-thickness). Central 10% TBSA zones: mottled white-cherry red, sluggish/absent capillary refill, pinprick feels like dull pressure (deep dermal / full-thickness).',
    vitals: { HR: '88 bpm', BP: '116/72 mmHg', Temp: '37.2°C', Hb: '11.4 g/dL' },
    investigations_text: 'Serial clinical exam; Laser Doppler Imaging (LDI) where available assists indeterminate depth assessment. Group & save crossmatch 2 units PRBC.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Bilateral Anterior Thighs & Lower Abdomen',
    procedure_name: 'Early tangential excision (Watson/Goulian knife) + meshed/sheet Split-Thickness Skin Graft (STSG)',
    diagnosis_name: 'Mixed Partial-Thickness & Deep Dermal/Full-Thickness Oil Burn (10% Requiring Excision & Grafting)',
    difficulty: 'Core FCPS',
    estimated_minutes: 7,
    tags: ['burns', 'burn depth', 'tangential excision', 'stsg', 'scar management', 'jackson zones'],
    media: [],
    tasks: [
      { id: 't1', question: 'Describe Jackson\'s three concentric zones of a burn wound and explain which zone resuscitation protects.', marks: 3 },
      { id: 't2', question: 'Differentiate superficial dermal, deep dermal, and full-thickness burns clinically (colour, blisters, refill, sensation, healing time).', marks: 4 },
      { id: 't3', question: 'Explain the benefits and blood-loss precautions of early tangential excision & skin grafting (within 3–5 days).', marks: 4 },
      { id: 't4', question: 'Outline key steps of tangential excision & choosing sheet vs meshed STSG.', marks: 4 },
      { id: 't5', question: 'Design a comprehensive 6–12 month scar management plan to prevent hypertrophic scarring.', marks: 3 }
    ],
    model_answer: {
      diagnosis: 'Mixed-depth 16% TBSA oil burn with ~10% deep dermal / full-thickness zones unlikely to heal within 3 weeks → indicated for early tangential excision & autografting.',
      key_findings: [
        'Burns failing to heal within **2–3 weeks (>21 days)** carry dramatically higher risk of **hypertrophic scarring and contracture**.',
        'Blunted pinprick + sluggish/absent refill = deep dermal/full-thickness.'
      ],
      differentials: ['Epidermal erythema (heals <7 days, zero scar)', 'Superficial dermal (heals 7–14 days, minimal scar)'],
      classification: 'Jackson\'s Burn Wound Model: Zone of **Coagulation** (central dead tissue), Zone of **Stasis** (potentially salvageable via optimal resuscitation/avoiding infection/hypoperfusion!), Zone of **Hyperaemia** (outer vasodilated tissue).',
      investigations: ['Clinical exam (standard), Laser Doppler Imaging (LDI — gold standard adjunct for indeterminate depth), crossmatch blood (tangential excision bleeds heavily!).'],
      management: [
        'Superficial partial-thickness: antimicrobial non-adherent dressings, moisture balance, expected re-epithelialization <14 days.',
        'Deep dermal/full-thickness: **Early tangential excision & grafting (Day 2–5)** → lowers sepsis, mortality, hospital stay, hypermetabolism, and late hypertrophic scarring!'
      ],
      procedure: 'Tangential Excision (Watson/Humby/Goulian knife or Versajet hydrosurgery) + STSG (sheet for face/hands/cosmetic zones; 1.5:1 or 2:1 meshed for trunk/thighs if area extensive or haematoma/infection risk).',
      operative_steps: [
        'Limit blood loss proactively: warm operating theatre (prevent hypothermia!), tourniquet on limbs, tumescent adrenaline-saline clysis beneath eschar & donor sites, topical adrenaline-soaked gauze + thrombin/fibrin sealant.',
        'Shave thin sequential layers until uniform **punctate bleeding** across viable dermis or **glistening yellow healthy fat** appears (endpoint = live tissue!).',
        'Harvest STSG (~0.010–0.012 inch / 0.25–0.3 mm) from unburned thigh/scalp (scalp gives stellar donor healing & colour match for face/neck!).',
        'Inset sheet graft (cosmetic areas) or meshed graft secured with staples/sutures & tie-over/NPWT bolster; check graft take on Day 5.'
      ],
      anatomy: ['Epidermal adnexal reservoirs (hair follicles, sweat glands, sebaceous glands) reside in reticular dermis — source of spontaneous re-epithelialization in superficial burns.'],
      complications: [
        'Severe intraoperative haemorrhage & hypothermia.',
        'Graft failure (4 main causes: **haematoma/seroma**, **shear/movement**, **infection** [esp. *Pseudomonas* / Beta-haemolytic *Strep*!], poor vascular bed).',
        'Hypertrophic scarring, dyspigmentation, contracture.'
      ],
      examiner_points: [
        'Note the 21-day rule: wounds not healed by **3 weeks** have exponentially higher hypertrophic scar rates (>70%!).',
        'Scar management multimodal protocol: silicone gel sheets/ointments, custom pressure garments (20–25 mmHg for 23 h/day), moisturizing + massage, strict UV sunscreen, splinting, fractional CO2 laser / intralesional triamcinolone for refractory hypertrophic scars.'
      ]
    },
    references: [
      'ABA / ISBI Practice Guidelines for Burn Care.',
      'Neligan PC. Plastic Surgery (Vol. 4: Lower Extremity, Trunk, & Burns).',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Burn Wound Management.'
    ]
  },

  // ===================== B. HAND SURGERY (+4) =====================
  {
    id: 'st-hand-04',
    slug: 'dupuytren-contracture-regional-fasciectomy',
    category_id: 'cat-hand',
    subtopic: 'Dupuytren contracture',
    title: 'Dupuytren Disease: Pathoanatomy, Hueston Test & Regional Fasciectomy',
    patient_age: '59 years',
    patient_gender: 'Male',
    presenting_complaint: 'Progressive painless inability to lay right palm flat on a table for 3 years.',
    scenario: 'A 59-year-old diabetic man of Northern European ancestry presents with thick fibrous cords pulling his right ring and little fingers into flexion. He struggles to wash his face or shake hands.',
    exam_findings: 'Nodules and tense pretendinous/spiral cords in palm extending into ring and little fingers. **Ring finger**: MCP 45° flexion contracture, PIP 20°. **Little finger**: MCP 35°, PIP 35°. Positive Hueston tabletop test. No dorsal Garrod knuckle pads or plantar Ledderhose disease.',
    vitals: { 'MCP Deficit': '45° (Ring)', 'PIP Deficit': '35° (Little)', 'Hueston Test': 'Positive' },
    investigations_text: 'Clinical diagnosis — no imaging required routinely.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Right Palm, Ring & Little Fingers',
    procedure_name: 'Limited Regional Fasciectomy (Bruner/Z-plasty closure) vs Needle Aponeurotomy / Collagenase',
    diagnosis_name: 'Dupuytren Contracture (Tubiana Stage II) — Ring & Little Fingers',
    difficulty: 'Core FCPS',
    estimated_minutes: 7,
    tags: ['hand', 'dupuytren', 'fasciectomy', 'spiral cord', 'hueston', 'diathesis'],
    media: [],
    tasks: [
      { id: 't1', question: 'State the classic indications for surgical intervention in Dupuytren disease (Hueston rule & joint angles).', marks: 3 },
      { id: 't2', question: 'Name the four normal fascial bands that combine to form the dangerous "spiral cord", and explain how it displaces the digital neurovascular bundle.', marks: 5 },
      { id: 't3', question: 'List risk factors defining Dupuytren "diathesis" (high recurrence risk).', marks: 3 },
      { id: 't4', question: 'Compare percutaneous needle aponeurotomy, limited regional fasciectomy, and dermofasciectomy.', marks: 5 },
      { id: 't5', question: 'List major complications (including vascular injury & flare reaction) and post-op splinting.', marks: 3 }
    ],
    model_answer: {
      diagnosis: 'Dupuytren disease (benign fibroproliferative disorder of palmar fascia driven by myofibroblasts & Type III collagen) causing MCP & PIP flexion contractures.',
      key_findings: [
        'Positive **Hueston Tabletop Test** (inability to flatten palm on table).',
        'Classic surgical thresholds: **MCP ≥30°** OR **any significant PIP contracture** (typically ≥15–20° — PIP is harder to correct late!).'
      ],
      differentials: ['Trigger finger (intermittent locking/catching, normal passive extension)', 'Post-traumatic scar contracture', 'Camptodactyly (congenital PIP flexion of little finger)', 'Ulnar claw hand'],
      classification: 'Tubiana Staging (sum of MCP+PIP+DIP flexion contractures): I (0–45°), II (46–90°), III (91–135°), IV (>135°).',
      investigations: ['Clinical exam & goniometric joint recording; baseline neurovascular exam (check prior scarring!).'],
      management: [
        'Observation + reassurance for painless palmar nodules without contracture.',
        'Indications for treatment met (MCP 45°, PIP 35°). Treatment options: **Limited (regional) fasciectomy** (gold standard durability), Percutaneous Needle Fasciotomy/Aponeurotomy (PNF — low morbidity, faster recovery, higher recurrence), Collagenase (*Clostridium histolyticum* — availability dependent), **Dermofasciectomy + FTSG** (young recurrent diathesis patients).'
      ],
      procedure: 'Limited Regional Fasciectomy via Bruner zig-zag incisions (or McCash open-palm technique for severe palmar skin deficit).',
      operative_steps: [
        'Loupe magnification (3.5×) + arm tourniquet; mark Bruner zig-zag incision (or longitudinal + Z-plasties).',
        'Elevate skin flaps meticulously just beneath dermis (preserve blood supply to avoid buttonholing/necrosis).',
        'Identify proper digital neurovascular bundles **PROXIMALLY** in uninvolved healthy palm first, then trace distally step-by-step under direct vision!',
        'Watch for **spiral cord** displacing NV bundle **superficially, centrally/medially, and proximally** right beneath the skin incision — #1 trap for nerve laceration!',
        'Excise ONLY diseased cords/nodules (NOT uninvolved palmar fascia). Verify extension — if residual PIP contracture persists, gently release check-rein ligaments.',
        'Deflate tourniquet, ensure absolute haemostasis (prevents haematoma & flare!), close with Z-plasty/V-Y lengthening (or leave transverse palmar wound open — McCash technique), apply volar extension splint.'
      ],
      anatomy: [
        '**Spiral Cord = 4 components**: (1) Pretendinous band → (2) Spiral band → (3) Lateral digital sheet → (4) Grayson\'s ligament. *(Exam favorite: **Cleland\'s ligaments** are NOT involved!)*',
        'Natatory ligaments cause web-space adduction contracture.'
      ],
      complications: [
        'Digital nerve or artery injury (highest with spiral cord & redo surgery — ~2–5%).',
        'Haematoma, skin flap necrosis, wound infection, stiffness, **CRPS / "flare reaction"**, recurrence (highest in diathesis).'
      ],
      examiner_points: [
        'Hueston\'s **Diathesis** (predicts aggressive recurrence): young age <50 y, male, bilateral disease, radial hand involvement, ectopic deposits (**Garrod knuckle pads**, **Ledderhose** plantar fibromatosis, **Peyronie** penile plaques), family history, Northern European origin.',
        'Key cellular player: **Myofibroblast** depositing **Type III collagen** (normal fascia = Type I!).'
      ]
    },
    references: [
      'Wolfe SW et al. Green\'s Operative Hand Surgery — Dupuytren Disease.',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Dupuytren Contracture.'
    ]
  },
  {
    id: 'st-hand-05',
    slug: 'carpal-tunnel-syndrome-open-decompression',
    category_id: 'cat-hand',
    subtopic: 'Carpal tunnel syndrome',
    title: 'Severe Carpal Tunnel Syndrome — Anatomy, EDX & Open Release',
    patient_age: '51 years',
    patient_gender: 'Female',
    presenting_complaint: 'Nocturnal numbness/tingling in right thumb, index, and middle fingers with clumsiness dropping cups.',
    scenario: 'A 51-year-old hypothyroid woman presents with 14 months of paraesthesia affecting the volar thumb, index, middle, and radial half of the ring finger, waking her nightly. Recently she notices difficulty buttoning shirts.',
    exam_findings: 'Visible mild flattening (atrophy) of right thenar eminence. Decreased light touch & widened 2PD (8 mm) over volar thumb–middle fingers; **preserved sensation over central palm (thenar eminence)**. Positive Phalen test (20 s), Tinel sign over wrist, and Durkan compression test. Weak thumb palmar abduction (APB).',
    vitals: { 'Phalen Test': 'Positive (20 s)', 'Thenar Bulk': 'Mild Atrophy', 'Palmar Cutaneous': 'Spared' },
    investigations_text: 'Nerve conduction studies (NCS): prolonged right median distal motor latency (5.8 ms), absent sensory nerve action potential (SNAP), confirming severe CTS.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Right Wrist — Carpal Tunnel (Zone IV)',
    procedure_name: 'Open Carpal Tunnel Release (division of Transverse Carpal Ligament / Flexor Retinaculum)',
    diagnosis_name: 'Severe Right Carpal Tunnel Syndrome (Median Nerve Compression at Wrist)',
    difficulty: 'Core FCPS',
    estimated_minutes: 6,
    tags: ['hand', 'carpal tunnel', 'median nerve', 'phalen', 'thenar', 'compression neuropathy'],
    media: [],
    tasks: [
      { id: 't1', question: 'Why is sensation over the central palm/thenar eminence spared in CTS?', marks: 2 },
      { id: 't2', question: 'List the exact contents (10 structures) and four bony boundaries of the carpal tunnel.', marks: 4 },
      { id: 't3', question: 'Outline key predisposing systemic/local causes ("PRAGMATIC" / endocrine) and conservative options.', marks: 3 },
      { id: 't4', question: 'Describe the exact surgical incision landmark (avoiding palmar cutaneous & recurrent motor branches!) and operative steps.', marks: 6 },
      { id: 't5', question: 'List key post-operative complications including "pillar pain" and incomplete release.', marks: 3 }
    ],
    model_answer: {
      diagnosis: 'Severe right Carpal Tunnel Syndrome with early thenar atrophy and severe electrodiagnostic changes → indication for **timely surgical decompression**.',
      key_findings: [
        'Spared palmar skin sensation confirms compression is AT the wrist (NOT proximal in forearm/pronator teres).',
        'Thenar atrophy / APB weakness / constant numbness / abnormal 2PD = direct surgical indication (do NOT delay with prolonged splinting!).'
      ],
      differentials: ['Pronator teres syndrome (palmar cutaneous involved + forearm ache)', 'Cervical C6–C7 radiculopathy ("double-crush" syndrome — always examine neck!)', 'Peripheral diabetic neuropathy', 'Guyon\'s canal compression (ulnar 1.5 digits)'],
      classification: 'Clinical/Electrodiagnostic severity: Mild (prolonged sensory latency), Moderate (+ prolonged motor latency), Severe (absent SNAP / thenar atrophy / axonal loss).',
      investigations: ['Diagnosis is primarily clinical. NCS/EMG confirms severity, rules out cervical radiculopathy/ulnar overlap, and gives medicolegal baseline. Ultrasound/MRI if mass/ganglion suspected.'],
      management: [
        'Mild/early: nocturnal neutral wrist splint (0°), activity modification, steroid injection (diagnostic & temporary relief).',
        'Severe (here — atrophy & APB weakness): **Open Carpal Tunnel Decompression** (predictable, complete direct-vision release; endoscopic release = slightly faster return to work, slightly higher transient nerve risk).'
      ],
      procedure: 'Open Carpal Tunnel Release (WALANT or local + tourniquet).',
      operative_steps: [
        'Mark **Kaplan\'s cardinal line** (distal border of fully abducted thumb) and longitudinal line along **radial border of RING finger** (ulnar to interthenar crease — stays safely ulnar to median nerve & palmar cutaneous branch!).',
        'Make short 2.5–3 cm palmar incision distal to distal wrist crease (do NOT cross wrist crease straight vertically!).',
        'Divide palmar fascia longitudinally; visualize superficial palmar arch distally (end of safe limit!).',
        'Divide ENTIRE **transverse carpal ligament (flexor retinaculum)** sharply under direct vision on its **ULNAR border** (protects recurrent motor branch of median nerve!).',
        'Confirm complete release proximally into distal forearm antebrachial fascia and distally up to palmar fat pad around arch.',
        'Irrigate, close skin ONLY (5-0 nylon), bulky soft dressing with fingers free for immediate active motion.'
      ],
      anatomy: [
        '**Bony Boundaries**: Radial = Scaphoid tubercle + Trapezium; Ulnar = Pisiform + Hook of Hamate.',
        '**10 Contents**: 4 FDS tendons + 4 FDP tendons + 1 FPL tendon + **1 Median nerve** (most superficial & radial structure beneath TCL!).',
        '**Palmar cutaneous branch of median nerve**: arises **~5 cm proximal to wrist crease** on radial aspect, passes **SUPERFICIAL** to TCL → hence spared in CTS!',
        '**Recurrent motor branch of median nerve** (Lanz variations): classically extraligamentous distal-radial (~46%), sometimes subligamentous or transligamentous — always release TCL ulnarly!'
      ],
      complications: [
        '**Pillar pain** (deep thenar/hypothenar soreness on gripping — improves over months).',
        'Incomplete release (most common cause of persistent symptoms!), scar tenderness, bowstringing, injury to palmar cutaneous/recurrent motor/superficial arch, CRPS.'
      ],
      examiner_points: [
        'Always check **cervical spine** (rule out double-crush syndrome) and remember predisposing causes: pregnancy, hypothyroidism, rheumatoid arthritis, diabetes, acromegaly, amyloidosis, distal radius fracture (Colles), renal dialysis.'
      ]
    },
    references: [
      'Wolfe SW et al. Green\'s Operative Hand Surgery — Median Nerve Compression.',
      'AAOS Clinical Practice Guideline — Management of Carpal Tunnel Syndrome.'
    ]
  },
  {
    id: 'st-hand-06',
    slug: 'thumb-amputation-replantation-ischaemia',
    category_id: 'cat-hand',
    subtopic: 'Replantation',
    title: 'Complete Thumb Amputation — Replantation Indications & Operative Sequence',
    patient_age: '24 years',
    patient_gender: 'Male',
    presenting_complaint: 'Clean sharp guillotine amputation of right dominant thumb at proximal phalanx level 90 minutes ago.',
    scenario: 'A 24-year-old non-smoking machinist sustained a clean sharp amputation of his right thumb through the mid-proximal phalanx on a shearing blade. The amputated thumb was wrapped in moist gauze inside a sealed bag placed on ice.',
    history: 'Healthy, right-hand dominant. No crush/avulsion mechanism. Tetanus current.',
    exam_findings: 'Clean transverse bone and soft-tissue division through proximal phalanx (no "red-line sign" or ribboning of vessels!). Amputated part is well preserved, not frozen.',
    vitals: { HR: '90 bpm', BP: '126/78 mmHg', 'Cold Ischaemia': '90 min', Mechanism: 'Clean sharp' },
    investigations_text: 'AP/lateral X-rays of BOTH the hand stump AND the amputated thumb. Baseline FBC, group & save.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Right Thumb — Proximal Phalanx (P1)',
    procedure_name: 'Emergent Microsurgical Thumb Replantation',
    diagnosis_name: 'Complete Sharp Amputation of Dominant Right Thumb — Absolute Indication for Replantation',
    difficulty: 'High-Yield FCPS',
    estimated_minutes: 8,
    tags: ['hand', 'replantation', 'thumb', 'ischaemia', 'microsurgery', 'sequence'],
    media: [],
    tasks: [
      { id: 't1', question: 'List the classic indications (including absolute!) and contraindications for upper-limb replantation.', marks: 4 },
      { id: 't2', question: 'State the maximum warm & cold ischaemia times for DIGIT vs MAJOR LIMB (muscle-containing) replantation.', marks: 3 },
      { id: 't3', question: 'How must an amputated part be properly packaged and transported (avoiding a common fatal mistake!)?', marks: 2 },
      { id: 't4', question: 'List the exact step-by-step surgical sequence of digit replantation (why bone & extensors first, arteries/veins order).', marks: 6 },
      { id: 't5', question: 'Outline post-operative monitoring and pharmacological/salvage protocol.', marks: 3 }
    ],
    model_answer: {
      diagnosis: 'Clean sharp complete amputation of the dominant right thumb at P1 — **top-priority indication** for microsurgical replantation (thumb provides ~40–50% of hand function!).',
      key_findings: [
        'Clean guillotine mechanism without avulsion/red-line/ribbon sign → excellent replantation prognosis.',
        'Proper hypothermic transport ("bag-in-ice-water", NOT direct ice freezing!).'
      ],
      differentials: ['Revision amputation (contraindicated for clean thumb in young healthy patient!)', 'Toe-to-thumb transfer (delayed salvage if replant fails)'],
      classification: 'Absolute/strong indications: **Thumb**, **Multiple digits**, **Hand/wrist/forearm**, **ANY part in a child**, single digit **distal to FDS insertion** (Zone I). Relative contraindications: severe crush/multilevel, prolonged warm ischaemia, single digit proximal to FDS (zone II — stiffness risk), life-threatening polytrauma ("life before limb!").',
      investigations: ['X-rays of stump + amputated part (assess fracture comminution/joint integrity), FBC, coagulation, group & save.'],
      management: [
        'Pre-op: Two-team approach! Team 1 prepares amputated thumb on side table under microscope (debride, tag arteries/veins/nerves with 9-0 suture, pass K-wire); Team 2 prepares stump concurrently.',
        'Optimal cooling: Wrap part in saline-moistened gauze → place in sealed plastic bag → float bag in **ice + cold water slurry (~4°C)**. NEVER place digit directly onto bare ice (frostbite destroys endothelium!).'
      ],
      procedure: 'Microsurgical Digit Replantation (Two-Team Approach).',
      operative_steps: [
        'Mnemonic sequence: **B-E-F-A-N-V-S** (Bone → Extensor → Flexor → Artery → Nerve → Vein → Skin — note veins sometimes repaired after artery once bleeding identifies them, or before to minimize blood loss!):',
        '1. **Debridement & Bone shortening** (5–10 mm shortening allows tension-free vessel & nerve repair without grafts!) + rigid osteosynthesis (crossed K-wires / plate / interosseous wire).',
        '2. **Extensor tendon** repair (4-0 non-absorbable mattress).',
        '3. **Flexor tendon (FPL)** repair (4-strand core + epitendinous).',
        '4. **Arterial anastomosis** (repair **1 or BOTH** digital arteries — princeps pollicis branches; resect damaged intima until crisp "spurt test"!). Use vein graft if tension.',
        '5. **Venous anastomosis** (**at least 2 dorsal veins** for every artery! — reduces congestion & failure dramatically).',
        '6. **Digital nerve coaptation** (both radial & ulnar digital nerves, 9-0 epineurial).',
        '7. **Loose tension-free skin closure** (leave lateral gaps open or use small STSG if swollen — NEVER choke the pedicle!).'
      ],
      anatomy: [
        'Ischaemia Times:\n• **Digits (no muscle)**: Warm **12 h** / Cold **24 h**.\n• **Major limb (muscle present)**: Warm **6 h** / Cold **12 h**.',
        'Red-line sign = bruising along neurovascular sheath indicating severe longitudinal traction/avulsion injury.'
      ],
      complications: [
        'Arterial or venous thrombosis (highest in first 48–72 h → immediate re-exploration!).',
        'Cold intolerance (almost universal!), stiffness, non-union/malunion, infection, sensory deficit/neuroma.'
      ],
      examiner_points: [
        'Post-op nursing environment ("Warm, Well-filled, Quiet"): warm room (>22–24°C), avoid caffeine/nicotine/vasoconstrictors, elevation at heart level, IV fluids, aspirin ± low-dose heparin/dextran per protocol, hourly colour/cap refill/temp/pulse-ox checks.',
        'If venous outflow fails and no vein reconstructable: medicinal leeches (*Hirudo medicinalis*) + **ciprofloxacin** prophylaxis against *Aeromonas hydrophila*!'
      ]
    },
    references: [
      'Wolfe SW et al. Green\'s Operative Hand Surgery — Replantation.',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Replantation & Microsurgery.'
    ]
  },
  {
    id: 'st-hand-07',
    slug: 'boxers-fracture-digital-nerve-injury',
    category_id: 'cat-hand',
    subtopic: 'Hand fractures',
    title: 'Boxer\'s Metacarpal Neck Fracture & Malrotation Assessment',
    patient_age: '21 years',
    patient_gender: 'Male',
    presenting_complaint: 'Swollen painful right little-finger knuckle after punching a concrete wall.',
    scenario: 'A 21-year-old right-hand-dominant student presents 6 hours after punching a wall. He has pain over the ulnar dorsum of the hand and loss of prominence of the 5th knuckle.',
    exam_findings: 'Dorsal ulnar swelling and ecchymosis over 5th metacarpal head/neck, flattened knuckle contour, no open wound (confirm NO fight bite!). On active finger flexion into the palm, **the little finger crosses/scissors slightly over the ring finger (malrotation!)**. Sensation and perfusion intact.',
    vitals: { 'Open Wound': 'None', 'Scissoring': 'PRESENT (Red Flag!)', 'Dominant': 'Right' },
    investigations_text: 'AP, lateral & 30° oblique hand X-rays: transverse fracture of 5th metacarpal neck with 45° volar apex-dorsal angulation and slight rotational malalignment.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Right 5th Metacarpal Neck',
    procedure_name: 'Closed reduction & percutaneous K-wire fixation (Bouquet / intramedullary / crossed K-wires)',
    diagnosis_name: '5th Metacarpal Neck Fracture ("Boxer\'s Fracture") with Rotational Malalignment',
    difficulty: 'Core FCPS',
    estimated_minutes: 6,
    tags: ['hand', 'hand fracture', 'boxers fracture', 'malrotation', 'jahss', 'peripheral nerve'],
    media: [],
    tasks: [
      { id: 't1', question: 'State the acceptable volar angulation limits for metacarpal neck fractures from Index (2nd) to Little (5th) finger.', marks: 4 },
      { id: 't2', question: 'Why does rotational malalignment (even 5°) mandate surgical correction when 45° angulation alone might not?', marks: 3 },
      { id: 't3', question: 'Describe the **Jahss manoeuvre** for closed reduction and how you immobilize the hand in the **Edinburgh (intrinsic-plus) safe position**.', marks: 5 },
      { id: 't4', question: 'Briefly outline Seddon & Sunderland classifications of peripheral nerve injury (if a concomitant nerve injury occurs).', marks: 4 },
      { id: 't5', question: 'State one critical complication to rule out if a small laceration existed over the knuckle.', marks: 2 }
    ],
    model_answer: {
      diagnosis: 'Right 5th metacarpal neck fracture (Boxer\'s fracture) complicated by **clinical rotational malalignment (scissoring)** — direct indication for reduction & stabilization!',
      key_findings: [
        'All flexed fingers normally point smoothly toward the **scaphoid tubercle** — overlap/scissoring = malrotation (unacceptable!).',
        '1 mm/degree rotational error at metacarpal amplifies dramatically at fingertip causing permanent scissoring grip!'
      ],
      differentials: ['Fight bite open MCP septic arthritis (if ANY skin break present!)', 'Sagittal band rupture / extensor subluxation', '5th metacarpal base/hamate dislocation'],
      classification: 'Acceptable Metacarpal Neck Angulation ("10–20–30–40" / up to 60–70° rule): **Index (2nd): ≤10–15°**, **Middle (3rd): ≤20°**, **Ring (4th): ≤30°**, **Little (5th): ≤40–50°** (compensates due to mobile CMC joint!). **Acceptable Malrotation: ZERO degrees in ANY digit!**',
      investigations: ['True AP, lateral, and oblique radiographs (measure angulation on lateral/oblique views; check rotational overlap clinically — X-ray often underestimates rotation!).'],
      management: [
        'Unrotated 5th MC neck ≤40–50° → non-operative buddy strapping + ulnar gutter splint in safe position.',
        'Here: **scissoring malrotation present** → closed reduction (Jahss) + **stabilization with percutaneous K-wires** (intramedullary Bouquet pinning or transverse pinning to 4th MC) / ORIF if unstable.'
      ],
      procedure: 'Closed Reduction + Percutaneous Intramedullary (Bouquet) or Transverse K-Wire Fixation.',
      operative_steps: [
        '**Jahss Manoeuvre**: Flex MCP AND PIP joints to **90°** (tightens collateral ligaments → locks P1 to push MC head!); apply dorsal pressure along axis of proximal phalanx while stabilizing proximal shaft counter-pressure.',
        'Check reduction clinically: ALL 4 fingers flex parallel toward scaphoid tubercle with nails in a smooth arc — zero scissoring!',
        'Hold reduced with percutaneous intramedullary pre-bent K-wires entered at 5th MC base OR transverse K-wires into intact 4th MC.',
        'Immobilize in **Edinburgh / Intrinsic-Plus ("Safe") Position**: Wrist 20–30° extension, **MCP 70–90° flexion**, **PIP/DIP 0° full extension** (keeps collateral ligaments maximally stretched to prevent stiffness!).'
      ],
      anatomy: [
        'Peripheral Nerve Injury Classifications:\n• **Seddon**: Neurapraxia (myelin/conduction block → full recovery), Axonotmesis (axons cut, endoneurium intact → Wallerian degeneration + regenerates ~1 mm/day), Neurotmesis (complete nerve transection → needs repair!).\n• **Sunderland**: Grades I–V (I = neurapraxia; II–IV = progressive axon/endo/perineurial loss; V = neurotmesis).'
      ],
      complications: [
        'Persistent malrotation/scissoring, extensor lag/stiffness (never leave MCP extended in a cast!), loss of knuckle prominence (cosmetic), pin-tract infection.',
        'If open puncture over knuckle ("fight bite"): septic MCP arthritis → *Eikenella corrodens*!'
      ],
      examiner_points: [
        'Why flex MCP to 90° and extend IP to 0°? MCP collateral ligaments are cam-shaped and **tightest in flexion**; IP collateral ligaments & volar plate tighten in **extension** → prevents debilitating post-cast stiffness!'
      ]
    },
    references: [
      'Wolfe SW et al. Green\'s Operative Hand Surgery — Metacarpal Fractures & Nerve Injury.',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Hand Fractures.'
    ]
  },

  // ===================== C. RECONSTRUCTIVE SURGERY (+2) =====================
  {
    id: 'st-recon-04',
    slug: 'skin-graft-take-donor-site-complications',
    category_id: 'cat-recon',
    subtopic: 'Donor-site complications',
    title: 'Skin Graft Take Physiology, STSG vs FTSG & Donor-Site Management',
    patient_age: '46 years',
    patient_gender: 'Male',
    presenting_complaint: 'Patchy non-adherence of a split-thickness skin graft on Day 5 plus painful oozing thigh donor site.',
    scenario: 'A 46-year-old man underwent excision of a chronic post-traumatic leg ulcer and resurfacing with a meshed STSG harvested from his right anterior thigh. On Day 5 first graft check, a dark fluctuant collection lifts 40% of the graft away from the bed.',
    history: 'Mild hypertension; took aspirin until 2 days pre-op. Denies fever or spreading erythema.',
    exam_findings: '40% of graft sits elevated over a dark jelly-like blood clot (non-adherent/dusky over clot, healthy pink elsewhere). Thigh donor site dressing soaked through and mildly painful, no purulence or cellulitis.',
    vitals: { Temp: '37.0°C', HR: '80 bpm', 'Graft Day': 'POD 5' },
    investigations_text: 'Take wound swab for C&S only if purulence/cellulitis; evacuate clot gently under sterile conditions.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Lower Leg Defect & Anterior Thigh Donor Site',
    procedure_name: 'Bedside evacuation of graft haematoma + re-dressing vs delayed regrafting',
    diagnosis_name: 'Partial Split-Thickness Skin Graft Loss Secondary to Sub-Graft Haematoma',
    difficulty: 'Core FCPS',
    estimated_minutes: 6,
    tags: ['reconstructive', 'stsg', 'ftsg', 'graft take', 'donor site', 'haematoma'],
    media: [],
    tasks: [
      { id: 't1', question: 'Describe the three biological phases of skin graft "take" with exact timings.', marks: 4 },
      { id: 't2', question: 'List the four cardinal causes of skin graft failure (including the notorious bacteria!).', marks: 4 },
      { id: 't3', question: 'Which anatomical beds will NOT support a skin graft (requiring a flap instead)?', marks: 3 },
      { id: 't4', question: 'Contrast STSG vs FTSG (thickness, primary/secondary contraction, donor healing, aesthetic match).', marks: 4 },
      { id: 't5', question: 'Outline best-practice management of a painful thigh STSG donor site & list common donor-site complications.', marks: 3 }
    ],
    model_answer: {
      diagnosis: 'Partial STSG failure (~40%) caused by sub-graft **haematoma** (most common preventable cause of graft loss!).',
      key_findings: [
        'Clot acts as a physical barrier preventing plasmatic imbibition and capillary ingrowth — even a thin layer causes graft ischaemia within 48 hours.',
        'Check for aspirin/anticoagulants & meticulous haemostasis intra-op.'
      ],
      differentials: ['Infection (Group A Beta-haemolytic *Streptococcus* — "flesh-eating/graft-eating" protease dissolves graft! Also *Pseudomonas* green/sweet smell)', 'Shear force', 'Inappropriate avascular recipient bed'],
      classification: 'STSG: Thin (0.008–0.012"), Medium (0.012–0.018"), Thick (0.018–0.025"). FTSG: Entire epidermis + complete dermis (harvested e.g. from pre/post-auricular, supraclavicular, upper eyelid, groin, medial arm).',
      investigations: ['Clinical exam on Day 3–5 (Day 1–2 if infection/haematoma suspected). Swab for microscopy/C&S if odour, green discharge (*Pseudomonas*), or spreading redness (*Strep*).'],
      management: [
        'Evacuate haematoma immediately (gently roll/nick overlying mesh with saline-moistened cotton buds & express clot).',
        'If graft bed still viable and graft pink/salvageable → re-approximate firmly with non-adherent dressing/tie-over or NPWT.',
        'If graft clearly dead → excise necrotic tissue, moist dressings, reassess for regrafting once granulating cleanly.'
      ],
      procedure: 'Sterile bedside clot evacuation & compression re-dressing.',
      operative_steps: [
        'Graft Take Phases:\n  1. **Plasmatic Imbibition (0–48 h)**: graft absorbs oxygen/nutrients by diffusion (becomes pale/swollen ~40% heavier).\n  2. **Inosculation (48–72 h)**: recipient & graft capillary buds kiss/align directly.\n  3. **Revascularization / Neovascularization (Days 3–7+)**: true new capillary growth + lymphatic drainage established; full firm collagen adherence by Day 7–10.'
      ],
      anatomy: [
        'Avascular beds that **do NOT accept skin grafts**: bare **cortical bone without periosteum**, bare **tendon without paratenon**, bare **cartilage without perichondrium**, heavily **irradiated fibrotic tissue**, exposed **metal/prosthesis/nerve**.'
      ],
      complications: [
        'Donor site: pain (often WORSE than recipient site!), prolonged leaking/oozing, infection, **conversion to full-thickness defect** (over-harvesting/infection), hypertrophic scarring, hyper/hypopigmentation, pruritus, **epithelial inclusion cysts**.',
        'Manage STSG donor site cleanly: moist semi-occlusive dressing (alginate/foam/film) left intact until dry & peels off spontaneously (~10–14 days).'
      ],
      examiner_points: [
        '**Primary contraction** (elastin recoil on harvest): **FTSG > STSG**. **Secondary contraction** (myofibroblast contraction during healing): **STSG > FTSG**.',
        'Group A *Streptococcus pyogenes* (`>10^5` org/g — or even lower!) is an absolute contraindication to skin grafting until eradicated (penicillin!).'
      ]
    },
    references: [
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Skin Grafts.',
      'Neligan PC. Plastic Surgery (Vol. 1: Principles) — Grafts.'
    ]
  },
  {
    id: 'st-recon-05',
    slug: 'chronic-wound-local-rhomboid-flap',
    category_id: 'cat-recon',
    subtopic: 'Local flaps',
    title: 'Local Flap Geometry (Limberg Rhomboid) & Chronic Wound Bed Preparation',
    patient_age: '57 years',
    patient_gender: 'Female',
    presenting_complaint: 'Chronic non-healing 3 cm ulcer over lateral malleolus / posterior trunk defect with diabetic comorbidities.',
    scenario: 'A 57-year-old woman with type 2 diabetes presents with a clean debrided 3 × 3 cm chronic soft-tissue defect on her upper back (following infected sebaceous cyst excision) and also asks about chronic wound healing optimization for her husband\'s venous leg ulcer.',
    history: 'HbA1c 7.4%. No anticoagulants. Good tissue laxity around upper back.',
    exam_findings: 'Granulating 3 × 3 cm circular/rhomboid defect on upper back; surrounding skin pliable and healthy. Easily pinches transversely.',
    vitals: { Size: '3 × 3 cm', Laxity: 'Good', 'HbA1c': '7.4%' },
    investigations_text: 'Culture swab clean. Optimize nutrition/glycaemic control before any elective closure.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Upper Back (Local Flap Design)',
    procedure_name: 'Limberg Rhomboid Transposition Flap (60°/120° geometry)',
    diagnosis_name: 'Soft-Tissue Defect Suitable for Local Transposition Flap (Limberg) + Chronic Wound Principles',
    difficulty: 'Core FCPS',
    estimated_minutes: 6,
    tags: ['reconstructive', 'local flap', 'limberg', 'rhomboid', 'chronic wound', 'pedicled flap'],
    media: [],
    tasks: [
      { id: 't1', question: 'Classify local skin flaps by their mechanism of movement (3 types) with one classic example each.', marks: 3 },
      { id: 't2', question: 'Draw/describe the exact angles and side lengths of a classic Limberg rhomboid flap (and explain how to orient it along LME!).', marks: 5 },
      { id: 't3', question: 'Explain the **TIME** framework for chronic wound bed preparation.', marks: 4 },
      { id: 't4', question: 'Define a chronic wound and list 4 key systemic factors that delay wound healing.', marks: 3 },
      { id: 't5', question: 'What is a **Marjolin\'s ulcer**, and when must you biopsy a chronic wound?', marks: 3 }
    ],
    model_answer: {
      diagnosis: '3 × 3 cm benign clean soft-tissue defect amenable to a **Limberg rhomboid transposition flap** plus chronic wound bed principles.',
      key_findings: [
        'Local random-pattern flaps provide identical colour, texture, and thickness ("replace like with like").',
        'Orient donor-site closure line parallel to Lines of Minimal Tension (**LME** = perpendicular to Relaxed Skin Tension Lines / RSTL).'
      ],
      differentials: ['Advancement flap (e.g., V-Y, H-plasty)', 'Rotation flap (pivots around arc — e.g., scalp/cheek)', 'Primary closure (excess tension/dog ears if defect round/wide)'],
      classification: 'Local Flap Mechanisms: (1) **Advancement** (linear move — V-Y, single/bipedicle), (2) **Rotation** (semicircular arc — scalp rotation), (3) **Transposition** (leaps over intervening normal skin — **Z-plasty, Limberg rhomboid, Bilobed, Dufourmentel**).',
      investigations: ['Edge **wedge biopsy** for ANY chronic wound >3–6 months or with everted/heaped margins, sudden bleeding, or pain → rule out **Marjolin\'s ulcer (SCC)**!'],
      management: [
        '**TIME** Chronic Wound Framework:\n• **T** — Tissue management (debride necrotic/sloughy biofilm tissue).\n• **I** — Infection/Inflammation control (topical antimicrobials/systemic antibiotics if invasive).\n• **M** — Moisture balance (exudate control via foams/alginates/NPWT; avoid maceration).\n• **E** — Edge advancement (epithelial border stimulation, offloading, compression for venous ulcers if ABPI >0.8!).'
      ],
      procedure: 'Classic Limberg Rhomboid Flap.',
      operative_steps: [
        'Convert defect into a rhombus with **equal sides (length = a)** and interior angles of **60° and 120°** (short diagonal = a!).',
        'Extend the **short diagonal (between the 120° corners)** outward by length **= a**.',
        'Draw a second limb of length **= a** from that tip **parallel to one adjacent side of the rhombus** (creates a 60° triangular flap!).',
        '*(Recall: 4 possible Limberg flaps exist around every rhombus — ALWAYS choose the one whose donor-site closure line aligns along the **Line of Minimal Tension**!)*',
        'Incise full thickness into subcutaneous fat, undermine broadly, transpose flap smoothly with tension concentrated at donor-site closure.',
        'Close in 2 layers; check tip perfusion.'
      ],
      anatomy: ['Random-pattern skin flaps rely on dermal/subdermal vascular plexus; textbook face/scalp length-to-width ratio safe up to ~3:1–4:1, limbs/trunk ~1.5:1–2:1 (better think **perfusion pressure** than rigid ratio!).'],
      complications: [
        'Flap tip necrosis (excess tension/sharp pivot), trapdoor/pincushioning deformity, dog ears, dehiscence, infection.'
      ],
      examiner_points: [
        '**Chronic wound** = fails to progress through orderly healing stages in **>4–12 weeks** (systemic causes: diabetes, malnutrition/hypoalbuminaemia, steroids, smoking, hypoxia/PAD, venous hypertension, radiation, malignancy).',
        '**Marjolin\'s ulcer** = aggressive **Squamous Cell Carcinoma** arising in a chronic burn scar/osteomyelitis sinus/pressure sore — high metastasis rate (~20–30%), always biopsy suspicious chronic edges!'
      ]
    },
    references: [
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Local Flaps & Chronic Wounds.',
      'Schultz GS et al. Wound Bed Preparation (TIME Concept).'
    ]
  },

  // ===================== D. HEAD & NECK (+3) =====================
  {
    id: 'st-hn-04',
    slug: 'ear-reconstruction-auricular-hematoma-microtia',
    category_id: 'cat-hn',
    subtopic: 'Ear reconstruction',
    title: 'Auricular Reconstruction: Trauma Haematoma vs Microtia Staged Principles',
    patient_age: '7 years',
    patient_gender: 'Male',
    presenting_complaint: 'Congenital right microtia (peanut-shaped ear remnant) referred for definitive ear reconstruction planning.',
    scenario: 'A 7-year-old boy presents with isolated right Grade III lobular microtia and external auditory canal atresia. His contralateral left ear is normal in size and projection. Parents ask about timing, costal cartilage versus synthetic framework, and hearing.',
    history: 'Healthy child; normal speech & school progress. Hearing screen shows normal left cochlear/conductive hearing and right conductive hearing loss.',
    exam_findings: 'Small vertical peanut-shaped soft-tissue remnant right side with low-lying vestigial lobule; absent external auditory meatus. Facial nerve function symmetric (rule out hemifacial microsomia!). Normal mandible symmetry.',
    vitals: { Age: '7 years', 'Chest Circumference': '62 cm (at xiphoid)', 'Side': 'Right (most common!)' },
    investigations_text: 'Pure-tone audiometry + Bone Conduction ABR; high-resolution **CT temporal bone** (delayed until ~5–6 y when mastoid pneumatizes, before canalplasty if planned).',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Right Auricle / Costal Margin',
    procedure_name: 'Staged Autologous Costal Cartilage Reconstruction (Nagata 2-stage vs Brent 4-stage)',
    diagnosis_name: 'Isolated Right Grade III Lobular Microtia with Aural Atresia',
    difficulty: 'Core FCPS',
    estimated_minutes: 7,
    tags: ['head and neck', 'ear reconstruction', 'microtia', 'nagata', 'brent', 'costal cartilage', 'cauliflower ear'],
    media: [],
    tasks: [
      { id: 't1', question: 'Why is autologous costal cartilage ear reconstruction timed around age 6–10 years?', marks: 3 },
      { id: 't2', question: 'Compare **Brent (4-stage)** vs **Nagata (2-stage)** autologous microtia reconstruction (ribs harvested, stages).', marks: 5 },
      { id: 't3', question: 'List associated syndromes to screen for (e.g., Goldenhar / Hemifacial Microsomia / Treacher Collins) and mandatory hearing timing.', marks: 4 },
      { id: 't4', question: 'State the acute management of a traumatic **auricular haematoma** (preventing "cauliflower ear").', marks: 3 },
      { id: 't5', question: 'List key complications of rib-cartilage harvest and ear reconstruction.', marks: 3 }
    ],
    model_answer: {
      diagnosis: 'Right Grade III lobular microtia with external auditory canal atresia (note: right side affected ~60%, bilateral ~10–15%).',
      key_findings: [
        'Ear reaches ~85–90% adult size by age **6–7 years**; **xiphoid chest circumference ≥60 cm** provides adequate synchondrotic costal cartilage volume.',
        'Always verify **normal hearing on contralateral ear** & refer early to ENT/audiology for bone-anchored hearing aid (BAHA) if bilateral.'
      ],
      differentials: ['Goldenhar syndrome / Oculo-auriculo-vertebral spectrum (epibulbar dermoid, vertebral anomalies)', 'Hemifacial microsomia (OMENS)', 'Treacher Collins syndrome'],
      classification: 'Weerda/Marx Grades I–III (III = classic peanut remnant); Nagata (Lobule type vs Conchal type); Tanzer classification.',
      investigations: ['Audiology/BAER immediately in infancy (speech critical!); CT temporal bone + **renal ultrasound** (only if syndromic/facial asymmetry/multiple anomalies!).'],
      management: [
        'Timing: Autologous rib reconstruction at **age 7–10 y** (Nagata often waits until **age 10 y / chest ≥60 cm** for thicker ribs); **Porous polyethylene (Medpor)** synthetic framework can be performed earlier (~age 4–5 y, requires vascularized **temporoparietal fascia [TPF] flap** + skin graft — higher extrusion risk!).',
        'Coordinate with ENT: **DO NOT perform canalplasty BEFORE plastic ear reconstruction** (scars local blood supply needed for cartilage framework!).'
      ],
      procedure: 'Nagata 2-Stage (or Brent 4-Stage) Autologous Costal Cartilage Auricular Reconstruction.',
      operative_steps: [
        'Stage 1 (Carve & Bury Framework): Template traced from contralateral normal ear. Harvest **ipsilateral/contralateral ribs 6, 7, 8** (6–7 synchondrosis = base/scapha/antihelix; 8th = helical rim; Nagata adds 9th for tragus/elevation bank — **preserve posterior perichondrium** to prevent pneumothorax & allow regeneration!).',
        'Carve detailed 3D cartilage framework (sutured with fine wire/nylon); place into **subdermal pocket** over mastoid preserving **subdermal vascular plexus**; transpose lobule; apply gentle suction drains (keeps skin tightly draped into contours!).',
        'Stage 2 (Nagata — 6 months later): Elevate ear off mastoid, place banked costal cartilage wedge behind ear for projection, wrap with **vascularized TPF flap** (based on superficial temporal artery), cover raw post-auricular surface with STSG.'
      ],
      anatomy: [
        'Ear nerve supply: **Greater auricular nerve (C2–C3)** (lower/posterior), Auriculotemporal (V3 — anterior/tragus), Lesser occipital, Arnold\'s nerve (CN X — conchal bowl/canal).',
        'Normal auricular height ≈ 5.5–6.5 cm; projection angle ~20–30° (auriculocephalic).'
      ],
      complications: [
        'Donor site: **pneumothorax** (check intra-op with saline "bubble test"!), chest-wall deformity, atelectasis, pain.',
        'Recipient site: skin necrosis / cartilage exposure (needs urgent TPF/local flap — NEVER expose bare cartilage!), infection/chondritis, cartilage resorption, hair growth on helix.'
      ],
      examiner_points: [
        '**Traumatic Auricular Haematoma**: Blood collects between **perichondrium and cartilage** → starves cartilage causing ischaemic necrosis & fibrocartilage overgrowth (**"cauliflower / wrestler\'s ear"**). Treat with **incision/drainage + meticulous through-and-through quilting/bolster dressing for 7 days** + antibiotics covering *Pseudomonas*!'
      ]
    },
    references: [
      'Nagata S. Two-Stage Microtia Reconstruction Classic Principles.',
      'Brent B. Four-Stage Autologous Microtia Reconstruction.',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Ear Reconstruction.'
    ]
  },
  {
    id: 'st-hn-05',
    slug: 'tongue-hemiglossectomy-free-flap-reconstruction',
    category_id: 'cat-hn',
    subtopic: 'Tongue defects',
    title: 'Hemiglossectomy Tongue Defect — Speech, Swallowing & Flap Selection',
    patient_age: '56 years',
    patient_gender: 'Male',
    presenting_complaint: 'Left lateral oral tongue SCC requiring hemiglossectomy with clear 1 cm margins.',
    scenario: 'A 56-year-old man with history of betel-nut/tobacco chewing undergoes left partial/hemiglossectomy (~50% mobile oral tongue including lateral border and floor of mouth) plus ipsilateral selective neck dissection (levels I–III). Plastic surgery is consulted for immediate reconstruction.',
    history: 'Ex-smoker; good cardiorespiratory reserve. Normal pre-op diet and speech. Normal Allen test on non-dominant left forearm.',
    exam_findings: 'Intra-operative defect involves 50% of mobile left oral tongue crossing onto floor of mouth; right hypoglossal nerve (CN XII) and tongue tip base preserved. Clear frozen-section margins.',
    vitals: { Defect: '50% Oral Tongue (Hemiglossectomy)', 'Left Allen Test': 'Normal (4 s)', 'Nodes': 'I–III Dissected' },
    investigations_text: 'Pre-op MRI tongue (depth of invasion — key AJCC 8th T-stage factor!) + staging CT neck/chest.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Oral Tongue / Floor of Mouth',
    procedure_name: 'Free Radial Forearm Fasciocutaneous Flap (RFFF) vs Thin ALT Flap',
    diagnosis_name: 'Hemiglossectomy Oral Tongue Defect Requiring Thin Pliable Free Flap Reconstruction',
    difficulty: 'Core FCPS',
    estimated_minutes: 6,
    tags: ['head and neck', 'tongue', 'cancer reconstruction', 'rfff', 'alt', 'speech', 'swallowing'],
    media: [],
    tasks: [
      { id: 't1', question: 'State the classic defect-based goals and reconstructive options for <1/3, 1/3–1/2, and total/subtotal glossectomy.', marks: 4 },
      { id: 't2', question: 'Explain why a thin, pliable **Free Radial Forearm Flap (RFFF)** outperforms primary closure or bulky PMMC for a 50% mobile tongue defect.', marks: 4 },
      { id: 't3', question: 'Why is preserving residual tongue **mobility** more important than recreating sheer static bulk in hemiglossectomy?', marks: 3 },
      { id: 't4', question: 'State the **AJCC 8th Edition** key parameter added to oral tongue SCC T-staging.', marks: 2 },
      { id: 't5', question: 'List the major early & late complications and recipient vessels in the neck.', marks: 4 }
    ],
    model_answer: {
      diagnosis: 'Left hemiglossectomy oral tongue + floor-of-mouth defect (~50% mobile tongue) requiring thin, pliable microvascular free flap reconstruction.',
      key_findings: [
        'Primary closure of a 50% tongue defect **tethers the residual tongue tip** → catastrophic dysarthria & dysphagia!',
        'Bulk is needed for **base-of-tongue / total glossectomy** (to reach palate for bolus propulsion); **thin pliability** is critical for **oral/mobile hemiglossectomy**!'
      ],
      differentials: ['Thin Free ALT flap (less visible donor scar, thicker if high BMI!)', 'Pedicled Submental Island / Supraclavicular flap (good alternative if free flap contraindicated/resource-limited)'],
      classification: 'Oral Tongue Reconstruction Algorithm:\n• **<1/3 (small superficial)**: Primary closure, secondary intention, or STSG.\n• **1/3–1/2 (hemiglossectomy)**: Thin pliable **Free RFFF** (or thin ALT/submental).\n• **Subtotal / Total glossectomy**: Bulky **Free ALT** or **VRAM/LD** (creates mound to press food bolus against hard palate & protect larynx!).',
      investigations: ['Pre-op **MRI** (superior soft-tissue resolution for **Depth of Invasion [DOI]**!), CT chest/neck, OPG dental review, **Modified Allen Test** bilaterally.'],
      management: [
        'MDT head & neck oncology care (surgery ± adjuvant RT/chemo-RT based on margins, ENE, DOI, PNI, nodes).',
        'Immediate airway planning (temporary **tracheostomy** commonly required for post-op oral/flap oedema!).',
        'Early Speech & Language Therapy (SLT) swallowing rehabilitation + PEG/NG feeding tube bridge.'
      ],
      procedure: 'Free Radial Forearm Fasciocutaneous Flap (suprafascial harvest to protect forearm paratenon) anastomosed to facial/superior thyroid artery & IJV branch.',
      operative_steps: [
        'Harvest RFFF on non-dominant arm (lateral intermuscular septum between BR and FCR; preserve SBRN & paratenon over FCR!).',
        'Inset flap **folded gently with redundant tissue** between lateral tongue border and alveolar ridge to recreate the **lingual gutter & mobility** (prevent tethering!).',
        'Optional sensory reinnervation: coapt **lateral antebrachial cutaneous nerve (LABCN)** to cut **lingual nerve**.',
        'Microvascular anastomosis to facial/superior thyroid artery & facial/external/internal jugular vein; close neck neatly over suction drain avoiding pedicle kinking.',
        'Resurface forearm donor site with STSG/FTSG + volar resting splint.'
      ],
      anatomy: [
        'Motor supply of ALL tongue muscles (except palatoglossus = CN X): **Hypoglossal nerve (CN XII)**.',
        'Anterior 2/3 sensation: **Lingual nerve (V3)** (taste: chorda tympani CN VII). Posterior 1/3: **Glossopharyngeal nerve (CN IX)**.'
      ],
      complications: [
        'Flap compromise (first 48–72 h), oro-cutaneous fistula (saliva leak → catastrophic carotid blowout risk!), haematoma, tracheostomy complications.',
        'Donor site: tendon exposure/graft loss, cold intolerance, SBRN numbness.',
        'Late: dysarthria, dysphagia/aspiration, tongue tethering, radiation fibrosis.'
      ],
      examiner_points: [
        'Key **AJCC 8th Edition** oral cavity SCC update: **Depth of Invasion (DOI)** (measured from adjacent normal basement membrane, NOT exophytic tumour thickness!) now upstages T category (T1 ≤5 mm, T2 >5–10 mm, T3 >10 mm)!'
      ]
    },
    references: [
      'AJCC Cancer Staging Manual, 8th Edition — Oral Cavity.',
      'Neligan PC. Plastic Surgery (Vol. 3: Craniofacial, Head & Neck) — Oral Cavity Reconstruction.',
      'Wei FC, Mardini S. Flaps and Reconstructive Surgery — RFFF.'
    ]
  },
  {
    id: 'st-hn-06',
    slug: 'scalp-defect-rotation-flap-calvarial-exposure',
    category_id: 'cat-hn',
    subtopic: 'Scalp defects',
    title: 'Full-Thickness Vertex Scalp Defect — Layers & Rotation Flap Principles',
    patient_age: '68 years',
    patient_gender: 'Male',
    presenting_complaint: 'Full-thickness 6 × 5 cm vertex scalp defect exposing bare outer table of skull after SCC excision.',
    scenario: 'A 68-year-old bald man underwent wide excision of a cutaneous SCC on the scalp vertex. Clear margins leave a 6 × 5 cm defect stripped of pericranium, exposing bare dry calvarial cortex.',
    history: 'Moderate sun damage, ex-smoker. No prior cranial radiotherapy. Fit for general anaesthesia.',
    exam_findings: '6 × 5 cm circular full-thickness vertex defect with bare shiny outer calvarial bone (no pericranium). Surrounding scalp is tight/inelastic typical of the galea aponeurotica.',
    vitals: { Size: '6 × 5 cm', Pericranium: 'Absent', 'Prior RT': 'None' },
    investigations_text: 'Pre-op CT head ruled out inner-table bony erosion; pathology margins pending/clear.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Scalp Vertex',
    procedure_name: 'Large Single/Double Rotation Flap (with galeal scoring) vs Free ALT/LD Flap',
    diagnosis_name: '6 × 5 cm Full-Thickness Vertex Scalp Defect with Bare Calvarial Bone',
    difficulty: 'Core FCPS',
    estimated_minutes: 6,
    tags: ['head and neck', 'scalp', 'rotation flap', 'galea', 'scalf', 'calvaria', 'ortichochea'],
    media: [],
    tasks: [
      { id: 't1', question: 'Recall the 5 layers of the scalp ("SCALP") and state which layer houses the blood vessels and which is avascular for dissection.', marks: 3 },
      { id: 't2', question: 'Name the **5 paired arteries** supplying the scalp and explain why scalp flaps can be designed very long.', marks: 3 },
      { id: 't3', question: 'Why will a skin graft alone fail here, and why must scalp rotation flaps be made **4–6× larger** than the defect?', marks: 4 },
      { id: 't4', question: 'Describe **galeal scoring** and how to perform it safely without devascularizing the flap.', marks: 3 },
      { id: 't5', question: 'State options if the defect were >10 cm, previously irradiated, or recurrent.', marks: 3 }
    ],
    model_answer: {
      diagnosis: 'Full-thickness 6 × 5 cm vertex scalp defect lacking pericranium — requires vascularized flap coverage (STSG fails on bare outer calvaria!).',
      key_findings: [
        'Scalp is inelastic due to tight **galea aponeurotica** → small tight local flaps tear or necrotize.',
        'Large rotation arc recruits hair-bearing/matching laxity from periphery.'
      ],
      differentials: ['Outer-table burring down to bleeding diploë + STSG (salvage option ONLY in medically unfit patients — fragile & poor aesthetics!)', 'Free Latissimus Dorsi / ALT flap (gold standard for giant >8–10 cm or irradiated defects!)'],
      classification: 'Scalp Defect Ladder: <2–3 cm = primary closure (needs galeal undermining/scoring); 3–7 cm = large local rotation/transposition flap (**pinwheel / triple-flap / Orticochea**); >8–10 cm or irradiated = **Free Flap (LD muscle + STSG or ALT)**.',
      investigations: ['CT head (exclude inner/outer table calvarial invasion prior to deep excision!).'],
      management: [
        'Design single or double wide **axial-based rotation flap** incorporating named occipital, superficial temporal, or supraorbital vessels at the base.',
        'If donor defect cannot close primarily over well-vascularized intact pericranium → place **STSG over donor site** (far easier than over bare bone!).'
      ],
      procedure: 'Large Double/Triple ("Pinwheel" / Rotation) Scalp Flap in the Subgaleal Plane.',
      operative_steps: [
        'Raise flap strictly in the **avascular loose areolar tissue plane (subgaleal)** — preserves ALL scalp vessels safely inside subcutaneous layer!',
        'Make rotation arc length **4–6× the defect diameter** (much longer than cheek/trunk due to inelastic galea!).',
        'Perform **parallel galeal scoring incisions** (on undersurface of galea, perpendicular to tension vector, spaced ~1 cm apart) — STOP immediately at fat layer to protect **subcutaneous axial arteries**!',
        'Rotate tension-free over bare skull defect; leave pericranium intact at donor site (cover donor raw area with STSG if tight).',
        'Secure with layered closure + gentle head dressing.'
      ],
      anatomy: [
        '**SCALP Layers**: **S**kin → **C**onnective tissue (subcutaneous fat — **HOLDS ALL ARTERIES/VEINS/NERVES!**) → **A**poneurosis (galea) → **L**oose areolar tissue ("danger area" of emissary veins / ideal bloodless surgical plane!) → **P**ericranium.',
        '**5 Paired Arteries** (rich anastomotic ring!): Supraorbital, Supratrochlear (ICA); Superficial temporal, Posterior auricular, Occipital (ECA).'
      ],
      complications: [
        'Haematoma (emissary veins!), flap tip necrosis, wound dehiscence, alopecia along scars, exposed bone/osteomyelitis.',
        'Note: **Scalp "danger area"** (loose areolar layer) connects via emissary veins to intracranial dural venous sinuses — infection spreads intracranially!'
      ],
      examiner_points: [
        'Why **Free Latissimus Dorsi (LD) muscle + STSG** for giant scalp defects? Huge flat surface area, long reliable thoracodorsal pedicle (reaches superficial temporal vessels cleanly!), and smooth muscle atrophy gives sleek skull contour!'
      ]
    },
    references: [
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Scalp Reconstruction.',
      'Neligan PC. Plastic Surgery (Vol. 3: Craniofacial, Head & Neck) — Scalp Defects.'
    ]
  }
];
