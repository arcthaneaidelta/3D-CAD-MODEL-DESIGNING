export interface FdmMaterial {
  id: string;
  name: string;
  subtitle: string;
  characteristics: string;
  useCases: string;
  printingConsiderations: string;
  limitations: string;
}

export const FDM_MATERIALS: FdmMaterial[] = [
  {
    id: 'pla',
    name: 'PLA',
    subtitle: 'Early visual & fitment prototypes',
    characteristics:
      'High dimensional accuracy, crisp surface finish, and low warping during printing.',
    useCases:
      'Early geometric verification, corner casing fitment checks, and visual stakeholder reviews.',
    printingConsiderations:
      'Prints reliably on standard open-frame FDM printers with minimal thermal contraction.',
    limitations:
      'Lower heat deflection temperature and reduced long-term creep resistance under sustained load.',
  },
  {
    id: 'petg',
    name: 'PETG',
    subtitle: 'General-purpose functional prototyping',
    characteristics:
      'Balanced toughness, moderate flexibility for snap features, and good chemical resistance.',
    useCases:
      'Functional corner casings, retention caps, and repeatable panel-receiver test assemblies.',
    printingConsiderations:
      'Requires tuned retraction and cooling to minimize stringing around magnet pockets.',
    limitations:
      'Slightly softer surface than PLA; support removal requires clean interface gaps.',
  },
  {
    id: 'abs',
    name: 'ABS',
    subtitle: 'Higher thermal & mechanical demand',
    characteristics:
      'Improved impact resistance and elevated temperature stability compared to PLA/PETG.',
    useCases:
      'Functional prototypes exposed to warmer indoor environments or repeated mechanical handling.',
    printingConsiderations:
      'Requires an enclosed, heated chamber to prevent warping and layer delamination.',
    limitations:
      'Higher shrinkage rate requires calibrated dimensional compensation for tight magnet pockets.',
  },
  {
    id: 'asa',
    name: 'ASA',
    subtitle: 'UV & weather-resistant applications',
    characteristics:
      'Similar mechanical profile to ABS with superior UV stability and outdoor weather resistance.',
    useCases:
      'Enclosures or architectural mounting systems exposed to direct sunlight or variable climates.',
    printingConsiderations:
      'Enclosed build volume and controlled cooling recommended for consistent layer bonding.',
    limitations:
      'Requires ventilation during printing and careful bed adhesion management.',
  },
  {
    id: 'nylon',
    name: 'Nylon / PA',
    subtitle: 'Demanding mechanical applications',
    characteristics:
      'High toughness, wear resistance, and fatigue endurance for sliding or latching interfaces.',
    useCases:
      'High-cycle removable cartridge rails and wear-critical panel receiver guides.',
    printingConsiderations:
      'Strict filament drying before and during printing; enclosed chamber strongly recommended.',
    limitations:
      'Moisture absorption can affect post-print dimensional stability and stiffness.',
  },
];
