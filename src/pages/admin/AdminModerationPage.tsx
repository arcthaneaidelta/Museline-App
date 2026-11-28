import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { ShieldAlert, CheckCircle2, Trash2, AlertTriangle, Eye, X, MessageSquare, Ban } from 'lucide-react';
import { ModerationReport } from '../../types';

export const AdminModerationPage: React.FC = () => {
  const {
    moderationReports,
    updateModerationStatus,
    removeContentByAdmin,
    posts,
  } = useStore();

  const [selectedReport, setSelectedReport] = useState<ModerationReport | null>(null);
  const [adminNote, setAdminNote] = useState('');

  const handleResolve = (action: 'approve' | 'remove' | 'warn') => {
    if (!selectedReport) return;

    if (action === 'remove') {
      removeContentByAdmin(selectedReport.targetType, selectedReport.targetId, selectedReport.id);
    } else if (action === 'warn') {
      updateModerationStatus(
        selectedReport.id,
        'resolved',
        `Creator warned regarding ${selectedReport.reason} policy`,
        adminNote || 'Policy warning issued to creator'
      );
    } else {
      updateModerationStatus(
        selectedReport.id,
        'resolved',
        'Content evaluated and confirmed compliant with Community Standards',
        adminNote || 'No violation found'
      );
    }
    setSelectedReport(null);
  };

  const handleDismiss = () => {
    if (!selectedReport) return;
    updateModerationStatus(
      selectedReport.id,
      'dismissed',
      'Report dismissed by Administrator',
      'Insufficient evidence or unfounded complaint'
    );
    setSelectedReport(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-surface pb-6">
        <div>
          <span className="font-editorial text-[10px] uppercase tracking-widest text-charcoal-subtle font-semibold">
            TRUST & SAFETY WORKSPACE · SCENARIO D
          </span>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold text-forest">
            Content Moderation Queue
          </h1>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
            Review reported monographs, copyright complaints, and subscriber policy violations.
          </p>
        </div>
      </div>

      {/* Reports Table */}
      <div className="bg-canvas rounded-card border border-surface overflow-hidden shadow-subtle">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-surface/50 border-b border-surface text-charcoal-subtle font-editorial uppercase text-[10px] tracking-wider">
              <tr>
                <th className="p-3.5">Report ID</th>
                <th className="p-3.5">Target</th>
                <th className="p-3.5">Creator / Account</th>
                <th className="p-3.5">Reason</th>
                <th className="p-3.5">Priority</th>
                <th className="p-3.5">Date</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface/60">
              {moderationReports.map((r) => {
                const priorityColors = {
                  high: 'bg-clay-subtle text-clay-dark',
                  medium: 'bg-amber-100 text-amber-900',
                  low: 'bg-surface text-charcoal-muted',
                };
                const statusColors = {
                  pending: 'bg-clay-subtle text-clay-dark font-bold',
                  in_review: 'bg-blue-100 text-blue-900',
                  resolved: 'bg-emerald-100 text-emerald-900',
                  dismissed: 'bg-surface text-charcoal-subtle',
                };

                return (
                  <tr key={r.id} className="hover:bg-surface/30 transition-colors">
                    <td className="p-3.5 font-mono text-[11px] font-semibold text-forest">
                      {r.reportId}
                    </td>
                    <td className="p-3.5 font-semibold text-charcoal capitalize">
                      {r.targetType}
                    </td>
                    <td className="p-3.5 text-charcoal">{r.creatorName}</td>
                    <td className="p-3.5 capitalize text-charcoal-muted">{r.reason}</td>
                    <td className="p-3.5">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                          priorityColors[r.priority]
                        }`}
                      >
                        {r.priority}
                      </span>
                    </td>
                    <td className="p-3.5 text-charcoal-subtle">{r.createdAt}</td>
                    <td className="p-3.5">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                          statusColors[r.status]
                        }`}
                      >
                        {r.status}
                      </span>
                    </td>
                    <td className="p-3.5 text-right">
                      <button
                        onClick={() => setSelectedReport(r)}
                        className="px-3 py-1 rounded-btn bg-forest hover:bg-forest-light text-canvas text-[11px] font-semibold transition-colors"
                      >
                        Inspect Case
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Case Review Modal (Scenario D) */}
      {selectedReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/70 backdrop-blur-sm animate-fade-in">
          <div
            className="w-full max-w-lg bg-canvas rounded-card border border-surface shadow-modal overflow-hidden animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-surface flex items-center justify-between bg-surface/40">
              <span className="font-editorial text-xs uppercase tracking-widest text-clay font-bold flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4" />
                <span>Moderation Review: {selectedReport.reportId}</span>
              </span>
              <button
                onClick={() => setSelectedReport(null)}
                className="text-charcoal-subtle hover:text-charcoal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-surface/40 border border-surface">
                <div>
                  <span className="text-[10px] text-charcoal-subtle uppercase tracking-wider font-editorial block">
                    Reported Entity
                  </span>
                  <strong className="text-forest text-sm font-serif">
                    {selectedReport.creatorName}
                  </strong>
                  <span className="text-[11px] text-charcoal-muted block capitalize">
                    {selectedReport.targetType} target
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-charcoal-subtle uppercase tracking-wider font-editorial block">
                    Policy Violation Flag
                  </span>
                  <strong className="text-clay-dark uppercase tracking-wider font-bold">
                    {selectedReport.reason}
                  </strong>
                  <span className="text-[10px] text-charcoal-subtle block">
                    Reported by {selectedReport.reporterName}
                  </span>
                </div>
              </div>

              <div>
                <span className="font-editorial text-[10px] uppercase tracking-wider text-charcoal-subtle font-semibold block mb-1">
                  Evidence & Complaint Details
                </span>
                <p className="p-3 rounded-lg bg-surface text-charcoal leading-relaxed">
                  {selectedReport.details}
                </p>
                {selectedReport.evidenceSnippet && (
                  <p className="mt-1 text-[11px] text-charcoal-subtle italic">
                    Evidence Note: "{selectedReport.evidenceSnippet}"
                  </p>
                )}
              </div>

              <div>
                <label className="font-editorial text-[10px] uppercase tracking-wider text-charcoal-subtle font-semibold block mb-1">
                  Administrator Audit Notes
                </label>
                <textarea
                  rows={2}
                  value={adminNote}
                  onChange={(e) => setAdminNote(e.target.value)}
                  placeholder="Record justification for audit trail..."
                  className="w-full p-2.5 rounded-input bg-surface border border-surface text-xs text-charcoal focus:outline-none resize-none"
                />
              </div>

              {/* Actions */}
              <div className="pt-3 border-t border-surface flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleDismiss}
                  className="px-3 py-2 rounded-btn border border-surface text-xs font-semibold text-charcoal hover:bg-surface"
                >
                  Dismiss Report
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleResolve('warn')}
                    className="px-3 py-2 rounded-btn bg-amber-600 hover:bg-amber-700 text-canvas text-xs font-semibold"
                  >
                    Issue Warning
                  </button>
                  <button
                    type="button"
                    onClick={() => handleResolve('remove')}
                    className="px-4 py-2 rounded-btn bg-clay hover:bg-clay-dark text-canvas text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Remove Content</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleResolve('approve')}
                    className="px-4 py-2 rounded-btn bg-forest hover:bg-forest-light text-canvas text-xs font-semibold flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-champagne" />
                    <span>Approve Content</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
