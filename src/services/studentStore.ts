import { Student } from '../types';
import { mockStudents } from '../data/mockData';

const STUDENT_PROFILE_KEY = 'cspm_student_profile';
const ALL_STUDENTS_KEY = 'cspm_all_students';

export const calculateProfileCompletion = (student: Partial<Student>): number => {
  let score = 0;
  if (student.name) score += 10;
  if (student.email) score += 10;
  if (student.phone) score += 10;
  if (student.branch) score += 10;
  if (student.rollNumber) score += 10;
  if (student.cgpa !== undefined && student.cgpa > 0) score += 15;
  if (student.skills && student.skills.length > 0) score += 15;
  if (student.linkedin) score += 10;
  if (student.github) score += 10;
  return Math.min(100, score);
};

export const getStudentProfile = (): Student => {
  try {
    const raw = localStorage.getItem(STUDENT_PROFILE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Error reading student profile from localStorage', e);
  }

  // Fallback to initial mock student
  const defaultStudent = { ...mockStudents[0] };
  localStorage.setItem(STUDENT_PROFILE_KEY, JSON.stringify(defaultStudent));
  return defaultStudent;
};

export const getAllStudents = (): Student[] => {
  try {
    const raw = localStorage.getItem(ALL_STUDENTS_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Error reading all students from localStorage', e);
  }

  // Fallback to mockStudents
  localStorage.setItem(ALL_STUDENTS_KEY, JSON.stringify(mockStudents));
  return [...mockStudents];
};

export const saveStudentProfile = (updated: Student): Student => {
  const completion = calculateProfileCompletion(updated);
  const finalStudent: Student = {
    ...updated,
    profileCompletion: completion,
  };

  try {
    localStorage.setItem(STUDENT_PROFILE_KEY, JSON.stringify(finalStudent));

    // Also update in all students list
    const all = getAllStudents();
    const updatedAll = all.map((s) => (s.id === finalStudent.id ? finalStudent : s));
    localStorage.setItem(ALL_STUDENTS_KEY, JSON.stringify(updatedAll));

    // Notify other components/tabs
    window.dispatchEvent(new CustomEvent('cspm_student_updated', { detail: finalStudent }));
  } catch (e) {
    console.error('Error saving student profile to localStorage', e);
  }

  return finalStudent;
};

export const updateStudentVerification = (studentId: string, verified: boolean): void => {
  try {
    const all = getAllStudents();
    const updated = all.map(s => s.id === studentId ? { ...s, verified } : s);
    localStorage.setItem(ALL_STUDENTS_KEY, JSON.stringify(updated));

    // If it's the current profile student
    const profile = getStudentProfile();
    if (profile.id === studentId) {
      profile.verified = verified;
      localStorage.setItem(STUDENT_PROFILE_KEY, JSON.stringify(profile));
      window.dispatchEvent(new CustomEvent('cspm_student_updated', { detail: profile }));
    }
  } catch (e) {
    console.error('Error updating student verification', e);
  }
};
