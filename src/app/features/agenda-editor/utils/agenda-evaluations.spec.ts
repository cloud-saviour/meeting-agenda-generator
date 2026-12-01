import { describe, it, expect } from 'vitest';
import { AgendaItem } from '../models/agenda.models';
import { isEvaluationItem, visibleAgendaItems } from './agenda-evaluations';

const row = (id: number, title: string): AgendaItem => ({
  id, type: 'row', title, person: '', roleId: 'toastmaster', roleVisible: true, customRoleLabel: null, duration: 2,
});

const items: AgendaItem[] = [
  row(1, 'Call to order'),
  { id: 2, type: 'speakers' },
  row(3, 'Evaluation Session'),
  { id: 4, type: 'evaluators' },
  row(5, 'Meeting Evaluator'),
];

describe('isEvaluationItem', () => {
  it('matches the evaluators table and the Evaluation Session row', () => {
    expect(isEvaluationItem(items[3])).toBe(true);
    expect(isEvaluationItem(items[2])).toBe(true);
  });

  it('matches the Evaluation Session title regardless of case and spaces', () => {
    expect(isEvaluationItem(row(9, '  evaluation session '))).toBe(true);
  });

  it('keeps the Meeting Evaluator row, the speakers table and ordinary rows', () => {
    expect(isEvaluationItem(items[4])).toBe(false);
    expect(isEvaluationItem(items[1])).toBe(false);
    expect(isEvaluationItem(items[0])).toBe(false);
  });
});

describe('visibleAgendaItems', () => {
  it('returns every item unchanged when evaluations are on', () => {
    expect(visibleAgendaItems(items, false)).toBe(items);
    expect(visibleAgendaItems(items, undefined)).toBe(items);
  });

  it('drops only the evaluation items when evaluations are off', () => {
    expect(visibleAgendaItems(items, true).map((i) => i.id)).toEqual([1, 2, 5]);
  });
});
