import homeActive from '@/assets/tabbar/Home-Actif.svg';
import homeInactive from '@/assets/tabbar/Home-Inactif.svg';
import readmeActive from '@/assets/tabbar/Readme-Actif.svg';
import readmeInactive from '@/assets/tabbar/Readme-Inactif.svg';
import profileActive from '@/assets/tabbar/Profile-Actif.svg';
import profileInactive from '@/assets/tabbar/Profile-Inactif.svg';
import tick from '@/assets/tick.svg';
import hero from '@/assets/tournois.jpg';

import flagDE from '@/assets/flags/DE.png';
import flagES from '@/assets/flags/ES.png';
import flagFR from '@/assets/flags/FR.png';
import flagPT from '@/assets/flags/PT.png';

import iconF from '@/assets/icons/f.png';
import iconKo from '@/assets/icons/ko.png';
import iconM from '@/assets/icons/m.png';
import iconMko from '@/assets/icons/mko.png';
import iconMst from '@/assets/icons/mst.png';
import iconMt from '@/assets/icons/mt.png';
import iconRee from '@/assets/icons/ree.png';
import iconWi from '@/assets/icons/wi.png';

import type { Flag, Icon } from '@/data';

export const assets = {
  hero,
  tick,
  tabbar: {
    homeActive,
    homeInactive,
    readmeActive,
    readmeInactive,
    profileActive,
    profileInactive,
  },
  flags: {
    DE: flagDE,
    ES: flagES,
    FR: flagFR,
    PT: flagPT,
  } satisfies Record<Flag, string>,
  icons: {
    f: iconF,
    ko: iconKo,
    m: iconM,
    mko: iconMko,
    mst: iconMst,
    mt: iconMt,
    ree: iconRee,
    wi: iconWi,
  } satisfies Record<Icon, string>,
} as const;
