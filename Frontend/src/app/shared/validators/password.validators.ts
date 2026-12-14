import { ValidationErrors, ValidatorFn } from "@angular/forms";

export const passwordStrength: ValidatorFn = (control): ValidationErrors | null => {
    const value: string = control.value ?? '';
    const errors: ValidationErrors = {};

    if (value && !/[A-Z]/.test(value)) errors['uppercase'] = true;
    if (value && !/[a-z]/.test(value)) errors['lowercase'] = true;
    if (value && !/[0-9]/.test(value)) errors['numver'] = true;

    return Object.keys(errors).length ? errors : null;
}

export const matchesControl = (otherName: string): ValidatorFn => (control) => {
  const other = control.parent?.get(otherName);
  return other && control.value !== other.value ? { mismatch: true } : null;
};