import { create } from 'zustand';
import type { Patient, ProblemTag, TreatmentPath, PatientRecord } from '@/types';

interface PatientStore {
  patients: Patient[];
  currentPatient: Patient | null;
  selectedProblems: ProblemTag[];
  selectedTreatment: TreatmentPath | null;
  confirmedItems: string[];
  additionalQuestions: string;
  records: PatientRecord[];

  setCurrentPatient: (patient: Patient | null) => void;
  toggleProblem: (problem: ProblemTag) => void;
  setSelectedTreatment: (treatment: TreatmentPath | null) => void;
  toggleConfirmedItem: (itemId: string) => void;
  setAdditionalQuestions: (questions: string) => void;
  saveRecord: () => void;
  resetSession: () => void;
}

export const usePatientStore = create<PatientStore>((set, get) => ({
  patients: [],
  currentPatient: null,
  selectedProblems: [],
  selectedTreatment: null,
  confirmedItems: [],
  additionalQuestions: '',
  records: [],

  setCurrentPatient: (patient) => set({ currentPatient: patient }),

  toggleProblem: (problem) =>
    set((state) => {
      const exists = state.selectedProblems.includes(problem);
      return {
        selectedProblems: exists
          ? state.selectedProblems.filter((p) => p !== problem)
          : [...state.selectedProblems, problem],
      };
    }),

  setSelectedTreatment: (treatment) => set({ selectedTreatment: treatment }),

  toggleConfirmedItem: (itemId) =>
    set((state) => {
      const exists = state.confirmedItems.includes(itemId);
      return {
        confirmedItems: exists
          ? state.confirmedItems.filter((id) => id !== itemId)
          : [...state.confirmedItems, itemId],
      };
    }),

  setAdditionalQuestions: (questions) => set({ additionalQuestions: questions }),

  saveRecord: () => {
    const state = get();
    if (!state.currentPatient) return;
    const record: PatientRecord = {
      patientId: state.currentPatient.id,
      selectedProblems: [...state.selectedProblems],
      selectedTreatment: state.selectedTreatment,
      confirmedItems: [...state.confirmedItems],
      additionalQuestions: state.additionalQuestions,
      createdAt: new Date().toISOString(),
    };
    set((state) => ({ records: [...state.records, record] }));
    console.info('[Store] Record saved:', record.patientId);
  },

  resetSession: () =>
    set({
      currentPatient: null,
      selectedProblems: [],
      selectedTreatment: null,
      confirmedItems: [],
      additionalQuestions: '',
    }),
}));
