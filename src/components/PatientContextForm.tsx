import React, { useEffect, useState } from 'react';
import { PatientContext, PesoRef, SetorHospital } from '../types';
import { calcCockcroftGault, pesoIdealKg, pesoParaClcr } from '../services/clinicalEngine';
import { INDICATIONS } from '../data/drugs';

interface PatientContextFormProps {
  ctx: PatientContext;
  setores: SetorHospital[];
  onChange: (updated: Partial<PatientContext>) => void;
  onNavigateToSetoresTab: () => void;
}

export const PatientContextForm: React.FC<PatientContextFormProps> = ({
  ctx,
  setores,
  onChange,
  onNavigateToSetoresTab,
}) => {
  const [isManualClcr, setIsManualClcr] = useState(ctx.clcrManual);
  const [ctxOpen, setCtxOpen] = useState(false);

  // Mantém o modo manual sincronizado quando o formulário é reiniciado
  useEffect(() => {
    setIsManualClcr(ctx.clcrManual);
  }, [ctx.clcrManual]);

  const pesoRef: PesoRef = ctx.pesoRef ?? 'real';

  /** Aplica a mudança e recalcula o ClCr automático com os valores já mesclados. */
  const applyChange = (changes: Partial<PatientContext>) => {
    if (isManualClcr) {
      onChange(changes);
      return;
    }
    const m = { ...ctx, ...changes };
    const newClcr = calcCockcroftGault(m.idade, m.peso, m.creatinina, m.sexo, {
      altura: m.altura,
      pesoRef: m.pesoRef ?? 'real',
    });
    onChange({ ...changes, clcr: newClcr, clcrManual: false });
  };

  const handleNumericInput = (field: 'idade' | 'peso' | 'creatinina' | 'altura', value: string) => {
    applyChange({ [field]: value === '' ? null : Number(value) } as Partial<PatientContext>);
  };

  const handleSexoChange = (sexo: 'm' | 'f') => applyChange({ sexo });

  const handlePesoRefChange = (ref: PesoRef) => applyChange({ pesoRef: ref });

  const ibw = pesoIdealKg(ctx.altura, ctx.sexo);
  const pesoUsado = pesoParaClcr(ctx.peso, ctx.altura, ctx.sexo, pesoRef);
  const imc =
    ctx.peso && ctx.altura && ctx.altura >= 100 ? ctx.peso / Math.pow(ctx.altura / 100, 2) : null;
  const ctxCount = [
    ctx.emVM,
    ctx.emNPT,
    Boolean(ctx.dialise),
    Boolean(ctx.gestacaoLactacao),
    ctx.indications.length > 0,
    Boolean(ctx.ctxNota.trim()),
  ].filter(Boolean).length;
  const fmt = (n: number) => String(Math.round(n * 10) / 10).replace('.', ',');

  const handleManualClcrChange = (value: string) => {
    const num = value === '' ? null : Number(value);
    onChange({ clcr: num, clcrManual: true });
  };

  return (
    <section className="bg-white rounded-xl border border-[#D9E2EC] p-3.5 sm:p-4 shadow-xs space-y-2.5">
      {/* Title & Setores button */}
      <div className="flex items-center justify-between">
        <h2 className="font-mono text-[12px] font-bold uppercase tracking-[1.2px] text-[#627D98] m-0">
          Contexto e Setor
        </h2>
        {setores.length === 0 && (
          <button
            type="button"
            onClick={onNavigateToSetoresTab}
            className="text-xs text-teal-700 hover:underline font-mono"
          >
            + Criar Setores
          </button>
        )}
      </div>

      {/* Linha 1: Setor (6 cols) + Leito (3 cols) + Paciente (3 cols) */}
      <div className="grid grid-cols-12 gap-2">
        <div className="col-span-6">
          <label className="block text-[11px] font-semibold text-slate-600 mb-0.5 truncate">
            Setor / Unidade
          </label>
          <select
            value={ctx.setorId}
            onChange={(e) => onChange({ setorId: e.target.value })}
            className="w-full h-9 px-2.5 bg-white border border-[#D9E2EC] rounded-lg text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#0A7EA4] transition truncate"
          >
            <option value="">Selecione...</option>
            {setores.map((s) => (
              <option key={s.id} value={s.id}>
                {s.nome} {s.souDono ? '' : '(compart.)'}
              </option>
            ))}
          </select>
        </div>

        <div className="col-span-3">
          <label className="block text-[11px] font-semibold text-slate-600 mb-0.5 truncate">
            Leito
          </label>
          <input
            type="text"
            value={ctx.leito}
            onChange={(e) => onChange({ leito: e.target.value })}
            placeholder="ex: 04"
            className="w-full h-9 px-2.5 bg-white border border-[#D9E2EC] rounded-lg text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#0A7EA4] transition placeholder:text-slate-400 font-medium"
          />
        </div>

        <div className="col-span-3">
          <label className="block text-[11px] font-semibold text-slate-600 mb-0.5 truncate">
            Paciente
          </label>
          <input
            type="text"
            value={ctx.pacienteIniciais}
            onChange={(e) => onChange({ pacienteIniciais: e.target.value })}
            placeholder="ex: J.S."
            className="w-full h-9 px-2.5 bg-white border border-[#D9E2EC] rounded-lg text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#0A7EA4] transition placeholder:text-slate-400 font-medium uppercase"
          />
        </div>
      </div>

      {/* Linha 2: Idade (4 cols) + Peso (4 cols) + Sexo (4 cols segmented) */}
      <div className="grid grid-cols-12 gap-2">
        <div className="col-span-4">
          <label className="block text-[11px] font-semibold text-slate-600 mb-0.5 truncate">
            Idade (anos)
          </label>
          <input
            type="number"
            min={0}
            max={125}
            value={ctx.idade ?? ''}
            onChange={(e) => handleNumericInput('idade', e.target.value)}
            placeholder="—"
            className="w-full h-9 px-2.5 bg-white border border-[#D9E2EC] rounded-lg text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#0A7EA4] transition font-medium"
          />
        </div>

        <div className="col-span-4">
          <label className="block text-[11px] font-semibold text-slate-600 mb-0.5 truncate">
            Peso (kg)
          </label>
          <input
            type="number"
            min={0}
            max={350}
            step="0.1"
            value={ctx.peso ?? ''}
            onChange={(e) => handleNumericInput('peso', e.target.value)}
            placeholder="—"
            className="w-full h-9 px-2.5 bg-white border border-[#D9E2EC] rounded-lg text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#0A7EA4] transition font-medium"
          />
        </div>

        <div className="col-span-4">
          <label className="block text-[11px] font-semibold text-slate-600 mb-0.5 truncate">
            Sexo
          </label>
          <div className="h-9 flex items-center bg-slate-100 p-0.5 rounded-lg border border-[#D9E2EC]">
            <button
              type="button"
              onClick={() => handleSexoChange('m')}
              className={`flex-1 h-full rounded-md text-xs font-bold transition flex items-center justify-center cursor-pointer ${
                ctx.sexo === 'm'
                  ? 'bg-[#0B1F3A] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              M
            </button>
            <button
              type="button"
              onClick={() => handleSexoChange('f')}
              className={`flex-1 h-full rounded-md text-xs font-bold transition flex items-center justify-center cursor-pointer ${
                ctx.sexo === 'f'
                  ? 'bg-[#0B1F3A] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
              }`}
            >
              F
            </button>
          </div>
        </div>
      </div>

      {/* Linha 3: Creatinina (6 cols) + ClCr Cockcroft-Gault (6 cols) */}
      <div className="grid grid-cols-12 gap-2">
        <div className="col-span-6">
          <label className="block text-[11px] font-semibold text-slate-600 mb-0.5 truncate">
            Creatinina (mg/dL)
          </label>
          <input
            type="number"
            min={0.1}
            max={30}
            step="0.01"
            value={ctx.creatinina ?? ''}
            onChange={(e) => handleNumericInput('creatinina', e.target.value)}
            placeholder="—"
            className="w-full h-9 px-2.5 bg-white border border-[#D9E2EC] rounded-lg text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#0A7EA4] transition font-mono font-medium"
          />
        </div>

        <div className="col-span-6">
          <div className="flex items-center justify-between mb-0.5">
            <label className="block text-[11px] font-semibold text-slate-600 truncate">
              ClCr {isManualClcr ? '(manual)' : '(C-G)'}
            </label>
            <button
              type="button"
              onClick={() => {
                const nextState = !isManualClcr;
                setIsManualClcr(nextState);
                onChange({ clcrManual: nextState });
              }}
              className="text-[10px] font-semibold text-[#6D28D9] hover:text-[#5B21B6] hover:underline cursor-pointer"
              title={isManualClcr ? 'Mudar para cálculo automático' : 'Digitar valor manual de ClCr'}
            >
              {isManualClcr ? '↺ Auto' : '✎ Manual'}
            </button>
          </div>
          {isManualClcr ? (
            <input
              type="number"
              step="0.1"
              value={ctx.clcr ?? ''}
              onChange={(e) => handleManualClcrChange(e.target.value)}
              placeholder="ex: 45"
              className="w-full h-9 px-2.5 bg-amber-50/60 border border-amber-300 rounded-lg text-xs sm:text-sm text-amber-950 focus:outline-none focus:border-amber-500 font-mono font-bold"
            />
          ) : (
            <input
              type="text"
              readOnly
              value={ctx.clcr !== null ? `${ctx.clcr} mL/min` : ''}
              placeholder="automático"
              className="w-full h-9 px-2.5 bg-[#F1F5F9] border border-[#D9E2EC] rounded-lg text-xs sm:text-sm text-slate-800 font-mono font-semibold cursor-not-allowed placeholder:text-slate-400"
            />
          )}
        </div>
      </div>

      {/* Linha 4: Altura (opcional) + peso usado no cálculo + creatinina instável */}
      <div className="grid grid-cols-12 gap-2">
        <div className="col-span-4">
          <label className="block text-[11px] font-semibold text-slate-600 mb-0.5 truncate">
            Altura (cm)
          </label>
          <input
            type="number"
            min={100}
            max={250}
            value={ctx.altura ?? ''}
            onChange={(e) => handleNumericInput('altura', e.target.value)}
            placeholder="opcional"
            className="w-full h-9 px-2.5 bg-white border border-[#D9E2EC] rounded-lg text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#0A7EA4] transition font-medium"
          />
        </div>

        <div className="col-span-8">
          <label className="block text-[11px] font-semibold text-slate-600 mb-0.5 truncate">
            Peso usado no ClCr
          </label>
          <div className="h-9 flex items-center bg-slate-100 p-0.5 rounded-lg border border-[#D9E2EC]">
            {(['real', 'ideal', 'ajustado'] as PesoRef[]).map((r) => {
              const disabled = r !== 'real' && ibw === null;
              return (
                <button
                  key={r}
                  type="button"
                  disabled={disabled}
                  onClick={() => handlePesoRefChange(r)}
                  title={disabled ? 'Informe altura e sexo para usar este peso' : undefined}
                  className={`flex-1 h-full rounded-md text-xs font-bold transition flex items-center justify-center capitalize ${
                    pesoRef === r && !disabled
                      ? 'bg-[#0B1F3A] text-white shadow-xs'
                      : disabled
                      ? 'text-slate-300 cursor-not-allowed'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50 cursor-pointer'
                  }`}
                >
                  {r}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {!isManualClcr && pesoUsado && ctx.clcr !== null && (
        <p className="text-[11px] text-slate-500 leading-snug m-0">
          ClCr calculado com peso {pesoUsado.usado} ({fmt(pesoUsado.kg)} kg)
          {ibw !== null ? ` · peso ideal ${fmt(ibw)} kg` : ''}
          {imc !== null ? ` · IMC ${fmt(imc)}` : ''}.
          {pesoRef !== pesoUsado.usado && ibw !== null ? ' O peso real é menor que o ideal, então foi mantido o peso real.' : ''}
          {imc !== null && imc >= 30 && pesoUsado.usado === 'real'
            ? ' Com IMC ≥ 30, o peso real pode superestimar o ClCr; considere o peso ajustado.'
            : ''}
        </p>
      )}

      <label className="flex items-center gap-2 text-[11px] font-semibold text-slate-600 cursor-pointer select-none">
        <input
          type="checkbox"
          checked={Boolean(ctx.creatininaInstavel)}
          onChange={(e) => onChange({ creatininaInstavel: e.target.checked })}
          className="accent-[#0A7EA4]"
        />
        Creatinina instável (lesão renal aguda ou em mudança)
      </label>
      {ctx.creatininaInstavel && (
        <p className="text-[11px] leading-snug text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 m-0">
          Com creatinina instável, o Cockcroft-Gault não é confiável e pode subestimar ou superestimar a função renal
          real. Use as faixas de ajuste com cautela e reavalie com a creatinina do dia.
        </p>
      )}
      {/* Contexto clínico estendido */}
      <div className="border border-[#D9E2EC] rounded-lg">
        <button
          type="button"
          onClick={() => setCtxOpen((o) => !o)}
          aria-expanded={ctxOpen}
          className="w-full flex items-center justify-between px-3 py-2 text-left cursor-pointer"
        >
          <span className="text-[11px] font-bold uppercase tracking-[1px] font-mono text-[#627D98]">
            Contexto clínico
            {ctxCount > 0 && (
              <span className="ml-2 px-1.5 py-0.5 rounded bg-teal-100 text-teal-800 border border-teal-200 normal-case tracking-normal">
                {ctxCount} informado{ctxCount > 1 ? 's' : ''}
              </span>
            )}
          </span>
          <span aria-hidden="true" className="text-slate-400 text-xs font-mono">
            {ctxOpen ? '▲' : '▼'}
          </span>
        </button>

        {ctxOpen && (
          <div className="px-3 pb-3 space-y-3 border-t border-slate-100 pt-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={ctx.emVM}
                  onChange={(e) => onChange({ emVM: e.target.checked })}
                  className="accent-[#0A7EA4]"
                />
                Ventilação mecânica
              </label>
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={Boolean(ctx.emNPT)}
                  onChange={(e) => onChange({ emNPT: e.target.checked })}
                  className="accent-[#0A7EA4]"
                />
                Nutrição parenteral (NPT)
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">Diálise</label>
                <select
                  value={ctx.dialise}
                  onChange={(e) => onChange({ dialise: e.target.value as PatientContext['dialise'] })}
                  className="w-full h-9 px-2 bg-white border border-[#D9E2EC] rounded-lg text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#0A7EA4]"
                >
                  <option value="">Sem diálise</option>
                  <option value="hd">Hemodiálise</option>
                  <option value="cvvh">CVVH</option>
                  <option value="cvvhd">CVVHD</option>
                  <option value="cvvhdf">CVVHDF</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">
                  Gestação / lactação
                </label>
                <select
                  value={ctx.gestacaoLactacao}
                  onChange={(e) =>
                    onChange({ gestacaoLactacao: e.target.value as PatientContext['gestacaoLactacao'] })
                  }
                  className="w-full h-9 px-2 bg-white border border-[#D9E2EC] rounded-lg text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#0A7EA4]"
                >
                  <option value="">Não</option>
                  <option value="gestante">Gestante</option>
                  <option value="lactante">Lactante</option>
                </select>
              </div>
            </div>

            {ctx.dialise && (
              <p className="text-[11px] leading-snug text-sky-900 bg-sky-50 border border-sky-200 rounded-lg px-2.5 py-1.5 m-0">
                Em diálise o ClCr de Cockcroft-Gault não se aplica. Os cards passam a mostrar a conduta da
                modalidade e a comparação de dose por ClCr fica suspensa.
              </p>
            )}

            <div>
              <div className="text-[11px] font-semibold text-slate-600 mb-1">Indicação clínica</div>
              <div className="flex flex-wrap gap-x-4 gap-y-1">
                {Object.entries(INDICATIONS).map(([key, ind]) => (
                  <label
                    key={key}
                    className="flex items-center gap-1.5 text-xs text-slate-700 cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={ctx.indications.includes(key)}
                      onChange={(e) =>
                        onChange({
                          indications: e.target.checked
                            ? [...ctx.indications, key]
                            : ctx.indications.filter((k) => k !== key),
                        })
                      }
                      className="accent-[#0A7EA4]"
                    />
                    {ind.name}
                  </label>
                ))}
              </div>
              <p className="text-[11px] text-slate-500 leading-snug mt-1 mb-0">
                A indicação pode reclassificar alertas esperados para o quadro (por exemplo, politerapia
                anticonvulsivante no status epilepticus). A nota aparece no próprio alerta.
              </p>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-600 mb-0.5">Observação</label>
              <input
                type="text"
                maxLength={300}
                value={ctx.ctxNota}
                onChange={(e) => onChange({ ctxNota: e.target.value })}
                placeholder="ex.: foco pulmonar, neutropenia febril"
                className="w-full h-9 px-2.5 bg-white border border-[#D9E2EC] rounded-lg text-xs sm:text-sm text-slate-900 focus:outline-none focus:border-[#0A7EA4] placeholder:text-slate-400"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
