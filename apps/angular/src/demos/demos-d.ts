import { Component, computed, signal } from '@angular/core';
import { FilterChoice, Yk21wFilterBar, Yk21wNumberStepper } from 'yk21.web/angular';
import { DemoBlock } from '../demo-block';

@Component({
  selector: 'demo-number-stepper',
  imports: [DemoBlock, Yk21wNumberStepper],
  template: `<section demoBlock="default"><h2>Default</h2><div class="sc-preview"><div class="yk21w-field">
      <label class="yk21w-label" for="demo-qty">Quantity</label>
      <div yk21wNumberStepper label="Quantity" inputId="demo-qty" [min]="1" [max]="10" [(value)]="quantity"></div>
    </div></div></section>
    <section demoBlock="steps"><h2>Decimal Steps</h2><div class="sc-preview"><div class="yk21w-field">
      <label class="yk21w-label" for="demo-weight">Weight</label>
      <div yk21wNumberStepper label="Weight" inputId="demo-weight" [min]="0" [stepSize]="0.5" [(value)]="weight"></div>
    </div></div></section>
    <section demoBlock="disabled"><h2>Disabled</h2><div class="sc-preview"><div class="yk21w-field">
      <label class="yk21w-label" for="demo-seats">Seats</label>
      <div yk21wNumberStepper label="Seats" inputId="demo-seats" disabled [value]="4"></div>
    </div></div></section>`,
  styles: `:host { display: contents; }`,
})
export class NumberStepperDemo {
  protected readonly quantity = signal(2);
  protected readonly weight = signal(1.5);
}

@Component({
  selector: 'demo-filter-bar',
  imports: [DemoBlock, Yk21wFilterBar],
  template: `<section demoBlock="default"><h2>Search, Filters and Reset</h2><div class="sc-preview sc-preview-stack">
    <div yk21wFilterBar searchLabel="Search orders" [filters]="filters" [(search)]="search" [(values)]="values" [count]="count()"></div>
    <ul class="yk21w-grid" style="margin: 0; padding: 0; list-style: none">
      @for (o of found(); track o.id) {
        <li class="yk21w-card"><div class="yk21w-card-content"><p class="yk21w-strong">{{ o.customer }}</p><p class="yk21w-muted">{{ o.id }}</p><p class="yk21w-muted">{{ o.status }}, {{ o.region }}</p></div></li>
      }
    </ul>
  </div></section>`,
  styles: `:host { display: contents; }`,
})
export class FilterBarDemo {
  protected readonly filters: FilterChoice[] = [
    { key: 'status', label: 'Status', options: ['Paid', 'Pending', 'Refunded'] },
    { key: 'region', label: 'Region', options: ['North', 'South'] },
  ];
  private readonly orders = [
    { id: '10482', customer: 'Asha Verma', status: 'Paid', region: 'North' },
    { id: '10483', customer: 'Tom Reid', status: 'Pending', region: 'South' },
    { id: '10484', customer: 'Lena Fox', status: 'Paid', region: 'South' },
    { id: '10485', customer: 'Omar Aziz', status: 'Refunded', region: 'North' },
    { id: '10486', customer: 'Mia Chen', status: 'Pending', region: 'North' },
  ];
  protected readonly search = signal('');
  protected readonly values = signal<Record<string, string>>({});
  protected readonly found = computed(() => {
    const { status, region } = this.values();
    const text = this.search().trim().toLowerCase();
    return this.orders.filter((o) => (!status || o.status === status) && (!region || o.region === region) && Object.values(o).join(' ').toLowerCase().includes(text));
  });
  protected readonly count = computed(() => `${this.found().length} ${this.found().length === 1 ? 'order' : 'orders'}`);
}
