import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { StatsData } from '../../models/inventory-item.model';

interface StatCard {
  label: string;
  value: number;
  icon: string;
  colorClass: string;
  description: string;
}

@Component({
  selector: 'app-stats-cards',
  standalone: true,
  imports: [MatCardModule, MatIconModule],
  templateUrl: './stats-cards.component.html',
  styleUrl: './stats-cards.component.css',
})
export class StatsCardsComponent {
  @Input() stats: StatsData = {
    totalItems: 0,
    totalCategories: 0,
    totalLocations: 0,
    lowStockItems: 0,
  };

  get cards(): StatCard[] {
    return [
      {
        label: 'Total Items',
        value: this.stats.totalItems,
        icon: 'inventory_2',
        colorClass: 'stat-primary',
        description: 'Tracked items',
      },
      {
        label: 'Categories',
        value: this.stats.totalCategories,
        icon: 'category',
        colorClass: 'stat-accent',
        description: 'Unique categories',
      },
      {
        label: 'Locations',
        value: this.stats.totalLocations,
        icon: 'place',
        colorClass: 'stat-success',
        description: 'Rooms & Areas',
      },
      {
        label: 'Low Stock',
        value: this.stats.lowStockItems,
        icon: 'warning',
        colorClass: 'stat-warn',
        description: 'Need restocking',
      },
    ];
  }
}
