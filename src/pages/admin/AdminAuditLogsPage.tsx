import React from 'react';
import { useStore } from '../../store/useStore';
import { FileText, Clock, UserCheck, Shield } from 'lucide-react';

export const AdminAuditLogsPage: React.FC = () => {
  const { auditLogs } = useStore();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      <div className="border-b border-surface pb-6">
        <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
          SECURITY & COMPLIANCE LOG
        </span>
        <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest">
          Immutable Operator Audit Trail
        </h1>
        <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
          Chronological record of every administrative intervention, payout disbursement, and moderation decision.
        </p>
      </div>

      <div className="bg-canvas rounded-card border border-surface overflow-hidden shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface/50 border-b border-surface text-charcoal-subtle font-editorial uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-3.5">Timestamp</th>
                <th className="p-3.5">Actor</th>
                <th className="p-3.5">Action Executed</th>
                <th className="p-3.5">Target Entity</th>
                <th className="p-3.5">Result & Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface/60">
              {auditLogs.map((log) => (
                <tr key={log.id} className="hover:bg-surface/30 transition-colors">
                  <td className="p-3.5 text-charcoal-subtle font-mono text-[11px] whitespace-nowrap">
                    {log.timestamp}
                  </td>
                  <td className="p-3.5 font-semibold text-charcoal">{log.actor}</td>
                  <td className="p-3.5 font-medium text-forest">{log.action}</td>
                  <td className="p-3.5 text-charcoal-muted">{log.target}</td>
                  <td className="p-3.5">
                    <span className="text-emerald-900 font-medium block">{log.result}</span>
                    {log.details && (
                      <span className="text-[10px] text-charcoal-subtle italic">{log.details}</span>
                    )}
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
