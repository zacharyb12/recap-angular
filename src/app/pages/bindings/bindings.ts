import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bindings',
  imports: [FormsModule],
  templateUrl: './bindings.html',
  styleUrl: './bindings.css',
})
export class Bindings {

  valeur : string = "valeur à afficher";

  valeurTwoWay : string = "valeur two way"

  valeurEventBinding : string = "event binding";

  updateWithEvent()
  {
    this.valeurEventBinding = "valeur changé";
  }
}
