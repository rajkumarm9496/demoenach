import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NotificationCenterService } from '../../services/notification-center.service';

export type SidebarSection =
  | 'dashboard'
  | 'company'
  | 'merchant'
  | 'mandate'
  | 'presentation'
  | 'services';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss',
})
export class SidebarComponent {
  /** Which top-level nav group should render expanded/active for the current page. */
  @Input() active: SidebarSection = 'dashboard';

  constructor(private auth: AuthService, private router: Router, private notifCenter: NotificationCenterService) {}

  /** Badge on "Customer Collection Request". */
  get ccrUnreadCount(): number {
    return this.notifCenter.unreadCountFor('ccr');
  }

  /** Badge on "Mandate presentation" — missed-call reminders raised from Today's collection. */
  get missedCallUnreadCount(): number {
    return this.notifCenter.unreadCountFor('missed-call');
  }

  signOut(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
