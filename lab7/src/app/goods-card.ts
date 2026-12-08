import { Component, input } from "@angular/core";

@Component({
  selector: "app-goods-card",
  template: `
    <article class="card">
      <img [src]="photo()" [alt]="name()" />
      <h3>{{ name() }}</h3>
      <p class="price">{{ price() }} грн</p>
      <p class="credit">Фото: {{ author() }}, {{ license() }}</p>
    </article>
  `,
})
export class GoodsCard {
  readonly photo = input.required<string>();
  readonly name = input.required<string>();
  readonly price = input.required<number>();
  readonly author = input.required<string>();
  readonly license = input.required<string>();
}
