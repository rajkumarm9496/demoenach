export type StatusTone = 'success' | 'danger' | 'warning' | 'neutral';

const DANGER_WORDS = ['FAILED', 'FAILURE', 'REJECTED', 'CANCEL', 'SUSPEND', 'OVERDUE', 'MISSED', 'BLOCKED'];
const SUCCESS_WORDS = ['COMPLETED', 'SUCCESS', 'APPROVED', 'INITIATED', 'ACTIVE', 'SUBMITTED', 'COLLECTED', 'SENT'];
const WARNING_WORDS = ['PENDING', 'PENDING FOR APPROVAL', 'PROCESSED', 'DUE'];

/**
 * Maps a status/label string to a semantic tone. Single source of truth for
 * status-colour rules — used by both <app-status-badge> and <app-table>'s
 * built-in status column, so the two never drift apart.
 */
export function resolveStatusTone(value: string | null | undefined): StatusTone {
  const v = (value ?? '').trim().toUpperCase();
  if (DANGER_WORDS.includes(v)) return 'danger';
  if (SUCCESS_WORDS.includes(v)) return 'success';
  if (WARNING_WORDS.includes(v)) return 'warning';
  return 'neutral';
}
