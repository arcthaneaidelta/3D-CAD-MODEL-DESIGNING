export type CasingProfile = 'compact' | 'extended';
export type MagnetConfig = 'single' | 'dual' | 'multi';
export type PanelType = 'acoustic' | 'decorative' | 'rigid';
export type RetentionConcept = 'cap' | 'locking';

export interface MuteMatrixConfig {
  casingProfile: CasingProfile;
  magnetConfig: MagnetConfig;
  panelType: PanelType;
  retentionConcept: RetentionConcept;
}

export const DEFAULT_CONFIG: MuteMatrixConfig = {
  casingProfile: 'compact',
  magnetConfig: 'dual',
  panelType: 'acoustic',
  retentionConcept: 'cap',
};

export const CASING_OPTIONS: {
  id: CasingProfile;
  label: string;
  description: string;
}[] = [
  {
    id: 'compact',
    label: 'Compact profile',
    description: 'Minimal corner wrap preserving maximum exposed aluminum frame.',
  },
  {
    id: 'extended',
    label: 'Extended profile',
    description: 'Broader structural flange for increased receiver support.',
  },
];

export const MAGNET_OPTIONS: {
  id: MagnetConfig;
  label: string;
  shortLabel: string;
  arrangement: string;
  description: string;
}[] = [
  {
    id: 'single',
    label: 'Configuration A — Single insert',
    shortLabel: 'Single insert',
    arrangement: '1 central magnet pocket',
    description: 'Single centralized magnet position for lightweight modular alignment.',
  },
  {
    id: 'dual',
    label: 'Configuration B — Dual insert',
    shortLabel: 'Dual insert',
    arrangement: '2 paired magnet pockets',
    description: 'Two balanced magnet positions for improved rotational stability.',
  },
  {
    id: 'multi',
    label: 'Configuration C — Multi-position insert',
    shortLabel: 'Multi-position',
    arrangement: '3-position modular array',
    description: 'Expanded modular arrangement for adaptable holding configurations.',
  },
];

export const PANEL_OPTIONS: {
  id: PanelType;
  label: string;
  description: string;
  color: string;
  opacity: number;
}[] = [
  {
    id: 'acoustic',
    label: 'Acoustic panel',
    description: 'Textured sound-absorbing conceptual surface.',
    color: '#D8D6CE',
    opacity: 0.92,
  },
  {
    id: 'decorative',
    label: 'Decorative panel',
    description: 'Architectural finish surface with warm mineral tone.',
    color: '#C7B8A5',
    opacity: 0.95,
  },
  {
    id: 'rigid',
    label: 'Lightweight rigid panel',
    description: 'Translucent structural composite conceptual panel.',
    color: '#E2E4E0',
    opacity: 0.72,
  },
];

export const RETENTION_OPTIONS: {
  id: RetentionConcept;
  label: string;
  description: string;
}[] = [
  {
    id: 'cap',
    label: 'Retention cap',
    description: 'Removable end-cap securing the magnetic cartridge axially.',
  },
  {
    id: 'locking',
    label: 'Mechanical locking feature',
    description: 'Integrated side-latch tab engaging the cartridge shoulder.',
  },
];
