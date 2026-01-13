import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-docs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './docs.component.html',
  styleUrls: ['./docs.component.css']
})
export class DocsComponent {
  pdfCategories = [
    {
      name: '00 Dirección General',
      files: [
        '00Direaccion_General/Acta_Interna_de_Constitución.pdf',
        '00Direaccion_General/Documento_Maestro_Esencia_SkullRender.pdf',
        '00Direaccion_General/Roadmap_Estrategico_2025_2026.pdf',
        '00Direaccion_General/Vision_Mision_Valores.pdf'
      ]
    },
    // ... (Keeping it brief for placeholder, user can check files in public)
    {
        name: '01 Branding',
        files: ['01Branding/Mensajes_de_Marca/Manifiesto_de_Marca.pdf']
    }
  ];

  getFileName(path: string): string {
    return path.split('/').pop() || path;
  }
}
