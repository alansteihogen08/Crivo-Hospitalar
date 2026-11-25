import React, { useState } from 'react';
import { PatientContext } from '../types';
import { CheckSquare, Square, HeartPulse } from 'lucide-react';

interface ChecklistClinicoProps {
  selectedDrugIds: string[];
  patientCtx: PatientContext;
}

export const ChecklistClinico: React.FC<ChecklistClinicoProps> = ({
  selectedDrugIds,
  patientCtx,
}) => {
  // Local state for interactive checkboxes so the clinician can check items during triage
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const toggleItem = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // 1. Check Enoxaparina for TEP/TEV
  const hasEnoxaparina = selectedDrugIds.includes('enoxaparina');

  if (!hasEnoxaparina) {
    return null;
  }

  return (
    <section className="bg-white rounded-xl border border-[#D9E2EC] p-5 shadow-xs space-y-4">
      {/* Header matching original design */}
      <div className="flex items-center justify-between border-b border-[#D9E2EC] pb-3">
        <div>
          <h2 className="font-mono text-[13px] font-bold uppercase tracking-[1.2px] text-[#627D98] m-0">
            Checklist Clínico & Segurança de Prescrição
          </h2>
          <p className="text-[11px] text-slate-500 font-sans mt-0.5">
            Verificações ativas obrigatórias para os fármacos específicos selecionados
          </p>
        </div>

        <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
          1 Módulo Ativo
        </span>
      </div>

      <div className="space-y-4">
        {/* MÓDULO 1: ENOXAPARINA — TEP & TEV */}
        <div className="border border-blue-200 bg-blue-50/20 rounded-xl p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-blue-100 text-blue-700 flex items-center justify-center font-mono font-bold text-xs">
                <HeartPulse className="w-3.5 h-3.5" />
              </div>
              <div>
                <h3 className="font-bold text-sm text-[#1A202C]">
                  Enoxaparina — Tromboembolismo Pulmonar (TEP) & Profilaxia de TEV
                </h3>
                <span className="text-[11px] text-[#627D98] font-mono">
                  Heparina de Baixo Peso Molecular (HBPM)
                </span>
              </div>
            </div>

            {patientCtx.clcr !== null && patientCtx.clcr < 30 ? (
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-rose-100 text-rose-800 border border-rose-300">
                ClCr {patientCtx.clcr} mL/min: Ajuste Obrigatório
              </span>
            ) : patientCtx.clcr !== null ? (
              <span className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                ClCr {patientCtx.clcr} mL/min
              </span>
            ) : null}
          </div>

          {/* Checklist Items */}
          <div className="space-y-2 pt-1">
            <button
              type="button"
              onClick={() => toggleItem('enox_indicacao')}
              className="w-full flex items-start gap-2.5 text-left p-2 rounded-lg hover:bg-white/80 transition cursor-pointer"
            >
              <span className="text-blue-600 mt-0.5 shrink-0">
                {checkedItems['enox_indicacao'] ? (
                  <CheckSquare className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Square className="w-4 h-4 text-slate-400" />
                )}
              </span>
              <div className="text-xs text-slate-800 leading-relaxed">
                <strong className="text-slate-900">Definição Posológica por Indicação:</strong>{' '}
                Diferenciar dose profilática de TEV (40mg SC 1x/dia) de dose plena de anticoagulação para TEP/TVP (1mg/kg SC 12/12h ou 1,5mg/kg 1x/dia).
              </div>
            </button>

            <button
              type="button"
              onClick={() => toggleItem('enox_renal')}
              className="w-full flex items-start gap-2.5 text-left p-2 rounded-lg hover:bg-white/80 transition cursor-pointer"
            >
              <span className="text-blue-600 mt-0.5 shrink-0">
                {checkedItems['enox_renal'] ? (
                  <CheckSquare className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Square className="w-4 h-4 text-slate-400" />
                )}
              </span>
              <div className="text-xs text-slate-800 leading-relaxed">
                <strong className="text-slate-900">Ajuste na Insuficiência Renal (ClCr &lt; 30 mL/min):</strong>{' '}
                Risco crítico de bioacumulação da HBPM e hemorragia. Reduzir profilaxia para 20mg SC 1x/dia. No tratamento de TEP, ajustar para 1mg/kg a cada 24h ou preferir Heparina Não Fracionada (HNF) com controle de TTPa.
              </div>
            </button>

            <button
              type="button"
              onClick={() => toggleItem('enox_plaquetas')}
              className="w-full flex items-start gap-2.5 text-left p-2 rounded-lg hover:bg-white/80 transition cursor-pointer"
            >
              <span className="text-blue-600 mt-0.5 shrink-0">
                {checkedItems['enox_plaquetas'] ? (
                  <CheckSquare className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Square className="w-4 h-4 text-slate-400" />
                )}
              </span>
              <div className="text-xs text-slate-800 leading-relaxed">
                <strong className="text-slate-900">Vigilância Hematológica e TIH:</strong>{' '}
                Conferir contagem plaquetária basal e no 3º a 5º dia de uso (rastreio de Trombocitopenia Induzida por Heparina - TIH). Monitorar sangramentos ativos e níveis de hemoglobina.
              </div>
            </button>

            <button
              type="button"
              onClick={() => toggleItem('enox_neuroeixo')}
              className="w-full flex items-start gap-2.5 text-left p-2 rounded-lg hover:bg-white/80 transition cursor-pointer"
            >
              <span className="text-blue-600 mt-0.5 shrink-0">
                {checkedItems['enox_neuroeixo'] ? (
                  <CheckSquare className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Square className="w-4 h-4 text-slate-400" />
                )}
              </span>
              <div className="text-xs text-slate-800 leading-relaxed">
                <strong className="text-slate-900">Janela de Segurança para Bloqueio Neuroaxial:</strong>{' '}
                Respeitar intervalo mínimo de 12 horas (dose profilática) ou 24 horas (dose terapêutica) antes de punção lombar ou anestesia espinhal/epidural (risco de hematoma neuroaxial).
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
