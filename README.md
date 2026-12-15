# Income Calculator — B2B IT (Ryczałt 12% / PIT-28)

Kalkulator dochodu netto B2B (ryczałt ewidencjonowany 12% dla usług IT wg zasad PIT-28) napisany w React + TypeScript + Vite + Tailwind CSS.

## Założenia biznesowe
- **Stawka godzinowa:** edytowalna (fallback: `110,00 zł/h`)
- **ZUS społeczny:** edytowalny (fallback: `1 649,82 zł/mies.`, odliczany w 100% od przychodu w PIT-28)
- **Składka zdrowotna:** wyliczana automatycznie wg 3 progów rocznego przychodu (`498,35 zł` / `830,58 zł` / `1 495,04 zł`, 50% odliczane w PIT-28)
- **Fundusz Pracy i FS:** edytowalny (fallback: `138,47 zł/mies.`, nieodliczany w PIT-28; łączny przelew ZUS dla II progu: `2 618,87 zł/mies.`)
- **Podatek dochodowy:** Ryczałt `12%` (PIT-28, bez VAT; podstawa i podatek zaokrąglane do pełnych złotych)
- **Kalendarz i widoki:** automatyczne wyliczanie dni roboczych w Polsce (z uwzględnieniem świąt stałych i ruchomych), wybór konkretnego miesiąca oraz widok podsumowania rocznego

## Uruchomienie lokalne
```bash
pnpm install
pnpm dev
```
