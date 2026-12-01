export type SeverityLevel = 'critico' | 'atencao' | 'informativo';

export type AdminRoute = 'IV' | 'VO' | 'SNE' | 'SC' | 'IM' | 'INAL';

export interface RenalRange {
  min: number;
  max: number;
  dose: string;
  note?: string;
}

export interface DialysisDose {
  hd?: string;
  cvvh?: string;
  cvvhd?: string;
  cvvhdf?: string;
  [key: string]: string | undefined;
}

export interface MaxDose {
  value: string;
  note?: string;
}

export interface Drug {
  name: string;
  brandName?: string; // Nome comercial de referência (ex: "Ziagenavir®", "Meronem®", "Unasyn®", "Hidantal®")
  manufacturer?: string; // Empresa / Laboratório detentor (ex: "GlaxoSmithKline", "Pfizer", "Sanofi", "Teuto")
  referenceType?: 'referencia' | 'generico_padrao'; // Medicamento de referência ou genérico de referência técnica
  bulaSlug?: string; // Slug para busca e link direto no bula.com.br (ex: "ziagenavir")
  bulaUrl?: string; // URL direta personalizada para a bula oficial ou portal oficial (quando diferente de bula.com.br)
  bulaLabel?: string; // Rótulo do botão de bula (ex: 'Bula Oficial SUS', 'Bula.com.br')
  anvisaRecord?: string; // Número do registro ou referência de consulta ANVISA
  anvisaSearchQuery?: string; // Termo de busca no portal ANVISA
  tags: string[];
  renal?: RenalRange[];
  requiresRenalAdjustment?: boolean;
  dialysis?: string | DialysisDose;
  effects?: string[];
  monitor?: string[];
  food?: string[];
  maxDose?: MaxDose;
  availableRoutes?: AdminRoute[];
  defaultRoute?: AdminRoute;
  routeNotes?: Partial<Record<AdminRoute, string>>;
  nptIncompatibility?: { incompatible: boolean; reason: string };
  mechanism?: string;
  pharmacologicalClass?: string;
}

export interface ClinicalFinding {
  key: string;
  severity: SeverityLevel;
  drugs: string;
  text: string;
  ctxNote?: string;
  ctxIndication?: string;
  route?: AdminRoute;
  findingCategory?: 'interacao' | 'renal' | 'dialise' | 'idade' | 'via' | 'npt' | 'monitorizacao';
}

export type PesoRef = 'real' | 'ideal' | 'ajustado';

export interface PatientContext {
  setorId: string;
  leito: string;
  pacienteIniciais: string;
  idade: number | null;
  peso: number | null;
  sexo: 'm' | 'f' | '';
  creatinina: number | null;
  clcr: number | null;
  clcrManual: boolean;
  altura?: number | null;
  pesoRef?: PesoRef;
  creatininaInstavel?: boolean;
  emVM: boolean;
  ventilacaoMecanica?: boolean;
  emNPT?: boolean;
  gestacaoLactacao: '' | 'gestante' | 'lactante';
  dialise: '' | 'hd' | 'cvvh' | 'cvvhd' | 'cvvhdf';
  ctxNota: string;
  indications: string[];
}

export interface EvolucaoEntry {
  id: string;
  ts: number;
  origin: 'auto' | 'manual';
  achado: string;
  sugestao: string;
  medicamentos: string[];
  conduta: string;
  observacao: string;
  severidade: SeverityLevel;
  iniciais: string;
  idade?: string | number;
  clcr?: string | number;
  /** Quem registrou a evolução (preenchido nas evoluções novas). */
  autorUid?: string;
  autorEmail?: string;
  autorNome?: string;
  /** Resumo do contexto clínico informado no momento do registro. */
  contexto?: string;
}

export interface SetorHospital {
  id: string;
  nome: string;
  ownerUid: string;
  ownerEmail: string;
  membros: string[];
  membrosEmails: string[];
  souDono: boolean;
}

export interface LeitoDocData {
  setorId: string;
  setorNome?: string;
  leito: string;
  entries: EvolucaoEntry[];
  encerrado?: boolean;
  encerradoEm?: number;
  ownerUid?: string;
  ownerEmail?: string;
}

export interface ClinicalUser {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL?: string | null;
}

export type DoseUnit = 'mg' | 'g' | 'mcg' | 'UI';

/** Dose e frequência prescritas para um fármaco. intervalH = 0 indica infusão contínua. */
export interface PrescriptionEntry {
  dose: number | null;
  unit: DoseUnit;
  intervalH: number | null;
}

export type DoseStatusLevel = 'rever' | 'conferir' | 'conforme' | 'sem_comparacao';

export interface DoseStatus {
  level: DoseStatusLevel;
  label: string;
  detail: string;
}
