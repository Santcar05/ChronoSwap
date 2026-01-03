import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-modal-information',
  imports: [],
  templateUrl: './modal-information.html',
  styleUrl: './modal-information.css',
})
export class ModalInformation {
  @Output() close = new EventEmitter<void>();

  onClose() {
    this.close.emit();
  }
}
