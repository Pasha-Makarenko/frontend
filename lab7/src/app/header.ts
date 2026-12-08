import { Component, input } from "@angular/core";

@Component({
  selector: "app-header",
  template: `
    <header>
      <h1>{{ title() }}</h1>
    </header>
  `,
})
export class Header {
  readonly title = input.required<string>();
}
