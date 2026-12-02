import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import type { CreateOrderInput } from '../data-access/order.model';

/**
 * Typed reactive form. Server validation errors (422 with field errors) are passed back in
 * through `serverErrors` and shown next to the fields.
 */
@Component({
  selector: 'app-order-form',
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
      <label for="customer">Customer</label>
      <input id="customer" formControlName="customerId" [attr.aria-invalid]="form.controls.customerId.invalid && form.controls.customerId.touched" />
      @if (serverErrors()['customerId']; as message) {
        <p class="field-error">{{ message }}</p>
      }

      <fieldset formArrayName="lines">
        <legend>Lines</legend>
        @for (line of form.controls.lines.controls; track $index) {
          <div [formGroupName]="$index">
            <input formControlName="productId" aria-label="Product" />
            <input type="number" min="1" formControlName="quantity" aria-label="Quantity" />
            <button type="button" (click)="form.controls.lines.removeAt($index)">Remove</button>
          </div>
        }
        <button type="button" (click)="addLine()">Add line</button>
      </fieldset>

      <label for="notes">Notes</label>
      <textarea id="notes" formControlName="notes"></textarea>

      <button type="submit" [disabled]="saving()">Save</button>
    </form>
  `,
})
export class OrderFormComponent {
  private readonly fb = inject(FormBuilder).nonNullable;

  readonly saving = input(false);
  readonly serverErrors = input<Record<string, string>>({});
  readonly save = output<CreateOrderInput>();

  protected readonly form = this.fb.group({
    customerId: ['', Validators.required],
    lines: this.fb.array([this.line()]) as FormArray,
    notes: ['', Validators.maxLength(500)],
  });

  protected addLine() {
    this.form.controls.lines.push(this.line());
  }

  protected submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.save.emit(this.form.getRawValue() as CreateOrderInput);
  }

  private line() {
    return this.fb.group({ productId: ['', Validators.required], quantity: [1, [Validators.required, Validators.min(1)]] });
  }
}
