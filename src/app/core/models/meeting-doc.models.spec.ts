import { describe, it, expect } from 'vitest';
import { meetingDocFromSnapshot } from './meeting-doc.models';

const base = { date: '2025-12-10', theme: 'Christmas', word: 'Swivel', st: '18:15', club: 'C', sub: 'S', addr: 'A' };

describe('meetingDocFromSnapshot', () => {
  it('maps st to start and copies the header fields', () => {
    expect(meetingDocFromSnapshot(base)).toEqual({
      date: '2025-12-10', theme: 'Christmas', word: 'Swivel', start: '18:15', club: 'C', sub: 'S', addr: 'A', noEvaluations: false,
    });
  });

  it('carries "No speech evaluations" so check-in can hide its evaluator board', () => {
    expect(meetingDocFromSnapshot({ ...base, noEvaluations: true }).noEvaluations).toBe(true);
  });
});
