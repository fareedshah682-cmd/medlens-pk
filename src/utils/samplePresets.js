/**
 * Sample Presets for MedLens PK
 * Provides realistic Pakistani clinical prescription and lab report data,
 * dynamic Canvas-generated prescription document images, and instant offline fallbacks.
 */

export const SAMPLE_PRESETS = [
  {
    id: 'pediatric-antibiotic',
    title: 'Sample 1: Pediatric Fever & Antibiotics',
    subtitle: 'Services Hospital Lahore • Child Specialist Slip',
    category: 'Prescription',
    tag: 'Pediatrics',
    doctor: 'Dr. Ayesha Khan, MBBS, FCPS (Pediatrics)',
    patient: 'Muhammad Ali (Age: 4 yrs, Male • Wt: 16 kg)',
    description: '4-year-old presenting with acute tonsillitis and high fever (102°F). Prescribed oral antibiotics, antipyretic, and antihistamine.',
    badgeColor: 'emerald',
    mockData: {
      documentType: 'Prescription',
      summaryEnglish: 'Patient is a 4-year-old child diagnosed with acute bacterial tonsillitis accompanied by pyrexia (102°F). The prescribed regimen consists of Augmentin DS suspension for bacterial eradication, Calpol syrup for temperature control, and Arinac syrup for nasal decongestion. Ensure full 5-day antibiotic course completion.',
      summaryRomanUrdu: 'Yeh nuskha 4 saal k bachay Muhammad Ali k galay k infection (tonsillitis) aur tez bukhar k liye hai. Augmentin syrup subah aur shaam khanay k baad 5 din tak pura dein. Calpol syrup bukhar 100°F se zyada hone par dein. Thanda pani aur khatti cheezon se parhez karein.',
      interactionWarnings: [
        {
          severity: 'Moderate',
          drugs: 'Calpol (Paracetamol) + Arinac (contains Ibuprofen + Pseudoephedrine)',
          warning: 'Both medications are antipyretic/analgesic agents. Avoid giving simultaneously without at least a 4-hour gap to prevent accidental overmedication or renal/gastric irritation in a pediatric patient.',
        },
      ],
      medicines: [
        {
          brandName: 'Augmentin DS Syr (312.5mg/5ml)',
          activeSalt: 'Amoxicillin + Clavulanic Acid',
          purpose: 'Bacterial Tonsillitis / Upper Respiratory Infection',
          morning: true,
          afternoon: false,
          night: true,
          foodInstruction: 'Baad-az-taam (After meals) with water',
          duration: '5 Days complete course',
          pakistaniGenericAlternative: 'Curam (Getz) / Mextin (Searle) ~PKR 315 (Save ~35% vs Augmentin PKR 485)',
        },
        {
          brandName: 'Calpol Suspension (120mg/5ml)',
          activeSalt: 'Paracetamol',
          purpose: 'Fever (Bukhar) & Body Pain Relief',
          morning: true,
          afternoon: true,
          night: true,
          foodInstruction: 'Can be given with or without food as needed for fever > 100°F',
          duration: '3 Days SOS',
          pakistaniGenericAlternative: 'Disprol (Reckitt) / Fepanil (Highnoon) ~PKR 85',
        },
        {
          brandName: 'Arinac Syrup',
          activeSalt: 'Ibuprofen (100mg) + Pseudoephedrine (15mg)',
          purpose: 'Nasal Decongestion & Anti-inflammatory',
          morning: true,
          afternoon: false,
          night: true,
          foodInstruction: 'Strictly after food (Baad-az-taam)',
          duration: '3 Days',
          pakistaniGenericAlternative: 'Brufen Junior (Abbott) ~PKR 110',
        },
      ],
      abnormalLabs: [],
    },
  },
  {
    id: 'cardiac-nsaid-interaction',
    title: 'Sample 2: Cardiac + NSAID Interaction Slip',
    subtitle: 'NICVD Karachi • Post-PCI Cardiology Slip',
    category: 'Prescription',
    tag: 'High Risk Alert',
    doctor: 'Prof. Dr. Tariq Mehmood, MBBS, FCPS, FACC (Cardiology)',
    patient: 'Ghulam Rasool (Age: 62 yrs, Male • BP: 145/90)',
    description: 'Post-angioplasty stent patient taking dual antiplatelets who self-added Brufen (Ibuprofen) for chronic knee osteoarthritis.',
    badgeColor: 'rose',
    mockData: {
      documentType: 'Prescription',
      summaryEnglish: 'Patient is a 62-year-old post-PCI cardiac patient maintained on dual antiplatelet therapy (Loprin + Plavix) and Statin therapy. A severe drug interaction alert is detected due to co-prescription of Brufen (Ibuprofen), which antagonizes Aspirin cardio-protection and significantly increases gastrointestinal bleeding risk.',
      summaryRomanUrdu: 'Khabardar! Mareez heart k patient hain aur khoon patla karne wali dawaiyan (Loprin aur Plavix) le rahe hain. Ghutnay k dard k liye Brufen (Ibuprofen) lena sakht nuqsan-deh ho sakta hai kyun k yeh meday (stomach) se khoon aane aur dil k doray k khatray ko barha deta hai. Fori tor par doctor se rabta karein.',
      interactionWarnings: [
        {
          severity: 'High',
          drugs: 'Brufen 400mg (Ibuprofen) + Loprin 75mg (Aspirin)',
          warning: 'CRITICAL: Ibuprofen competitively inhibits the irreversible platelet inhibition of Aspirin, severely diminishing cardioprotective efficacy. Furthermore, concomitant NSAID with dual antiplatelet therapy multiplies upper GI bleeding risk up to 4-fold.',
        },
        {
          severity: 'Moderate',
          drugs: 'Loprin 75mg + Plavix 75mg (Dual Antiplatelet Therapy)',
          warning: 'Synergistic bleeding risk. Monitor for signs of gastrointestinal hemorrhage, melena, or hematuria. Routine co-prescription with a proton pump inhibitor (e.g. Risek / Omeprazole) is strongly advised.',
        },
      ],
      medicines: [
        {
          brandName: 'Loprin 75mg Tab',
          activeSalt: 'Low-dose Enteric Coated Aspirin',
          purpose: 'Blood Thinner / Secondary Prevention of Myocardial Infarction',
          morning: false,
          afternoon: true,
          night: false,
          foodInstruction: 'Baad-az-taam (After lunch) with plenty of water',
          duration: 'Lifelong continuous',
          pakistaniGenericAlternative: 'Ascard 75mg (Atco) ~PKR 45/strip',
        },
        {
          brandName: 'Plavix 75mg Tab',
          activeSalt: 'Clopidogrel Bisulfate',
          purpose: 'Antiplatelet / Prevention of Coronary Stent Thrombosis',
          morning: true,
          afternoon: false,
          night: false,
          foodInstruction: 'Subah nashtay k baad (After breakfast)',
          duration: '12 Months post-stent',
          pakistaniGenericAlternative: 'Lowplat 75mg (Searle) / Noclot (Getz) ~PKR 340 (Save ~40%)',
        },
        {
          brandName: 'Lipiget 20mg Tab',
          activeSalt: 'Atorvastatin Calcium',
          purpose: 'Cholesterol Reduction & Plaque Stabilization',
          morning: false,
          afternoon: false,
          night: true,
          foodInstruction: 'Raat sonay se pehle (Bedtime)',
          duration: 'Long-term maintenance',
          pakistaniGenericAlternative: 'Atova 20mg (Ferozsons) / X-Plat ~PKR 280',
        },
        {
          brandName: 'Brufen 400mg Tab',
          activeSalt: 'Ibuprofen (NSAID)',
          purpose: 'Knee Osteoarthritis Pain [CONTRAINDICATED WITH DUAL ANTIPLATELETS]',
          morning: true,
          afternoon: false,
          night: true,
          foodInstruction: 'Take strictly after food (Discontinuation recommended)',
          duration: 'STOP IMMEDIATELY - Seek Paracetamol alternative',
          pakistaniGenericAlternative: 'Substitute with Panadol Actifast / Topical NSAID Gel ~PKR 70',
        },
      ],
      abnormalLabs: [],
    },
  },
  {
    id: 'cbc-lab-report',
    title: 'Sample 3: CBC Diagnostic Lab Report',
    subtitle: 'Chughtai Diagnostic Laboratories • Lahore Reference Branch',
    category: 'Lab Report',
    tag: 'Clinical Pathology',
    doctor: 'Referred by: Dr. Kamran Siddiqui, FCPS (Internal Medicine)',
    patient: 'Mrs. Fatima Bibi (Age: 34 yrs, Female)',
    description: 'Complete Blood Count (CBC) with differential exhibiting severe microcytic hypochromic anemia and elevated leukocyte count.',
    badgeColor: 'amber',
    mockData: {
      documentType: 'Lab Report',
      summaryEnglish: 'Laboratory analysis of the CBC panel reveals moderate-to-severe Microcytic Hypochromic Anemia (Hemoglobin 8.2 g/dL, Hematocrit 26.8%) consistent with nutritional iron deficiency or blood loss. Furthermore, elevated Total Leukocyte Count (14,200 /uL) with Neutrophilia indicates active bacterial infection or reactive inflammation.',
      summaryRomanUrdu: 'Chughtai Lab ki CBC report k mutabiq mareez mein khoon ki shadeed kami (Hemoglobin sirf 8.2 hai jab k normal 12-15 hona chahiye). Safaid zarraat (TLC 14,200) barhay huay hain jo jism mein infection zahir karte hain. Mareez ko thakawat aur saans phoolne ki shikayat ho sakti hai. Faori Iron syrup/capsule aur infection ka ilaj zaroori hai.',
      interactionWarnings: [],
      medicines: [],
      abnormalLabs: [
        {
          testName: 'Hemoglobin (Hb)',
          value: '8.2 g/dL (Normal Range: 12.0 - 15.5 g/dL)',
          status: 'Low',
          meaning: 'Moderate anemia: Insufficient oxygen-carrying red blood cells causing chronic fatigue, dizziness, pallor, and lethargy.',
        },
        {
          testName: 'Hematocrit (PCV)',
          value: '26.8 % (Normal Range: 36.0 - 46.0 %)',
          status: 'Low',
          meaning: 'Decreased red cell mass confirming true systemic anemia.',
        },
        {
          testName: 'TLC (Total Leukocyte Count)',
          value: '14,200 /uL (Normal Range: 4,000 - 11,000 /uL)',
          status: 'High',
          meaning: 'Leukocytosis: High white blood cell count indicative of bacterial infection, tissue injury, or systemic inflammatory response.',
        },
        {
          testName: 'Absolute Neutrophil Count',
          value: '78 % (Normal Range: 40 - 70 %)',
          status: 'High',
          meaning: 'Neutrophilia reinforcing clinical suspicion of acute bacterial etiology.',
        },
        {
          testName: 'Platelet Count',
          value: '135,000 /uL (Normal Range: 150,000 - 450,000 /uL)',
          status: 'Low',
          meaning: 'Mild thrombocytopenia; monitor for petechiae, bruising, or gum bleeding.',
        },
      ],
    },
  },
];

