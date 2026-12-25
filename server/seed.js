import crypto from 'node:crypto';
import { db, nowIso } from './db.js';
import { hashPassword } from './auth.js';
import { STATIONS_A } from './seed_stations_a.js';
import { STATIONS_B } from './seed_stations_b.js';
import { STATIONS_C } from './seed_stations_c.js';
import { STATIONS_D } from './seed_stations_d.js';

export const STANDARD_CATEGORIES = [
  {
    id: 'cat-burns',
    code: 'A',
    name: 'Burns',
    icon: 'flame',
    sort_order: 1,
    description: 'TBSA estimation, Lund & Browder charting, acute resuscitation, inhalational/electrical/chemical burns, escharotomy, fasciotomy, excision & grafting, and contractures.',
    subtopics: [
      'Burn assessment and TBSA calculation',
      'Lund and Browder chart',
      'Burn depth assessment',
      'Acute burn management',
      'Fluid resuscitation',
      'Electrical burns',
      'Chemical burns',
      'Inhalational injury',
      'Escharotomy',
      'Fasciotomy',
      'Burn wound excision and skin grafting',
      'Post-burn contractures',
      'Scar management'
    ]
  },
  {
    id: 'cat-hand',
    code: 'B',
    name: 'Hand Surgery',
    icon: 'hand',
    sort_order: 2,
    description: 'Flexor & extensor tendon injuries, digital nerves, vascular injuries, fractures, fingertip amputations, Allen classification, infections, compressions, and replantation.',
    subtopics: [
      'Flexor tendon injuries',
      'Extensor tendon injuries',
      'Digital nerve injuries',
      'Radial and ulnar artery injuries',
      'Hand fractures',
      'Fingertip injuries',
      'Allen classification',
      'Mallet finger',
      'Boutonniere deformity',
      'Dupuytren contracture',
      'Carpal tunnel syndrome',
      'Peripheral nerve injuries',
      'Hand infections',
      'Replantation'
    ]
  },
  {
    id: 'cat-recon',
    code: 'C',
    name: 'Reconstructive Surgery',
    icon: 'layers',
    sort_order: 3,
    description: 'Skin grafts (STSG/FTSG), local/regional/pedicled/free flaps, flap monitoring & failure salvage, donor-site complications, pressure sores, and chronic wounds.',
    subtopics: [
      'Split-thickness skin grafting',
      'Full-thickness skin grafting',
      'Local flaps',
      'Regional flaps',
      'Pedicled flaps',
      'Free flaps',
      'Flap monitoring',
      'Flap failure',
      'Donor-site complications',
      'Pressure sores',
      'Chronic wounds'
    ]
  },
  {
    id: 'cat-hn',
    code: 'D',
    name: 'Head and Neck',
    icon: 'scan-face',
    sort_order: 4,
    description: 'Facial nerve injuries, lacerations, fractures, nasal/ear/lip/tongue/scalp reconstruction, and head & neck cancer reconstruction.',
    subtopics: [
      'Facial nerve injuries',
      'Facial lacerations',
      'Facial fractures',
      'Nasal reconstruction',
      'Ear reconstruction',
      'Lip reconstruction',
      'Tongue defects',
      'Scalp defects',
      'Head and neck cancer reconstruction'
    ]
  },
  {
    id: 'cat-cong',
    code: 'E',
    name: 'Congenital Anomalies',
    icon: 'baby',
    sort_order: 5,
    description: 'Cleft lip & palate classifications, Millard/palatoplasty repairs, ankyloglossia, syndactyly, polydactyly, congenital hand anomalies, and hypospadias principles.',
    subtopics: [
      'Cleft lip',
      'Cleft palate',
      'Cleft lip and palate classifications',
      'Cleft lip repair',
      'Palatoplasty',
      'Tongue tie and ankyloglossia',
      'Syndactyly',
      'Polydactyly',
      'Congenital hand deformities',
      'Hypospadias (reconstructive perspective)'
    ]
  },
  {
    id: 'cat-aes',
    code: 'F',
    name: 'Aesthetic Surgery',
    icon: 'sparkles',
    sort_order: 6,
    description: 'Rhinoplasty, blepharoplasty, facelift, abdominoplasty, liposuction, breast augmentation/reduction, and gynecomastia.',
    subtopics: [
      'Rhinoplasty',
      'Blepharoplasty',
      'Facelift',
      'Abdominoplasty',
      'Liposuction',
      'Breast augmentation',
      'Breast reduction',
      'Gynecomastia'
    ]
  },
  {
    id: 'cat-tumour',
    code: 'G',
    name: 'Skin and Soft Tissue Tumours',
    icon: 'shield-alert',
    sort_order: 7,
    description: 'Basal cell carcinoma, squamous cell carcinoma, melanoma staging & SLNB, soft tissue sarcomas, benign lesions, excision margins, and reconstruction.',
    subtopics: [
      'Basal cell carcinoma',
      'Squamous cell carcinoma',
      'Melanoma',
      'Soft tissue sarcomas',
      'Pressure ulcers',
      'Benign skin lesions',
      'Excision and reconstruction'
    ]
  },
  {
    id: 'cat-anat',
    code: 'H',
    name: 'Surgical Anatomy',
    icon: 'bone',
    sort_order: 8,
    description: 'Facial muscles & CN VII danger zones, arterial supply of face, hand anatomy, flexor/extensor mechanisms, upper limb & flap vascular anatomy.',
    subtopics: [
      'Facial muscles and facial nerve',
      'Arterial supply of the face',
      'Hand anatomy',
      'Flexor and extensor mechanisms',
      'Upper limb vascular anatomy',
      'Flap vascular anatomy',
      'Head and neck anatomy'
    ]
  }
];

