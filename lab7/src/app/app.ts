import { Component } from "@angular/core";
import { Content } from "./content";
import { GOODS } from "./goods";
import { GoodsCard } from "./goods-card";
import { Header } from "./header";

@Component({
  selector: "app-root",
  imports: [Content, GoodsCard, Header],
  template: `
    <app-header title="Про мене" />
    <main>
      <app-content />
      <section>
        <h2>Товари для більярду</h2>
        <div class="gallery">
          @for (item of goods; track item.name) {
            <app-goods-card
              [photo]="item.photo"
              [name]="item.name"
              [price]="item.price"
              [author]="item.author"
              [license]="item.license"
            />
          }
        </div>
      </section>
    </main>
  `,
})
export class App {
  protected readonly goods = GOODS;
}
