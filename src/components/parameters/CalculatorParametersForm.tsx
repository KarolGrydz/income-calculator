import {
  Briefcase,
  Clock,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Wallet,
} from 'lucide-react';
import type {
  CalculatorDefaultFallbacks,
  CalculatorFormValues,
} from '../../types/calculator';
import { formatPln } from '../../utils/formatters';

export interface CalculatorParametersFormProps {
  values: CalculatorFormValues;
  fallbacks: CalculatorDefaultFallbacks;
  defaultWorkingHours: number;
  isCustomWorkingHours: boolean;
  isWorkingHoursDisabled: boolean;
  onHourlyRateChange: (value: string) => void;
  onZusSocialChange: (value: string) => void;
  onLaborFundChange: (value: string) => void;
  onWorkingHoursChange: (value: string) => void;
  onResetWorkingHours: () => void;
}

export function CalculatorParametersForm({
  values,
  fallbacks,
  defaultWorkingHours,
  isCustomWorkingHours,
  isWorkingHoursDisabled,
  onHourlyRateChange,
  onZusSocialChange,
  onLaborFundChange,
  onWorkingHoursChange,
  onResetWorkingHours,
}: CalculatorParametersFormProps) {
  return (
    <section
      aria-labelledby="parameters-heading"
      className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="mb-4 flex items-center gap-2.5">
        <SlidersHorizontal
          className="h-4 w-4 text-indigo-600"
          aria-hidden="true"
        />
        <h2
          id="parameters-heading"
          className="text-sm font-semibold uppercase tracking-wider text-slate-700"
        >
          Parametry wejściowe
        </h2>
      </div>

      <form
        onSubmit={(event) => event.preventDefault()}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <label className="flex flex-col gap-1.5">
          <span className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
            <Wallet className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            Stawka godzinowa
          </span>
          <div className="relative">
            <input
              type="number"
              name="hourlyRate"
              min="0"
              step="1"
              value={values.hourlyRateInput}
              placeholder={String(fallbacks.hourlyRate)}
              onChange={(event) => onHourlyRateChange(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-3.5 pr-16 text-sm font-semibold tabular-nums text-slate-900 placeholder:font-normal placeholder:text-slate-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
            />
            <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-slate-400">
              PLN/h
            </span>
          </div>
          <span className="text-xs text-slate-500">
            Domyślnie: {formatPln(fallbacks.hourlyRate)}/h
          </span>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
            <ShieldCheck
              className="h-3.5 w-3.5 text-slate-400"
              aria-hidden="true"
            />
            ZUS społeczny
          </span>
          <div className="relative">
            <input
              type="number"
              name="zusSocial"
              min="0"
              step="0.01"
              value={values.zusSocialInput}
              placeholder={String(fallbacks.zusSocial)}
              onChange={(event) => onZusSocialChange(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-3.5 pr-20 text-sm font-semibold tabular-nums text-slate-900 placeholder:font-normal placeholder:text-slate-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
            />
            <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-slate-400">
              PLN/mies.
            </span>
          </div>
          <span className="text-xs text-slate-500">
            Domyślnie: {formatPln(fallbacks.zusSocial)} (100% odl. PIT-28)
          </span>
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="flex items-center gap-1.5 text-sm font-medium text-slate-700">
            <Briefcase
              className="h-3.5 w-3.5 text-slate-400"
              aria-hidden="true"
            />
            Fundusz Pracy i FS
          </span>
          <div className="relative">
            <input
              type="number"
              name="laborFund"
              min="0"
              step="0.01"
              value={values.laborFundInput}
              placeholder={String(fallbacks.laborFund)}
              onChange={(event) => onLaborFundChange(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-3.5 pr-20 text-sm font-semibold tabular-nums text-slate-900 placeholder:font-normal placeholder:text-slate-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10"
            />
            <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-slate-400">
              PLN/mies.
            </span>
          </div>
          <span className="text-xs text-slate-500">
            Domyślnie: {formatPln(fallbacks.laborFund)} (bez odl. PIT-28)
          </span>
        </label>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="working-hours-input"
              className="flex items-center gap-1.5 text-sm font-medium text-slate-700"
            >
              <Clock
                className="h-3.5 w-3.5 text-slate-400"
                aria-hidden="true"
              />
              Godziny robocze
            </label>
            {!isWorkingHoursDisabled && isCustomWorkingHours ? (
              <button
                type="button"
                onClick={onResetWorkingHours}
                className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Resetuj
              </button>
            ) : null}
          </div>
          <div className="relative">
            <input
              id="working-hours-input"
              type="number"
              name="workingHours"
              min="0"
              step="1"
              value={values.workingHoursInput}
              placeholder={String(defaultWorkingHours)}
              disabled={isWorkingHoursDisabled}
              onChange={(event) => onWorkingHoursChange(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 pl-3.5 pr-14 text-sm font-semibold tabular-nums text-slate-900 placeholder:font-normal placeholder:text-slate-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500"
            />
            <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-xs font-medium text-slate-400">
              godz.
            </span>
          </div>
          <span className="text-xs text-slate-500">
            {isWorkingHoursDisabled
              ? 'Suma godzin ze wszystkich 12 miesięcy'
              : `Kalendarz miesiąca: ${defaultWorkingHours} h`}
          </span>
        </div>
      </form>
    </section>
  );
}
