import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EtudiantService } from '../../core/etudiant/etudiant.service';
import { DashboardEtudiant } from '../../core/etudiant/models';
import { RouterModule } from '@angular/router';

import { Chart } from 'chart.js/auto';

@Component({
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './etudiant-home.component.html',
})
export class EtudiantHomeComponent implements OnInit {

  dashboard: DashboardEtudiant | null = null;
  loading = true;
  errorMsg = '';

  @ViewChild('presenceChart') presenceChart!: ElementRef<HTMLCanvasElement>;
  private chart?: Chart;

  constructor(private etudiantService: EtudiantService) {}

  ngOnInit(): void {
    this.etudiantService.getDashboard().subscribe({
      next: (data) => {
        this.dashboard = data;
        this.loading = false;

        
        setTimeout(() => this.buildChart(), 0);
      },
      error: (err) => {
        this.loading = false;
        this.errorMsg = err?.error?.message || 'Impossible de charger le dashboard.';
        console.error(err);
      },
    });
  }

  private buildChart(): void {
    if (!this.dashboard) return;

    if (!this.presenceChart?.nativeElement) {
      console.log('canvas not ready yet');
      setTimeout(() => this.buildChart(), 50);
      return;
    }

    const abs = Math.round(this.dashboard.tauxAbsence);
    const pres = Math.max(0, 100 - abs);

    console.log('building chart', { pres, abs });

    this.chart?.destroy();

    this.chart = new Chart(this.presenceChart.nativeElement, {
      type: 'doughnut',
      data: {
        labels: ['Présence', 'Absence'],
        datasets: [{ data: [pres, abs] }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
      },
    });
  }
}
