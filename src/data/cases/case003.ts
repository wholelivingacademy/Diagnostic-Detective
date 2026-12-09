import { CaseDefinition } from '../../types/game';

export const CASE_003: CaseDefinition = {
  id: 'case-003',
  number: '003',
  title: 'The Disappearing Insulin',
  subtitle: 'Cellular fuel starvation amidst bloodstream glucose excess',
  specialty: 'Endocrinology & Cellular Metabolism',
  bodySystem: 'Endocrine & Renal',
  difficulty: 'Pre-Med Honors',
  leadMentorId: 'maya-chen',
  patient: {
    name: 'Elias',
    age: 15,
    pronouns: 'he/him',
    background: 'High school sophomore and jazz trombonist.',
    chiefComplaint:
      'Persistent intense thirst, frequent urination (including waking multiple times at night), fatigue, and unintended 4.5 kg weight loss over the past month despite eating well.',
    vitals: {
      heartRate: '96 bpm',
      bloodPressure: '106 / 66 mmHg',
      respiratoryRate: '18 breaths/min',
      temperature: '36.9 °C (98.4 °F)',
      spo2: '99% on room air',
    },
    briefingNarrative: [
      'Elias carries a water bottle everywhere now because his mouth feels constantly parched. Even after drinking several liters a day, he wakes up three times each night to urinate and feels drained during band rehearsals.',
      'Paradoxically, despite eating generous meals, he has lost nearly 4.5 kg (10 pounds) over four weeks. How can someone have plenty of sugar circulating in their blood while their body acts as though it is starving for fuel?',
      'Dr. Maya Chen and Dr. Leila Hassan challenge you to investigate pancreatic islet biology, insulin receptor signaling, kidney osmosis, and autoimmune biomarkers.',
    ],
    mysteryPrompt:
      'Determine why glucose remains trapped at high concentrations in Elias’s bloodstream while cellular fuel storage fails and water loss accelerates.',
  },
  interviewQuestions: [
    {
      id: 'q3-thirst-urine',
      category: 'Normal Functioning',
      question: 'Tell me about changes in your thirst and how often you have needed to urinate recently.',
      patientResponse:
        'I am thirsty non-stop—even cold water only helps for ten minutes. And I have to use the restroom every hour during the day and wake up three times at night with large amounts of urine.',
      clinicalSignificance:
        'Classic polydipsia (excessive thirst) and polyuria (high-volume frequent urination) point toward osmotic diuresis or impaired renal water conservation.',
      isHighValue: true,
      unlockedEvidenceId: 'ev3-polyuria-polydipsia',
      highlightedTerms: ['osmosis', 'glycosuria'],
    },
    {
      id: 'q3-weight-appetite',
      category: 'Nutrition & Activity',
      question: 'Have you noticed changes in your appetite or weight over the past month?',
      patientResponse:
        'That is the strangest part—I have been hungrier than usual and eating full meals, yet my belt went down two notches and I lost about 4.5 kilograms.',
      clinicalSignificance:
        'Unintended weight loss despite increased food intake indicates that ingested glucose cannot enter insulin-dependent tissues effectively, forcing catabolism of fat and muscle stores.',
      isHighValue: true,
      unlockedEvidenceId: 'ev3-weight-loss',
      highlightedTerms: ['insulin', 'glycogen'],
    },
    {
      id: 'q3-fatigue',
      category: 'Associated Symptoms',
      question: 'How has your energy felt during school and music practice?',
      patientResponse:
        'Exhausted. My legs feel weak climbing stairs, and my concentration fades halfway through afternoon classes.',
      clinicalSignificance:
        'Cellular energy deprivation and mild dehydration from osmotic water loss impair physical endurance and cognition.',
      isHighValue: true,
      unlockedEvidenceId: 'ev3-fatigue',
    },
    {
      id: 'q3-dysuria',
      category: 'Associated Symptoms',
      question: 'Do you feel pain, burning, or stinging when urinating, or have a fever?',
      patientResponse:
        'No fever and no burning at all—just large volumes of clear urine very frequently.',
      clinicalSignificance:
        'High urine volume without burning or fever distinguishes osmotic polyuria from a bacterial urinary tract infection (which causes small, painful, frequent voids).',
      isHighValue: true,
      unlockedEvidenceId: 'ev3-no-infection-signs',
    },
    {
      id: 'q3-family',
      category: 'Family History',
      question: 'Does anyone in your family have thyroid disease, celiac disease, or diabetes?',
      patientResponse:
        'My aunt has autoimmune thyroiditis (Hashimoto’s). Nobody in my family has obesity-related diabetes.',
      clinicalSignificance:
        'A family history of autoimmune conditions raises suspicion for autoimmune endocrine susceptibility, though autoantibody testing is essential to confirm.',
      isHighValue: true,
      highlightedTerms: ['autoimmunity'],
    },
    {
      id: 'q3-instrument',
      category: 'Lifestyle & Environment',
      question: 'How long have you played trombone in your school jazz ensemble?',
      patientResponse:
        'Since seventh grade—though lately holding long notes feels tiring.',
      clinicalSignificance:
        'Low-yield background question: does not distinguish endocrine or renal mechanisms.',
      isHighValue: false,
    },
  ],
  caseTermIds: [
    'pancreas',
    'insulin',
    'hyperglycemia',
    'glycosuria',
    'osmosis',
    'homeostasis',
    'autoimmunity',
    'glycogen',
  ],
  wordBuilderTermId: 'hyperglycemia',
  anatomyDiagramType: 'endocrine',
  anatomyStructures: [
    {
      id: 'pancreas-gross',
      name: 'Pancreas (Head, Body & Tail)',
      directionOrRegion: 'Upper abdomen, retroperitoneal behind stomach (LUQ/epigastric)',
      cavity: 'Retroperitoneal space of abdominopelvic cavity',
      tissueType: 'Dual gland: >98% exocrine acinar epithelium + ~1–2% endocrine islets',
      bloodSupply: 'Celiac trunk & superior mesenteric artery branches (pancreaticoduodenal & splenic)',
      innervation: 'Autonomic celiac & superior mesenteric plexuses (vagal stimulation enhances secretion)',
      microscopicFeature: 'Exocrine acini secrete digestive enzymes via ducts; islets secrete hormones into fenestrated capillaries',
      caseRelevance: 'Elias’s digestive enzymes remain normal because exocrine acini are spared, while endocrine beta cells are selectively lost.',
    },
    {
      id: 'pancreatic-islets',
      name: 'Pancreatic Islets (Beta & Alpha Cells)',
      directionOrRegion: 'Microscopic endocrine clusters scattered throughout pancreas (densest in tail)',
      cavity: 'Microscopic pancreatic parenchyma',
      tissueType: 'Endocrine neuroepithelial cords surrounding dense capillary networks',
      bloodSupply: 'Rich islet microvasculature draining into hepatic portal vein',
      innervation: 'Autonomic sympathetic & parasympathetic modulation',
      microscopicFeature: 'Beta cells (~65–80% of islet cells) produce insulin; alpha cells produce glucagon',
      caseRelevance: 'Positive islet autoantibodies reflect targeted immune destruction of beta cells, eliminating endogenous insulin.',
    },
    {
      id: 'insulin-target-tissues',
      name: 'Skeletal Muscle, Adipose & Liver Cells',
      directionOrRegion: 'Systemic metabolic organs (limbs, subcutaneous depots, RUQ liver)',
      cavity: 'Systemic & abdominal compartments',
      tissueType: 'Striated myocytes, adipocytes, and hepatocytes expressing insulin receptors',
      bloodSupply: 'Systemic arteries & hepatic portal circulation',
      innervation: 'Somatic (muscle) & autonomic (liver/adipose)',
      microscopicFeature: 'Intracellular GLUT4 vesicles awaiting insulin-receptor tyrosine kinase signaling',
      caseRelevance: 'Without insulin binding surface receptors, GLUT4 fails to translocate to muscle/fat membranes, leaving glucose stranded in blood.',
    },
    {
      id: 'renal-nephron',
      name: 'Kidney Nephron (Proximal Tubule)',
      directionOrRegion: 'Retroperitoneal bilateral flanks (T12–L3)',
      cavity: 'Retroperitoneal space',
      tissueType: 'Simple cuboidal epithelium with dense microvilli (brush border)',
      bloodSupply: 'Renal arteries -> glomerular capillaries -> peritubular capillaries',
      innervation: 'Renal autonomic plexus',
      microscopicFeature: 'SGLT2 / SGLT1 sodium-glucose cotransporters with finite transport maximum (~180 mg/dL)',
      caseRelevance: 'Blood glucose of 342 mg/dL overwhelms SGLT transporters, spilling glucose into urine and dragging water out via osmosis.',
    },
  ],
  anatomyChallenge: {
    prompt: 'Select the microscopic endocrine clusters within the pancreas where beta cells synthesize insulin.',
    targetStructureId: 'pancreatic-islets',
    pathwayPrompt: 'Arrange the negative-feedback loop that normally maintains blood glucose homeostasis after a meal:',
    correctPathwayOrder: [
      'Meal elevates blood glucose concentration',
      'Pancreatic islet beta cells detect glucose & secrete insulin',
      'Insulin receptors trigger GLUT4 translocation & liver glycogen storage',
      'Blood glucose falls back toward baseline set point',
    ],
    explanation:
      'Homeostatic negative feedback relies on beta cells sensing elevated glucose and releasing insulin to restore normoglycemia; autoimmune beta-cell loss breaks this loop.',
  },
  scienceLessons: [
    {
      id: 'c3-l1',
      number: 1,
      title: 'Pancreas Anatomy: Exocrine vs. Endocrine Functions',
      discipline: 'Human Anatomy & Histology',
      summary: 'The pancreas performs two distinct roles: ducted digestive enzyme secretion and ductless hormonal regulation of blood glucose.',
      levels: {
        foundation:
          'Tucked behind the stomach, the pancreas acts as two glands in one. Most of it sends digestive juices through tubes into the small intestine, while tiny clusters called pancreatic islets release hormones—especially insulin—directly into the bloodstream.',
        advanced:
          'Exocrine acinar cells (98% of pancreatic mass) secrete amylase, lipase, and zymogens into the pancreatic duct. Scattered Islets of Langerhans contain α-cells (glucagon), β-cells (insulin), and δ-cells (somatostatin) wired into fenestrated capillaries.',
        premed:
          'Islet microcirculation empties directly into the hepatic portal vein, exposing hepatocytes to high first-pass insulin concentrations before systemic dilution. Selective β-cell autoimmunity leaves exocrine pancreatic digestion intact.',
      },
      keyTerms: ['pancreas', 'insulin'],
      interactiveLabId: 'insulin-signaling-lab',
      applicationQuestion: {
        prompt: 'Why can Elias digest meals normally while simultaneously failing to regulate blood sugar?',
        options: [
          'Exocrine acinar cells remain intact while endocrine islet beta cells have been selectively damaged',
          'The pancreas stops producing stomach acid',
          'Insulin is secreted into the small intestine to digest starch',
          'Alpha cells convert digestive enzymes into glucose',
        ],
        correctIndex: 0,
        explanation:
          'Type 1 diabetes targets the endocrine β-cells inside pancreatic islets while sparing exocrine acinar tissue.',
        hint: 'Compare exocrine acini with endocrine pancreatic islets.',
      },
      sources: [
        {
          title: 'The Endocrine Pancreas — Anatomy and Physiology 2e',
          organization: 'OpenStax',
          url: 'https://openstax.org/details/books/anatomy-and-physiology-2e',
        },
      ],
    },
    {
      id: 'c3-l2',
      number: 2,
      title: 'Hormones, Receptors, GLUT4 & Glycogen Storage',
      discipline: 'Cell Biology & Biochemistry',
      summary: 'Insulin acts as a molecular key unlocking intracellular GLUT4 glucose channels and promoting glycogen synthesis.',
      levels: {
        foundation:
          'Glucose is a polar molecule that cannot slip freely across fatty cell membranes. Insulin binds to specialized receptor locks on muscle and fat cells, telling internal glucose doorways (GLUT4) to move to the surface and let sugar inside for energy and glycogen storage.',
        advanced:
          'Insulin binds the extracellular α-subunits of the insulin receptor, activating intracellular tyrosine kinase autophosphorylation, IRS-1 recruitment, and PI3K/Akt signaling. Akt triggers exocytosis of GLUT4-containing vesicles to the plasma membrane and activates glycogen synthase.',
        premed:
          'Without insulin/Akt signaling, skeletal muscle and adipose GLUT4 remains sequestered intracellularly while hepatic gluconeogenesis and glycogenolysis continue unopposed—producing simultaneous extracellular hyperglycemia and intracellular catabolism (lipolysis and weight loss).',
      },
      keyTerms: ['insulin', 'glycogen', 'hyperglycemia'],
      interactiveLabId: 'insulin-signaling-lab',
      applicationQuestion: {
        prompt: 'How do you explain Elias’s 4.5 kg weight loss despite eating larger meals?',
        options: [
          'Without insulin signaling, cells cannot import glucose efficiently and break down fat and protein reserves for energy instead',
          'Excess blood glucose evaporates directly through the skin',
          'Glucose turns into bone calcium inside the stomach',
          'High blood sugar speeds up glycogen storage in skeletal muscle',
        ],
        correctIndex: 0,
        explanation:
          'Even though blood glucose is markedly elevated (342 mg/dL), lack of insulin prevents cellular uptake and storage, triggering breakdown of adipose and muscle stores.',
        hint: 'Trace what happens inside cells when GLUT4 stays trapped inside the cytoplasm.',
      },
      sources: [
        {
          title: 'Cell Signaling & Glucose Homeostasis',
          organization: 'Khan Academy',
          url: 'https://www.khanacademy.org/science',
        },
      ],
    },
    {
      id: 'c3-l3',
      number: 3,
      title: 'Homeostasis & Negative Feedback Loops',
      discipline: 'Systems Physiology',
      summary: 'Healthy blood glucose stays tightly regulated through antagonistic negative feedback between insulin and glucagon.',
      levels: {
        foundation:
          'Just like a thermostat keeps a room at 21 °C, your pancreas monitors blood sugar. When sugar rises after eating, beta cells release insulin to bring it down. When sugar dips between meals, alpha cells release glucagon to raise it.',
        advanced:
          'In pancreatic β-cells, GLUT2 uptake and glucokinase phosphorylation raise the ATP/ADP ratio, closing K_ATP channels, depolarizing the membrane, and opening voltage-gated Ca²⁺ channels to trigger insulin exocytosis—completing a rapid negative-feedback sensor-effector circuit.',
        premed:
          'Destruction of >80% of functional β-cell mass breaks the effector arm of glucose homeostasis. Hyperglycemia persists continuously while counter-regulatory hormones (glucagon, cortisol, epinephrine) further amplify hepatic glucose output.',
      },
      keyTerms: ['homeostasis', 'hyperglycemia'],
      applicationQuestion: {
        prompt: 'In normal glucose homeostasis, which component acts as both the sensor and integrating control center for rising blood glucose?',
        options: [
          'Pancreatic islet beta cells',
          'Renal collecting duct cells',
          'Pulmonary alveoli',
          'Erythrocyte hemoglobin',
        ],
        correctIndex: 0,
        explanation:
          'Beta cells directly sense elevated blood glucose via metabolic ATP generation and secrete insulin proportionally to restore baseline.',
        hint: 'Identify which cell releases insulin in direct response to rising glucose.',
      },
      sources: [
        {
          title: 'Homeostasis — Anatomy and Physiology 2e',
          organization: 'OpenStax',
          url: 'https://openstax.org/details/books/anatomy-and-physiology-2e',
        },
      ],
    },
    {
      id: 'c3-l4',
      number: 4,
      title: 'Autoimmunity & Distinguishing Diabetes Types',
      discipline: 'Immunology & Pathology',
      summary: 'High blood glucose alone never reveals the underlying mechanism—autoantibody testing distinguishes autoimmune beta-cell loss from insulin resistance.',
      levels: {
        foundation:
          'High blood sugar means glucose is building up in the blood, but it does not explain *why*. In Type 1 diabetes, the immune system mistakenly attacks beta cells so almost no insulin is made. In Type 2 diabetes, the body still makes insulin, but cells stop responding well to it.',
        advanced:
          'Type 1 diabetes is an autoimmune T-cell-mediated destruction of pancreatic β-cells, marked serologically by circulating islet autoantibodies (e.g., GAD65, IA-2, ZnT8, or IAA). Detecting positive islet autoantibodies distinguishes Type 1 from Type 2 diabetes.',
        premed:
          'Diagnostic clarity matters: blood glucose or HbA1c establishes chronic hyperglycemia, whereas islet autoantibodies (and C-peptide reflecting endogenous insulin production) identify the autoimmune etiology—especially critical because pediatric patients can present with overlapping phenotypes.',
      },
      keyTerms: ['autoimmunity', 'insulin'],
      applicationQuestion: {
        prompt: 'Why can’t a clinician tell Type 1 diabetes apart from Type 2 diabetes using a blood glucose measurement alone?',
        options: [
          'Both conditions cause hyperglycemia; identifying autoimmune beta-cell destruction requires specific markers such as islet autoantibodies',
          'Type 2 diabetes always causes low blood sugar',
          'Blood glucose meters only work on adults over 40',
          'Type 1 diabetes has normal blood glucose at all times',
        ],
        correctIndex: 0,
        explanation:
          'Hyperglycemia is a shared outcome; autoantibodies (and clinical context) clarify whether insulin production was lost via autoimmunity or whether cellular insulin resistance predominates.',
        hint: 'Compare what blood glucose measures vs what islet autoantibodies measure.',
      },
      sources: [
        {
          title: 'Diabetes Overview & Types',
          organization: 'NIDDK',
          url: 'https://www.niddk.nih.gov/',
        },
      ],
    },
    {
      id: 'c3-l5',
      number: 5,
      title: 'Osmosis & Kidney Physiology (Polyuria & Polydipsia)',
      discipline: 'Renal Physiology',
      summary: 'When blood glucose exceeds the kidney’s ~180 mg/dL reabsorption threshold, urinary glucose pulls water out by osmosis.',
      levels: {
        foundation:
          'Normally, your kidneys filter blood and rescue 100% of glucose back into the bloodstream. When blood sugar climbs far too high (above ~180 mg/dL), the rescue transporters overflow. Extra sugar spills into urine and acts like a sponge, pulling water out with it—causing frequent urination and intense thirst.',
        advanced:
          'Proximal convoluted tubule SGLT2/SGLT1 transporters exhibit a finite transport maximum (Tm). Above ~180 mg/dL plasma glucose, excess filtered glucose remains in tubular fluid, elevating luminal osmolarity and opposing aquaporin-mediated water reabsorption (osmotic diuresis).',
        premed:
          'Sustained osmotic diuresis depletes extracellular fluid volume and electrolytes, activating hypothalamic osmoreceptors and the renin-angiotensin system to drive intense compensatory polydipsia. If untreated, unopposed lipolysis can also generate ketone bodies (diabetic ketoacidosis risk).',
      },
      keyTerms: ['osmosis', 'glycosuria'],
      interactiveLabId: 'osmosis-lab',
      applicationQuestion: {
        prompt: 'How does Elias’s elevated plasma glucose (342 mg/dL) directly trigger frequent urination and constant thirst?',
        options: [
          'Glucose exceeding the ~180 mg/dL renal threshold spills into urine and osmotically draws water out of the body, causing dehydration and thirst',
          'Glucose plugs kidney blood vessels so no urine can leave',
          'High glucose causes lungs to absorb extra water from air',
          'Beta cells pump extra water into the bladder',
        ],
        correctIndex: 0,
        explanation:
          'Glycosuria creates an osmotic gradient in renal tubules that prevents water conservation, driving polyuria and compensatory polydipsia.',
        hint: 'Experiment with the blood glucose slider in the Osmotic Diuresis Lab.',
      },
      sources: [
        {
          title: 'Tubular Reabsorption & Osmotic Diuresis',
          organization: 'OpenStax Anatomy & Physiology 2e',
          url: 'https://openstax.org/details/books/anatomy-and-physiology-2e',
        },
        {
          title: 'Type 1 Diabetes Patient & Science Information',
          organization: 'MedlinePlus',
          url: 'https://medlineplus.gov/',
        },
      ],
    },
  ],
  labTests: [
    {
      id: 'lab3-glucose',
      name: 'Random Plasma Glucose',
      category: 'Blood Chemistry',
      measures: 'Concentration of circulating glucose in venous plasma',
      unit: 'mg/dL',
      referenceInterval: '~70–140 mg/dL (non-fasting varies with meal timing)',
      referenceContextNote: 'Simulated educational data. Diagnostic confirmation relies on standardized clinical criteria and repeat or HbA1c testing.',
      patientResult: '342 mg/dL (Markedly Elevated)',
      isAbnormal: true,
      isHighYield: true,
      scientificInterpretation:
        'Marked hyperglycemia (342 mg/dL) far exceeds the renal threshold (~180 mg/dL), directly explaining glycosuria and osmotic polyuria.',
      limitations:
        'Glucose measurement confirms hyperglycemia—it does NOT by itself determine whether the cause is autoimmune Type 1 diabetes, insulin resistance (Type 2), or another endocrine disorder.',
      unlockedEvidenceId: 'ev3-glucose-342',
    },
    {
      id: 'lab3-hba1c',
      name: 'Hemoglobin A1c (Glycated Hemoglobin)',
      category: 'Blood Chemistry',
      measures: 'Percentage of erythrocyte hemoglobin non-enzymatically glycated over the preceding ~2–3 months',
      unit: '%',
      referenceInterval: '< 5.7% (reference thresholds vary slightly by clinical guideline)',
      referenceContextNote: 'Simulated educational data. Red blood cell turnover disorders (like severe anemia) can alter HbA1c reliability.',
      patientResult: '10.4% (Markedly Elevated)',
      isAbnormal: true,
      isHighYield: true,
      scientificInterpretation:
        'An HbA1c of 10.4% demonstrates that Elias’s hyperglycemia has been sustained over weeks rather than reflecting a brief post-meal spike.',
      limitations:
        'Like plasma glucose, HbA1c quantifies average glycemic exposure—not the underlying autoimmune vs insulin-resistant mechanism.',
      unlockedEvidenceId: 'ev3-hba1c-high',
    },
    {
      id: 'lab3-autoantibodies',
      name: 'Pancreatic Islet Autoantibody Panel (GAD65 & IA-2)',
      category: 'Hematology',
      measures: 'Circulating antibodies targeting pancreatic beta-cell proteins',
      unit: 'Qualitative / Titers',
      referenceInterval: 'Negative',
      referenceContextNote: 'Simulated educational data.',
      patientResult: 'GAD65 Autoantibodies: Positive · IA-2 Autoantibodies: Positive',
      isAbnormal: true,
      isHighYield: true,
      scientificInterpretation:
        'Positive islet autoantibodies provide specific immunological evidence of autoimmune attack on pancreatic beta cells, distinguishing Type 1 from Type 2 diabetes.',
      limitations:
        'Antibody panels require specialized laboratory testing and must be interpreted alongside clinical presentation and physician care.',
      unlockedEvidenceId: 'ev3-autoantibodies-pos',
    },
    {
      id: 'lab3-ua',
      name: 'Urinalysis (Glucose, Ketones & Infection Screen)',
      category: 'Imaging & Microbiology',
      measures: 'Urinary glucose spillover, ketone bodies, leukocyte esterase, and nitrites',
      unit: 'Qualitative dipstick',
      referenceInterval: 'Glucose: Negative · Ketones: Negative · Leukocytes/Nitrites: Negative',
      referenceContextNote: 'Simulated educational data.',
      patientResult: 'Glucose: 3+ (Present) · Ketones: Trace/Small · Leukocytes & Nitrites: Negative',
      isAbnormal: true,
      isHighYield: true,
      scientificInterpretation:
        '3+ glycosuria confirms renal threshold overflow driving osmotic diuresis; trace ketones reflect accelerated fat breakdown; negative leukocytes/nitrites rule out UTI.',
      limitations:
        'Urine glucose is an indirect reflection of blood glucose above the renal threshold and should never guide dosing decisions.',
      unlockedEvidenceId: 'ev3-ua-glycosuria',
    },
    {
      id: 'lab3-ultrasound',
      name: 'RLQ Abdominal Ultrasound',
      category: 'Imaging & Microbiology',
      measures: 'Sonographic evaluation of appendix',
      unit: 'mm',
      referenceInterval: 'Normal appendix ≤ 6 mm',
      referenceContextNote: 'Simulated educational data.',
      patientResult: 'Normal, compressible 4.5 mm appendix; no RLQ inflammation',
      isAbnormal: false,
      isHighYield: false,
      scientificInterpretation:
        'Elias has no abdominal pain or fever; abdominal imaging does not clarify endocrine glucose regulation and is clinically unnecessary here.',
      limitations: 'Low-yield test selection without corresponding clinical indications.',
    },
  ],
  evidenceItems: [
    {
      id: 'ev3-polyuria-polydipsia',
      source: 'Symptom',
      title: 'Intense thirst (polydipsia) & frequent high-volume urination (polyuria)',
      detail: 'Waking 3x nightly and voiding large volumes hourly.',
      caseId: 'case-003',
    },
    {
      id: 'ev3-weight-loss',
      source: 'Clinical Observation',
      title: 'Unintended 4.5 kg weight loss despite increased appetite',
      detail: 'Body breaking down fat/muscle despite normal-to-high food intake.',
      caseId: 'case-003',
    },
    {
      id: 'ev3-fatigue',
      source: 'Symptom',
      title: 'Progressive fatigue & weak exertion tolerance',
      detail: 'Cells unable to efficiently utilize circulating glucose.',
      caseId: 'case-003',
    },
    {
      id: 'ev3-no-infection-signs',
      source: 'Patient Statement',
      title: 'No dysuria or fever',
      detail: 'Frequent urination is painless and high-volume.',
      caseId: 'case-003',
    },
    {
      id: 'ev3-glucose-342',
      source: 'Laboratory Result',
      title: 'Random Plasma Glucose: 342 mg/dL',
      detail: 'Marked hyperglycemia well above ~180 mg/dL renal threshold.',
      caseId: 'case-003',
    },
    {
      id: 'ev3-hba1c-high',
      source: 'Laboratory Result',
      title: 'Hemoglobin A1c: 10.4%',
      detail: 'Reflects weeks of elevated blood glucose.',
      caseId: 'case-003',
    },
    {
      id: 'ev3-autoantibodies-pos',
      source: 'Laboratory Result',
      title: 'Positive GAD65 & IA-2 Islet Autoantibodies',
      detail: 'Confirms autoimmune targeting of pancreatic beta cells.',
      caseId: 'case-003',
    },
    {
      id: 'ev3-ua-glycosuria',
      source: 'Laboratory Result',
      title: 'Urinalysis: 3+ Glucose, Trace Ketones, Negative UTI markers',
      detail: 'Demonstrates osmotic glycosuria and excludes urinary infection.',
      caseId: 'case-003',
    },
  ],
  hypotheses: [
    {
      id: 'type-1-diabetes',
      name: 'Type 1 diabetes',
      summary: 'Autoimmune destruction of pancreatic islet beta cells causing insulin deficiency, hyperglycemia, cellular starvation, and osmotic diuresis.',
      isIntendedDiagnosis: true,
      expectedEvidenceIds: [
        'ev3-glucose-342',
        'ev3-autoantibodies-pos',
        'ev3-ua-glycosuria',
        'ev3-polyuria-polydipsia',
        'ev3-weight-loss',
        'ev3-hba1c-high',
      ],
      contradictingEvidenceIds: [],
    },
    {
      id: 'type-2-diabetes',
      name: 'Type 2 diabetes',
      summary: 'Hyperglycemia primarily driven by peripheral insulin resistance with relative insulin inadequacy.',
      isIntendedDiagnosis: false,
      expectedEvidenceIds: ['ev3-glucose-342', 'ev3-hba1c-high', 'ev3-polyuria-polydipsia'],
      contradictingEvidenceIds: ['ev3-autoantibodies-pos', 'ev3-weight-loss'],
      whyLessSupported:
        'While Type 2 diabetes also causes hyperglycemia, positive GAD65 and IA-2 islet autoantibodies combined with rapid unintended weight loss strongly indicate autoimmune beta-cell destruction (Type 1 diabetes).',
    },
    {
      id: 'diabetes-insipidus',
      name: 'Diabetes insipidus (vasopressin deficiency/resistance)',
      summary: 'Impaired renal water conservation causing polyuria and thirst without elevated blood glucose.',
      isIntendedDiagnosis: false,
      expectedEvidenceIds: ['ev3-polyuria-polydipsia'],
      contradictingEvidenceIds: ['ev3-glucose-342', 'ev3-ua-glycosuria', 'ev3-autoantibodies-pos'],
      whyLessSupported:
        'Diabetes insipidus causes dilute urine WITHOUT glucose—it cannot explain a plasma glucose of 342 mg/dL, 3+ glycosuria, HbA1c 10.4%, or positive islet autoantibodies.',
    },
    {
      id: 'uti-case3',
      name: 'Urinary tract infection',
      summary: 'Bacterial bladder infection causing frequent urination.',
      isIntendedDiagnosis: false,
      expectedEvidenceIds: ['ev3-polyuria-polydipsia'],
      contradictingEvidenceIds: ['ev3-no-infection-signs', 'ev3-ua-glycosuria', 'ev3-glucose-342'],
      whyLessSupported:
        'Negative leukocyte esterase and nitrites rule against UTI, and bladder infection does not explain hyperglycemia, weight loss, or islet autoantibodies.',
    },
  ],
  causalChain: {
    prompt: 'Connect autoimmune pancreatic pathology to Elias’s cellular and kidney symptoms:',
    stepsInOrder: [
      'Autoimmune destruction of pancreatic islet beta cells',
      'Loss of insulin signaling prevents GLUT4 glucose uptake & glycogen storage',
      'Hyperglycemia (342 mg/dL) with intracellular energy deficit & weight loss',
      'Blood glucose exceeds ~180 mg/dL renal threshold (glycosuria)',
      'Osmotic water pull in nephrons causes polyuria and intense thirst',
    ],
    compensatoryNote:
      'In real medical practice, clinicians assess hydration, acid-base balance, and ketones promptly to prevent diabetic ketoacidosis (DKA).',
  },
  expectedStructureIds: ['pancreatic-islets', 'insulin-target-tissues', 'renal-nephron'],
  grandRounds: {
    mentorId: 'maya-chen',
    openingStatement:
      'Outstanding mechanistic reasoning. You solved the paradox of starvation amidst abundance by connecting receptor biology, autoimmunity, and renal osmosis.',
    intendedDiagnosisLabel: 'Type 1 Diabetes',
    evidenceSummary:
      'Polydipsia, polyuria, 4.5 kg unintended weight loss, markedly elevated plasma glucose (342 mg/dL), HbA1c (10.4%), 3+ glycosuria, and positive GAD65/IA-2 islet autoantibodies establish autoimmune Type 1 diabetes.',
    normalPhysiology:
      'Pancreatic islet beta cells sense post-meal glucose rises and secrete insulin, which activates surface receptors on muscle, adipose, and liver cells to deploy GLUT4 transporters and store glycogen. Meanwhile, kidney proximal tubules reabsorb filtered glucose below ~180 mg/dL.',
    diseaseMechanism:
      'Autoimmune destruction of beta cells eliminates insulin secretion. Glucose remains trapped in blood (hyperglycemia) while tissues catabolize fat and muscle (weight loss, trace ketones). Once blood glucose exceeds the ~180 mg/dL renal threshold, unreabsorbed urinary glucose osmotically draws water into urine, causing polyuria and thirst.',
    competingExplanationsNote:
      'Glucose alone cannot separate diabetes types, but positive islet autoantibodies exclude insulin resistance (Type 2) as the primary driver; diabetes insipidus lacks hyperglycemia and glycosuria; and negative urinalysis markers refute UTI.',
    additionalInfoNeeded:
      'Real physicians evaluate venous blood gas, electrolytes, and serum beta-hydroxybutyrate to screen for ketoacidosis, check C-peptide, and initiate individualized endocrinology care.',
    specialistsInvolved: [
      'Pediatric Endocrinologist',
      'Certified Diabetes Care & Education Specialist',
      'Registered Dietitian',
      'Primary Care Pediatrician',
    ],
    surgicalOrSafetyNote:
      'Educational Safety Scope: This simulation explains cellular and physiological mechanisms only. It never provides insulin dosing calculations or self-treatment instructions—real care must be directed by licensed physicians.',
    reviewTopics: [
      'Islets of Langerhans (Beta vs Alpha Cells)',
      'Insulin Receptor & GLUT4 Translocation',
      'Islet Autoantibodies vs Blood Glucose Testing',
      'Renal Glucose Threshold & Osmotic Diuresis',
    ],
  },
};
