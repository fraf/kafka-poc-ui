import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterModule } from '@angular/router';
import { MenuModule } from 'primeng/menu';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'kp-shell',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterModule,
    MenuModule,
    BreadcrumbModule,
  ],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.scss',
})
export class ShellComponent {
  // Menu items pour la sidebar
  protected sidebarItems: MenuItem[] = [
    {
      label: 'Tableau de bord',
      icon: 'pi pi-home',
      routerLink: '/',
    },
    {
      label: 'Personnes',
      icon: 'pi pi-users',
      items: [
        { label: 'Générer', icon: 'pi pi-user-plus', routerLink: '/personnes/generer' },
      ],
    },
    {
      label: 'Parametres',
      icon: 'pi pi-cog',
      items: [
        { label: 'Profil', icon: 'pi pi-user', routerLink: '/profile' },
        { label: 'Preferences', icon: 'pi pi-sliders-h', routerLink: '/preferences' },
      ],
    },
  ];

  // Fil d'Ariane
  protected breadcrumbItems: MenuItem[] = [
    { label: 'Accueil', routerLink: '/' },
  ];

  protected currentYear = signal(new Date().getFullYear());
}
