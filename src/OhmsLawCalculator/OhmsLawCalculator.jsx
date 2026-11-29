import { useState } from 'react';
import {
  FaBolt,
  FaDivide,
  FaLightbulb,
  FaMicrochip,
  FaThermometerHalf,
} from '@markhhh/react-icons/fa';
import PageHeader from '../components/PageHeader/PageHeader';
import PageContainer from '../components/PageContainer/PageContainer';
import PageSection from '../components/PageSection/PageSection';
import { useLanguage } from '../contexts/LanguageContext';
import translations from '../Translation/Translations';
import { versions } from '../config/versions';
import OhmsLawCalculatorPanel from './calculators/OhmsLawCalculatorPanel';
import VoltageDividerCalculator from './calculators/VoltageDividerCalculator';
import LedResistorCalculator from './calculators/LedResistorCalculator';
import { VoltageRegulatorCalculatorPanel } from './calculators/VoltageRegulatorCalculator';
import { SteinhartHartCalculatorPanel } from './calculators/SteinhartHartCalculator';
import './OhmsLawCalculator.scss';

function OhmsLawCalculator({ onBackToHome }) {
  const { language } = useLanguage();
  const t = translations[language] || translations.en;
  const [activeCalculator, setActiveCalculator] = useState('ohms-law');
  const activeHeader = {
    'ohms-law': {
      title: t.ohmsLawTabTitle,
      description: t.ohmsLawHeaderDescription,
      icon: FaBolt,
      version: versions.ohmsLawCalculator,
    },
    'divider': {
      title: t.voltageDividerCalculatorTitle,
      description: t.dividerHeaderDescription,
      icon: FaDivide,
      version: versions.voltageDividerCalculator,
    },
    'led': {
      title: t.ledResistorCalculatorTitle,
      description: t.ledHeaderDescription,
      icon: FaLightbulb,
      version: versions.ledResistorCalculator,
    },
    'voltage-regulator': {
      title: t.voltageRegulatorTabTitle,
      description: t.voltageRegulatorHeaderDescription,
      icon: FaMicrochip,
      version: versions.voltageRegulatorCalculator,
    },
    'steinhart-hart': {
      title: t.ntcTabTitle,
      description: t.ntcHeaderDescription,
      icon: FaThermometerHalf,
      version: versions.steinhartHartCalculator,
    },
  }[activeCalculator];
  const ActiveHeaderIcon = activeHeader.icon;

  return (
    <PageContainer className="ohms-law-calculator" version={activeHeader.version}>
      <PageHeader
        onBackToHome={onBackToHome}
        title={<><ActiveHeaderIcon /> {activeHeader.title}</>}
        description={activeHeader.description}
      />

      <PageSection className="ohms-law-calculator__tabs-section">
        <div
          className="ohms-law-calculator__tabs"
          role="tablist"
          style={{ '--tab-count': 5 }}
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCalculator === 'ohms-law'}
            className={`ohms-law-calculator__tab ${activeCalculator === 'ohms-law' ? 'ohms-law-calculator__tab--active' : ''}`}
            onClick={() => setActiveCalculator('ohms-law')}
          >
            <FaBolt /> {t.ohmsLawTabTitle}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeCalculator === 'divider'}
            className={`ohms-law-calculator__tab ${activeCalculator === 'divider' ? 'ohms-law-calculator__tab--active' : ''}`}
            onClick={() => setActiveCalculator('divider')}
          >
            <FaDivide /> {t.voltageDividerCalculatorTitle}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeCalculator === 'led'}
            className={`ohms-law-calculator__tab ${activeCalculator === 'led' ? 'ohms-law-calculator__tab--active' : ''}`}
            onClick={() => setActiveCalculator('led')}
          >
            <FaLightbulb /> {t.ledResistorCalculatorTitle}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeCalculator === 'voltage-regulator'}
            className={`ohms-law-calculator__tab ${activeCalculator === 'voltage-regulator' ? 'ohms-law-calculator__tab--active' : ''}`}
            onClick={() => setActiveCalculator('voltage-regulator')}
          >
            <FaMicrochip /> {t.voltageRegulatorTabTitle}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeCalculator === 'steinhart-hart'}
            className={`ohms-law-calculator__tab ${activeCalculator === 'steinhart-hart' ? 'ohms-law-calculator__tab--active' : ''}`}
            onClick={() => setActiveCalculator('steinhart-hart')}
          >
            <FaThermometerHalf /> {t.ntcTabTitle}
          </button>
        </div>
      </PageSection>

      {activeCalculator === 'ohms-law' && <OhmsLawCalculatorPanel t={t} />}
      {activeCalculator === 'divider' && <VoltageDividerCalculator t={t} />}
      {activeCalculator === 'led' && <LedResistorCalculator t={t} />}
      {activeCalculator === 'voltage-regulator' && <VoltageRegulatorCalculatorPanel t={t} />}
      {activeCalculator === 'steinhart-hart' && <SteinhartHartCalculatorPanel t={t} />}
    </PageContainer>
  );
}

export default OhmsLawCalculator;
