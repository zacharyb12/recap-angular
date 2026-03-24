import { Component } from '@angular/core';
import { InputComponent } from "../../components/input-component/input-component";

@Component({
  selector: 'app-input-output',
  imports: [InputComponent],
  templateUrl: './input-output.html',
  styleUrl: './input-output.css',
})
export class InputOutput {
  
  valueParent : string = "valeur de base";

  updateValue(newValue : string)
  {
    this.valueParent = newValue;
  }
}
