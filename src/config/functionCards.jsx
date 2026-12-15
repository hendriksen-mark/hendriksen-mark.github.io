import {
  FaCalendarAlt,
  FaCog,
  FaWifi,
  FaReact,
} from '@markhhh/react-icons/fa';
import {
  SiCreality,
  SiPihole,
  SiUptimekuma,
  SiNextcloud,
  SiHomebridge,
  SiHomeassistant,
  SiRaspberrypi,
  SiOctoprint,
  SiWeblate,
} from '@markhhh/react-icons/si';
import { GiHexagonalNut } from '@markhhh/react-icons/gi';
import { PiMonitorDuotone, PiSpeedometerFill } from '@markhhh/react-icons/pi';
import { IoIosSpeedometer } from '@markhhh/react-icons/io';
import { ShDiyhueDark, ShSureFinanceDark, ShKomodo, ShCoolerControl } from '@markhhh/react-icons/sh';
import { RiOmega } from '@markhhh/react-icons/ri';
import { FaMicrochip } from '@markhhh/react-icons/fa6';

/**
 * Single source of truth for all home-page function cards.
 *
 * To add a new tool:
 *   1. Add an entry here (title/descriptionKey must exist in Translations.jsx).
 *   2. Add a route + component import in App.jsx.
 *   That's it — Home.jsx and colours update automatically.
 *
 * Fields:
 *   id           – unique identifier, used as the navigation view key
 *   icon         – React icon element shown on the card
 *   titleKey     – key in the translations object for the card title
 *   descriptionKey – key for the card description
 *   url          – (optional) external URL; opens in a new tab instead of routing
 *   color        – (optional) explicit hex/css colour override
 *   disabled     – (optional) greys out the card and disables click
 */
