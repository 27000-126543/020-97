export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: '男' | '女';
  phone: string;
  lastVisit: string;
  chiefComplaint: string;
}

export type ProblemTag = 'occlusion_unstable' | 'low_chewing' | 'joint_burden' | 'restoration_space';

export interface ProblemLabel {
  key: ProblemTag;
  label: string;
  description: string;
  affectedTeeth: number[];
  icon: string;
}

export type TreatmentPath = 'occlusal_adjustment' | 'temporary_denture' | 'implant_trial' | 'orthodontic_prep';

export interface TreatmentStep {
  step: number;
  title: string;
  description: string;
  duration: string;
  patientAction: string;
  followUpCount: string;
  normalFeedback: string[];
}

export interface TreatmentOption {
  key: TreatmentPath;
  label: string;
  description: string;
  steps: TreatmentStep[];
  totalTime: string;
  totalVisits: string;
}

export interface ConfirmItem {
  id: string;
  text: string;
  category: 'problem' | 'treatment' | 'followup';
}

export interface PatientRecord {
  patientId: string;
  selectedProblems: ProblemTag[];
  selectedTreatment: TreatmentPath | null;
  confirmedItems: string[];
  additionalQuestions: string;
  createdAt: string;
}
