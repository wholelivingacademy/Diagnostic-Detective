import { CaseDefinition } from '../../types/game';

export const CASE_002: CaseDefinition = {
  id: 'case-002',
  number: '002',
  title: 'The Silent Appendix',
  subtitle: 'Migrating abdominal discomfort, fever, and immune signaling',
  specialty: 'General Surgery & Clinical Anatomy',
  bodySystem: 'Gastrointestinal & Surgery',
  difficulty: 'Advanced',
  leadMentorId: 'amara-mensah',
  patient: {
    name: 'Jordan',
    age: 17,
    pronouns: 'they/them',
    background: 'High school senior preparing for robotics club regionals.',
    chiefComplaint:
      'Worsening abdominal discomfort that began vaguely near the navel yesterday evening and has now localized to the right lower side, with nausea, loss of appetite, and mild fever.',
    vitals: {
      heartRate: '102 bpm (mild tachycardia)',
      bloodPressure: '116 / 74 mmHg',
      respiratoryRate: '18 breaths/min',
      temperature: '38.1 °C (100.6 °F)',
      spo2: '99% on room air',
    },
    briefingNarrative: [
      'Jordan noticed a dull, uncomfortable ache around the center of their abdomen last night and skipped dinner because food suddenly sounded unappealing. By this morning, the discomfort shifted sharply to the right lower quadrant, becoming much more noticeable when walking or coughing.',
      'They feel mildly nauseated and warm to the touch. Why did a single condition feel vague and central at first, only to become sharp and localized hours later?',
      'Dr. Amara Mensah and Dr. Gabriel Santos invite you to trace the anatomical layers of the abdomen, distinguish systemic inflammatory labs from targeted imaging, and understand how surgical teams protect patients safely.',
    ],
    mysteryPrompt:
      'Determine why Jordan’s abdominal pain migrated from diffuse periumbilical discomfort to focal right lower quadrant tenderness, and differentiate between competing abdominal causes.',
  },
  interviewQuestions: [
    {
      id: 'q2-migration',
      category: 'Onset & Duration',
      question: 'Where did the abdominal discomfort begin, and how has its location or sharpness changed over time?',
      patientResponse:
        'Last night it felt like a dull, hard-to-pinpoint stomachache right around my belly button. By this morning, it moved down to my lower right side and feels sharp whenever I step off a curb or cough.',
      clinicalSignificance:
        'Classic migration from diffuse periumbilical visceral pain to focal right lower quadrant somatic pain strongly suggests progressive appendiceal inflammation reaching the parietal peritoneum.',
      isHighValue: true,
      unlockedEvidenceId: 'ev2-migrating-pain',
      highlightedTerms: ['visceral-pain', 'somatic-pain', 'peritoneum'],
    },
    {
      id: 'q2-appetite',
      category: 'Associated Symptoms',
      question: 'Have you had nausea, vomiting, or changes in your appetite since the discomfort started?',
      patientResponse:
        'I completely lost my appetite last night—even my favorite breakfast made me feel nauseated, though I have only gagged once without persistent vomiting.',
      clinicalSignificance:
        'Anorexia (loss of appetite) and mild nausea often accompany early appendiceal irritation, whereas severe profuse diarrhea and frequent vomiting are more typical of acute viral gastroenteritis.',
      isHighValue: true,
      unlockedEvidenceId: 'ev2-anorexia-nausea',
    },
    {
      id: 'q2-bowel',
      category: 'Normal Functioning',
      question: 'Have you experienced watery diarrhea, blood in your stool, or difficulty passing stool over the past week?',
      patientResponse:
        'My bowel movements were completely normal two days ago, and I have not had watery diarrhea or days of constipation.',
      clinicalSignificance:
        'Normal recent bowel pattern argues against simple constipation or classic secretory gastroenteritis.',
      isHighValue: true,
      unlockedEvidenceId: 'ev2-normal-bowel',
    },
    {
      id: 'q2-urinary',
      category: 'Normal Functioning',
      question: 'Do you feel any burning, stinging, or sudden urgency when urinating?',
      patientResponse:
        'No burning or pain when I urinate, and my urine looks normal pale yellow.',
      clinicalSignificance:
        'Absence of dysuria or urinary frequency helps separate appendiceal inflammation from a urinary tract infection, though urinalysis remains helpful because an inflamed pelvic appendix can occasionally irritate the bladder wall.',
      isHighValue: true,
      unlockedEvidenceId: 'ev2-no-dysuria',
    },
    {
      id: 'q2-contacts',
      category: 'Lifestyle & Environment',
      question: 'Has anyone in your household or robotics team recently had stomach flu, or did you eat any questionable food?',
      patientResponse:
        'No one else is sick at home or school, and I ate the same homemade dinner as my parents.',
      clinicalSignificance:
        'Lack of sick contacts or shared foodborne exposure lowers the probability of infectious gastroenteritis.',
      isHighValue: true,
    },
    {
      id: 'q2-fever',
      category: 'Associated Symptoms',
      question: 'Have you noticed chills or feeling feverish along with the right-sided tenderness?',
      patientResponse:
        'Yes, I felt flushed and slightly shaky this morning, and the thermometer read 38.1 °C.',
      clinicalSignificance:
        'Low-grade fever reflects systemic immune cytokine signaling (e.g., IL-1, IL-6, TNF-α) triggered by localized tissue inflammation.',
      isHighValue: true,
      unlockedEvidenceId: 'ev2-fever-100',
      highlightedTerms: ['leukocytosis'],
    },
    {
      id: 'q2-hobby',
      category: 'Lifestyle & Environment',
      question: 'What kind of drivetrain is your robotics team building for regionals?',
      patientResponse:
        'A swerve-drive robot—though honestly I cannot focus on coding right now with my side hurting.',
      clinicalSignificance:
        'Irrelevant distraction: pleasant rapport-building does not gather diagnostic clinical evidence.',
      isHighValue: false,
    },
  ],
  caseTermIds: [
    'appendicitis',
    'peritoneum',
    'leukocytosis',
    'visceral-pain',
    'somatic-pain',
    'cecum',
    'tachycardia',
  ],
  wordBuilderTermId: 'appendicitis',
  anatomyDiagramType: 'abdominal',
  anatomyStructures: [
    {
      id: 'cecum',
      name: 'Cecum & Ileocecal Junction',
      directionOrRegion: 'Right Lower Quadrant (RLQ / Right Iliac Fossa)',
      cavity: 'Abdominopelvic cavity',
      tissueType: 'Simple columnar mucosal epithelium over smooth muscle layers (muscularis externa)',
      bloodSupply: 'Ileocolic artery (branch of superior mesenteric artery)',
      innervation: 'Autonomic enteric & superior mesenteric plexus',
      microscopicFeature: 'Peyer’s patches & abundant lymphoid follicles in submucosa',
      caseRelevance: 'The cecum marks the start of the large intestine; the appendix opens directly into its posteromedial base.',
    },
    {
      id: 'appendix',
      name: 'Vermiform Appendix',
      directionOrRegion: 'Posteromedial Cecum (RLQ; variable tip positions: retrocecal, pelvic, subcecal, pre-ileal)',
      cavity: 'Abdominopelvic cavity (intraperitoneal)',
      tissueType: 'Tubular gastrointestinal mucosa with dense gut-associated lymphoid tissue (GALT)',
      bloodSupply: 'Appendicular artery (an end-artery off the ileocolic artery)',
      innervation: 'Visceral sympathetic afferents (T10 spinal cord segment -> umbilical referral)',
      microscopicFeature: 'Narrow blind-ending lumen prone to obstruction by fecaliths or lymphoid hyperplasia',
      caseRelevance: 'Because the appendicular artery is an end-artery, rising intraluminal pressure compromises blood flow, causing ischemia and bacterial invasion.',
    },
    {
      id: 'peritoneum',
      name: 'Parietal Peritoneum (RLQ)',
      directionOrRegion: 'Lines internal anterior & lateral abdominal wall',
      cavity: 'Peritoneal cavity boundary',
      tissueType: 'Mesothelium (simple squamous epithelium) supported by connective tissue',
      bloodSupply: 'Intercostal, subcostal, and lumbar body-wall vessels',
      innervation: 'Somatic spinal nerves (sharp, well-localized pain)',
      microscopicFeature: 'Thin serous lubricating layer reducing organ friction',
      caseRelevance: 'Contact between the swollen appendix and RLQ parietal peritoneum shifts Jordan’s pain from vague umbilical ache to sharp focal tenderness.',
    },
    {
      id: 'small-intestine',
      name: 'Small Intestine (Ileum)',
      directionOrRegion: 'Central abdominal region draining toward RLQ',
      cavity: 'Abdominopelvic cavity',
      tissueType: 'Villus-lined absorptive columnar mucosa & smooth muscle',
      bloodSupply: 'Superior mesenteric artery branches',
      innervation: 'Autonomic mesenteric plexus (T9–T11 visceral referral)',
      microscopicFeature: 'Intestinal villi & microvilli maximizing surface area',
      caseRelevance: 'Shares midgut embryonic T10 visceral nerve pathways with the appendix, explaining early periumbilical pain.',
    },
  ],
  anatomyChallenge: {
    prompt: 'Inspect the RLQ schematic and select the blind-ending tubular structure attached to the cecum.',
    targetStructureId: 'appendix',
    pathwayPrompt: 'Order the anatomical and neuro-sensory progression explaining why appendiceal pain shifts location:',
    correctPathwayOrder: [
      'Appendiceal lumen obstruction & distension',
      'Visceral afferent signaling to T10 (periumbilical ache)',
      'Transmural inflammation reaches outer serosa',
      'Parietal peritoneum irritation (focal RLQ somatic pain)',
    ],
    explanation:
      'Early stretch activates diffuse midgut T10 visceral fibers (belly button region), while later peritoneal contact stimulates sharp somatic nerves directly over the RLQ.',
  },
  scienceLessons: [
    {
      id: 'c2-l1',
      number: 1,
      title: 'Abdominal Quadrants & Digestive Anatomy',
      discipline: 'Human Anatomy',
      summary: 'Clinicians divide the abdomen into four quadrants centered at the umbilicus to localize underlying organs systematically.',
      levels: {
        foundation:
          'Imagine intersecting horizontal and vertical lines crossing at the belly button (umbilicus). This creates four quadrants: Right Upper (RUQ), Left Upper (LUQ), Right Lower (RLQ), and Left Lower (LLQ). The cecum and appendix sit in the RLQ.',
        advanced:
          'The ileocecal junction connects the terminal ileum to the cecum in the right iliac fossa. Clinicians often reference McBurney’s point—one-third the distance from the right anterior superior iliac spine to the umbilicus—as a surface landmark over the appendiceal base.',
        premed:
          'Anatomical variability matters clinically: while the appendiceal base consistently joins the posteromedial cecum where the taeniae coli converge, the tip can lie retrocecal (~65%), pelvic (~30%), or pre-/post-ileal, altering focal tenderness or bladder irritation.',
      },
      keyTerms: ['cecum', 'appendicitis'],
      interactiveLabId: 'appendix-anatomy-lab',
      applicationQuestion: {
        prompt: 'Why can two patients with acute appendicitis occasionally describe slightly different focal tenderness?',
        options: [
          'The tip of the appendix can occupy retrocecal, pelvic, or subcecal positions relative to the cecum',
          'The appendix migrates between the left chest and right shoulder',
          'The cecum is located inside the left upper quadrant',
          'The appendix lacks any connection to the large intestine',
        ],
        correctIndex: 0,
        explanation:
          'Although the base is anchored to the cecum in the RLQ, the free tip’s orientation (retrocecal vs pelvic) influences which neighboring structures become irritated.',
        hint: 'Toggle the appendix positions in the Abdominal Anatomy explorer.',
      },
      sources: [
        {
          title: 'The Small and Large Intestines — Anatomy and Physiology 2e',
          organization: 'OpenStax',
          url: 'https://openstax.org/details/books/anatomy-and-physiology-2e',
        },
      ],
    },
    {
      id: 'c2-l2',
      number: 2,
      title: 'Visceral vs. Somatic Pain & The Peritoneum',
      discipline: 'Neuroanatomy & Physiology',
      summary: 'Different sensory nerve types innervating organs versus the body wall explain why Jordan’s pain shifted from vague to pinpoint.',
      levels: {
        foundation:
          'Internal organs (viscera) have nerves that detect stretching, producing dull, hard-to-locate pain near the middle of the belly. The inner lining of the abdominal wall (parietal peritoneum) has sharp-pain nerves that pinpoint exact trouble spots.',
        advanced:
          'Embryologically, the appendix derives from the midgut, whose unmyelinated C-fiber visceral afferents enter spinal cord segments T10 (dermatome of the umbilicus). Once inflammation touches the parietal peritoneum, myelinated A-delta somatic nerves localize sharp pain to the RLQ.',
        premed:
          'Rebound tenderness and pain exacerbated by cough or heel-drop reflect peritoneal friction along somatically innervated parietal mesothelium—making physical exam localization an anatomical diagnostic clue.',
      },
      keyTerms: ['visceral-pain', 'somatic-pain', 'peritoneum'],
      applicationQuestion: {
        prompt: 'What anatomical event causes Jordan’s pain to feel sharper when coughing or walking?',
        options: [
          'Inflammation has irritated the somatically innervated parietal peritoneum of the right lower abdominal wall',
          'The stomach has stopped secreting hydrochloric acid',
          'The heart has shifted toward the right lower quadrant',
          'Visceral nerves suddenly transform into motor neurons',
        ],
        correctIndex: 0,
        explanation:
          'Somatic spinal nerves innervating the parietal peritoneum respond sharply to mechanical stretching or vibration caused by movement and coughing.',
        hint: 'Contrast visceral peritoneum/organ stretch with parietal peritoneum irritation.',
      },
      sources: [
        {
          title: 'Sensory Pathways & Referred Pain',
          organization: 'OpenStax Anatomy & Physiology 2e',
          url: 'https://openstax.org/details/books/anatomy-and-physiology-2e',
        },
      ],
    },
    {
      id: 'c2-l3',
      number: 3,
      title: 'Inflammation, Leukocytes & Immune Cascades',
      discipline: 'Immunology & Pathology',
      summary: 'Luminal blockage triggers tissue injury, innate immune signaling, neutrophil recruitment, and systemic leukocytosis.',
      levels: {
        foundation:
          'When the narrow tube of the appendix gets blocked, trapped fluid and bacteria irritate the wall. Damaged cells release chemical alarms that summon white blood cells (leukocytes) and raise body temperature slightly to help fight microbes.',
        advanced:
          'Resident macrophages detect pathogen-associated molecular patterns (PAMPs) and release cytokines (IL-1, IL-6, TNF-α) plus chemokines (CXCL8/IL-8). Bone marrow releases neutrophils into the bloodstream (leukocytosis), which extravasate into the appendiceal wall.',
        premed:
          'Because the appendicular artery lacks collateral circulation, rising intraluminal pressure compromises venous outflow first, then arteriolar perfusion—leading to mucosal hypoxia, bacterial translocation across the wall, and risk of perforation if untreated.',
      },
      keyTerms: ['leukocytosis', 'appendicitis'],
      interactiveLabId: 'inflammation-lab',
      applicationQuestion: {
        prompt: 'Why does an elevated WBC count (14.2 × 10⁹/L) support appendicitis without proving it alone?',
        options: [
          'Leukocytosis indicates systemic inflammation or infection anywhere in the body, so imaging is needed to confirm the anatomical source',
          'White blood cells are only manufactured inside the appendix',
          'WBC counts are always 0 in gastroenteritis and urinary infections',
          'WBC counts directly show the exact diameter of the appendix in millimeters',
        ],
        correctIndex: 0,
        explanation:
          'Laboratory blood counts detect a systemic immune response, whereas imaging (such as ultrasound) visualizes the specific anatomical structure involved.',
        hint: 'Distinguish systemic inflammatory evidence from anatomical localization.',
      },
      sources: [
        {
          title: 'Appendicitis Overview',
          organization: 'NIDDK',
          url: 'https://www.niddk.nih.gov/',
        },
      ],
    },
    {
      id: 'c2-l4',
      number: 4,
      title: 'Supportive Labs vs. Diagnostic Imaging',
      discipline: 'Diagnostic Reasoning & Radiology',
      summary: 'Ultrasound uses high-frequency sound waves without ionizing radiation to inspect appendiceal diameter and compressibility.',
      levels: {
        foundation:
          'Blood tests tell doctors that the immune system is fighting inflammation, while ultrasound uses safe sound waves to take real-time pictures inside the abdomen to see whether the appendix is swollen.',
        advanced:
          'Graded-compression ultrasonography is often preferred first in pediatric and adolescent patients because it avoids ionizing radiation. Signs supporting appendicitis include a blind-ending tubular structure >6 mm in diameter that does not compress under gentle probe pressure.',
        premed:
          'Clinicians synthesize pre-test probability, inflammatory biomarkers (WBC, CRP), and imaging sensitivity/specificity. Normal urinalysis helps exclude pyelonephritis or nephrolithiasis, though mild sterile pyuria can occur if an inflamed pelvic appendix lies adjacent to the ureter.',
      },
      keyTerms: ['leukocytosis', 'cecum'],
      applicationQuestion: {
        prompt: 'Why is ultrasound especially valuable for evaluating suspected appendicitis in a 17-year-old student?',
        options: [
          'It provides direct anatomical evidence of appendiceal swelling without exposing a young patient to ionizing radiation',
          'It replaces the need for ever talking to the patient',
          'It surgically removes the appendix using sound waves',
          'It measures serum ferritin levels',
        ],
        correctIndex: 0,
        explanation:
          'Diagnostic stewardship balances diagnostic accuracy with radiation safety, especially in pediatric and adolescent care.',
        hint: 'Consider both anatomical confirmation and adolescent safety.',
      },
      sources: [
        {
          title: 'Diagnosing Appendicitis',
          organization: 'MedlinePlus',
          url: 'https://medlineplus.gov/',
        },
      ],
    },
    {
      id: 'c2-l5',
      number: 5,
      title: 'Surgical Care Principles, Team Roles & Wound Healing',
      discipline: 'Surgery & Medical Ethics',
      summary: 'Safe surgical care integrates prompt clinical evaluation, coordinated multidisciplinary teams, infection prevention, and staged tissue repair.',
      levels: {
        foundation:
          'Suspected appendicitis requires prompt evaluation by real healthcare professionals because a swollen appendix can rupture if delayed. In the hospital, a whole team—surgeons, anesthesiologists, nurses, and radiologists—works together to keep patients safe and help tissues heal afterward.',
        advanced:
          'Broadly, surgical care follows strict safety checklists (patient identity, surgical site, antibiotic prophylaxis, sterile technique) and physiological monitoring. Following tissue closure, wound healing progresses through hemostasis, inflammation, proliferation (fibroblasts & angiogenesis), and remodeling.',
        premed:
          'Collaborative perioperative medicine pairs anatomical pathology confirmation with infection control and enhanced recovery physiology. Educationally, understanding team roles and tissue healing science prepares future clinicians without substituting for supervised medical training.',
      },
      keyTerms: ['appendicitis', 'peritoneum'],
      interactiveLabId: 'surgical-team-lab',
      applicationQuestion: {
        prompt: 'Which action is medically appropriate when a student exhibits classic progressive RLQ abdominal pain and fever?',
        options: [
          'Seek prompt in-person evaluation from qualified physicians or emergency clinicians',
          'Wait several days at home while taking strong painkillers to mask symptoms',
          'Attempt home physical maneuvers to force the pain away',
          'Ignore the fever because blood tests are optional',
        ],
        correctIndex: 0,
        explanation:
          'Prompt professional medical evaluation is essential in suspected acute appendicitis to evaluate the patient safely and prevent complications such as perforation.',
        hint: 'Focus on patient safety and timely clinical evaluation.',
      },
      sources: [
        {
          title: 'Appendicitis Treatment & Care Principles',
          organization: 'NIDDK',
          url: 'https://www.niddk.nih.gov/',
        },
      ],
    },
  ],
  labTests: [
    {
      id: 'lab2-cbc',
      name: 'Complete Blood Count (CBC) with Differential',
      category: 'Hematology',
      measures: 'Total white blood cell count and neutrophil proportion alongside red blood cells and platelets',
      unit: '× 10⁹/L',
      referenceInterval: '~4.5–11.0 × 10⁹/L (varies by age and laboratory analyzer)',
      referenceContextNote: 'Simulated educational data. White blood cell counts can rise in many bacterial, inflammatory, or stress conditions.',
      patientResult: 'WBC: 14.2 × 10⁹/L (Elevated, 82% neutrophils) · Hemoglobin: 14.1 g/dL (Normal)',
      isAbnormal: true,
      isHighYield: true,
      scientificInterpretation:
        'Neutrophil-predominant leukocytosis confirms an active acute inflammatory response, supporting bacterial/acute tissue inflammation rather than simple constipation.',
      limitations:
        'Elevated WBC signals systemic inflammation—it does NOT identify which organ is inflamed.',
      unlockedEvidenceId: 'ev2-wbc-elevated',
    },
    {
      id: 'lab2-crp',
      name: 'C-Reactive Protein (CRP)',
      category: 'Blood Chemistry',
      measures: 'Hepatic acute-phase reactant protein rising during tissue inflammation',
      unit: 'mg/L',
      referenceInterval: '< 5 mg/L (assay-dependent)',
      referenceContextNote: 'Simulated educational data.',
      patientResult: '28 mg/L (Elevated)',
      isAbnormal: true,
      isHighYield: true,
      scientificInterpretation:
        'Elevated CRP reinforces active inflammatory signaling (IL-6 driven hepatic synthesis), aligning with acute tissue injury.',
      limitations:
        'Non-specific marker: elevated in many infections and inflammatory states; must be paired with exam and imaging.',
      unlockedEvidenceId: 'ev2-crp-elevated',
    },
    {
      id: 'lab2-ua',
      name: 'Urinalysis (Dipstick & Microscopy)',
      category: 'Imaging & Microbiology',
      measures: 'Urine leukocytes, nitrites, glucose, blood, and specific gravity',
      unit: 'Qualitative / microscopic cells per HPF',
      referenceInterval: 'Negative leukocyte esterase, negative nitrites, negative blood',
      referenceContextNote: 'Simulated educational data.',
      patientResult: 'Leukocyte esterase: Negative · Nitrites: Negative · Glucose: Negative · Blood: Negative',
      isAbnormal: false,
      isHighYield: true,
      scientificInterpretation:
        'Normal urinalysis makes urinary tract infection much less likely as the cause of Jordan’s RLQ pain and fever.',
      limitations:
        'Occasionally a pelvic appendix touching the bladder or ureter can cause mild white cells in urine without true UTI.',
      unlockedEvidenceId: 'ev2-ua-normal',
    },
    {
      id: 'lab2-us',
      name: 'Educational RLQ Abdominal Ultrasound Report',
      category: 'Imaging & Microbiology',
      measures: 'Sonographic anatomy of the right lower quadrant, appendix diameter, wall layers, and compressibility',
      unit: 'mm (outer diameter)',
      referenceInterval: 'Normal appendix ≤ 6 mm, compressible, no surrounding fluid',
      referenceContextNote: 'Simulated educational radiology report reviewed with Dr. Gabriel Santos.',
      patientResult:
        'Non-compressible, blind-ending tubular structure arising from cecum measuring 9.4 mm in outer diameter with thickened wall and surrounding echogenic fat.',
      isAbnormal: true,
      isHighYield: true,
      scientificInterpretation:
        'Dr. Gabriel Santos notes: "These sonographic features localize the inflammation directly to a distended, non-compressible appendix in the RLQ, strongly supporting acute appendicitis."',
      limitations:
        'Ultrasound accuracy can be limited by bowel gas or retrocecal position; real clinicians combine physical exam, labs, and imaging.',
      unlockedEvidenceId: 'ev2-ultrasound-positive',
    },
    {
      id: 'lab2-ferritin',
      name: 'Serum Ferritin',
      category: 'Blood Chemistry',
      measures: 'Intracellular iron stores',
      unit: 'ng/mL',
      referenceInterval: '~20–200 ng/mL',
      referenceContextNote: 'Simulated educational data.',
      patientResult: '68 ng/mL (Within expected range)',
      isAbnormal: false,
      isHighYield: false,
      scientificInterpretation:
        'Normal ferritin does not distinguish among acute causes of RLQ abdominal pain and is low-yield in an acute abdomen workup.',
      limitations:
        'Ordering iron studies during acute abdominal pain adds delay without helping localize acute inflammation.',
    },
  ],
  evidenceItems: [
    {
      id: 'ev2-migrating-pain',
      source: 'Symptom',
      title: 'Periumbilical ache migrating to sharp RLQ tenderness',
      detail: 'Shifted from diffuse midline visceral pain to focal RLQ somatic pain worsened by movement.',
      caseId: 'case-002',
    },
    {
      id: 'ev2-anorexia-nausea',
      source: 'Symptom',
      title: 'Loss of appetite (anorexia) & mild nausea',
      detail: 'Refused dinner and breakfast without profuse watery diarrhea.',
      caseId: 'case-002',
    },
    {
      id: 'ev2-fever-100',
      source: 'Clinical Observation',
      title: 'Mild fever (38.1 °C) and heart rate 102 bpm',
      detail: 'Systemic inflammatory vital-sign response.',
      caseId: 'case-002',
    },
    {
      id: 'ev2-normal-bowel',
      source: 'Patient Statement',
      title: 'Normal bowel habits prior to onset',
      detail: 'No watery diarrhea or multi-day constipation.',
      caseId: 'case-002',
    },
    {
      id: 'ev2-no-dysuria',
      source: 'Patient Statement',
      title: 'No burning or urgency with urination',
      detail: 'Denies lower urinary tract symptoms.',
      caseId: 'case-002',
    },
    {
      id: 'ev2-wbc-elevated',
      source: 'Laboratory Result',
      title: 'CBC: WBC 14.2 × 10⁹/L (82% neutrophils)',
      detail: 'Neutrophil-predominant leukocytosis indicating acute inflammation.',
      caseId: 'case-002',
    },
    {
      id: 'ev2-crp-elevated',
      source: 'Laboratory Result',
      title: 'CRP: 28 mg/L (Elevated)',
      detail: 'Elevated acute-phase inflammatory marker.',
      caseId: 'case-002',
    },
    {
      id: 'ev2-ua-normal',
      source: 'Laboratory Result',
      title: 'Urinalysis: Negative for infection or blood',
      detail: 'Rules against acute urinary tract infection.',
      caseId: 'case-002',
    },
    {
      id: 'ev2-ultrasound-positive',
      source: 'Laboratory Result',
      title: 'RLQ Ultrasound: 9.4 mm non-compressible appendix',
      detail: 'Thickened appendiceal wall with periappendiceal inflammatory changes.',
      caseId: 'case-002',
    },
  ],
  hypotheses: [
    {
      id: 'appendicitis',
      name: 'Acute appendicitis',
      summary: 'Acute inflammation of the vermiform appendix progressing from visceral stretch to parietal peritoneal irritation.',
      isIntendedDiagnosis: true,
      expectedEvidenceIds: [
        'ev2-migrating-pain',
        'ev2-ultrasound-positive',
        'ev2-wbc-elevated',
        'ev2-crp-elevated',
        'ev2-anorexia-nausea',
        'ev2-fever-100',
      ],
      contradictingEvidenceIds: [],
    },
    {
      id: 'gastroenteritis',
      name: 'Gastroenteritis',
      summary: 'Infectious or inflammatory irritation of stomach and intestines typically causing crampy diarrhea and vomiting.',
      isIntendedDiagnosis: false,
      expectedEvidenceIds: ['ev2-anorexia-nausea', 'ev2-fever-100'],
      contradictingEvidenceIds: ['ev2-normal-bowel', 'ev2-ultrasound-positive', 'ev2-migrating-pain'],
      whyLessSupported:
        'Jordan has no watery diarrhea or sick contacts, and gastroenteritis does not produce a 9.4 mm non-compressible appendix on ultrasound.',
    },
    {
      id: 'constipation',
      name: 'Constipation',
      summary: 'Delayed colonic transit causing abdominal fullness or cramping.',
      isIntendedDiagnosis: false,
      expectedEvidenceIds: [],
      contradictingEvidenceIds: ['ev2-normal-bowel', 'ev2-fever-100', 'ev2-wbc-elevated', 'ev2-ultrasound-positive'],
      whyLessSupported:
        'Normal recent bowel movements, fever (38.1 °C), elevated WBC/CRP, and focal RLQ ultrasound appendiceal inflammation contradict simple constipation.',
    },
    {
      id: 'uti',
      name: 'Urinary tract infection',
      summary: 'Bacterial infection of the bladder or urinary tract.',
      isIntendedDiagnosis: false,
      expectedEvidenceIds: ['ev2-fever-100', 'ev2-wbc-elevated'],
      contradictingEvidenceIds: ['ev2-no-dysuria', 'ev2-ua-normal', 'ev2-ultrasound-positive'],
      whyLessSupported:
        'Jordan has no urinary burning or urgency, urinalysis is completely negative for leukocytes and nitrites, and ultrasound directly identifies appendiceal inflammation.',
    },
  ],
  causalChain: {
    prompt: 'Trace the physiological progression of Jordan’s acute abdominal condition:',
    stepsInOrder: [
      'Appendiceal lumen obstruction increases intraluminal pressure',
      'Early stretch triggers diffuse periumbilical visceral pain (T10)',
      'Venous congestion, bacterial invasion & neutrophil recruitment raise WBC/CRP',
      'Transmural inflammation irritates RLQ parietal peritoneum',
      'Sharp, localized RLQ somatic tenderness and 9.4 mm ultrasound finding',
    ],
    compensatoryNote:
      'Because progressive appendiceal swelling compromises end-artery perfusion and risks perforation, suspected appendicitis requires prompt professional medical evaluation.',
  },
  expectedStructureIds: ['appendix', 'cecum', 'peritoneum'],
  grandRounds: {
    mentorId: 'amara-mensah',
    openingStatement:
      'Excellent clinical correlation. You combined anatomical neuro-pathways with inflammatory biomarkers and targeted ultrasound imaging.',
    intendedDiagnosisLabel: 'Acute Appendicitis',
    evidenceSummary:
      'Migrating periumbilical-to-RLQ pain, anorexia, mild fever (38.1 °C), neutrophilic leukocytosis (14.2 × 10⁹/L), elevated CRP (28 mg/L), negative urinalysis, and a 9.4 mm non-compressible appendix on RLQ ultrasound form a cohesive picture of acute appendicitis.',
    normalPhysiology:
      'Normally, the appendix is a narrow, compressible tubular pouch emptying freely into the cecum, lined by intact lymphoid mucosa and perfused by the appendicular artery.',
    diseaseMechanism:
      'Obstruction of the narrow lumen traps mucus and bacteria, raising wall pressure. Early stretching activates midgut visceral afferents (felt near the umbilicus). As inflammation spreads outward and neutrophils infiltrate the wall, the swollen appendix contacts the somatically innervated parietal peritoneum—producing sharp RLQ pain.',
    competingExplanationsNote:
      'Gastroenteritis lacks diarrhea and cannot produce focal appendiceal enlargement; constipation does not explain fever, high WBC/CRP, or ultrasound findings; and UTI is refuted by normal urinalysis and absence of dysuria.',
    additionalInfoNeeded:
      'In clinical practice, a surgeon performs a careful abdominal physical examination (checking guarding, rebound, and Rovsing/psoas signs), monitors hydration, and reviews surgical versus antibiotic-first options depending on imaging and patient factors.',
    specialistsInvolved: [
      'General or Pediatric Surgeon',
      'Emergency Medicine Physician',
      'Diagnostic Radiologist',
      'Anesthesiologist & Perioperative Nursing Team',
    ],
    surgicalOrSafetyNote:
      'Patient Safety Reminder: Suspected appendicitis requires prompt in-person medical evaluation. This educational simulation teaches anatomy, inflammation, and multidisciplinary care principles—never self-diagnosis or procedural instructions.',
    reviewTopics: [
      'Visceral (T10) vs. Somatic (Parietal Peritoneal) Pain',
      'Anatomical Variants of the Appendix Tip',
      'Systemic Inflammation (WBC/CRP) vs. Localizing Ultrasound',
      'Stages of Surgical Wound Healing',
    ],
  },
};
