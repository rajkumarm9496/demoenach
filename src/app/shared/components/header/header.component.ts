import { Component, ElementRef, HostListener, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { UiOverlayService } from '../../services/ui-overlay.service';
import { AuthService } from '../../services/auth.service';
import { NotificationCenterService } from '../../services/notification-center.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  /** Page heading shown at the top-left of the topbar. */
  @Input() pageTitle = '';
  /** Only the Dashboard page shows the "Powered by" text ahead of the marks. */
  @Input() showPoweredByLabel = false;

  profileOpen = false;
  notifOpen = false;

  readonly notifications;
  readonly unreadCount;

  constructor(
    private hostRef: ElementRef<HTMLElement>,
    private overlay: UiOverlayService,
    private router: Router,
    private auth: AuthService,
    private notifCenter: NotificationCenterService,
  ) {
    this.notifications = this.notifCenter.notifications;
    this.unreadCount = this.notifCenter.unreadCount;
  }

  toggleNotifPanel(e: Event): void {
    e.stopPropagation();
    this.notifOpen = !this.notifOpen;
  }

  onNotifClick(notif: { id: string }): void {
    this.notifCenter.markRead(notif.id);
    this.notifOpen = false;
  }

  markAllNotifsRead(): void {
    this.notifCenter.markAllRead();
  }

  timeAgo(ts: number): string {
    return this.notifCenter.timeAgo(ts);
  }

  toggleProfilePopup(e: Event): void {
    e.stopPropagation();
    this.profileOpen = !this.profileOpen;
  }

  openServiceRequest(): void {
    this.overlay.openServiceRequest();
  }

  openChangePassword(): void {
    this.overlay.openChangePassword();
  }

  /** "Add another Account" takes the user straight to the Create company profile page. */
  goToAddCompany(): void {
    this.profileOpen = false;
    this.router.navigate(['/company-add']);
  }

  signOut(): void {
    this.profileOpen = false;
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (this.profileOpen && !this.hostRef.nativeElement.contains(event.target as Node)) {
      this.profileOpen = false;
    }
    if (this.notifOpen && !this.hostRef.nativeElement.contains(event.target as Node)) {
      this.notifOpen = false;
    }
  }
}

