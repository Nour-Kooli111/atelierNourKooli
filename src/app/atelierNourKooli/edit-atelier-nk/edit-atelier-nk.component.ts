

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AtelierNourKooliService } from '../../services/atelier-nour-kooli.service';

@Component({
  selector: 'app-edit-atelier-nk',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './edit-atelier-nk.component.html',
  styleUrls: ['./edit-atelier-nk.component.css']
})
export class EditAtelierNkComponent implements OnInit {

  // Auteur : Nour Kooli
  atelierForm: FormGroup;
  atelierId!: number;
  errorMessage: string = '';
  successMessage: string = '';

  constructor(
    private fb: FormBuilder,
    private atelierService: AtelierNourKooliService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.atelierForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(5)]],
      emailFormateur: ['', [Validators.required, Validators.email]],
      nbrParticipant: [null, [Validators.required, Validators.min(16)]],
      status: [true]
    });
  }

  ngOnInit(): void {
    this.atelierId = Number(this.route.snapshot.paramMap.get('id'));
    this.atelierService.getAtelierById(this.atelierId).subscribe({
      next: (data) => this.atelierForm.patchValue(data),
      error: () => this.errorMessage = 'Atelier introuvable.'
    });
  }

  onSubmit(): void {
    if (this.atelierForm.invalid) {
      this.atelierForm.markAllAsTouched();
      return;
    }
    this.atelierService.updateAtelier(this.atelierId, this.atelierForm.value).subscribe({
      next: () => {
        this.successMessage = 'Atelier mis à jour avec succès !';
        setTimeout(() => this.router.navigate(['/list-atelier']), 1500);
      },
      error: () => this.errorMessage = 'Erreur lors de la mise à jour.'
    });
  }

  get nom() { return this.atelierForm.get('nom'); }
  get emailFormateur() { return this.atelierForm.get('emailFormateur'); }
  get nbrParticipant() { return this.atelierForm.get('nbrParticipant'); }
}