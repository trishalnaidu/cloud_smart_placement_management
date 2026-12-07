import { Application } from '../types';
import { mockApplications } from '../data/mockData';

const APPS_STORAGE_KEY = 'cspm_applications';

export const getApplications = (): Application[] => {
  try {
    const raw = localStorage.getItem(APPS_STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch (e) {
    console.error('Error reading applications from storage', e);
  }

  localStorage.setItem(APPS_STORAGE_KEY, JSON.stringify(mockApplications));
  return [...mockApplications];
};

export const addApplication = (app: Application): Application[] => {
  const current = getApplications();
  const exists = current.some(a => a.studentId === app.studentId && a.jobId === app.jobId);
  if (exists) return current;

  const updated = [app, ...current];
  try {
    localStorage.setItem(APPS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('cspm_applications_updated', { detail: updated }));
  } catch (e) {
    console.error('Error adding application', e);
  }
  return updated;
};

export const updateApplicationStatus = (id: string, status: Application['status'], round?: string): Application[] => {
  const current = getApplications();
  const updated = current.map(a => {
    if (a.id === id) {
      return {
        ...a,
        status,
        round: round || (status === 'shortlisted' ? 'Technical Round 1' : status === 'selected' ? 'Offer Released' : status === 'rejected' ? 'Application Closed' : a.round),
      };
    }
    return a;
  });

  try {
    localStorage.setItem(APPS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('cspm_applications_updated', { detail: updated }));
  } catch (e) {
    console.error('Error updating application status', e);
  }
  return updated;
};
