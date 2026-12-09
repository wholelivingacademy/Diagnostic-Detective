import { MentorProfile } from '../types/game';

export const MENTORS: MentorProfile[] = [
  {
    id: 'amara-mensah',
    name: 'Dr. Amara Mensah',
    role: 'General Surgeon & Anatomy Mentor',
    specialty: 'General Surgery & Clinical Anatomy',
    portraitUrl: '/src/assets/images/mentor_amara_mensah_1796415476317.jpg',
    philosophy:
      'Every symptom maps onto real physical structures. When you understand anatomical layers and spatial relationships, the patient’s story comes into sharp focus.',
    guidanceQuote:
      'Before ordering interventions, ask yourself which anatomical region is signaling distress—and what lies immediately beneath it.',
  },
  {
    id: 'leila-hassan',
    name: 'Dr. Leila Hassan',
    role: 'Hematologist & Internal Medicine Specialist',
    specialty: 'Hematology & Systemic Physiology',
    portraitUrl: '/src/assets/images/mentor_leila_hassan_1796415476371.jpg',
    philosophy:
      'Blood connects every organ system. A single abnormal laboratory value is never a standalone answer—it is a clue inside a dynamic physiological web.',
    guidanceQuote:
      'Never stop at one reassuring number. Always ask whether total capacity matches percentage saturation.',
  },
  {
    id: 'maya-chen',
    name: 'Dr. Maya Chen',
    role: 'Biomedical Researcher & Cell Biology Mentor',
    specialty: 'Cellular Biochemistry & Molecular Signaling',
    portraitUrl: '/src/assets/images/mentor_maya_chen_1796415477105.jpg',
    philosophy:
      'Organ failure always begins at the molecular and cellular level. Trace the pathway from membrane receptor to mitochondrial ATP.',
    guidanceQuote:
      'If a patient lacks energy, look closely at whether cells lack fuel, lack oxygen, or lack the signal to bring fuel inside.',
  },
  {
    id: 'gabriel-santos',
    name: 'Dr. Gabriel Santos',
    role: 'Diagnostic Radiologist',
    specialty: 'Diagnostic Imaging & Anatomical Correlation',
    portraitUrl: '/src/assets/images/mentor_gabriel_santos_1796415477200.jpg',
    philosophy:
      'Imaging lets us examine internal structures non-invasively, but a scan only makes sense when paired with a careful physical history.',
    guidanceQuote:
      'Blood tests tell us inflammation is happening somewhere; targeted imaging helps reveal where and why.',
  },
  {
    id: 'amani-nkurunziza',
    name: 'Dr. Amani Nkurunziza',
    role: 'Infectious Diseases & Global Health Physician',
    specialty: 'Infectious Disease, Immunology & Public Health',
    portraitUrl: '/src/assets/images/mentor_amani_nkurunziza_1796415477709.jpg',
    philosophy:
      'Listen to the patient’s environment, timeline, and immune response. Context distinguishes self-limiting illness from urgent pathology.',
    guidanceQuote:
      'Ask thoughtful questions early—an unhurried history often eliminates three false hypotheses before a single tube of blood is drawn.',
  },
];

export const getMentorById = (id: string): MentorProfile =>
  MENTORS.find((m) => m.id === id) ?? MENTORS[0];
