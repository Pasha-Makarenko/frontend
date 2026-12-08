import { Component, signal } from "@angular/core";
import { Image } from "./image";

@Component({
  selector: "app-content",
  imports: [Image],
  template: `
    <section>
      <h2
        class="clickable"
        [class.highlight]="nameActive()"
        (click)="nameActive.set(!nameActive())"
      >
        Макаренко Павло Олександрович
      </h2>
      <p
        class="clickable"
        [class.highlight-next]="birthActive()"
        (click)="birthActive.set(!birthActive())"
      >
        Народився 15 червня 2007 року у місті Ніжин.
      </p>
      <p>
        Закінчив школу №7. Зараз навчаюся в КПІ ім. Ігоря Сікорського, група
        ІМ-43.
      </p>
    </section>

    <section>
      <h2>Мої хобі</h2>
      <ul>
        @for (hobby of hobbies; track hobby) {
          <li>{{ hobby }}</li>
        }
      </ul>
    </section>

    <section>
      <h2>Улюблені книги</h2>
      <ol>
        @for (book of books; track book) {
          <li>{{ book }}</li>
        }
      </ol>
    </section>

    <section>
      <h2>Улюблене місто</h2>
      <p>
        Найбільше мені подобається Київ. Тут є і Дніпро, і пагорби, і старі
        собори поруч з новими будинками, тому завжди є куди піти.
      </p>
      <app-image src="kyiv.jpg" alt="Вид на Дніпро біля Лаври" />
      <p class="credit">Фото: Visem, CC BY-SA 4.0</p>
    </section>
  `,
})
export class Content {
  protected readonly nameActive = signal(false);
  protected readonly birthActive = signal(false);
  protected readonly hobbies = ["Більярд, піраміда", "Математика", "Спортзал"];
  protected readonly books = [
    "Clean Architecture",
    "Domain-Driven Design",
    "Patterns of Enterprise Application Architecture",
  ];
}
