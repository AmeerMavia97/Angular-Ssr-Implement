import { Component, inject } from "@angular/core";
import { WINDOW } from "../../../../shared/tokens/window.token";

@Component({
  selector: "app-property-confirmation",
  imports: [],
  templateUrl: "./property-confirmation.html",
  styleUrls: ["./property-confirmation.scss"],
})
export class PropertyConfirmation {
  private win = inject(WINDOW); 
  submit() {
    this.win?.location.reload(); 
  }
  
}
