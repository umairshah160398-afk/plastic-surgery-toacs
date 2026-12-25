// Categories A–D: 12 Postgraduate FCPS Plastic Surgery TOACS Practice Stations
// All stations are explicitly labelled AI-Generated Practice Cases using real established references.

export const STATIONS_A = [
  // ===================== A. BURNS (3) =====================
  {
    id: 'st-burn-01',
    slug: 'major-flame-burn-parkland-resuscitation',
    category_id: 'cat-burns',
    subtopic: 'Burn assessment and TBSA calculation',
    title: 'Major Flame Burn: TBSA Estimation, Inhalational Injury & Resuscitation',
    patient_age: '32 years',
    patient_gender: 'Male',
    presenting_complaint: 'House-fire flame burns involving trunk, limbs, and face presenting 1 hour post-injury.',
    scenario: 'A 32-year-old man (weight 75 kg) was rescued from an enclosed kitchen fire 60 minutes ago. He has deep partial-thickness and full-thickness flame burns over his anterior trunk, entire right upper limb, left forearm/hand (anterior and posterior), and anterior right thigh. Singed nasal vibrissae and carbonaceous sputum are noted.',
    history: 'Trapped indoors for approximately 8 minutes with thick smoke exposure. No known comorbidities or drug allergies. Tetanus booster status uncertain. No history of fall or blast injury.',
    exam_findings: 'Airway patent but voice is hoarse with carbonaceous debris in the oropharynx. Bilateral wheeze on auscultation. Anterior trunk shows mixed red-blanched and leathery insensate areas. Right upper limb is swollen with taut skin; capillary refill 3 seconds distally.',
    vitals: { HR: '124 bpm', BP: '98/64 mmHg', RR: '28 /min', SpO2: '91% on room air', Temp: '36.2°C', Weight: '75 kg' },
    investigations_text: 'ABG: pH 7.31, PaCO2 46 mmHg, PaO2 68 mmHg, Lactate 4.2 mmol/L, Carboxyhaemoglobin (COHb) 18%. Initial Hb 16.4 g/dL, U&E baseline normal, urine dipstick clear.',
    is_image_based: 1,
    interactive_tool: 'lund-browder',
    anatomical_region: 'Anterior Trunk, Upper Limbs, Right Thigh, Airway',
    procedure_name: 'Endotracheal intubation & Parkland fluid resuscitation',
    diagnosis_name: 'Major Flame Burn (~40.5% TBSA) with Acute Inhalational Injury',
    difficulty: 'Core FCPS',
    estimated_minutes: 8,
    tags: ['burns', 'tbsa', 'lund-browder', 'parkland', 'inhalational', 'resuscitation', 'emergency'],
    media: [
      {
        title: 'Lund & Browder Body Surface Schematic',
        caption: 'Illustrative diagram highlighting anterior trunk, right upper limb, left forearm, and anterior right thigh burn distribution.',
        source_label: 'Illustrative Educational Diagram — Not a patient photograph',
        file_path: '/diagrams/burn_lund_browder.jpg',
        mime_type: 'image/jpeg',
        is_illustrative: 1
      }
    ],
    tasks: [
      { id: 't1', question: 'Calculate the TBSA burned using Lund & Browder / Rule of Nines and identify the immediate life-threatening red flag.', marks: 4 },
      { id: 't2', question: 'Describe your immediate ATLS/EMSB primary survey priorities, specifically addressing the airway.', marks: 4 },
      { id: 't3', question: 'Calculate the 24-hour fluid resuscitation volume using the Parkland formula (and note ABA modified guidance) and specify how you will administer it.', marks: 5 },
      { id: 't4', question: 'How do you monitor adequacy of resuscitation and manage carbon monoxide toxicity?', marks: 4 },
      { id: 't5', question: 'Outline key criteria for referral to a specialist Burn Centre.', marks: 3 }
    ],
    model_answer: {
      diagnosis: 'Major mixed partial- and full-thickness flame burn (~40.5% TBSA by Rule of Nines / ~39–41% by Lund & Browder adult chart) complicated by suspected supraglottic/inhalational injury and carbon monoxide poisoning (COHb 18%).',
      key_findings: [
        'Enclosed-space fire, singed nasal hairs, hoarse voice, carbonaceous sputum → high risk of rapid upper airway oedema.',
        'COHb 18% with metabolic/lactic acidosis (lactate 4.2 mmol/L).',
        'Circumferential/near-circumferential right upper limb burn requiring serial neurovascular checks for escharotomy need.'
      ],
      differentials: ['Simple erythema (must exclude first-degree areas from TBSA calculation)', 'Hydrogen cyanide toxicity (consider if persistent severe lactic acidosis despite O2)', 'Associated occult trauma/blast injury'],
      classification: 'Rule of Nines estimate (exclude erythema): Anterior trunk 18% + Right upper limb 9% + Left forearm/hand ~4.5% + Anterior right thigh ~4.5% (half of lower limb front = ~4.5–5%) → ~36–40.5% TBSA depending on exact anterior/posterior charting. Confirm precisely on a Lund & Browder chart (note the interactive calculator in this station).',
      investigations: [
        'Serial ABGs with COHb and serum lactate; consider blood cyanide level if refractory acidosis.',
        'Chest X-ray (baseline often normal early), ECG, FBC, U&E, coagulation, group & save, creatinine kinase.',
        'Urinary catheter for strict hourly urine output; flexible nasolaryngoscopy only if not delaying intubation.'
      ],
      management: [
        'Airway first: Early definitive cuffed endotracheal intubation (uncut tube, anticipate progressive facial/airway oedema) given hoarseness, enclosed fire, and carbonaceous sputum.',
        'Breathing: 100% humidified high-flow oxygen to reduce COHb half-life from ~4 hours (room air) to ~40–60 minutes.',
        'Circulation (Parkland formula): 4 mL × 75 kg × 40% TBSA = 12,000 mL Ringer\'s Lactate in 24 h. (ABA 10th ed. notes 2 mL/kg/%TBSA as alternative starting point for adults to avoid fluid creep.)',
        'Timing: Half (6,000 mL) over first 8 hours FROM TIME OF BURN (patient arrives 1 h post-burn → deliver 6,000 mL over remaining 7 h ≈ 857 mL/h). Second half (6,000 mL) over next 16 h (375 mL/h).',
        'Titrate fluids to urine output 0.5–1.0 mL/kg/h (38–75 mL/h) — NOT slavishly to the formula. Keep warm, elevate limbs, NG tube, tetanus prophylaxis, IV analgesia (never IM), cover wounds with cling film/clean dry sheets.'
      ],
      procedure: 'Definitive airway intubation; serial escharotomy readiness if right upper limb develops compartment ischaemia.',
      operative_steps: [
        'Prepare uncut cuffed ETT (size 7.5–8.0 mm for adult male) and difficult airway trolley before oedema obliterates glottic view.',
        'Insert two large-bore (14G–16G) IV cannulae through unburned skin if possible (through burned skin if necessary).',
        'Perform Lund & Browder mapping excluding simple erythema; document depth (superficial dermal vs deep dermal vs full-thickness).',
        'Monitor hourly urine output, distal Doppler pulses, temperature, and ventilator peak airway pressures (chest escharotomy if restrictive).'
      ],
      anatomy: [
        'Narrowest adult upper airway is the vocal cords (rima glottidis); loose subglottic mucosa swells rapidly in thermal/smoke injury.',
        'Axillary/ulnar nerve & radial artery proximity when preparing for upper-limb escharotomy (mid-axial medial and lateral lines).'
      ],
      complications: [
        'Fluid creep → pulmonary oedema, abdominal compartment syndrome, airway/limb oedema.',
        'Acute kidney injury, hypothermia, burn sepsis, acute stress ulcer (Curling\'s ulcer).',
        'Circumferential limb ischaemia → manage with urgent longitudinal mid-axial escharotomy through full-thickness eschar into viable fat.'
      ],
      examiner_points: [
        'Always subtract elapsed time since burn injury when calculating the rate for the first 8-hour half.',
        'SpO2 pulse oximeters cannot distinguish carboxyhaemoglobin from oxyhaemoglobin and falsely read normal/high — always obtain co-oximetry ABG.',
        'Never include simple erythema (first-degree) in TBSA calculation.',
        'ABA referral criteria include partial-thickness >10% TBSA, burns to face/hands/feet/genitalia/major joints, full-thickness burns, electrical/chemical, and inhalational injury.'
      ]
    },
    references: [
      'American Burn Association (ABA). Advanced Burn Life Support (ABLS) Course & Practice Guidelines.',
      'American College of Surgeons. ATLS: Advanced Trauma Life Support, 10th ed. — Thermal Injuries Chapter.',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery. Thermal Burns & Acute Burn Resuscitation.',
      'Neligan PC. Plastic Surgery (Vol. 1: Principles) — Burn Care.'
    ]
  },
  {
    id: 'st-burn-02',
    slug: 'high-voltage-electrical-injury-fasciotomy',
    category_id: 'cat-burns',
    subtopic: 'Electrical burns',
    title: 'High-Voltage Electrical Injury & Acute Forearm Compartment Syndrome',
    patient_age: '26 years',
    patient_gender: 'Male',
    presenting_complaint: 'Electric shock from an 11 kV overhead power line with tense swollen right forearm and dark tea-coloured urine.',
    scenario: 'A 26-year-old electricity lineman accidentally grabbed a live 11 kV wire with his right hand while his left foot grounded on a steel pole. He was briefly unconscious and thrown 2 metres. On arrival 90 minutes later, there are relatively small charred contact wounds on the right palm and left sole, but his right forearm is markedly tense and swollen.',
    history: 'Brief loss of consciousness; complains of severe deep aching pain in the right forearm and tingling in the thumb, index, and middle fingers. No prior medical illness.',
    exam_findings: 'Right palm shows a dry white-black charred contact wound (2×3 cm); left sole has a 3 cm exit/ground wound. Right forearm volar compartment is stone-hard; severe pain on passive finger extension. Capillary refill sluggish distally.',
    vitals: { HR: '116 bpm', BP: '128/78 mmHg', RR: '22 /min', SpO2: '97% on air', Temp: '36.8°C', Weight: '70 kg' },
    investigations_text: 'Urine is dark reddish-brown (positive dipstick for blood, few RBCs on microscopy). Serum CK 18,400 U/L, K+ 5.6 mmol/L, ECG shows sinus tachycardia with slightly peaked T waves. Cervical spine CT pending.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Right Upper Limb, Left Foot, Systemic/Cardiac/Renal',
    procedure_name: 'Emergent right forearm fasciotomy & carpal tunnel decompression',
    diagnosis_name: 'High-Voltage Electrical Burn (>1,000 V) with Rhabdomyolysis & Right Forearm Compartment Syndrome',
    difficulty: 'High-Yield FCPS',
    estimated_minutes: 7,
    tags: ['burns', 'electrical', 'fasciotomy', 'compartment syndrome', 'rhabdomyolysis', 'myoglobinuria'],
    media: [],
    tasks: [
      { id: 't1', question: 'Explain the "iceberg effect" of high-voltage electrical injuries and why standard TBSA formulas underestimate fluid needs.', marks: 3 },
      { id: 't2', question: 'What is your immediate cardiac, renal, and biochemical management plan?', marks: 5 },
      { id: 't3', question: 'Differentiate between escharotomy and fasciotomy, and justify which procedure is indicated here.', marks: 4 },
      { id: 't4', question: 'Describe the surgical incision and compartments released during a volar forearm fasciotomy and carpal tunnel decompression.', marks: 5 },
      { id: 't5', question: 'List three late complications of high-voltage electrical burns that you must counsel the patient about.', marks: 3 }
    ],
    model_answer: {
      diagnosis: 'High-voltage electrical injury (11 kV) causing deep tissue/muscle necrosis ("iceberg" injury), acute rhabdomyolysis with myoglobinuria, hyperkalaemia, and acute right forearm compartment syndrome.',
      key_findings: [
        'Small cutaneous contact marks masking extensive deep muscle necrosis along neurovascular bundles and periosteum (highest resistance = bone generates Joule heat).',
        'Dark urine with blood-positive dipstick but minimal RBCs on microscopy = myoglobinuria.',
        'Classic compartment syndrome: pain out of proportion, pain on passive stretch, tense compartment, median nerve paraesthesia (do NOT wait for pulselessness).'
      ],
      differentials: ['Thermal contact burn alone', 'Crush syndrome from fall', 'Spinal cord injury causing weakness/paraesthesia'],
      classification: 'Low voltage (<1,000 V) vs High voltage (≥1,000 V); also distinguish true electrical conduction vs flash/arc burn (no current through body) vs lightning injury.',
      investigations: [
        '12-lead ECG and continuous cardiac monitoring for at least 24 hours (arrhythmias, ST changes).',
        'Serial serum K+, CK, urea/creatinine, ABG, lactate, urine pH, and hourly urine output.',
        'Trauma imaging: C-spine CT (risk of fracture from tetanic contraction/fall), plain radiographs of shoulder/forearm/foot.'
      ],
      management: [
        'Primary trauma survey with C-spine immobilization (thrown 2 m + tetanic muscle contraction).',
        'Aggressive crystalloid resuscitation (Ringer\'s Lactate) titrated to higher urine output target: 1.0–1.5 mL/kg/h (~70–105 mL/h) until urine clears macroscopically.',
        'Treat hyperkalaemia promptly (calcium gluconate for cardiac membrane stabilization, insulin + dextrose). Consider sodium bicarbonate to alkalinize urine (pH >6.5) if refractory acidosis/myoglobinuria (follow institutional protocol).',
        'Urgent operating theatre transfer for right forearm fasciotomy (superficial + deep volar ± dorsal), carpal tunnel release, and Guyon\'s canal decompression.',
        'Debride clearly non-viable necrotic muscle (4 Cs: Colour, Consistency, Contractility, Capacity to bleed); plan 24–48 h second-look relook debridement before definitive coverage.'
      ],
      procedure: 'Extended volar forearm fasciotomy (Henry/curvilinear incision) with carpal tunnel release and possible dorsal forearm fasciotomy if dorsal compartment tense.',
      operative_steps: [
        'Under GA without tourniquet (avoid further ischaemia) and supine arm-table positioning.',
        'Start in the palm releasing the transverse carpal ligament (ulnar side of palmaris longus/median nerve protection), extending obliquely across the wrist crease (avoid straight longitudinal line across crease).',
        'Carry a gentle S-shaped (curvilinear) incision along the volar forearm up to the antecubital fossa, dividing lacertus fibrosus.',
        'Release both the superficial AND deep volar compartments (incise fascia over FDS, then retract FDS/FCU to open fascia over FDP, FPL, and pronator quadratus).',
        'Protect median and ulnar nerves and radial/ulnar arteries; decompress Guyon\'s canal if symptomatic. Assess muscle viability (4 Cs) and debride frankly dead tissue.',
        'Check dorsal and mobile wad compartments clinically/by pressure; add dorsal longitudinal incision if still tense. Leave wounds open with moist dressing/vessel-loop shoelace closure.'
      ],
      anatomy: [
        'Tissue resistance order (highest → lowest): Bone > Fat > Tendon > Skin (dry) > Muscle > Blood > Nerve (nerve/blood act as low-resistance conduits carrying current longitudinally).',
        'Three forearm compartments: Volar (superficial + deep), Dorsal, and Mobile Wad (BR, ECRL, ECRB).',
        'Palmar cutaneous branch of median nerve lies superficial ~5 cm proximal to wrist crease on radial aspect — protect during carpal tunnel incision.'
      ],
      complications: [
        'Acute: arrhythmias, acute kidney injury from myoglobin tubular obstruction, hyperkalaemic arrest, sepsis, progressive muscle necrosis requiring amputation.',
        'Late: bilateral cataracts (delayed months–years), peripheral neuropathy / spinal cord demyelination, heterotopic ossification, severe contractures.'
      ],
      examiner_points: [
        'Pulselessness is a LATE sign of compartment syndrome — never wait for loss of radial pulse to perform fasciotomy.',
        'Small skin burns do NOT equate to minor injury in high-voltage electrical shock; Parkland formula greatly underestimates requirements.',
        'Always plan a mandatory 24–48 hour second-look debridement because deep tissue necrosis evolves over days.'
      ]
    },
    references: [
      'ABA Clinical Practice Guidelines — Electrical Injuries & Acute Resuscitation.',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Electrical Burns.',
      'Green\'s Operative Hand Surgery — Compartment Syndrome & Fasciotomy.'
    ]
  },
  {
    id: 'st-burn-03',
    slug: 'post-burn-elbow-contracture-z-plasty',
    category_id: 'cat-burns',
    subtopic: 'Post-burn contractures',
    title: 'Post-Burn Antecubital Flexion Contracture & Z-Plasty Geometry',
    patient_age: '22 years',
    patient_gender: 'Female',
    presenting_complaint: 'Tight linear band across the right antecubital fossa restricting elbow extension 14 months after flame burn.',
    scenario: 'A 22-year-old woman sustained a deep partial-thickness burn to her right arm and elbow 14 months ago, healed conservatively without splinting. She now presents with a mature, linear bowstring scar band across the antecubital fossa limiting full elbow extension by 45 degrees.',
    history: 'Scar is pale, soft, and no longer erythematous or itchy for the past 4 months. No hypertrophic keloid tendency elsewhere. Right-hand dominant; difficulty carrying trays and lifting objects.',
    exam_findings: 'Single discrete linear scar cord spanning the medial-central antecubital fossa. Surrounding skin on both sides of the band is healthy, supple, and unscarred. Elbow ROM: flexion 135°, extension lag 45°.',
    vitals: { Maturity: 'Mature (>12 mo)', 'Extension Deficit': '45°', 'Surrounding Skin': 'Supple', 'VSS Score': 'Low/mature' },
    investigations_text: 'No imaging required routinely; document pre-op ROM with goniometer and standardized clinical photographs.',
    is_image_based: 1,
    interactive_tool: '',
    anatomical_region: 'Right Antecubital Fossa / Elbow Flexion Crease',
    procedure_name: 'Multiple 60° Z-plasties vs Release & FTSG/STSG',
    diagnosis_name: 'Mature Type I Linear Post-Burn Antecubital Flexion Contracture',
    difficulty: 'Core FCPS',
    estimated_minutes: 6,
    tags: ['burns', 'contracture', 'z-plasty', 'scar', 'reconstruction', 'flap geometry'],
    media: [
      {
        title: '60° Z-Plasty Geometry & Transposition Schematic',
        caption: 'Illustrative diagram demonstrating equal-limb 60° Z-plasty lengthening (~75% theoretical gain) and theoretical angle table.',
        source_label: 'Illustrative Educational Diagram — Not a patient photograph',
        file_path: '/diagrams/z_plasty_geometry.svg',
        mime_type: 'image/svg+xml',
        is_illustrative: 1
      }
    ],
    tasks: [
      { id: 't1', question: 'Why is timing of elective contracture release important, and is this patient ready for surgery?', marks: 2 },
      { id: 't2', question: 'What is the theoretical lengthening gained by 30°, 45°, 60°, and 75° Z-plasties, and why is 60° preferred?', marks: 4 },
      { id: 't3', question: 'Compare Z-plasty versus incisional release with skin grafting (STSG/FTSG) in this scenario.', marks: 4 },
      { id: 't4', question: 'Describe the operative steps and key anatomical structures at risk in the antecubital fossa.', marks: 5 },
      { id: 't5', question: 'Outline post-operative splinting and long-term scar management.', marks: 3 }
    ],
    model_answer: {
      diagnosis: 'Mature, discrete linear post-burn flexion contracture of the right antecubital fossa (45° extension lag) amenable to single or multiple 60° Z-plasties.',
      key_findings: [
        'Mature scar (>12 months, soft, pale, asymptomatic) — safe for elective release.',
        'Linear web with healthy flanking skin — ideal indication for Z-plasty (avoids graft Donor site & secondary re-contracture).'
      ],
      differentials: ['Diffuse broad sheet contracture (needs release + FTSG/STSG or local/regional flap)', 'Deep joint capsule/heterotopic ossification contracture (check X-ray if bony stop)', 'Keloid band'],
      classification: 'Linear (band/web) vs Diffuse (sheet/broad) post-burn contracture; McCauley classification (Grades I–IV based on severity/ROM).',
      investigations: ['Clinical photography + goniometric ROM recording.', 'Elbow X-ray only if rigid bony block or suspected heterotopic ossification.'],
      management: [
        'Wait for scar maturation (~9–18 months) unless functional emergency (e.g., severe ectropion, microstomia, progressive joint subluxation in a growing child).',
        'For discrete linear band with pliable adjacent skin: Single or multiple-in-series 60° Z-plasty (breaks linear tension, rotates scar into flexion crease).',
        'If residual deficit or inadequate local tissue: transverse incisional release across max tension point + FTSG (preferred over STSG for less secondary contraction) or regional flap (e.g., lateral arm/perforator flap).'
      ],
      procedure: 'Multiple 60° Z-plasties (or single large 60° Z-plasty if sufficient lateral skin laxity).',
      operative_steps: [
        'Mark central limb along the crest of the tightest linear contracture cord.',
        'Mark two equal-length lateral limbs at 60° angles from opposite ends of the central limb (forms equal triangles A and B).',
        'Infiltrate dilute adrenaline solution; incise through full thickness of skin and scarred dermis into healthy subcutaneous tissue.',
        'Elevate triangular flaps sharply, staying superficial to deep fascia (protect brachial artery & median nerve in antecubital fossa).',
        'Check complete elbow extension; if deep fascia is tight, carefully divide fibrotic bands under vision.',
        'Transpose flaps A and B smoothly (central limb rotates 90°), inset with tension-free interrupted dermal + monofilament skin sutures; slightly round flap tips to prevent necrosis.'
      ],
      anatomy: [
        'Antecubital fossa contents (lateral → medial — "TAN"): Tendon (biceps), Artery (brachial), Nerve (median); superficial veins (cephalic, basilic, median cubital).',
        'Z-plasty theoretical gains: 30° ≈ 25%, 45° ≈ 50%, 60° ≈ 75%, 75° ≈ 100%, 90° ≈ 120% (note: real in-vivo gain is less due to tissue elasticity).'
      ],
      complications: [
        'Flap tip necrosis (most common — due to acute angles, excessive tension, or scarred tip tissue).',
        'Wound dehiscence, haematoma, infection, neurovascular injury.',
        'Contracture recurrence → prevent with post-op extension splinting & physiotherapy.'
      ],
      examiner_points: [
        'Why multiple small Z-plasties instead of one huge Z-plasty? They recruit less transverse width, distort landmarks less, and produce smaller scars while achieving the same cumulative lengthening.',
        'Remember: length gain in one axis always borrows width from the perpendicular axis.',
        'Post-op scar management: silicone gel sheeting, compression garment, massage, sun protection, night-time static extension splint for 3–6 months.'
      ]
    },
    references: [
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Local Flaps & Z-Plasty.',
      'Neligan PC. Plastic Surgery (Vol. 1 & 4) — Burn Reconstruction & Scar Management.',
      'Borges AF. Principles of Z-plasty & Scar Revision (Classic Plastic Surgery Principles).'
    ]
  },

  // ===================== B. HAND SURGERY (3) =====================
  {
    id: 'st-hand-01',
    slug: 'zone-2-flexor-tendon-laceration',
    category_id: 'cat-hand',
    subtopic: 'Flexor tendon injuries',
    title: 'Zone II Flexor Tendon Laceration ("No Man\'s Land")',
    patient_age: '28 years',
    patient_gender: 'Male',
    presenting_complaint: 'Clean glass laceration across volar aspect of right index and middle fingers with inability to flex digits.',
    scenario: 'A 28-year-old right-hand-dominant chef cut the volar surface of his right index and middle fingers over the proximal phalanx on a broken glass 4 hours ago. Bleeding stopped with direct pressure.',
    exam_findings: 'Oblique 2.5 cm laceration over the volar proximal phalanx of right index finger. Normal resting cascade is lost — index and middle fingers lie abnormally extended. Unable to flex PIP or DIP independently. Capillary refill <2 seconds, radial border of index finger shows absent two-point discrimination (>10 mm).',
    vitals: { 'Injury Age': '4 hours', 'Perfusion': 'Warm, pink', 'Tetanus': 'Up to date' },
    investigations_text: 'Plain AP/lateral radiographs of right hand: no fracture, no radio-opaque glass foreign body.',
    is_image_based: 1,
    interactive_tool: '',
    anatomical_region: 'Right Index & Middle Fingers — Flexor Zone II',
    procedure_name: 'Primary 4-strand core + epitendinous repair of FDP/FDS + radial digital nerve coaptation',
    diagnosis_name: 'Complete Zone II FDS & FDP Laceration with Radial Digital Nerve Injury',
    difficulty: 'Core FCPS',
    estimated_minutes: 8,
    tags: ['hand', 'flexor tendon', 'zone ii', 'no mans land', 'kessler', 'pulley', 'digital nerve'],
    media: [
      {
        title: 'Flexor Tendon Zones of the Hand (Palmar Aspect)',
        caption: 'Illustrative diagram demonstrating Verdan Flexor Zones I–V, A1–A5 pulleys, and FDS/FDP relationship.',
        source_label: 'Illustrative Educational Diagram — Not a patient photograph',
        file_path: '/diagrams/hand_flexor_zones.jpg',
        mime_type: 'image/jpeg',
        is_illustrative: 1
      }
    ],
    tasks: [
      { id: 't1', question: 'Identify the anatomical zone of injury and explain why it is historically challenging.', marks: 3 },
      { id: 't2', question: 'How do you clinically test FDS and FDP separately, and what does the resting cascade indicate?', marks: 4 },
      { id: 't3', question: 'Which annular pulleys MUST be preserved during repair and what happens if they are lost?', marks: 3 },
      { id: 't4', question: 'Describe your operative steps for tendon retrieval, core/epitendinous repair, and digital nerve repair.', marks: 6 },
      { id: 't5', question: 'Outline your post-operative rehabilitation protocol and key complications.', marks: 4 }
    ],
    model_answer: {
      diagnosis: 'Complete Zone II ("No Man\'s Land") laceration of FDS and FDP tendons in the right index/middle fingers with concomitant radial digital nerve laceration (index).',
      key_findings: [
        'Loss of normal resting finger cascade (progressive flexion from index to little finger).',
        'Absent active PIP flexion (FDS) and DIP flexion (FDP) with intact capillary refill.',
        '2PD >10 mm along radial index border = digital nerve division.'
      ],
      differentials: ['Partial tendon laceration (triggering/pain with intact weak flexion)', 'Digital sheath haematoma/neuropraxia', 'Fracture/dislocation with pseudoparalysis'],
      classification: 'Verdan Flexor Zones: I (distal to FDS insertion, FDP only), II (FDS insertion to distal palmar crease / A1 pulley — "No Man\'s Land"), III (palm/lumbrical origin), IV (carpal tunnel), V (distal forearm).',
      investigations: ['Plain radiographs (AP/lateral/oblique) to exclude retained glass fragments or fractures.'],
      management: [
        'Emergency/urgent primary repair (ideally within 24–72 h; up to 2–3 weeks if clean and sheath open).',
        'Antibiotic prophylaxis (single dose pre-op), tetanus check, loupe magnification (2.5–3.5×), upper-arm tourniquet.',
        'Repair BOTH FDP and FDS (or at least one slip of FDS if tight) + microsurgical coaptation of digital nerve (8-0/9-0 nylon).'
      ],
      procedure: 'Brunner zig-zag exposure, 4-strand modified Kessler (or Adelaide/cruciate) core suture (3-0/4-0 non-absorbable braided) + running epitendinous suture (6-0 nylon/polypropylene).',
      operative_steps: [
        'Extend laceration via Bruner zig-zag incisions (never cross flexor crease perpendicularly).',
        'Identify neurovascular bundles carefully first — nerve lies volar/superficial to artery in the finger.',
        'Retrieve retracted proximal tendon stump via wrist/MCP flexion & milking (never grab tendon face with crushing forceps — use 25G needle to pin/hold); if markedly retracted, make separate palmar incision over A1 pulley and pass using feeding tube.',
        'Protect A2 (proximal phalanx) and A4 (middle phalanx) pulleys — perform selective venting of up to 50% of A2 or A4 / release C pulleys if needed to allow smooth glide without bowstringing.',
        'Perform 4-strand core repair (e.g. modified Kessler / cruciate) using 3-0/4-0 braided polyester or FiberWire with ≥7–10 mm bite purchase.',
        'Add circumferential running locking epitendinous suture (6-0 polypropylene) — reduces gapping and adds up to 20–50% strength.',
        'Repair radial digital nerve tension-free under loupes/microscope with 8-0/9-0 epineurial sutures.',
        'Test gliding through full passive range (no triggering or gapping >2 mm); apply dorsal blocking splint.'
      ],
      anatomy: [
        'Camper\'s chiasm: FDS splits into two slips around FDP over the proximal phalanx, then reunites beneath FDP to insert on middle phalanx.',
        'Crucial pulleys: A2 (proximal P1) and A4 (mid P2) prevent tendon bowstringing and loss of mechanical moment arm.',
        'Blood supply: Vincular system (dorsal) + synovial fluid diffusion within fibro-osseous sheath.'
      ],
      complications: [
        'Adhesions / stiffness (most common complication in Zone II).',
        'Repair rupture (poor technique, too few strands, gap, premature forceful grip).',
        'Pulley bowstringing (loss of A2/A4), flexion contracture, quadregia effect (if FDP shortened).',
        'Digital neuroma or cold intolerance.'
      ],
      examiner_points: [
        'Why 4-strand (or 6-strand) repair? To withstand early active motion forces (~30–40 N) and reduce rupture rates compared with 2-strand repair.',
        'Post-op Dorsal Blocking Splint (DBS): Wrist neutral to slight flexion (0–20°), MCP 30–50° flexion, IP joints straight (0°) — Manchester short splint is an accepted modern alternative.',
        'Rehabilitation: Early active/passive controlled motion (Belfast/Sheffield/Saint John or Kleinert/Duran principles) begun within 3–5 days with hand therapist.'
      ]
    },
    references: [
      'Wolfe SW, Pederson WC, Kozin SH, Cohen MS. Green\'s Operative Hand Surgery — Flexor Tendon Injury.',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Hand Trauma.',
      'Tang JB. Clinical Outcomes & Rehabilitation Guidelines for Flexor Tendon Repair.'
    ]
  },
  {
    id: 'st-hand-02',
    slug: 'fingertip-amputation-allen-classification',
    category_id: 'cat-hand',
    subtopic: 'Fingertip injuries',
    title: 'Distal Fingertip Amputation — Allen Classification & Flap Selection',
    patient_age: '34 years',
    patient_gender: 'Male',
    presenting_complaint: 'Transverse amputation through the distal nail bed and tuft of the right middle finger on a table saw.',
    scenario: 'A 34-year-old carpenter presents 2 hours after a clean transverse table-saw amputation of his right middle fingertip. The amputated tip was crushed and discarded at the workshop.',
    exam_findings: 'Clean transverse defect just distal to the lunula involving the distal third of the sterile nail matrix, pulp, and exposed distal phalanx tuft (4 mm exposed bone). Germinal matrix is intact. Active DIP flexion and PIP/MCP motion preserved.',
    vitals: { 'Injury Level': 'Mid-nail bed (tuft exposed)', 'Dominant Hand': 'Right', 'Smoker': 'No' },
    investigations_text: 'AP/lateral X-ray of right middle finger: transverse loss of distal tuft of P3; DIP joint intact.',
    is_image_based: 1,
    interactive_tool: '',
    anatomical_region: 'Right Middle Finger — Distal Phalanx (P3)',
    procedure_name: 'Atasoy (V-Y) volar advancement flap vs Cross-finger / Homodigital island flap',
    diagnosis_name: 'Allen Type III Fingertip Amputation (Right Middle Finger)',
    difficulty: 'Core FCPS',
    estimated_minutes: 6,
    tags: ['hand', 'fingertip', 'allen classification', 'atasoy', 'cross-finger flap', 'nail bed'],
    media: [
      {
        title: 'Allen Classification of Fingertip Amputations (Types I–IV)',
        caption: 'Illustrative sagittal schematic marking Types I to IV relative to nail plate, distal phalanx tuft, and lunula.',
        source_label: 'Illustrative Educational Diagram — Not a patient photograph',
        file_path: '/diagrams/allen_fingertip.svg',
        mime_type: 'image/svg+xml',
        is_illustrative: 1
      }
    ],
    tasks: [
      { id: 't1', question: 'Classify this injury using the Allen classification and define all four types.', marks: 4 },
      { id: 't2', question: 'When is healing by secondary intention appropriate, and why is it NOT ideal as sole treatment here if bone protrudes?', marks: 3 },
      { id: 't3', question: 'Compare reconstructive flap options based on amputation geometry (transverse, dorsal oblique, volar oblique).', marks: 5 },
      { id: 't4', question: 'Describe the operative steps of an Atasoy (volar V-Y) advancement flap and nail bed protection.', marks: 5 },
      { id: 't5', question: 'What complications may occur following fingertip reconstruction?', marks: 3 }
    ],
    model_answer: {
      diagnosis: 'Allen Type III transverse amputation of the right middle fingertip (exposed distal phalanx tuft, intact germinal matrix/lunula).',
      key_findings: [
        'Defect involves pulp, sterile nail bed, and distal phalanx bone — distal to lunula.',
        'Amputated part non-salvageable (crushed/discarded) → soft-tissue flap coverage needed over exposed bone without excessive shortening.'
      ],
      differentials: ['Allen Type II (no bone exposure)', 'Allen Type IV (proximal to lunula — risk of hook nail/nail loss)', 'FDP avulsion (jersey finger — always test DIP flexion!)'],
      classification: 'Allen Classification: Type I = pulp only; Type II = pulp + nail plate/bed (no bone); Type III = partial loss of distal phalanx + sterile matrix; Type IV = amputation proximal to the lunula (involves germinal matrix).',
      investigations: ['True AP & lateral radiographs of the injured digit to rule out proximal shaft fracture, DIP involvement, or foreign bodies.'],
      management: [
        'Goals: preserve length, restore durable sensate padded pulp, preserve nail aesthetics, early return to work.',
        'Options by orientation: Transverse / Dorsal oblique → Atasoy volar V-Y advancement (advances ~5 mm) or Kutler lateral V-Y flaps. Larger / Volar oblique → Reverse cross-finger / Cross-finger flap, Thenar flap (index/middle in young patients, risk of PIP stiffness), or Homodigital neurovascular island flap (e.g., Segmüller/Venkataswami).',
        'Do NOT routinely shorten bone aggressively just to close primarily (shortens finger & ruins nail support causing hook-nail).'
      ],
      procedure: 'Digital ring block, thorough debridement/irrigation, Atasoy volar V-Y advancement flap (or cross-finger flap if >5–8 mm defect).',
      operative_steps: [
        'Digital block (1–2% plain lidocaine) + finger tourniquet; irrigate copiously with normal saline.',
        'Ensure bone ends smoothly contoured (rongeur) slightly recessed if needed so sterile matrix sits supported.',
        'Mark equilateral/isosceles triangle on volar pulp with apex at DIP flexion crease and base at amputated edge (width = width of nail bed).',
        'Incise full thickness of dermis only — preserve subcutaneous vertical fibrous septae and neurovascular branches supplying the flap.',
        'Divide deep anchoring septae off the flexor tendon sheath carefully to allow tension-free distal advancement (~5 mm max).',
        'Suture distal base edge directly to the cut sterile matrix edge (6-0/7-0 absorbable) without tension; close donor limb as a Y.',
        'Apply non-adherent dressing + protective splint; check flap capillary refill.'
      ],
      anatomy: [
        'Sterile matrix adheres nail plate; germinal matrix (under nail fold & lunula) produces ~90% of nail plate.',
        'Atasoy flap relies on delicate radial/ulnar neurovascular twigs travelling through subcutaneous volar fibro-fatty septa.'
      ],
      complications: [
        'Hook-nail deformity (lack of distal bony support causing volar curving of nail plate).',
        'Cold intolerance (very common!), hypersensitivity/neuroma, nail ridging or split nail.',
        'Flap tip necrosis (tension or cutting deep septa/vessels), PIP joint stiffness (especially thenar flap in patients >30–40 y).'
      ],
      examiner_points: [
        'For pure volar skin loss <1 cm² without exposed bone, semi-occlusive dressing secondary intention gives superb sensibility and pulp contour.',
        'Never discard a clean amputated tip — evaluate for replantation (zone I/II) or composite cap graft (especially in young children).'
      ]
    },
    references: [
      'Wolfe SW et al. Green\'s Operative Hand Surgery — Fingertip Injuries & Nail Bed Repair.',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Soft Tissue Defects of the Hand.'
    ]
  },
  {
    id: 'st-hand-03',
    slug: 'suppurative-flexor-tenosynovitis-kanavel',
    category_id: 'cat-hand',
    subtopic: 'Hand infections',
    title: 'Acute Suppurative Flexor Tenosynovitis — Kanavel\'s Signs & Drainage',
    patient_age: '45 years',
    patient_gender: 'Female',
    presenting_complaint: 'Painful swollen right ring finger 36 hours after a rose-thorn puncture while gardening.',
    scenario: 'A 45-year-old woman with poorly controlled type 2 diabetes mellitus presents with rapidly worsening throbbing pain, swelling, and stiffness of her right ring finger 36 hours after pricking the volar PIP crease on a rose thorn.',
    exam_findings: 'Ring finger is held slightly flexed at rest with uniform fusiform swelling from tip to distal palmar crease. Severe tenderness directly along the volar flexor sheath from A1 to A5, and excruciating pain on gentle passive extension of the DIP/PIP joints. Low-grade fever 38.1°C.',
    vitals: { Temp: '38.1°C', HR: '98 bpm', 'Blood Glucose': '14.8 mmol/L', 'HbA1c': '9.2%' },
    investigations_text: 'WBC 15.2 × 10⁹/L, CRP 84 mg/L. Hand X-ray: diffuse soft-tissue swelling, no foreign body or osteomyelitis.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Right Ring Finger — Flexor Tendon Sheath',
    procedure_name: 'Emergent closed catheter irrigation (Michon/Neviaser technique) vs open Bruner drainage',
    diagnosis_name: 'Acute Suppurative Flexor Tenosynovitis (Pyogenic Flexor Tenosynovitis)',
    difficulty: 'Core FCPS',
    estimated_minutes: 6,
    tags: ['hand', 'infection', 'kanavel', 'tenosynovitis', 'drainage', 'diabetes'],
    media: [],
    tasks: [
      { id: 't1', question: 'What is the diagnosis and list Kanavel\'s four cardinal signs present in this patient?', marks: 4 },
      { id: 't2', question: 'List the most common causative organisms (including special exposures) and empirical antibiotic choice.', marks: 3 },
      { id: 't3', question: 'Which Michon stage determines closed catheter irrigation vs open drainage?', marks: 3 },
      { id: 't4', question: 'Describe the two-incision closed-sheath catheter irrigation technique step-by-step.', marks: 5 },
      { id: 't5', question: 'Briefly explain how radial/ulnar bursae communicate and the risk of a "horseshoe abscess".', marks: 3 }
    ],
    model_answer: {
      diagnosis: 'Acute pyogenic (suppurative) flexor tenosynovitis of the right ring finger — a true surgical hand emergency.',
      key_findings: [
        'Kanavel\'s 4 cardinal signs: (1) Flexed posture at rest, (2) Uniform fusiform swelling, (3) Tenderness along entire flexor tendon sheath, (4) Severe pain on passive extension (earliest/most sensitive).'
      ],
      differentials: ['Herpetic whitlow (DO NOT incise! — grouped vesicles, clears spontaneously)', 'Acute gout / pseudogout flare', 'Deep palmar space infection', 'Subcutaneous abscess / felon'],
      classification: 'Michon Classification: Stage I = increased exudative fluid; Stage II = purulent fluid / granulomatous synovium; Stage III = necrosis of tendon, pulleys, or sheath.',
      investigations: ['Plain X-ray (rule out foreign body, gas, osteomyelitis), FBC, CRP/ESR, blood glucose/HbA1c, pus Gram stain & culture (aerobic, anaerobic, +/- atypical mycobacteria/fungal if rose thorn/soil exposure persists).'],
      management: [
        'Strict glycaemic control, limb elevation, IV empirical broad-spectrum antibiotics immediately after planning urgent surgery (e.g., cover Staph aureus/MRSA + Strep + Gram-negatives in diabetics/soil exposure).',
        'Emergent surgical washout (do not delay >24 h — ischaemic tendon necrosis ensues rapidly due to raised sheath pressure).'
      ],
      procedure: 'Closed two-incision catheter irrigation for Michon Stage I–II; open Bruner sheath drainage & debridement for Stage III / immunocompromised refractory cases.',
      operative_steps: [
        'Perform under GA/regional block + tourniquet (gravity exsanguination — NEVER Esmarch bandage to avoid driving infection proximally!).',
        'Proximal incision: short transverse incision over the A1 pulley (distal palmar crease); open sheath, take deep fluid/tissue swabs for C&S.',
        'Distal incision: mid-axial or short transverse incision over the A5 pulley (distal to DIP crease).',
        'Insert a 16G/18G angiocatheter (or pediatric feeding tube) proximally into the sheath.',
        'Irrigate copiously (500–1000 mL warm normal saline — avoid harsh antiseptic inside tendon sheath) until effluent exiting distally runs crystal clear.',
        'Remove catheter (or leave in situ for 24–48 h intermittent irrigation per protocol — loosely approximate skin or leave open for drainage).',
        'If frank necrosis/slough (Stage III), convert to open Bruner incision leaving A2 and A4 pulleys intact.'
      ],
      anatomy: [
        'Index, middle, ring flexor sheaths typically end blindly near the A1 pulley (~distal palmar crease).',
        'Thumb sheath communicates with the radial bursa; little finger sheath communicates with the ulnar bursa → connection via Parona\'s space produces a "horseshoe abscess".'
      ],
      complications: [
        'Tendon necrosis & rupture, severe stiffness/flexion contracture, pulley destruction.',
        'Spread to deep palmar spaces, osteomyelitis, necrotizing soft-tissue infection (high risk in diabetes).'
      ],
      examiner_points: [
        'NEVER use an Esmarch elastic bandage for exsanguination in an infected limb — elevate arm for 2 minutes only.',
        'Always mention the differential of Herpetic Whitlow (incision causes severe secondary bacterial infection/systemic viraemia).',
        'In gardening/thorn injuries that fail standard therapy, consider atypical organisms (Sporothrix schenckii, Mycobacterium marinum).'
      ]
    },
    references: [
      'Wolfe SW et al. Green\'s Operative Hand Surgery — Acute Infections of the Hand.',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Hand Infections.'
    ]
  },

  // ===================== C. RECONSTRUCTIVE SURGERY (3) =====================
  {
    id: 'st-recon-01',
    slug: 'free-radial-forearm-flap-venous-congestion',
    category_id: 'cat-recon',
    subtopic: 'Flap monitoring',
    title: 'Free Radial Forearm Flap Compromise: Venous Congestion & Salvage',
    patient_age: '54 years',
    patient_gender: 'Male',
    presenting_complaint: 'Dusky, swollen intra-oral free radial forearm flap 14 hours after floor-of-mouth reconstruction.',
    scenario: 'A 54-year-old man underwent composite resection of floor-of-mouth SCC with unilateral neck dissection and immediate reconstruction using a free radial forearm fasciocutaneous flap (anastomosed to facial artery and common facial vein). At 04:00 (POD 1, 14 hours post-op), the nursing staff call because the flap looks darker.',
    history: 'Heavy smoker (30 pack-years). Mild hypotension overnight (BP dipped to 92/58 mmHg for 40 min, responded to bolus). Neck drain output has slowed suddenly over the last 2 hours.',
    exam_findings: 'Intra-oral skin paddle is swollen, tense, and violaceous/dusky blue. Capillary refill is brisk (<1 second) turning rapidly dark purple. Pinprick test yields immediate dark venous blood. Handheld Doppler over pedicle still shows a sharp arterial signal (diminished venous hum). Neck feels slightly fuller beneath the submandibular flap.',
    vitals: { HR: '104 bpm', BP: '112/70 mmHg', Temp: '36.9°C', Hb: '9.8 g/dL', 'Time Since Change': '~1 hour' },
    investigations_text: 'Bedside clinical assessment is diagnostic — DO NOT delay re-exploration waiting for CT angiography or lab results.',
    is_image_based: 1,
    interactive_tool: '',
    anatomical_region: 'Floor of Mouth / Neck (Microvascular Pedicle)',
    procedure_name: 'Emergent return to operating theatre for pedicle exploration & venous thrombectomy/revision',
    diagnosis_name: 'Acute Free Flap Venous Outflow Obstruction / Thrombosis (Likely Neck Haematoma + Pedicle Kink/Thrombus)',
    difficulty: 'High-Yield FCPS',
    estimated_minutes: 7,
    tags: ['reconstructive', 'free flap', 'flap failure', 'monitoring', 'venous congestion', 'microsurgery'],
    media: [
      {
        title: 'Free Flap Monitoring Matrix: Arterial vs Venous Compromise',
        caption: 'Illustrative bedside differentiation chart contrasting healthy flap, arterial insufficiency, and venous congestion.',
        source_label: 'Illustrative Educational Diagram — Not a patient photograph',
        file_path: '/diagrams/flap_monitoring.svg',
        mime_type: 'image/svg+xml',
        is_illustrative: 1
      }
    ],
    tasks: [
      { id: 't1', question: 'What is your diagnosis based on the flap signs, and contrast this with arterial insufficiency?', marks: 4 },
      { id: 't2', question: 'Outline your immediate bedside actions before the patient reaches the operating theatre.', marks: 3 },
      { id: 't3', question: 'What are the common extrinsic and intrinsic causes of venous compromise?', marks: 3 },
      { id: 't4', question: 'Describe your systematic steps during emergency theatre re-exploration and salvage.', marks: 6 },
      { id: 't5', question: 'If the flap cannot be salvaged surgically, mention temporary/adjunct salvage and secondary reconstructive options.', marks: 4 }
    ],
    model_answer: {
      diagnosis: 'Acute free flap venous congestion/thrombosis (note brisk <1 s refill, tense swelling, dark rapid pinprick bleed, preserved arterial signal, and fuller neck suggesting possible extrinsic haematoma compression).',
      key_findings: [
        'Venous congestion: dusky/violaceous colour, tense/swollen turgor, brisk cap refill (<1 s), rapid dark bleeding on pinprick.',
        'Sudden drop in neck drain output + neck fullness → strongly suspect blocked drain & expanding haematoma kinking the vein!'
      ],
      differentials: ['Arterial thrombosis (pale/white, deflated, absent refill, no bleeding)', 'Arterial spasm', 'Isolated edge bruising (normal pinprick centrally)'],
      classification: 'Flap compromise: Arterial vs Venous; Extrinsic (haematoma, tight closure, kink, neck position, tracheostomy tie) vs Intrinsic (technical anastomotic flaw, intimal flap, hypercoagulable state, thrombosis).',
      investigations: ['Clinical exam + handheld Doppler/implantable Doppler are decisive. Check Hb/coagulation en route only — NEVER delay theatre!'],
      management: [
        'Immediate bedside: alert senior microsurgeon & book emergent theatre (time-critical: salvage rate drops sharply after 4–6 h of thrombosis / "no-reflow" phenomenon).',
        'Correct systemic factors: warm room, normotension (avoid vasoconstrictors where possible), optimize oxygenation/fluids, reposition head/neck to neutral.',
        'Remove constricting neck dressings/tracheostomy ties; if tense expanding neck haematoma compromising airway/pedicle, cautiously release select skin sutures at bedside.'
      ],
      procedure: 'Emergency re-exploration of microvascular anastomosis under operating microscope.',
      operative_steps: [
        'Re-open neck incision gently; evacuate haematoma and release tight fascial/skin compression immediately.',
        'Inspect entire pedicle geometry for kinking, twisting, tension, or external compression.',
        'Perform empty-and-refill (milking) patency test distal to venous anastomosis under microscope.',
        'Apply warm papaverine/2% plain lidocaine for spasm if vessel is intact and merely constricted.',
        'If thrombosed/occluded: clamp, resect faulty anastomosis, perform gentle thrombectomy (Fogarty/heparinised saline irrigation), inspect intima.',
        'Re-anastomose to fresh recipient vein (e.g., EJV/IJV branch or use vein graft if short); give systemic heparin bolus per microsurgery protocol.',
        'Confirm bright brisk outflow + arterial inflow before closure; consider loose closure/skin graft over pedicle if swollen.'
      ],
      anatomy: [
        'Radial forearm flap based on radial artery and paired venae comitantes (± cephalic vein as supercharged superficial drainage).',
        'Internal jugular venous system has low pressure and reliable flow; kinking of redundant pedicle is a classic trap during neck closure.'
      ],
      complications: [
        'Irreversible "no-reflow" phenomenon → complete flap necrosis, fistula, carotid blowout risk (in head & neck).',
        'Donor-site issues: tendon exposure/graft loss on forearm if paratenon stripped.'
      ],
      examiner_points: [
        'Highest risk window for microvascular thrombosis: first 48–72 hours post-op (venous thrombosis is more common than arterial).',
        'If re-exploration succeeds cleanly, salvage rates are ~50–80% — early recognition is EVERYTHING.',
        'Medicinal leeches (Hirudo medicinalis) are a bridge ONLY for pure venous congestion when a vein cannot be re-anastomosed (require antibiotic prophylaxis against Aeromonas hydrophila — e.g., ciprofloxacin/co-trimoxazole!).',
        'Backup options if flap fails: contralateral RFFF/ALT free flap or pedicled pectoralis major myocutaneous (PMMC) flap.'
      ]
    },
    references: [
      'Neligan PC. Plastic Surgery (Vol. 1: Principles) — Microsurgery & Free Flap Monitoring.',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Free Tissue Transfer.',
      'Wei FC, Mardini S. Flaps and Reconstructive Surgery.'
    ]
  },
  {
    id: 'st-recon-02',
    slug: 'grade-4-sacral-pressure-sore',
    category_id: 'cat-recon',
    subtopic: 'Pressure sores',
    title: 'Stage IV Sacral Pressure Injury in a Paraplegic Patient',
    patient_age: '48 years',
    patient_gender: 'Male',
    presenting_complaint: 'Chronic non-healing 8 × 6 cm sacral ulcer exposing bone for 5 months.',
    scenario: 'A 48-year-old man with T10 traumatic paraplegia (5 years post-injury) presents with a foul-smelling sacral ulcer. Care at home has been inconsistent with prolonged supine wheelchair/bed rest.',
    exam_findings: '8 × 6 cm sacral defect with undermined edges, sloughy granulation base, and palpable hard exposed sacral bone centrally. Surrounding skin shows mild induration without fluctuant abscess. Moderate lower-limb spasticity noted.',
    vitals: { Temp: '37.4°C', Albumin: '2.6 g/dL', Hb: '9.4 g/dL', 'HbA1c': '6.1%', 'Pre-albumin': 'Low' },
    investigations_text: 'MRI pelvis shows focal cortical irregularity and marrow oedema at S3–S4 suggestive of chronic osteomyelitis. CRP 38 mg/L.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Sacrum / Gluteal Region',
    procedure_name: 'Two-stage surgical optimization + radical bursectomy/ostectomy + V-Y gluteal advancement or SGAP flap',
    diagnosis_name: 'NPUAP/EPUAP Stage IV Sacral Pressure Injury with Suspected Underlying Osteomyelitis',
    difficulty: 'Core FCPS',
    estimated_minutes: 7,
    tags: ['reconstructive', 'pressure sore', 'sacral', 'sgap', 'gluteal flap', 'osteomyelitis'],
    media: [],
    tasks: [
      { id: 't1', question: 'Stage this pressure injury using the NPUAP/EPUAP classification.', marks: 2 },
      { id: 't2', question: 'Why should you NOT perform definitive flap closure immediately today? Outline preoperative optimization.', marks: 5 },
      { id: 't3', question: 'Outline your surgical debridement principles including bone biopsy and osteomyelitis management.', marks: 4 },
      { id: 't4', question: 'Compare flap options for sacral reconstruction (gluteal V-Y advancement, SGAP, rotational gluteus flap).', marks: 5 },
      { id: 't5', question: 'What is the single most important post-operative cause of recurrence and how do you prevent it?', marks: 3 }
    ],
    model_answer: {
      diagnosis: 'Stage IV sacral pressure injury (NPUAP/EPUAP) with exposed bone and suspected chronic osteomyelitis in a malnourished, anaemic paraplegic patient.',
      key_findings: [
        'Exposed palpable bone = Stage IV.',
        'Albumin 2.6 g/dL, Hb 9.4 g/dL, spasticity, and suspected osteomyelitis → HIGH failure rate if closed immediately!'
      ],
      differentials: ['Marjolin\'s ulcer (biopsy chronic non-healing edges to exclude SCC)', 'Pilonidal sinus', 'Perianal/ischial fistula'],
      classification: 'NPUAP/EPUAP: Stage I (non-blanchable erythema), II (partial-thickness skin loss), III (full-thickness skin loss to fat), IV (exposed bone/tendon/muscle), Unstageable (obscured by slough/eschar), Deep Tissue Pressure Injury (DTPI).',
      investigations: ['MRI pelvis (gold standard for osteomyelitis & deep tract), deep bone biopsy & culture (prior to antibiotics), albumin/pre-albumin, Hb, CRP/ESR, colonoscopy/stool diversion consideration if faecal soiling.'],
      management: [
        'Pre-op optimization (SSKIN bundle): Nutrition (high protein 1.5–2 g/kg/day, target albumin >3.0–3.5, zinc/vitamin C), correct anaemia (Hb >10), treat spasticity (baclofen/diazepam — prevents shearing!), pressure off-loading (air-fluidized mattress), optimize diabetes/smoking cessation, urinary/bowel care (temporary colostomy only if refractory soiling).',
        'Stage 1: Radical debridement/pseudotumour excision + methylene blue tract staining + deep bone biopsy (shave osteotomy of infected bone) + negative-pressure wound therapy (NPWT/VAC) + targeted culture-directed antibiotics (4–6 weeks if confirmed osteomyelitis).',
        'Stage 2: Definitive durable flap closure once clean, patient optimized, and motivated.'
      ],
      procedure: 'Bilateral or unilateral gluteus maximus V-Y fasciocutaneous/myocutaneous advancement flap OR Superior Gluteal Artery Perforator (SGAP) flap.',
      operative_steps: [
        'Prone positioning with all bony prominences padded.',
        'Instil methylene blue into ulcer to delineate entire bursa/pseudotumour wall.',
        'Excise entire bursa, scarred skin rim, and bevel bony sacral prominence flat (preserve S2–S4 nerve roots if any continence).',
        'Raise large fasciocutaneous/myocutaneous V-Y advancement or SGAP flap (Doppler-map SGA perforators at junction of medial & middle thirds of line from PSIS to greater trochanter).',
        'Ensure tension-free central closure over closed-suction drains (keep 10–14 days); preserve future flap lifeboats by keeping incisions re-advancable.'
      ],
      anatomy: [
        'Superior gluteal artery exits greater sciatic foramen above piriformis (landmark: junction of medial 1/3 and middle 1/3 between PSIS and greater trochanter).',
        'Gluteus maximus is Mathes & Nahai Type III (dual dominant pedicles: SGA and IGA).'
      ],
      complications: [
        'Wound dehiscence / seroma / haematoma (most common early).',
        'Recurrence (up to 30–50% long term if home off-loading/social compliance fails).',
        'Persistent osteomyelitis, Marjolin\'s ulcer if neglected chronically.'
      ],
      examiner_points: [
        'Never burn bridges! Always design flaps (e.g., V-Y advancement or rotation) so they can be re-advanced later if recurrence occurs.',
        'Skin grafts alone FAIL over weight-bearing bony prominences due to shear/pressure.',
        'Spasticity tears suture lines apart — always address spasticity before surgery.'
      ]
    },
    references: [
      'NPUAP/EPUAP/PPPIA International Pressure Injury Clinical Practice Guidelines.',
      'Neligan PC. Plastic Surgery (Vol. 4: Lower Extremity, Trunk, & Burns) — Pressure Sores.',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Pressure Ulcers.'
    ]
  },
  {
    id: 'st-recon-03',
    slug: 'gustilo-3b-distal-tibia-free-flap',
    category_id: 'cat-recon',
    subtopic: 'Free flaps',
    title: 'Gustilo IIIB Open Distal Third Tibial Fracture — Soft Tissue Coverage',
    patient_age: '30 years',
    patient_gender: 'Male',
    presenting_complaint: 'Road traffic accident with exposed distal third right tibia lacking periosteum.',
    scenario: 'A 30-year-old motorcyclist sustained an open fracture of the distal third of his right tibia 48 hours ago. Orthopaedic team performed radical debridement, washout, and spanning external fixation. There is now a 7 × 5 cm anterior soft-tissue defect over the distal tibia with bare bone lacking periosteum.',
    history: 'Healthy non-smoker. No head, chest, or abdominal injury. Distal foot pulses (DP and PT) palpable and symmetric.',
    exam_findings: 'Clean debrided 7 × 5 cm wound at the junction of middle and distal thirds of right leg exposing bare cortex of tibia. No clinical infection. Good capillary refill in all toes.',
    vitals: { HR: '82 bpm', BP: '124/76 mmHg', Temp: '36.9°C', 'Time Post-Injury': '48 hours' },
    investigations_text: 'CT angiography of right lower limb: patent three-vessel runoff (anterior tibial, posterior tibial, peroneal arteries) with intact venae comitantes.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Right Leg — Distal Third Tibia',
    procedure_name: 'Free Anterolateral Thigh (ALT) or Gracilis/Latissimus Dorsi Flap',
    diagnosis_name: 'Gustilo-Anderson Type IIIB Open Distal Tibial Fracture Requiring Free Flap Coverage',
    difficulty: 'Core FCPS',
    estimated_minutes: 7,
    tags: ['reconstructive', 'gustilo', 'free flap', 'alt flap', 'lower limb', 'stsg', 'reconstructive ladder'],
    media: [],
    tasks: [
      { id: 't1', question: 'Classify this open fracture (Gustilo-Anderson) and explain why skin grafting alone will fail.', marks: 3 },
      { id: 't2', question: 'Contrast the classic "reconstructive ladder" with the modern "reconstructive elevator" for distal-third leg defects.', marks: 4 },
      { id: 't3', question: 'State the classic muscular flap zones of the leg (proximal, middle, distal thirds) and justify your flap choice.', marks: 4 },
      { id: 't4', question: 'Outline key BOA/BAPRAS (BOAST) orthoplastic standards regarding timing and recipient vessels.', marks: 4 },
      { id: 't5', question: 'Describe the pedicle anatomy of the free Anterolateral Thigh (ALT) flap and STSG vs FTSG concepts.', marks: 5 }
    ],
    model_answer: {
      diagnosis: 'Gustilo-Anderson Grade IIIB open distal-third right tibial fracture (extensive soft-tissue loss with exposed bare bone requiring vascularized flap coverage).',
      key_findings: [
        'Bare cortical bone stripped of periosteum cannot support granulation or skin graft take.',
        'Patent 3-vessel runoff on CT angiography enables safe microsurgical free flap transfer.'
      ],
      differentials: ['Gustilo IIIA (adequate soft tissue coverage possible)', 'Gustilo IIIC (associated arterial injury requiring revascularization)'],
      classification: 'Gustilo-Anderson Open Fracture Classification (I, II, IIIA, IIIB = needs flap, IIIC = vascular injury).',
      investigations: ['Plain X-rays, CT angiography (map recipient artery integrity & zone of injury), pre-op wound swabs, baseline bloods.'],
      management: [
        'Joint orthoplastic care from day 1 (BOAST/BAPRAS standards).',
        'Definitive soft-tissue coverage ideally within 72 hours of injury (dramatically reduces deep infection & non-union rates vs delayed >7 days).',
        'Recipient anastomosis performed OUTSIDE the zone of injury (often end-to-side to posterior tibial artery to preserve distal foot flow, or end-to-end if healthy 3-vessel runoff).'
      ],
      procedure: 'Free Anterolateral Thigh (ALT) fasciocutaneous flap (or free gracilis muscle + meshed STSG if small narrow defect needing obliteration of dead space).',
      operative_steps: [
        'Re-debride bone/soft tissue; confirm healthy bleeding bone edges.',
        'Dissect recipient vessels (commonly posterior tibial artery/venae comitantes via medial approach) proximal to zone of injury.',
        'Mark ALT axis from ASIS to superolateral border of patella; identify perforators with handheld Doppler within 3 cm circle of midpoint.',
        'Harvest ALT flap (suprafascial or subfascial) tracing septocutaneous/musculocutaneous perforator to descending branch of lateral circumflex femoral artery (LCFA).',
        'Perform microvascular arterial & venous anastomoses, verify patency, inset flap without tension over bone; protect with limb elevation & strict post-op flap checks.'
      ],
      anatomy: [
        'Classic leg flap thirds: Proximal 1/3 = Gastrocnemius muscle flap; Middle 1/3 = Soleus muscle flap; Distal 1/3 = Free flap (gold standard; occasionally reverse sural/propeller perforator flap in selected non-smoker/non-diabetic patients).',
        'STSG vs FTSG contrast: STSG (epidermis + variable dermis; takes better on less ideal beds, meshed expansion, heals donor by re-epithelialization, contracts MORE); FTSG (epidermis + entire dermis; better colour/texture/minimal contraction, donor closed primarily, requires superior vascularized bed).'
      ],
      complications: [
        'Flap failure/thrombosis, osteomyelitis/deep infection, tibial non-union, donor-site scarring/numbness (lateral femoral cutaneous nerve).',
        'DVT/PE — ensure chemical & mechanical VTE prophylaxis.'
      ],
      examiner_points: [
        'Reconstructive Elevator: jump straight to the optimal reconstruction (free flap) rather than wasting time failing on lower rungs (e.g., VAC + skin graft on bare bone).',
        'End-to-side anastomosis preserves distal perfusion in single/two-vessel legs.'
      ]
    },
    references: [
      'BAPRAS / BOA Standards for Trauma (BOAST) — Open Fractures.',
      'Neligan PC. Plastic Surgery (Vol. 4: Lower Extremity) — Tibial Defects.',
      'Wei FC, Mardini S. Flaps and Reconstructive Surgery — ALT Flap.'
    ]
  },

  // ===================== D. HEAD & NECK (3) =====================
  {
    id: 'st-hn-01',
    slug: 'nasal-ala-tip-subunit-reconstruction',
    category_id: 'cat-hn',
    subtopic: 'Nasal reconstruction',
    title: 'Full-Thickness Nasal Ala & Tip Defect — Burget & Menick Subunit Principle',
    patient_age: '62 years',
    patient_gender: 'Male',
    presenting_complaint: 'Post-Mohs surgical defect measuring 2.2 × 1.8 cm involving the left nasal ala and lateral tip.',
    scenario: 'A 62-year-old retired teacher underwent Mohs micrographic excision for a recurrent morpheaform basal cell carcinoma of the left lower nose. Histological margins are confirmed clear. He presents with a full-thickness defect involving >60% of the left alar subunit and encroaching on the left nasal tip.',
    history: 'Fair skin, significant sun exposure. Ex-smoker (quit 12 years ago). No anticoagulant use. Wants the most natural functional and aesthetic outcome.',
    exam_findings: '2.2 × 1.8 cm full-thickness defect crossing the left alar crease/tip border; external skin, lower lateral cartilage (lateral crus), and internal vestibular lining are missing over a 1.0 cm zone. Patent contralateral airway.',
    vitals: { Margins: 'Clear (Mohs)', 'Defect Layers': 'Cover + Support + Lining', 'Size': '2.2 × 1.8 cm' },
    investigations_text: 'Final Mohs pathology confirms tumour-free deep and peripheral margins.',
    is_image_based: 1,
    interactive_tool: '',
    anatomical_region: 'Left Nasal Ala & Tip',
    procedure_name: '3-layer reconstruction: lining (mucosal/hinged/FTSG) + conchal/septal cartilage support + Paramedian Forehead Flap',
    diagnosis_name: 'Post-Mohs Full-Thickness Defect of Left Nasal Ala (>50% Subunit) & Tip',
    difficulty: 'High-Yield FCPS',
    estimated_minutes: 8,
    tags: ['head and neck', 'nasal reconstruction', 'burget menick', 'forehead flap', 'subunit', 'bcc'],
    media: [
      {
        title: 'Aesthetic Nasal Subunits & Defect Mapping',
        caption: 'Illustrative three-quarter schematic showing nasal subunits (dorsum, tip, columella, sidewalls, alae, soft triangles) and hatched defect at the left ala/tip border.',
        source_label: 'Illustrative Educational Diagram — Not a patient photograph',
        file_path: '/diagrams/nasal_subunits.jpg',
        mime_type: 'image/jpeg',
        is_illustrative: 1
      }
    ],
    tasks: [
      { id: 't1', question: 'List the nine aesthetic nasal subunits and state Burget & Menick\'s ">50% subunit rule".', marks: 4 },
      { id: 't2', question: 'What three anatomical layers MUST be reconstructed in a full-thickness nasal defect?', marks: 3 },
      { id: 't3', question: 'Why is a bilobed flap or skin graft unsuitable here, and why is the Paramedian Forehead Flap (PMFF) the gold standard?', marks: 4 },
      { id: 't4', question: 'Describe the axial blood supply, landmark design, and 2- or 3-stage operative plan of the PMFF.', marks: 6 },
      { id: 't5', question: 'List key complications and patient counselling points prior to stage 1.', marks: 3 }
    ],
    model_answer: {
      diagnosis: 'Full-thickness post-Mohs nasal defect (>50% of left alar subunit with alar margin loss) requiring 3-layer subunit reconstruction.',
      key_findings: [
        'Missing all 3 layers: external skin cover, structural cartilaginous support, internal mucosal lining.',
        'Involves >50% of the convex left ala — excising remaining subunit skin places scars hidden in natural subunit borders.'
      ],
      differentials: ['Bilobed flap (useful ONLY for partial-thickness tip/ala defects ≤1.5 cm)', 'Nasolabial flap (good alternative for isolated alar skin defects)', 'Prosthesis (if high-risk recurrence / unfit for staged surgery)'],
      classification: 'Burget & Menick 9 Aesthetic Nasal Subunits: 3 unpaired (dorsum, tip, columella) + 3 paired (sidewalls, alae, soft triangles).',
      investigations: ['Confirm final clear histological margins prior to flap coverage (never bury residual tumour beneath a forehead flap).'],
      management: [
        '3-Layer Reconstruction: (1) Internal lining — ipsilateral septal mucoperichondrial hinge flap, turnover skin flap, or folded forehead flap/prefabricated graft; (2) Structural support — auricular conchal bowl cartilage batten graft (recreates alar rim contour & prevents collapse/notching!); (3) External cover — Paramedian Forehead Flap (PMFF).',
        'Complete remaining left alar subunit excision if >50% lost so perimeter scars fall within alar crease and alar rim.'
      ],
      procedure: 'Staged Paramedian Forehead Flap (PMFF) + Conchal Cartilage Batten Graft + Internal Lining.',
      operative_steps: [
        'Stage 1: Confirm template from contralateral normal ala (foil pattern). Reconstruct internal lining (e.g., septal mucoperichondrial flap).',
        'Harvest auricular conchal cartilage graft (via posterior/anterior incision), carve curved batten to span alar rim/tip and suture securely to lining.',
        'Mark PMFF pedicle base centered on ipsilateral (or contralateral) supratrochlear artery (~1.7–2.2 cm from facial midline at medial brow/corrugator crease; confirm with Doppler). Keep narrow pedicle base (~1.2–1.5 cm) for easy arc of rotation.',
        'Elevate flap distal-to-proximal: subcutaneous distally (if 2-stage) or full-thickness frontalis (if 3-stage in smokers), transitioning deep to corrugator/subperiosteal near supraorbital rim to protect vessel.',
        'Inset accurately onto nasal defect; close forehead donor defect primarily as far as tension-free, leaving superior apex to heal by secondary intention (remarkably good scar!).',
        'Stage 2 (3 weeks later): Divide pedicle, inset proximal brow base (keep eyebrow position symmetric!), debulk excess subcutaneous tissue/frontalis if needed.'
      ],
      anatomy: [
        'Supratrochlear artery exits supraorbital/supratrochlear notch ~1.7–2.2 cm lateral to midline, crosses superficial to corrugator & deep to orbicularis, enters frontalis and runs superficially in subdermal plane above mid-forehead.',
        'Avoid aggressive thinning in active smokers — use 3-stage Menick modification (raise full thickness → debulk at 3 wks → divide at 6 wks).'
      ],
      complications: [
        'Alar notching / external nasal valve collapse (if cartilage support omitted!).',
        'Pincushioning/trapdoor deformity, distal flap necrosis (smokers/too thin), brow asymmetry, bulky intranasal airway obstruction.'
      ],
      examiner_points: [
        'Why ALWAYS reconstruct lining? Unlined deep surface contracts violently inward, pulling the alar rim up and closing the nostril.',
        'Forehead skin matches nasal colour, texture, and thickness better than any distant flap or graft.',
        'Remember: warn the patient honestly about the cosmetic appearance of the forehead pedicle bridge for 3 weeks between stages!'
      ]
    },
    references: [
      'Burget GC, Menick FJ. Aesthetic Reconstruction of the Nose (Subunit Principle).',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Nasal Reconstruction.',
      'Neligan PC. Plastic Surgery (Vol. 3: Craniofacial, Head & Neck).'
    ]
  },
  {
    id: 'st-hn-02',
    slug: 'lower-lip-scc-karapandzic-reconstruction',
    category_id: 'cat-hn',
    subtopic: 'Lip reconstruction',
    title: 'Full-Thickness Lower Lip SCC (45% Defect) — Karapandzic vs Abbe/Estlander',
    patient_age: '58 years',
    patient_gender: 'Male',
    presenting_complaint: 'Ulcerated, crusted 2.5 cm lesion on central lower lip for 9 months.',
    scenario: 'A 58-year-old farmer with heavy sun exposure presents with a biopsy-proven well-differentiated squamous cell carcinoma of the central lower lip. After excision with adequate oncological margins, a full-thickness central lower lip defect measuring 45% of lip width results (commissures intact).',
    history: 'Smoker, works outdoors without lip sun protection. No palpable cervical lymphadenopathy on clinical exam.',
    exam_findings: 'Central full-thickness defect representing ~45% of lower lip width, preserving both oral commissures. Dentures worn (note microstomia risk!). Normal facial nerve function.',
    vitals: { Histology: 'Well-diff. SCC', Defect: '45% Central Lower Lip', Nodes: 'cN0' },
    investigations_text: 'Neck ultrasound: benign reactive level I nodes bilaterally; staging chest X-ray/CT clear.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Lower Lip (Central 45%)',
    procedure_name: 'Karapandzic flap (innervated orbicularis advancement-rotation) vs Abbe lip-switch flap',
    diagnosis_name: '45% Central Full-Thickness Lower Lip Defect Post-SCC Excision',
    difficulty: 'Core FCPS',
    estimated_minutes: 7,
    tags: ['head and neck', 'lip reconstruction', 'karapandzic', 'abbe', 'estlander', 'scc'],
    media: [],
    tasks: [
      { id: 't1', question: 'State the classic defect-size algorithm for full-thickness lower lip reconstruction (<1/3, 1/3–2/3, >2/3).', marks: 4 },
      { id: 't2', question: 'Why is functional oral competence critical, and compare the Karapandzic flap vs Abbe flap in this denture-wearing patient?', marks: 5 },
      { id: 't3', question: 'Describe the blood supply, nerve preservation, and key operative steps of the Karapandzic flap.', marks: 5 },
      { id: 't4', question: 'Contrast the Abbe flap vs Estlander flap (location, staging, pedicle).', marks: 3 },
      { id: 't5', question: 'List major complications of large lower lip reconstructions.', marks: 3 }
    ],
    model_answer: {
      diagnosis: 'Full-thickness central lower lip defect (~45% width) following SCC resection requiring functional sphincteric reconstruction.',
      key_findings: [
        'Defect 1/3 to 2/3 width with preserved oral commissures → classic indication for Karapandzic (1-stage, sensate/motor-innervated) or Abbe cross-lip flap (2-stage, less microstomia!).',
        'Patient wears dentures → MICROSTOMIA is a major practical concern with Karapandzic (must counsel or consider Abbe/commissuroplasty).'
      ],
      differentials: ['Keratoacanthoma', 'Actinic cheilitis / premalignant leucoplakia', 'Basal cell carcinoma (more common upper lip)'],
      classification: 'Full-Thickness Lower Lip Defect Algorithm: <1/3 (30%) = Primary V/W-shaped excision & closure; 1/3–2/3 (30–65%) = Central: Karapandzic or Abbe | Lateral/Commissure: Estlander; >2/3 (65–100%) = Webster-Bernard, bilateral Karapandzic + Abbe, or Radial Forearm Free Flap (with palmaris longus sling).',
      investigations: ['Incisional/punch biopsy for diagnosis, neck ultrasound/CT for nodal staging (lower lip SCC metastasizes more readily than BCC — level IA/IB submental/submandibular nodes).'],
      management: [
        'Oncological margins: 6–10 mm clear margin for lower lip SCC (verify deep/peripheral clearance).',
        'Preserve sensation & motor orbicularis sphincter for oral competence (prevent drooling & allow speech/eating).'
      ],
      procedure: 'Karapandzic Flap (single-stage circumoral innervated myocutaneous flap) — OR Abbe Cross-Lip Flap (staged) if denture insertion priority.',
      operative_steps: [
        'Mark bilateral curvilinear circumoral incisions placed in the labiomental crease and nasolabial folds extending upward around commissures.',
        'Incise skin ONLY first (preserve underlying orbicularis oris muscle!).',
        'Use meticulous blunt spreading dissection (tenotomy scissors) to mobilize orbicularis fibers while identifying and PRESERVING buccal/marginal mandibular facial nerve twigs and superior/inferior labial arteries entering laterally.',
        'Divide oral mucosa minimally along the base only as required to allow tension-free medial rotation.',
        'Advance both halves centrally and close in 3 exact layers: mucosa → orbicularis muscle sphincter → dermis/skin with meticulous vermilion-cutaneous (white roll) alignment.'
      ],
      anatomy: [
        'Labial arteries (superior & inferior) arise from facial artery near commissure and run deep/submucosally between orbicularis oris and oral mucosa at the level of the vermilion border.',
        'Abbe vs Estlander: Abbe = central/non-commissure 2-stage lip-switch (divide pedicle at 2–3 weeks); Estlander = lateral/commissure-involving 1-stage lip-switch (blunts commissure).'
      ],
      complications: [
        'Microstomia (classic hallmark complication of Karapandzic — interferes with dentures/dental hygiene/eating; treat with secondary commissuroplasty if severe).',
        'Drooling / oral incompetence (especially with static adynamic flaps like Webster-Bernard or free flaps), vermilion step-off notching, sensory loss, local recurrence.'
      ],
      examiner_points: [
        'A 1 mm step-off at the white roll (vermilion-cutaneous border) is visibly obvious from across a room — always tattoo/score the white roll BEFORE injecting local anaesthetic!',
        'Lower lip lymphatic drainage goes first to submental (IA) and submandibular (IB) nodes — always examine the neck!'
      ]
    },
    references: [
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Lip Reconstruction.',
      'Neligan PC. Plastic Surgery (Vol. 3: Craniofacial, Head & Neck) — Perioral Reconstruction.'
    ]
  },
  {
    id: 'st-hn-03',
    slug: 'zmc-fracture-facial-nerve-laceration',
    category_id: 'cat-hn',
    subtopic: 'Facial fractures',
    title: 'Zygomaticomaxillary Complex (ZMC) Fracture & Cheek Laceration',
    patient_age: '29 years',
    patient_gender: 'Male',
    presenting_complaint: 'Blunt facial trauma and glass cheek laceration with cheek flattening, diplopia, and infraorbital numbness.',
    scenario: 'A 29-year-old man presents after an assault involving a blunt object and broken bottle to the left cheek. He complains of double vision on upward gaze, numbness of the left upper lip and cheek, and difficulty opening his mouth fully.',
    exam_findings: 'Periorbital ecchymosis, mild left malar flattening, palpable step-off at left infraorbital rim, subtle restriction of upward gaze with binocular diplopia. Decreased light touch in left V2 distribution. Deep 4 cm vertical laceration across the left mid-cheek anterior to the parotid edge; subtle flattening of left nasolabial fold/upper lip droop on smiling.',
    vitals: { GCS: '15/15', 'Visual Acuity': '6/6 bilateral (intact)', Pupils: 'Equal & reactive, no RAPD' },
    investigations_text: 'Non-contrast CT face (axial + coronal + 3D): displaced left ZMC fracture (ZF suture, infraorbital rim, zygomaticomaxillary buttress, zygomatic arch) with small orbital floor step-off; no retrobulbar haematoma.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Left Midface / Orbit / Cheek',
    procedure_name: 'ORIF of ZMC fracture + Exploration/repair of facial nerve branch (if lateral to lateral canthus)',
    diagnosis_name: 'Displaced Left ZMC ("Tetrapod") Fracture with V2 Neurapraxia & Suspected Buccal Branch CN VII Laceration',
    difficulty: 'Core FCPS',
    estimated_minutes: 7,
    tags: ['head and neck', 'facial fracture', 'zmc', 'diplopia', 'facial nerve', 'laceration'],
    media: [],
    tasks: [
      { id: 't1', question: 'What are the four buttress articulations of a ZMC ("tetrapod") fracture?', marks: 4 },
      { id: 't2', question: 'Explain the cause of trismus and V2 numbness, and name the mandatory ocular exam before any fixation.', marks: 4 },
      { id: 't3', question: 'Describe standard surgical approaches for ZMC exposure and reduction.', marks: 4 },
      { id: 't4', question: 'Regarding the cheek laceration, state the anatomical landmark line predicting whether a facial nerve laceration needs microsurgical repair.', marks: 4 },
      { id: 't5', question: 'Outline key complications of ZMC surgery and orbital floor exploration.', marks: 4 }
    ],
    model_answer: {
      diagnosis: 'Displaced left Zygomaticomaxillary Complex (ZMC) tetrapod fracture with orbital floor involvement, trismus, V2 infraorbital neurapraxia, and suspected distal buccal branch facial nerve injury.',
      key_findings: [
        'Classic triad/tetrad: malar flattening, infraorbital rim step-off, V2 paraesthesia, trismus (zygomatic arch impinging on coronoid process of mandible), subconjunctival haemorrhage without posterior limit.',
        'Mandatory ophthalmologic check: visual acuity, pupils (exclude RAPD), extraocular movements, intraocular pressure (rule out retrobulbar haematoma!).'
      ],
      differentials: ['Isolated zygomatic arch fracture', 'Isolated orbital blowout fracture', 'Le Fort II/III fracture (test maxillary stability/occlusion)'],
      classification: 'Zingg ZMC Classification (A = isolated 1 pillar; B = complete monofragment tetrapod; C = multifragmentary comminuted).',
      investigations: ['Fine-cut non-contrast CT face with axial, coronal, sagittal, and 3D reconstructions. Ophthalmology consultation.'],
      management: [
        'Rule out vision-threatening retrobulbar haematoma FIRST (pain, proptosis, tense orbit, ↓acuity, RAPD → immediate lateral canthotomy & inferior cantholysis!).',
        'Facial laceration: Check vertical line dropped from LATERAL CANTHUS. Injuries lateral to lateral canthus require exploration & microsurgical repair (ideally within 72 h while distal nerve stumps still respond to electrical stimulator!). Medial to lateral canthus usually recover spontaneously due to rich cross-arborization.',
        'ZMC ORIF (once acute swelling subsides ~5–10 days, or concurrently if urgent exploration): sequence reduction & rigid titanium plate fixation (2- or 3-point fixation: ZF suture + ZM buttress ± infraorbital rim).'
      ],
      procedure: 'ORIF ZMC (upper blepharoplasty/lateral brow + intraoral maxillary sulcus/Keen + transconjunctival/subciliary approach) + Parotid duct/CN VII check.',
      operative_steps: [
        'Confirm intact corneal protection & forced duction test pre-reduction.',
        'Expose ZF suture (lateral brow/upper blepharoplasty crease), ZM buttress (upper gingivobuccal sulcus — Keen), and infraorbital rim (transconjunctival/subciliary — lower ectropion risk with transconjunctival).',
        'Reduce zygoma (Carroll-Girard screw or Gillies temporal lift deep to deep temporal fascia — superficial to temporalis muscle!).',
        'Fixate zygomaticomaxillary buttress (L-plate 1.5–2.0 mm) & ZF suture (1.3–1.5 mm) checking symmetry with sphenozygomatic suture inside lateral orbit (most reliable 3D alignment key!).',
        'Repeat forced duction test; reconstruct orbital floor defect (titanium mesh/porous polyethylene/resorbable plate) if >50% defect, enophthalmos >2 mm, or entrapment.',
        'Explore cheek laceration: inspect Stensen\'s parotid duct (cannulate intraorally near upper 2nd molar if mid-cheek line crossed) and repair cut nerve branch with 9-0/10-0 epineurial sutures.'
      ],
      anatomy: [
        'Four ZMC articulations: (1) Zygomaticofrontal (ZF), (2) Zygomaticomaxillary (ZM), (3) Zygomaticotemporal (arch), (4) Zygomaticosphenoidal (lateral orbital wall — gold-standard internal alignment check).',
        'Stensen\'s duct & buccal branch lie close along the middle third of a line from tragus to mid-upper lip/oral commissure.'
      ],
      complications: [
        'Enophthalmos (under-restored orbital volume), persistent diplopia, malar asymmetry, infraorbital numbness.',
        'Ectropion/entropion (subciliary incision has higher ectropion risk than transconjunctival).',
        'Retrobulbar haematoma / blindness (rare catastrophic emergency — always check pupil reactivity post-op!).'
      ],
      examiner_points: [
        'Why explore facial nerve injuries within 72 hours? After ~72 hours, neurotransmitter stores in distal axonal stumps deplete (Wallerian degeneration), so nerve stimulators can no longer identify distal branches!',
        'Forced duction test distinguishes mechanical muscle entrapment from oedema/CN III neuropraxia.'
      ]
    },
    references: [
      'AO Foundation (AO CMF) Surgery Reference — Zygomaticomaxillary Complex Fractures.',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Facial Fractures & Facial Nerve Injuries.'
    ]
  }
];
