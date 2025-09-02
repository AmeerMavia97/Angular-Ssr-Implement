import { Component, output, input, inject } from '@angular/core';
import {
  IAccountInformation,
  IAddressInformation,
} from '../../../../../shared/interface/property';
import { WINDOW } from '../../../../../shared/tokens/window.token';

@Component({
  selector: 'app-completed-form',
  imports: [],
  templateUrl: './completed-form.html',
  styleUrls: ['./completed-form.scss'],
})
export class CompletedForm {
  readonly accountData = input<IAccountInformation>();
  readonly addressData = input<IAddressInformation>();
  readonly activeSteps = output<number>();

  public activeStep = 3;
  private win = inject(WINDOW); // returns `window` in browser, `null` on SSR

  previous() {
    this.activeSteps.emit(this.activeStep - 1);
  }

  async submit() {
    // SSR guard: server pe kuch mat karo
    if (!this.win) return;

    // ✅ Lazy-load SweetAlert2 only in the browser
    const { default: Swal } = await import('sweetalert2');

    const result = await Swal.fire({
      title: 'Are you sure you want to submit the form?',
      text: 'please confirm the details',
      icon: 'question',
      confirmButtonText: 'Submit',
      confirmButtonColor: '#e64942',
      showCancelButton: true,
      cancelButtonColor: '#efefef',
    });

    if (result.isConfirmed) {
      this.win.location.reload();
    }
  }
}
