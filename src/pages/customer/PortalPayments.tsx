import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { Modal } from '../../components/common/Modal';
import { CreditCard, Printer, CheckCircle2, Clock, FileText, Download } from 'lucide-react';
import { PaymentRecord } from '../../types';

export const PortalPayments: React.FC = () => {
  const { activeCustomerId, payments, customers, companySettings } = useStore();
  const customerPayments = payments.filter((p) => p.customerId === activeCustomerId);
  const customer = customers.find((c) => c.id === activeCustomerId);

  const [selectedInvoice, setSelectedInvoice] = useState<PaymentRecord | null>(null);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-stone-light">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-charcoal">
            Payments & Invoices
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-secondary mt-0.5">
            View transaction history, payment statuses, and printable invoices.
          </p>
        </div>
      </div>

      {/* Payments Table Card */}
      <div className="bg-white rounded-brand-xl border border-stone-light shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-porcelain border-b border-stone-light text-charcoal-secondary font-semibold">
                <th className="py-3 px-4">Invoice #</th>
                <th className="py-3 px-4">Description</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Payment Method</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-light/60 text-charcoal">
              {customerPayments.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-charcoal-muted">
                    No transactions recorded.
                  </td>
                </tr>
              ) : (
                customerPayments.map((pmt) => (
                  <tr key={pmt.id} className="hover:bg-ivory/40 transition-colors">
                    <td className="py-3.5 px-4 font-bold text-forest">{pmt.invoiceNumber}</td>
                    <td className="py-3.5 px-4 font-medium max-w-xs truncate">{pmt.description}</td>
                    <td className="py-3.5 px-4 text-charcoal-secondary">{pmt.date}</td>
                    <td className="py-3.5 px-4 font-bold font-serif text-sm">${pmt.amount.toFixed(2)}</td>
                    <td className="py-3.5 px-4 text-charcoal-secondary">{pmt.paymentMethod}</td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        pmt.status === 'Paid'
                          ? 'bg-sage-light text-forest'
                          : pmt.status === 'Pending'
                          ? 'bg-sand text-charcoal'
                          : 'bg-status-error/15 text-status-error'
                      }`}>
                        {pmt.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => setSelectedInvoice(pmt)}
                        className="text-xs font-bold text-forest hover:underline"
                      >
                        View Invoice
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* 13.0 BEAUTIFUL PRINTABLE INVOICE MODAL */}
      {selectedInvoice && (
        <Modal
          isOpen={true}
          onClose={() => setSelectedInvoice(null)}
          title={`Invoice ${selectedInvoice.invoiceNumber}`}
          subtitle={`Issued on ${selectedInvoice.date}`}
          maxWidth="2xl"
        >
          <div className="space-y-6 print:p-8" id="printable-invoice">
            {/* Invoice Header */}
            <div className="flex items-start justify-between pb-6 border-b border-stone-light">
              <div>
                <h3 className="font-serif text-2xl font-bold text-forest">
                  Honest Victor
                </h3>
                <div className="text-xs text-charcoal-secondary mt-1">
                  California Home Services & Property Maintenance<br />
                  {companySettings.address}<br />
                  {companySettings.city}, {companySettings.state} {companySettings.zipCode}<br />
                  {companySettings.phone}
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs uppercase font-bold text-charcoal-muted tracking-widest">
                  Invoice Statement
                </div>
                <div className="text-lg font-serif font-bold text-charcoal mt-1">
                  {selectedInvoice.invoiceNumber}
                </div>
                <div className="text-xs text-charcoal-secondary">
                  Date: {selectedInvoice.date}
                </div>
                <span className="inline-block mt-2 px-2.5 py-0.5 rounded text-[11px] font-bold bg-sage-light text-forest">
                  Status: {selectedInvoice.status}
                </span>
              </div>
            </div>

            {/* Billed To */}
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <span className="font-bold text-charcoal-muted uppercase tracking-wider block mb-1">
                  Billed To:
                </span>
                <div className="font-bold text-sm text-charcoal">
                  {customer?.firstName} {customer?.lastName}
                </div>
                <div className="text-charcoal-secondary">{customer?.email}</div>
                <div className="text-charcoal-secondary">{customer?.phone}</div>
              </div>

              <div>
                <span className="font-bold text-charcoal-muted uppercase tracking-wider block mb-1">
                  Payment Method:
                </span>
                <div className="font-bold text-charcoal">{selectedInvoice.paymentMethod}</div>
                <div className="text-charcoal-secondary">Transaction: {selectedInvoice.id}</div>
              </div>
            </div>

            {/* Itemized Table */}
            <div className="border border-stone-light rounded-brand overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-porcelain text-charcoal-secondary font-semibold border-b border-stone-light">
                    <th className="py-2.5 px-4">Service Description</th>
                    <th className="py-2.5 px-4 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-light/60 text-charcoal">
                  <tr>
                    <td className="py-3 px-4 font-medium">{selectedInvoice.description}</td>
                    <td className="py-3 px-4 text-right font-serif font-bold">${selectedInvoice.amount.toFixed(2)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div className="flex justify-end text-xs">
              <div className="w-64 space-y-1.5 pt-2">
                <div className="flex justify-between text-charcoal-secondary">
                  <span>Subtotal:</span>
                  <span>${selectedInvoice.amount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-charcoal-secondary">
                  <span>CA Tax:</span>
                  <span>$0.00</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-charcoal pt-2 border-t border-stone-light">
                  <span>Total:</span>
                  <span className="font-serif text-lg text-forest">${selectedInvoice.amount.toFixed(2)}</span>
                </div>
              </div>
            </div>

            <div className="p-3 bg-porcelain rounded-brand border border-stone-light text-[11px] text-charcoal-secondary">
              Thank you for trusting Honest Victor with your California property care. All repairs are covered by our 30-day craftsmanship warranty.
            </div>

            {/* Actions */}
            <div className="pt-4 border-t border-stone-light flex justify-end gap-3 no-print">
              <button
                type="button"
                onClick={() => setSelectedInvoice(null)}
                className="px-4 py-2 text-xs font-semibold text-charcoal-secondary"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-bold bg-forest text-porcelain rounded-brand hover:bg-forest-hover shadow-sm"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Invoice</span>
              </button>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
};