export const DEFAULT_RUBRIC_CRITERIA = [
  { key: 'history_assessment', label: 'History & Clinical Assessment', max: 2, guidance: 'Targeted history, vitals, primary survey/red flags, focused exam.' },
  { key: 'diagnosis', label: 'Diagnosis', max: 3, guidance: 'Accurate primary diagnosis, relevant differential diagnoses.' },
  { key: 'investigations', label: 'Investigations', max: 2, guidance: 'Appropriate labs/imaging/pathology without delaying emergencies.' },
  { key: 'clinical_reasoning', label: 'Clinical Reasoning & Classification', max: 2, guidance: 'Logical prioritization and accurate textbook classification.' },
  { key: 'management', label: 'Management Plan', max: 3, guidance: 'Evidence-based acute, non-operative & definitive plan.' },
  { key: 'operative_knowledge', label: 'Operative Knowledge & Steps', max: 3, guidance: 'Correct procedure selection and coherent step-by-step technique.' },
  { key: 'surgical_anatomy', label: 'Surgical Anatomy', max: 2, guidance: 'Landmarks, danger zones, blood supply, nerve & plane awareness.' },
  { key: 'complications', label: 'Complications & Management', max: 2, guidance: 'Early/late complications, prevention & salvage protocols.' },
  { key: 'communication', label: 'Communication & Presentation', max: 1, guidance: 'Structured, concise, calm examiner-facing delivery & patient counselling.' }
];

