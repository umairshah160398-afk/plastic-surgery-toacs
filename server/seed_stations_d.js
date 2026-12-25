// Additional FCPS Plastic Surgery TOACS Practice Stations — Categories E–H (11 stations)
// All stations are explicitly labelled AI-Generated Practice Cases referencing established textbooks & guidelines.

export const STATIONS_D = [
  // ===================== E. CONGENITAL ANOMALIES (+3) =====================
  {
    id: 'st-cong-04',
    slug: 'polydactyly-wassel-thumb-duplication',
    category_id: 'cat-cong',
    subtopic: 'Polydactyly',
    title: 'Thumb Duplication (Preaxial Polydactyly) — Wassel Classification',
    patient_age: '10 months',
    patient_gender: 'Male',
    presenting_complaint: 'Duplicate right thumb (bifid thumb) noticed at birth.',
    scenario: 'A 10-month-old boy presents with two thumb digits on his right hand sharing a broad metacarpal head. The ulnar duplicate thumb is slightly larger, straighter, and closer to the natural web axis.',
    history: 'Healthy infant; no family history of limb anomalies. No cardiac or syndromic features.',
    exam_findings: 'Duplicate right thumb bifurcating at the level of the MCP joint. Radial duplicate is smaller/hypoplastic; ulnar duplicate has better pinch alignment and stable IP joint. Both move weakly with wrist flexion.',
    vitals: { Age: '10 months', Side: 'Right', 'Larger Digit': 'Ulnar duplicate' },
    investigations_text: 'PA & lateral X-rays of right hand: duplicate proximal and distal phalanges articulating with a single broadened 1st metacarpal head (Wassel Type IV).',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Right Thumb (1st Ray)',
    procedure_name: 'Excision of hypoplastic radial thumb + RCL & APB reconstruction ("spare-parts" procedure)',
    diagnosis_name: 'Wassel Type IV Preaxial (Radial) Polydactyly — Right Thumb Duplication',
    difficulty: 'Core FCPS',
    estimated_minutes: 6,
    tags: ['congenital', 'polydactyly', 'wassel', 'thumb duplication', 'preaxial', 'postaxial'],
    media: [],
    tasks: [
      { id: 't1', question: 'Classify thumb duplication using the Wassel Classification (Types I–VII) and state which type is most common.', marks: 4 },
      { id: 't2', question: 'Why is simple surgical "snip excision" of the radial thumb disastrous, and what is the "spare-parts" philosophy?', marks: 4 },
      { id: 't3', question: 'Which thumb is usually preserved (radial vs ulnar) and why?', marks: 2 },
      { id: 't4', question: 'Describe the key operative steps (ligament, thenar muscle, tendon, osteotomy).', marks: 5 },
      { id: 't5', question: 'Contrast preaxial vs postaxial polydactyly (genetics and syndromic associations).', marks: 3 }
    ],
    model_answer: {
      diagnosis: 'Right Wassel Type IV preaxial (radial) thumb duplication — the most common pattern (~40–45% of thumb duplications).',
      key_findings: [
        'Always obtain radiographs BEFORE planning surgery to classify exact level of bony duplication/bifurcation.',
        'Ulnar thumb is generally preserved so its ulnar collateral ligament (UCL) — critical for pinch — remains untouched.'
      ],
      differentials: ['Triphalangeal thumb (Wassel Type VII — check Holt-Oram / Fanconi)', 'Bilhaut-Cloquet procedure candidate (if two equal-sized symmetric hypoplastic thumbs)'],
      classification: 'Wassel Classification (odd = bifid; even = complete duplication, distal → proximal): I Bifid P2 · II Duplicate P2 · III Bifid P1 · IV Duplicate P1 (MOST COMMON!) · V Bifid MC1 · VI Duplicate MC1 · VII Triphalangeal thumb.',
      investigations: ['PA/lateral hand X-rays (assess articular surface width, alignment, joint sharing).'],
      management: [
        'Optimal timing: ~12 months of age.',
        'Never amputate one thumb blindly — preserve & reconstruct using "spare parts" from the excised duplicate (skin flap, RCL, periosteum, APB insertion, balanced tendons).'
      ],
      procedure: 'Radial Duplicate Excision + RCL/APB Reinsertion + Metacarpal Head Contouring (± Closing-Wedge Osteotomy).',
      operative_steps: [
        'Plan zig-zag incision retaining excess dorsal/volar radial skin flap to augment pulp & avoid narrow scar.',
        'Raise RCL + periosteal sleeve intact off the excised radial duplicate base.',
        'Detach APB tendon carefully off the radial thumb for transfer to preserved ulnar thumb base.',
        'Excise radial duplicate bone; contour protruding radial metacarpal head smoothly.',
        'Re-attach RCL + APB securely to preserved ulnar proximal phalanx base.',
        'Perform closing-wedge osteotomy if >15–20° angulation (prevents progressive Z-deformity). Thumb spica cast 4 weeks.'
      ],
      anatomy: ['Ulnar collateral ligament (UCL) of thumb MCP provides pinch stability — why preserving the ulnar duplicate is favoured.'],
      complications: ['Progressive Z-deformity (commonest late problem), joint instability (missed RCL), small/hypoplastic thumb, stiffness, nail deformity (in Bilhaut-Cloquet).'],
      examiner_points: [
        'Preaxial (radial) polydactyly is usually sporadic/unilateral (check Fanconi anaemia if hypoplastic thumb + radial club hand).',
        'Postaxial (ulnar) polydactyly is frequently autosomal dominant & bilateral (Type A = articulated bone; Type B = floppy soft-tissue nubbin).'
      ]
    },
    references: [
      'Wolfe SW et al. Green\'s Operative Hand Surgery — Polydactyly.',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Congenital Hand Anomalies.'
    ]
  },
  {
    id: 'st-cong-05',
    slug: 'ankyloglossia-tongue-tie-frenuloplasty',
    category_id: 'cat-cong',
    subtopic: 'Tongue tie and ankyloglossia',
    title: 'Symptomatic Ankyloglossia (Tongue-Tie) — Assessment & Frenuloplasty',
    patient_age: '4 years',
    patient_gender: 'Male',
    presenting_complaint: 'Restricted tongue elevation, heart-shaped tongue tip on protrusion, and speech articulation difficulty.',
    scenario: 'A 4-year-old boy is referred by a speech therapist with persistent difficulty pronouncing alveolar/lingual sounds (/t/, /d/, /l/, /r/) and inability to lick his upper lip or protrude his tongue past his lower incisors.',
    history: 'Mild breastfeeding latch pain as an infant; now speech delay concerns parents. No craniofacial syndrome or cleft palate.',
    exam_findings: 'Thick fibrous anterior lingual frenulum attaching near the tip of the tongue to the mandibular gingival ridge. Classic heart-shaped notching of tongue tip on attempted protrusion. Restricted elevation to upper palate.',
    vitals: { Age: '4 years', 'Tip Contour': 'Heart-shaped notch', Frenulum: 'Thick anterior' },
    investigations_text: 'Clinical diagnosis + formal Speech & Language Therapist assessment.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Ventral Tongue / Anterior Floor of Mouth',
    procedure_name: 'Horizontal-to-Vertical (Diamond) Frenuloplasty under GA',
    diagnosis_name: 'Moderate-to-Severe Anterior Ankyloglossia (Coryllos Type I/II)',
    difficulty: 'Core FCPS',
    estimated_minutes: 5,
    tags: ['congenital', 'ankyloglossia', 'tongue tie', 'frenotomy', 'frenuloplasty', 'whartons duct'],
    media: [],
    tasks: [
      { id: 't1', question: 'Define ankyloglossia and describe the Coryllos classification (Types I–IV).', marks: 3 },
      { id: 't2', question: 'Contrast bedside frenotomy (in neonates) vs frenuloplasty / Z-plasty (in older children/adults).', marks: 4 },
      { id: 't3', question: 'Name the critical paired anatomical structures directly flanking the lingual frenulum base that MUST be protected.', marks: 3 },
      { id: 't4', question: 'Describe the key operative steps of a diamond (transverse-to-vertical) frenuloplasty.', marks: 4 },
      { id: 't5', question: 'List potential complications and post-operative rehabilitation.', marks: 2 }
    ],
    model_answer: {
      diagnosis: 'Symptomatic anterior ankyloglossia (tongue-tie) causing functional speech articulation restriction and heart-shaped notching.',
      key_findings: ['Heart-shaped tongue tip + failure to touch palate/protrude beyond incisors + Speech Therapist confirmation.'],
      differentials: ['Oral motor apraxia / central speech delay', 'Submucous cleft palate (always inspect palate)', 'Microglossia'],
      classification: 'Coryllos Types: I attaches at tongue tip · II 2–4 mm behind tip · III mid-tongue/thick posterior band · IV submucosal tight band. Hazelbaker Tool for infants.',
      investigations: ['Clinical exam + formal SLT evaluation.'],
      management: [
        'Breastfeeding neonates (<3–6 mo): quick simple frenotomy (snip avascular thin band; minimal bleeding).',
        'Older children (>1 yr) / thick fibrotic bands: Frenuloplasty (diamond horizontal-to-vertical or Z-plasty) under brief GA for precision & lower recurrence.'
      ],
      procedure: 'Transverse-to-Vertical (Diamond) Frenuloplasty under GA.',
      operative_steps: [
        'Place traction suture through tongue tip to elevate cleanly toward palate.',
        'Identify & safeguard bilateral submandibular (Wharton\'s) duct openings on sublingual caruncles.',
        'Make transverse release incision across tight frenulum midway between tip and Wharton\'s ducts.',
        'Divide tight superficial fibrous bands ONLY until tongue elevates freely to palate.',
        'Close diamond defect vertically with fine absorbable sutures (5-0 Vicryl Rapide).'
      ],
      anatomy: ['Critical structures at risk: bilateral submandibular (Wharton\'s) ducts, ranine (deep lingual) veins, and lateral lingual nerve branches.'],
      complications: ['Bleeding/haematoma, airway oedema (rare), Wharton\'s duct injury / ranula, scar recurrence/re-tethering, tongue numbness.'],
      examiner_points: ['Frenuloplasty restores mechanical mobility — speech articulation still requires structured Speech & Language Therapy.']
    },
    references: [
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Ankyloglossia & Oral Anomalies.',
      'NICE Interventional Procedures Guidance — Division of Ankyloglossia.'
    ]
  },
  {
    id: 'st-cong-06',
    slug: 'distal-hypospadias-tip-snodgrass-principles',
    category_id: 'cat-cong',
    subtopic: 'Hypospadias (reconstructive perspective)',
    title: 'Distal Hypospadias — Triad, Tissue Preservation & TIP (Snodgrass) Principles',
    patient_age: '10 months',
    patient_gender: 'Male',
    presenting_complaint: 'Ventral urethral opening near coronal sulcus with hooded dorsal foreskin.',
    scenario: 'A 10-month-old boy presents with an ectopic urethral meatus on the distal ventral shaft (subcoronal), mild ventral chordee, and an incomplete hooded dorsal prepuce. His parents ask whether they can proceed with routine circumcision next week.',
    history: 'Full-term; both testes descended bilaterally. Single downward urinary stream.',
    exam_findings: 'Subcoronal meatus with healthy 9 mm urethral plate. Dorsal hooded foreskin intact (ventrally deficient). Mild downward curvature (~15°).',
    vitals: { Age: '10 months', Meatus: 'Subcoronal (Distal)', Testes: 'Bilateral Descended' },
    investigations_text: 'No routine renal US needed for isolated distal hypospadias with normal descended testes.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Anterior Urethra / Glans / Prepuce',
    procedure_name: 'Tubularized Incised Plate (TIP / Snodgrass) Urethroplasty + Dartos Barrier Layer',
    diagnosis_name: 'Distal Subcoronal Hypospadias — Classic Triad',
    difficulty: 'Core FCPS',
    estimated_minutes: 6,
    tags: ['congenital', 'hypospadias', 'snodgrass', 'tip', 'chordee', 'prepuce'],
    media: [],
    tasks: [
      { id: 't1', question: 'State the classic triad of hypospadias and the urgent advice you must give parents about circumcision today.', marks: 3 },
      { id: 't2', question: 'When must you suspect a Disorder of Sex Development (DSD) and order karyotyping/imaging?', marks: 2 },
      { id: 't3', question: 'State the optimal surgical timing and list the 5 key reconstructive goals.', marks: 3 },
      { id: 't4', question: 'Describe the core principles of the Snodgrass TIP urethroplasty (and role of the dartos waterproofing layer).', marks: 6 },
      { id: 't5', question: 'List the three most common post-operative complications.', marks: 2 }
    ],
    model_answer: {
      diagnosis: 'Isolated distal (subcoronal) hypospadias with intact dorsal hooded prepuce and wide urethral plate.',
      key_findings: [
        'Classic Triad: (1) Ectopic ventral urethral meatus, (2) Dorsal hooded prepuce, (3) Ventral chordee.',
        'ABSOLUTELY NO ROUTINE CIRCUMCISION — dorsal foreskin is the vital autologous tissue reservoir for reconstruction & waterproofing.'
      ],
      differentials: ['Chordee without hypospadias', 'Megameatus intact prepuce (MIP)', 'DSD (proximal + cryptorchidism)'],
      classification: 'Barcat/Duckett Classification: Distal/Anterior (~70% — glanular, coronal, subcoronal), Middle (~15%), Proximal/Posterior (~15% — penoscrotal, scrotal, perineal).',
      investigations: ['If proximal OR undescended testis → karyotype + pelvic/renal US + endocrine consult (rule out DSD/CAH).'],
      management: ['Optimal timing: 6–18 months of age. 5 Goals: straight penis, glans-tip meatus, forward stream, watertight (no fistula), natural cosmesis.'],
      procedure: 'TIP (Snodgrass) Urethroplasty + Dorsal Dartos Flap Barrier.',
      operative_steps: [
        'Deglove penile skin + perform artificial erection test (dorsal midline plication at 12 o\'clock if residual chordee).',
        'Deep midline relaxing incision along urethral plate (allows wide tension-free tubularization over 6–8 Fr stent).',
        'Two-layer subepithelial tubularization (invert epithelium completely).',
        'Interpose vascularized dorsal dartos (or tunica vaginalis) waterproofing flap between neourethra and skin.',
        'Tension-free glans wings closure + skin resurfacing.'
      ],
      anatomy: ['Dorsal neurovascular bundles sit at 11 & 1 o\'clock on Buck\'s fascia — place plication strictly at 12 o\'clock midline.'],
      complications: ['Urethrocutaneous fistula (most common — wait ≥6 months before repairing), meatal stenosis, glans dehiscence, stricture, residual chordee.'],
      examiner_points: ['For proximal/crippled redo hypospadias lacking usable urethral plate: 2-stage Bracka repair using free inner preputial or buccal mucosa graft (BMG).']
    },
    references: [
      'Snodgrass WT. Tubularized Incised Plate (TIP) Urethroplasty Principles.',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Hypospadias Reconstruction.'
    ]
  },

  // ===================== F. AESTHETIC SURGERY (+4) =====================
  {
    id: 'st-aes-04',
    slug: 'blepharoplasty-vector-retrobulbar-hematoma',
    category_id: 'cat-aes',
    subtopic: 'Blepharoplasty',
    title: 'Upper & Lower Blepharoplasty — Negative Vector & Retrobulbar Haematoma',
    patient_age: '54 years',
    patient_gender: 'Female',
    presenting_complaint: 'Hooded upper eyelids obstructing lateral vision and prominent lower eyelid fat bags.',
    scenario: 'A 54-year-old woman seeks upper and lower blepharoplasty. Four hours after surgery, she suddenly develops excruciating deep right retro-orbital pain, tense proptosis, rapidly worsening blurry vision, and a sluggish pupil.',
    history: 'Mild dry eyes and controlled hypertension (BP spiked to 165/95 mmHg in recovery during coughing).',
    exam_findings: 'Post-op RIGHT eye: markedly tense bulging orbit, ecchymosis through suture line, severe pain, visual acuity reduced to counting fingers, positive right RAPD. Left eye normal.',
    vitals: { BP: '165/95 mmHg', 'Right Pupil': 'RAPD Positive!', Pain: 'Severe deep orbital' },
    investigations_text: 'CLINICAL SIGHT-THREATENING EMERGENCY — NEVER wait for CT scan before decompressing.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Right Orbit & Eyelids',
    procedure_name: 'Immediate bedside wound opening + Lateral Canthotomy & Inferior Cantholysis',
    diagnosis_name: 'Post-Blepharoplasty Acute Retrobulbar Haematoma (Orbital Compartment Syndrome)',
    difficulty: 'High-Yield FCPS',
    estimated_minutes: 7,
    tags: ['aesthetic', 'blepharoplasty', 'retrobulbar haematoma', 'canthotomy', 'ectropion', 'dry eye'],
    media: [],
    tasks: [
      { id: 't1', question: 'What is the diagnosis, golden salvage window, and immediate bedside decompression sequence?', marks: 5 },
      { id: 't2', question: 'Name the upper and lower pre-aponeurotic fat pads (and the muscle dividing lower medial vs central pads).', marks: 4 },
      { id: 't3', question: 'State the pre-op lower eyelid safety checks (snap-back, distraction, negative vector, dry eye).', marks: 4 },
      { id: 't4', question: 'State the minimum amount of upper eyelid skin that must be preserved to prevent lagophthalmos.', marks: 2 },
      { id: 't5', question: 'Explain upper-lid transcutaneous vs lower-lid transconjunctival blepharoplasty choices.', marks: 3 }
    ],
    model_answer: {
      diagnosis: 'Acute Retrobulbar Haematoma causing Orbital Compartment Syndrome — risk of permanent blindness within 60–90 minutes.',
      key_findings: ['Severe pain + tense proptosis + ↓visual acuity + RAPD + elevated IOP.', 'Hypertension/coughing/straining triggered deep orbital fat vessel bleeding.'],
      differentials: ['Benign superficial ecchymosis (no proptosis, normal vision/pupil)', 'Corneal abrasion'],
      classification: 'Vector: Positive (cheek ahead of globe), Neutral, Negative Vector (globe anterior to infraorbital rim — high ectropion risk!).',
      investigations: ['NONE before acute decompression; CT & ophthalmology review afterward.'],
      management: [
        'Immediate Bedside (<60–90 min): (1) Alert senior/ophthalmology & control BP; (2) Open eyelid sutures immediately & evacuate clot; (3) Perform Lateral Canthotomy & Inferior Cantholysis; (4) Adjuncts: IV mannitol, acetazolamide, IV steroids, timolol drops, head elevation.'
      ],
      procedure: 'Lateral Canthotomy & Inferior Cantholysis.',
      operative_steps: [
        'Local anaesthetic at lateral canthus.',
        'Clamp horizontally ~30 s; incise straight laterally to orbital rim (lateral canthotomy).',
        'Retract lower lid downward to feel tight inferior crus of lateral canthal tendon; cut sharply (inferior cantholysis) until lower lid releases freely.',
        'Transfer to theatre for controlled haemostasis; verify acuity & pupil recovery.'
      ],
      anatomy: [
        'Upper fat pads (2): Medial (white) + Central (yellow, anterior to levator aponeurosis). Lateral compartment holds the lacrimal gland — do NOT excise!',
        'Lower fat pads (3): Medial, Central, Lateral (Inferior Oblique muscle separates Medial & Central — injury causes vertical diplopia!).'
      ],
      complications: ['Blindness (retrobulbar haematoma), lower-lid ectropion/scleral show, lagophthalmos, dry eye, diplopia.'],
      examiner_points: [
        'Leave ≥20 mm upper eyelid skin between lower brow border and upper lash margin to prevent lagophthalmos.',
        'Lower-lid transconjunctival approach preserves orbital septum & orbicularis innervation → lower ectropion risk.'
      ]
    },
    references: [
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Blepharoplasty.',
      'Neligan PC. Plastic Surgery (Vol. 2: Aesthetic) — Periorbital Rejuvenation.'
    ]
  },
  {
    id: 'st-aes-05',
    slug: 'facelift-smas-hematoma-emergency',
    category_id: 'cat-aes',
    subtopic: 'Facelift',
    title: 'Rhytidectomy (Facelift): SMAS Techniques & Acute Expanding Haematoma',
    patient_age: '61 years',
    patient_gender: 'Male',
    presenting_complaint: 'Sudden tense swelling and severe pain on the left cheek/neck 6 hours after facelift.',
    scenario: 'A 61-year-old man underwent a bilateral SMAS-plication facelift and neck lift. Six hours post-op, nurses notice acute restlessness, rising BP (172/98 mmHg), and a rapidly expanding firm purple swelling across his left cheek and jaw.',
    history: 'Ex-smoker (note males carry ~2× higher facelift haematoma risk). No clotting disorder.',
    exam_findings: 'Left cheek/preauricular skin flap is rock-hard, taut, and bluish-ecchymotic. Right side soft and flat.',
    vitals: { BP: '172/98 mmHg', HR: '108 bpm', Side: 'Left (Tense!)', Gender: 'Male' },
    investigations_text: 'Clinical emergency — immediate suture release if airway threatened + urgent theatre evacuation.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Left Cheek / Preauricular / Neck',
    procedure_name: 'Emergent bedside suture release → Theatre haematoma evacuation & haemostasis',
    diagnosis_name: 'Acute Expanding Post-Facelift Haematoma',
    difficulty: 'Core FCPS',
    estimated_minutes: 6,
    tags: ['aesthetic', 'facelift', 'rhytidectomy', 'haematoma', 'smas', 'great auricular nerve'],
    media: [],
    tasks: [
      { id: 't1', question: 'What is the #1 most common major complication of facelift, and why do men have ~2× the risk?', marks: 3 },
      { id: 't2', question: 'Outline immediate bedside vs theatre management of an expanding haematoma.', marks: 4 },
      { id: 't3', question: 'Name the most commonly injured nerve in facelift surgery, McKinney\'s point, and presentation.', marks: 4 },
      { id: 't4', question: 'Compare Subcutaneous, SMAS Plication/SMASectomy, and Deep-Plane facelift techniques.', marks: 4 },
      { id: 't5', question: 'Describe the cause and prevention of a "pixie ear" deformity.', marks: 2 }
    ],
    model_answer: {
      diagnosis: 'Acute Expanding Post-Rhytidectomy Haematoma (~1–4% women, 6–8% men due to richer hair-follicle dermal vascularity).',
      key_findings: ['Sudden unilateral swelling + severe pain + hypertension + restlessness.', 'Delayed release risks full-thickness skin flap necrosis & airway compromise.'],
      differentials: ['Minor localized seroma/micro-haematoma (aspirate)', 'Parotid sialocele (amylase-rich)'],
      classification: 'Expanding major haematoma (urgent evacuation) vs small non-expanding fluid collection.',
      investigations: ['Clinical exam — check BP, pain, airway; coagulation check if recurrent ooze.'],
      management: ['Strict BP control (<140/90), analgesia, anti-emetics; immediate bedside suture release if severe tension/airway risk → theatre clot washout, haemostasis & consider Auersvald haemostatic net.'],
      procedure: 'Theatre Re-opening, Clot Evacuation, Haemostasis & Re-draping.',
      operative_steps: [
        'Re-open incisions gently; irrigate clot thoroughly under headlight.',
        'Find active bleeder (commonest: flap underside, anterior platysma border, superficial temporal vessels).',
        'Consider external quilting haemostatic net in high-risk male/hypertensive cases.'
      ],
      anatomy: [
        'Most commonly injured nerve: Great Auricular Nerve (GAN, C2–C3 — earlobe numbness). Landmark: McKinney\'s Point = 6.5 cm below external auditory canal over midpoint of sternocleidomastoid (SCM).',
        'Most commonly injured motor branches: Temporal (zygomatic arch) & Marginal Mandibular.'
      ],
      complications: ['Expanding haematoma → flap necrosis (12× higher in smokers!), nerve injury, pixie ear (excess downward lobule tension), parotid fistula, alopecia.'],
      examiner_points: ['Stop nicotine strictly 4–6 weeks pre/post-op. Strict perioperative systolic BP control is the top modifiable haematoma reducer.']
    },
    references: [
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Rhytidectomy.',
      'Neligan PC. Plastic Surgery (Vol. 2: Aesthetic) — Facelift Anatomy & Complications.'
    ]
  },
  {
    id: 'st-aes-06',
    slug: 'breast-augmentation-bia-alcl-capsular-contracture',
    category_id: 'cat-aes',
    subtopic: 'Breast augmentation',
    title: 'Primary Breast Augmentation: Pocket Planes, Baker Grade & BIA-ALCL',
    patient_age: '42 years',
    patient_gender: 'Female',
    presenting_complaint: 'Sudden painless swelling and firmness of left breast 7 years after textured silicone implant augmentation.',
    scenario: 'A 42-year-old woman presents with progressive painless enlargement and asymmetry of her left breast over 6 weeks. Seven years ago she underwent bilateral textured silicone breast augmentation.',
    history: 'No trauma, fever, or nipple discharge. Otherwise well.',
    exam_findings: 'Left breast noticeably larger, tense, and mildly firm without erythema, warmth, or skin dimpling. No palpable axillary lymphadenopathy.',
    vitals: { 'Implant Age': '7 years', Surface: 'Textured', Fever: 'None' },
    investigations_text: 'Breast ultrasound: large peri-implant late seroma (~120 mL) with intact implant shell.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Left Breast / Implant Capsule',
    procedure_name: 'US-guided aspiration for CD30/cytology → if positive, en bloc capsulectomy + implant removal',
    diagnosis_name: 'Late-Onset Peri-Implant Seroma — Rule Out BIA-ALCL',
    difficulty: 'High-Yield FCPS',
    estimated_minutes: 7,
    tags: ['aesthetic', 'breast augmentation', 'bia-alcl', 'cd30', 'baker classification', 'capsular contracture'],
    media: [],
    tasks: [
      { id: 't1', question: 'What critical malignancy MUST be excluded with a late (>1 yr) peri-implant seroma, and what exact fluid tests are ordered?', marks: 4 },
      { id: 't2', question: 'State the Baker Classification (Grades I–IV) of capsular contracture and key preventative steps.', marks: 4 },
      { id: 't3', question: 'Compare Subglandular, Submuscular, and Dual-Plane implant pockets.', marks: 4 },
      { id: 't4', question: 'If BIA-ALCL is confirmed, outline staging and curative surgical management.', marks: 4 },
      { id: 't5', question: 'Contrast saline vs cohesive silicone gel implants and MRI rupture screening.', marks: 2 }
    ],
    model_answer: {
      diagnosis: 'Late peri-implant seroma (>1 year post-implantation, textured device) — Breast Implant–Associated Anaplastic Large Cell Lymphoma (BIA-ALCL) until proven otherwise.',
      key_findings: ['Late unilateral seroma strongly linked to macro-textured devices.', 'Never exchange implant or drain blindly before cytology!'],
      differentials: ['Benign idiopathic late seroma', 'Implant rupture (MRI linguine sign)', 'Chronic biofilm infection', 'Primary breast cancer'],
      classification: 'Baker Grades: I Soft/natural · II Slightly firm, not visible · III Firm & visibly distorted · IV Hard, painful, cold, severely distorted.',
      investigations: ['US-guided aspiration (≥50 mL) → cell-block cytology, flow cytometry, immunohistochemistry: CD30 POSITIVE, ALK NEGATIVE. Staging PET-CT if confirmed.'],
      management: ['Stage I (confined to capsule/effusion): Total en bloc capsulectomy + implant removal (curative in >90%!). MDT review for contralateral side/systemic disease.'],
      procedure: 'US-guided Seroma Aspiration → En Bloc Capsulectomy if positive.',
      operative_steps: ['14-Point Plan against capsular contracture/biofilm: IV antibiotics, nipple shields, Keller no-touch funnel, triple-antibiotic/povidone-iodine pocket irrigation, meticulous haemostasis, glove change.'],
      anatomy: ['Dual-Plane Pocket (Tebbetts): upper pole under pectoralis major (soft slope, less rippling), lower pole behind gland (prevents animation/high-riding implant).'],
      complications: ['Capsular contracture (#1 re-operation cause), rupture, rippling, double-bubble, symmastia, BIA-ALCL, infection.'],
      examiner_points: ['BIA-ALCL signature: CD30+, ALK− T-cell lymphoma.', 'Silent silicone rupture gold standard: Breast MRI ("linguine sign").']
    },
    references: [
      'NCCN Clinical Practice Guidelines — Breast Implant-Associated ALCL.',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Breast Augmentation.',
      'Neligan PC. Plastic Surgery (Vol. 5: Breast).'
    ]
  },
  {
    id: 'st-aes-07',
    slug: 'gynecomastia-simon-classification-workup',
    category_id: 'cat-aes',
    subtopic: 'Gynecomastia',
    title: 'Bilateral Gynecomastia — Simon Grades & Secondary Cause Workup',
    patient_age: '26 years',
    patient_gender: 'Male',
    presenting_complaint: 'Embarrassing bilateral breast enlargement present since late adolescence.',
    scenario: 'A 26-year-old athletic man (BMI 24) requests surgical correction for persistent bilateral breast prominence. No change in size for 4 years.',
    exam_findings: 'Symmetric rubbery concentric subareolar glandular disc (4 cm) with mild fatty fullness bilaterally. NO skin excess, no nipple retraction, no eccentric hard mass, normal axillae.',
    vitals: { BMI: '24 kg/m²', Duration: '4+ years', Skin: 'No excess' },
    investigations_text: 'Exclude secondary causes first: LFTs, renal, TFTs, morning testosterone/E2/LH/FSH/prolactin/beta-hCG, medication review.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Male Anterior Chest Wall / Subareolar',
    procedure_name: 'Peripheral Liposuction + Intra-areolar (Webster) Glandular Excision',
    diagnosis_name: 'Idiopathic Bilateral Gynecomastia — Simon Grade IIa',
    difficulty: 'Core FCPS',
    estimated_minutes: 5,
    tags: ['aesthetic', 'gynecomastia', 'simon', 'liposuction', 'webster', 'male breast'],
    media: [],
    tasks: [
      { id: 't1', question: 'Classify gynecomastia using the Simon Classification (Grades I, IIa, IIb, III).', marks: 4 },
      { id: 't2', question: 'List 5 important secondary/pathological causes (drugs & endocrine) to exclude before surgery.', marks: 4 },
      { id: 't3', question: 'Contrast true gynecomastia vs pseudogynecomastia vs male breast carcinoma red flags.', marks: 3 },
      { id: 't4', question: 'Outline surgical planning for Grade IIa vs Grade III (and why you leave a thin subareolar disc).', marks: 4 },
      { id: 't5', question: 'List the three most common post-operative complications.', marks: 2 }
    ],
    model_answer: {
      diagnosis: 'Persistent idiopathic bilateral Simon Grade IIa gynecomastia (moderate enlargement without skin excess).',
      key_findings: ['Concentric rubbery subareolar disc (>4 years stable) without malignancy red flags.', 'Screen drugs (spironolactone, finasteride, steroids, cannabis, cimetidine) & testicular tumour (hCG), cirrhosis, hypogonadism.'],
      differentials: ['Pseudogynecomastia (pure fat)', 'Male breast carcinoma (eccentric hard unilateral mass, skin dimpling, nipple retraction/discharge, nodes!)'],
      classification: 'Simon Grades: I Minor, no skin excess · IIa Moderate, no skin excess · IIb Moderate, WITH skin excess · III Marked WITH major skin excess.',
      investigations: ['LFT, U&E, TSH/T4, testosterone, E2, LH, prolactin, beta-hCG; scrotal US if high hCG/asymmetry; mammogram/US if suspicious eccentric mass.'],
      management: ['Pubertal boys (<18 y): reassure (often regresses in 1–2 y). Grade IIa: Liposuction + Webster periareolar excision. Grade III: skin reduction (Benelli/Wise/NAC graft).'],
      procedure: 'Webster Periareolar Excision + Peripheral Liposuction.',
      operative_steps: [
        'Tumescent infiltration (max textbook safe lidocaine dose = 35 mg/kg).',
        'Liposuction surrounding adipose to feather chest contour.',
        'Inferior semicircular intra-areolar incision; leave 5–8 mm thin subareolar tissue disc beneath NAC (prevents saucer deformity & NAC ischaemia!).',
        'Haemostasis, optional drain, compression vest 4–6 weeks.'
      ],
      anatomy: ['Subdermal NAC plexus requires preserving thin retroareolar cuff.'],
      complications: ['Haematoma (most common early), seroma, saucer/crater deformity, contour irregularity, NAC numbness/necrosis.'],
      examiner_points: ['Always check testicular exam / drug history and keep male breast cancer (BRCA2) on the differential!']
    },
    references: [
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Gynecomastia.',
      'Neligan PC. Plastic Surgery (Vol. 2 & 5) — Male Chest Contouring.'
    ]
  },

  // ===================== G. SKIN & SOFT TISSUE TUMOURS (+2) =====================
  {
    id: 'st-tumour-04',
    slug: 'cutaneous-squamous-cell-carcinoma-margins',
    category_id: 'cat-tumour',
    subtopic: 'Squamous cell carcinoma',
    title: 'High-Risk Cutaneous Squamous Cell Carcinoma (Ear/Helix) — Staging & Margins',
    patient_age: '71 years',
    patient_gender: 'Male',
    presenting_complaint: 'Tender, hyperkeratotic, ulcerated 2.4 cm plaque on left ear helix growing over 5 months.',
    scenario: 'A 71-year-old renal transplant recipient on long-term immunosuppression presents with a rapidly enlarging, firm, tender, crusted 2.4 cm lesion over the left upper ear helix.',
    history: 'Renal transplant 9 years ago. Multiple prior actinic keratoses. No palpable parotid/neck mass.',
    exam_findings: '2.4 × 1.8 cm indurated ulcerated hyperkeratotic tumour fixed to underlying helical cartilage. Left parotid & neck clinically negative (cN0).',
    vitals: { Size: '2.4 cm (>2 cm!)', Location: 'Ear Helix (High-Risk)', Immune: 'Transplant' },
    investigations_text: 'Biopsy: poorly differentiated invasive cSCC, depth 6.2 mm, perineural invasion (PNI). Neck/parotid US & staging CT arranged.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Left Ear Helix / Parotid Basin',
    procedure_name: 'Wide Local Excision (≥6–10 mm+ margin incl. cartilage) ± Adjuvant Radiotherapy & MDT Surveillance',
    diagnosis_name: 'Very High-Risk Cutaneous Squamous Cell Carcinoma (cSCC) — Ear Helix',
    difficulty: 'High-Yield FCPS',
    estimated_minutes: 7,
    tags: ['tumour', 'scc', 'squamous cell carcinoma', 'margins', 'transplant', 'ear', 'perineural'],
    media: [],
    tasks: [
      { id: 't1', question: 'List ALL high-risk clinical and histological features of cutaneous SCC present here.', marks: 5 },
      { id: 't2', question: 'State standard surgical excision margins for low-risk, high-risk, and very high-risk cSCC (BAD/NCCN).', marks: 4 },
      { id: 't3', question: 'Where does cSCC of the ear/temple metastasize FIRST (contrast with lower lip)?', marks: 2 },
      { id: 't4', question: 'Compare reconstructive options for the resulting full-thickness upper helical defect (Antia-Buch vs staged flap).', marks: 4 },
      { id: 't5', question: 'Why is multidisciplinary input with transplant nephrology & radiation oncology essential?', marks: 3 }
    ],
    model_answer: {
      diagnosis: 'Very High-Risk invasive Cutaneous Squamous Cell Carcinoma (cSCC) of left ear helix.',
      key_findings: ['Risk factors: >2 cm, high-risk ear site, depth >6 mm, poorly differentiated, PNI, immunosuppression (renal transplant).'],
      differentials: ['Keratoacanthoma', 'BCC', 'Amelanotic melanoma', 'Merkel cell carcinoma'],
      classification: 'AJCC 8th Ed. (H&N cSCC) / BWH staging / BAD risk tiers (Low / High / Very High).',
      investigations: ['Staging US/CT neck & parotid gland (mandatory for high-risk ear/temple cSCC), chest CT if advanced/nodal, MRI if skull-base PNI suspected.'],
      management: ['Skin Cancer MDT; Nephrology review (consider mTOR switch); Wide excision (verified clear margins) + adjuvant radiotherapy for PNI/poor-diff/immunosuppression.'],
      procedure: 'Full-thickness excision (≥6–10 mm clear radial margins) + Antia-Buch helical advancement (after clear margins confirmed!).',
      operative_steps: ['Never bury unverified high-risk tumour margins beneath complex flaps! For clear 1.5–2.5 cm helical rim defects, Antia-Buch chondrocutaneous advancement gives excellent contour preserving posterior auricular blood supply.'],
      anatomy: ['Ear/temple/lateral scalp drains FIRST to intraparotid lymph nodes, then upper deep cervical (Level II) — contrast lower lip (IA/IB).'],
      complications: ['Local recurrence, parotid/nodal metastasis, facial nerve PNI invasion, ear deformity.'],
      examiner_points: ['BAD cSCC Margins: Low-risk 4 mm · High-risk 6 mm · Very high-risk (>6 mm depth / PNI / recurrent) 10 mm (or Mohs).']
    },
    references: [
      'British Association of Dermatologists (BAD) — Guidelines for Cutaneous SCC.',
      'NCCN Guidelines — Squamous Cell Skin Cancer.',
      'AJCC Cancer Staging Manual, 8th Edition.'
    ]
  },
  {
    id: 'st-tumour-05',
    slug: 'benign-skin-lesions-differentials-excision',
    category_id: 'cat-tumour',
    subtopic: 'Benign skin lesions',
    title: 'Common Benign & Premalignant Skin Lesions — Spot Differentials & Excision',
    patient_age: '36 years',
    patient_gender: 'Female',
    presenting_complaint: 'Four clinic referrals: epidermoid cyst, pyogenic granuloma, pilomatricoma, and seborrhoeic keratosis.',
    scenario: 'An outpatient Plastic Surgery TOACS spotter station presenting 4 common benign lesions referred to exclude malignancy.',
    history: 'Evaluate each concise clinical description carefully.',
    exam_findings: '1. Mobile 1.8 cm subcutaneous dome nodule with central dark punctum. 2. Rapidly growing bright-red bleeding 8 mm finger papule after trauma (pregnant patient). 3. Firm rock-hard chalky bluish cheek nodule in a 9-year-old. 4. Stuck-on waxy brown verrucous plaque with horn pseudocysts on a 65-year-old back.',
    vitals: { 'Station Type': 'Outpatient Spotter', Lesions: '4 Classic Entities' },
    investigations_text: 'Send ALL excised lesions for formal histopathology.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Face, Finger, Neck & Trunk',
    procedure_name: 'Elliptical excision (incl. punctum/cyst wall), shave + cautery, or reassurance',
    diagnosis_name: '1. Epidermoid Cyst · 2. Pyogenic Granuloma · 3. Pilomatricoma · 4. Seborrhoeic Keratosis',
    difficulty: 'Core FCPS',
    estimated_minutes: 6,
    tags: ['tumour', 'benign', 'epidermoid cyst', 'pyogenic granuloma', 'pilomatricoma', 'seborrhoeic keratosis'],
    media: [],
    tasks: [
      { id: 't1', question: 'Identify all 4 lesions and state the pathognomonic clinical clue for each.', marks: 4 },
      { id: 't2', question: 'Which benign lesion MUST be sent for histology because it mimics amelanotic melanoma?', marks: 2 },
      { id: 't3', question: 'Explain the technical rule to prevent epidermoid cyst recurrence (and management if acutely infected).', marks: 4 },
      { id: 't4', question: 'What is the Sign of Leser-Trélat and its internal association?', marks: 2 },
      { id: 't5', question: 'State the classic 3:1 elliptical excision rule and RSTL placement.', marks: 3 }
    ],
    model_answer: {
      diagnosis: '1. Epidermoid cyst (central punctum) · 2. Pyogenic granuloma / lobular capillary haemangioma (bleeding red papule) · 3. Pilomatricoma ("tent sign" / calcified cheek nodule in children) · 4. Seborrhoeic keratosis ("stuck-on" waxy horn pseudocysts).',
      key_findings: ['Pilomatricoma = hair follicle matrix tumour ("ghost cells" histologically).', 'Pyogenic granuloma = benign vascular tumour (not pus-filled!).'],
      differentials: ['Amelanotic melanoma (must rule out on every pyogenic granuloma!)', 'Pilar/trichilemmal cyst (scalp, no punctum)', 'Actinic keratosis / Bowen\'s disease / SCC'],
      classification: 'Benign vs Premalignant (Actinic keratosis, Bowen\'s disease, Lentigo maligna).',
      investigations: ['Mandatory histopathology on all excised lesions.'],
      management: [
        'Epidermoid cyst: excise ellipse including punctum + intact cyst wall. If acutely infected: I&D first → excise wall 6–8 weeks later!',
        'Pyogenic granuloma: shave + base cautery (always histology).',
        'Pilomatricoma: complete excision.',
        'Seborrhoeic keratosis: reassurance / cryotherapy if symptomatic.'
      ],
      procedure: 'Elliptical Excision parallel to Relaxed Skin Tension Lines (RSTLs).',
      operative_steps: ['Mark 3:1 length-to-width ellipse (apical angle ≤30° prevents dog ears!) parallel to RSTLs (perpendicular to underlying muscle action).'],
      anatomy: ['Pilomatricoma arises from hair follicle matrix cells.'],
      complications: ['Recurrence (residual cyst wall), hypertrophic scar, infection, missed amelanotic melanoma.'],
      examiner_points: ['Sign of Leser-Trélat: sudden eruptive itchy seborrhoeic keratoses → internal GI (gastric) adenocarcinoma!']
    },
    references: [
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Benign & Premalignant Cutaneous Lesions.',
      'BAD Clinician Guidelines — Common Benign Skin Lesions.'
    ]
  },

  // ===================== H. SURGICAL ANATOMY (+2) =====================
  {
    id: 'st-anat-04',
    slug: 'arterial-supply-face-filler-danger-zones',
    category_id: 'cat-anat',
    subtopic: 'Arterial supply of the face',
    title: 'Arterial Supply of the Face — ICA/ECA Anastomoses & Danger Zones',
    patient_age: 'N/A',
    patient_gender: 'Anatomy Station',
    presenting_complaint: 'Map facial artery branches, ICA–ECA anastomoses, and high-risk vascular zones for fillers and facial flaps.',
    scenario: 'A senior surgical anatomy & aesthetic safety viva station linking facial vasculature to reconstructive flaps and iatrogenic visual loss from dermal fillers.',
    history: 'Review the branches of the external and internal carotid arteries on the face.',
    exam_findings: 'Anatomical viva station.',
    vitals: { 'Station Type': 'Surgical Anatomy Viva', Focus: 'ICA–ECA Anastomoses' },
    investigations_text: 'Doppler ultrasound assists mapping high-risk injection zones.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Face, Nose, Glabella, Orbit & Perioral',
    procedure_name: 'Safe vascular plane navigation + Hyaluronidase rescue protocol',
    diagnosis_name: 'Facial Arterial Supply, Angular/Dorsal Nasal Anastomoses & Filler Occlusion Safety',
    difficulty: 'High-Yield FCPS',
    estimated_minutes: 6,
    tags: ['anatomy', 'facial artery', 'ophthalmic artery', 'filler', 'hyaluronidase', 'glabella', 'nasal flap'],
    media: [],
    tasks: [
      { id: 't1', question: 'Trace the facial artery from ECA to terminal branch and name its 5 facial branches.', marks: 4 },
      { id: 't2', question: 'Explain the ICA ↔ ECA anastomosis at medial canthus/glabella/nose causing filler-induced blindness.', marks: 4 },
      { id: 't3', question: 'Rank the top 4 highest-risk facial zones for vascular occlusion/blindness during filler injection.', marks: 3 },
      { id: 't4', question: 'Outline the immediate rescue protocol for HA filler skin ischaemia vs sudden visual loss.', marks: 4 },
      { id: 't5', question: 'Name the two ICA-derived arteries supplying the Paramedian Forehead Flap and medial brow.', marks: 2 }
    ],
    model_answer: {
      diagnosis: 'Vascular anatomy of the face (ECA & ICA systems) and safe-injection/flap anastomosis principles.',
      key_findings: ['ECA (facial → angular artery) anastomoses directly with ICA (ophthalmic → dorsal nasal, supratrochlear, supraorbital).'],
      differentials: ['N/A — Pure Anatomy Station.'],
      classification: 'Top 4 High-Risk Filler Zones: (1) Glabella, (2) Nasal Dorsum/Tip, (3) Nasolabial Fold / Alar base, (4) Forehead / Temple.',
      investigations: ['Immediate clinical exam for pain, blanching, lacy livedo reticularis, delayed cap refill (>3 s).'],
      management: [
        'HA Skin Ischaemia: stop immediately → flood zone with high-dose Hyaluronidase (500–1,500 U repeated hourly until pink), warm compress, massage, aspirin, close daily review.',
        'Visual Loss: ophthalmology emergency (<90 min!), retrobulbar hyaluronidase (specialist), ocular massage/IOP-lowering agents.'
      ],
      procedure: 'Prevention & Hyaluronidase Rescue Protocol.',
      operative_steps: ['Slow low-pressure injection, tiny aliquots (<0.1 mL), moving cannula/needle, stay periosteal or superficial (avoid mid-fat artery plane!).'],
      anatomy: [
        'Facial Artery (ECA): crosses mandible anterior to masseter → 1.5 cm lateral to oral commissure → nasolabial fold → Angular Artery.',
        '5 Facial Branches: Inferior labial, Superior labial, Lateral nasal, Septal/columellar, Angular.',
        'ICA Forehead/Nose Branches: Ophthalmic → Supratrochlear (~1.7–2.2 cm midline, PMFF!), Supraorbital (~mid-pupillary line), Dorsal nasal.'
      ],
      complications: ['Skin necrosis (nasal ala/glabella), permanent unilateral blindness, stroke (rare retrograde embolus).'],
      examiner_points: ['Nasal tip/ala skin has dense dermis + terminal vessels easily choked by swelling or intravascular filler.']
    },
    references: [
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Facial Anatomy.',
      'Beleznay K et al. Avoiding and Treating Blindness from Fillers.'
    ]
  },
  {
    id: 'st-anat-05',
    slug: 'workhorse-free-flap-pedicles-perforators',
    category_id: 'cat-anat',
    subtopic: 'Flap vascular anatomy',
    title: 'Workhorse Free Flap Pedicles & Perforator Landmarks (ALT, DIEP, Fibula, LD)',
    patient_age: 'N/A',
    patient_gender: 'Anatomy Station',
    presenting_complaint: 'Identify dominant vascular pedicle, surface landmarks, nerve at risk, and classic indication for ALT, DIEP, Fibula & LD free flaps.',
    scenario: 'A classic FCPS Table-Viva / Oral Anatomy station testing precision recall of workhorse free-flap markings and tissue selection.',
    history: 'Complete the anatomical profile for each of the four workhorse free flaps.',
    exam_findings: 'Pure microsurgical flap anatomy viva.',
    vitals: { 'Station Type': 'Free Flap Anatomy Viva', Flaps: 'ALT · DIEP · Fibula · LD' },
    investigations_text: 'Pre-op handheld Doppler / CT Angiography (DIEP & Fibula 3-vessel runoff).',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Thigh, Abdomen, Lower Leg, Back',
    procedure_name: 'Doppler/CTA perforator mapping & workhorse free flap harvest',
    diagnosis_name: 'Vascular Pedicle & Surface Landmark Anatomy of Workhorse Microsurgical Flaps',
    difficulty: 'High-Yield FCPS',
    estimated_minutes: 7,
    tags: ['anatomy', 'free flap', 'alt', 'diep', 'fibula', 'latissimus dorsi', 'perforator'],
    media: [],
    tasks: [
      { id: 't1', question: 'State the pedicle, surface marking, and cutaneous nerve of the Free Anterolateral Thigh (ALT) flap.', marks: 4 },
      { id: 't2', question: 'State the pedicle, imaging prep, and abdominal-wall advantage of DIEP vs TRAM flap.', marks: 4 },
      { id: 't3', question: 'State the pedicle, proximal/distal bone strut rules, and pre-op vascular test for Free Fibula Osteocutaneous flap.', marks: 5 },
      { id: 't4', question: 'State the pedicle, Mathes & Nahai type, and nerve of the Latissimus Dorsi (LD) flap.', marks: 3 },
      { id: 't5', question: 'Contrast septocutaneous vs musculocutaneous perforators.', marks: 2 }
    ],
    model_answer: {
      diagnosis: 'Core vascular anatomy and safe harvest landmarks of the four workhorse free flaps.',
      key_findings: ['Pre-op CTA cuts DIEP dissection time and excludes peronea arteria magna before Fibula harvest.'],
      differentials: ['N/A — Pure Flap Anatomy Station.'],
      classification: 'Septocutaneous perforators (clean septum plane — fastest!) vs Musculocutaneous (pierce muscle — meticulous splitting).',
      investigations: ['Handheld 8 MHz Doppler + CT Angiography (DIEP & Fibula!).'],
      management: ['Thin skin = RFFF · Long pedicle/moderate bulk = ALT · Breast = DIEP · Vascularized bone (mandible/tibia) = Free Fibula · Huge flat sheet = LD.'],
      procedure: 'Anatomical Reference Profiles of ALT, DIEP, Fibula & LD.',
      operative_steps: [
        '1. ALT: Descending branch of LCFA (profunda femoris). Line ASIS → superolateral patella; perforators within 3 cm circle of midpoint. Nerve: LFCN / motor to vastus lateralis.',
        '2. DIEP: Deep inferior epigastric vessels (external iliac). Spares rectus muscle & motor nerves vs TRAM → minimal hernia/bulge.',
        '3. Free Fibula: Peroneal artery/veins (tibioperoneal trunk). 6 cm proximal rule (protects Common Peroneal Nerve!) & 6 cm distal rule (preserves ankle mortise!). CTA/MRA mandatory!',
        '4. Latissimus Dorsi (LD): Mathes & Nahai Type V (dominant = Thoracodorsal artery/vein + segmental lumbar/intercostal). Nerve: Thoracodorsal nerve (C6–C8).'
      ],
      anatomy: ['Subscapular system trifurcation (thoracodorsal, circumflex scapular, serratus) enables chimeric mega-flaps on one pedicle.'],
      complications: ['Fibula: ankle instability, foot drop (CPN), leg ischaemia (missed peronea arteria magna). DIEP: fat necrosis, bulge. LD: donor seroma.'],
      examiner_points: ['Longest straight tubular vascularized bone graft (up to 25 cm!) for mandibular reconstruction = Free Fibula Osteocutaneous Flap.']
    },
    references: [
      'Wei FC, Mardini S. Flaps and Reconstructive Surgery.',
      'Mathes SJ, Nahai F. Reconstructive Surgery: Principles, Anatomy, & Technique.',
      'Neligan PC. Plastic Surgery (Vol. 1, 3, 4 & 5).'
    ]
  }
];
