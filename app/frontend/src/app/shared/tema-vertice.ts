import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class TemaVertice {
  private readonly documento = inject(DOCUMENT);
  private readonly estado = signal<'dark' | 'light'>('dark');
  readonly atual = this.estado.asReadonly();

  constructor() {
    this.documento.documentElement.dataset['theme'] = this.atual();
  }

  alternar(): void {
    this.estado.update(tema => tema === 'dark' ? 'light' : 'dark');
    this.documento.documentElement.dataset['theme'] = this.atual();
  }
}
