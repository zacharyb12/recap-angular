import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-input-component',
  imports: [FormsModule],
  templateUrl: './input-component.html',
  styleUrl: './input-component.css',
})
export class InputComponent {
  valueToSend : string = "valeur enfant";

  @Output() emetteur = new EventEmitter;

  submitValue()
  {
    this.emetteur.emit(this.valueToSend)
  }
}
