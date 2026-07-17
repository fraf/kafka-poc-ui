import { Component, inject, signal, effect, untracked } from '@angular/core';
import { PersonRepository } from '../../person/person.repository';
import { PersonDto } from '../../person/person.model';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'kp-person-page',
  standalone: true,
  imports: [TableModule, ButtonModule, CardModule, BreadcrumbModule],
  templateUrl: './person-page.component.html',
  styleUrl: './person-page.component.scss',
})
export class PersonPageComponent {
  private personRepository = inject(PersonRepository);
  protected persons = signal<Array<PersonDto | undefined>>([]);

  // Breadcrumb items
  protected breadcrumbItems: MenuItem[] = [
    { label: 'Accueil', routerLink: '/' },
    { label: 'Personnes' },
  ];

  // On stocke le nombre de requetes qu'il nous reste a lancer
  private remainingGenerations = 0;
  
  // Indique si une generation est en cours
  protected isGenerating = signal(false);

  constructor() {
    effect(() => {
      const gen = this.personRepository.generatedPersonResource();

      if (gen) {
        this.persons.update((oldPersons) => {
          const updated = [...oldPersons];
          const firstLoaderIndex = updated.indexOf(undefined);
          if (firstLoaderIndex !== -1) updated[firstLoaderIndex] = gen;
          return updated;
        });

        // Si le serveur a repondu et qu'il reste des personnes a generer, on lance la SUIVANTE maintenant !
        if (this.remainingGenerations > 0) {
          this.remainingGenerations--;
          untracked(() => {
            this.personRepository.generateNewPerson();
          });
        } else {
          // Plus de générations en attente, on désactive le loader du bouton
          this.isGenerating.set(false);
        }
      }
    });
  }

  public addPersons(quantity: number): void {
    // 1. On affiche immediatement les X loaders a l'ecran
    const loaders = Array(quantity).fill(undefined);
    this.persons.update((oldPersons) => [...oldPersons, ...loaders]);

    // 2. On configure le nombre de generations restantes (quantity - 1 car on lance la 1ere tout de suite)
    this.remainingGenerations = quantity - 1;
    this.isGenerating.set(true);

    // 3. On lance la toute premiere requete
    this.personRepository.generateNewPerson();
  }
}
