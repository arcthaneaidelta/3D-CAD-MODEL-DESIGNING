import React, { useState } from 'react';
import { Info } from 'lucide-react';
import { PortalLayout } from '../../components/portal/PortalLayout';
import { Modal } from '../../components/common/Modal';
import { useDemo } from '../../context/DemoContext';
import { DemoOrder } from '../../types';

export const PortalOrdersPage: React.FC = () => {
  const { orders } = useDemo();
  const [selectedOrder, setSelectedOrder] = useState<DemoOrder | null>(null);

  return (
    <PortalLayout>
      <div className="space-y-8">
        <div className="pb-6 border-b border-limestone space-y-2">
          <p className="editorial-label-bronze">COMMERCIAL HISTORY (DEMONSTRATION)</p>
          <h1 className="font-serif text-4xl text-charcoal">Order History</h1>
          <p className="text-sm text-stone">
            Review sample professional trade orders associated with your studio account.
          </p>
        </div>

        <div className="bg-ivory border border-limestone p-4 flex items-start gap-3 text-xs text-charcoal/85">
          <Info className="w-4 h-4 text-olive shrink-0 mt-0.5" />
          <span>
            These are demonstration records only. In production, commercial orders, invoicing, and
            fulfillment statuses are retrieved directly from the centralized WooCommerce
            environment.
          </span>
        </div>

        <div className="bg-gallery border border-limestone overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[680px]">
            <thead className="bg-porcelain border-b border-limestone text-[11px] uppercase tracking-[0.16em] text-stone">
              <tr>
                <th className="px-6 py-3.5 font-medium">Order Reference</th>
                <th className="px-6 py-3.5 font-medium">Date</th>
                <th className="px-6 py-3.5 font-medium">Project</th>
                <th className="px-6 py-3.5 font-medium">Total (Sample)</th>
                <th className="px-6 py-3.5 font-medium">Status</th>
                <th className="px-6 py-3.5 font-medium text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-limestone">
              {orders.map((ord) => (
                <tr key={ord.id} className="hover:bg-porcelain/50">
                  <td className="px-6 py-4 font-medium text-charcoal">{ord.reference}</td>
                  <td className="px-6 py-4 text-stone">{ord.date}</td>
                  <td className="px-6 py-4 text-charcoal">{ord.projectName}</td>
                  <td className="px-6 py-4 font-medium text-olive">
                    ${ord.total.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] bg-ivory border border-limestone">
                      {ord.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => setSelectedOrder(ord)}
                      className="text-xs uppercase tracking-[0.14em] text-olive hover:underline"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal
        open={Boolean(selectedOrder)}
        onClose={() => setSelectedOrder(null)}
        title={selectedOrder?.reference}
        subtitle={`ORDER STATUS: ${selectedOrder?.status ?? ''}`}
      >
        {selectedOrder && (
          <div className="space-y-5 text-sm">
            <div className="flex justify-between text-xs text-stone border-b border-limestone pb-3">
              <span>Project: {selectedOrder.projectName}</span>
              <span>Date: {selectedOrder.date}</span>
            </div>
            <div className="space-y-3">
              {selectedOrder.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-start gap-4 bg-porcelain p-4 border border-limestone">
                  <div>
                    <p className="font-serif text-xl text-charcoal">{item.artworkTitle}</p>
                    <p className="text-xs text-stone">
                      {item.dimensions} · {item.framing} · Qty {item.quantity}
                    </p>
                  </div>
                  <p className="font-medium text-olive">
                    ${(item.tradePrice * item.quantity).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
            <div className="flex justify-between pt-3 border-t border-limestone font-medium">
              <span>Demonstration Total</span>
              <span className="text-olive">${selectedOrder.total.toLocaleString()}</span>
            </div>
            <p className="text-xs text-stone">{selectedOrder.note}</p>
          </div>
        )}
      </Modal>
    </PortalLayout>
  );
};
