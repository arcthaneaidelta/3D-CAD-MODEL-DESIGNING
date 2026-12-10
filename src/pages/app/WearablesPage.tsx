import React, { useState } from 'react';
import { Watch, RefreshCw, CheckCircle2, XCircle } from 'lucide-react';
import { useStride } from '../../context/StrideContext';
import { MetricCard } from '../../components/ui/MetricCard';
import { Modal } from '../../components/ui/Modal';
import type { WearableConnection } from '../../types/stride';

export const WearablesPage: React.FC = () => {
  const { wearables, toggleWearable } = useStride();
  const [connectingDevice, setConnectingDevice] = useState<WearableConnection | null>(null);
  const [syncing, setSyncing] = useState(false);

  const connectedCount = wearables.filter((w) => w.connected).length;

  const handleConfirmConnect = () => {
    if (!connectingDevice) return;
    setSyncing(true);
    setTimeout(() => {
      toggleWearable(connectingDevice.id, true);
      setSyncing(false);
      setConnectingDevice(null);
    }, 800);
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-[#292D2B]">
            Connected performance data
          </h1>
          <p className="text-sm text-[#858982] mt-1">
            Simulated wearable integrations demonstrating how STRIDE unifies telemetry
          </p>
        </div>
        <span className="text-xs px-3 py-1.5 rounded-xl bg-[#F6EFE2] text-[#9A6D29] border border-[#EAD9BC] font-medium self-start">
          Simulated Integration Demo
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard label="Connected Devices" value={connectedCount} unit={`/ ${wearables.length}`} delta="Active" />
        <MetricCard label="Last Synchronization" value="Today" delta="08:14 AM (Simulated)" />
        <MetricCard label="Data Categories" value="6" delta="HR, HRV, Sleep, GPS" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {wearables.map((w) => (
          <div
            key={w.id}
            className="bg-white border border-[#E7E6E0] rounded-2xl p-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E7ECE6] text-[#20362F] flex items-center justify-center">
                    <Watch className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#292D2B]">{w.name}</h3>
                    <p className="text-xs text-[#858982]">{w.vendor}</p>
                  </div>
                </div>
                {w.connected ? (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#4E7A5B] bg-[#EBF2EC] px-2.5 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3" /> Connected
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#858982] bg-[#F5F4EF] px-2.5 py-0.5 rounded-full">
                    <XCircle className="w-3 h-3" /> Not connected
                  </span>
                )}
              </div>

              <p className="mt-4 text-xs text-[#5A5E58] leading-relaxed">{w.description}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {w.metrics.map((m) => (
                  <span
                    key={m}
                    className="text-[11px] px-2 py-0.5 rounded-md bg-[#F5F4EF] border border-[#E7E6E0] text-[#5A5E58]"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E7E6E0] flex items-center justify-between gap-2">
              <span className="text-[11px] text-[#858982]">
                {w.connected ? `Synced: ${w.lastSync}` : 'Ready to simulate'}
              </span>
              {w.connected ? (
                <button
                  onClick={() => toggleWearable(w.id, false)}
                  className="px-3 py-1.5 rounded-xl border border-[#E7E6E0] text-xs font-medium text-[#A65D4E] hover:bg-[#F5EAE7]"
                >
                  Disconnect
                </button>
              ) : (
                <button
                  onClick={() => setConnectingDevice(w)}
                  className="px-3.5 py-1.5 rounded-xl bg-[#20362F] text-white text-xs font-medium hover:bg-[#172923]"
                >
                  Connect
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      <Modal
        isOpen={!!connectingDevice}
        onClose={() => !syncing && setConnectingDevice(null)}
        title={`Connect ${connectingDevice?.name}`}
        subtitle="Simulated wearable authorization & sync"
      >
        {connectingDevice && (
          <div className="space-y-4">
            <p className="text-sm text-[#5A5E58]">
              Confirming will simulate a connection to <strong>{connectingDevice.name}</strong> and
              import sample telemetry:
            </p>
            <div className="p-4 rounded-xl bg-[#F5F4EF] border border-[#E7E6E0] grid grid-cols-2 gap-3 text-xs">
              <div>
                <p className="text-[#858982]">Heart Rate</p>
                <p className="font-semibold text-[#292D2B]">{connectingDevice.sampleSummary.heartRate}</p>
              </div>
              <div>
                <p className="text-[#858982]">HRV</p>
                <p className="font-semibold text-[#292D2B]">{connectingDevice.sampleSummary.hrv}</p>
              </div>
              <div>
                <p className="text-[#858982]">Sleep</p>
                <p className="font-semibold text-[#292D2B]">{connectingDevice.sampleSummary.sleep}</p>
              </div>
              <div>
                <p className="text-[#858982]">Distance</p>
                <p className="font-semibold text-[#292D2B]">{connectingDevice.sampleSummary.distance}</p>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                disabled={syncing}
                onClick={() => setConnectingDevice(null)}
                className="px-4 py-2 rounded-xl border border-[#E7E6E0] text-sm"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={syncing}
                onClick={handleConfirmConnect}
                className="px-4 py-2 rounded-xl bg-[#20362F] text-white text-sm font-medium inline-flex items-center gap-2"
              >
                {syncing && <RefreshCw className="w-3.5 h-3.5 animate-spin" />}
                <span>{syncing ? 'Syncing sample data...' : 'Confirm simulated connection'}</span>
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
