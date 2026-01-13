import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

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

    return newLead;
  }

  async getLeads(): Promise<Lead[]> {
    const { value } = await Preferences.get({ key: this.LEAD_KEY });
    return value ? JSON.parse(value) : [];
  }
}
