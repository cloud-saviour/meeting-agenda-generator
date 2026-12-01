import { AgendaItem } from '../models/agenda.models';

const EVALUATION_SESSION_TITLE = 'evaluation session';

/**
 * True for the agenda items that only exist because speeches are evaluated:
 * the evaluators table and the "Evaluation Session" row. The Meeting
 * Evaluator (General Evaluator) row is deliberately not included.
 *
 * "Evaluation Session" is an ordinary row, so it is recognised by its title.
 * An admin who renames it takes it out of this switch.
 */
export function isEvaluationItem(item: AgendaItem): boolean {
  if (item.type === 'evaluators') return true;
  return item.type === 'row' && item.title.trim().toLowerCase() === EVALUATION_SESSION_TITLE;
}

/**
 * The items to print. With `noEvaluations` set (MeetingData.noEvaluations),
 * evaluation items are hidden, not deleted, so turning it off brings them back.
 * Shared by the on-screen preview and the DOCX export so both agree.
 */
export function visibleAgendaItems(items: AgendaItem[], noEvaluations: boolean | undefined): AgendaItem[] {
  return noEvaluations ? items.filter((i) => !isEvaluationItem(i)) : items;
}