/**
 * Generate a realistic SVG/Canvas medical document data URL on the fly.
 * Renders clinic headers, Rx symbol, Urdu annotations, stamps, and clinical lines.
 */
export function generateSampleCanvas(sampleId) {
  const canvas = document.createElement('canvas');
  canvas.width = 1000;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');

  if (!ctx) return null;

  // Background Paper (Warm medical parchment)
  ctx.fillStyle = '#FAFAF7';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle paper grain / grid lines
  ctx.strokeStyle = '#E8E8E0';
  ctx.lineWidth = 1;
  for (let y = 180; y < canvas.height - 100; y += 36) {
    ctx.beginPath();
    ctx.moveTo(60, y);
    ctx.lineTo(canvas.width - 60, y);
    ctx.stroke();
  }

  if (sampleId === 'cbc-lab-report') {
    // ---- LAB REPORT CANVAS ----
    // Lab Header
    ctx.fillStyle = '#065F46';
    ctx.fillRect(0, 0, canvas.width, 130);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 36px "Segoe UI", Arial, sans-serif';
    ctx.fillText('CHUGHTAI DIAGNOSTIC LABORATORIES', 60, 55);

    ctx.font = '18px "Segoe UI", Arial, sans-serif';
    ctx.fillStyle = '#A7F3D0';
    ctx.fillText('ISO 15189 Certified Pathology Department • Main Jail Road, Lahore • UAN: 042-111-255-790', 60, 95);

    // Patient info box
    ctx.fillStyle = '#F3F4F6';
    ctx.fillRect(60, 150, 880, 100);
    ctx.strokeStyle = '#D1D5DB';
    ctx.strokeRect(60, 150, 880, 100);

    ctx.fillStyle = '#111827';
    ctx.font = 'bold 18px "Segoe UI", sans-serif';
    ctx.fillText('Patient Name: Mrs. Fatima Bibi', 80, 185);
    ctx.fillText('Age / Gender: 34 Y / Female', 520, 185);
    ctx.font = '16px "Segoe UI", sans-serif';
    ctx.fillStyle = '#4B5563';
    ctx.fillText('MRN / Reg No: CH-2026-98124', 80, 225);
    ctx.fillText('Referred By: Dr. Kamran Siddiqui (FCPS)', 520, 225);

    // Table Header
    ctx.fillStyle = '#1E3A8A';
    ctx.fillRect(60, 280, 880, 45);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 18px "Segoe UI", sans-serif';
    ctx.fillText('INVESTIGATION / TEST', 80, 310);
    ctx.fillText('RESULT', 450, 310);
    ctx.fillText('FLAG', 600, 310);
    ctx.fillText('REFERENCE RANGE', 720, 310);

    // Test Rows
    const tests = [
      { name: 'Hemoglobin (Hb)', val: '8.2 g/dL', flag: 'LOW', ref: '12.0 - 15.5 g/dL', alert: true },
      { name: 'Hematocrit (PCV)', val: '26.8 %', flag: 'LOW', ref: '36.0 - 46.0 %', alert: true },
      { name: 'RBC Count', val: '3.40 mil/uL', flag: 'LOW', ref: '3.80 - 5.20 mil/uL', alert: true },
      { name: 'MCV', val: '68.2 fL', flag: 'LOW', ref: '80.0 - 96.0 fL', alert: true },
      { name: 'MCH', val: '21.5 pg', flag: 'LOW', ref: '27.0 - 33.0 pg', alert: true },
      { name: 'Total Leukocyte Count (TLC)', val: '14,200 /uL', flag: 'HIGH', ref: '4,000 - 11,000 /uL', alert: true },
      { name: 'Neutrophils', val: '78 %', flag: 'HIGH', ref: '40 - 70 %', alert: true },
      { name: 'Lymphocytes', val: '18 %', flag: 'NORMAL', ref: '20 - 40 %', alert: false },
      { name: 'Eosinophils', val: '02 %', flag: 'NORMAL', ref: '01 - 06 %', alert: false },
      { name: 'Monocytes', val: '02 %', flag: 'NORMAL', ref: '02 - 08 %', alert: false },
      { name: 'Platelet Count', val: '135,000 /uL', flag: 'LOW', ref: '150,000 - 450,000 /uL', alert: true },
      { name: 'ESR (Westergren)', val: '38 mm/hr', flag: 'HIGH', ref: '00 - 20 mm/hr', alert: true },
    ];

    let rowY = 360;
    tests.forEach((t) => {
      ctx.fillStyle = '#111827';
      ctx.font = '17px "Segoe UI", sans-serif';
      ctx.fillText(t.name, 80, rowY);

      ctx.font = t.alert ? 'bold 18px "Segoe UI", sans-serif' : '17px "Segoe UI", sans-serif';
      ctx.fillStyle = t.alert ? (t.flag === 'HIGH' ? '#B91C1C' : '#D97706') : '#111827';
      ctx.fillText(t.val, 450, rowY);

      if (t.alert) {
        ctx.fillStyle = t.flag === 'HIGH' ? '#FEE2E2' : '#FEF3C7';
        ctx.fillRect(590, rowY - 20, 70, 26);
        ctx.fillStyle = t.flag === 'HIGH' ? '#991B1B' : '#92400E';
        ctx.font = 'bold 15px "Segoe UI", sans-serif';
        ctx.fillText(t.flag, 605, rowY - 1);
      }

      ctx.fillStyle = '#6B7280';
      ctx.font = '16px "Segoe UI", sans-serif';
      ctx.fillText(t.ref, 720, rowY);

      ctx.strokeStyle = '#E5E7EB';
      ctx.beginPath();
      ctx.moveTo(60, rowY + 12);
      ctx.lineTo(940, rowY + 12);
      ctx.stroke();

      rowY += 46;
    });

    // Lab Impression Box
    ctx.fillStyle = '#FEF2F2';
    ctx.fillRect(60, rowY + 20, 880, 110);
    ctx.strokeStyle = '#FECACA';
    ctx.strokeRect(60, rowY + 20, 880, 110);

    ctx.fillStyle = '#991B1B';
    ctx.font = 'bold 18px "Segoe UI", sans-serif';
    ctx.fillText('PATHOLOGIST REMARKS / INTERPRETATION:', 80, rowY + 55);
    ctx.font = '16px "Segoe UI", sans-serif';
    ctx.fillStyle = '#7F1D1D';
    ctx.fillText('Blood picture demonstrates Microcytic Hypochromic Anemia with reactive Neutrophilic Leukocytosis.', 80, rowY + 85);
    ctx.fillText('Recommend serum Ferritin evaluation and clinical correlation for acute infection focus.', 80, rowY + 110);

    // Stamp & Signature
    ctx.strokeStyle = '#2563EB';
    ctx.lineWidth = 2;
    ctx.strokeRect(700, 1160, 220, 90);
    ctx.fillStyle = '#1D4ED8';
    ctx.font = 'bold 16px "Segoe UI", sans-serif';
    ctx.fillText('CHUGHTAI LAB', 750, 1195);
    ctx.font = '14px "Segoe UI", sans-serif';
    ctx.fillText('Verified by Pathologist', 740, 1225);
  } else {
    // ---- PRESCRIPTION CANVAS ----
    const isCardiac = sampleId === 'cardiac-nsaid-interaction';

    // Doctor Letterhead
    ctx.fillStyle = isCardiac ? '#881337' : '#064E3B';
    ctx.fillRect(0, 0, canvas.width, 150);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 32px "Georgia", serif';
    ctx.fillText(
      isCardiac ? 'PROF. DR. TARIQ MEHMOOD' : 'DR. AYESHA KHAN',
      60,
      55
    );

    ctx.font = '18px "Segoe UI", sans-serif';
    ctx.fillStyle = isCardiac ? '#FECDD3' : '#A7F3D0';
    ctx.fillText(
      isCardiac
        ? 'MBBS, FCPS, FACC (Interventional Cardiology) • National Institute of Cardiovascular Diseases (NICVD)'
        : 'MBBS, FCPS (Pediatrics) • Senior Consultant Pediatrician • Services Hospital Lahore',
      60,
      90
    );
    ctx.fillText(
      isCardiac
        ? 'PMC / PMDC Reg: 44109-P • Clinic: Friday & Saturday 4:00 PM - 8:00 PM'
        : 'PMDC Reg: 58210-P • Child Wellness & Neonatal Care Clinic, Shadman Lahore',
      60,
      125
    );

    // Patient info banner
    ctx.fillStyle = '#F3F4F6';
    ctx.fillRect(60, 175, 880, 80);
    ctx.strokeStyle = '#D1D5DB';
    ctx.strokeRect(60, 175, 880, 80);

    ctx.fillStyle = '#111827';
    ctx.font = 'bold 18px "Segoe UI", sans-serif';
    ctx.fillText(
      isCardiac ? 'Patient: Ghulam Rasool (62 Y / M)' : 'Patient: Muhammad Ali (4 Y / M)',
      80,
      210
    );
    ctx.fillText(
      isCardiac ? 'BP: 145/90 mmHg • Pulse: 78' : 'Weight: 16 kg • Temp: 102°F',
      550,
      210
    );
    ctx.font = '16px "Segoe UI", sans-serif';
    ctx.fillStyle = '#4B5563';
    ctx.fillText(`Date: 28-Nov-2026   •   Prescription ID: PK-${Math.floor(100000 + Math.random() * 900000)}`, 80, 240);

    // Big Rx Symbol
    ctx.fillStyle = isCardiac ? '#9F1239' : '#047857';
    ctx.font = 'bold italic 60px "Georgia", serif';
    ctx.fillText('℞', 70, 330);

    // Prescribed Medicines list (Handwritten clinic feel)
    const items = isCardiac
      ? [
          { name: '1. Tab. Loprin 75mg (Aspirin)', dose: '0 + 1 + 0  (After Lunch with water)', days: 'Continuously' },
          { name: '2. Tab. Plavix 75mg (Clopidogrel)', dose: '1 + 0 + 0  (Morning after breakfast)', days: '1 Year' },
          { name: '3. Tab. Lipiget 20mg (Atorvastatin)', dose: '0 + 0 + 1  (At Bedtime)', days: 'Continuous' },
          { name: '4. Tab. Brufen 400mg (Ibuprofen)', dose: '1 + 0 + 1  (For severe knee pain)', days: '5 Days [CAUTION]' },
        ]
      : [
          { name: '1. Syr. Augmentin DS (Amoxicillin/Clav 312.5mg)', dose: '1 tsp  1 + 0 + 1  (Subah aur Shaam)', days: '5 Days' },
          { name: '2. Syr. Calpol (Paracetamol 120mg/5ml)', dose: '1.5 tsp  1 + 1 + 1  (Bukhar k waqt)', days: '3 Days SOS' },
          { name: '3. Syr. Arinac (Ibuprofen/Pseudoephedrine)', dose: '1 tsp  1 + 0 + 1  (Khanay k baad)', days: '3 Days' },
        ];

    let medY = 400;
    items.forEach((item) => {
      ctx.fillStyle = '#0F172A';
      ctx.font = 'bold 24px "Segoe UI", Arial, sans-serif';
      ctx.fillText(item.name, 90, medY);

      ctx.fillStyle = '#1E3A8A';
      ctx.font = 'italic 20px "Courier New", monospace';
      ctx.fillText(`    Frequency:  ${item.dose}`, 90, medY + 36);

      ctx.fillStyle = '#047857';
      ctx.font = '18px "Segoe UI", sans-serif';
      ctx.fillText(`    Duration: ${item.days}`, 90, medY + 68);

      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(90, medY + 85);
      ctx.lineTo(880, medY + 85);
      ctx.stroke();

      medY += 120;
    });

    // Doctor Clinical Notes in Urdu/English
    ctx.fillStyle = '#374151';
    ctx.font = 'bold 18px "Segoe UI", sans-serif';
    ctx.fillText('CLINICAL ADVICE & INSTRUCTIONS:', 90, medY + 30);
    ctx.font = '17px "Segoe UI", sans-serif';
    ctx.fillText(
      isCardiac
        ? '• Namak aur chiknai se sakht parhez karein. Rozana 30 min walk karein.'
        : '• Thandi bottles aur ice cream se parhez. Dalia, khichdi aur neem garam pani dein.',
      90,
      medY + 65
    );
    ctx.fillText('• Follow-up in clinic after 5 days with updated blood pressure / temperature record.', 90, medY + 95);

    // Doctor Stamp & Signature Box
    ctx.strokeStyle = isCardiac ? '#E11D48' : '#059669';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(750, 1200, 140, 70, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = isCardiac ? '#9F1239' : '#065F46';
    ctx.font = 'bold 16px "Segoe UI", sans-serif';
    ctx.fillText('GOVT. LICENSED CLINIC', 660, 1195);
    ctx.font = '14px "Segoe UI", sans-serif';
    ctx.fillText('DRAP VERIFIED MEDICAL SLIP', 645, 1220);
  }

  // Footer Disclaimer line on paper
  ctx.fillStyle = '#9CA3AF';
  ctx.font = '13px "Segoe UI", sans-serif';
  ctx.fillText('MedLens PK Clinical Synthetic Test Document • For Research & Educational Evaluation Only', 60, canvas.height - 30);

  const dataUrl = canvas.toDataURL('image/png');
  const base64 = dataUrl.replace(/^data:image\/png;base64,/, '');

  return {
    dataUrl,
    base64,
    mimeType: 'image/png',
  };
}
