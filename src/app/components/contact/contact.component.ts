import { Component, inject, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { OnExit } from '../../routes/app.guards';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
  imports: [FormsModule]
})
export class ContactComponent implements OnDestroy, OnExit {
  public message = '';
  public email = '';
  private timeId!: number;

  get canExit() { return this.email === ''; }
  exitConfirmMessage = '😲 Vraiment ?! Vous avez un email en cours de saisie !';

  public constructor() { }

  private router = inject(Router);

  public save(): void {
    this.email = '';
    this.message = 'merci pour votre inscription';
    this.timeId = window.setTimeout(() => {
      this.router.navigate(['/', 'accueil']);
    }, 1000 * 5);
  }

  ngOnDestroy(): void {
    window.clearTimeout(this.timeId);
  }

  ngOnExit(): void {
    this.email = '';
  }
}
