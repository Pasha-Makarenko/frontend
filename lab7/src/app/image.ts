import { Component, computed, input, signal } from "@angular/core";

const STEP = 80;
const MIN_WIDTH = 160;
const MAX_WIDTH = 960;
const START_WIDTH = 480;

@Component({
  selector: "app-image",
  template: `
    <div class="photos">
      @for (width of widths(); track $index) {
        <img [src]="src()" [alt]="alt()" [width]="width" />
      }
    </div>
    <div class="controls">
      <button type="button" (click)="add()">Додати</button>
      <button type="button" [disabled]="!canGrow()" (click)="resize(step)">
        Збільшити
      </button>
      <button type="button" [disabled]="!canShrink()" (click)="resize(-step)">
        Зменшити
      </button>
      <button type="button" [disabled]="!widths().length" (click)="remove()">
        Видалити
      </button>
    </div>
  `,
})
export class Image {
  readonly src = input.required<string>();
  readonly alt = input.required<string>();

  protected readonly step = STEP;
  protected readonly widths = signal([START_WIDTH]);
  private readonly last = computed(() => this.widths().at(-1));
  protected readonly canGrow = computed(
    () => (this.last() ?? MAX_WIDTH) < MAX_WIDTH,
  );
  protected readonly canShrink = computed(
    () => (this.last() ?? MIN_WIDTH) > MIN_WIDTH,
  );

  protected add(): void {
    this.widths.update((widths) => [...widths, START_WIDTH]);
  }

  protected resize(delta: number): void {
    this.widths.update((widths) => {
      const next = (widths.at(-1) ?? START_WIDTH) + delta;
      const clamped = Math.min(MAX_WIDTH, Math.max(MIN_WIDTH, next));
      return [...widths.slice(0, -1), clamped];
    });
  }

  protected remove(): void {
    this.widths.update((widths) => widths.slice(0, -1));
  }
}
