import { useState } from 'react';
import AnimatedButton from '../../components/AnimatedButton/AnimatedButton';
import PageSection from '../../components/PageSection/PageSection';
import StyledInput from '../../components/StyledInput/StyledInput';
import { formatNumber } from './formatNumber';
import './LedResistorCalculator.scss';

const FIELDS = [
  ['ledSourceVoltage', 'ledSourceVoltage', 'voltage'],
  ['ledVoltageDrop', 'ledVoltageDrop', 'voltage'],
  ['ledCurrent', 'ledCurrent', 'current'],
  ['ledResistance', 'ledResistance', 'resistance'],
  ['ledPower', 'ledPower', 'power'],
];

const UNIT_OPTIONS = {
  voltage: [
    { value: 'mV', label: 'mV', factor: 0.001 },
    { value: 'V', label: 'V', factor: 1 },
    { value: 'kV', label: 'kV', factor: 1000 },
  ],
  current: [
    { value: 'uA', label: 'µA', factor: 0.000001 },
    { value: 'mA', label: 'mA', factor: 0.001 },
    { value: 'A', label: 'A', factor: 1 },
  ],
  resistance: [
    { value: 'Ω', label: 'Ω', factor: 1 },
    { value: 'kΩ', label: 'kΩ', factor: 1000 },
    { value: 'MΩ', label: 'MΩ', factor: 1000000 },
  ],
  power: [
    { value: 'mW', label: 'mW', factor: 0.001 },
    { value: 'W', label: 'W', factor: 1 },
    { value: 'kW', label: 'kW', factor: 1000 },
  ],
};

function getUnitFactor(field, unit) {
  return UNIT_OPTIONS[field].find((option) => option.value === unit)?.factor || 1;
}

function formatForUnit(field, baseValue) {
  const baseUnits = { voltage: 'V', current: 'A', resistance: 'Ω', power: 'W' };
  if (!Number.isFinite(baseValue)) return { value: '', unit: baseUnits[field] };
  if (field === 'voltage') {
    if (Math.abs(baseValue) < 1) return { value: formatNumber(baseValue * 1000), unit: 'mV' };
    if (Math.abs(baseValue) >= 1000) return { value: formatNumber(baseValue / 1000), unit: 'kV' };
  }
  if (field === 'current') {
    if (Math.abs(baseValue) < 0.001) return { value: formatNumber(baseValue * 1000000), unit: 'uA' };
    if (Math.abs(baseValue) < 1) return { value: formatNumber(baseValue * 1000), unit: 'mA' };
  }
  if (field === 'resistance') {
    if (Math.abs(baseValue) >= 1000000) return { value: formatNumber(baseValue / 1000000), unit: 'MΩ' };
    if (Math.abs(baseValue) >= 1000) return { value: formatNumber(baseValue / 1000), unit: 'kΩ' };
  }
  if (field === 'power') {
    if (Math.abs(baseValue) < 1) return { value: formatNumber(baseValue * 1000), unit: 'mW' };
    if (Math.abs(baseValue) >= 1000) return { value: formatNumber(baseValue / 1000), unit: 'kW' };
  }
  return { value: formatNumber(baseValue), unit: baseUnits[field] };
}

