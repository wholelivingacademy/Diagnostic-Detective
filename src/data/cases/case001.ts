import { CaseDefinition } from '../../types/game';

export const CASE_001: CaseDefinition = {
  id: 'case-001',
  number: '001',
  title: 'The Mystery of the Missing Energy',
  subtitle: 'Progressive exertional fatigue in a competitive track athlete',
  specialty: 'Hematology & Sports Physiology',
  bodySystem: 'Hematology & Cardiopulmonary',
  difficulty: 'Intermediate',
  leadMentorId: 'leila-hassan',
  patient: {
    name: 'Maya Thompson',
    age: 16,
    pronouns: 'she/her',
    background: 'High school junior, varsity 800-meter and 1600-meter track athlete.',
    chiefComplaint:
      'Worsening race times, unusual breathlessness during warm-ups, fatigue, and occasional lightheadedness over the past several weeks.',
    vitals: {
      heartRate: '94 bpm (resting, slightly brisk)',
      bloodPressure: '108 / 68 mmHg',
      respiratoryRate: '16 breaths/min',
      temperature: '36.8 °C (98.2 °F)',
      spo2: '98% on room air',
    },
    briefingNarrative: [
      'Maya Thompson has trained diligently with her school track team for three years and normally finishes her 1600-meter intervals strong. Over the past five weeks, however, her split times have steadily slowed by nearly twenty seconds.',
      'During practice runs she used to handle comfortably, she now experiences heavy legs, early dyspnea, and occasional brief lightheadedness when standing quickly after intervals. She feels frustrated because she has not missed workouts and goes to bed on schedule.',
      'A pulse oximeter clipped to her finger at rest reads 98% oxygen saturation. How can a healthy-appearing athlete with normal resting oxygen saturation feel like her muscles are running out of oxygen?',
    ],
    mysteryPrompt:
      'Determine why Maya’s working tissues may be receiving inadequate oxygen despite a reassuring 98% peripheral oxygen saturation reading.',
  },
  interviewQuestions: [
    {
      id: 'q1-onset',
      category: 'Onset & Duration',
      question: 'When did you first notice your running times dropping, and did the fatigue start suddenly or gradually?',
      patientResponse:
        'It crept up gradually over the last five or six weeks. At first I just thought I had heavy legs after a hard meet, then even easy recovery runs started feeling like uphill sprints.',
      clinicalSignificance:
        'A gradual, progressive decline over weeks points away from an acute infection or sudden dehydration and favors a slowly developing physiological deficit.',
      isHighValue: true,
      unlockedEvidenceId: 'ev-gradual-onset',
      highlightedTerms: ['dyspnea'],
    },
    {
      id: 'q1-exertion',
      category: 'Associated Symptoms',
      question: 'What exactly happens to your breathing and energy during workouts you previously handled easily?',
      patientResponse:
        'My heart pounds hard right away, I get short of breath much earlier than my teammates, and sometimes I feel briefly lightheaded when I stop running.',
      clinicalSignificance:
        'Early exertional dyspnea, brisk heart rate, and lightheadedness during familiar workloads suggest reduced oxygen delivery or reduced circulatory reserve.',
      isHighValue: true,
      unlockedEvidenceId: 'ev-exertion-symptoms',
      highlightedTerms: ['dyspnea', 'tachycardia', 'hypoxia'],
    },
    {
      id: 'q1-respiratory',
      category: 'Associated Symptoms',
      question: 'Do you ever notice wheezing, chest tightness, or a persistent cough during cold mornings or after runs?',
      patientResponse:
        'No coughing fits and no wheezing at all. I feel out of breath, like my muscles are starved for air, not like my airways are whistling or tight.',
      clinicalSignificance:
        'Absence of wheezing or cough makes exercise-induced bronchoconstriction less likely as the primary driver, directing attention beyond airway narrowing.',
      isHighValue: true,
      unlockedEvidenceId: 'ev-no-wheeze',
    },
    {
      id: 'q1-sleep',
      category: 'Lifestyle & Environment',
      question: 'How many hours of sleep are you getting on school nights, and do you wake up feeling unrefreshed?',
      patientResponse:
        'I guard my sleep carefully because of track—lights out by 10:00 PM, up at 6:30 AM. I sleep soundly through the night, though lately I still feel drained by afternoon.',
      clinicalSignificance:
        'Consistent 8.5-hour sleep rules out simple sleep deprivation as the sole explanation for her worsening athletic tolerance.',
      isHighValue: true,
      unlockedEvidenceId: 'ev-good-sleep',
    },
    {
      id: 'q1-nutrition',
      category: 'Nutrition & Activity',
      question: 'Walk me through what a typical day of meals looks like for you, including protein and iron-rich foods.',
      patientResponse:
        'I mostly grab toast or oatmeal for breakfast, pasta or salads for lunch, and rarely eat red meat, beans, or fortified cereals. I drink plenty of water with electrolytes during practice.',
      clinicalSignificance:
        'Low dietary iron intake combined with high endurance training demands increases vulnerability to negative iron balance, while good hydration makes dehydration unlikely.',
      isHighValue: true,
      unlockedEvidenceId: 'ev-low-iron-diet',
    },
    {
      id: 'q1-menstrual',
      category: 'Normal Functioning',
      question: 'Privately and respectfully—have you noticed any changes in your menstrual cycle, such as unusually heavy or prolonged bleeding?',
      patientResponse:
        'Actually, yes. Over the last few months my periods have been lasting seven or eight days and have been quite heavy compared to last year. I did not realize that could affect my track times.',
      clinicalSignificance:
        'Heavy menstrual bleeding is one of the most common causes of ongoing iron loss in adolescent female athletes, directly depleting iron stores over time.',
      isHighValue: true,
      unlockedEvidenceId: 'ev-heavy-menstruation',
      highlightedTerms: ['hematology'],
    },
    {
      id: 'q1-family',
      category: 'Family History',
      question: 'Does anyone in your immediate family have inherited blood conditions such as sickle cell trait, thalassemia, or bleeding disorders?',
      patientResponse:
        'No one in my family has been diagnosed with an inherited blood condition, and my older sister runs college cross-country without any issues.',
      clinicalSignificance:
        'Helps assess whether a congenital hemoglobinopathy is likely, though laboratory testing is still essential to evaluate red blood cell indices.',
      isHighValue: true,
    },
    {
      id: 'q1-shoes',
      category: 'Lifestyle & Environment',
      question: 'Did you switch to a different brand of running spikes or insoles right before your times slowed down?',
      patientResponse:
        'I bought the exact same model of training shoes I wore last season.',
      clinicalSignificance:
        'Low-yield question for systemic symptoms: footwear changes can cause localized foot or shin soreness, not lightheadedness and exertional breathlessness.',
      isHighValue: false,
    },
    {
      id: 'q1-locker',
      category: 'Lifestyle & Environment',
      question: 'What color is your team warm-up jacket, and do you prefer morning or afternoon meets?',
      patientResponse:
        'Navy blue, and usually afternoon meets—though I feel tired even during morning jogs now.',
      clinicalSignificance:
        'Irrelevant distraction: learning to separate clinically informative questions from non-diagnostic details protects investigation focus.',
      isHighValue: false,
    },
  ],
  caseTermIds: [
    'hematology',
    'erythrocyte',
    'dyspnea',
    'tachycardia',
    'hypoxia',
    'microcytic',
    'hypochromic',
    'ferritin',
    'erythropoietin',
  ],
  wordBuilderTermId: 'microcytic',
  anatomyDiagramType: 'cardiopulmonary',
  anatomyStructures: [
    {
      id: 'alveoli',
      name: 'Pulmonary Alveoli',
      directionOrRegion: 'Superior thoracic cavity (within bilateral lungs)',
      cavity: 'Thoracic cavity (pleural cavities)',
      tissueType: 'Simple squamous epithelium (Type I pneumocytes) for thin gas diffusion',
      bloodSupply: 'Pulmonary capillaries derived from pulmonary arteries',
      innervation: 'Autonomic pulmonary plexus (vagus & sympathetic fibers)',
      microscopicFeature: '0.5 µm respiratory membrane separating alveolar air from capillary blood',
      caseRelevance: 'Oxygen diffuses normally across Maya’s alveoli—explaining her 98% SpO2—so the bottleneck lies downstream in oxygen transport capacity.',
    },
    {
      id: 'left-heart',
      name: 'Left Atrium & Left Ventricle',
      directionOrRegion: 'Medial-left thoracic cavity (middle mediastinum)',
      cavity: 'Pericardial cavity within thoracic cavity',
      tissueType: 'Thick cardiac muscle (myocardium) lined by endocardium',
      bloodSupply: 'Left coronary artery (LAD & circumflex branches)',
      innervation: 'Cardiac autonomic plexus (SA/AV nodal modulation)',
      microscopicFeature: 'Branched striated cardiomyocytes joined by intercalated discs',
      caseRelevance: 'Pumps oxygenated blood into the systemic aorta; increases heart rate (tachycardia) to compensate when blood carries less O2 per liter.',
    },
    {
      id: 'systemic-capillaries',
      name: 'Skeletal Muscle Capillary Bed',
      directionOrRegion: 'Peripheral limbs (quadriceps, gastrocnemius, hamstrings)',
      cavity: 'Appendicular musculoskeletal compartments',
      tissueType: 'Single-layer endothelium with basement membrane',
      bloodSupply: 'Arterioles branching from femoral and tibial arteries',
      innervation: 'Sympathetic vasomotor tone & local metabolic vasodilation',
      microscopicFeature: 'Narrow lumen forcing erythrocytes single-file for maximal O2 unloading',
      caseRelevance: 'During track sprints, active muscle mitochondria demand high O2 unloading; reduced hemoglobin content causes premature fatigue.',
    },
    {
      id: 'bone-marrow',
      name: 'Red Bone Marrow',
      directionOrRegion: 'Axial skeleton & proximal epiphyses (sternum, iliac crest, ribs)',
      cavity: 'Medullary spaces of spongy (trabecular) bone',
      tissueType: 'Hematopoietic reticular connective tissue',
      bloodSupply: 'Nutrient arteries and marrow sinusoids',
      innervation: 'Autonomic vasomotor nerves',
      microscopicFeature: 'Erythroblastic islands surrounding central macrophages that supply iron',
      caseRelevance: 'Site of erythropoiesis; without adequate iron, erythroblasts produce smaller (microcytic), paler (hypochromic) erythrocytes.',
    },
  ],
  anatomyChallenge: {
    prompt: 'Click the structure responsible for manufacturing erythrocytes when stimulated by renal erythropoietin.',
    targetStructureId: 'bone-marrow',
    pathwayPrompt: 'Arrange the anatomical pathway of an oxygen molecule from inhaled air to active track muscle:',
    correctPathwayOrder: [
      'Pulmonary Alveoli',
      'Pulmonary Capillaries & Veins',
      'Left Atrium & Left Ventricle',
      'Systemic Arteries & Muscle Capillaries',
    ],
    explanation:
      'Oxygen diffuses across alveoli into pulmonary capillaries, travels via pulmonary veins to the left heart, and is pumped through systemic arteries to tissue capillaries.',
  },
  scienceLessons: [
    {
      id: 'c1-l1',
      number: 1,
      title: 'Composition and Functions of Blood',
      discipline: 'Human Anatomy & Physiology',
      summary: 'Blood is a specialized connective tissue composed of liquid plasma and formed cellular elements that transport gases, nutrients, and immune signals.',
      levels: {
        foundation:
          'Blood consists of about 55% liquid plasma (water, proteins, salts, and dissolved nutrients) and 45% formed elements: red blood cells (erythrocytes), white blood cells (leukocytes), and platelets (thrombocytes). Red blood cells carry oxygen from the lungs to tissues.',
        advanced:
          'Hematocrit measures the volume percentage of erythrocytes in whole blood (typically ~36–44% in adolescent females). Plasma proteins such as albumin maintain osmotic balance, while transferrin binds and transports ferric iron (Fe³⁺) between storage sites and marrow.',
        premed:
          'Whole blood viscosity and oxygen flux depend on hematocrit and plasma rheology. While dissolved O2 obeys Henry’s Law (0.003 mL O2/dL per mmHg PaO2), >98% of arterial oxygen content depends on erythrocyte hemoglobin concentration rather than plasma solubility.',
      },
      keyTerms: ['hematology', 'erythrocyte'],
      interactiveLabId: 'blood-cell-lab',
      applicationQuestion: {
        prompt: 'If Maya’s white blood cell count is normal (6.5 × 10⁹/L) while her hemoglobin is low (9.8 g/dL), which blood compartment is primarily affected?',
        options: [
          'Erythrocytes and their oxygen-carrying protein hemoglobin',
          'Plasma electrolytes and water volume alone',
          'Platelet clotting cascades',
          'Lymphatic drainage vessels',
        ],
        correctIndex: 0,
        explanation:
          'A low hemoglobin with normal leukocytes points directly toward an erythrocyte production or iron-availability limitation rather than acute infection.',
        hint: 'Check which formed element contains hemoglobin.',
      },
      sources: [
        {
          title: 'An Overview of Blood — Anatomy and Physiology 2e',
          organization: 'OpenStax',
          url: 'https://openstax.org/details/books/anatomy-and-physiology-2e',
        },
        {
          title: 'Blood Disorders & Hematology Basics',
          organization: 'NHLBI',
          url: 'https://www.nhlbi.nih.gov/',
        },
      ],
    },
    {
      id: 'c1-l2',
      number: 2,
      title: 'Erythrocytes and Their Adaptations',
      discipline: 'Cell Biology & Histology',
      summary: 'Mature erythrocytes shed their nucleus and mitochondria, adopting a flexible biconcave shape optimized for rapid gas exchange.',
      levels: {
        foundation:
          'Red blood cells are shaped like flattened discs dimpled on both sides (biconcave). This shape gives them extra surface area to absorb and release oxygen quickly and lets them bend through tiny capillaries.',
        advanced:
          'By ejecting their nucleus and mitochondria during maturation, erythrocytes maximize intracellular space for hemoglobin (~270 million molecules per cell) and rely on anaerobic glycolysis so they do not consume the oxygen they transport.',
        premed:
          'Spectrin-ankyrin cytoskeletal lattices sustain biconcave deformability across 3 µm splenic slits. In iron deficiency, delayed hemoglobinization permits extra mitotic divisions during erythroblast maturation, yielding smaller (microcytic, low MCV) and paler (hypochromic) cells.',
      },
      keyTerms: ['erythrocyte', 'microcytic', 'hypochromic'],
      interactiveLabId: 'blood-comparison',
      applicationQuestion: {
        prompt: 'Why is Maya’s Mean Corpuscular Volume (MCV) of 72 fL a critical clue?',
        options: [
          'It shows her red blood cells are abnormally small (microcytic), consistent with impaired hemoglobin synthesis',
          'It proves her red blood cells have exploded from excess water intake',
          'It measures how fast her lungs inflate during sprints',
          'It indicates elevated white blood cell division',
        ],
        correctIndex: 0,
        explanation:
          'MCV measures average erythrocyte volume in femtoliters. Low MCV (microcytosis) narrows the differential diagnosis toward conditions limiting hemoglobin synthesis, especially iron deficiency.',
        hint: 'Look up "microcytic" in the medical terminology card.',
      },
      sources: [
        {
          title: 'Erythrocytes — Anatomy and Physiology 2e',
          organization: 'OpenStax',
          url: 'https://openstax.org/details/books/anatomy-and-physiology-2e',
        },
      ],
    },
    {
      id: 'c1-l3',
      number: 3,
      title: 'Bone Marrow and Erythropoiesis',
      discipline: 'Physiology & Histology',
      summary: 'Red bone marrow continuously manufactures new erythrocytes in response to kidney-derived erythropoietin.',
      levels: {
        foundation:
          'Every second, your red bone marrow produces millions of new red blood cells to replace old ones. The kidneys monitor oxygen levels and release a messenger hormone called erythropoietin (EPO) when oxygen delivery drops.',
        advanced:
          'Peritubular interstitial cells in the renal cortex stabilize hypoxia-inducible factor (HIF-2α) when tissue O2 falls, upregulating erythropoietin (EPO) transcription. EPO prevents apoptosis of marrow erythroid precursors, accelerating differentiation from proerythroblast to reticulocyte.',
        premed:
          'Effective erythropoiesis requires coordinated iron delivery via transferrin receptors (TfR1 / CD71) on erythroblasts alongside folate and vitamin B12 for DNA synthesis. When iron is scarce, EPO signaling cannot overcome the heme-assembly bottleneck.',
      },
      keyTerms: ['erythropoietin', 'ferritin'],
      applicationQuestion: {
        prompt: 'If Maya’s kidneys increase erythropoietin (EPO) output, why does her hemoglobin still remain low?',
        options: [
          'Bone marrow precursors lack sufficient iron to build hemoglobin inside the newly stimulated cells',
          'EPO stops working in adolescents under age 18',
          'Bone marrow produces platelets instead of red cells whenever EPO rises',
          'EPO destroys hemoglobin inside the lungs',
        ],
        correctIndex: 0,
        explanation:
          'Hormonal signaling (EPO) tells the factory to speed up, but without raw material (iron), hemoglobin synthesis remains rate-limited.',
        hint: 'Think of EPO as the signal and iron as a required building block.',
      },
      sources: [
        {
          title: 'Erythropoiesis & Hematopoiesis',
          organization: 'Khan Academy',
          url: 'https://www.khanacademy.org/science',
        },
      ],
    },
    {
      id: 'c1-l4',
      number: 4,
      title: 'Hemoglobin, Heme, and Iron',
      discipline: 'Biochemistry',
      summary: 'Each hemoglobin tetramer binds up to four oxygen molecules using four iron-containing heme prosthetic groups.',
      levels: {
        foundation:
          'Hemoglobin is the protein inside red blood cells that grabs oxygen in the lungs. Each hemoglobin molecule has four protein chains and four heme rings, each holding one iron atom (Fe²⁺) where oxygen attaches.',
        advanced:
          'Adult hemoglobin (HbA) is a tetramer of two α-globin and two β-globin subunits. Oxygen binding to one Fe²⁺ shifts the quaternary structure from the tense (T) to relaxed (R) state—cooperative binding that gives the oxygen-hemoglobin dissociation curve its sigmoidal shape.',
        premed:
          'Ferrous iron (Fe²⁺) coordinated inside protoporphyrin IX is essential for reversible O2 binding; oxidation to Fe³⁺ yields methemoglobin, which cannot bind O2. Heme deficiency also activates HRI kinase, phosphorylating eIF2α to downregulate globin translation so free globin chains do not precipitate.',
      },
      keyTerms: ['hypochromic', 'ferritin'],
      interactiveLabId: 'hemoglobin-builder',
      applicationQuestion: {
        prompt: 'How many oxygen molecules (O2) can one fully assembled adult hemoglobin molecule carry when all iron-containing heme sites are functional?',
        options: ['4 molecules of O2', '1 molecule of O2', '2 molecules of O2', '8 molecules of O2'],
        correctIndex: 0,
        explanation:
          'Each of the four globin subunits houses one heme group with one central Fe²⁺ atom, allowing each hemoglobin tetramer to bind 4 O2 molecules.',
        hint: 'Count the heme pockets in the Hemoglobin Builder lab.',
      },
      sources: [
        {
          title: 'Hemoglobin & Oxygen Transport',
          organization: 'OpenStax Biology 2e',
          url: 'https://openstax.org/details/books/biology-2e',
        },
      ],
    },
    {
      id: 'c1-l5',
      number: 5,
      title: 'Pulmonary and Systemic Circulation',
      discipline: 'Cardiovascular Physiology',
      summary: 'Oxygenated blood flows from pulmonary capillaries through the left heart into systemic arteries, where cardiac output adapts to oxygen demand.',
      levels: {
        foundation:
          'The right side of the heart pumps low-oxygen blood to the lungs to pick up oxygen. The left side pumps that oxygen-rich blood through the aorta and arteries to exercising muscles.',
        advanced:
          'Total oxygen delivery (DO2) equals Cardiac Output × Arterial Oxygen Content (CaO2). When anemia lowers CaO2, baroreceptor and chemoreceptor reflexes raise heart rate and stroke volume (higher cardiac output) to defend tissue oxygen delivery—explaining Maya’s brisk heart rate.',
        premed:
          'During maximal track exertion, healthy athletes rely on both increased cardiac output (up to 4–5× resting) and increased peripheral O2 extraction. When baseline CaO2 drops by ~35%, compensatory tachycardia hits cardiovascular ceiling earlier, capping VO2max.',
      },
      keyTerms: ['tachycardia', 'dyspnea'],
      interactiveLabId: 'oxygen-journey',
      applicationQuestion: {
        prompt: 'Why did Maya’s resting heart rate measure slightly brisk (94 bpm) and pound rapidly at the start of track intervals?',
        options: [
          'Her heart increases beat frequency to raise cardiac output and compensate for lower oxygen carried per deciliter of blood',
          'Her lungs are pushing blood backward into the aorta',
          'Her heart muscle is trying to cool down core body temperature',
          'Low white blood cells stimulate the sinoatrial node directly',
        ],
        correctIndex: 0,
        explanation:
          'Total oxygen delivery = Cardiac Output × Blood Oxygen Content. When blood oxygen content falls, cardiac output rises via heart rate to sustain tissue O2 supply.',
        hint: 'Consider the relationship between cardiac output and oxygen delivery.',
      },
      sources: [
        {
          title: 'Circulatory Pathways — Anatomy and Physiology 2e',
          organization: 'OpenStax',
          url: 'https://openstax.org/details/books/anatomy-and-physiology-2e',
        },
      ],
    },
    {
      id: 'c1-l6',
      number: 6,
      title: 'Alveoli and Gas Exchange',
      discipline: 'Respiratory Physiology',
      summary: 'Oxygen saturation (SpO2) reflects the percentage of available hemoglobin sites filled—not how much hemoglobin exists in total.',
      levels: {
        foundation:
          'In the lungs’ tiny air sacs (alveoli), oxygen crosses a paper-thin wall into the bloodstream. Pulse oximeters measure what percent of Maya’s hemoglobin molecules are carrying oxygen—not how many hemoglobin molecules she has!',
        advanced:
          'Partial pressure gradients (alveolar PO2 ~104 mmHg vs venous PO2 ~40 mmHg) drive O2 diffusion across the intact respiratory membrane. Therefore, Maya’s reduced pool of hemoglobin molecules still saturates to 98% in pulmonary capillaries, even though total blood oxygen content (mL O2/dL) is low.',
        premed:
          'SpO2 measures fractional oxyhemoglobin saturation [HbO2 / (HbO2 + deoxyHb)]. Because arterial CaO2 = (1.34 × [Hb] × SaO2) + (0.003 × PaO2), a drop in [Hb] from 14.0 to 9.8 g/dL slashes CaO2 from ~18.7 to ~13.2 mL O2/dL while leaving SpO2 completely normal at 98%.',
      },
      keyTerms: ['hypoxia', 'dyspnea'],
      interactiveLabId: 'o2-simulator',
      applicationQuestion: {
        prompt: 'How can Maya have a normal 98% SpO2 while still delivering less total oxygen to her leg muscles?',
        options: [
          'SpO2 measures percentage fullness of existing hemoglobin, not the reduced total number of hemoglobin molecules available',
          'Pulse oximeters only measure carbon dioxide in veins',
          '98% SpO2 indicates that oxygen cannot cross healthy alveoli',
          'Hemoglobin stops releasing oxygen whenever SpO2 is above 95%',
        ],
        correctIndex: 0,
        explanation:
          'Imagine half as many delivery trucks on the highway, each 98% full. Every truck is packed, yet far less total cargo reaches the destination.',
        hint: 'Test changing Hemoglobin vs SpO2 in the Oxygen Transport Simulator.',
      },
      sources: [
        {
          title: 'Gas Exchange & Pulse Oximetry Principles',
          organization: 'NHLBI',
          url: 'https://www.nhlbi.nih.gov/',
        },
      ],
    },
    {
      id: 'c1-l7',
      number: 7,
      title: 'Mitochondria, Cellular Respiration, and ATP',
      discipline: 'Cellular Biochemistry',
      summary: 'Oxygen acts as the final electron acceptor in mitochondrial oxidative phosphorylation; when scarce, muscle relies on lower-yield anaerobic pathways.',
      levels: {
        foundation:
          'Muscle cells burn fuel using mitochondria to make ATP, the cell’s usable energy currency. Oxygen is needed at the very last step to make large amounts of ATP. Without enough oxygen, cells switch to an emergency backup pathway (anaerobic glycolysis) that makes far less ATP and builds up fatigue.',
        advanced:
          'During aerobic respiration, NADH and FADH2 donate electrons to the mitochondrial inner membrane electron transport chain, where O2 serves as the terminal electron acceptor at Complex IV to sustain ~30–32 ATP per glucose. Under functional hypoxia, pyruvate diverts to lactate to regenerate NAD+ for 2 ATP/glucose glycolysis.',
        premed:
          'Decreased convective O2 delivery flattens mitochondrial PO2 gradient, limiting cytochrome c oxidase turnover. Rising ADP/AMP activates AMPK and accelerates glycolytic flux; accompanying H+ accumulation alongside inorganic phosphate impairs cross-bridge cycling and sarcoplasmic Ca²⁺ handling, producing muscular fatigue.',
      },
      keyTerms: ['hypoxia'],
      interactiveLabId: 'cellular-energy-lab',
      applicationQuestion: {
        prompt: 'What happens inside Maya’s muscle fibers when oxygen delivery cannot keep pace with an 800-meter sprint?',
        options: [
          'Oxidative phosphorylation slows and cells rely more on oxygen-independent glycolysis, producing less ATP per glucose',
          'Mitochondria produce 100 ATP per glucose using nitrogen instead of oxygen',
          'Muscle cells convert directly to photosynthesis',
          'Glucose permanently freezes inside the bloodstream',
        ],
        correctIndex: 0,
        explanation:
          'Cells possess oxygen-independent glycolysis (2 ATP/glucose), which sustains short bursts but cannot match aerobic ATP output (~30–32 ATP/glucose) required for sustained middle-distance racing.',
        hint: 'Compare aerobic vs oxygen-independent pathways in the Cellular Energy Lab.',
      },
      sources: [
        {
          title: 'Cellular Respiration — Biology 2e',
          organization: 'OpenStax',
          url: 'https://openstax.org/details/books/biology-2e',
        },
      ],
    },
    {
      id: 'c1-l8',
      number: 8,
      title: 'Iron Storage, Absorption, and Iron Deficiency',
      discipline: 'Pathophysiology & Nutrition',
      summary: 'Body iron balance depends on duodenal absorption versus ongoing physiological losses; depleted ferritin precedes overt anemia.',
      levels: {
        foundation:
          'Your body carefully recycles iron and stores extra reserves inside liver and marrow cells bound to a protein called ferritin. When iron intake is low and losses increase—such as from heavy menstrual periods and intense athletic training—ferritin stores empty first, then hemoglobin production drops.',
        advanced:
          'Dietary non-heme iron (Fe³⁺) is reduced to Fe²⁺ at the duodenal brush border and imported via DMT1, exported via ferroportin (regulated by hepcidin), and carried in blood by transferrin. Serum ferritin (5 ng/mL in Maya) reflects depleted intracellular stores; iron deficiency progresses from store depletion to microcytic anemia.',
        premed:
          'Endurance athletes face compounded iron vulnerability: low dietary heme iron, menstrual blood loss, exercise-induced post-workout hepcidin elevation (mediated by IL-6) that transiently blocks ferroportin absorption, and minor foot-strike/GI micro-losses. Restoring iron status requires physician-guided evaluation of root causes.',
      },
      keyTerms: ['ferritin', 'hematology', 'microcytic'],
      applicationQuestion: {
        prompt: 'Why is Maya’s serum ferritin of 5 ng/mL one of the most decisive findings in this case?',
        options: [
          'It directly indicates severely depleted body iron reserves needed to manufacture hemoglobin',
          'It proves she has an acute bacterial infection in her lungs',
          'It measures kidney filtration of glucose',
          'It indicates excess iron overload in liver cells',
        ],
        correctIndex: 0,
        explanation:
          'Serum ferritin mirrors stored intracellular iron. A ferritin of 5 ng/mL confirms exhausted iron stores rather than another cause of microcytic anemia.',
        hint: 'Recall what protein stores iron inside cells.',
      },
      sources: [
        {
          title: 'Iron-Deficiency Anemia Overview',
          organization: 'MedlinePlus',
          url: 'https://medlineplus.gov/',
        },
        {
          title: 'Iron-Deficiency Anemia Scientific Guide',
          organization: 'NHLBI',
          url: 'https://www.nhlbi.nih.gov/',
        },
      ],
    },
  ],
  labTests: [
    {
      id: 'lab-cbc',
      name: 'Complete Blood Count (CBC)',
      category: 'Hematology',
      measures: 'Hemoglobin concentration, red cell indices (MCV), white blood cells, and platelets',
      unit: 'g/dL (Hb) · fL (MCV) · × 10⁹/L (WBC)',
      referenceInterval: 'Hb ~12.0–15.5 g/dL · MCV ~80–96 fL · WBC ~4.5–11.0 × 10⁹/L (adolescent reference varies by lab & age)',
      referenceContextNote:
        'Simulated educational data. Real reference intervals depend on patient age, sex, hydration, altitude, and specific laboratory instrumentation.',
      patientResult: 'Hemoglobin: 9.8 g/dL (Low) · MCV: 72 fL (Low) · WBC: 6.5 × 10⁹/L (Within interval)',
      isAbnormal: true,
      isHighYield: true,
      scientificInterpretation:
        'Reduced hemoglobin (9.8 g/dL) confirms anemia, while low MCV (72 fL) reveals microcytic red blood cells. Normal WBC (6.5 × 10⁹/L) argues against active systemic infection.',
      limitations:
        'A CBC detects anemia and cell size (microcytosis) but cannot alone distinguish iron-deficiency anemia from other microcytic causes such as thalassemia trait without iron studies.',
      unlockedEvidenceId: 'ev-cbc-low-hb-mcv',
    },
    {
      id: 'lab-ferritin',
      name: 'Serum Ferritin & Iron Studies',
      category: 'Blood Chemistry',
      measures: 'Circulating ferritin reflecting total body intracellular iron stores',
      unit: 'ng/mL',
      referenceInterval: '~15–150 ng/mL (varies by laboratory method and inflammatory status)',
      referenceContextNote:
        'Simulated educational data. Because ferritin is also an acute-phase protein, inflammation can artificially raise it; low values strongly indicate depleted iron reserves.',
      patientResult: 'Serum Ferritin: 5 ng/mL (Markedly Low)',
      isAbnormal: true,
      isHighYield: true,
      scientificInterpretation:
        'A ferritin of 5 ng/mL demonstrates severely depleted iron stores, directly linking Maya’s microcytic anemia to inadequate iron availability for heme synthesis.',
      limitations:
        'In patients with concurrent acute inflammation or infection, ferritin can appear falsely normal; interpreting ferritin alongside clinical history and WBC/inflammatory context is critical.',
      unlockedEvidenceId: 'ev-ferritin-5',
    },
    {
      id: 'lab-spo2',
      name: 'Resting Peripheral Oxygen Saturation (Pulse Oximetry)',
      category: 'Physiology',
      measures: 'Percentage of circulating hemoglobin currently bound to oxygen in peripheral capillaries',
      unit: '%',
      referenceInterval: '~95–100% at sea level',
      referenceContextNote:
        'Simulated educational data. Pulse oximetry estimates arterial oxyhemoglobin saturation non-invasively; cold extremities or motion artifact can affect readings.',
      patientResult: 'Resting SpO2: 98% (Normal percentage saturation)',
      isAbnormal: false,
      isHighYield: true,
      scientificInterpretation:
        'Normal 98% SpO2 shows Maya’s lungs transfer oxygen across alveoli effectively—so the problem is NOT impaired lung oxygenation, but rather reduced total hemoglobin carrying capacity.',
      limitations:
        'Pulse oximetry reports the *percentage* of hemoglobin occupied by oxygen, NOT the *total quantity* of oxygen in blood. Severe anemia often shows normal SpO2.',
      unlockedEvidenceId: 'ev-spo2-98',
    },
    {
      id: 'lab-glucose',
      name: 'Random Capillary Blood Glucose',
      category: 'Blood Chemistry',
      measures: 'Current glucose concentration in capillary blood',
      unit: 'mg/dL',
      referenceInterval: '~70–140 mg/dL (non-fasting varies with recent meal timing)',
      referenceContextNote: 'Simulated educational data. Interpreted alongside meal timing and symptoms.',
      patientResult: '94 mg/dL (Within expected range)',
      isAbnormal: false,
      isHighYield: false,
      scientificInterpretation:
        'Normal glucose rules out acute hypoglycemia or marked hyperglycemia as an explanation for Maya’s lightheadedness.',
      limitations:
        'Low-yield test for distinguishing iron deficiency from sleep loss or exercise-induced bronchoconstriction when classic diabetes symptoms (polyuria/polydipsia) are absent.',
    },
    {
      id: 'lab-throat-swab',
      name: 'Rapid Throat Antigen Screen',
      category: 'Imaging & Microbiology',
      measures: 'Presence of Group A Streptococcal antigens in the pharynx',
      unit: 'Qualitative (Positive / Negative)',
      referenceInterval: 'Negative',
      referenceContextNote: 'Simulated educational data.',
      patientResult: 'Negative',
      isAbnormal: false,
      isHighYield: false,
      scientificInterpretation:
        'Maya has no sore throat or fever; ordering an unrelated microbiology swab does not help distinguish between anemia, dehydration, or airway reactivity.',
      limitations:
        'Diagnostic stewardship matters: ordering tests without clinical indication adds cost and distraction without narrowing the differential diagnosis.',
    },
  ],
  evidenceItems: [
    {
      id: 'ev-gradual-onset',
      source: 'Patient Statement',
      title: 'Gradual 5-week decline in track times',
      detail: 'Progressive decline over weeks during consistent training.',
      caseId: 'case-001',
    },
    {
      id: 'ev-exertion-symptoms',
      source: 'Symptom',
      title: 'Exertional dyspnea, brisk heart rate, & lightheadedness',
      detail: 'Fatigue and breathlessness occur during familiar workouts.',
      caseId: 'case-001',
    },
    {
      id: 'ev-no-wheeze',
      source: 'Patient Statement',
      title: 'No cough or wheezing reported',
      detail: 'Denies airway tightness or wheezing during cold-air or post-run periods.',
      caseId: 'case-001',
    },
    {
      id: 'ev-good-sleep',
      source: 'Patient Statement',
      title: 'Consistent 8.5 hours of nightly sleep',
      detail: 'Maintains regular sleep schedule with good hydration habits.',
      caseId: 'case-001',
    },
    {
      id: 'ev-low-iron-diet',
      source: 'Patient Statement',
      title: 'Limited intake of iron-rich foods',
      detail: 'Diet low in red meat, legumes, and iron-fortified grains.',
      caseId: 'case-001',
    },
    {
      id: 'ev-heavy-menstruation',
      source: 'Clinical Observation',
      title: 'History of heavy, prolonged menstrual bleeding',
      detail: '7–8 day heavy cycles over recent months increasing iron loss.',
      caseId: 'case-001',
    },
    {
      id: 'ev-cbc-low-hb-mcv',
      source: 'Laboratory Result',
      title: 'CBC: Hemoglobin 9.8 g/dL & MCV 72 fL (WBC 6.5 × 10⁹/L)',
      detail: 'Low hemoglobin with small (microcytic) erythrocytes and normal white blood cells.',
      caseId: 'case-001',
    },
    {
      id: 'ev-ferritin-5',
      source: 'Laboratory Result',
      title: 'Serum Ferritin: 5 ng/mL',
      detail: 'Severely depleted intracellular iron stores.',
      caseId: 'case-001',
    },
    {
      id: 'ev-spo2-98',
      source: 'Laboratory Result',
      title: 'Resting SpO2: 98%',
      detail: 'Existing hemoglobin loads normally with oxygen in the lungs.',
      caseId: 'case-001',
    },
  ],
  hypotheses: [
    {
      id: 'iron-deficiency-anemia',
      name: 'Iron-deficiency anemia',
      summary: 'Depleted iron stores impair hemoglobin synthesis, reducing blood oxygen-carrying capacity despite normal alveolar gas exchange.',
      isIntendedDiagnosis: true,
      expectedEvidenceIds: [
        'ev-cbc-low-hb-mcv',
        'ev-ferritin-5',
        'ev-heavy-menstruation',
        'ev-low-iron-diet',
        'ev-exertion-symptoms',
        'ev-spo2-98',
      ],
      contradictingEvidenceIds: [],
    },
    {
      id: 'dehydration',
      name: 'Dehydration',
      summary: 'Fluid volume deficit reducing blood plasma volume and endurance performance.',
      isIntendedDiagnosis: false,
      expectedEvidenceIds: ['ev-exertion-symptoms'],
      contradictingEvidenceIds: ['ev-cbc-low-hb-mcv', 'ev-ferritin-5'],
      whyLessSupported:
        'Dehydration tends to hemoconcentrate blood (raising rather than lowering measured hemoglobin), resolves rapidly with fluids, and cannot explain an MCV of 72 fL or serum ferritin of 5 ng/mL.',
    },
    {
      id: 'eib',
      name: 'Exercise-induced bronchoconstriction',
      summary: 'Reversible narrowing of lower airways triggered by vigorous exercise.',
      isIntendedDiagnosis: false,
      expectedEvidenceIds: ['ev-exertion-symptoms'],
      contradictingEvidenceIds: ['ev-no-wheeze', 'ev-cbc-low-hb-mcv', 'ev-ferritin-5'],
      whyLessSupported:
        'Maya reports no cough or wheezing, and airway constriction does not cause microcytic anemia (Hb 9.8 g/dL, MCV 72 fL) or depleted ferritin (5 ng/mL).',
    },
    {
      id: 'inadequate-sleep',
      name: 'Inadequate sleep',
      summary: 'Insufficient nightly rest impairing athletic recovery and daytime alertness.',
      isIntendedDiagnosis: false,
      expectedEvidenceIds: ['ev-gradual-onset'],
      contradictingEvidenceIds: ['ev-good-sleep', 'ev-cbc-low-hb-mcv', 'ev-ferritin-5'],
      whyLessSupported:
        'Maya maintains consistent 8.5-hour nightly sleep, and sleep deprivation does not cause microcytic red blood cells or low ferritin.',
    },
    {
      id: 'other-anemia',
      name: 'Another cause of anemia (e.g., B12/folate or inherited trait)',
      summary: 'Reduced hemoglobin due to vitamin deficiency, hemolysis, or genetic globin variation.',
      isIntendedDiagnosis: false,
      expectedEvidenceIds: ['ev-cbc-low-hb-mcv', 'ev-exertion-symptoms'],
      contradictingEvidenceIds: ['ev-ferritin-5'],
      whyLessSupported:
        'B12/folate deficiency typically produces large (macrocytic, high MCV) red cells rather than MCV 72 fL, and inherited traits alone would not explain a depleted serum ferritin of 5 ng/mL.',
    },
  ],
  causalChain: {
    prompt: 'Assemble the core causal mechanism explaining Maya’s symptoms from biochemical trigger to athletic limitation:',
    stepsInOrder: [
      'Reduced available iron (low intake + heavy menstrual loss)',
      'Impaired hemoglobin production in bone marrow',
      'Reduced blood oxygen-carrying capacity (low Hb despite 98% SpO2)',
      'Potentially reduced oxygen delivery to active tissues',
      'Impaired exercise tolerance and fatigue',
    ],
    compensatoryNote:
      'In real physiology, the body also activates compensatory mechanisms—including elevated heart rate (cardiac output), shifts in tissue oxygen extraction, and increased renal erythropoietin release.',
  },
  expectedStructureIds: ['bone-marrow', 'systemic-capillaries', 'left-heart'],
  grandRounds: {
    mentorId: 'leila-hassan',
    openingStatement:
      'Well investigated. You looked past a reassuring 98% pulse oximeter reading and connected Maya’s history with cellular hematology and biochemistry.',
    intendedDiagnosisLabel: 'Iron-Deficiency Anemia',
    evidenceSummary:
      'Maya’s 5-week decline in running tolerance, exertional dyspnea, low dietary iron intake, and heavy menstrual bleeding aligned directly with her simulated laboratory profile: Hemoglobin 9.8 g/dL, microcytic MCV 72 fL, normal WBC 6.5 × 10⁹/L, resting SpO2 98%, and depleted Serum Ferritin 5 ng/mL.',
    normalPhysiology:
      'Normally, adequate iron stores (reflected by ferritin) supply bone marrow erythroblasts to synthesize four heme groups per hemoglobin tetramer. In pulmonary capillaries, hemoglobin saturates to ~98%, delivering abundant oxygen (~19 mL O2/dL blood) via left-heart cardiac output to active skeletal muscle mitochondria.',
    diseaseMechanism:
      'When ongoing iron loss outpaces dietary iron absorption, ferritin stores empty first. Bone marrow precursors lack Fe²⁺ to assemble heme, yielding fewer hemoglobin molecules and smaller, paler (microcytic, hypochromic) erythrocytes. Even though existing hemoglobin saturates normally at 98% in the lungs, total blood oxygen-carrying capacity drops significantly, limiting aerobic ATP synthesis during track exertion.',
    competingExplanationsNote:
      'Dehydration would not lower MCV or ferritin; exercise-induced bronchoconstriction lacks wheezing/cough and cannot alter blood counts; sleep deprivation is inconsistent with Maya’s 8.5-hour sleep habits; and vitamin B12/folate deficiency causes macrocytic rather than microcytic anemia.',
    additionalInfoNeeded:
      'A real physician would also review a reticulocyte count, peripheral blood smear, transferrin saturation, complete dietary and menstrual evaluation, and screen for gastrointestinal malabsorption (such as celiac disease) if recovery is incomplete.',
    specialistsInvolved: [
      'Adolescent Medicine / Primary Care Physician',
      'Hematologist',
      'Gynecologist (for heavy menstrual bleeding evaluation)',
      'Registered Sports Dietitian',
    ],
    surgicalOrSafetyNote:
      'Educational Scope Reminder: These values are simulated for learning. Real-world diagnosis and iron supplementation require qualified physician oversight, as unmonitored iron intake can be harmful.',
    reviewTopics: [
      'Difference between Oxygen Saturation (SpO2) and Oxygen Content (CaO2)',
      'Heme synthesis and cooperative oxygen binding',
      'Hepcidin regulation of iron absorption',
      'Microcytic vs Macrocytic anemia classification',
    ],
  },
};
