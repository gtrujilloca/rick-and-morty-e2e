import {
  ChangeDetectionStrategy,
  Component,
  computed,
  ContentChild,
  input,
  TemplateRef,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

export interface GridItem {
  id: string | number;
}

export interface GridItemContext<T> {
  $implicit: T;
}

@Component({
  selector: 'app-items-grid-wrapper',
  standalone: true,
  imports: [NgTemplateOutlet],
  template: `
    <section class="grid">
      @if (isLoading()) {
        @for (skeleton of skeletons(); track skeleton) {
          <div class="skeleton" aria-label="skeleton">
            <div class="skeleton__image"></div>
            <div class="skeleton__body">
              <div class="skeleton__line skeleton__line--title"></div>
              <div class="skeleton__line skeleton__line--badge"></div>
              <div class="skeleton__line skeleton__line--meta"></div>
              <div class="skeleton__line skeleton__line--meta"></div>
            </div>
          </div>
        }
      } @else {
        @for (item of items(); track item.id) {
          <ng-container
            [ngTemplateOutlet]="itemTemplate!"
            [ngTemplateOutletContext]="{ $implicit: item }"
          />
        } @empty {
          <p class="empty-state">No items found.</p>
        }
      }
    </section>
  `,
  styleUrl: './items-grid-wrapper.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ItemsGridWrapper<T extends GridItem> {
  items = input.required<T[]>();
  isLoading = input<boolean>(false);

  skeletons = computed(() => Array.from({ length: this.items().length || 8 }, (_, i) => i));

  @ContentChild(TemplateRef)
  itemTemplate!: TemplateRef<GridItemContext<T>>;
}
