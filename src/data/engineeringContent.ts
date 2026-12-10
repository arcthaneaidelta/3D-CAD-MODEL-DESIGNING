export interface ProcessStage {
  number: string;
  title: string;
  objective: string;
  workInvolved: string;
  expectedOutput: string;
  considerations: string;
}

export const DEVELOPMENT_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'Existing frame analysis',
    objective: 'Establish exact geometric datums from the client-supplied aluminum extrusion.',
    workInvolved:
      'Review supplied STEP files, measure channel profiles, corner tolerances, and available attachment surfaces.',
    expectedOutput: 'Verified reference CAD skeleton and interface clearance envelope.',
    considerations: 'Extrusion manufacturing tolerances and anodizing buildup.',
  },
  {
    number: '02',
    title: 'Plastic casing development',
    objective: 'Design the custom corner casing around the aluminum frame geometry.',
    workInvolved:
      'Model wrap-around seating, mechanical attachment bosses, and internal cartridge cavities.',
    expectedOutput: 'Parametric corner casing CAD with defined mounting clearances.',
    considerations: 'Wall thickness uniformity, assembly access, and external flushness.',
  },
  {
    number: '03',
    title: 'Magnetic mounting development',
    objective: 'Engineer replaceable magnet cartridges and positive retention features.',
    workInvolved:
      'Develop single, dual, or multi-position insert pockets, insertion rails, and retention cap geometry.',
    expectedOutput: 'Modular cartridge and retention cap CAD sub-assembly.',
    considerations: 'Tool-free or simple serviceability and axial magnet retention.',
  },
  {
    number: '04',
    title: 'Panel mounting integration',
    objective: 'Connect removable panels cleanly to the frame-side receivers.',
    workInvolved:
      'Design lead-in alignment chamfers, load-bearing shoulders, and panel-side mating interfaces.',
    expectedOutput: 'Matched frame-side receiver and panel-side interface geometry.',
    considerations: 'Repeatable alignment, rattle prevention, and intuitive removal.',
  },
  {
    number: '05',
    title: '3D printing optimization',
    objective: 'Prepare all polymer parts for reliable FDM additive manufacturing.',
    workInvolved:
      'Evaluate print orientation, overhang angles, support minimization, and mating tolerances.',
    expectedOutput: 'Print-ready geometry with documented orientation and clearance strategy.',
    considerations: 'Layer-line strength along retention tabs and pocket accuracy.',
  },
  {
    number: '06',
    title: 'Prototype and iteration',
    objective: 'Validate physical fitment, cartridge sliding, and panel engagement.',
    workInvolved:
      'Print test parts, assemble onto aluminum frame, evaluate clearances, and refine CAD.',
    expectedOutput: 'Refined, physically verified prototype geometry.',
    considerations: 'Real-world printer tolerances and tactile assembly feel.',
  },
  {
    number: '07',
    title: 'Final CAD handover',
    objective: 'Deliver complete, organized engineering and manufacturing documentation.',
    workInvolved:
      'Export STEP, STL, 3MF, native editable CAD, dimensioned drawings, and print guides.',
    expectedOutput: 'Complete production-ready CAD and additive manufacturing package.',
    considerations: 'Clean file naming, revision control, and manufacturing clarity.',
  },
];

export const TECHNICAL_SPECS = [
  {
    category: 'Structural interface',
    focus: 'Aluminum frame compatibility',
    detail: 'Designed around existing extrusion profile without modifying client-supplied hardware.',
  },
  {
    category: 'Plastic casing',
    focus: 'Geometry and fitment',
    detail: 'Wrap-around corner housing with controlled seating clearances and flush perimeter.',
  },
  {
    category: 'Magnetic system',
    focus: 'Replaceable insert arrangement',
    detail: 'Modular cartridge supporting single, dual, or multi-position magnet layouts.',
  },
  {
    category: 'Retention system',
    focus: 'Cartridge retention',
    detail: 'Mechanical retention cap or locking tab preventing unintended magnet movement.',
  },
  {
    category: 'Panel interface',
    focus: 'Alignment and support',
    detail: 'Lead-in receiver geometry paired with panel-side mating interface.',
  },
  {
    category: 'Manufacturing',
    focus: 'FDM compatibility',
    detail: 'Evaluated for wall thickness, print orientation, and minimal support structures.',
  },
  {
    category: 'Tolerances',
    focus: 'Mating component clearances',
    detail: 'Conceptual clearance strategy for slip-fit cartridges and frame registration.',
  },
  {
    category: 'Assembly',
    focus: 'Installation and removal',
    detail: 'Tool-free panel installation and straightforward cartridge access.',
  },
  {
    category: 'Serviceability',
    focus: 'Replaceable components',
    detail: 'Magnets and cartridges can be inspected or swapped without replacing the casing.',
  },
];

export const DELIVERABLE_PACKAGES = [
  {
    id: 'cad',
    title: 'CAD Models',
    format: 'STEP (.stp)',
    description: 'Final components and assemblies in neutral STEP format.',
    sampleFiles: [
      'MM-01_Aluminum_Frame_Ref.stp (Sample)',
      'MM-02_Corner_Casing_Compact.stp (Sample)',
      'MM-03_Magnetic_Cartridge_Dual.stp (Sample)',
      'MM-04_Retention_Cap.stp (Sample)',
    ],
  },
  {
    id: 'printable',
    title: 'Printable Components',
    format: 'STL / 3MF',
    description: 'Individual print-ready mesh files oriented for FDM manufacturing.',
    sampleFiles: [
      'MM-02_Corner_Casing_Oriented.3mf (Sample)',
      'MM-03_Magnetic_Cartridge_Oriented.stl (Sample)',
      'MM-04_Retention_Cap_Oriented.stl (Sample)',
      'MM-05_Panel_Receiver.stl (Sample)',
    ],
  },
  {
    id: 'source',
    title: 'Editable Source',
    format: 'Native CAD',
    description: 'Original parametric editable CAD source files with feature history.',
    sampleFiles: [
      'MuteMatrix_Master_Assembly.f3d (Sample)',
      'MM_Corner_Casing_Parametric.f3d (Sample)',
    ],
  },
  {
    id: 'drawings',
    title: 'Technical Drawings',
    format: 'PDF / DXF',
    description: 'Dimensioned engineering drawings with key tolerances and section views.',
    sampleFiles: [
      'MM-02_Corner_Casing_Drawing_RevA.pdf (Sample)',
      'MM-03_Cartridge_Interface_Spec.pdf (Sample)',
    ],
  },
  {
    id: 'assembly',
    title: 'Assembly',
    format: 'STEP / Exploded',
    description: 'Complete 3D assembly showing relationships between frame and all developed parts.',
    sampleFiles: [
      'MuteMatrix_Complete_Assembly.stp (Sample)',
      'MuteMatrix_Exploded_Reference.pdf (Sample)',
    ],
  },
  {
    id: 'printing',
    title: 'Printing Documentation',
    format: 'PDF Guide',
    description: 'Recommended materials, print orientations, wall loops, and tolerance notes.',
    sampleFiles: [
      'MuteMatrix_FDM_Print_Guidelines.pdf (Sample)',
      'MuteMatrix_Material_Notes.pdf (Sample)',
    ],
  },
];
