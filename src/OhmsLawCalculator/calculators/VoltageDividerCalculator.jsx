import { useState } from 'react';
import AnimatedButton from '../../components/AnimatedButton/AnimatedButton';
import PageSection from '../../components/PageSection/PageSection';
import StyledInput from '../../components/StyledInput/StyledInput';
import { formatNumber } from './formatNumber';
import './VoltageDividerCalculator.scss';

const FIELDS = [
  ['sourceVoltage', 'dividerSourceVoltage', 'voltage'],
  ['r1', 'dividerResistance1', 'resistance'],
  ['r2', 'dividerResistance2', 'resistance'],
  ['outputVoltage', 'dividerOutputVoltage', 'voltage'],
];

const UNIT_OPTIONS = {
  voltage: [
    { value: 'mV', label: 'mV', factor: 0.001 },
    { value: 'V', label: 'V', factor: 1 },
    { value: 'kV', label: 'kV', factor: 1000 },
  ],
  resistance: [
    { value: 'Ω', label: 'Ω', factor: 1 },
    { value: 'kΩ', label: 'kΩ', factor: 1000 },
    { value: 'MΩ', label: 'MΩ', factor: 1000000 },
  ],
};

function getUnitFactor(field, unit) {
  return UNIT_OPTIONS[field].find((option) => option.value === unit)?.factor || 1;
}

function formatForUnit(field, baseValue) {
  const baseUnits = { voltage: 'V', resistance: 'Ω' };
  if (!Number.isFinite(baseValue)) return { value: '', unit: baseUnits[field] };
  if (field === 'voltage') {
    if (Math.abs(baseValue) < 1) return { value: formatNumber(baseValue * 1000), unit: 'mV' };
    if (Math.abs(baseValue) >= 1000) return { value: formatNumber(baseValue / 1000), unit: 'kV' };
  }
  if (field === 'resistance') {
    if (Math.abs(baseValue) >= 1000000) return { value: formatNumber(baseValue / 1000000), unit: 'MΩ' };
    if (Math.abs(baseValue) >= 1000) return { value: formatNumber(baseValue / 1000), unit: 'kΩ' };
  }
  return { value: formatNumber(baseValue), unit: baseUnits[field] };
}

function solve(values) {
  const knownCount = FIELDS.filter(([key]) => values[key] !== '').length;
  if (knownCount !== 3) return { error: 'dividerExactlyThree' };
  const numbers = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value === '' ? null : Number(value)]));
  if (Object.values(numbers).some((value) => value !== null && (!Number.isFinite(value) || value <= 0))) return { error: 'ohmsLawPositive' };
  const { sourceVoltage: Vs, r1: R1, r2: R2, outputVoltage: Vout } = numbers;
  let result;
  if (Vout === null) result = { sourceVoltage: Vs, r1: R1, r2: R2, outputVoltage: Vs * R2 / (R1 + R2) };
  else if (Vs === null) result = { r1: R1, r2: R2, outputVoltage: Vout, sourceVoltage: Vout * (R1 + R2) / R2 };
  else if (R1 === null) {
    if (Vout >= Vs) return { error: 'dividerImpossibleRatio' };
    result = { sourceVoltage: Vs, r2: R2, outputVoltage: Vout, r1: R2 * (Vs / Vout - 1) };
  } else if (R2 === null) {
    if (Vout >= Vs) return { error: 'dividerImpossibleRatio' };
    result = { sourceVoltage: Vs, r1: R1, outputVoltage: Vout, r2: R1 * Vout / (Vs - Vout) };
  }
  if (!result || Object.values(result).some((value) => !Number.isFinite(value) || value <= 0)) return { error: 'dividerInvalidValues' };
  return result;
}

export default function VoltageDividerCalculator({ t }) {
  const [values, setValues] = useState({ sourceVoltage: '', r1: '', r2: '', outputVoltage: '' });
  const [units, setUnits] = useState({ sourceVoltage: 'V', r1: 'Ω', r2: 'Ω', outputVoltage: 'V' });
  const [error, setError] = useState('');
  const [calculated, setCalculated] = useState([]);

  const handleCalculate = () => {
    const sourceValues = Object.fromEntries(FIELDS.map(([key, , type]) => [
      key,
      values[key] === '' ? '' : String(Number(values[key]) * getUnitFactor(type, units[key])),
    ]));
    const result = solve(sourceValues);
    if (result.error) {
      setError(t[result.error]);
      setCalculated([]);
      return;
    }
    const known = FIELDS.filter(([key]) => values[key] !== '').map(([key]) => key);
    setCalculated(FIELDS.filter(([key]) => !known.includes(key)).map(([key]) => key));
    const nextValues = {};
    const nextUnits = { ...units };
    FIELDS.forEach(([key, , type]) => {
      const formatted = formatForUnit(type, result[key]);
      nextValues[key] = formatted.value;
      nextUnits[key] = formatted.unit;
    });
    setValues(nextValues);
    setUnits(nextUnits);
  };

  const handleClear = () => {
    setValues({ sourceVoltage: '', r1: '', r2: '', outputVoltage: '' });
    setUnits({ sourceVoltage: 'V', r1: 'Ω', r2: 'Ω', outputVoltage: 'V' });
    setError('');
    setCalculated([]);
  };

  return (
    <PageSection title={t.voltageDividerCalculatorTitle}>
      <p className="ohms-law-calculator__formula">{t.dividerFormula}</p>
      <p className="ohms-law-calculator__instructions">{t.dividerInstructions}</p>
      <div className="ohms-law-calculator__inputs">
        {FIELDS.map(([key, labelKey, type]) => (
          <div className="ohms-law-calculator__field" key={key}>
            <label htmlFor={`divider-${key}`}>{t[labelKey]}</label>
            <div className="ohms-law-calculator__unit-input">
              <StyledInput bare type="number" step="any" min="0" variant="dynamic" id={`divider-${key}`} value={values[key]} onChange={(event) => { setValues((current) => ({ ...current, [key]: event.target.value })); setError(''); setCalculated([]); }} className={calculated.includes(key) ? 'ohms-law-calculator__calculated' : ''} />
              <select aria-label={`${t[labelKey]} unit`} value={units[key]} onChange={(event) => setUnits((current) => ({ ...current, [key]: event.target.value }))}>
                {UNIT_OPTIONS[type].map((option) => (
                  <option key={option.value} value={option.value}>{option.label}</option>
                ))}
              </select>
            </div>
          </div>
        ))}
      </div>
      {error && <p className="ohms-law-calculator__error">{error}</p>}
      <div className="ohms-law-calculator__actions">
        <AnimatedButton color="orange" onClick={handleCalculate}>{t.ohmsLawCalculate}</AnimatedButton>
        <AnimatedButton color="gray" onClick={handleClear}>{t.ohmsLawClear}</AnimatedButton>
      </div>
    </PageSection>
  );
}
