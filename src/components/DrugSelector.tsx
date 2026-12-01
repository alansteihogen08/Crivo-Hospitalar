import React, { useState, useRef, useEffect } from 'react';
import { Search, X, AlertCircle, Info, Lock } from 'lucide-react';
import { DRUGS } from '../data/drugs';
import { AdminRoute, ClinicalFinding, DoseStatus, PatientContext, PrescriptionEntry } from '../types';
import { previewBadgeForDrug } from '../services/clinicalEngine';
import { getAvailableRoutesForDrug, ROUTE_METADATA, getRouteNote } from '../data/drugRoutes';

interface DrugSelectorProps {
  selectedDrugIds: string[];
  drugRoutes?: Record<string, AdminRoute>;
  currentFindings: ClinicalFinding[];
  patientCtx: PatientContext;
  onAddDrug: (drugId: string) => void;
  onRemoveDrug: (drugId: string) => void;
  onClearAll: () => void;
  onRouteChange?: (drugId: string, newRoute: AdminRoute) => void;
  prescriptions?: Record<string, PrescriptionEntry>;
  doseStatuses?: Record<string, DoseStatus | null>;
  onPrescriptionChange?: (drugId: string, entry: Partial<PrescriptionEntry>) => void;
}

export const DrugSelector: React.FC<DrugSelectorProps> = ({
  selectedDrugIds,
  drugRoutes = {},
  currentFindings,
  patientCtx,
  onAddDrug,
  onRemoveDrug,
  onClearAll,
  onRouteChange,
  prescriptions = {},
  doseStatuses = {},
  onPrescriptionChange,
}) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Filter matching drugs that are not already added
  const matches = Object.entries(DRUGS).filter(([id, drug]) => {
    if (selectedDrugIds.includes(id)) return false;
    if (!query.trim()) return false;
    const q = query.toLowerCase();
    return (
      drug.name.toLowerCase().includes(q) ||
      (drug.brandName && drug.brandName.toLowerCase().includes(q)) ||
      drug.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (id: string) => {
    onAddDrug(id);
    setQuery('');
    setIsOpen(false);
    inputRef.current?.focus();
  };

  return (
    <section className="bg-white rounded-xl border border-[#D9E2EC] p-5 shadow-xs space-y-4">
      {/* Title & Clear Action */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-mono text-[13px] font-bold uppercase tracking-[1.2px] text-[#627D98] m-0">
            Medicamentos da Prescrição
          </h2>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Selecione o fármaco, informe dose e frequência e ajuste a via de administração.
          </p>
        </div>
        {selectedDrugIds.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="text-xs text-rose-600 hover:text-rose-800 font-mono cursor-pointer transition font-medium"
          >
            Limpar medicamentos ({selectedDrugIds.length})
          </button>
        )}
      </div>

      {/* Search Input */}
      <div className="relative" ref={containerRef}>
        <div className="relative">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => {
              if (query.trim()) setIsOpen(true);
            }}
            placeholder="Digite o nome do medicamento (ex: Fenitoína, Meropenem, Prometazina)..."
            className="w-full px-3.5 py-2.5 bg-white border border-[#D9E2EC] rounded-lg text-sm text-slate-900 focus:outline-none focus:border-[#0A7EA4] focus:ring-1 focus:ring-[#0A7EA4] transition placeholder:text-slate-400 font-sans"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setIsOpen(false);
              }}
              className="absolute right-2.5 top-2.5 text-slate-400 hover:text-slate-600 p-1 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Autocomplete Dropdown */}
        {isOpen && query.trim() && (
          <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-[#D9E2EC] rounded-xl shadow-xl max-h-72 overflow-y-auto z-40 divide-y divide-slate-100">
            {matches.length === 0 ? (
              <div className="p-4 text-xs text-slate-500 italic text-center">
                Nenhum medicamento encontrado para &quot;{query}&quot;.
              </div>
            ) : (
              matches.map(([id, drug]) => {
                const preview = previewBadgeForDrug(id, selectedDrugIds, patientCtx, currentFindings);
                const availableRoutes = getAvailableRoutesForDrug(id);

                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleSelect(id)}
                    className="w-full px-3.5 py-2.5 text-left hover:bg-slate-50 flex items-center justify-between gap-3 transition cursor-pointer text-xs group"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-slate-900 group-hover:text-[#0A7EA4] transition">
                          {drug.name}
                        </span>
                        {drug.brandName && (
                          <span className="text-[11px] text-slate-400 font-medium">
                            ({drug.brandName})
                          </span>
                        )}
                      </div>

                      {/* Badges de Vias disponíveis */}
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="text-[10px] text-slate-400 font-mono">Vias:</span>
                        {availableRoutes.map((r) => {
                          const meta = ROUTE_METADATA[r];
                          return (
                            <span
                              key={r}
                              className={`text-[9px] font-mono font-bold px-1.5 py-0.2 rounded border ${meta?.badgeColor || 'bg-slate-50 text-slate-600 border-slate-200'}`}
                            >
                              {r}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    {preview.hasNewAlert && (
                      <span
                        className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold shrink-0 ${
                          preview.severity === 'critico'
                            ? 'bg-rose-100 text-rose-800 border border-rose-300'
                            : 'bg-amber-100 text-amber-800 border border-amber-300'
                        }`}
                      >
                        {preview.severity === 'critico' ? 'Risco Crítico' : 'Alerta'}
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* A prescrição de cada medicamento (via, dose e frequência) fica no card do medicamento, abaixo. */}
      {selectedDrugIds.length === 0 && (
        <div className="p-4 rounded-lg bg-slate-50 border border-dashed border-slate-200 text-center">
          <p className="text-xs text-slate-500 italic">
            Nenhuma medicação adicionada na prescrição. Use o campo acima para buscar ou selecione no catálogo completo.
          </p>
        </div>
      )}
    </section>
  );
};
