import { CaseDefinition } from '../../types/game';
import { CASE_001 } from './case001';
import { CASE_002 } from './case002';
import { CASE_003 } from './case003';

export const PLAYABLE_CASES: CaseDefinition[] = [CASE_001, CASE_002, CASE_003];

export const getCaseById = (id: string): CaseDefinition =>
  PLAYABLE_CASES.find((c) => c.id === id) ?? CASE_001;