function solve(values) {
  const knownCount = FIELDS.filter(([key]) => values[key] !== '').length;
  if (knownCount !== 3) return { error: 'ledExactlyThree' };
  const numbers = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, value === '' ? null : Number(value)]));
  if (Object.values(numbers).some((value) => value !== null && (!Number.isFinite(value) || value <= 0))) return { error: 'ohmsLawPositive' };
  const Vs = numbers.ledSourceVoltage;
  const Vf = numbers.ledVoltageDrop;
  const I = numbers.ledCurrent;
  const R = numbers.ledResistance;
  const P = numbers.ledPower;
  let result;
  if (Vs !== null && Vf !== null && I !== null) {
    const Vr = Vs - Vf;
    result = { ledSourceVoltage: Vs, ledVoltageDrop: Vf, ledCurrent: I, ledResistance: Vr / I, ledPower: Vr * I };
  } else if (Vs !== null && Vf !== null && R !== null) {
    const Vr = Vs - Vf;
    result = { ledSourceVoltage: Vs, ledVoltageDrop: Vf, ledResistance: R, ledCurrent: Vr / R, ledPower: (Vr * Vr) / R };
  } else if (Vs !== null && Vf !== null && P !== null) {
    const Vr = Vs - Vf;
    result = { ledSourceVoltage: Vs, ledVoltageDrop: Vf, ledPower: P, ledCurrent: P / Vr, ledResistance: (Vr * Vr) / P };
  } else if (Vs !== null && I !== null && R !== null) {
    const Vr = I * R;
    result = { ledSourceVoltage: Vs, ledCurrent: I, ledResistance: R, ledVoltageDrop: Vs - Vr, ledPower: I * I * R };
  } else if (Vs !== null && I !== null && P !== null) {
    const Vr = P / I;
    result = { ledSourceVoltage: Vs, ledCurrent: I, ledPower: P, ledResistance: Vr / I, ledVoltageDrop: Vs - Vr };
  } else if (Vs !== null && R !== null && P !== null) {
    const I2 = Math.sqrt(P / R);
    const Vr = Math.sqrt(P * R);
    result = { ledSourceVoltage: Vs, ledResistance: R, ledPower: P, ledCurrent: I2, ledVoltageDrop: Vs - Vr };
  } else if (Vf !== null && I !== null && R !== null) {
    const Vr = I * R;
    result = { ledVoltageDrop: Vf, ledCurrent: I, ledResistance: R, ledSourceVoltage: Vf + Vr, ledPower: I * I * R };
  } else if (Vf !== null && I !== null && P !== null) {
    const Vr = P / I;
    result = { ledVoltageDrop: Vf, ledCurrent: I, ledPower: P, ledResistance: Vr / I, ledSourceVoltage: Vf + Vr };
  } else if (Vf !== null && R !== null && P !== null) {
    const I2 = Math.sqrt(P / R);
    const Vr = Math.sqrt(P * R);
    result = { ledVoltageDrop: Vf, ledResistance: R, ledPower: P, ledCurrent: I2, ledSourceVoltage: Vf + Vr };
  } else {
    return { error: 'ledAmbiguousValues' };
  }
  if (!result || Object.values(result).some((value) => !Number.isFinite(value) || value <= 0)) return { error: 'ledInvalidValues' };
  return result;
}

export default function LedResistorCalculator({ t }) {
  const [values, setValues] = useState({ ledSourceVoltage: '', ledVoltageDrop: '', ledCurrent: '', ledResistance: '', ledPower: '' });
  const [units, setUnits] = useState({
    ledSourceVoltage: 'V',
    ledVoltageDrop: 'V',
    ledCurrent: 'A',
    ledResistance: 'Ω',
    ledPower: 'W',
  });
  const [error, setError] = useState('');
  const [calculated, setCalculated] = useState([]);

  const handleCalculate = () => {
    const sourceValues = Object.fromEntries(FIELDS.map(([key, , type]) => [
      key,
      values[key] === '' ? '' : String(Number(values[key]) * getUnitFactor(type, units[key])) ,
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
    setValues({ ledSourceVoltage: '', ledVoltageDrop: '', ledCurrent: '', ledResistance: '', ledPower: '' });
    setUnits({ ledSourceVoltage: 'V', ledVoltageDrop: 'V', ledCurrent: 'A', ledResistance: 'Ω', ledPower: 'W' });
    setError('');
    setCalculated([]);
  };

  return (
    <PageSection title={t.ledResistorCalculatorTitle}>
      <p className="ohms-law-calculator__formula">{t.ledFormula}</p>
      <p className="ohms-law-calculator__instructions">{t.ledInstructions}</p>
      <div className="ohms-law-calculator__inputs">
        {FIELDS.map(([key, labelKey, type]) => (
          <div className="ohms-law-calculator__field" key={key}>
            <label htmlFor={`led-${key}`}>{t[labelKey]}</label>
            <div className="ohms-law-calculator__unit-input">
              <StyledInput bare type="number" step="any" min="0" variant="dynamic" id={`led-${key}`} value={values[key]} onChange={(event) => { setValues((current) => ({ ...current, [key]: event.target.value })); setError(''); setCalculated([]); }} className={calculated.includes(key) ? 'ohms-law-calculator__calculated' : ''} />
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