export const FUNCTION_CARDS = [
  {
    id: 'game-schedule',
    icon: <FaCalendarAlt />,
    titleKey: 'gameScheduleGenerator',
    descriptionKey: 'gameScheduleDescription',
  },
  {
    id: 'thread-calculator',
    icon: <GiHexagonalNut />,
    titleKey: 'threadCalculatorTitle',
    descriptionKey: 'threadCalculatorDescription',
  },
  {
    id: 'ohms-law-calculator',
    icon: <RiOmega />,
    titleKey: 'ohmsLawCalculatorTitle',
    descriptionKey: 'ohmsLawCalculatorDescription',
  },
  {
    id: 'sure',
    icon: <ShSureFinanceDark />,
    titleKey: 'sureTitle',
    descriptionKey: 'sureDescription',
    url: 'https://hendriksen-mark.webredirect.org:81',
  },
  {
    id: 'pihole',
    icon: <SiPihole />,
    titleKey: 'piholeTitle',
    descriptionKey: 'piholeDescription',
    url: 'https://hendriksen-mark.webredirect.org:82/admin/',
  },
  {
    id: 'octoprint-crx',
    icon: <SiCreality />,
    titleKey: 'octoprintCrxTitle',
    descriptionKey: 'octoprintCrxDescription',
    url: 'https://hendriksen-mark.webredirect.org:83',
  },
  {
    id: 'octoprint-aliexpress',
    icon: <SiOctoprint />,
    titleKey: 'octoprintAliexpressTitle',
    descriptionKey: 'octoprintAliexpressDescription',
    url: 'https://hendriksen-mark.webredirect.org:84',
  },
  {
    id: 'p1monitor',
    icon: <PiMonitorDuotone />,
    titleKey: 'p1monitorTitle',
    descriptionKey: 'p1monitorDescription',
    url: 'https://hendriksen-mark.webredirect.org:85',
  },
  {
    id: 'uptimekuma',
    icon: <SiUptimekuma />,
    titleKey: 'uptimekumaTitle',
    descriptionKey: 'uptimekumaDescription',
    url: 'https://hendriksen-mark.webredirect.org:86',
  },
  {
    id: 'nextcloud',
    icon: <SiNextcloud />,
    titleKey: 'nextcloudTitle',
    descriptionKey: 'nextcloudDescription',
    url: 'https://hendriksen-mark.webredirect.org:443',
  },
  {
    id: 'speedtest-local',
    icon: <IoIosSpeedometer />,
    titleKey: 'speedtestlocalTitle',
    descriptionKey: 'speedtestlocalDescription',
    url: 'https://hendriksen-mark.webredirect.org:88',
  },
  {
    id: 'speedtest',
    icon: <PiSpeedometerFill />,
    titleKey: 'speedtestTitle',
    descriptionKey: 'speedtestDescription',
    url: 'https://hendriksen-mark.webredirect.org:89',
  },
  {
    id: 'weblate',
    icon: <SiWeblate />,
    titleKey: 'weblateTitle',
    descriptionKey: 'weblateDescription',
    url: 'https://hendriksen-mark.webredirect.org:90',
  },
  {
    id: 'nebula',
    icon: <FaWifi />,
    titleKey: 'nebulaTitle',
    descriptionKey: 'nebulaDescription',
    url: 'https://nebula.zyxel.com/cc/ui/index.html',
  },
  {
    id: 'react_icons',
    icon: <FaReact />,
    titleKey: 'reactIconsTitle',
    descriptionKey: 'reactIconsDescription',
    url: 'https://hendriksen-mark.github.io/react-icons/',
  },
  {
    id: 'homebridge',
    icon: <SiHomebridge />,
    titleKey: 'homebridgeTitle',
    descriptionKey: 'homebridgeDescription',
    url: 'http://192.168.1.2:8581',
  },
  {
    id: 'diy-hue',
    icon: <ShDiyhueDark />,
    titleKey: 'diyHueTitle',
    descriptionKey: 'diyHueDescription',
    url: 'http://192.168.1.2:80',
  },
  {
    id: 'homeassistant',
    icon: <SiHomeassistant />,
    titleKey: 'homeassistantTitle',
    descriptionKey: 'homeassistantDescription',
    url: 'http://192.168.1.2:8123',
  },
  {
    id: 'pi-server-woonkamer',
    icon: <SiRaspberrypi />,
    titleKey: 'piServerWoonkamerTitle',
    descriptionKey: 'piServerWoonkamerDescription',
    url: 'http://192.168.1.17:5002',
  },
  {
    id: 'pi-server-slaapkamer',
    icon: <SiRaspberrypi />,
    titleKey: 'piServerSlaapkamerTitle',
    descriptionKey: 'piServerSlaapkamerDescription',
    url: 'http://192.168.1.16:5002',
  },
  {
    id: 'komodo',
    icon: <ShKomodo />,
    titleKey: 'komodoTitle',
    descriptionKey: 'komodoDescription',
    url: 'https://192.168.1.2:8285',
  },
  {
    id: 'openlinkhub',
    icon: <FaMicrochip />,
    titleKey: 'openlinkhubTitle',
    descriptionKey: 'openlinkhubDescription',
    url: 'http://192.168.1.2:27003',
  },
  {
    id: 'cooler-control',
    icon: <ShCoolerControl />,
    titleKey: 'coolerControlTitle',
    descriptionKey: 'coolerControlDescription',
    url: 'http://192.168.1.2:11987',
  },
  // ── Placeholder ──────────────────────────────────────────────────────────────
  {
    id: 'coming-soon',
    icon: <FaCog />,
    titleKey: 'moreFunctionsTitle',
    descriptionKey: 'moreFunctionsDescription',
    color: '#9E9E9E',
    disabled: true,
  },
];

/** Ordered list of real (non-disabled) card IDs — drives colour hue spacing. */
export const FUNCTION_IDS = FUNCTION_CARDS.filter((c) => !c.disabled).map(
  (c) => c.id,
);

/** Total number of real cards — used as the HSL hue divisor. */
export const TOTAL_FUNCTIONS = FUNCTION_IDS.length;

/** Lookup: card id → its index in FUNCTION_IDS (for colour generation). */
export const VIEW_TO_INDEX = Object.fromEntries(
  FUNCTION_IDS.map((id, i) => [id, i]),
);
