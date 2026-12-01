import React, { useState, useEffect, useMemo } from 'react';
import {
  ClipboardList,
  Layers,
  RotateCcw,
  CheckCircle2,
  Activity,
  Sparkles
} from 'lucide-react';
import { onAuthStateChanged, signOut, User } from 'firebase/auth';
import { auth, crivoFirestore } from './services/firebase';
import { Header } from './components/Header';
import { AuthModal } from './components/AuthModal';
import { LandingPage } from './components/LandingPage';
import { ReferencesModal } from './components/ReferencesModal';
import { PatientContextForm } from './components/PatientContextForm';
import { DrugSelector } from './components/DrugSelector';
import { DrugDetailsList } from './components/DrugDetailsList';
import { ChecklistClinico } from './components/ChecklistClinico';
import { SafetyAlerts } from './components/SafetyAlerts';
import { AlertSummary } from './components/AlertSummary';
import { PatientEvolutionTimeline } from './components/PatientEvolutionTimeline';
import { SectorAuditView } from './components/SectorAuditView';
import { SectorManagerView } from './components/SectorManagerView';
import { DrugCatalogModal } from './components/DrugCatalogModal';
import { LogoCustomizerModal } from './components/LogoCustomizerModal';
import {
  PatientContext,
  SetorHospital,
  EvolucaoEntry,
  ClinicalFinding,
  ClinicalUser,
  AdminRoute,
  PrescriptionEntry,
  DoseStatus
} from './types';
import { clinicalAuth, isDemoUser, toClinicalUser } from './services/clinicalAuth';
import { computeFindings, evaluateDose } from './services/clinicalEngine';
import { DRUGS, INDICATIONS } from './data/drugs';

type ActiveTab = 'triagem' | 'consulta' | 'setores';
type ViewMode = 'landing' | 'app';