const RAPID_CARDS = [
  { id: 'rc-01', station_id: 'st-burn-01', category_id: 'cat-burns', card_type: 'Formula / Resuscitation', prompt: 'Parkland formula volume & timing rule for a 70 kg adult with 30% TBSA burn presenting 2 hours post-injury?', answer: '4 × 70 × 30 = 8,400 mL Ringer\'s Lactate over 24 h. Give 4,200 mL over remaining 6 h (700 mL/h) from TIME OF BURN, then 4,200 mL over 16 h (262 mL/h).', key_points: ['Always subtract elapsed hours since burn', 'Titrate to urine output 0.5–1.0 mL/kg/h', 'ABA 10th ed. notes 2 mL/kg/%TBSA alternative for adults'], ref: 'ABA / ATLS 10th ed.' },
  { id: 'rc-02', station_id: 'st-burn-01', category_id: 'cat-burns', card_type: 'Diagnostic Trap', prompt: 'Why does standard pulse oximetry (SpO2) mislead in inhalational carbon monoxide poisoning?', answer: 'Standard pulse oximeters cannot differentiate carboxyhaemoglobin (COHb) from oxyhaemoglobin (O2Hb) and falsely display normal/high SpO2.', key_points: ['Always send ABG with co-oximetry', '100% O2 lowers COHb half-life from ~4 h to ~40–60 min'], ref: 'ATLS 10th ed.' },
  { id: 'rc-03', station_id: 'st-burn-02', category_id: 'cat-burns', card_type: 'Emergency Diagnosis', prompt: 'Dark tea-coloured urine, blood-positive dipstick, few RBCs on microscopy after an 11 kV shock?', answer: 'Myoglobinuria secondary to high-voltage electrical rhabdomyolysis.', key_points: ['Target urine output 1.0–1.5 mL/kg/h', 'Monitor ECG 24 h + K+ & CK', 'Check compartment syndrome (pain on passive stretch)'], ref: 'Grabb & Smith\'s Plastic Surgery' },
  { id: 'rc-04', station_id: 'st-burn-03', category_id: 'cat-burns', card_type: 'Flap Geometry', prompt: 'Theoretical lengthening achieved by 30°, 45°, 60°, and 75° Z-plasties?', answer: '30° ≈ 25%  ·  45° ≈ 50%  ·  60° ≈ 75%  ·  75° ≈ 100%  ·  90° ≈ 120%.', key_points: ['60° is optimal balance of gain vs transverse tension', 'Central limb rotates 90°'], ref: 'Borges / Grabb & Smith\'s' },
  { id: 'rc-05', station_id: 'st-hand-01', category_id: 'cat-hand', card_type: 'Surgical Anatomy', prompt: 'Which two annular pulleys in the finger are critical to preserve to prevent flexor tendon bowstringing?', answer: 'A2 (over proximal phalanx) and A4 (over middle phalanx).', key_points: ['Up to 50% selective venting permissible if tight repair', '4-strand core + 6-0 epitendinous suture enables early motion'], ref: 'Green\'s Operative Hand Surgery' },
  { id: 'rc-06', station_id: 'st-hand-01', category_id: 'cat-hand', card_type: 'Anatomy Spotter', prompt: 'What is Camper\'s chiasm?', answer: 'The bifurcation of the FDS tendon into two slips around FDP over the proximal phalanx, reuniting deep to FDP to insert onto the middle phalanx.', key_points: ['Zone II = "No Man\'s Land"'], ref: 'Green\'s Operative Hand Surgery' },
  { id: 'rc-07', station_id: 'st-hand-02', category_id: 'cat-hand', card_type: 'Classification', prompt: 'Name all 4 levels of the Allen classification for fingertip amputations.', answer: 'Type I: pulp only · Type II: pulp + nail plate/bed · Type III: distal phalanx bone + sterile matrix · Type IV: proximal to lunula.', key_points: ['Atasoy V-Y advances ~5 mm for transverse/dorsal oblique', 'Hook-nail arises from loss of distal bony support'], ref: 'Green\'s Operative Hand Surgery' },
  { id: 'rc-08', station_id: 'st-hand-03', category_id: 'cat-hand', card_type: 'Clinical Signs', prompt: 'List Kanavel\'s 4 cardinal signs of acute suppurative flexor tenosynovitis.', answer: '1. Flexed resting posture  2. Fusiform swelling  3. Tenderness along entire flexor sheath  4. Severe pain on passive extension.', key_points: ['Pain on passive extension is earliest/most sensitive', 'Never use Esmarch bandage in infected limb', 'Rule out herpetic whitlow!'], ref: 'Green\'s Operative Hand Surgery' },
  { id: 'rc-09', station_id: 'st-recon-01', category_id: 'cat-recon', card_type: 'Emergency Comparison', prompt: 'How do you distinguish venous congestion from arterial insufficiency in a free flap on pinprick test?', answer: 'Venous congestion: dusky/blue, tense, brisk (<1 s) refill, rapid DARK bleeding. Arterial: pale/white, deflated, absent refill, NO/minimal bleeding.', key_points: ['Both require immediate theatre re-exploration', 'Medicinal leeches need Aeromonas hydrophila prophylaxis (ciprofloxacin)'], ref: 'Neligan Vol. 1' },
  { id: 'rc-10', station_id: 'st-recon-02', category_id: 'cat-recon', card_type: 'Staging & Flap Choice', prompt: 'Sacral ulcer exposing palpable bone — stage, classic local perforator flap, & key anatomical landmark?', answer: 'Stage IV (NPUAP/EPUAP). SGAP flap (or gluteal V-Y). SGA exits above piriformis at junction of medial 1/3 & middle 1/3 from PSIS to greater trochanter.', key_points: ['Optimize albumin, Hb, spasticity & osteomyelitis BEFORE closure', 'Design flaps to be re-advancable'], ref: 'NPUAP / Neligan Vol. 4' },
  { id: 'rc-11', station_id: 'st-recon-03', category_id: 'cat-recon', card_type: 'Algorithm', prompt: 'Classic muscle/free flap options for proximal, middle, and distal thirds of an open tibial fracture (Gustilo IIIB)?', answer: 'Proximal 1/3: Gastrocnemius · Middle 1/3: Soleus · Distal 1/3: Free flap (ALT, gracilis, LD).', key_points: ['BOAST/BAPRAS: aim for definitive coverage within 72 h', 'Pedicle of ALT flap = descending branch of LCFA'], ref: 'BOAST / BAPRAS Standards' },
  { id: 'rc-12', station_id: 'st-recon-03', category_id: 'cat-recon', card_type: 'Graft Comparison', prompt: 'Primary vs secondary contraction in STSG vs FTSG?', answer: 'Primary contraction (elastin recoil upon harvest): FTSG > STSG. Secondary contraction (myofibroblasts during healing): STSG > FTSG.', key_points: ['FTSG has superior colour/texture & less late contraction', 'STSG survives on poorer recipient beds'], ref: 'Grabb & Smith\'s Plastic Surgery' },
  { id: 'rc-13', station_id: 'st-hn-01', category_id: 'cat-hn', card_type: 'Principle', prompt: 'State Burget & Menick\'s nasal subunit principle and the blood supply of the Paramedian Forehead Flap.', answer: 'If >50% of a convex nasal subunit is lost, excise the remainder and reconstruct the entire subunit. PMFF is axial on the **supratrochlear artery** (~1.7–2.2 cm from midline).', key_points: ['Full-thickness defect requires 3 layers: lining, cartilage support, cover'], ref: 'Burget & Menick' },
  { id: 'rc-14', station_id: 'st-hn-02', category_id: 'cat-hn', card_type: 'Flap Comparison', prompt: 'Differentiate Abbe vs Estlander vs Karapandzic flaps for lower lip reconstruction.', answer: 'Abbe: central 2-stage cross-lip (spares commissure). Estlander: lateral 1-stage cross-lip (includes/blunts commissure). Karapandzic: innervated 1-stage circumoral advancement-rotation (risk: microstomia).', key_points: ['Always score white roll before local anaesthetic', 'Lower lip drains to IA/IB cervical nodes'], ref: 'Grabb & Smith\'s Plastic Surgery' },
  { id: 'rc-15', station_id: 'st-hn-03', category_id: 'cat-hn', card_type: 'Operative Rule', prompt: 'Which vertical landmark decides whether a facial nerve laceration requires microsurgical repair, and within what window?', answer: 'Vertical line from the LATERAL CANTHUS. Injuries lateral to it require repair (ideally within **72 hours** while distal stumps still stimulate).', key_points: ['Check Stensen\'s parotid duct too', 'ZMC key 3D alignment suture = sphenozygomatic suture'], ref: 'AO CMF / Grabb & Smith\'s' },
  { id: 'rc-16', station_id: 'st-cong-01', category_id: 'cat-cong', card_type: 'Criteria', prompt: 'State Millard\'s "Rule of 10s" for timing of primary cleft lip repair.', answer: 'Weight ≥10 lb (~4.5 kg) · Age ≥10 weeks · Haemoglobin ≥10 g/dL · WBC <10 × 10⁹/L.', key_points: ['Check lower lip pits for Van der Woude syndrome (IRF6)', 'LAHSHAL left complete CLP = ---SHAL'], ref: 'Grabb & Smith\'s Plastic Surgery' },
  { id: 'rc-17', station_id: 'st-cong-02', category_id: 'cat-cong', card_type: 'Triad & Anatomy', prompt: 'Name Calnan\'s classic triad of submucous cleft palate and the blood supply of Bardach palatal flaps.', answer: 'Triad: (1) Bifid uvula, (2) Zona pellucida (central diastasis), (3) Notched posterior hard palate. Blood supply: **greater palatine arteries**.', key_points: ['Reconstruct levator veli palatini sling to prevent VPI', 'Assess middle ear for OME (glue ear)'], ref: 'Neligan Vol. 3' },
  { id: 'rc-18', station_id: 'st-cong-03', category_id: 'cat-cong', card_type: 'Golden Rule', prompt: 'Why must you NEVER release both sides of the same finger during a single-stage syndactyly operation?', answer: 'Risk of damaging BOTH proper digital arteries causing catastrophic finger ischaemia/necrosis. Stage adjacent webs 3–6 months apart.', key_points: ['Release unequal-length border webs (1st/4th) earlier (~6 mo)', '3rd web is most commonly affected'], ref: 'Green\'s Operative Hand Surgery' },
  { id: 'rc-19', station_id: 'st-aes-01', category_id: 'cat-aes', card_type: 'Key Measurement', prompt: 'Minimum septal L-strut width during septorhinoplasty & cause of the "inverted-V" deformity?', answer: 'Preserve ≥10–15 mm dorsal & caudal **L-strut** (prevents saddle nose). Inverted-V = inferior collapse of upper lateral cartilages after hump resection without **spreader grafts**.', key_points: ['Internal nasal valve angle normally 10–15°', 'Always screen for BDD'], ref: 'Grabb & Smith\'s / Neligan Vol. 2' },
  { id: 'rc-20', station_id: 'st-aes-02', category_id: 'cat-aes', card_type: 'Vascular Anatomy', prompt: 'Describe Huger\'s three vascular zones of the abdominal wall & which zone sustains the abdominoplasty flap.', answer: 'Zone I (central epigastrics — divided) · Zone II (lower superficial vessels — excised) · Zone III (lateral intercostal/subcostal/lumbar — **SOLE surviving supply!**).', key_points: ['Max textbook safe tumescent lidocaine = 35 mg/kg', 'VTE/PE is the most lethal complication'], ref: 'Grabb & Smith\'s Plastic Surgery' },
  { id: 'rc-21', station_id: 'st-aes-03', category_id: 'cat-aes', card_type: 'Nerve & Vessel', prompt: 'Primary sensory nerve to the nipple-areola complex (NAC)?', answer: 'Lateral cutaneous branch of the **4th intercostal nerve** (plus 3rd–5th anterior cutaneous twigs).', key_points: ['Consider free nipple graft if pedicle >18–20 cm / SN–N >38–40 cm', 'T-junction is commonest dehiscence site'], ref: 'Neligan Vol. 5' },
  { id: 'rc-22', station_id: 'st-tumour-01', category_id: 'cat-tumour', card_type: 'Margins & Risk', prompt: 'Standard excision margin for low-risk BCC vs high-risk infiltrative facial Zone H BCC?', answer: 'Low-risk well-defined (<2 cm): **4 mm**. High-risk/infiltrative/periorbital Zone H: **Mohs Micrographic Surgery** preferred (or 5–10 mm+).', key_points: ['Orient infraorbital cheek tension HORIZONTALLY to avoid ectropion'], ref: 'BAD / NCCN Guidelines' },
  { id: 'rc-23', station_id: 'st-tumour-02', category_id: 'cat-tumour', card_type: 'Oncology Table', prompt: 'Wide Local Excision (WLE) margins for cutaneous melanoma by Breslow thickness?', answer: 'In situ: **0.5–1 cm** · ≤1.0 mm: **1 cm** · 1.01–2.0 mm: **1–2 cm** · >2.0 mm (T3/T4): **2 cm**.', key_points: ['Perform SLNB BEFORE WLE so lymphatics stay intact', 'MSLT-II: ultrasound surveillance + adjuvant therapy instead of routine CLND'], ref: 'AJCC 8th ed. / NCCN' },
  { id: 'rc-24', station_id: 'st-tumour-03', category_id: 'cat-tumour', card_type: 'Red Flags', prompt: 'List the classic red-flag features of extremity soft tissue sarcoma & the #1 site of distant metastasis.', answer: 'Size **>5 cm**, **deep** to deep fascia, **increasing** in size, or painful/recurrent. #1 metastatic site: **LUNGS** (haematogenous).', key_points: ['Always MRI BEFORE core needle biopsy', 'Never "shell out" without biopsy & MDT!'], ref: 'NICE / NCCN Sarcoma' },
  { id: 'rc-25', station_id: 'st-anat-01', category_id: 'cat-anat', card_type: 'Landmark & Mnemonic', prompt: 'State Pitanguy\'s line AND the 3 facial muscles innervated on their SUPERFICIAL surface.', answer: 'Pitanguy\'s line: **0.5 cm below tragus → 1.5 cm above lateral eyebrow** (temporal branch CN VII). Superficial-innervated ("B-L-M"): **Buccinator, Levator anguli oris, Mentalis**.', key_points: ['Zuker\'s point: midpoint root of helix → oral commissure (buccal branch)'], ref: 'Pitanguy / Dingman & Grabb' },
  { id: 'rc-26', station_id: 'st-anat-02', category_id: 'cat-anat', card_type: 'Classification', prompt: 'Give one classic flap example for each Mathes & Nahai muscle vascular type (I–V).', answer: 'I: TFL/Gastrocnemius · II: Gracilis/Soleus · III: Gluteus max/Rectus abdominis · IV: Sartorius/Tibialis anterior · V: **Latissimus dorsi** / Pectoralis major.', key_points: ['Superficial palmar arch = ulnar-dominant (Kaplan line)', 'Normal Allen blush ≤5–10 sec'], ref: 'Mathes & Nahai' },
  { id: 'rc-27', station_id: 'st-anat-03', category_id: 'cat-anat', card_type: 'Clinical Test', prompt: 'What does a positive Elson test diagnose and what is the finding?', answer: 'Acute **central slip rupture (Zone III)** prior to fixed Boutonniere deformity: weak PIP extension against resistance + **rigid/hyperextended DIP joint**.', key_points: ['Odd extensor zones = joints (I DIP, III PIP, V MCP, VII Wrist)', '3rd dorsal wrist compartment = EPL around Lister\'s tubercle'], ref: 'Green\'s Operative Hand Surgery' },
  { id: 'rc-28', station_id: 'st-burn-02', category_id: 'cat-burns', card_type: 'Tissue Resistance', prompt: 'Rank tissues from HIGHEST to LOWEST electrical resistance.', answer: 'Bone (highest → Joule heat!) > Fat > Tendon > Dry Skin > Muscle > Blood > Nerve (lowest).', key_points: ['Bone heats adjacent deep muscle causing hidden necrosis'], ref: 'Grabb & Smith\'s Plastic Surgery' },
  { id: 'rc-29', station_id: 'st-burn-04', category_id: 'cat-burns', card_type: 'Antidote / Emergency', prompt: 'Disproportionate severe pain & QTc prolongation after hydrofluoric (HF) acid splash — mechanism & antidote?', answer: 'Fluoride ions chelate systemic Ca2+ and Mg2+ causing hypocalcaemia & arrhythmias. Antidote: **copious water irrigation + topical 2.5% calcium gluconate gel + IV 10% calcium gluconate** (± radial intra-arterial infusion for severe digits).', key_points: ['Pain relief indicates fluoride neutralization', 'Never apply strong opposing alkali to neutralize!'], ref: 'ABA / Grabb & Smith\'s' },
  { id: 'rc-30', station_id: 'st-burn-05', category_id: 'cat-burns', card_type: 'Surgical Landmarks', prompt: 'Classic thoracic escharotomy lines & medial elbow nerve trap?', answer: 'Chest: bilateral **anterior axillary lines + subcostal margin** (± upper sternal transverse). Medial elbow: stay **ANTERIOR to medial epicondyle** to protect the **ulnar nerve**!', key_points: ['Incise through full-thickness eschar into bulging fat', 'Rule out tension pneumothorax first'], ref: 'ABA ABLS Manual' },
  { id: 'rc-31', station_id: 'st-burn-06', category_id: 'cat-burns', card_type: 'Burn Model', prompt: 'Name Jackson\'s 3 burn wound zones & the "21-day rule" for hypertrophic scarring.', answer: 'Zones: **Coagulation** (central dead), **Stasis** (salvageable!), **Hyperaemia** (outer). Wounds failing to heal in **>21 days (3 weeks)** carry markedly higher hypertrophic scar & contracture risk.', key_points: ['Early tangential excision endpoint: punctate bleeding or glistening yellow fat'], ref: 'ISBI / Neligan Vol. 4' },
  { id: 'rc-32', station_id: 'st-hand-04', category_id: 'cat-hand', card_type: 'Pathoanatomy', prompt: 'Name the 4 normal fascial structures forming Dupuytren\'s dangerous "spiral cord" (and which ligament is spared!).', answer: '1. Pretendinous band · 2. Spiral band · 3. Lateral digital sheet · 4. Grayson\'s ligament. (**Cleland\'s ligament is SPARED!**)', key_points: ['Spiral cord displaces NV bundle superficially, centrally, and proximally', 'Myofibroblast + Type III collagen'], ref: 'Green\'s Operative Hand Surgery' },
  { id: 'rc-33', station_id: 'st-hand-05', category_id: 'cat-hand', card_type: 'Anatomy Spotter', prompt: 'Why is sensation over the central palm spared in Carpal Tunnel Syndrome?', answer: 'The **palmar cutaneous branch of the median nerve** arises ~5 cm proximal to the wrist crease and passes **SUPERFICIAL** to the transverse carpal ligament.', key_points: ['10 tunnel contents: 4 FDS + 4 FDP + FPL + Median nerve', 'Release TCL strictly on its ULNAR border'], ref: 'Green\'s Operative Hand Surgery' },
  { id: 'rc-34', station_id: 'st-hand-06', category_id: 'cat-hand', card_type: 'Emergency Limits', prompt: 'Maximum warm & cold ischaemia times for DIGIT vs MAJOR LIMB replantation?', answer: 'Digits (no muscle): **12 h warm / 24 h cold**. Major limb (muscle): **6 h warm / 12 h cold**.', key_points: ['Wrap in moist gauze → sealed bag → ice-water slurry (NEVER bare ice!)', 'Repair ≥2 dorsal veins per artery'], ref: 'Green\'s Operative Hand Surgery' },
  { id: 'rc-35', station_id: 'st-hand-07', category_id: 'cat-hand', card_type: 'Angle Limits', prompt: 'Acceptable metacarpal neck volar angulation (2nd → 5th) & acceptable malrotation?', answer: 'Index ≤10–15° · Middle ≤20° · Ring ≤30° · Little ≤40–50°. **Acceptable malrotation: 0° in ANY digit!**', key_points: ['Edinburgh safe position: Wrist 20–30° ext, MCP 70–90° flex, IP 0° ext'], ref: 'Green\'s Operative Hand Surgery' },
  { id: 'rc-36', station_id: 'st-recon-04', category_id: 'cat-recon', card_type: 'Physiology', prompt: 'Name the 3 biological phases of skin graft "take" with timings & the notorious "graft-eating" bacterium.', answer: '1. **Plasmatic imbibition** (0–48 h) · 2. **Inosculation** (48–72 h) · 3. **Revascularization** (Days 3–7+). Bacterium: **Group A Beta-haemolytic Streptococcus**.', key_points: ['Most common cause of graft failure = sub-graft haematoma'], ref: 'Grabb & Smith\'s Plastic Surgery' },
  { id: 'rc-37', station_id: 'st-recon-05', category_id: 'cat-recon', card_type: 'Wound Framework', prompt: 'What does TIME stand for in chronic wound bed preparation, and what is a Marjolin\'s ulcer?', answer: '**T**issue debridement · **I**nfection/inflammation control · **M**oisture balance · **E**dge advancement. **Marjolin\'s ulcer** = aggressive **SCC** arising in a chronic scar/ulcer/sinus.', key_points: ['Limberg rhomboid: 60°/120° angles, equal sides, align closure along LME'], ref: 'Grabb & Smith\'s Plastic Surgery' },
  { id: 'rc-38', station_id: 'st-hn-04', category_id: 'cat-hn', card_type: 'Reconstruction', prompt: 'Compare Brent vs Nagata microtia reconstruction & acute management of auricular haematoma.', answer: 'Brent = **4 stages** (ribs 6–8, age ~6–8 y); Nagata = **2 stages** (ribs 6–9, chest ≥60 cm). Auricular haematoma = **I&D + quilting/bolster 7 days** (prevents cauliflower ear).', key_points: ['Never perform canalplasty BEFORE plastic ear reconstruction'], ref: 'Nagata / Brent' },
  { id: 'rc-39', station_id: 'st-hn-05', category_id: 'cat-hn', card_type: 'Oncology Update', prompt: 'Key AJCC 8th Edition addition to oral tongue SCC T-staging & best flap for 50% mobile tongue defect?', answer: '**Depth of Invasion (DOI)** (T1 ≤5 mm, T2 >5–10 mm, T3 >10 mm). Best flap: thin pliable **Free Radial Forearm Flap (RFFF)** (preserves mobility!).', key_points: ['Total glossectomy needs BULK (ALT/VRAM/LD) to reach palate'], ref: 'AJCC 8th ed. / Neligan Vol. 3' },
  { id: 'rc-40', station_id: 'st-hn-06', category_id: 'cat-hn', card_type: 'Anatomy Mnemonic', prompt: 'In "SCALP", which layer carries the vessels, which is the bloodless dissection plane, and what is the scalp rotation-arc ratio?', answer: 'Vessels: **C** (Connective tissue/fat). Dissection plane: **L** (Loose areolar "danger area"). Rotation arc: **4–6× defect diameter**.', key_points: ['Score galea perpendicular to tension without cutting subcutaneous vessels'], ref: 'Grabb & Smith\'s Plastic Surgery' },
  { id: 'rc-41', station_id: 'st-cong-04', category_id: 'cat-cong', card_type: 'Classification', prompt: 'Which Wassel thumb duplication type is MOST common & why preserve the ulnar duplicate?', answer: '**Wassel Type IV** (duplicate proximal phalanges on shared MC1 head, ~40–45%). Preserve ulnar thumb to keep native **ulnar collateral ligament (UCL)** intact for pinch!', key_points: ['Use "spare-parts" RCL + APB reconstruction to prevent Z-deformity'], ref: 'Green\'s Operative Hand Surgery' },
  { id: 'rc-42', station_id: 'st-cong-05', category_id: 'cat-cong', card_type: 'Anatomy Danger', prompt: 'Which paired duct orifices flank the base of the lingual frenulum during frenuloplasty?', answer: '**Submandibular (Wharton\'s) duct openings** on the sublingual caruncles (+ deep lingual/ranine veins laterally).', key_points: ['Close diamond frenuloplasty vertically to lengthen ventral tongue'], ref: 'Grabb & Smith\'s Plastic Surgery' },
  { id: 'rc-43', station_id: 'st-cong-06', category_id: 'cat-cong', card_type: 'Red Rule', prompt: 'Classic triad of hypospadias & urgent advice regarding circumcision?', answer: 'Triad: **1. Ectopic ventral meatus · 2. Dorsal hooded prepuce · 3. Ventral chordee**. **NO routine circumcision** — foreskin is needed for urethroplasty & dartos waterproofing!', key_points: ['Snodgrass TIP = midline plate incision + dartos barrier layer'], ref: 'Snodgrass / Grabb & Smith\'s' },
  { id: 'rc-44', station_id: 'st-aes-04', category_id: 'cat-aes', card_type: 'Sight-Saving Emergency', prompt: 'Immediate treatment of acute post-blepharoplasty retrobulbar haematoma & minimum upper-lid skin to keep?', answer: 'Open sutures + **immediate bedside Lateral Canthotomy & Inferior Cantholysis** (<60–90 min!). Upper lid: leave **≥20 mm skin** (brow to lash margin).', key_points: ['Inferior oblique muscle lies between medial & central lower fat pads'], ref: 'Grabb & Smith\'s Plastic Surgery' },
  { id: 'rc-45', station_id: 'st-aes-05', category_id: 'cat-aes', card_type: 'Landmark', prompt: '#1 major facelift complication & most commonly injured nerve (with McKinney\'s point)?', answer: '#1 complication: **Expanding haematoma** (2× risk in men!). Most injured nerve: **Great Auricular Nerve** (C2–C3) at **McKinney\'s Point** (**6.5 cm below EAC** over SCM belly).', key_points: ['Nicotine raises facial flap necrosis ~12×'], ref: 'Neligan Vol. 2' },
  { id: 'rc-46', station_id: 'st-aes-06', category_id: 'cat-aes', card_type: 'Immunohistochemistry', prompt: 'Late (>1 yr) textured breast implant seroma: diagnosis to rule out, marker profile, & silent rupture imaging?', answer: '**BIA-ALCL**: T-cell lymphoma, **`CD30 POSITIVE`, `ALK NEGATIVE`**. Treat Stage I with **total en bloc capsulectomy + implant removal**. Silent rupture test: **MRI ("linguine sign")**.', key_points: ['Baker Grades I–IV for capsular contracture'], ref: 'NCCN BIA-ALCL Guidelines' },
  { id: 'rc-47', station_id: 'st-aes-07', category_id: 'cat-aes', card_type: 'Safety Rule', prompt: 'Why leave a 5–8 mm thin tissue disc directly under the NAC during gynecomastia excision?', answer: 'Prevents ugly **saucer / crater depression deformity** and protects the **subdermal NAC blood supply**.', key_points: ['Simon Grades I, IIa, IIb, III; exclude testicular tumour (hCG) & drugs!'], ref: 'Grabb & Smith\'s Plastic Surgery' },
  { id: 'rc-48', station_id: 'st-tumour-04', category_id: 'cat-tumour', card_type: 'Oncology Margins', prompt: 'BAD excision margins for Low-risk vs High-risk vs Very High-risk cSCC & FIRST nodal site for ear cSCC?', answer: 'Low-risk: **4 mm** · High-risk: **6 mm** · Very high-risk (>6 mm depth/PNI/recurrent): **10 mm (or Mohs)**. Ear/temple cSCC drains FIRST to **intraparotid lymph nodes**!', key_points: ['Transplant patients require MDT + nephrology review'], ref: 'BAD / NCCN Guidelines' },
  { id: 'rc-49', station_id: 'st-tumour-05', category_id: 'cat-tumour', card_type: 'Clinical Rules', prompt: 'Classic 3:1 elliptical excision rule & which benign-looking lesion mimics amelanotic melanoma?', answer: 'Length:width **≥3:1**, apical angle **≤30°** along **RSTLs**. **Pyogenic granuloma** mimics amelanotic melanoma — ALWAYS send for histopathology!', key_points: ['Sign of Leser-Trélat = eruptive seborrhoeic keratoses → GI cancer'], ref: 'Grabb & Smith\'s Plastic Surgery' },
  { id: 'rc-50', station_id: 'st-anat-04', category_id: 'cat-anat', card_type: 'Aesthetic Emergency', prompt: 'Top anatomical danger zones for filler blindness & rescue antidote for HA skin ischaemia?', answer: 'Top zones: **Glabella, Nasal dorsum/tip, Nasolabial fold, Forehead/temple** (ECA angular ↔ ICA ophthalmic!). Rescue: immediate **high-dose Hyaluronidase** (500–1,500 U hourly) until pink refill.', key_points: ['Visual loss = ophthalmology emergency <90 min'], ref: 'Grabb & Smith\'s / Beleznay' },
  { id: 'rc-51', station_id: 'st-anat-05', category_id: 'cat-anat', card_type: 'Flap Rules', prompt: 'State the "6 cm proximal & distal" rules & mandatory pre-op test for Free Fibula Osteocutaneous flap.', answer: 'Preserve **≥6 cm proximally** (protects **Common Peroneal Nerve**!) and **≥6 cm distally** (ankle mortise stability!). Mandatory **CTA/MRA** to exclude **peronea arteria magna**!', key_points: ['ALT pedicle = descending branch of LCFA; LD = thoracodorsal (Type V)'], ref: 'Wei & Mardini / Mathes & Nahai' }
];

