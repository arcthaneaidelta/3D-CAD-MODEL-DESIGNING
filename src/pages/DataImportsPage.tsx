import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Download, FileSpreadsheet, Upload } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SAMPLE_CSV_CONTENT } from '../data/mockData';

interface ParsedRow {
  code: string;
  name: string;
  category: string;
  amount: string;
  period: string;
  company: string;
}

export const DataImportsPage: React.FC = () => {
  const { companies, selectedCompany, setSelectedCompanyId, imports, importMonthlyFigures } =
    useApp();
  const navigate = useNavigate();

  const [targetCompanyId, setTargetCompanyId] = useState(selectedCompany.id);
  const [reportingPeriod, setReportingPeriod] = useState('December 2026');
  const [figuresAsAt, setFiguresAsAt] = useState('31 December 2026');
  const [fileName, setFileName] = useState('');
  const [parsedRows, setParsedRows] = useState<ParsedRow[]>([]);
  const [importedDone, setImportedDone] = useState(false);

  const parseCsv = (text: string, name: string) => {
    const lines = text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const rows: ParsedRow[] = lines.slice(1).map((line) => {
      const cols = line.split(',').map((c) => c.trim());
      return {
        code: cols[0] ?? '',
        name: cols[1] ?? '',
        category: cols[2] ?? '',
        amount: cols[3] ?? '0',
        period: cols[4] ?? reportingPeriod,
        company: cols[5] ?? '',
      };
    });
    setFileName(name);
    setParsedRows(rows);
    setImportedDone(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      parseCsv(String(ev.target?.result ?? ''), file.name);
    };
    reader.readAsText(file);
  };

  const handleDownloadSample = () => {
    const blob = new Blob([SAMPLE_CSV_CONTENT], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'finsario_sample_dec_2026.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleConfirmImport = () => {
    importMonthlyFigures({
      companyId: targetCompanyId,
      reportingPeriod,
      figuresAsAt,
      fileName: fileName || 'finsario_sample_dec_2026.csv',
      recordsCount: parsedRows.length || 8,
    });
    setSelectedCompanyId(targetCompanyId);
    setImportedDone(true);
  };

  return (
    <div className="space-y-6 animate-fade-slide-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif-display text-3xl text-[#252B28]">
            Bring the latest figures into Finsario.
          </h1>
          <p className="text-sm text-[#777D75] mt-1">
            Upload a company&apos;s monthly financial information and prepare it for reporting.
          </p>
        </div>
        <button
          onClick={handleDownloadSample}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-[7px] bg-[#FFFDF9] border border-[#DDE1D9] text-xs font-medium hover:bg-[#ECEDE6] cursor-pointer self-start"
        >
          <Download className="w-3.5 h-3.5" />
          Download sample CSV
        </button>
      </div>

      {/* Configuration & Upload */}
      <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5 sm:p-6 space-y-5">
        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#252B28] mb-1">Company</label>
            <select
              value={targetCompanyId}
              onChange={(e) => setTargetCompanyId(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#F6F5F0]"
            >
              {companies.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#252B28] mb-1">
              Reporting period
            </label>
            <input
              type="text"
              value={reportingPeriod}
              onChange={(e) => setReportingPeriod(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#F6F5F0]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#252B28] mb-1">
              Figures as at date
            </label>
            <input
              type="text"
              value={figuresAsAt}
              onChange={(e) => setFiguresAsAt(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded-[7px] border border-[#DDE1D9] bg-[#F6F5F0]"
            />
          </div>
        </div>

        <label className="flex flex-col items-center justify-center border-2 border-dashed border-[#DDE1D9] hover:border-[#29463C] rounded-[12px] p-8 bg-[#F6F5F0]/60 cursor-pointer transition-colors">
          <Upload className="w-8 h-8 text-[#29463C] mb-2" />
          <p className="text-sm font-medium text-[#252B28]">
            Drop a CSV file here, or click to browse
          </p>
          <p className="text-xs text-[#777D75] mt-1">
            Supports CSV parsed directly in your browser
          </p>
          <input type="file" accept=".csv" onChange={handleFileChange} className="hidden" />
        </label>

        <div className="flex items-center justify-between text-xs">
          <span className="text-[#777D75]">Want to test quickly without a local file?</span>
          <button
            type="button"
            onClick={() => parseCsv(SAMPLE_CSV_CONTENT, 'finsario_sample_dec_2026.csv')}
            className="font-semibold text-[#29463C] hover:underline cursor-pointer"
          >
            Load sample December 2026 CSV →
          </button>
        </div>

        {/* Preview */}
        {parsedRows.length > 0 && !importedDone && (
          <div className="pt-4 border-t border-[#DDE1D9] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-medium">
                <FileSpreadsheet className="w-4 h-4 text-[#29463C]" />
                <span>{fileName}</span>
                <span className="text-xs text-[#777D75]">({parsedRows.length} rows detected)</span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setParsedRows([])}
                  className="px-3.5 py-2 rounded-[7px] border border-[#DDE1D9] text-xs font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmImport}
                  className="px-4 py-2 rounded-[7px] bg-[#29463C] text-[#FFFDF9] text-xs font-semibold hover:bg-[#1f362e] cursor-pointer"
                >
                  Confirm &amp; import figures
                </button>
              </div>
            </div>

            <div className="overflow-x-auto max-h-60 border border-[#DDE1D9] rounded-[7px]">
              <table className="w-full text-xs">
                <thead className="bg-[#F6F5F0] text-left text-[#777D75]">
                  <tr>
                    <th className="py-2 px-3">Code</th>
                    <th className="py-2 px-3">Account</th>
                    <th className="py-2 px-3">Category</th>
                    <th className="py-2 px-3 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DDE1D9]/60">
                  {parsedRows.map((r, i) => (
                    <tr key={i}>
                      <td className="py-2 px-3 font-mono-num">{r.code}</td>
                      <td className="py-2 px-3">{r.name}</td>
                      <td className="py-2 px-3 text-[#777D75]">{r.category}</td>
                      <td className="py-2 px-3 text-right font-mono-num">{r.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {importedDone && (
          <div className="p-5 rounded-[12px] bg-[#527B60]/10 border border-[#527B60]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-[#527B60] shrink-0" />
              <div>
                <p className="text-sm font-semibold text-[#252B28]">
                  {reportingPeriod} figures successfully loaded.
                </p>
                <p className="text-xs text-[#777D75] mt-0.5">
                  Records imported: {parsedRows.length} · Figures as at: {figuresAsAt}
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate('/app/reports')}
              className="px-4 py-2 rounded-[7px] bg-[#29463C] text-[#FFFDF9] text-xs font-semibold cursor-pointer self-start"
            >
              View updated report →
            </button>
          </div>
        )}
      </div>

      {/* Import History */}
      <div className="bg-[#FFFDF9] border border-[#DDE1D9] rounded-[12px] p-5 sm:p-6">
        <h2 className="font-semibold text-base text-[#252B28] mb-4">Import History</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#DDE1D9] text-left text-xs text-[#777D75]">
                <th className="pb-2.5 font-medium">File</th>
                <th className="pb-2.5 font-medium">Company</th>
                <th className="pb-2.5 font-medium">Period</th>
                <th className="pb-2.5 font-medium">Figures as at</th>
                <th className="pb-2.5 font-medium text-right">Records</th>
                <th className="pb-2.5 font-medium text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DDE1D9]/60">
              {imports.map((imp) => (
                <tr key={imp.id}>
                  <td className="py-2.5 font-mono-num text-xs">{imp.fileName}</td>
                  <td className="py-2.5 text-xs font-medium">{imp.companyName}</td>
                  <td className="py-2.5 text-xs">{imp.reportingPeriod}</td>
                  <td className="py-2.5 font-mono-num text-xs">{imp.figuresAsAt}</td>
                  <td className="py-2.5 text-right font-mono-num text-xs">{imp.recordsImported}</td>
                  <td className="py-2.5 text-right">
                    <span className="px-2 py-0.5 rounded-[5px] bg-[#527B60]/15 text-[#527B60] text-[11px] font-medium">
                      {imp.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
