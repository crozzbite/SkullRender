import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { environment } from '../../../environments/environment';

export interface Lead {
  id: string;
  name: string;
  email: string;
  type: string;
  budget: string;
  date: string;
  message: string;
  createdAt: number;
}

@Injectable({
  providedIn: 'root'
})
export class LeadService {
  private LEAD_KEY = 'skullrender_leads';

  constructor() { }

  async saveLead(lead: Omit<Lead, 'id' | 'createdAt'>) {
    const newLead: Lead = {
      ...lead,
      id: crypto.randomUUID(),
      createdAt: Date.now()
    };

    const leads = await this.getLeads();
    leads.push(newLead);

    await Preferences.set({
      key: this. LEAD_KEY,
      value: JSON.stringify(leads)
    });

    // Try to send email silently (fire and forget or await if critical)
    try {
      await this.sendEmail(newLead);
    } catch (error) {
      console.error('Could not send email notification', error);
    }

    return newLead;
  }

  async getLeads(): Promise<Lead[]> {
    const { value } = await Preferences.get({ key: this.LEAD_KEY });
    return value ? JSON.parse(value) : [];
  }

  async sendEmail(data: any) {
    const { serviceID, adminTemplateID, clientTemplateID, publicKey } = environment.emailJS;

    const emailjs = await import('@emailjs/browser');

    // 1. Notification to Admin (You)
    const adminParams = {
      from_name: data.name,
      from_email: data.email,
      project_type: data.type,
      budget: data.budget,
      start_date: data.date,
      message: data.message
    };

    // 2. Auto-Reply to Client (The user)
    const clientParams = {
      name: data.name,      // Matches {{name}} in your auto-reply template
      email: data.email,    // Matches {{email}} in "To Email"
      title: data.type      // Optional: if you use {{title}} in the body
    };

    // Send both in parallel
    return Promise.all([
      emailjs.default.send(serviceID, adminTemplateID, adminParams, { publicKey }),
      emailjs.default.send(serviceID, clientTemplateID, clientParams, { publicKey })
    ]);
  }
}
