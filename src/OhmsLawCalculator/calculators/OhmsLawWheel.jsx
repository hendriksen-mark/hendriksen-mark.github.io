
const WHEEL_FORMULAS = [
  { calculate: 'P', known: 'V × I', result: 'P = V × I' },
  { calculate: 'P', known: 'I × R', result: 'P = I² × R' },
  { calculate: 'P', known: 'V × R', result: 'P = V² / R' },
  { calculate: 'V', known: 'I × R', result: 'V = I × R' },
  { calculate: 'V', known: 'P / I', result: 'V = P / I' },
  { calculate: 'V', known: 'P × R', result: 'V = √(P × R)' },
  { calculate: 'I', known: 'V / R', result: 'I = V / R' },
  { calculate: 'I', known: 'P / V', result: 'I = P / V' },
  { calculate: 'I', known: 'P / R', result: 'I = √(P / R)' },
  { calculate: 'R', known: 'V / I', result: 'R = V / I' },
  { calculate: 'R', known: 'V² / P', result: 'R = V² / P' },
  { calculate: 'R', known: 'P / I²', result: 'R = P / I²' },
];

export default function OhmsLawWheel({ t }) {
  return (
    <div className="ohms-law-calculator__wheel-section">
      <h2 className="ohms-law-calculator__wheel-title">{t.ohmsLawWheelTitle}</h2>
      <p className="ohms-law-calculator__instructions">{t.ohmsLawWheelInstructions}</p>
      <div className="ohms-law-calculator__wheel" aria-label={t.ohmsLawWheelTitle}>
        {['P', 'V', 'I', 'R'].map((variable) => (
          <section
            className={`ohms-law-calculator__wheel-quadrant ohms-law-calculator__wheel-quadrant--${variable}`}
            key={variable}
          >
            <h3>{variable}</h3>
            {WHEEL_FORMULAS.filter((formula) => formula.calculate === variable).map((formula) => (
              <div className="ohms-law-calculator__wheel-formula" key={formula.result}>
                <span>{formula.result}</span>
                <small>{t.ohmsLawWheelKnown} {formula.known}</small>
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
import './OhmsLawWheel.scss';
