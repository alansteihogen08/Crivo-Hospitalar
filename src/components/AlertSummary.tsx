import React from 'react';
import { ClinicalFinding, DoseStatus } from '../types';

interface AlertSummaryProps {
  findings: ClinicalFinding[];
  doseStatuses: Record<string, DoseStatus | null>;
  hasDrugs: boolean;
}

export const AlertSummary: React.FC<AlertSummaryProps> = ({ findings, doseStatuses, hasDrugs }) => {
  if (!hasDrugs) return null;

  const criticos = findings.filter((f) => f.severity === 'critico').length;
  const atencoes = findings.filter((f) => f.severity === 'atencao').length;
  const statuses = Object.values(doseStatuses).filter((s): s is DoseStatus => Boolean(s));
  const dosesRever = statuses.filter((s) => s.level === 'rever').length;
  const dosesConferir = statuses.filter((s) => s.level === 'conferir').length;
  const nothing = criticos + atencoes + dosesRever + dosesConferir === 0;

  const chip = (text: string, cls: string) => (
    <span key={text} className={`text-xs font-mono font-bold px-2.5 py-1 rounded border ${cls}`}>
      {text}
    </span>
  );

  return (
    <div
      className="sticky top-[3.75rem] z-20 bg-white/95 backdrop-blur rounded-xl border border-[#D9E2EC] px-3.5 py-2.5 shadow-xs flex flex-wrap items-center gap-2"
      role="status"
      aria-live="polite"
    >
      <span className="font-mono text-[11px] font-bold uppercase tracking-[1.2px] text-[#627D98] mr-1">
        Resumo
      </span>
      {criticos > 0 &&
        chip(`${criticos} crítico${criticos > 1 ? 's' : ''}`, 'bg-rose-100 text-rose-800 border-rose-200')}
      {atencoes > 0 && chip(`${atencoes} atenção`, 'bg-amber-100 text-amber-800 border-amber-200')}
      {dosesRever > 0 &&
        chip(
          `${dosesRever} dose${dosesRever > 1 ? 's' : ''} a rever`,
          'bg-rose-50 text-rose-800 border-rose-200'
        )}
      {dosesConferir > 0 &&
        chip(`${dosesConferir} a conferir`, 'bg-amber-50 text-amber-800 border-amber-200')}
      {nothing &&
        chip(
          statuses.length ? 'Sem alertas nas regras ativas' : 'Sem alertas de interação',
          'bg-emerald-50 text-emerald-800 border-emerald-200'
        )}
      {statuses.length === 0 && (
        <span className="text-[11px] text-slate-500">Informe dose e frequência para comparar com a faixa renal.</span>
      )}
    </div>
  );
};
