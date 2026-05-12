import { render, screen } from "@testing-library/angular";
import { ItemsGridWrapper } from "./items-grid-wrapper";
import { inputBinding, signal } from "@angular/core";

describe('ItemsGridWrapperComponent', async () => {

  test('should show skeletons when loading', async () => {
    const { container } = await render(ItemsGridWrapper, {
      bindings: [inputBinding('isLoading', () => true), inputBinding('items', () => [{ id: 1 }])],
    });

    const skeletons = screen.getAllByRole('generic', { name: /skeleton/i });
    const skeletonImage = container.querySelector('.skeleton__image');
    const skeletonLines = container.querySelectorAll('.skeleton__line');

    expect(skeletons.length).toBeGreaterThan(0);
    expect(skeletonImage).toBeInTheDocument();
    expect(skeletonLines.length).toBe(4);
  });

  test('should show items when not loading', async () => {
    await render(`
      <app-items-grid-wrapper [isLoading]="isLoading" [items]="items">
        <ng-template let-item>
          <div data-testid="item">{{ item.name }}</div>
        </ng-template>
      </app-items-grid-wrapper>
    `, {
      imports: [ItemsGridWrapper],
      componentProperties: {
        isLoading: false,
        items: [{ id: 1, name: 'Item 1' }, { id: 2, name: 'Item 2' }],
      }
    });

    const renderedItems = screen.getAllByTestId('item');
    expect(renderedItems.length).toBe(2);
    expect(renderedItems[0]).toHaveTextContent('Item 1');
    expect(renderedItems[1]).toHaveTextContent('Item 2');
  });

  test('should show empty state when not loading and no items', async () => {
    await render(`
      <app-items-grid-wrapper [isLoading]="isLoading" [items]="items">
        <ng-template let-item>
          <div data-testid="item">{{ item.name }}</div>
        </ng-template>
      </app-items-grid-wrapper>
    `, {
      imports: [ItemsGridWrapper],
      componentProperties: {
        isLoading: false,
        items: [],
      }
    });

    expect(screen.getByText(/no items found/i)).toBeInTheDocument();
  });

});