import { useState } from 'react';
import AnimatedButton from '../../components/AnimatedButton/AnimatedButton';
import PageSection from '../../components/PageSection/PageSection';
import StyledInput from '../../components/StyledInput/StyledInput';
import OhmsLawWheel from './OhmsLawWheel';
import { formatNumber } from './formatNumber';
import './OhmsLawCalculatorPanel.scss';

const FIELDS = [
  ['voltage', 'ohmsLawVoltage', 'ohmsLawVolts'],
  ['current', 'ohmsLawCurrent', 'ohmsLawAmps'],
  ['resistance', 'ohmsLawResistance', 'ohmsLawOhms'],
  ['power', 'ohmsLawPower', 'ohmsLawWatts'],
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
  if (field === 'voltage') {
    if (Math.abs(baseValue) < 1) return { value: formatNumber(baseValue * 1000), unit: 'mV' };
    if (Math.abs(baseValue) >= 1000) return { value: formatNumber(baseValue / 1000), unit: 'kV' };
  }
  return { value: formatNumber(baseValue), unit: baseUnits[field] };
}

function solve(values) {
  const [V, I, R, P] = [
    values.voltage === '' ? null : Number(values.voltage),
    values.current === '' ? null : Number(values.current),
    values.resistance === '' ? null : Number(values.resistance),
    values.power === '' ? null : Number(values.power),
  ];
  if ([V, I, R, P].filter((value) => value !== null).length !== 2) return { error: 'ohmsLawExactlyTwo' };
  if ([V, I, R, P].some((value) => value !== null && (!Number.isFinite(value) || value <= 0))) return { error: 'ohmsLawPositive' };

  if (V !== null && I !== null) return { voltage: V, current: I, resistance: V / I, power: V * I };
  if (V !== null && R !== null) return { voltage: V, resistance: R, current: V / R, power: (V * V) / R };
  if (V !== null && P !== null) return { voltage: V, power: P, current: P / V, resistance: (V * V) / P };
  if (I !== null && R !== null) return { current: I, resistance: R, voltage: I * R, power: I * I * R };
  if (I !== null && P !== null) return { current: I, power: P, voltage: P / I, resistance: P / (I * I) };
  if (R !== null && P !== null) {
    const current = Math.sqrt(P / R);
    return { resistance: R, power: P, voltage: Math.sqrt(P * R), current };
  }
  return { error: 'ohmsLawExactlyTwo' };
}

export default function OhmsLawCalculatorPanel({ t }) {
  const [values, setValues] = useState({ voltage: '', current: '', resistance: '', power: '' });
  const [units, setUnits] = useState({ voltage: 'V', current: 'A', resistance: 'Ω', power: 'W' });
  const [error, setError] = useState('');
  const [calculated, setCalculated] = useState([]);

  const handleChange = (field, value) => {
    setValues((current) => ({ ...current, [field]: value }));
    setError('');
    setCalculated([]);
  };

  const handleCalculate = () => {
    const sourceValues = Object.fromEntries(FIELDS.map(([key]) => [
      key,
      values[key] === '' ? '' : String(Number(values[key]) * getUnitFactor(key, units[key])),
    ]));
    const result = solve(sourceValues);
    if (result.error) {
      setError(t[result.error]);
      setCalculated([]);
      return;
    }
    const known = FIELDS.filter(([key]) => sourceValues[key] !== '').map(([key]) => key);
    setCalculated(FIELDS.filter(([key]) => !known.includes(key)).map(([key]) => key));
    const nextValues = {};
    const nextUnits = { ...units };
    FIELDS.forEach(([key]) => {
      const formatted = formatForUnit(key, result[key]);
      nextValues[key] = formatted.value;
      nextUnits[key] = formatted.unit;
    });
    setValues(nextValues);
    setUnits(nextUnits);
  };

  const handleClear = () => {
    setValues({ voltage: '', current: '', resistance: '', power: '' });
    setUnits({ voltage: 'V', current: 'A', resistance: 'Ω', power: 'W' });
    setError('');
    setCalculated([]);
  };

  return (
    <PageSection title={t.ohmsLawCalculatorTitle}>
      <p className="ohms-law-calculator__formula">{t.ohmsLawFormula}</p>
      <div className="ohms-law-calculator__inputs">
        {FIELDS.map(([key, labelKey]) => (
          <div className="ohms-law-calculator__field" key={key}>
            <label htmlFor={`ohms-law-${key}`}>{t[labelKey]}</label>
            <div className="ohms-law-calculator__unit-input">
              <StyledInput bare type="number" step="any" min="0" variant="dynamic" id={`ohms-law-${key}`} value={values[key]} onChange={(event) => handleChange(key, event.target.value)} className={calculated.includes(key) ? 'ohms-law-calculator__calculated' : ''} />
              <select aria-label={`${t[labelKey]} unit`} value={units[key]} onChange={(event) => setUnits((current) => ({ ...current, [key]: event.target.value }))}>
                {UNIT_OPTIONS[key].map((option) => (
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
      <OhmsLawWheel t={t} />
    </PageSection>
  );
}
