import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AtelierNourKooliService } from '../../services/atelier-nour-kooli.service';

@Component({
  selector: 'app-add-atelier-nk',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-atelier-nk.component.html',
  styleUrls: ['./add-atelier-nk.component.css']
})
export class AddAtelierNkComponent {

  atelierForm: FormGroup;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private atelierService: AtelierNourKooliService,
    private router: Router
  ) {
    this.atelierForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(5)]],
      emailFormateur: ['', [Validators.required, Validators.email]],
      nbrParticipant: [null, [Validators.required, Validators.min(16)]],
      status: [true]
    });
  }

  onSubmit(): void {
    if (this.atelierForm.invalid) {
      this.atelierForm.markAllAsTouched();
      return;
    }
    this.atelierService.createAtelier(this.atelierForm.value).subscribe({
      next: () => {
        this.successMessage = 'Atelier créé avec succès !';
        setTimeout(() => this.router.navigate(['/list-atelier']), 1500);
      },
      error: () => this.errorMessage = 'Erreur lors de la création.'
    });
  }

  get nom() { return this.atelierForm.get('nom'); }
  get emailFormateur() { return this.atelierForm.get('emailFormateur'); }
  get nbrParticipant() { return this.atelierForm.get('nbrParticipant'); }
}
