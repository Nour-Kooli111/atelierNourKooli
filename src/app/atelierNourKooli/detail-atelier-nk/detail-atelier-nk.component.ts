import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { AtelierNourKooli } from '../../models/atelier-nour-kooli';
import { AtelierNourKooliService } from '../../services/atelier-nour-kooli.service';

@Component({
  selector: 'app-detail-atelier-nk',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './detail-atelier-nk.component.html',
  styleUrls: ['./detail-atelier-nk.component.css']
})
export class DetailAtelierNkComponent implements OnInit {

  // Auteur : Nour Kooli
  atelier: AtelierNourKooli | null = null;
  errorMessage: string = '';

  constructor(
    private atelierService: AtelierNourKooliService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.atelierService.getAtelierById(id).subscribe({
      next: (data) => this.atelier = data,
      error: () => this.errorMessage = 'Atelier introuvable.'
    });
  }
}