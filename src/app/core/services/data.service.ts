import { Injectable } from '@angular/core';
import { of } from 'rxjs';

export interface ServiceItem {
  id: string;
  title: string;
  icon: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  description: string;
  image: string;
  category: 'Web' | 'Mobile' | 'Branding' | 'IA';
  technologies: string[];
}

@Injectable({
  providedIn: 'root'
})
export class DataService {

  private services: ServiceItem[] = [
    {
      id: 'web',
      title: 'Desarrollo Web',
      icon: 'globe-outline',
      shortDesc: 'Sitios corporativos y aplicaciones web progresivas (PWA).',
      fullDesc: 'Creamos experiencias web ultrarrápidas y escalables utilizando Angular y tecnologías modernas. Nos enfocamos en el rendimiento, SEO y una arquitectura limpia.',
      deliverables: ['Código fuente (Angular/React)', 'PWA Configurada', 'SEO Básico', 'Integración Analytics']
    },
    {
      id: 'mobile',
      title: 'Apps Móviles',
      icon: 'phone-portrait-outline',
      shortDesc: 'Aplicaciones nativas híbridas con Ionic y Capacitor.',
      fullDesc: 'Lleva tu idea a iOS y Android con una sola base de código. Desarrollo eficiente sin sacrificar la experiencia nativa.',
      deliverables: ['APK (Android)', 'IPA (iOS Ready)', 'Publicación en Tiendas (Opcional)']
    },
    {
      id: 'branding',
      title: 'Branding',
      icon: 'color-palette-outline',
      shortDesc: 'Identidad visual, tono de voz y estrategia de marca.',
      fullDesc: 'Construimos la personalidad de tu negocio. Desde el logo hasta el manifiesto de marca, asegurando coherencia en todos los puntos de contacto.',
      deliverables: ['Logo Vectorial', 'Manual de Identidad', 'Paleta de Colores', 'Tipografías']
    },
    {
      id: 'ia',
      title: 'Integración IA',
      icon: 'hardware-chip-outline',
      shortDesc: 'Chatbots, automatización y análisis de datos.',
      fullDesc: 'Potencia tu negocio con Inteligencia Artificial. Implementamos modelos LLM, asistentes virtuales y flujos automatizados.',
      deliverables: ['Agente IA Configurado', 'Dashboard de Métricas', 'API Integration']
    }
  ];

  private portfolio: PortfolioItem[] = [
    {
      id: '1',
      title: 'FinTech Dashboard',
      description: 'Plataforma administrativa para gestión de créditos hipotecarios.',
      image: 'assets/mock/fintech.jpg',
      category: 'Web',
      technologies: ['Angular', 'Node.js', 'Chart.js']
    },
    {
      id: '2',
      title: 'E-Commerce App',
      description: 'App móvil híbrida para tienda de ropa urbana.',
      image: 'assets/mock/ecommerce.jpg',
      category: 'Mobile',
      technologies: ['Ionic', 'Capacitor', 'Stripe']
    },
    {
      id: '3',
      title: 'Rebranding Consultora',
      description: 'Identidad visual completa para firma legal.',
      image: 'assets/mock/branding.jpg',
      category: 'Branding',
      technologies: ['Illustrator', 'Figma']
    }
  ];

  constructor() { }

  getServices() {
    return of(this.services);
  }

  getServiceById(id: string) {
    return of(this.services.find(s => s.id === id));
  }

  getPortfolio() {
    return of(this.portfolio);
  }
}
