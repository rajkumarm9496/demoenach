import { Injectable, computed, signal } from '@angular/core';

export type NotificationCategory = 'ccr' | 'missed-call';

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  time: number;
  read: boolean;
  /** Router path to navigate to when the notification is clicked, e.g. '/presentation-ccr'. */
  link?: string;
  /** Groups notifications so different badges (sidebar links, tabs) can show their own count. */
  category?: NotificationCategory;
}

const SEED: AppNotification[] = [
  {
    id: 'ccr-1',
    title: 'New Collection Request',
    message: 'Ramadass A requested to collect ₹450 instead of ₹1,000 due 02 Sep 2026.',
    time: Date.now() - 1000 * 60 * 30,
    read: false,
    link: '/presentation-ccr',
    category: 'ccr',
  },
  {
    id: 'ccr-2',
    title: 'New Collection Request',
    message: 'Kavitha S requested to collect ₹1,200 instead of ₹2,500 due 03 Sep 2026.',
    time: Date.now() - 1000 * 60 * 60 * 3,
    read: false,
    link: '/presentation-ccr',
    category: 'ccr',
  },
];

/**
 * Header notification bell — one shared list of notifications, read from the
 * <app-header> dropdown on every page. Distinct from NotificationService
 * (which drives short-lived success/error toasts): this one is a persistent,
 * dismissible list with an unread badge, seeded here and topped up via
 * push() whenever something notification-worthy happens elsewhere in the
 * app (e.g. a new Customer Collection Request coming in, or a missed
 * reminder call on Today's collection).
 *
 * Usage:
 *   constructor(private notifCenter: NotificationCenterService) {}
 *   this.notifCenter.markRead('ccr-1');
 *   this.notifCenter.push({ title: 'New request', message: '...', link: '/presentation-ccr', category: 'ccr' });
 *   this.notifCenter.unreadCountFor('missed-call'); // for a specific badge, e.g. a sidebar link
 */
@Injectable({ providedIn: 'root' })
export class NotificationCenterService {
  private readonly _notifications = signal<AppNotification[]>(SEED);
  private nextId = 1;

  /** Newest first. */
  readonly notifications = computed(() =>
    [...this._notifications()].sort((a, b) => b.time - a.time),
  );

  readonly unreadCount = computed(() => this._notifications().filter(n => !n.read).length);

  /** Unread count scoped to one category — e.g. the "Mandate presentation" sidebar
      badge should only count missed-call notifications, not Collection Requests. */
  unreadCountFor(category: NotificationCategory): number {
    return this._notifications().filter(n => !n.read && n.category === category).length;
  }

  markRead(id: string): void {
    this._notifications.update(list => list.map(n => (n.id === id ? { ...n, read: true } : n)));
  }

  markAllRead(): void {
    this._notifications.update(list => list.map(n => ({ ...n, read: true })));
  }

  /** Call whenever a new notification-worthy event happens. If `id` is given and a
      notification with that id already exists, this is a no-op — safe to call every
      time a page loads without spamming duplicate entries into the bell. */
  push(notif: Omit<AppNotification, 'id' | 'time' | 'read'> & { id?: string }): void {
    const { id, ...rest } = notif;
    if (id && this._notifications().some(n => n.id === id)) return;
    const entry: AppNotification = {
      ...rest,
      id: id ?? `n-${this.nextId++}`,
      time: Date.now(),
      read: false,
    };
    this._notifications.update(list => [entry, ...list]);
  }

  timeAgo(ts: number): string {
    const diff = Math.max(0, Date.now() - ts);
    const min = Math.floor(diff / 60000);
    if (min < 1) return 'just now';
    if (min < 60) return `${min}m ago`;
    const hr = Math.floor(min / 60);
    if (hr < 24) return `${hr}h ago`;
    const day = Math.floor(hr / 24);
    return `${day}d ago`;
  }
}
