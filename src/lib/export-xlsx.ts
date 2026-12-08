import { triggerDownload, type MatrixExportRow } from './export-csv';

export async function downloadMatrixXlsx(rows: MatrixExportRow[]) {
  const ExcelJS = (await import('exceljs')).default;
  const wb = new ExcelJS.Workbook();
  wb.creator = 'RigorLens Demo Workspace';
  wb.created = new Date();

  const sheet = wb.addWorksheet('Rigor Matrix (Demo)', {
    views: [{ state: 'frozen', xSplit: 2, ySplit: 2 }],
  });

  // Row 1: Prominent Demo Banner
  sheet.mergeCells('A1:H1');
  const banner = sheet.getCell('A1');
  banner.value = 'DEMO DATA — NOT ACTUAL ACELERO FINDINGS · Illustrative Curriculum Rigor Matrix';
  banner.font = { bold: true, size: 11, color: { argb: 'FF202C35' } };
  banner.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFEFEEE8' } };
  banner.alignment = { vertical: 'middle', horizontal: 'left' };
  sheet.getRow(1).height = 24;

  // Row 2: Header row with Excel autofilter
  const headers = [
    'Domain',
    'Construct',
    'Dimension',
    'Rating',
    'Original Evidence Reference',
    'Redesigned Evidence Reference',
    'Rationale',
    'Review Status',
  ];
  const headerRow = sheet.getRow(2);
  headerRow.values = headers;
  headerRow.font = { bold: true, size: 10, color: { argb: 'FFFFFFFF' } };
  headerRow.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF202C35' } };
  headerRow.height = 22;

  sheet.autoFilter = 'A2:H2';

  sheet.columns = [
    { width: 24 },
    { width: 32 },
    { width: 24 },
    { width: 22 },
    { width: 34 },
    { width: 34 },
    { width: 52 },
    { width: 16 },
  ];

  rows.forEach((r) => {
    const row = sheet.addRow([
      r.domain,
      r.construct,
      r.dimension,
      r.rating,
      r.originalEvidenceRef,
      r.redesignedEvidenceRef,
      r.rationale,
      r.reviewStatus,
    ]);
    row.alignment = { vertical: 'top', wrapText: true };
  });

  const buffer = await wb.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  triggerDownload(blob, 'rigorlens-illustrative-matrix.xlsx');
}