const initialPatientCtx: PatientContext = {
  setorId: '',
  leito: '',
  pacienteIniciais: '',
  idade: null,
  peso: null,
  sexo: '',
  creatinina: null,
  clcr: null,
  clcrManual: false,
  emVM: false,
  gestacaoLactacao: '',
  dialise: '',
  ctxNota: '',
  indications: [],
};

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('landing');
  const [activeTab, setActiveTab] = useState<ActiveTab>('triagem');
  const [user, setUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isReferencesModalOpen, setIsReferencesModalOpen] = useState(false);
  const [isCatalogModalOpen, setIsCatalogModalOpen] = useState(false);
  const [isLogoCustomizerOpen, setIsLogoCustomizerOpen] = useState(false);

  // Sectors & Patient state
  const [setores, setSetores] = useState<SetorHospital[]>([]);
  const [patientCtx, setPatientCtx] = useState<PatientContext>(initialPatientCtx);
  const [selectedDrugIds, setSelectedDrugIds] = useState<string[]>([]);
  const [drugRoutes, setDrugRoutes] = useState<Record<string, AdminRoute>>({});
  const [prescriptions, setPrescriptions] = useState<Record<string, PrescriptionEntry>>({});
  const [evolutionEntries, setEvolutionEntries] = useState<EvolucaoEntry[]>([]);

  // UI state
  const [isSyncing, setIsSyncing] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isLoadingEvolution, setIsLoadingEvolution] = useState(false);
  const [emailVerified, setEmailVerified] = useState(true);

  // Toast helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  // Auth observer
  useEffect(() => {
    // Check if URL has ?demo=1 or ?orientador=1 for direct evaluation bypass
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('demo') === '1' || params.get('orientador') === '1' || params.get('demo') === 'true') {
        const demoUser: ClinicalUser = {
          uid: 'demo_user',
          email: 'demo@crivo.hospital',
          displayName: 'Usuário Demonstração',
          photoURL: ''
        };
        clinicalAuth.setActiveSession(demoUser);
        setUser(demoUser);
        setViewMode('app');
        refreshSetores(demoUser);
        setPatientCtx(initialPatientCtx);
        setSelectedDrugIds([]);
        setEvolutionEntries([]);
        return;
      }
    } catch {
      // ignore
    }

    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setEmailVerified(currentUser.emailVerified);
        await crivoFirestore.ensureUsuarioDoc(toClinicalUser(currentUser));
      } else {
        // Sem login no Firebase só existe o modo demonstração (local, sem nuvem).
        const demo = clinicalAuth.getActiveSession();
        if (demo) {
          setUser(demo as any);
        } else {
          setUser(null);
          setViewMode('landing');
        }
      }
      refreshSetores();
    });
    return () => unsubscribe();
  }, []);

  const refreshSetores = async (activeUserParam?: any) => {
    setIsSyncing(true);
    const target = activeUserParam || user || clinicalAuth.getActiveSession();
    let list = await crivoFirestore.getSetores(target);

    // If demo account and no sectors yet, seed realistic demonstration sectors
    if ((!list || list.length === 0) && isDemoUser(target)) {
      list = [
        {
          id: 'setor_uti_geral',
          nome: 'UTI Geral Adulto',
          ownerUid: 'demo_orientador',
          ownerEmail: 'orientador.demo@crivo.hospital',
          membros: [],
          membrosEmails: [],
          souDono: true
        },
        {
          id: 'setor_clinica_medica',
          nome: 'Clínica Médica',
          ownerUid: 'demo_orientador',
          ownerEmail: 'orientador.demo@crivo.hospital',
          membros: [],
          membrosEmails: [],
          souDono: true
        },
        {
          id: 'setor_uco',
          nome: 'Unidade Coronariana (UCO)',
          ownerUid: 'demo_orientador',
          ownerEmail: 'orientador.demo@crivo.hospital',
          membros: [],
          membrosEmails: [],
          souDono: true
        }
      ];
    }

    setSetores(list);
    setIsSyncing(false);
  };

  // Current sector object
  const currentSetorObj = useMemo(() => {
    return setores.find((s) => s.id === patientCtx.setorId) || null;
  }, [setores, patientCtx.setorId]);

  // Keep patientCtx.setorId aligned with available setores
  useEffect(() => {
    if (setores.length > 0) {
      const exists = setores.some((s) => s.id === patientCtx.setorId);
      if (!exists) {
        setPatientCtx((prev) => ({ ...prev, setorId: setores[0].id }));
      }
    } else {
      if (patientCtx.setorId) {
        setPatientCtx((prev) => ({ ...prev, setorId: '' }));
      }
    }
  }, [setores, patientCtx.setorId]);

  // Real-time clinical findings computation
  const currentFindings = useMemo<ClinicalFinding[]>(() => {
    return computeFindings(selectedDrugIds, patientCtx, drugRoutes);
  }, [selectedDrugIds, patientCtx, drugRoutes]);

  // Comparação da dose prescrita com a base (dose máxima e intervalo da faixa renal)
  const doseStatuses = useMemo<Record<string, DoseStatus | null>>(() => {
    const result: Record<string, DoseStatus | null> = {};
    for (const id of selectedDrugIds) {
      const drug = DRUGS[id];
      result[id] = drug ? evaluateDose(drug, prescriptions[id], patientCtx.clcr, patientCtx.dialise) : null;
    }
    return result;
  }, [selectedDrugIds, prescriptions, patientCtx.clcr, patientCtx.dialise]);

  const handlePrescriptionChange = (id: string, entry: Partial<PrescriptionEntry>) => {
    setPrescriptions((prev) => ({
      ...prev,
      [id]: { dose: null, unit: 'mg', intervalH: null, ...prev[id], ...entry }
    }));
  };

  const handleAddDrug = (id: string) => {
    if (!selectedDrugIds.includes(id)) {
      setSelectedDrugIds((prev) => [...prev, id]);
      setPrescriptions((prev) => ({ ...prev, [id]: { dose: null, unit: 'mg', intervalH: null } }));
      const defaultR = DRUGS[id]?.defaultRoute || 'VO';
      setDrugRoutes((prev) => ({ ...prev, [id]: defaultR }));
    }
  };

  const handleRemoveDrug = (id: string) => {
    setSelectedDrugIds((prev) => prev.filter((d) => d !== id));
    setDrugRoutes((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
    setPrescriptions((prev) => {
      const copy = { ...prev };
      delete copy[id];
      return copy;
    });
  };

  const handleClearAllDrugs = () => {
    setSelectedDrugIds([]);
    setDrugRoutes({});
    setPrescriptions({});
  };

  const handleRouteChange = (id: string, newRoute: AdminRoute) => {
    setDrugRoutes((prev) => ({ ...prev, [id]: newRoute }));
    const drugName = DRUGS[id]?.name || id;
    showToast(`${drugName}: via alterada para ${newRoute}`);
  };

  // Load evolution history when sector or bed changes
  useEffect(() => {
    const loadEvolution = async () => {
      if (!patientCtx.setorId || !patientCtx.leito) {
        setEvolutionEntries([]);
        return;
      }
      setIsLoadingEvolution(true);
      const entries = await crivoFirestore.getEvolucoes(patientCtx.setorId, patientCtx.leito);
      setEvolutionEntries(entries);
      setIsLoadingEvolution(false);
    };

    loadEvolution();
  }, [patientCtx.setorId, patientCtx.leito]);

  // Register new evolution entry
  const [syncError, setSyncError] = useState<string | null>(null);

  const handleRegisterEvolution = async (conduta: string, observacao: string) => {
    if (!patientCtx.setorId || !patientCtx.leito) {
      showToast('Selecione o setor e informe o leito.');
      return;
    }

    const setorNome = currentSetorObj ? currentSetorObj.nome : '';
    const achadoStr = currentFindings.map((f) => f.drugs).join(' | ');
    const doseNotes = selectedDrugIds
      .map((id) => ({ id, st: doseStatuses[id] }))
      .filter((x) => x.st && (x.st.level === 'rever' || x.st.level === 'conferir'))
      .map((x) => `${DRUGS[x.id]?.name}: ${x.st!.label}. ${x.st!.detail}`);
    const sugestaoStr = [...currentFindings.map((f) => f.text), ...doseNotes].join('\n\n');
    const severidade = currentFindings.length ? currentFindings[0].severity : 'informativo';
    const medicamentos = selectedDrugIds
      .map((id) => {
        const name = DRUGS[id]?.name;
        if (!name) return null;
        const p = prescriptions[id];
        if (!p || p.dose === null || p.intervalH === null) return name;
        const freq = p.intervalH === 0 ? 'infusão contínua' : `${p.intervalH}/${p.intervalH}h`;
        return `${name} ${p.dose} ${p.unit} ${freq}`;
      })
      .filter((m): m is string => Boolean(m));

    const newEntry: EvolucaoEntry = {
      id: `${Date.now()}`,
      ts: Date.now(),
      origin: currentFindings.length ? 'auto' : 'manual',
      achado: achadoStr,
      sugestao: sugestaoStr,
      medicamentos,
      conduta: conduta.trim(),
      observacao: observacao.trim(),
      severidade,
      iniciais: patientCtx.pacienteIniciais.trim(),
      contexto: [
        patientCtx.emVM ? 'VM' : '',
        patientCtx.emNPT ? 'NPT' : '',
        patientCtx.dialise ? `Diálise: ${patientCtx.dialise.toUpperCase()}` : '',
        patientCtx.gestacaoLactacao || '',
        patientCtx.indications.length
          ? `Indicação: ${patientCtx.indications.map((k) => INDICATIONS[k]?.name || k).join(', ')}`
          : '',
        patientCtx.creatininaInstavel ? 'Creatinina instável' : '',
        patientCtx.ctxNota.trim(),
      ]
        .filter(Boolean)
        .join(' · '),
      idade: patientCtx.idade ?? '',
      clcr: patientCtx.clcr ?? '',
    };

    const res = await crivoFirestore.addEvolucao(
      patientCtx.setorId,
      setorNome,
      patientCtx.leito,
      newEntry
    );
    setEvolutionEntries((prev) => [...prev, res.entry]);

    if (res.cloud) {
      setSyncError(null);
      showToast('Evolução clínica registrada com sucesso.');
    } else if (isDemoUser(user)) {
      setSyncError('modo demonstração');
      showToast('Evolução salva neste navegador (modo demonstração).');
    } else {
      setSyncError(`não sincronizou: ${crivoFirestore.lastError || 'falha de comunicação'}`);
      showToast('Salva só neste navegador. Não chegou ao servidor.');
    }
  };

  // Encerrar leito / Alta do paciente
  const handleEncerrarLeito = async () => {
    if (!patientCtx.setorId || !patientCtx.leito) return;
    if (
      !confirm(
        `Encerrar este leito (${patientCtx.leito})? O histórico atual fica arquivado e o próximo paciente nesse leito começará com a evolução zerada.`
      )
    ) {
      return;
    }

    const ok = await crivoFirestore.encerrarLeito(patientCtx.setorId, patientCtx.leito);
    if (ok) {
      showToast(`Leito ${patientCtx.leito} encerrado. Pronto para o próximo paciente.`);
      setPatientCtx((prev) => ({
        ...prev,
        leito: '',
        pacienteIniciais: '',
      }));
      setEvolutionEntries([]);
    } else {
      showToast(`Erro ao encerrar: ${crivoFirestore.lastError}`);
    }
  };

  // Limpar formulário de triagem
  const handleClearForm = () => {
    if (
      selectedDrugIds.length > 0 &&
      !confirm('Deseja limpar todos os dados do paciente e medicamentos da prescrição?')
    ) {
      return;
    }
    setPatientCtx(initialPatientCtx);
    setSelectedDrugIds([]);
    setDrugRoutes({});
    setPrescriptions({});
    setEvolutionEntries([]);
    showToast('Formulário de triagem reiniciado.');
  };

  // Open bed directly from sector audit view
  const handleOpenBedInTriage = (setorId: string, leito: string, initials?: string) => {
    setPatientCtx((prev) => ({
      ...prev,
      setorId,
      leito,
      pacienteIniciais: initials || prev.pacienteIniciais,
    }));
    setActiveTab('triagem');
    showToast(`Carregado: ${leito}`);
  };

  // If in Landing mode or unauthenticated, render the Landing Page
  if (viewMode === 'landing' || !user) {
    return (
      <div className="min-h-screen">
        <LandingPage
          onEnterApp={async (customUser) => {
            const activeUser = customUser || user;
            if (!activeUser) {
              showToast('Cadastre-se ou entre com seu e-mail e senha.');
              return;
            }
            clinicalAuth.setActiveSession(activeUser);
            setUser(activeUser);
            setViewMode('app');
            await refreshSetores(activeUser);

            if (isDemoUser(activeUser)) {
              setPatientCtx(initialPatientCtx);
              setSelectedDrugIds([]);
              setEvolutionEntries([]);
              showToast('Modo Demonstração ativado. Informe um paciente fictício para testar.');
            } else {
              setPatientCtx(initialPatientCtx);
              setEvolutionEntries([]);
              showToast(`Ambiente Clínico ativado: ${activeUser.email || 'Profissional'}`);
            }
          }}
        />

        <DrugCatalogModal
          isOpen={isCatalogModalOpen}
          onClose={() => setIsCatalogModalOpen(false)}
          selectedDrugIds={selectedDrugIds}
          onAddDrug={handleAddDrug}
        />

        <LogoCustomizerModal
          isOpen={isLogoCustomizerOpen}
          onClose={() => setIsLogoCustomizerOpen(false)}
        />

        {toastMessage && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-lg shadow-xl border border-slate-700 text-xs font-mono font-medium animate-fade-in flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    );
  }

  // Otherwise, render the Clinical Workspace ("Engineering")
  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900 font-sans w-full max-w-full overflow-x-clip">
      {/* App Header */}
      <Header
        user={user}
        currentSetor={currentSetorObj}
        currentLeito={patientCtx.leito}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onLogout={async () => {
          await clinicalAuth.logout();
          setUser(null);
          setSetores([]);
          setPatientCtx(initialPatientCtx);
          setEvolutionEntries([]);
          setActiveTab('triagem');
          setViewMode('landing');
          showToast('Sessão encerrada.');
        }}
        onOpenCatalog={() => setIsCatalogModalOpen(true)}
        onOpenReferences={() => setIsReferencesModalOpen(true)}
        isSyncing={isSyncing}
      />

      {/* Aviso: e-mail ainda não verificado (necessário para setores compartilhados) */}
      {user && !isDemoUser(user) && !emailVerified && (
        <div className="bg-amber-50 text-amber-900 text-xs px-3 sm:px-6 py-2 border-b border-amber-200 flex flex-wrap items-center justify-between gap-2">
          <span>
            Verifique seu e-mail para acessar setores compartilhados com você. Enviamos uma mensagem
            para <strong>{user.email}</strong>.
          </span>
          <span className="flex items-center gap-2">
            <button
              type="button"
              className="px-2 py-1 rounded border border-amber-300 bg-white hover:bg-amber-100 cursor-pointer"
              onClick={async () => {
                const r = await clinicalAuth.resendVerification();
                showToast(r.ok ? 'E-mail de verificação reenviado.' : r.error || 'Não foi possível reenviar.');
              }}
            >
              Reenviar e-mail
            </button>
            <button
              type="button"
              className="px-2 py-1 rounded border border-amber-300 bg-white hover:bg-amber-100 cursor-pointer"
              onClick={async () => {
                const ok = await clinicalAuth.refreshVerification();
                setEmailVerified(ok);
                if (ok) {
                  await refreshSetores();
                  showToast('E-mail verificado.');
                } else {
                  showToast('Ainda não consta como verificado.');
                }
              }}
            >
              Já verifiquei
            </button>
          </span>
        </div>
      )}

      {/* Banner de Demonstração */}
      {isDemoUser(user) && (
        <div className="bg-gradient-to-r from-teal-900 via-slate-900 to-indigo-950 text-white text-xs px-3 sm:px-6 py-2 border-b border-teal-500/30 shadow-xs flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="p-1 bg-teal-500/20 text-teal-300 rounded-md shrink-0">
              <Sparkles className="w-3.5 h-3.5" />
            </span>
            <span className="text-[11px] sm:text-xs">
              <strong className="text-teal-300 font-semibold">Modo Demonstração Ativo:</strong> Use apenas dados fictícios. Nada é enviado à nuvem: os dados ficam só neste navegador.
            </span>
          </div>
          <div className="flex items-center gap-3 text-[11px] font-mono">
            <button
              type="button"
              onClick={handleClearForm}
              className="text-teal-300 hover:text-white underline cursor-pointer"
              title="Limpar campos para testar outro paciente"
            >
              Limpar / Novo Paciente
            </button>
            <span className="text-slate-600">|</span>
            <button
              type="button"
              onClick={async () => {
                await clinicalAuth.logout();
                setUser(null);
                setSetores([]);
                setPatientCtx(initialPatientCtx);
                setEvolutionEntries([]);
                setActiveTab('triagem');
                setViewMode('landing');
              }}
              className="text-slate-400 hover:text-rose-300 cursor-pointer"
            >
              Sair
            </button>
          </div>
        </div>
      )}

      {/* Navigation Tabs Bar */}
      <nav className="bg-[#0B1F3A] border-b border-slate-800 text-slate-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 flex gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => setActiveTab('triagem')}
            className={`py-3 px-4 text-xs font-mono font-bold tracking-wide border-b-2 whitespace-nowrap transition cursor-pointer flex items-center gap-2 ${
              activeTab === 'triagem'
                ? 'border-teal-400 text-white bg-slate-800/60'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
            }`}
          >
            <Activity className="w-4 h-4 text-teal-400" />
            <span>Triagem e Evolução</span>
            {currentFindings.length > 0 && (
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('consulta')}
            className={`py-3 px-4 text-xs font-mono font-bold tracking-wide border-b-2 whitespace-nowrap transition cursor-pointer flex items-center gap-2 ${
              activeTab === 'consulta'
                ? 'border-teal-400 text-white bg-slate-800/60'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
            }`}
          >
            <ClipboardList className="w-4 h-4 text-teal-400" />
            <span>Consulta por Setor</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('setores')}
            className={`py-3 px-4 text-xs font-mono font-bold tracking-wide border-b-2 whitespace-nowrap transition cursor-pointer flex items-center gap-2 ${
              activeTab === 'setores'
                ? 'border-teal-400 text-white bg-slate-800/60'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
            }`}
          >
            <Layers className="w-4 h-4 text-teal-400" />
            <span>Gerenciar Setores ({setores.length})</span>
          </button>
        </div>
      </nav>

      {/* Main Content Area - max-w-[720px] to match original screenshot proportions */}
      <main className="flex-1 max-w-[720px] lg:max-w-6xl w-full mx-auto px-4 py-6">
        {/* TAB 1: TRIAGEM E EVOLUÇÃO */}
        {activeTab === 'triagem' && (
          <div className="space-y-4">
            {/* Resumo fixo: alertas críticos e doses a rever antes de qualquer rolagem */}
            <AlertSummary
              findings={currentFindings}
              doseStatuses={doseStatuses}
              hasDrugs={selectedDrugIds.length > 0}
            />

            <div className="space-y-4 lg:space-y-0 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-4 lg:items-start">
              <div className="space-y-4">
            {/* Card 1: Contexto e Setor */}
            <PatientContextForm
              ctx={patientCtx}
              setores={setores}
              onChange={(updated) => setPatientCtx((prev) => ({ ...prev, ...updated }))}
              onNavigateToSetoresTab={() => setActiveTab('setores')}
            />

            {/* Card 2: Medicamentos da Prescrição */}
            <DrugSelector
              selectedDrugIds={selectedDrugIds}
              drugRoutes={drugRoutes}
              currentFindings={currentFindings}
              patientCtx={patientCtx}
              onAddDrug={handleAddDrug}
              onRemoveDrug={handleRemoveDrug}
              onClearAll={handleClearAllDrugs}
              onRouteChange={handleRouteChange}
              prescriptions={prescriptions}
              doseStatuses={doseStatuses}
              onPrescriptionChange={handlePrescriptionChange}
            />

            {/* Cards dos Medicamentos com Ajuste Renal / Posologias */}
            <DrugDetailsList
              selectedDrugIds={selectedDrugIds}
              drugRoutes={drugRoutes}
              patientCtx={patientCtx}
              onRouteChange={handleRouteChange}
              doseStatuses={doseStatuses}
              prescriptions={prescriptions}
              onPrescriptionChange={handlePrescriptionChange}
              onRemoveDrug={handleRemoveDrug}
            />
              </div>

              <div className="space-y-4 lg:sticky lg:top-[7.5rem] lg:max-h-[calc(100vh-8.5rem)] lg:overflow-y-auto">
            {/* Alertas de Segurança & Interações (Após os cards dos medicamentos) */}
            <SafetyAlerts
              findings={currentFindings}
              hasDrugs={selectedDrugIds.length > 0}
            />

            {/* Checklist Clínico: Separado dos alertas, só aparece se enoxaparina, omeprazol/pantoprazol ou corticosteroides forem selecionados */}
            <ChecklistClinico
              selectedDrugIds={selectedDrugIds}
              patientCtx={patientCtx}
            />
              </div>
            </div>

            {/* Clear Form Button from Screenshot 1 */}
            <button
              type="button"
              onClick={handleClearForm}
              className="w-full py-2.5 bg-white border border-[#D9E2EC] hover:bg-slate-50 text-[#627D98] hover:text-slate-800 text-xs font-mono font-bold rounded-lg transition text-center shadow-xs cursor-pointer"
            >
              Limpar formulário
            </button>

            {/* Card 4: Patient Evolution Timeline (Screenshot 1) */}
            <PatientEvolutionTimeline
              entries={evolutionEntries}
              patientCtx={patientCtx}
              onRegister={handleRegisterEvolution}
              onEncerrarLeito={handleEncerrarLeito}
              onRefresh={async () => {
                if (!patientCtx.setorId || !patientCtx.leito) return;
                setIsLoadingEvolution(true);
                const entries = await crivoFirestore.getEvolucoes(
                  patientCtx.setorId,
                  patientCtx.leito
                );
                setEvolutionEntries(entries);
                setIsLoadingEvolution(false);
                showToast('Histórico atualizado.');
              }}
              isLoading={isLoadingEvolution}
              syncError={isDemoUser(user) ? 'modo demonstração' : syncError}
            />
          </div>
        )}

        {/* TAB 2: CONSULTA POR SETOR */}
        {activeTab === 'consulta' && (
          <SectorAuditView
            setores={setores}
            selectedSetorId={patientCtx.setorId}
            onSelectSetorId={(id) => setPatientCtx((prev) => ({ ...prev, setorId: id }))}
            onOpenBedInTriage={handleOpenBedInTriage}
            onShowToast={showToast}
          />
        )}

        {/* TAB 3: GERENCIAR SETORES */}
        {activeTab === 'setores' && (
          <SectorManagerView
            user={user}
            setores={setores}
            onRefreshSetores={refreshSetores}
            onShowToast={showToast}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-4 mt-auto w-full overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2 font-mono text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5 sm:gap-2">
            <span className="font-bold text-slate-800">CRIVO v2.4</span>
            <span className="hidden xs:inline">•</span>
            <span>Suporte à Decisão Clínica & Farmacoterapia</span>
          </div>
          <div className="text-[10px] sm:text-[11px] text-slate-400 break-words max-w-full">
            Fórmula Cockcroft-Gault • Bulas Oficiais ANVISA • Diretrizes Terapia Nutricional
          </div>
        </div>
      </footer>

      {/* Modals */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={() => {
          showToast('Login efetuado com sucesso.');
          refreshSetores();
        }}
      />

      <ReferencesModal
        isOpen={isReferencesModalOpen}
        onClose={() => setIsReferencesModalOpen(false)}
      />

      <DrugCatalogModal
        isOpen={isCatalogModalOpen}
        onClose={() => setIsCatalogModalOpen(false)}
        selectedDrugIds={selectedDrugIds}
        onAddDrug={handleAddDrug}
      />

      <LogoCustomizerModal
        isOpen={isLogoCustomizerOpen}
        onClose={() => setIsLogoCustomizerOpen(false)}
      />

      {/* Global Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-lg shadow-xl border border-slate-700 text-xs font-mono font-medium animate-fade-in flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