export function seedDatabase() {
  const existingCatCount = db.prepare(`SELECT COUNT(*) AS c FROM categories`).get().c;
  const now = nowIso();

  if (existingCatCount === 0) {
    const insertCat = db.prepare(`
      INSERT INTO categories (id, code, name, description, subtopics_json, icon, is_custom, sort_order, created_at)
      VALUES (?, ?, ?, ?, ?, ?, 0, ?, ?)
    `);
    for (const c of STANDARD_CATEGORIES) {
      insertCat.run(c.id, c.code, c.name, c.description, JSON.stringify(c.subtopics), c.icon, c.sort_order, now);
    }
  }

  const existingRubricCount = db.prepare(`SELECT COUNT(*) AS c FROM rubrics`).get().c;
  if (existingRubricCount === 0) {
    db.prepare(`
      INSERT INTO rubrics (id, name, description, criteria_json, is_default, created_at)
      VALUES (?, ?, ?, ?, 1, ?)
    `).run(
      'rubric-default',
      'Standard Examiner Rubric (Customisable — 20 Marks)',
      'Structured postgraduate study rubric covering 9 clinical examination domains. Not an official CPSP marking scheme — customise weights freely.',
      JSON.stringify(DEFAULT_RUBRIC_CRITERIA),
      now
    );
  }

  // Incremental INSERT OR IGNORE so existing databases upgrade cleanly to 47 stations without touching user progress
  const allStations = [...STATIONS_A, ...STATIONS_B, ...STATIONS_C, ...STATIONS_D];
  const insertStation = db.prepare(`
    INSERT OR IGNORE INTO stations (
      id, slug, category_id, subtopic, title, patient_age, patient_gender,
      presenting_complaint, scenario, history, exam_findings, vitals_json,
      investigations_text, tasks_json, model_answer_json, references_json,
      provenance, difficulty, estimated_minutes, is_image_based,
      anatomical_region, procedure_name, diagnosis_name, tags_json,
      interactive_tool, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const insertMedia = db.prepare(`
    INSERT INTO station_media (
      id, station_id, media_type, title, caption, source_label,
      is_illustrative, file_path, mime_type, original_name, size_bytes, created_at
    ) VALUES (?, ?, 'image', ?, ?, ?, ?, ?, ?, ?, 0, ?)
  `);

  for (const s of allStations) {
    const info = insertStation.run(
      s.id,
      s.slug,
      s.category_id,
      s.subtopic,
      s.title,
      s.patient_age || '',
      s.patient_gender || '',
      s.presenting_complaint || '',
      s.scenario,
      s.history || '',
      s.exam_findings || '',
      JSON.stringify(s.vitals || {}),
      s.investigations_text || '',
      JSON.stringify(s.tasks || []),
      JSON.stringify(s.model_answer || {}),
      JSON.stringify(s.references || []),
      'AI-Generated Practice Case',
      s.difficulty || 'Core FCPS',
      s.estimated_minutes || 7,
      s.is_image_based ? 1 : 0,
      s.anatomical_region || '',
      s.procedure_name || '',
      s.diagnosis_name || '',
      JSON.stringify(s.tags || []),
      s.interactive_tool || '',
      now,
      now
    );

    if (info.changes > 0 && Array.isArray(s.media)) {
      for (const m of s.media) {
        insertMedia.run(
          `med-${crypto.randomUUID().slice(0, 8)}`,
          s.id,
          m.title,
          m.caption || '',
          m.source_label || 'Illustrative Educational Diagram',
          m.is_illustrative ? 1 : 0,
          m.file_path,
          m.mime_type || 'image/jpeg',
          m.file_path.split('/').pop(),
          now
        );
      }
    }
  }

  const insertCard = db.prepare(`
    INSERT OR IGNORE INTO rapid_cards (id, station_id, category_id, card_type, prompt, answer, key_points_json, reference_note, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const rc of RAPID_CARDS) {
    insertCard.run(
      rc.id,
      rc.station_id,
      rc.category_id,
      rc.card_type,
      rc.prompt,
      rc.answer,
      JSON.stringify(rc.key_points || []),
      rc.ref || '',
      now
    );
  }

  // Create default demo trainee account with realistic sample progress so charts & dashboard shine immediately
  const demoUser = db.prepare(`SELECT id FROM users WHERE email = ?`).get('demo@fcps-toacs.pk');
  if (!demoUser) {
    const uid = 'user-demo-trainee';
    db.prepare(`
      INSERT INTO users (id, email, name, role, hospital, exam_session, password_hash, theme, daily_goal, created_at)
      VALUES (?, ?, ?, 'trainee', ?, ?, ?, 'light', 3, ?)
    `).run(
      uid,
      'demo@fcps-toacs.pk',
      'Dr. Ayesha Siddiqui',
      'Mayo Hospital / Teaching Unit',
      'FCPS Part II — 2027 Session',
      hashPassword('demo1234'),
      now
    );

    const sampleAttempts = [
      { id: 'att-seed-1', station: 'st-burn-01', mode: 'exam', marks: 17, total: 20, daysAgo: 5, missed: ['Forgot to subtract 1 hour elapsed since burn'], imp: 'Practice Parkland timing arithmetic under pressure' },
      { id: 'att-seed-2', station: 'st-hand-01', mode: 'learning', marks: 16, total: 20, daysAgo: 4, missed: ['Omitted Manchester short splint alternative'], imp: 'Review Zone II rehabilitation protocols' },
      { id: 'att-seed-3', station: 'st-recon-01', mode: 'exam', marks: 11, total: 20, daysAgo: 3, missed: ['Delayed mentioning bedside haematoma release', 'Missed Aeromonas prophylaxis for leeches'], imp: 'Revise free flap salvage algorithm & venous congestion traps' },
      { id: 'att-seed-4', station: 'st-hn-01', mode: 'learning', marks: 18, total: 20, daysAgo: 2, missed: ['Did not mention 3-stage Menick modification in smokers'], imp: 'Solid subunit grasp — refine smoker flap delay' },
      { id: 'att-seed-5', station: 'st-cong-01', mode: 'learning', marks: 15, total: 20, daysAgo: 2, missed: ['Missed IRF6 / Van der Woude lower lip pit screen'], imp: 'Link syndromic cleft screening to lip exam' },
      { id: 'att-seed-6', station: 'st-tumour-02', mode: 'exam', marks: 10.5, total: 20, daysAgo: 1, missed: ['Confused T2 vs T3 WLE margins', 'Forgot MSLT-II shift away from routine CLND'], imp: 'High-priority revision: AJCC 8th ed. melanoma staging & SLNB' },
      { id: 'att-seed-7', station: 'st-anat-01', mode: 'learning', marks: 16.5, total: 20, daysAgo: 0, missed: ['Mixed up pseudo-marginal mandibular vs true palsy'], imp: 'Review facial nerve branches superficial to deep' }
    ];

    const insertAttempt = db.prepare(`
      INSERT INTO attempts (id, user_id, station_id, rubric_id, mode, responses_json, domain_scores_json, missed_points_json, incorrect_notes, improvement_areas, marks_obtained, total_marks, percentage, duration_seconds, completed_at)
      VALUES (?, ?, ?, 'rubric-default', ?, '{}', ?, ?, '', ?, ?, ?, ?, ?, ?)
    `);
    const insertState = db.prepare(`
      INSERT INTO user_station_state (user_id, station_id, is_favourite, personal_notes, completed_count, incorrect_count, repeated_mistake_count, last_score_pct, best_score_pct, last_attempted_at, next_review_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const insertLog = db.prepare(`
      INSERT INTO revision_log (id, user_id, station_id, activity_type, score_pct, duration_seconds, activity_date, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const a of sampleAttempts) {
      const ts = new Date(Date.now() - a.daysAgo * 86400 * 1000).toISOString();
      const dateStr = ts.slice(0, 10);
      const pct = (a.marks / a.total) * 100;
      const ratio = a.marks / a.total;
      const domainScores = {};
      DEFAULT_RUBRIC_CRITERIA.forEach((cr) => {
        domainScores[cr.key] = Math.min(cr.max, Math.max(0.5, Math.round(cr.max * ratio * 2) / 2));
      });
      insertAttempt.run(
        a.id, uid, a.station, a.mode, JSON.stringify(domainScores), JSON.stringify(a.missed), a.imp, a.marks, a.total, pct, 380 + Math.round(Math.random() * 90), ts
      );
      const isFav = ['st-burn-01', 'st-hand-01', 'st-hn-01', 'st-anat-01'].includes(a.station) ? 1 : 0;
      const isWeak = pct < 60 ? 1 : 0;
      const nextReview = new Date(Date.now() + (isWeak ? -1 : 4) * 86400 * 1000).toISOString();
      const note = a.station === 'st-burn-01'
        ? 'Examiner reminder: always subtract elapsed time from burn onset for the first 8-hour half of Parkland!'
        : a.station === 'st-recon-01'
        ? 'Key pearl: neck fullness + drop in drain output = check for haematoma compressing the vein.'
        : '';
      insertState.run(uid, a.station, isFav, note, 1, isWeak, isWeak, pct, pct, ts, nextReview);
      insertLog.run(`log-${a.id}`, uid, a.station, a.mode, pct, 400, dateStr, ts);
    }

    // Bookmark 1 unattempted favourite for convenience
    insertState.run(uid, 'st-aes-01', 1, 'Review internal nasal valve & L-strut dimensions before mock exam.', 0, 0, 0, null, null, null, null);
  }
}
