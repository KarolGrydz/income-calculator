import type {
  CalculatorDefaultFallbacks,
  CalculatorFormValues,
} from '../../types/calculator';

export interface CalculatorParametersFormProps {
  values: CalculatorFormValues;
  fallbacks: CalculatorDefaultFallbacks;
  defaultWorkingHours: number;
  isWorkingHoursDisabled: boolean;
  onHourlyRateChange: (value: string) => void;
  onZusSocialChange: (value: string) => void;
  onWorkingHoursChange: (value: string) => void;
}

export function CalculatorParametersForm({
  values,
  fallbacks,
  defaultWorkingHours,
  isWorkingHoursDisabled,
  onHourlyRateChange,
  onZusSocialChange,
  onWorkingHoursChange,
}: CalculatorParametersFormProps) {
  return (
    <section aria-labelledby="parameters-heading">
      <h2 id="parameters-heading">Parametry wejściowe</h2>
      <form onSubmit={(event) => event.preventDefault()}>
        <label>
          <span>Stawka godzinowa (PLN/h)</span>
          <input
            type="number"
            name="hourlyRate"
            value={values.hourlyRateInput}
            placeholder={String(fallbacks.hourlyRate)}
            onChange={(event) => onHourlyRateChange(event.target.value)}
          />
        </label>

        <label>
          <span>ZUS społeczny (PLN/mies.)</span>
          <input
            type="number"
            name="zusSocial"
            step="0.01"
            value={values.zusSocialInput}
            placeholder={String(fallbacks.zusSocial)}
            onChange={(event) => onZusSocialChange(event.target.value)}
          />
        </label>

        <label>
          <span>Liczba godzin roboczych</span>
          <input
            type="number"
            name="workingHours"
            value={values.workingHoursInput}
            placeholder={String(defaultWorkingHours)}
            disabled={isWorkingHoursDisabled}
            onChange={(event) => onWorkingHoursChange(event.target.value)}
          />
        </label>
      </form>
    </section>
  );
}
