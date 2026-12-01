export interface MeetingData {
  no: string;
  date: string;
  arr: string;
  st: string;
  theme: string;
  word: string;
  club: string;
  sub: string;
  addr: string;
  mission: string;
  vpe: string;
  hotSeat: string;
  reserve: string;
  apologies: string;
  period: string;
  web: string;
  fb: string;
  /**
   * uid → name, tracking which tokens currently in `apologies` were added by
   * AgendaEditorComponent's check-in sync (as opposed to typed in by the
   * admin) — so a later retraction (the person re-attended) only ever
   * removes a token this sync itself put there. Persisted here, not just
   * held in component memory, specifically so it survives an Editor reload
   * between "they apologized" and "they re-attended" — an in-memory-only
   * version of this tracking cannot retract across a reload at all, since a
   * fresh component instance has no record of what a previous one added.
   * Optional: absent on any agenda saved before this field existed —
   * treat a missing value as `{}` at every read site, never assume present.
   */
  apologySyncUids?: Record<string, string>;
  /**
   * Check-in speaker sign-up id → name, for every sign-up the check-in sync has
   * already imported into the Prepared Speakers list. Each sign-up is imported
   * at most once, so an admin deleting the row from the agenda is not undone by
   * the next sync (which fires on every check-in change). Persisted with the
   * agenda for the same reason as `apologySyncUids`. Optional: absent on agendas
   * saved before this existed - treat a missing value as `{}`. Never rendered.
   */
  speakerSyncIds?: Record<string, string>;
  /**
   * "No speech evaluations" (e.g. a Christmas meeting). Hides the evaluators
   * table and the Evaluation Session row, and the Level/Evaluator columns of
   * the speakers table, in the preview and the DOCX export. The items are
   * kept, only hidden. Also copied to the meetings doc so /checkin hides its
   * evaluator board. Optional: absent (off) on every agenda saved before it.
   */
  noEvaluations?: boolean;
}

export interface AgendaRowItem {
  id: number;
  type: 'row';
  title: string;
  person: string;
  roleId: string;
  roleVisible: boolean;
  /** One-off role text for this row only (e.g. "Acting VPE"), overriding roleId's resolved label. */
  customRoleLabel: string | null;
  duration: number;
}

export interface AgendaDualItem {
  id: number;
  type: 'dual';
  durationA: number;
  items: [DualSubItem, DualSubItem];
}

export interface DualSubItem {
  title: string;
  person: string;
  roleId: string;
  roleVisible: boolean;
  customRoleLabel: string | null;
}

export interface AgendaSpecialItem {
  id: number;
  type: 'speakers' | 'evaluators';
}

export interface AgendaRecessItem {
  id: number;
  type: 'recess';
  title: string;
  duration: number;
}

export interface AgendaNotesItem {
  id: number;
  type: 'notes';
  text: string;
}

export type AgendaItem =
  | AgendaRowItem
  | AgendaDualItem
  | AgendaSpecialItem
  | AgendaRecessItem
  | AgendaNotesItem;

export interface Speaker {
  id: number;
  name: string;
  level: string;
  timeLo: number;
  timeHi: number;
  title: string;
  evaluator: string;
  roleId: string;
  roleVisible: boolean;
}

export interface CommitteeMember {
  roleId: string;
  name: string;
  email: string;
  phone: string;
}

export interface AgendaSnapshot extends MeetingData {
  agItems: AgendaItem[];
  spks: Speaker[];
  /**
   * No longer written by AgendaImportExportService.getSnapshot() — the
   * committee roster is always read live now (AgendaStateService.cmt /
   * DocxService's own CommitteeRosterService injection), never from a
   * frozen copy. Kept optional, not removed, purely so loadSnapshot()
   * can still safely destructure-and-discard this field out of an
   * already-saved agenda document from before this change — those old
   * Firestore docs still have it sitting in their stored data.
   */
  cmt?: CommitteeMember[];
  logoLeft?: string;
  logoRight?: string;
  /** Role ids the admin has taken over from check-in — see AgendaStateService.overriddenRoles. */
  overriddenRoles?: string[];
}
