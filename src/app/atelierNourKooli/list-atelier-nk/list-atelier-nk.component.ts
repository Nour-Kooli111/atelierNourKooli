import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AtelierNourKooli } from '../../models/atelier-nour-kooli';
import { AtelierNourKooliService } from '../../services/atelier-nour-kooli.service';

@Component({
  selector: 'app-list-atelier-nk',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './list-atelier-nk.component.html',
  styleUrls: ['./list-atelier-nk.component.css']
})
export class ListAtelierNkComponent implements OnInit {

 
  ateliers: AtelierNourKooli[] = [];
  errorMessage: string = '';

  constructor(private atelierService: AtelierNourKooliService) {}

  ngOnInit(): void {
    this.loadAteliers();
  }

  loadAteliers(): void {
    this.atelierService.getAllAteliers().subscribe({
      next: (data) => this.ateliers = data,
      error: (err) => this.errorMessage = 'Erreur lors du chargement des ateliers.'
    });
  }

  deleteAtelier(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer cet atelier ?')) {
      this.atelierService.deleteAtelier(id).subscribe({
        next: () => this.loadAteliers(),
        error: (err) => this.errorMessage = 'Erreur lors de la suppression.'
      });
    }
  }
}
