export type ComponentId =
  | 'aluminum-frame'
  | 'corner-casing'
  | 'magnetic-cartridge'
  | 'retention-cap'
  | 'panel-receiver'
  | 'panel-interface'
  | 'removable-panel'
  | 'fasteners';

export type AssemblyLayerId =
  | 'structure'
  | 'plastic'
  | 'magnetic'
  | 'mounting'
  | 'panels';

export interface ProductComponentInfo {
  id: ComponentId;
  number: string;
  name: string;
  shortName: string;
  layer: AssemblyLayerId;
  purpose: string;
  designConsiderations: string[];
  integrationRequirements: string[];
  manufacturingConsiderations: string[];
  technicalAnnotation: string;
  cameraTarget: [number, number, number];
  cameraPosition: [number, number, number];
}

export const PRODUCT_COMPONENTS: ProductComponentInfo[] = [
  {
    id: 'aluminum-frame',
    number: '01',
    name: 'Aluminum Structural Frame',
    shortName: 'Aluminum frame',
    layer: 'structure',
    purpose:
      'Existing extruded aluminum foundation supplied by the client. Provides primary structural rigidity and perimeter geometry.',
    designConsiderations: [
      'Existing extrusion profile preserved as the fixed reference datum',
      'Corner junction geometry defines plastic casing envelope',
      'T-slot / channel interfaces used for mechanical indexing',
    ],
    integrationRequirements: [
      'Zero modification to client-supplied aluminum extrusion',
      'Repeatable datum registration at all four corners',
      'Clearance for anodizing tolerances',
    ],
    manufacturingConsiderations: [
      'Client-supplied extruded aluminum',
      'Conceptual geometry shown pending client STEP files',
    ],
    technicalAnnotation:
      'ALUMINUM EXTRUSION — Existing structural foundation. Conceptual profile shown for assembly demonstration.',
    cameraTarget: [0, 0, 0],
    cameraPosition: [3.2, 2.2, 3.8],
  },
  {
    id: 'corner-casing',
    number: '02',
    name: 'Plastic Corner Casing',
    shortName: 'Corner casing',
    layer: 'plastic',
    purpose:
      'Connects the plastic mounting interface with the existing aluminum frame while housing the magnetic cartridge and panel receiver.',
    designConsiderations: [
      'Frame compatibility and wrap-around seating geometry',
      'Controlled mechanical clearance for repeatable fitment',
      'Consistent structural wall thickness around load paths',
      'Serviceable access to internal magnetic cartridge',
    ],
    integrationRequirements: [
      'Positive mechanical registration against extrusion faces',
      'Flush external transition with aluminum frame profile',
      'Internal pocket geometry for cartridge insertion',
    ],
    manufacturingConsiderations: [
      'Designed for FDM 3D printing without complex internal supports',
      'Chamfered edges to reduce stress concentration and print artifacts',
      'Evaluated for layer orientation and dimensional tolerance',
    ],
    technicalAnnotation:
      'CORNER CASING — Custom polymer housing wrapping the aluminum corner junction.',
    cameraTarget: [1.05, 0.72, 0.05],
    cameraPosition: [2.2, 1.45, 2.1],
  },
  {
    id: 'magnetic-cartridge',
    number: '03',
    name: 'Magnetic Cartridge',
    shortName: 'Magnetic cartridge',
    layer: 'magnetic',
    purpose:
      'Replaceable insert that holds interchangeable magnet configurations inside the corner casing.',
    designConsiderations: [
      'Modular pocket layout supporting single, dual, or multi-position inserts',
      'Controlled sliding clearance for tool-assisted or manual replacement',
      'Dedicated magnet seating walls to prevent lateral shifting',
    ],
    integrationRequirements: [
      'Slides cleanly along insertion axis into corner casing',
      'Aligns magnet faces with panel-side mounting interface',
      'Works with retention cap for positive axial lock',
    ],
    manufacturingConsiderations: [
      'Printable as a compact standalone insert',
      'Pocket tolerances tuned for standard magnet press/slip fit',
      'Minimal support requirement when oriented flat on build plate',
    ],
    technicalAnnotation:
      'MAGNETIC CARTRIDGE — Replaceable insert. Designed to support different magnet configurations. Illustrative retention geometry.',
    cameraTarget: [1.1, 0.72, 0.14],
    cameraPosition: [1.95, 1.25, 1.85],
  },
  {
    id: 'retention-cap',
    number: '04',
    name: 'Magnet Retention Cap',
    shortName: 'Retention cap',
    layer: 'magnetic',
    purpose:
      'Prevents magnets and the magnetic cartridge from moving or falling out during handling, transport, or panel removal.',
    designConsiderations: [
      'Positive mechanical retention rather than relying on adhesive alone',
      'Low-profile geometry that does not interfere with panel seating',
      'Accessible for inspection and magnet replacement',
    ],
    integrationRequirements: [
      'Engages directly with corner casing retention features',
      'Maintains consistent axial pressure on the cartridge',
    ],
    manufacturingConsiderations: [
      'Small-footprint FDM part with crisp snap or fastener bosses',
      'Oriented for maximum clip/tab layer strength',
    ],
    technicalAnnotation:
      'RETENTION CAP — Mechanical closure securing the magnetic cartridge inside the casing.',
    cameraTarget: [1.12, 0.72, 0.22],
    cameraPosition: [1.9, 1.2, 1.75],
  },
  {
    id: 'panel-receiver',
    number: '05',
    name: 'Panel Receiver',
    shortName: 'Panel receiver',
    layer: 'mounting',
    purpose:
      'Receives, guides, and supports removable panels along the frame perimeter.',
    designConsiderations: [
      'Lead-in chamfer geometry for intuitive panel alignment',
      'Load-bearing shoulder to support panel weight',
      'Controlled clearance to prevent rattling or binding',
    ],
    integrationRequirements: [
      'Integrates into the front face of the corner casing',
      'Mates directly with the panel-side mounting interface',
    ],
    manufacturingConsiderations: [
      'Smooth bearing surfaces oriented perpendicular to print layers where possible',
      'Reinforced base transition to corner casing',
    ],
    technicalAnnotation:
      'PANEL RECEIVER — Frame-side alignment and support interface for removable panels.',
    cameraTarget: [1.02, 0.68, 0.24],
    cameraPosition: [2.05, 1.3, 2.05],
  },
  {
    id: 'panel-interface',
    number: '06',
    name: 'Panel-Side Mounting Interface',
    shortName: 'Panel interface',
    layer: 'mounting',
    purpose:
      'Connects the removable panel to the frame-side receiver and aligns with the magnetic mounting points.',
    designConsiderations: [
      'Repeatable registration with panel receiver geometry',
      'Protected ferromagnetic or mating target zone',
      'Slim profile to preserve panel flushness',
    ],
    integrationRequirements: [
      'Mounts cleanly to the rear corners of the removable panel',
      'Aligns with magnetic cartridge axis when panel is seated',
    ],
    manufacturingConsiderations: [
      'Flat mounting face for reliable adhesion or mechanical fastening to panel',
      'Consistent wall thickness around alignment boss',
    ],
    technicalAnnotation:
      'PANEL INTERFACE — Panel-side mating component engaging with receiver and magnetic axis.',
    cameraTarget: [0.98, 0.65, 0.34],
    cameraPosition: [2.1, 1.35, 2.15],
  },
  {
    id: 'removable-panel',
    number: '07',
    name: 'Removable Panel',
    shortName: 'Removable panel',
    layer: 'panels',
    purpose:
      'Demonstrates the modular surface system that can be installed, aligned, and removed without tools.',
    designConsiderations: [
      'Supports multiple conceptual surface categories (acoustic, decorative, rigid)',
      'Maintains uniform perimeter reveal around aluminum frame',
      'Easy manual removal and re-installation',
    ],
    integrationRequirements: [
      'Carries four corner panel-side mounting interfaces',
      'Sits flush within the frame envelope when installed',
    ],
    manufacturingConsiderations: [
      'Panel substrate independent of 3D-printed mounting hardware',
      'Illustrative surface representation',
    ],
    technicalAnnotation:
      'REMOVABLE PANEL — Modular surface element demonstrating tool-free installation and removal.',
    cameraTarget: [0, 0, 0.25],
    cameraPosition: [2.8, 1.8, 3.6],
  },
];

export const ASSEMBLY_LAYERS: { id: AssemblyLayerId; label: string }[] = [
  { id: 'structure', label: 'Structural frame' },
  { id: 'plastic', label: 'Plastic components' },
  { id: 'magnetic', label: 'Magnetic components' },
  { id: 'mounting', label: 'Panel mounting' },
  { id: 'panels', label: 'Panels' },
];
