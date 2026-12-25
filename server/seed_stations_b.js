// Categories E–H: 12 Postgraduate FCPS Plastic Surgery TOACS Practice Stations
// All stations are explicitly labelled AI-Generated Practice Cases using real established references.

export const STATIONS_B = [
  // ===================== E. CONGENITAL ANOMALIES (3) =====================
  {
    id: 'st-cong-01',
    slug: 'unilateral-complete-cleft-lip-millard',
    category_id: 'cat-cong',
    subtopic: 'Cleft lip repair',
    title: 'Unilateral Complete Cleft Lip & Palate — Classifications & Millard Repair',
    patient_age: '3 months',
    patient_gender: 'Male',
    presenting_complaint: 'Congenital cleft of left upper lip, alveolus, and palate referred for primary lip repair planning.',
    scenario: 'A 3-month-old male infant presents to the multidisciplinary cleft clinic with an isolated unilateral left complete cleft lip and palate. He has been feeding successfully using a specialized squeezable bottle and is gaining weight steadily.',
    history: 'Full-term normal delivery; no maternal teratogen exposure. Family history negative for clefts. Hearing screen scheduled. Paediatrician cleared him for elective surgery pending blood tests.',
    exam_findings: 'Complete cleft extending through left upper lip, nasal sill, alveolus, and hard/soft palate. Classic cleft nasal deformity: flattened/slumped left alar dome, deviated caudal septum to the non-cleft (right) side, widened nasal base. No heart murmur, micrognathia, or limb anomalies.',
    vitals: { Weight: '5.6 kg (12.3 lb)', Hb: '11.2 g/dL', Age: '13 weeks', 'Feeding': 'Good weight gain' },
    investigations_text: 'FBC: Hb 11.2 g/dL, WBC 7.8 × 10⁹/L. Pre-op paediatric assessment normal.',
    is_image_based: 1,
    interactive_tool: '',
    anatomical_region: 'Upper Lip / Nasal Sill / Primary & Secondary Palate',
    procedure_name: 'Millard Rotation-Advancement Cheiloplasty + Primary Rhinoplasty',
    diagnosis_name: 'Unilateral Left Complete Cleft Lip and Palate (Non-syndromic)',
    difficulty: 'Core FCPS',
    estimated_minutes: 8,
    tags: ['congenital', 'cleft lip', 'millard', 'rule of 10s', 'lahshal', 'palate', 'rhinoplasty'],
    media: [
      {
        title: 'Millard Rotation-Advancement Markings (Left Complete Cleft Lip)',
        caption: 'Illustrative frontal schematic marking rotation flap, advancement flap, C-flap, Cupid\'s bow peaks, and classic points 1–6.',
        source_label: 'Illustrative Educational Diagram — Not a patient photograph',
        file_path: '/diagrams/cleft_lip_millard.jpg',
        mime_type: 'image/jpeg',
        is_illustrative: 1
      }
    ],
    tasks: [
      { id: 't1', question: 'Classify this cleft using the LAHSHAL and Veau/Kernahan classifications.', marks: 3 },
      { id: 't2', question: 'State Millard\'s "Rule of 10s" for timing of primary cleft lip repair and confirm if this baby qualifies.', marks: 3 },
      { id: 't3', question: 'Outline the key multidisciplinary team members and overall timeline from birth to skeletal maturity.', marks: 4 },
      { id: 't4', question: 'Describe the key anatomical markings and operative steps of the Millard rotation-advancement repair.', marks: 6 },
      { id: 't5', question: 'What are the key abnormalities in the unilateral cleft lip nasal deformity and common post-op complications?', marks: 4 }
    ],
    model_answer: {
      diagnosis: 'Non-syndromic unilateral left complete cleft lip, alveolus, and palate (LAHSHAL: ---SHAL).',
      key_findings: [
        'Weight 5.6 kg (>4.5 kg / 10 lb), Age 13 weeks (>10 weeks), Hb 11.2 g/dL (>10 g/dL), WBC 7.8 (<10–12k) → MEETS Rule of 10s.',
        'Associated cleft nasal deformity requires primary nasal cartilage repositioning at lip repair.'
      ],
      differentials: ['Syndromic cleft (e.g., Van der Woude — check lower lip pits!, 22q11.2 deletion, Stickler, Treacher Collins)', 'Incomplete/microform cleft lip'],
      classification: 'LAHSHAL (Kriens): L-A-H-S-H-A-L (capital = complete, lowercase = incomplete, dash = absent). Left complete CLP = "---SHAL". Kernahan Striped Y (incisive foramen = center). Veau applies to cleft palate (I–IV).',
      investigations: ['FBC/Hb, paediatric clearance, newborn hearing screen (high risk of otitis media with effusion), cardiac screen if syndromic features.'],
      management: [
        'MDT members: Plastic surgeon, paediatrician, cleft nurse specialist, ENT/audiologist, speech & language therapist, orthodontist, maxillofacial surgeon, geneticist/psychologist.',
        'Typical Timeline: 0–3 mo = feeding support ± NAM (nasoalveolar moulding); 3–6 mo = Lip repair (Millard/Fisher); 9–12 mo = Palatoplasty (before speech babbling); 8–11 y = Alveolar bone graft (ABG) prior to canine eruption; 16–18+ y = Orthognathic/definitive septorhinoplasty.'
      ],
      procedure: 'Millard Rotation-Advancement Cheiloplasty (+ C-flap for nasal sill/columella) + Primary Cleft Rhinoplasty.',
      operative_steps: [
        'Mark classic anatomical landmarks carefully under loupes: Cupid\'s bow trough (2), non-cleft peak (1), cleft-side medial peak (3 — equidistant 1–2 = 2–3), lateral peak/Noordhoff\'s point (where dry vermilion begins to taper/white roll distinct), alar bases.',
        'Rotation incision (medial): curve from point 3 superomedially up to columellar base crossing gently just shy of midline (back-cut only if insufficient length to drop Cupid\'s bow horizontal!).',
        'C-flap: small medial triangular flap based at columellar base used to lengthen columella and form nasal floor/sill.',
        'Advancement incision (lateral): curve medially beneath alar base to advance laterally toward rotation defect.',
        'Crucial step — Muscle reconstruction: dissect abnormal vertically oriented orbicularis oris off nasal spine/pyriform rim and re-approximate horizontally in an end-to-end anatomical sling.',
        'Close nasal floor, mucosa, orbicularis oris, dermis, and meticulous white-roll vermilion alignment; perform primary McComb/Tajima closed alar cartilage elevation.'
      ],
      anatomy: [
        'Abnormal orbicularis oris insertion: medial fibres attach to anterior nasal spine/columella; lateral fibres insert onto alar base/pyriform margin — pulling cleft open.',
        'Uncorrected cleft nasal deformity: displaced caudal septum to non-cleft side, flattened/retro-displaced cleft lower lateral cartilage (slumped dome), absent nasal floor.'
      ],
      complications: [
        'Short upper lip / vertical scar contracture / Cupid\'s bow peak mismatch ("whistle deformity").',
        'Dehiscence, hypertrophic scar, persistent cleft nasal asymmetry, alar web/nostril stenosis.'
      ],
      examiner_points: [
        'Always mention examining the lower lip for paramedian pits → Van der Woude syndrome (autosomal dominant, IRF6 gene!).',
        'Modern alternative: Fisher Anatomical Subunit repair (increasingly popular for crisp linear philtral scar alignment without curved back-cut).'
      ]
    },
    references: [
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Cleft Lip.',
      'Neligan PC. Plastic Surgery (Vol. 3: Craniofacial) — Unilateral Cleft Lip Repair.'
    ]
  },
  {
    id: 'st-cong-02',
    slug: 'cleft-palate-two-flap-palatoplasty',
    category_id: 'cat-cong',
    subtopic: 'Palatoplasty',
    title: 'Complete Cleft Palate (Veau III) — Two-Flap Palatoplasty & VPI Prevention',
    patient_age: '9 months',
    patient_gender: 'Female',
    presenting_complaint: 'Nasal regurgitation of feeds and open cleft of hard and soft palate awaiting repair.',
    scenario: 'A 9-month-old girl who underwent left unilateral cleft lip repair at 3 months now returns for planned palatoplasty. Her mother reports occasional milk coming through the nose during upright feeding.',
    exam_findings: 'Complete cleft extending through secondary hard and soft palate plus left alveolus (continuous with repaired lip). Good tongue mobility, no micrognathia. Middle ear examination shows dull tympanic membranes bilaterally.',
    vitals: { Weight: '8.4 kg', Hb: '11.8 g/dL', Age: '9 months' },
    investigations_text: 'Tympanometry: bilateral flat Type B curves indicating otitis media with effusion (OME); ENT consult planned for concurrent grommet insertion if indicated.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Hard & Soft Palate / Velopharynx',
    procedure_name: 'Bardach Two-Flap Palatoplasty with Intravelar Veloplasty (Sommerlad radical muscle retropositioning)',
    diagnosis_name: 'Veau Class III Unilateral Complete Cleft Palate with Bilateral OME',
    difficulty: 'Core FCPS',
    estimated_minutes: 7,
    tags: ['congenital', 'cleft palate', 'palatoplasty', 'bardach', 'furlow', 'vpi', 'levator'],
    media: [],
    tasks: [
      { id: 't1', question: 'Classify this cleft palate using the Veau classification (I–IV).', marks: 3 },
      { id: 't2', question: 'Why is palatoplasty ideally timed between 9–12 months (trade-off between speech and maxillary growth)?', marks: 3 },
      { id: 't3', question: 'Describe the abnormal insertion of the levator veli palatini muscle and the blood supply of the hard palate flaps.', marks: 4 },
      { id: 't4', question: 'Outline the key steps of Bardach two-flap palatoplasty with radical intravelar veloplasty (IVVP).', marks: 5 },
      { id: 't5', question: 'List major complications (including airway risk, fistula, and VPI) and note the Furlow double-opposing Z-plasty alternative.', marks: 5 }
    ],
    model_answer: {
      diagnosis: 'Veau Class III unilateral complete cleft of hard/soft palate and alveolus, with bilateral glue ear (OME).',
      key_findings: [
        'Age 9 months = optimal window prior to consonant speech development.',
        'Bilateral Type B tympanogram = abnormal Eustachian tube opening due to aberrant tensor/levator veli palatini insertion → requires ENT assessment!'
      ],
      differentials: ['Submucous cleft palate (Calnan\'s triad: bifid uvula, zona pellucida, notched posterior hard palate)', 'Isolated secondary palate cleft (Veau II)'],
      classification: 'Veau Classification: I = Soft palate only; II = Hard + soft palate up to incisive foramen; III = Complete unilateral cleft (lip/alveolus + palate); IV = Complete bilateral cleft.',
      investigations: ['Pre-op Hb/FBC, group & save, audiology/tympanometry (check OME).'],
      management: [
        'Coordinate with ENT for examination under anaesthesia ± myringotomy/ventilation tubes (grommets) if persistent effusion.',
        'Primary goal of palatoplasty: watertight oral-nasal separation AND anatomically reconstructed, retropositioned levator muscle sling for normal velopharyngeal closure & speech.'
      ],
      procedure: 'Bardach Two-Flap Palatoplasty + Intravelar Veloplasty (or Sommerlad radical muscle dissection / Furlow double-opposing Z-plasty for narrow/submucous clefts).',
      operative_steps: [
        'Supine with shoulder roll & Dingman mouth gag (protect endotracheal tube, release gag intermittently every 45–60 min to prevent tongue ischaemia!).',
        'Infiltrate dilute adrenaline + local anaesthetic; allow 7 minutes for vasoconstriction.',
        'Incise cleft margins separating oral mucosa from nasal mucosa; make bilateral lateral relaxing incisions just medial to alveolar ridge.',
        'Raise bilateral mucoperiosteal hard-palate flaps strictly on the **greater palatine neurovascular bundles** exiting greater palatine foramina.',
        'Mobilize nasal mucosa off hard palate ± vomer flap to achieve tension-free watertight nasal layer closure (especially at hard-soft junction — highest fistula risk!).',
        'Radical Intravelar Veloplasty (IVVP): detach aberrant levator veli palatini muscles off posterior edge of hard palate and nasal mucosa, swing posteriorly, and suture end-to-end across midline to create a transverse muscle sling.',
        'Close oral mucoperiosteal flaps loosely anteriorly; leave minimal lateral raw bone to heal rapidly by secondary intention (avoid excessive exposed bone which worsens maxillary retrusion).'
      ],
      anatomy: [
        'Blood supply of hard palate flaps: Greater palatine artery (branch of descending palatine → maxillary artery) exiting greater palatine foramen medial to 2nd/3rd molar area.',
        'Normal levator veli palatini forms a transverse sling lifting the soft palate posteriorly/superiorly; in cleft palate it inserts abnormally sagittally onto the posterior margin of the hard palate.'
      ],
      complications: [
        'Immediate: Post-op airway obstruction (tongue swelling, bleeding, narrow pharyngeal space — keep pulse ox + tongue stitch optional!), haemorrhage.',
        'Late: Oronasal fistula (highest at hard-soft junction / anterior palate), velopharyngeal insufficiency (VPI — hypernasal speech/nasal emission), maxillary hypoplasia/crossbite, persistent OME.'
      ],
      examiner_points: [
        'Submucous cleft palate clue: Calnan\'s classic triad — bifid uvula, translucent central zona pellucida (diastasis of muscles), palpable notch in posterior hard palate border.',
        'Furlow double-opposing Z-plasty both lengthens the soft palate AND reconstructs the levator sling — classic choice for narrow Veau I or submucous clefts.'
      ]
    },
    references: [
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Cleft Palate.',
      'Neligan PC. Plastic Surgery (Vol. 3: Craniofacial) — Palatoplasty.'
    ]
  },
  {
    id: 'st-cong-03',
    slug: 'congenital-syndactyly-third-web',
    category_id: 'cat-cong',
    subtopic: 'Syndactyly',
    title: 'Simple Complete Syndactyly (3rd Web Space) — Release & Web Reconstruction',
    patient_age: '18 months',
    patient_gender: 'Male',
    presenting_complaint: 'Fused middle and ring fingers of the right hand present since birth.',
    scenario: 'An 18-month-old boy is brought by his parents with fusion of the right middle and ring fingers extending all the way to the nail folds. No other digits or toes are affected.',
    exam_findings: 'Soft-tissue fusion spanning the full length of the 3rd web space (middle-to-ring) with separate, parallel nails (no synonychia). Digits align smoothly with equal passive flexion/extension. Left hand and feet normal.',
    vitals: { Age: '18 months', 'Web Space': '3rd (Long–Ring)', Growth: 'Normal' },
    investigations_text: 'PA & lateral radiographs of right hand: normal distinct phalanges and metacarpals with NO bony fusion (synostosis).',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Right Hand — 3rd Web Space (Middle–Ring)',
    procedure_name: 'Dorsal rectangular commissural flap + matching dorsal/volar zig-zag flaps + FTSG (groin/wrist)',
    diagnosis_name: 'Simple Complete Congenital Syndactyly of the Right 3rd Web Space',
    difficulty: 'Core FCPS',
    estimated_minutes: 6,
    tags: ['congenital', 'syndactyly', 'hand', 'web space', 'ftsg', 'zig-zag flaps'],
    media: [],
    tasks: [
      { id: 't1', question: 'Classify this syndactyly (Simple vs Complex; Complete vs Incomplete; Complicated) and note which web is most common.', marks: 3 },
      { id: 't2', question: 'State the recommended timing of release — why is border-digit (1st/4th web) syndactyly released earlier than 2nd/3rd?', marks: 3 },
      { id: 't3', question: 'Explain the golden rule regarding simultaneous release of adjacent sides of a single finger.', marks: 2 },
      { id: 't4', question: 'Outline the surgical steps for flap marking, neurovascular dissection, and web-space resurfacing.', marks: 6 },
      { id: 't5', question: 'Define "web creep" and list other post-operative complications.', marks: 3 }
    ],
    model_answer: {
      diagnosis: 'Simple, complete, non-complicated congenital syndactyly of the right 3rd web space (most common web space affected — ~50%).',
      key_findings: [
        'Simple = soft-tissue fusion only (confirmed on X-ray — no bony synostosis).',
        'Complete = fusion extends to fingertips (vs incomplete = stops proximal to tip).'
      ],
      differentials: ['Acrosyndactyly (constriction band / amniotic band syndrome — fenestrations distally)', 'Complex syndactyly (bony fusion — e.g., Apert syndrome "mitten hand")', 'Poland syndrome (symbrachydactyly + absent pectoralis major sternocostal head!)'],
      classification: 'Simple (skin/soft tissue only) vs Complex (bony fusion) vs Complicated (extra/abnormal bones, e.g., Apert/synpolydactyly); Complete vs Incomplete.',
      investigations: ['Plain hand radiographs to rule out hidden bony synostosis, delta phalanx, or abnormal joints before surgery.'],
      management: [
        'Timing: Release border webs with unequal-length digits (thumb-index 1st web; ring-little 4th web) EARLIER (around 6 months) to prevent longitudinal growth tethering/angulation deformity. Central equal-length webs (2nd/3rd) typically released at 12–18 months.',
        'Golden Rule: NEVER release both sides of the SAME digit in one operation (risk of dual digital arterial compromise / ischaemia!). Stage multiple adjacent web releases 3–6 months apart.'
      ],
      procedure: 'Dorsal rectangular commissural flap (creates natural 45° sloped web floor) + interdigitating dorsal/volar zig-zag flaps + defatted FTSG for residual raw areas.',
      operative_steps: [
        'Mark dorsal rectangular flap starting at metacarpal heads extending ~2/3 down proximal phalanx (recreates natural volar-sloping web commissure).',
        'Draw matching dorsal & volar interdigitating zig-zag (60°) flaps so scars fall obliquely, NOT linearly (prevents longitudinal flexion contracture).',
        'Inflate paediatric arm tourniquet; dissect meticulously distal-to-proximal OR proximal-to-distal locating BOTH proper digital neurovascular bundles.',
        'Note: common digital artery bifurcation is sometimes abnormally distal — if distal, you may carefully ligate one branch ONLY if the opposite digital artery of that digit is confirmed intact (or accept slightly shallower web).',
        'Inset dorsal rectangular flap into palmar defect to anchor the new commissure without tension.',
        'Suture zig-zag flaps loosely; cover residual raw lateral defects (remember: circumference of two separated cylinders > one fused oval!) with defatted FTSG (groin lateral to pubic hair-bearing zone or hypothenar crease — note avoiding hair-bearing groin skin!).',
        'Secure with bolster dressings & protective bulky boxing-glove cast for 2–3 weeks.'
      ],
      anatomy: [
        'Normal web commissure slopes 45° dorsoproximal to volardistal, situated roughly midway between MCP and PIP joints.',
        'Geometric rule: 2πr + 2πr > circumference of fused fingers → virtually always expect raw area needing FTSG (unless graftless technique in select mild cases).'
      ],
      complications: [
        'Web creep (distal migration of commissure during growth — most common long-term complication, worsened by scar contracture or straight scars).',
        'Digital ischaemia (if releasing both sides or dividing sole artery), flexion contracture, graft loss, hypertrophic scar, keloid, hair growth from misplaced groin FTSG.'
      ],
      examiner_points: [
        'Always examine the chest wall (Poland syndrome) and skull/face (Apert syndrome) when evaluating congenital syndactyly.',
        'In Apert syndrome, early staged release preserves functional pinch grasp.'
      ]
    },
    references: [
      'Wolfe SW et al. Green\'s Operative Hand Surgery — Syndactyly & Congenital Hand.',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Congenital Hand Anomalies.'
    ]
  },

  // ===================== F. AESTHETIC SURGERY (3) =====================
  {
    id: 'st-aes-01',
    slug: 'open-structural-rhinoplasty-deviated-nose',
    category_id: 'cat-aes',
    subtopic: 'Rhinoplasty',
    title: 'Post-Traumatic Crooked Nose & Open Structural Rhinoplasty',
    patient_age: '27 years',
    patient_gender: 'Female',
    presenting_complaint: 'Crooked nose, dorsal hump, and left-sided nasal obstruction 3 years after sporting injury.',
    scenario: 'A 27-year-old woman requests aesthetic refinement and improved breathing. Three years ago she suffered an untreated nasal fracture. She demonstrates realistic expectations and clear goals.',
    exam_findings: 'Frontal view: C-shaped dorsal deviation to the left. Profile view: small osteocartilaginous dorsal hump, mildly under-rotated drooping tip. Basal view: caudal septal deviation into left nostril. Positive left modified Cottle manoeuvre confirming internal nasal valve collapse. Thick-normal sebaceous skin.',
    vitals: { 'Modified Cottle': 'Positive (Left)', 'Skin Quality': 'Medium thickness', 'Expectations': 'Realistic' },
    investigations_text: 'Standardized rhinoplasty photo set (frontal, bilateral profiles, obliques, basal). Anterior rhinoscopy confirms deviated septum & mild right inferior turbinate hypertrophy.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'External Nose / Septum / Internal Nasal Valve',
    procedure_name: 'Open structural septorhinoplasty with spreader grafts, tip shaping, & osteotomies',
    diagnosis_name: 'Post-Traumatic Deviated Nose with Internal Nasal Valve Collapse & Septal Deviation',
    difficulty: 'Core FCPS',
    estimated_minutes: 7,
    tags: ['aesthetic', 'rhinoplasty', 'spreader graft', 'internal valve', 'septoplasty', 'osteotomy'],
    media: [],
    tasks: [
      { id: 't1', question: 'Define the boundaries of the internal nasal valve and explain what a positive Cottle manoeuvre indicates.', marks: 4 },
      { id: 't2', question: 'Compare Open vs Closed (endonasal) rhinoplasty approaches and justify your choice here.', marks: 3 },
      { id: 't3', question: 'State the "L-strut" rule during septal cartilage harvest to prevent saddle-nose collapse.', marks: 2 },
      { id: 't4', question: 'Outline key operative steps (incision, hump reduction, spreader grafts, tip support, osteotomies).', marks: 6 },
      { id: 't5', question: 'List classic complications of rhinoplasty and explain the "inverted-V deformity".', marks: 4 }
    ],
    model_answer: {
      diagnosis: 'Post-traumatic C-shaped deviated nose with caudal septal deviation, dorsal hump, and left internal nasal valve (INV) collapse.',
      key_findings: [
        'Positive modified Cottle manoeuvre confirms dynamic/static INV compromise.',
        'Combined functional (septum/valve) + structural aesthetic asymmetry favours open approach.'
      ],
      differentials: ['Allergic rhinitis/mucosal hypertrophy alone', 'External nasal valve collapse (alar rim weakness)', 'Body dysmorphic disorder (always screen psychologically!)'],
      classification: 'Crooked nose patterns: C-shaped, S-shaped, or Linear tilt; Tripod concept of nasal tip support (medial crura = 1 leg; paired lateral crura = 2 legs).',
      investigations: ['Standardized photography (1:1 lighting), anterior rhinoscopy ± nasoendoscopy if refractory obstruction.'],
      management: [
        'Psychological screening: confirm realistic, stable patient goals (screen for SIMON/BDD red flags).',
        'Combined functional + aesthetic planning: restore airway FIRST while sculpting balanced dorsal aesthetic lines & tip definition.'
      ],
      procedure: 'Open Structural Septorhinoplasty with Bilateral Spreader Grafts & Osteotomies.',
      operative_steps: [
        'Transcolumellar inverted-V (stair-step) incision joined to bilateral marginal incisions; elevate soft tissue envelope in the **sub-SMAS / avascular loose areolar plane** (protects axial vasculature & minimizes swelling/skin necrosis).',
        'Harvest quadrangular septal cartilage via subperichondrial tunnels, strictly leaving ≥10–15 mm dorsal & caudal **L-strut**!',
        'Conservative osteocartilaginous dorsal hump reduction (rasping/scalpel) creating "open roof" defect.',
        'Insert bilateral **spreader grafts** (1.5–2 mm cartilage strips between dorsal septum & upper lateral cartilages) to straighten dorsum, widen INV angle (>10–15°), and prevent inverted-V deformity.',
        'Stabilize tip with columellar strut or septal extension graft + conservative cephalic trim (preserve ≥6 mm lateral crus!) + transdomal/interdomal sutures.',
        'Perform medial & lateral **high-low-high osteotomies** to close open roof and centralize nasal bones.',
        'Re-approximate columella accurately (6-0 fast-absorbing/nylon), internal silicone septal splints if needed, nasal tape + external thermoplastic splint.'
      ],
      anatomy: [
        'Internal Nasal Valve (narrowest airway point, normally 10–15° angle): bounded by caudal border of upper lateral cartilage (ULC), nasal septum, floor of nose, and head of inferior turbinate.',
        'Major tip support mechanisms: (1) size/shape/resilience of lower lateral cartilages, (2) medial crural footplate attachment to caudal septum, (3) scroll region (ULC–LLC junction).'
      ],
      complications: [
        'Inverted-V deformity (collapse of ULCs inferiorly away from nasal bones after dorsal hump resection without spreader grafts).',
        'Pollybeak deformity (excess supratip cartilage or scar tissue vs under-projected tip).',
        'Saddle-nose deformity (violating L-strut!), persistent asymmetry/obstruction, septal haematoma/perforation, tip numbness.'
      ],
      examiner_points: [
        'Never leave less than 10–15 mm L-strut on dorsal AND caudal septum.',
        'Always mention screening aesthetic patients for Body Dysmorphic Disorder (BDD) before offering surgery.'
      ]
    },
    references: [
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Rhinoplasty.',
      'Neligan PC. Plastic Surgery (Vol. 2: Aesthetic) — Open Structural Rhinoplasty.'
    ]
  },
  {
    id: 'st-aes-02',
    slug: 'massive-weight-loss-abdominoplasty-safety',
    category_id: 'cat-aes',
    subtopic: 'Abdominoplasty',
    title: 'Post-Bariatric Abdominoplasty: Huger Blood Supply & VTE Safety',
    patient_age: '39 years',
    patient_gender: 'Female',
    presenting_complaint: 'Excess lower abdominal pannus with recurrent intertrigo and rectus diastasis after 42 kg weight loss.',
    scenario: 'A 39-year-old woman (weight 68 kg, height 1.62 m, BMI 25.9) presents 18 months after sleeve gastrectomy with weight stable for 8 months. She has a hanging grade 2–3 abdominal apron causing inframammary/suprapubic rashes and wishes full abdominoplasty with flank liposuction.',
    history: 'Two previous normal deliveries. Non-smoker (quit 2 years ago). No personal history of DVT/PE. Takes daily bariatric multivitamins and iron.',
    exam_findings: 'Significant infraumbilical skin laxity, overhanging pannus with erythema in suprapubic fold, 4 cm supra- & infra-umbilical rectus diastasis. No umbilical or incisional hernia palpable. No subcostal scars.',
    vitals: { BMI: '25.9 kg/m²', Hb: '12.4 g/dL', Albumin: '4.1 g/dL', 'Weight Stable': '8 months' },
    investigations_text: 'Pre-op FBC, U&E, coagulation, iron studies/albumin normalized. Caprini VTE risk score calculated.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Anterior Abdominal Wall',
    procedure_name: 'Full Abdominoplasty with Rectus Plication & Limited Safe Liposuction',
    diagnosis_name: 'Post-Bariatric Abdominal Pannus with Rectus Diastasis (Pittsburgh Grade 2–3)',
    difficulty: 'Core FCPS',
    estimated_minutes: 6,
    tags: ['aesthetic', 'abdominoplasty', 'huger zones', 'liposuction', 'vte', 'seroma'],
    media: [],
    tasks: [
      { id: 't1', question: 'Confirm preoperative readiness criteria for post-bariatric body contouring (weight stability, BMI, nutrition, smoking).', marks: 3 },
      { id: 't2', question: 'Describe Huger\'s three vascular zones of the abdominal wall and explain how classic abdominoplasty alters them.', marks: 5 },
      { id: 't3', question: 'Explain the danger of aggressive central liposuction during full abdominoplasty ("safe lipoabdominoplasty" principles).', marks: 3 },
      { id: 't4', question: 'List the 4 major complications and specific preventive measures (especially seroma and VTE/PE!).', marks: 5 },
      { id: 't5', question: 'State the maximum safe lidocaine infiltration dose in tumescent liposuction (with adrenaline).', marks: 2 }
    ],
    model_answer: {
      diagnosis: 'Post-bariatric abdominal skin-fat excess (pannus) with intertrigo and 4 cm rectus diastasis, ready for elective full abdominoplasty.',
      key_findings: [
        'Weight stable ≥6–12 months, BMI <30, normal albumin/Hb, non-smoker → safe candidate.',
        'Exclude hidden hernias/subcostal cholecystectomy scars (which jeopardize Zone III!).'
      ],
      differentials: ['Umbilical/ventral hernia masquerading as diastasis (always examine supine & Valsalva!)', 'Lipodystrophy alone (liposuction only)'],
      classification: 'Matarasso Abdominoplasty Classification (Types I–IV); Pittsburgh Rating Scale for post-bariatric deformities; Caprini Score for VTE risk stratification.',
      investigations: ['FBC, albumin/pre-albumin, iron/B12/vitamin D (post-bariatric patients!), pregnancy test, abdominal US if hernia suspected.'],
      management: [
        'Pre-op: Calculate Caprini score (abdominoplasty + rectus plication raises intra-abdominal pressure & reduces femoral venous return!). Mechanical prophylaxis (IPC/SCD stockings) intra-op + early ambulation + LMWH prophylaxis for high-risk Caprini scores.',
        'Marking standing upright: low transverse suprapubic incision (6–7 cm above anterior vulvar commissure / gently curved into natural creases).'
      ],
      procedure: 'Full Lipoabdominoplasty (Saldanha principles) with Rectus Sheath Plication & Progressive Tension Sutures (PTS).',
      operative_steps: [
        'Safe liposuction first of flanks/lateral zones (preserve central triangular Zone I perforators via limited midline undermining!).',
        'Make low suprapubic incision; dissect superficial to Scarpa\'s fascia laterally (helps preserve lymphatics → reduces seroma!) and on anterior rectus fascia centrally.',
        'Release umbilicus cleanly on its stalk; perform narrow central tunnel undermining to xiphoid preserving lateral intercostal perforators (Zone III!).',
        'Plicate anterior rectus sheath in two layers (e.g., 0/2-0 non-absorbable braided/barbed suture) — do NOT over-tighten (avoid raised peak airway pressure / VTE).',
        'Flex bed slightly ("beach-chair"), trim excess pannus tension-free, place **progressive tension sutures (PTS)** to eliminate dead space (dramatically lowers seroma rate ± drainless technique).',
        'Deliver umbilicus through small inverted-U/heart-shaped neo-umbilical aperture with midline tacking; close in layered Scarpa\'s + dermal + subcuticular fashion.'
      ],
      anatomy: [
        'Huger Zones of Abdominal Blood Supply: Zone I (central — deep superior/inferior epigastric arteries, divided during full elevation!); Zone II (lower abdomen — superficial inferior epigastric, superficial circumflex iliac, external pudendal — excised!); Zone III (lateral/flanks — segmental intercostal, subcostal, lumbar arteries — SOLE remaining blood supply after classic abdominoplasty!).',
        'Scarpa\'s fascia preservation protects deep lymphatic channels.'
      ],
      complications: [
        'Seroma (most common overall — reduce with PTS & preserving Scarpa\'s fascia).',
        'Venous thromboembolism / Pulmonary Embolism (most lethal complication — abdominoplasty carries the highest VTE risk among common aesthetic operations!).',
        'Flap necrosis (Zone I distal midline "triangle" — smoking, tension, aggressive liposuction, subcostal scars).',
        'Wound dehiscence, umbilical necrosis/stenosis, lateral cutaneous femoral nerve (LCFN) paraesthesia, dog ears.'
      ],
      examiner_points: [
        'Maximum safe lidocaine dose in tumescent liposuction (with adrenaline): **35 mg/kg** (some modern literature cites up to 45–55 mg/kg in experienced hands, standard textbook safe teaching = 35 mg/kg).',
        'A prior right subcostal (Kocher) cholecystectomy scar severs Zone III vessels → high risk of distal flap necrosis unless dissection is modified!'
      ]
    },
    references: [
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Abdominoplasty & Liposuction.',
      'Neligan PC. Plastic Surgery (Vol. 2: Aesthetic) — Body Contouring & Massive Weight Loss.',
      'ASPS VTE Task Force (Caprini Risk Assessment).'
    ]
  },
  {
    id: 'st-aes-03',
    slug: 'breast-reduction-wise-pattern-nac-blood-supply',
    category_id: 'cat-aes',
    subtopic: 'Breast reduction',
    title: 'Symptomatic Macromastia — Wise-Pattern Inferior Pedicle Breast Reduction',
    patient_age: '31 years',
    patient_gender: 'Female',
    presenting_complaint: 'Chronic neck/upper back pain, shoulder bra-strap grooving, and inframammary rashes from large heavy breasts.',
    scenario: 'A 31-year-old woman (BMI 27) presents with symptomatic bilateral macromastia (bra size 36G) interfering with exercise and sleep. She has completed childbearing and wishes comfortable proportional reduction.',
    exam_findings: 'Bilateral grade 3 ptosis with symmetric hypertrophy. Sternal notch-to-nipple (SN–N) distance 34 cm bilaterally; nipple-to-inframammary fold (N–IMF) 15 cm. Inframammary intertrigo erythema. No palpable breast masses or axillary lymphadenopathy.',
    vitals: { BMI: '27 kg/m²', 'SN–N': '34 cm', 'N–IMF': '15 cm', 'Est. Resection': '~750 g / side' },
    investigations_text: 'Bilateral breast ultrasound/baseline mammogram (age/history appropriate — normal BI-RADS 1).',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Bilateral Breasts / NAC Complex',
    procedure_name: 'Wise-pattern inferior pedicle (or superomedial pedicle) reduction mammoplasty',
    diagnosis_name: 'Symptomatic Bilateral Macromastia with Grade 3 Ptosis',
    difficulty: 'Core FCPS',
    estimated_minutes: 6,
    tags: ['aesthetic', 'breast reduction', 'wise pattern', 'inferior pedicle', 'macromastia', 'nac'],
    media: [],
    tasks: [
      { id: 't1', question: 'Describe the arterial blood supply and sensory innervation of the nipple-areola complex (NAC).', marks: 4 },
      { id: 't2', question: 'List standard preoperative measurements on the Wise-pattern marking and explain why SN–N placement must never be too high.', marks: 4 },
      { id: 't3', question: 'Compare inferior pedicle vs superomedial pedicle reduction techniques.', marks: 4 },
      { id: 't4', question: 'What is the maximum safe NAC transposition length before considering a free nipple graft?', marks: 2 },
      { id: 't5', question: 'List key early and late complications (including ischaemic NAC warning & T-junction breakdown).', marks: 4 }
    ],
    model_answer: {
      diagnosis: 'Symptomatic bilateral macromastia (SN–N 34 cm, N–IMF 15 cm) suitable for bilateral Wise-pattern reduction mammoplasty.',
      key_findings: [
        'Objective functional symptoms (neck/back pain, grooving, intertrigo) + symmetry assessment.',
        'ALWAYS exclude occult breast malignancy clinically & with age-appropriate imaging before reducing!'
      ],
      differentials: ['Gigantomastia (extreme >1,500 g/side)', 'Virginal hypertrophy', 'Gynecomastia (in males — compare Simon Grades I–III!)'],
      classification: 'Regnault Breast Ptosis Classification (I, II, III, Pseudoptosis). Pedicle options: Inferior, Superomedial, Superior, Central, Free Nipple Graft.',
      investigations: ['Baseline mammogram (per screening/high-risk guidelines) or ultrasound in young women. Always send ALL resected breast tissue for histopathology!'],
      management: [
        'Stop smoking 4–6 weeks pre-op. Mark upright sitting/standing symmetrically before anaesthesia.',
        'Target SN–N distance typically 20–23 cm (transposed along breast meridian at level of inframammary fold projection / Pitanguy point!).'
      ],
      procedure: 'Wise-pattern Inferior Pedicle Reduction Mammoplasty (reliable across huge reductions & long pedicles) or Superomedial Pedicle (superior long-term upper-pole shape, less bottoming-out).',
      operative_steps: [
        'Mark midline, bilateral breast meridians, inframammary folds, Pitanguy point (new nipple apex), keyhole aperture (~15–16 cm circumference / 42 mm cookie cutter), vertical limbs (7–8 cm, NOT >9 cm!), and horizontal IMF limbs.',
        'Mark pedicle base (inferior pedicle 8–10 cm wide centered on meridian, de-epithelialize meticulously protecting subdermal plexus!).',
        'Develop pedicle straight down to pectoralis major fascia keeping broad pyramid base (avoid undermining!).',
        'Resect medial, superior, and lateral parenchymal wedges symmetrically; weigh specimens carefully & label for pathology.',
        'Check haemostasis and NAC perfusion (pink, brisk cap refill, bright bleeding at cut edge); transpose tension-free.',
        'Close T-junction loosely in layers (highest risk site for wound breakdown!).'
      ],
      anatomy: [
        'Arterial supply of NAC: (1) Internal mammary artery perforators (2nd–4th intercostal — primary medial/superomedial supply), (2) Lateral thoracic artery (superolateral), (3) Anterior/lateral intercostal perforators (4th–6th — inferior pedicle!).',
        'Sensory nerve supply: Primarily **4th lateral intercostal nerve** (deep course along pectoralis fascia curving superficially to NAC) + anterior cutaneous branches of 3rd–5th intercostals.'
      ],
      complications: [
        'Early: Haematoma (must evacuate urgently if tense to save NAC!), infection, T-junction dehiscence (most common minor wound complication), partial/complete NAC necrosis (rare — release tight sutures immediately!).',
        'Late: Bottoming-out (pseudoptosis — more common with inferior pedicle), loss of nipple sensation, impaired breastfeeding ability (lower risk with intact subareolar ducts), hypertrophic inverted-T scars, asymmetry, occult malignancy on pathology.'
      ],
      examiner_points: [
        'If SN–N >38–40 cm or pedicle >18–20 cm (massive gigantomastia / severe ptosis), strongly consider **Free Nipple Graft (FNG)** to avoid NAC necrosis (note: loses projection, sensation & lactation).',
        'For **Gynecomastia**: always recall Simon classification (I, IIa, IIb, III) and exclude secondary causes (liver disease, drugs, hypogonadism, testicular tumour, hyperthyroidism) before surgery!'
      ]
    },
    references: [
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Reduction Mammoplasty.',
      'Neligan PC. Plastic Surgery (Vol. 5: Breast) — Breast Reduction Techniques.'
    ]
  },

  // ===================== G. SKIN & SOFT TISSUE TUMOURS (3) =====================
  {
    id: 'st-tumour-01',
    slug: 'cheek-basal-cell-carcinoma-margins',
    category_id: 'cat-tumour',
    subtopic: 'Basal cell carcinoma',
    title: 'High-Risk Cheek Basal Cell Carcinoma — Subtypes, Margins & Reconstruction',
    patient_age: '67 years',
    patient_gender: 'Male',
    presenting_complaint: 'Slowly enlarging pearly nodule on left infraorbital cheek with intermittent bleeding for 18 months.',
    scenario: 'A 67-year-old outdoor worker presents with a 1.3 cm raised lesion sitting 1.2 cm below the left lower eyelid margin. It has a translucent rolled border and fine telangiectasia with central crusting.',
    history: 'Extensive cumulative sun exposure; previous actinic keratoses treated with cryotherapy. No immunosuppression. No regional lymphadenopathy.',
    exam_findings: '1.3 × 1.1 cm firm pearly nodule with rolled edge, central micro-ulceration, and arborizing telangiectasia on left lower cheek/infraorbital unit. No eyelid margin distortion or tethering to orbital rim.',
    vitals: { Size: '1.3 cm', Location: 'Zone H (Periorbital/Cheek)', 'Subtypes Risk': 'Check biopsy' },
    investigations_text: 'Punch biopsy pending/shows nodular basal cell carcinoma with focal infiltrative component.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Left Infraorbital Cheek',
    procedure_name: 'Mohs Micrographic Surgery (preferred) or Standard Excision (4–6 mm+) + Cheek Advancement / Rhomboid Flap',
    diagnosis_name: 'High-Risk Basal Cell Carcinoma (BCC) — Nodular with Infiltrative Focus in Facial Zone H',
    difficulty: 'Core FCPS',
    estimated_minutes: 6,
    tags: ['tumour', 'bcc', 'basal cell carcinoma', 'margins', 'mohs', 'cheek flap', 'ectropion'],
    media: [],
    tasks: [
      { id: 't1', question: 'Describe the classic clinical features of nodular BCC and list high-risk histological subtypes.', marks: 3 },
      { id: 't2', question: 'State standard surgical excision margins for low-risk vs high-risk BCC (BAD/NCCN guidance) and indications for Mohs surgery.', marks: 4 },
      { id: 't3', question: 'Explain the major vector rule when closing defects below the lower eyelid (preventing ectropion!).', marks: 3 },
      { id: 't4', question: 'Compare reconstructive options for this 2 cm final infraorbital cheek defect.', marks: 5 },
      { id: 't5', question: 'What non-surgical options exist for unfit patients or superficial BCC?', marks: 2 }
    ],
    model_answer: {
      diagnosis: 'High-risk Basal Cell Carcinoma (nodular with infiltrative component, located near periorbital "H-zone" mask area of face).',
      key_findings: [
        'Pearly rolled border + arborizing telangiectasia + central ulceration ("rodent ulcer").',
        'High-risk features: infiltrative histology, periorbital facial mask location (Zone H), close to vital free margin (lower eyelid).'
      ],
      differentials: ['Squamous cell carcinoma (more keratotic/tender/rapid growth)', 'Amelanotic melanoma', 'Sebaceous carcinoma', 'Trichoepithelioma'],
      classification: 'Low-risk vs High-risk BCC (NCCN/BAD): High-risk histological subtypes include **morpheaform/sclerosing, infiltrative, micronodular, basosquamous, perineural invasion**.',
      investigations: ['Punch/shave biopsy if subtype uncertain; CT/MRI ONLY if suspected bone/orbital/perineural invasion.'],
      management: [
        'Gold standard for high-risk facial Zone H / recurrent / ill-defined BCC: **Mohs Micrographic Surgery** (maximal tissue preservation + ~99% 5-year cure rate).',
        'Standard excision margins: Low-risk well-defined BCC (<2 cm) = **4 mm** (clear rate ~95%); High-risk / infiltrative / recurrent = **5–10 mm** (or Mohs!). Deep margin = subcutaneous fat/appropriate barrier.'
      ],
      procedure: 'Excision with confirmed clear margins + Cervicofacial / Cheek Advancement or Limberg Rhomboid Flap (tensions oriented HORIZONTALLY, NOT vertically!).',
      operative_steps: [
        'Mark lesion + margins under loupes & bright light; confirm vertical vector free of lower eyelid pull.',
        'Orient closure/flap tension **horizontally (medial-lateral)** — NEVER vertically downward (causes lower eyelid ectropion!).',
        'For defect ~2 cm: consider V-Y advancement (lateral-to-medial), Limberg rhomboid flap (designed so line of closure parallels LME horizontally), or Mustarde/cervicofacial rotation flap (larger defects) anchored securely to lateral orbital rim periosteum (frost/suspension suture!).',
        'Send oriented specimen (12 o\'clock suture) for formal paraffin margin check.'
      ],
      anatomy: [
        'Facial aesthetic units: lower eyelid vs cheek — avoid pulling cheek weight from the unsupported tarsoligamentous eyelid margin.',
        'Infraorbital nerve (V2) exits infraorbital foramen ~6–8 mm below mid-infraorbital rim.'
      ],
      complications: [
        'Lower eyelid **ectropion** (most important aesthetic & functional complication — exposure keratopathy!).',
        'Incomplete excision / recurrence (especially medial/deep in infiltrative subtypes), nerve injury, pincushioning.'
      ],
      examiner_points: [
        'Always anchor heavy cheek flaps (e.g., Mustarde) upward to the deep periosteum of the zygoma/lateral orbital rim!',
        'Non-surgical alternatives for low-risk/unfit patients: radiotherapy (avoid in young/Gorlin syndrome!), topical imiquimod/5-FU (superficial BCC only), photodynamic therapy, Hedgehog inhibitors (vismodegib) for locally advanced/metastatic BCC.'
      ]
    },
    references: [
      'British Association of Dermatologists (BAD) — Guidelines for Management of Basal Cell Carcinoma.',
      'NCCN Clinical Practice Guidelines — Basal Cell Skin Cancer.',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Cutaneous Malignancies.'
    ]
  },
  {
    id: 'st-tumour-02',
    slug: 'cutaneous-melanoma-breslow-slnb',
    category_id: 'cat-tumour',
    subtopic: 'Melanoma',
    title: 'Cutaneous Malignant Melanoma (Breslow 2.4 mm, Ulcerated) — Margins & SLNB',
    patient_age: '44 years',
    patient_gender: 'Female',
    presenting_complaint: 'Excision biopsy of an enlarging pigmented lesion on the right lower leg returned malignant melanoma.',
    scenario: 'A 44-year-old woman underwent a 2 mm-margin excisional biopsy of a changing dark asymmetrical mole on her right lateral calf. Histopathology confirms superficial spreading malignant melanoma, Breslow thickness 2.4 mm, with surface ulceration, 4 mitoses/mm², and clear biopsy edges.',
    history: 'Fair Fitzpatrick Type II skin, history of severe sunburns in youth. No palpable inguinal or popliteal lymphadenopathy. No systemic symptoms (no weight loss, cough, headache).',
    exam_findings: 'Healed longitudinal 1.8 cm biopsy scar on right lateral calf. Zero satellite nodules, zero in-transit lesions, bilateral inguinal and popliteal basins clinically negative (cN0).',
    vitals: { Breslow: '2.4 mm', Ulceration: 'Present ("b")', Nodes: 'Clinically Negative' },
    investigations_text: 'Diagnostic excisional biopsy complete. Staging workup (CT chest/abdomen/pelvis or PET-CT + LDH per AJCC Stage II/III pathway) to be discussed at Skin MDT.',
    is_image_based: 1,
    interactive_tool: '',
    anatomical_region: 'Right Lower Leg / Inguinal Basin',
    procedure_name: 'Wide Local Excision (2 cm margin down to deep fascia) + Concurrent Sentinel Lymph Node Biopsy (SLNB)',
    diagnosis_name: 'Primary Cutaneous Malignant Melanoma — pT3b cN0 (AJCC 8th Ed.)',
    difficulty: 'High-Yield FCPS',
    estimated_minutes: 8,
    tags: ['tumour', 'melanoma', 'breslow', 'ajcc', 'wle', 'slnb', 'margins'],
    media: [
      {
        title: 'Breslow Thickness & Wide Local Excision Margin Guide',
        caption: 'Illustrative schematic showing Breslow depth measurement (granular layer to deepest tumour cell), ulceration suffix, and NCCN/BAD margins.',
        source_label: 'Illustrative Educational Diagram — Not a patient photograph',
        file_path: '/diagrams/melanoma_margins.svg',
        mime_type: 'image/svg+xml',
        is_illustrative: 1
      }
    ],
    tasks: [
      { id: 't1', question: 'Assign the pathological T stage (AJCC 8th Edition) and define Breslow thickness.', marks: 4 },
      { id: 't2', question: 'List recommended Wide Local Excision (WLE) margins for Tis, T1, T2, T3, and T4 melanoma.', marks: 4 },
      { id: 't3', question: 'Why MUST the initial biopsy be an excisional biopsy oriented longitudinally on the limb?', marks: 3 },
      { id: 't4', question: 'Is Sentinel Lymph Node Biopsy (SLNB) indicated here, how is it performed, and why BEFORE/WITH WLE?', marks: 5 },
      { id: 't5', question: 'Outline MDT management if the SLNB comes back positive for micrometastasis (modern MSLT-II shift!).', marks: 4 }
    ],
    model_answer: {
      diagnosis: 'Cutaneous Malignant Melanoma of right lateral calf, **pT3b cN0** (Breslow 2.4 mm with ulceration = Stage IIB minimum before SLNB).',
      key_findings: [
        'Breslow 2.01–4.0 mm = T3; presence of surface ulceration = "b" suffix (major adverse prognostic factor!).',
        'No clinical nodes → SLNB indicated concurrently with WLE.'
      ],
      differentials: ['Pigmented BCC', 'Dysplastic naevus', 'Seborrhoeic keratosis', 'Pyogenic granuloma (mimics amelanotic melanoma)'],
      classification: 'AJCC 8th Edition T-staging: Tis (in situ); T1 (≤1.0 mm: a <0.8 mm non-ulc, b <0.8 mm ulc or 0.8–1.0 mm); T2 (>1.0–2.0 mm); T3 (>2.0–4.0 mm); T4 (>4.0 mm). Suffix: "a" = no ulceration, "b" = ulcerated.',
      investigations: ['Full dermatologic exam of entire skin & nodal basins. Skin cancer MDT discussion. Staging CT C/A/P (or PET-CT) ± brain MRI for high-risk Stage IIB/IIC/III; BRAF V600 mutation testing if Stage III/IV.'],
      management: [
        'Initial biopsy standard: 2 mm peripheral margin elliptical full-thickness excisional biopsy oriented **longitudinally** along limb (parallel to lymphatics) so WLE & SLNB are not disrupted.',
        'WLE + Concurrent SLNB (performed in the SAME setting before disrupting dermal lymphatics with wide excision!).'
      ],
      procedure: '2 cm Wide Local Excision (down to, NOT through, deep muscular fascia) + Triple-modality SLNB (lymphoscintigraphy + blue dye + gamma probe).',
      operative_steps: [
        'Pre-op: Nuclear medicine intradermal Technetium-99m lymphoscintigraphy maps draining sentinel basin(s) (right groin ± popliteal).',
        'Intra-op: Inject intradermal vital blue dye (patent blue/isosulfan) around biopsy scar.',
        'Perform SLNB FIRST using handheld gamma probe (identify "hot" and/or "blue" node — harvest all nodes with count ≥10% of hottest node — "10% rule").',
        'Confirm background drop; close basin neatly.',
        'Now perform **2 cm radial WLE** around original biopsy scar down to (NOT violating) deep muscular fascia; orient specimen and reconstruct (primary longitudinal closure if lax, keystone flap, or STSG if high tension — note STSG traditionally taken from contralateral thigh to avoid seeding!).'
      ],
      anatomy: [
        'Breslow thickness: measured vertically in mm from top of **granular layer** of epidermis (or ulcer base) to deepest invasive melanoma cell.',
        'Lower leg lymphatics drain primarily to superficial inguinal basin (femoral triangle), occasionally popliteal basin first (posterior calf).'
      ],
      complications: [
        'SLNB: seroma, lymphoedema (~5–8%), infection, wound breakdown, anaphylaxis to blue dye (rare ~1%), sensory nerve injury.',
        'WLE: tight closure/dehiscence, graft failure, chronic scar, local/in-transit recurrence.'
      ],
      examiner_points: [
        'WLE Margin Table (NCCN/BAD): In situ = **0.5–1.0 cm**; ≤1.0 mm = **1 cm**; 1.01–2.0 mm = **1–2 cm**; >2.0 mm = **2 cm**.',
        'MSLT-II & DeCOG-SLT landmark trials: Completion lymph node dissection (CLND) is NO LONGER routinely performed for microscopic positive SLNB — active ultrasound surveillance + **adjuvant immunotherapy (anti-PD-1) or BRAF/MEK targeted therapy** is preferred!'
      ]
    },
    references: [
      'AJCC Cancer Staging Manual, 8th Edition — Melanoma of the Skin.',
      'NCCN Clinical Practice Guidelines in Oncology — Cutaneous Melanoma.',
      'British Association of Dermatologists (BAD) / NICE Guidelines for Melanoma.'
    ]
  },
  {
    id: 'st-tumour-03',
    slug: 'thigh-soft-tissue-sarcoma-unplanned-excision',
    category_id: 'cat-tumour',
    subtopic: 'Soft tissue sarcomas',
    title: 'Deep Thigh Soft Tissue Sarcoma — Biopsy Rules & Unplanned Excision Pitfall',
    patient_age: '52 years',
    patient_gender: 'Male',
    presenting_complaint: 'Painless, deep, slowly growing firm mass in anterior right thigh for 7 months.',
    scenario: 'A 52-year-old man presents with a painless 7 cm mass deep in the right quadriceps compartment. An outside clinic suggested simple "enucleation as a deep lipoma" through a transverse incision.',
    history: 'Slow steady growth over 7 months; no trauma, weight loss, or fever. No neurovascular deficit distally.',
    exam_findings: '7 × 6 cm firm, deep, immobile mass deep to fascia lata in mid-anterior right thigh. Overlying skin mobile and normal. Distal pulses and sciatic/femoral nerve function intact. No inguinal nodes.',
    vitals: { Size: '7 cm (>5 cm!)', Plane: 'Deep to Fascia', Mobility: 'Fixed/Tethered' },
    investigations_text: 'MRI right thigh with contrast (PRE-BIOPSY): 7.2 × 5.8 × 5.2 cm heterogeneous enhancing mass inside vastus lateralis, abutting rectus femoris, no femur erosion, femoral vessels clear. Staging CT chest pending.',
    is_image_based: 0,
    interactive_tool: '',
    anatomical_region: 'Right Anterior Thigh Compartment',
    procedure_name: 'Image-guided Core Needle Biopsy (longitudinal tract) → MDT → Wide Compartment/En Bloc Resection',
    diagnosis_name: 'Suspected High-Grade Deep Soft Tissue Sarcoma of Right Thigh (Red-Flag Mass)',
    difficulty: 'High-Yield FCPS',
    estimated_minutes: 7,
    tags: ['tumour', 'sarcoma', 'soft tissue', 'biopsy', 'mri', 'unplanned excision', 'mdt'],
    media: [],
    tasks: [
      { id: 't1', question: 'List the four classic clinical red-flag features that mandate urgent sarcoma evaluation (instead of treating as a lipoma).', marks: 4 },
      { id: 't2', question: 'Explain why MRI MUST precede biopsy and state the cardinal rules of sarcoma biopsy technique.', marks: 4 },
      { id: 't3', question: 'Why is an "unplanned excision (shell-out)" catastrophic for the patient?', marks: 3 },
      { id: 't4', question: 'Outline the multidisciplinary limb-salvage treatment plan (imaging, surgery, radiotherapy).', marks: 5 },
      { id: 't5', question: 'What reconstructive options might Plastic Surgery provide after wide thigh sarcoma resection?', marks: 3 }
    ],
    model_answer: {
      diagnosis: 'Suspected deep soft-tissue sarcoma (STS) of the right thigh (size >5 cm, deep to fascia, growing).',
      key_findings: [
        'Classic NICE/UK/NCCN red flags: **>5 cm size (golf ball), deep to deep fascia, increasing in size, painful** (pain is variable; painless deep growing mass is classic!).',
        'Never "shell out" a suspicious mass without imaging & core biopsy!'
      ],
      differentials: ['Benign lipoma / intramuscular lipoma', 'Myositis ossificans', 'Haematoma / abscess', 'Metastatic deposit / lymphoma', 'Schwannoma'],
      classification: 'AJCC 8th Ed. (T size + grade G1–G3 + N + M); Enneking Surgical Staging System (IA/IB low-grade, IIA/IIB high-grade, III metastatic).',
      investigations: ['**MRI with contrast of entire compartment BEFORE biopsy** (biopsy oedema distorts margins!).', 'Staging **CT Chest** (lungs are the #1 site of haematogenous metastasis for extremity STS!).', 'Histological confirmation via ultrasound/CT-guided core needle biopsy.'],
      management: [
        'Immediate referral to Specialist **Sarcoma MDT** (orthopaedic oncology, plastic/reconstructive surgeon, radiologist, pathologist, clinical/medical oncologist).',
        'Standard care: Limb-salvage **wide en bloc resection** (cuff of normal tissue/fascial barrier, NOT shell-out pseudocapsule!) + **neoadjuvant or adjuvant Radiotherapy** (reduces local recurrence to <10%; neoadjuvant RT uses lower dose/smaller field with slightly higher wound complication rate!).'
      ],
      procedure: 'Core needle biopsy along planned future longitudinal incision → later Wide En Bloc Resection + Free/Pedicled Flap coverage if dead space/vessels/bone exposed.',
      operative_steps: [
        'Biopsy rules: Longitudinal orientation along limb axis, single entry tract, placed SO IT CAN BE EXCISED EN BLOC with the definitive specimen, traverse only 1 compartment, avoid contaminating neurovascular bundle, meticulous haemostasis (haematoma spreads tumour cells!).',
        'Definitive surgery: Excise entire previous biopsy scar + tract en bloc with tumour covered by intact cuff of normal muscle/fascia.',
        'If bone/vessels/nerve exposed post-resection or pre-op RT used → immediate vascularized flap closure (e.g., pedicled VRAM, ALT, or free LD/gracilis flap) dramatically reduces wound dehiscence!'
      ],
      anatomy: [
        'Tumours spread along longitudinal tissue planes and tend to respect intact thick fascial/periosteal barriers ("reactive zone" pseudocapsule contains microscopic satellite tumour cells!).',
        'Most common metastatic site: LUNGS (haematogenous); rare lymphatic spread (exceptions: synovial, epithelioid, rhabdomyosarcoma, clear cell, angiosarcoma — "SEACR").'
      ],
      complications: [
        'Unplanned excision ("whoops" procedure): residual tumour left behind, wider re-excision/RT required, higher local recurrence, potential loss of limb.',
        'Wound breakdown (especially post-neoadjuvant RT), seroma, deep infection, lymphoedema, sciatic/femoral nerve morbidity.'
      ],
      examiner_points: [
        'Never shell out a "lipoma" >5 cm or deep to fascia without MRI first!',
        'Remember: neoadjuvant radiotherapy gives better long-term limb function (less fibrosis) compared with adjuvant RT, though early wound complication rates are ~35% vs ~17%.'
      ]
    },
    references: [
      'NICE / UK Guidelines — Improving Outcomes for People with Sarcoma.',
      'NCCN Clinical Practice Guidelines — Soft Tissue Sarcoma.',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Soft Tissue Sarcomas.'
    ]
  },

  // ===================== H. SURGICAL ANATOMY (3) =====================
  {
    id: 'st-anat-01',
    slug: 'facial-nerve-branches-danger-zones-smas',
    category_id: 'cat-anat',
    subtopic: 'Facial muscles and facial nerve',
    title: 'Facial Nerve Branches, Danger Zones & SMAS Layer Relationships',
    patient_age: 'N/A',
    patient_gender: 'Anatomy Station',
    presenting_complaint: 'Identify the terminal branches of CN VII, Pitanguy\'s line, danger zones, and relationship to the SMAS.',
    scenario: 'A senior FCPS anatomy viva/image station testing surgical planes of the face during facelift, brow lift, parotidectomy, and facial trauma exploration.',
    history: 'Review the illustrative lateral face schematic diagram carefully before answering the tasks.',
    exam_findings: 'Image shows the extratemporal facial nerve trunk emerging from the stylomastoid foramen, dividing inside the parotid gland into five terminal branches fanning across the face relative to the zygomatic arch and Pitanguy\'s line.',
    vitals: { 'Station Type': 'Image + Surgical Anatomy', 'Cranial Nerve': 'CN VII (Facial)' },
    investigations_text: 'Anatomical schematic illustration provided (not a patient image).',
    is_image_based: 1,
    interactive_tool: '',
    anatomical_region: 'Lateral Face, Parotid & Temple',
    procedure_name: 'Safe dissection planes (sub-SMAS, deep temporal fascia, subplatysmal)',
    diagnosis_name: 'Surgical Anatomy of Extratemporal Facial Nerve (CN VII) & Danger Zones',
    difficulty: 'High-Yield FCPS',
    estimated_minutes: 7,
    tags: ['anatomy', 'facial nerve', 'pitanguy line', 'smas', 'danger zones', 'facelift'],
    media: [
      {
        title: 'Terminal Branches of Facial Nerve (CN VII) & Pitanguy\'s Line',
        caption: 'Illustrative lateral schematic depicting temporal, zygomatic, buccal, marginal mandibular, and cervical branches with Pitanguy\'s trajectory.',
        source_label: 'Illustrative Educational Diagram — Not a patient photograph',
        file_path: '/diagrams/facial_nerve.jpg',
        mime_type: 'image/jpeg',
        is_illustrative: 1
      }
    ],
    tasks: [
      { id: 't1', question: 'State the exact textbook surface landmarks of Pitanguy\'s line and identify which branch it tracks.', marks: 3 },
      { id: 't2', question: 'Describe the safe plane of dissection in the TEMPLE vs over the ZYGOMATIC ARCH vs in the CHEEK.', marks: 5 },
      { id: 't3', question: 'Describe the course and surgical danger zone of the MARGINAL MANDIBULAR branch (Dingman & Grabb).', marks: 4 },
      { id: 't4', question: 'Which facial muscles are innervated on their SUPERFICIAL (anterior) surface instead of deep surface?', marks: 3 },
      { id: 't5', question: 'Define Zuker\'s point and state which nerve branch reliably lies there.', marks: 2 }
    ],
    model_answer: {
      diagnosis: 'Extratemporal Facial Nerve (CN VII) surgical anatomy and danger-zone layers.',
      key_findings: [
        '5 terminal branches: Temporal (Frontal), Zygomatic, Buccal, Marginal Mandibular, Cervical ("To Zanzibar By Motor Car").',
        'Frontal and Marginal Mandibular branches have the **LEAST cross-arborization** → injury causes permanent paralysis most frequently!'
      ],
      differentials: ['Trigeminal nerve (CN V — sensory; facial nerve is motor to muscles of facial expression!)'],
      classification: 'Seven classic facial nerve danger zones (Seckel) — notably Zone 2 (Frontal branch over zygomatic arch), Zone 4 (Marginal mandibular over angle/body of mandible), Zone 3 (Buccal/Zygomatic anterior to parotid).',
      investigations: ['N/A — Pure Surgical Anatomy Station.'],
      management: ['Respect transition layers at every anatomical boundary to protect motor branches during facelift, brow lift, ZMC, and neck surgery.'],
      procedure: 'Layer-by-layer surgical navigation of the temple, cheek, and neck.',
      operative_steps: [
        'Temporal region (layers superficial → deep): Skin → Subcutaneous fat → Temporoparietal fascia (TPF = continuous with SMAS/galea; **Frontal branch lies INSIDE/DEEP TO TPF!**) → Loose areolar tissue (innominate fascia) → Deep temporal fascia (superficial & deep layers enclosing temporal fat pad) → Temporalis muscle → Periosteum.',
        'Over the Zygomatic Arch: Frontal branch runs **tightly adherent directly over the periosteum/just beneath TPF** — NEVER dissect between subcutaneous fat and periosteum carelessly across the arch!',
        'Mid-cheek (Facelift): SMAS separates superficial safe subcutaneous plane from deep motor branches; branches lie **DEEP to SMAS** and deep to parotidomasseteric fascia until entering the deep surface of mimetic muscles.',
        'Neck: Marginal mandibular branch runs **deep to platysma** and superficial to posterior facial vein/facial artery.'
      ],
      anatomy: [
        '**Pitanguy\'s Line**: from **0.5 cm below the tragus** to **1.5 cm above the lateral eyebrow** — accurately approximates the course of the **temporal (frontal) branch** of CN VII. *(Textbook precision note: remember 0.5 cm below the tragus even when simplified diagrams draw near the tragus.)*',
        '**Marginal Mandibular Branch (Dingman & Grabb)**: Posterior to the facial artery it can dip up to **1–2 cm (even up to 3–4 cm in lax elderly necks!) below the inferior border of the mandible**; anterior to the facial artery it ascends ABOVE the mandibular border to innervate depressor anguli oris/depressor labii inferioris/mentalis.',
        '**Muscles innervated on their SUPERFICIAL surface** (deep-lying muscles — "B-L-M"): **Buccinator, Levator anguli oris, Mentalis** (all others innervated on their deep surface!).',
        '**Zuker\'s point**: midpoint on a line from the root of the helix to the oral commissure (reliably locates the dominant **buccal/zygomatic branch** for cross-face nerve grafting / smile reanimation).'
      ],
      complications: [
        'Temporal branch injury → ipsilateral loss of forehead wrinkles & brow ptosis (frontalis palsy).',
        'Marginal mandibular injury → asymmetric smile with inability to depress ipsilateral lower lip ("lip climbs up/straight").'
      ],
      examiner_points: [
        'Remember: The **cervical branch** mimics marginal mandibular injury transiently (platysma pulls lower lip laterally/down) — **pseudo-marginal mandibular palsy** preserves the ability to evert the lower lip (mentalis intact)!',
        'Parotidomasseteric fascia protects buccal branches medial to parotid edge; branches pierce deep muscle surfaces.'
      ]
    },
    references: [
      'Pitanguy I, Ramos AS. Classic Description of the Temporal Branch Trajectory.',
      'Dingman RO, Grabb WC. Surgical Anatomy of the Mandibular Ramus of the Facial Nerve.',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Anatomy for Rhytidectomy & Facial Reanimation.'
    ]
  },
  {
    id: 'st-anat-02',
    slug: 'forearm-palmar-arches-allen-test-anatomy',
    category_id: 'cat-anat',
    subtopic: 'Upper limb vascular anatomy',
    title: 'Upper Limb Vascular Anatomy, Palmar Arches & Modified Allen Test',
    patient_age: 'N/A',
    patient_gender: 'Anatomy Station',
    presenting_complaint: 'Explain radial/ulnar artery anatomy, palmar arches, and preoperative safety testing before Radial Forearm Flap harvest.',
    scenario: 'An anatomy and flap-planning image station assessing vascular continuity of the hand and key perforator flap anatomy.',
    history: 'Study the illustrative palmar arch diagram and Modified Allen test protocol before responding.',
    exam_findings: 'Schematic displays radial artery contributing mainly to the deep palmar arch and ulnar artery contributing mainly to the superficial palmar arch, interconnected by common/proper digital arteries.',
    vitals: { 'Station Type': 'Image + Flap Vascular Anatomy', 'Clinical Basis': 'RFFF Harvest Safety' },
    investigations_text: 'Illustrative schematic provided (not a patient image).',
    is_image_based: 1,
    interactive_tool: '',
    anatomical_region: 'Forearm & Hand Palmar Arches',
    procedure_name: 'Modified Allen Test + Safe Subfascial/Suprafascial RFFF Elevation',
    diagnosis_name: 'Radial & Ulnar Arterial Continuity and Flap Vascular Anatomy (Mathes & Nahai)',
    difficulty: 'Core FCPS',
    estimated_minutes: 6,
    tags: ['anatomy', 'allen test', 'palmar arch', 'radial forearm flap', 'mathes nahai', 'vascular'],
    media: [
      {
        title: 'Forearm Arteries, Palmar Arches & Modified Allen Test',
        caption: 'Illustrative palmar diagram contrasting superficial (ulnar-dominant) and deep (radial-dominant) palmar arches with step-by-step Allen test.',
        source_label: 'Illustrative Educational Diagram — Not a patient photograph',
        file_path: '/diagrams/palmar_arches.svg',
        mime_type: 'image/svg+xml',
        is_illustrative: 1
      }
    ],
    tasks: [
      { id: 't1', question: 'Explain the contributions of radial and ulnar arteries to the superficial and deep palmar arches and their surface landmarks.', marks: 4 },
      { id: 't2', question: 'Describe how to perform and interpret the Modified Allen Test prior to radial forearm flap harvest.', marks: 4 },
      { id: 't3', question: 'If the Allen test is abnormal/equivocal, what alternative investigation or flap should you choose?', marks: 3 },
      { id: 't4', question: 'Outline the Mathes & Nahai muscle flap classification (Types I–V) with one classic plastic surgery example for each.', marks: 5 },
      { id: 't5', question: 'What is the anatomical snuffbox arterial landmark and the key nerve at risk during distal radial harvest?', marks: 2 }
    ],
    model_answer: {
      diagnosis: 'Forearm/hand arterial arch anatomy and Mathes & Nahai flap vascular classification.',
      key_findings: [
        'Superficial Palmar Arch: primarily **Ulnar artery** (+ superficial palmar branch of radial); landmark = **Kaplan\'s cardinal line** (distal border of outstretched thumb across palm).',
        'Deep Palmar Arch: primarily **Radial artery** (+ deep branch of ulnar); lies ~**1 cm proximal** to superficial arch.'
      ],
      differentials: ['Incomplete palmar arch (~20% anatomical variation — why pre-op Allen test is mandatory!)'],
      classification: 'Mathes & Nahai Muscle Vascular Patterns:\n• **Type I** (1 vascular pedicle): Tensor fascia lata (TFL), Gastrocnemius.\n• **Type II** (1 dominant + minor pedicles): Gracilis, Soleus.\n• **Type III** (2 dominant pedicles): Gluteus maximus, Rectus abdominis, Temporalis.\n• **Type IV** (segmental pedicles): Sartorius, Tibialis anterior.\n• **Type V** (1 dominant + secondary segmental): Latissimus dorsi (thoracodorsal + lumbar/intercostal), Pectoralis major.',
      investigations: ['If Modified Allen test abnormal (>10 s blush or equivocal): perform **Duplex arterial ultrasound / pulse oximetry Plethysmography** (or Digital-Brachial Index) — or choose an alternative flap (e.g., ulnar forearm or free ALT flap!).'],
      management: ['Confirm ulnar-dependent perfusion to thumb & index BEFORE dividing radial artery during RFFF harvest or radial arterial line cannulation.'],
      procedure: 'Modified Allen Test (always examine BOTH wrists — prefer non-dominant arm).',
      operative_steps: [
        'Compress BOTH radial and ulnar arteries firmly at the wrist.',
        'Ask patient to tightly clench and open fist 3–5 times until palm is pale (beware hyperextension of fingers → causes false-positive pallor!).',
        'Release ULNAR artery only while keeping radial compressed.',
        'Normal (Negative / Patent arch): full capillary blush returns across palm and thumb within **≤5–10 seconds** → safe to harvest radial artery.'
      ],
      anatomy: [
        'Radial forearm flap (RFFF) perforators travel inside the **lateral intermuscular septum** between brachioradialis (BR) and flexor carpi radialis (FCR).',
        'Nerve at risk during distal radial harvest: **Superficial branch of radial nerve (SBRN)** emerging beneath BR tendon ~8–9 cm proximal to radial styloid — protect meticulously to prevent painful neuroma!',
        'Anatomical snuffbox floor contains **scaphoid/trapezium** and **radial artery** passing dorsally to enter first dorsal interosseous space.'
      ],
      complications: [
        'Acute hand/thumb ischaemia (rare if Allen test properly verified!), cold intolerance, painful SBRN neuroma, donor-site STSG loss/flexor carpi radialis tendon exposure (prevent with suprafascial dissection preserving paratenon!).'
      ],
      examiner_points: [
        'Remember: in the palmar hand, **proper digital nerve lies VOLAR (superficial)** to the proper digital artery; at the wrist, palmar arches lie superficial to flexor tendons (superficial arch) vs deep on metacarpals/interossei (deep arch).',
        'What is the dominant pedicle of the Latissimus Dorsi flap? Thoracodorsal artery (Type V — allowing reverse LD flap on lumbar/intercostal paraspinals!).'
      ]
    },
    references: [
      'Mathes SJ, Nahai F. Reconstructive Surgery: Principles, Anatomy, & Technique.',
      'Wolfe SW et al. Green\'s Operative Hand Surgery — Vascular Disorders & Anatomy.',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Local & Free Flaps.'
    ]
  },
  {
    id: 'st-anat-03',
    slug: 'extensor-tendon-zones-mallet-boutonniere',
    category_id: 'cat-anat',
    subtopic: 'Flexor and extensor mechanisms',
    title: 'Extensor Tendon Zones (Verdan I–VIII): Mallet vs Boutonniere Pathoanatomy',
    patient_age: 'N/A',
    patient_gender: 'Anatomy Station',
    presenting_complaint: 'Identify Verdan extensor zones, dorsal digital retaining structures, and pathophysiology of Mallet and Boutonniere deformities.',
    scenario: 'High-yield postgraduate hand anatomy & deformity station frequently tested alongside clinical hand photographs.',
    history: 'Examine the illustrative Verdan extensor tendon diagram and finger deformity panel carefully.',
    exam_findings: 'Schematic illustrates extensor zones I to VIII, extensor retinaculum compartments, juncturae tendinum, terminal tendon disruption (Mallet), and central slip rupture with volar lateral band subluxation (Boutonniere).',
    vitals: { 'Station Type': 'Image + Hand Anatomy', 'Zones': 'Verdan I–VIII' },
    investigations_text: 'Illustrative anatomical diagram provided (not a patient image).',
    is_image_based: 1,
    interactive_tool: '',
    anatomical_region: 'Dorsum of Hand, Finger Extensor Mechanism & Wrist',
    procedure_name: 'Zone-specific splinting (Stack / Capener) vs Surgical Central Slip / Terminal Tendon Repair',
    diagnosis_name: 'Extensor Tendon Zones (I–VIII) & Classic Dorsal Apparatus Deformities',
    difficulty: 'Core FCPS',
    estimated_minutes: 7,
    tags: ['anatomy', 'extensor tendon', 'mallet finger', 'boutonniere', 'verdan', 'dorsal apparatus'],
    media: [
      {
        title: 'Extensor Tendon Zones (Verdan I–VIII) & Classic Deformities',
        caption: 'Illustrative dorsal hand schematic depicting Verdan zones I–VIII, juncturae tendinum, extensor retinaculum, and Mallet/Boutonniere mechanics.',
        source_label: 'Illustrative Educational Diagram — Not a patient photograph',
        file_path: '/diagrams/extensor_zones.svg',
        mime_type: 'image/svg+xml',
        is_illustrative: 1
      }
    ],
    tasks: [
      { id: 't1', question: 'Define Verdan extensor zones I–VIII (odd zones = joints!).', marks: 4 },
      { id: 't2', question: 'Contrast the pathoanatomy and classic treatment of Mallet Finger (Zone I) vs Boutonniere Deformity (Zone III).', marks: 5 },
      { id: 't3', question: 'State the Elson test and explain what it diagnoses.', marks: 2 },
      { id: 't4', question: 'Name the six dorsal wrist extensor compartments (radial → ulnar) passing beneath the extensor retinaculum.', marks: 5 },
      { id: 't5', question: 'What is a "fight bite" (Zone V), and what structures must be assumed injured until proven otherwise?', marks: 2 }
    ],
    model_answer: {
      diagnosis: 'Extensor apparatus surgical anatomy across Verdan Zones I–VIII, dorsal compartments, and deformity biomechanics.',
      key_findings: [
        'Odd zones lie over JOINTS: **I = DIP, III = PIP, V = MCP, VII = Wrist (extensor retinaculum)**.',
        'Even zones lie over shafts: **II = middle phalanx, IV = proximal phalanx, VI = dorsum of hand, VIII = distal forearm**.'
      ],
      differentials: ['Swan-neck deformity (PIP hyperextension + DIP flexion — caused by volar plate laxity, FDS rupture, or untreated chronic mallet finger!)', 'Sagittal band rupture (MCP ulnar subluxation — "boxer\'s knuckle")'],
      classification: 'Doyle Classification for Mallet Finger (Type I closed tendinous; II open laceration; III deep abrasion; IV bony mallet fracture — >1/3 articular surface or DIP subluxation requires surgery/extension-block K-wire!).',
      investigations: ['Always obtain true LATERAL X-ray in Mallet finger to exclude bony mallet / DIP subluxation!'],
      management: [
        '**Mallet Finger (Zone I)**: Closed tendinous or small bony mallet without subluxation → **6–8 weeks continuous full-time DIP extension splinting (Stack splint)** (PIP left FREE!). If splint slips off and DIP bends even once, clock resets to day 0! Surgery if open, >1/3 articular fragment, or volar DIP subluxation (Ishiguro extension-block pinning).',
        '**Acute Boutonniere (Zone III)**: Closed central slip rupture → **6 weeks continuous PIP FULL extension splinting** (DIP left FREE for active flexion exercises to pull lateral bands dorsally!).',
        '**Zone V "Fight Bite"**: Human tooth punched over MCP → assume **open septic joint + Eikenella corrodens / Staph / Strep**. Washout, debride joint, leave skin open, IV co-amoxiclav (amoxicillin-clavulanate)!'
      ],
      procedure: 'Conservative zone-specific splinting vs surgical repair/Ishiguro pinning depending on injury.',
      operative_steps: [
        'Elson Test (for occult acute central slip rupture before fixed Boutonniere appears!): flex injured PIP to 90° over table edge, ask patient to extend middle phalanx against resistance. **Positive = weak PIP extension + RIGID/hyperextended DIP joint** (lateral bands pulled directly!).'
      ],
      anatomy: [
        'Six Dorsal Wrist Compartments (radial → ulnar):\n  1st: APL + EPB (*De Quervain\'s!*)\n  2nd: ECRL + ECRB (*intersection syndrome*)\n  3rd: **EPL** (curves around **Lister\'s tubercle**!)\n  4th: EDC + EIP\n  5th: EDM\n  6th: ECU',
        'Triangular ligament prevents volar slippage of lateral bands; oblique retinacular ligament (ORL of Landsmeer) coordinates PIP/DIP motion.',
        'Juncturae tendinum connect EDC tendons in Zone VI — can mask a complete laceration by providing weak apparent extension!'
      ],
      complications: [
        'Secondary swan-neck deformity (untreated chronic mallet).',
        'Fixed PIP flexion contracture (neglected Boutonniere — far harder to fix!).',
        'MCP septic arthritis (missed fight bite).'
      ],
      examiner_points: [
        'Why does **Boxer\'s knuckle** happen? Radial sagittal band tear → ulnar subluxation of EDC tendon over MCP head (loss of centralization).',
        'Thumb has its own zones (T1–T5). Classic post-distal radius fracture rupture: **EPL** attrition at Lister\'s tubercle!'
      ]
    },
    references: [
      'Wolfe SW et al. Green\'s Operative Hand Surgery — Extensor Tendon Injury.',
      'Thorne CH et al. Grabb and Smith\'s Plastic Surgery — Hand Anatomy & Extensor Injuries.'
    ]
  }
];
