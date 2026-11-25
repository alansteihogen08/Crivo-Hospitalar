export interface DrugReferenceInfo {
  brandName: string; // Nome comercial de referência ou padrão hospitalar
  manufacturer: string; // Empresa detentora do registro / Laboratório farmacêutico
  referenceType: 'referencia' | 'generico_padrao'; // Medicamento de referência ou genérico padrão
  bulaSlug: string; // Slug para busca e link no bula.com.br
  bulaUrl?: string; // URL direta personalizada para a bula oficial (ex: PCDT SUS, ANVISA)
  bulaLabel?: string; // Rótulo do botão quando o link for específico (ex: 'Bula Oficial SUS', 'Guia Clínico MS')
  anvisaSearchQuery: string; // Termo de busca no portal oficial da ANVISA
  anvisaRegNumber?: string; // Registro ANVISA padrão
}

export const DRUG_REFERENCES: Record<string, DrugReferenceInfo> = {
  meropenem: {
    brandName: 'Meronem®',
    manufacturer: 'Pfizer / AstraZeneca',
    referenceType: 'referencia',
    bulaSlug: 'meropenem',
    bulaUrl: 'https://www.bulas.med.br/bula/meronem-iv',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Meronem',
    anvisaRegNumber: '1.2110.0150'
  },
  ertapenem: {
    brandName: 'Invanz®',
    manufacturer: 'Merck Sharp & Dohme (MSD)',
    referenceType: 'referencia',
    bulaSlug: 'invanz',
    bulaUrl: 'https://www.bulas.med.br/bula/invanz',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Invanz',
    anvisaRegNumber: '1.0029.0175'
  },
  linezolida: {
    brandName: 'Zyvox®',
    manufacturer: 'Pfizer',
    referenceType: 'referencia',
    bulaSlug: 'zyvox',
    bulaUrl: 'https://www.bulas.med.br/bula/zyvox-comprimido',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Zyvox',
    anvisaRegNumber: '1.0216.0121'
  },
  vancomicina: {
    brandName: 'Vancocina®',
    manufacturer: 'Eli Lilly / Laboratório Teuto',
    referenceType: 'referencia',
    bulaSlug: 'cloridrato-de-vancomicina',
    bulaUrl: 'https://www.bulas.med.br/bula/vancocina-cp',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Vancocina',
    anvisaRegNumber: '1.0070.1118'
  },
  polimixina_b: {
    brandName: 'Polixin® (Genérico Teuto / Eurofarma)',
    manufacturer: 'Eurofarma / Laboratório Teuto',
    referenceType: 'generico_padrao',
    bulaSlug: 'sulfato-de-polimixina-b',
    bulaUrl: 'https://www.bulas.med.br/bula/sulfato-de-polimixina-b-injetavel-500-000-ui',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Polimixina B',
    anvisaRegNumber: '1.0043.0766'
  },
  amicacina: {
    brandName: 'Novamin® (Genérico Teuto)',
    manufacturer: 'Bristol-Myers Squibb / Laboratório Teuto',
    referenceType: 'referencia',
    bulaSlug: 'sulfato-de-amicacina',
    bulaUrl: 'https://www.bulas.med.br/bula/sulfato-de-amicacina-injetavel-250-mg-ml',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Novamin',
    anvisaRegNumber: '1.0370.0463'
  },
  fenitoina: {
    brandName: 'Hidantal® (Genérico Teuto)',
    manufacturer: 'Sanofi Medley / Laboratório Teuto',
    referenceType: 'referencia',
    bulaSlug: 'fenitoina',
    bulaUrl: 'https://www.bulas.med.br/bula/hidantal-injetavel',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Hidantal',
    anvisaRegNumber: '1.1300.0270'
  },
  midazolam: {
    brandName: 'Dormonid®',
    manufacturer: 'Roche',
    referenceType: 'referencia',
    bulaSlug: 'maleato-de-midazolam',
    bulaUrl: 'https://www.bulas.med.br/bula/dormonid-injetavel-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Dormonid',
    anvisaRegNumber: '1.0100.0075'
  },
  diazepam: {
    brandName: 'Valium®',
    manufacturer: 'Roche',
    referenceType: 'referencia',
    bulaSlug: 'valium',
    bulaUrl: 'https://www.bulas.med.br/bula/valium-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Valium',
    anvisaRegNumber: '1.0100.0080'
  },
  metoclopramida: {
    brandName: 'Plasil®',
    manufacturer: 'Sanofi Medley',
    referenceType: 'referencia',
    bulaSlug: 'plasil',
    bulaUrl: 'https://www.bulas.med.br/bula/plasil-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Plasil',
    anvisaRegNumber: '1.1300.0245'
  },
  bromoprida: {
    brandName: 'Digesan® (Genérico EMS / Teuto)',
    manufacturer: 'Sanofi / Aché / Laboratório Teuto',
    referenceType: 'referencia',
    bulaSlug: 'digesan',
    bulaUrl: 'https://www.bulas.med.br/bula/digesan-capsula',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Digesan',
    anvisaRegNumber: '1.0573.0305'
  },
  domperidona: {
    brandName: 'Motilium®',
    manufacturer: 'Janssen-Cilag Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'motilium',
    bulaUrl: 'https://www.bulas.med.br/bula/domperidona-comprimido-10-mg-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Motilium',
    anvisaRegNumber: '1.1236.0022'
  },
  rifampicina: {
    brandName: 'Rifaldin®',
    manufacturer: 'Sanofi Medley',
    referenceType: 'referencia',
    bulaSlug: 'rifaldin',
    bulaUrl: 'https://www.bulas.med.br/bula/rifaldin',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Rifaldin',
    anvisaRegNumber: '1.1300.0210'
  },
  anfotericina_b: {
    brandName: 'Fungizon®',
    manufacturer: 'Bristol-Myers Squibb',
    referenceType: 'referencia',
    bulaSlug: 'anfotericina-b',
    bulaUrl: 'https://www.bulas.med.br/bula/ambisome',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Fungizon',
    anvisaRegNumber: '1.0180.0125'
  },
  anfotericina_desoxicolato: {
    brandName: 'Fungizon® (Anfotericina B Cristália)',
    manufacturer: 'Bristol-Myers Squibb / Cristália',
    referenceType: 'referencia',
    bulaSlug: 'anfotericina-b',
    bulaUrl: 'https://www.bulas.med.br/bula/anforicin-b',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Fungizon',
    anvisaRegNumber: '1.0298.0120'
  },
  anfotericina_complexo_lipidico: {
    brandName: 'Abelcet®',
    manufacturer: 'United Medical / Teva',
    referenceType: 'referencia',
    bulaSlug: 'abelcet',
    bulaUrl: 'https://www.bulas.med.br/bula/abelcet-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Abelcet',
    anvisaRegNumber: '1.2568.0142'
  },
  fluconazol: {
    brandName: 'Zoltec®',
    manufacturer: 'Pfizer',
    referenceType: 'referencia',
    bulaSlug: 'zoltec',
    bulaUrl: 'https://www.bulas.med.br/bula/zoltec-150-mg',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Zoltec',
    anvisaRegNumber: '1.0216.0068'
  },
  itraconazol: {
    brandName: 'Sporanox®',
    manufacturer: 'Janssen-Cilag Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'sporanox',
    bulaUrl: 'https://www.bulas.med.br/bula/sporanox',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Sporanox',
    anvisaRegNumber: '1.1236.3312'
  },
  voriconazol: {
    brandName: 'Vfend®',
    manufacturer: 'Pfizer',
    referenceType: 'referencia',
    bulaSlug: 'vfend',
    bulaUrl: 'https://www.bulas.med.br/bula/vfend',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Vfend',
    anvisaRegNumber: '1.0216.0128'
  },
  cetoconazol: {
    brandName: 'Nizoral®',
    manufacturer: 'Janssen-Cilag Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'nizoral',
    bulaUrl: 'https://www.bulas.med.br/bula/cetoconazol-comprimido-200-mg',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Nizoral',
    anvisaRegNumber: '1.1236.3330'
  },
  micafungina: {
    brandName: 'Mycamine®',
    manufacturer: 'Astellas Farma Brasil',
    referenceType: 'referencia',
    bulaSlug: 'mycamine',
    bulaUrl: 'https://www.bulas.med.br/bula/mycamine-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Mycamine',
    anvisaRegNumber: '1.7759.0003'
  },
  flucitosina: {
    brandName: 'Ancotil® / Flucitosina (SUS)',
    manufacturer: 'Meda Pharma / Ministério da Saúde (SUS)',
    referenceType: 'referencia',
    bulaSlug: 'flucitosina',
    bulaUrl: 'https://bula.com.br/buscar?termo=Flucitosina',
    bulaLabel: 'Bula Online (bula.com.br)',
    anvisaSearchQuery: 'Flucitosina',
    anvisaRegNumber: 'Portaria SCTIE/MS nº 21/2021'
  },
  gentamicina: {
    brandName: 'Garamicina®',
    manufacturer: 'Schering-Plough / Mantecorp',
    referenceType: 'referencia',
    bulaSlug: 'sulfato-de-gentamicina',
    bulaUrl: 'https://www.bulas.med.br/bula/gentamicina-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Garamicina',
    anvisaRegNumber: '1.0093.0033'
  },
  cefepima: {
    brandName: 'Maxcef®',
    manufacturer: 'Bristol-Myers Squibb',
    referenceType: 'referencia',
    bulaSlug: 'maxcef',
    bulaUrl: 'https://www.bulas.med.br/bula/cloridrato-de-cefepima-injetavel-1-g-e-2-g',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Maxcef',
    anvisaRegNumber: '1.0180.0381'
  },
  ceftriaxona: {
    brandName: 'Rocefin®',
    manufacturer: 'Roche',
    referenceType: 'referencia',
    bulaSlug: 'ceftriaxona',
    bulaUrl: 'https://www.bulas.med.br/bula/rocefin-intravenosa',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Rocefin',
    anvisaRegNumber: '1.0100.0078'
  },
  cefazolina: {
    brandName: 'Kefazol®',
    manufacturer: 'ABL (Antibióticos do Brasil)',
    referenceType: 'referencia',
    bulaSlug: 'kefazol',
    bulaUrl: 'https://www.bulas.med.br/bula/kefazol-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Kefazol',
    anvisaRegNumber: '1.0430.0004'
  },
  ceftazidima_avibactam: {
    brandName: 'Zavicefta®',
    manufacturer: 'Pfizer',
    referenceType: 'referencia',
    bulaSlug: 'ceftazidima',
    bulaUrl: 'https://www.bulas.med.br/bula/torgena-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Zavicefta',
    anvisaRegNumber: '1.2110.0468'
  },
  aztreonam: {
    brandName: 'Azactam®',
    manufacturer: 'Bristol-Myers Squibb',
    referenceType: 'referencia',
    bulaSlug: 'aztreonam',
    bulaUrl: 'https://www.bulas.med.br/bula/aztreonam-injetavel-1-g',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Azactam',
    anvisaRegNumber: '1.0180.0152'
  },
  ceftazidima: {
    brandName: 'Fortaz®',
    manufacturer: 'GlaxoSmithKline (GSK)',
    referenceType: 'referencia',
    bulaSlug: 'fortaz',
    bulaUrl: 'https://www.bulas.med.br/bula/fortaz',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Fortaz',
    anvisaRegNumber: '1.0107.0116'
  },
  ampicilina_sulbactam: {
    brandName: 'Unasyn®',
    manufacturer: 'Pfizer',
    referenceType: 'referencia',
    bulaSlug: 'unasyn',
    bulaUrl: 'https://www.bulas.med.br/bula/unasyn-po-para-solucao-injetavel',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Unasyn',
    anvisaRegNumber: '1.0216.0024'
  },
  amoxicilina_clavulanato: {
    brandName: 'Clavulin®',
    manufacturer: 'GlaxoSmithKline (GSK)',
    referenceType: 'referencia',
    bulaSlug: 'clavulin',
    bulaUrl: 'https://www.bulas.med.br/bula/clavulin-bd-comprimido-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Clavulin',
    anvisaRegNumber: '1.0107.0076'
  },
  piperacilina_tazobactam: {
    brandName: 'Tazocin®',
    manufacturer: 'Pfizer',
    referenceType: 'referencia',
    bulaSlug: 'tazocin',
    bulaUrl: 'https://www.bulas.med.br/bula/tazocin',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Tazocin',
    anvisaRegNumber: '1.0216.0142'
  },
  levofloxacino: {
    brandName: 'Tavanic® / Levaquin®',
    manufacturer: 'Sanofi Medley',
    referenceType: 'referencia',
    bulaSlug: 'levofloxacino',
    bulaUrl: 'https://www.bulas.med.br/bula/levofloxacino-comprimidos-500-mg-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Tavanic',
    anvisaRegNumber: '1.1300.0264'
  },
  ciprofloxacino: {
    brandName: 'Cipro®',
    manufacturer: 'Bayer',
    referenceType: 'referencia',
    bulaSlug: 'cipro',
    bulaUrl: 'https://www.bulas.med.br/bula/ciprofloxacino-comprimido-500-mg-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Cipro',
    anvisaRegNumber: '1.7056.0028'
  },
  smx_tmp: {
    brandName: 'Bactrim®',
    manufacturer: 'Roche',
    referenceType: 'referencia',
    bulaSlug: 'bactrim',
    bulaUrl: 'https://www.bulas.med.br/bula/bactrim-comprimido-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Bactrim',
    anvisaRegNumber: '1.0100.0054'
  },
  metronidazol: {
    brandName: 'Flagyl®',
    manufacturer: 'Sanofi Medley',
    referenceType: 'referencia',
    bulaSlug: 'metronidazol',
    bulaUrl: 'https://www.bulas.med.br/bula/flagyl',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Flagyl',
    anvisaRegNumber: '1.1300.0255'
  },
  claritromicina: {
    brandName: 'Klaricid®',
    manufacturer: 'Abbott Laboratórios',
    referenceType: 'referencia',
    bulaSlug: 'klaricid',
    bulaUrl: 'https://www.bulas.med.br/bula/klaricid',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Klaricid',
    anvisaRegNumber: '1.0553.0201'
  },
  azitromicina: {
    brandName: 'Zitromax®',
    manufacturer: 'Pfizer',
    referenceType: 'referencia',
    bulaSlug: 'zitromax',
    bulaUrl: 'https://www.bulas.med.br/bula/zitromax',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Zitromax',
    anvisaRegNumber: '1.0216.0045'
  },
  daptomicina: {
    brandName: 'Cubicin®',
    manufacturer: 'Merck Sharp & Dohme (MSD)',
    referenceType: 'referencia',
    bulaSlug: 'cubicin',
    bulaUrl: 'https://www.bulas.med.br/bula/cubicin',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Cubicin',
    anvisaRegNumber: '1.0029.0189'
  },
  tigeciclina: {
    brandName: 'Tygacil®',
    manufacturer: 'Pfizer',
    referenceType: 'referencia',
    bulaSlug: 'tygacil',
    bulaUrl: 'https://www.bulas.med.br/bula/tygacil',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Tygacil',
    anvisaRegNumber: '1.0216.0177'
  },
  isoniazida: {
    brandName: 'Isoniazida (Padrão Oficial SUS)',
    manufacturer: 'Fiocruz / Farmanguinhos',
    referenceType: 'generico_padrao',
    bulaSlug: 'isoniazida',
    bulaUrl: 'https://www.bulas.med.br/bula/laqfa-isoniazida',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Isoniazida',
    anvisaRegNumber: '1.1063.0031'
  },
  pirazinamida: {
    brandName: 'Pirazinamida (Padrão Oficial SUS)',
    manufacturer: 'Fiocruz / Farmanguinhos',
    referenceType: 'generico_padrao',
    bulaSlug: 'pirazinamida',
    bulaUrl: 'https://www.bulas.med.br/bula/furp-pirazinamida',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Pirazinamida',
    anvisaRegNumber: '1.1063.0034'
  },
  etambutol: {
    brandName: 'Etambutol (Padrão Oficial SUS)',
    manufacturer: 'Fiocruz / Farmanguinhos',
    referenceType: 'generico_padrao',
    bulaSlug: 'etambutol',
    bulaUrl: 'https://www.bulas.med.br/bula/furp-etambutol',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Etambutol',
    anvisaRegNumber: '1.1063.0032'
  },
  carbamazepina: {
    brandName: 'Tegretol®',
    manufacturer: 'Novartis Biociências',
    referenceType: 'referencia',
    bulaSlug: 'tegretol',
    bulaUrl: 'https://www.bulas.med.br/bula/tegretol',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Tegretol',
    anvisaRegNumber: '1.0068.0084'
  },
  acido_valproico: {
    brandName: 'Depakene® / Depakote®',
    manufacturer: 'Abbott Laboratórios',
    referenceType: 'referencia',
    bulaSlug: 'depakene',
    bulaUrl: 'https://www.bulas.med.br/bula/depakote',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Depakene',
    anvisaRegNumber: '1.0553.0007'
  },
  fenobarbital: {
    brandName: 'Gardenal®',
    manufacturer: 'Sanofi Medley',
    referenceType: 'referencia',
    bulaSlug: 'gardenal',
    bulaUrl: 'https://www.bulas.med.br/bula/gardenal-comprimido',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Gardenal',
    anvisaRegNumber: '1.1300.0260'
  },
  levetiracetam: {
    brandName: 'Keppra®',
    manufacturer: 'UCB Biopharma',
    referenceType: 'referencia',
    bulaSlug: 'keppra',
    bulaUrl: 'https://www.bulas.med.br/bula/keppra-comprimido',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Keppra',
    anvisaRegNumber: '1.2310.0051'
  },
  propofol: {
    brandName: 'Diprivan®',
    manufacturer: 'Aspen Pharma',
    referenceType: 'referencia',
    bulaSlug: 'diprivan',
    bulaUrl: 'https://www.bulas.med.br/bula/diprivan',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Diprivan',
    anvisaRegNumber: '1.2904.0006'
  },
  cetamina: {
    brandName: 'Ketamin®',
    manufacturer: 'Cristália Produtos Químicos Farmacêuticos',
    referenceType: 'referencia',
    bulaSlug: 'ketamin',
    bulaUrl: 'https://www.bulas.med.br/bula/ketamin',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Ketamin',
    anvisaRegNumber: '1.0298.0082'
  },
  dexmedetomidina: {
    brandName: 'Precedex®',
    manufacturer: 'Pfizer',
    referenceType: 'referencia',
    bulaSlug: 'precedex',
    bulaUrl: 'https://www.bulas.med.br/bula/precedex-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Precedex',
    anvisaRegNumber: '1.0216.0125'
  },
  morfina: {
    brandName: 'Dimorf®',
    manufacturer: 'Cristália Produtos Químicos Farmacêuticos',
    referenceType: 'referencia',
    bulaSlug: 'dimorf',
    bulaUrl: 'https://www.bulas.med.br/bula/dimorf-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Dimorf',
    anvisaRegNumber: '1.0298.0090'
  },
  fentanil: {
    brandName: 'Fentanest®',
    manufacturer: 'Cristália Produtos Químicos Farmacêuticos',
    referenceType: 'referencia',
    bulaSlug: 'fentanest',
    bulaUrl: 'https://www.bulas.med.br/bula/fentanil',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Fentanest',
    anvisaRegNumber: '1.0298.0093'
  },
  metadona: {
    brandName: 'Metadon®',
    manufacturer: 'Cristália Produtos Químicos Farmacêuticos',
    referenceType: 'referencia',
    bulaSlug: 'metadona',
    bulaUrl: 'https://www.bulas.med.br/bula/mytedom-comprimidos',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Metadon',
    anvisaRegNumber: '1.0298.0123'
  },
  hidralazina: {
    brandName: 'Apresolina®',
    manufacturer: 'Novartis Biociências',
    referenceType: 'referencia',
    bulaSlug: 'apresolina',
    bulaUrl: 'https://www.bulas.med.br/bula/apresolina-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Apresolina',
    anvisaRegNumber: '1.0068.0016'
  },
  clonidina: {
    brandName: 'Atensina®',
    manufacturer: 'Boehringer Ingelheim',
    referenceType: 'referencia',
    bulaSlug: 'atensina',
    bulaUrl: 'https://www.bulas.med.br/bula/atensina',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Atensina',
    anvisaRegNumber: '1.0367.0078'
  },
  quetiapina: {
    brandName: 'Seroquel®',
    manufacturer: 'AstraZeneca',
    referenceType: 'referencia',
    bulaSlug: 'seroquel',
    bulaUrl: 'https://www.bulas.med.br/bula/seroquel',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Seroquel',
    anvisaRegNumber: '1.1618.0095'
  },
  haloperidol: {
    brandName: 'Haldol®',
    manufacturer: 'Janssen-Cilag Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'haldol',
    bulaUrl: 'https://www.bulas.med.br/bula/haldol-comprimido-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Haldol',
    anvisaRegNumber: '1.1236.3347'
  },
  ondansetrona: {
    brandName: 'Vonau Flash® / Zofran®',
    manufacturer: 'Biolab Sanus / GlaxoSmithKline',
    referenceType: 'referencia',
    bulaSlug: 'zofran',
    bulaUrl: 'https://www.bulas.med.br/bula/zofran',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Zofran',
    anvisaRegNumber: '1.0107.0177'
  },
  baclofeno: {
    brandName: 'Lioresal®',
    manufacturer: 'Novartis Biociências',
    referenceType: 'referencia',
    bulaSlug: 'lioresal',
    bulaUrl: 'https://www.bulas.med.br/bula/lioresal-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Lioresal',
    anvisaRegNumber: '1.0068.0039'
  },
  furosemida: {
    brandName: 'Lasix®',
    manufacturer: 'Sanofi Medley',
    referenceType: 'referencia',
    bulaSlug: 'lasix',
    bulaUrl: 'https://www.bulas.med.br/bula/lasix-comprimido-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Lasix',
    anvisaRegNumber: '1.1300.0076'
  },
  dolutegravir: {
    brandName: 'Tivicay®',
    manufacturer: 'GlaxoSmithKline (GSK)',
    referenceType: 'referencia',
    bulaSlug: 'tivicay',
    bulaUrl: 'https://www.bulas.med.br/bula/tivicay',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Tivicay',
    anvisaRegNumber: '1.0107.0315'
  },
  abacavir: {
    brandName: 'Ziagenavir®',
    manufacturer: 'GlaxoSmithKline (GSK)',
    referenceType: 'referencia',
    bulaSlug: 'ziagenavir',
    bulaUrl: 'https://www.bulas.med.br/bula/ziagenavir-comprimido',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Ziagenavir',
    anvisaRegNumber: '1.0107.0229'
  },
  zidovudina: {
    brandName: 'Retrovir®',
    manufacturer: 'GlaxoSmithKline (GSK)',
    referenceType: 'referencia',
    bulaSlug: 'zidovudina',
    bulaUrl: 'https://www.bulas.med.br/bula/farmanguinhos-zidovudina',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Retrovir',
    anvisaRegNumber: '1.0107.0108'
  },
  efavirenz: {
    brandName: 'Stocrin®',
    manufacturer: 'Merck Sharp & Dohme (MSD)',
    referenceType: 'referencia',
    bulaSlug: 'stocrin',
    bulaUrl: 'https://www.bulas.med.br/bula/efavirenz-comprimido-600-mg',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Stocrin',
    anvisaRegNumber: '1.0029.0019'
  },
  nevirapina: {
    brandName: 'Viramune®',
    manufacturer: 'Boehringer Ingelheim',
    referenceType: 'referencia',
    bulaSlug: 'viramune',
    bulaUrl: 'https://bula.com.br/viramune',
    bulaLabel: 'Bula Online (bula.com.br)',
    anvisaSearchQuery: 'Viramune',
    anvisaRegNumber: '1.0367.0112'
  },
  atazanavir: {
    brandName: 'Reyataz®',
    manufacturer: 'Bristol-Myers Squibb',
    referenceType: 'referencia',
    bulaSlug: 'reyataz',
    bulaUrl: 'https://www.bulas.med.br/bula/sulfato-de-atazanavir-capsula-200-mg-e-300-mg',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Reyataz',
    anvisaRegNumber: '1.0180.0388'
  },
  darunavir: {
    brandName: 'Prezista®',
    manufacturer: 'Janssen-Cilag Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'prezista',
    bulaUrl: 'https://www.bulas.med.br/bula/prezista',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Prezista',
    anvisaRegNumber: '1.1236.3382'
  },
  ritonavir: {
    brandName: 'Norvir®',
    manufacturer: 'AbbVie Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'norvir',
    bulaUrl: 'https://www.bulas.med.br/bula/norvir-comprimido',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Norvir',
    anvisaRegNumber: '1.9860.0006'
  },
  lopinavir_ritonavir: {
    brandName: 'Kaletra®',
    manufacturer: 'AbbVie Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'kaletra',
    bulaUrl: 'https://www.bulas.med.br/bula/kaletra-comprimido',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Kaletra',
    anvisaRegNumber: '1.9860.0007'
  },
  aciclovir: {
    brandName: 'Zovirax®',
    manufacturer: 'GlaxoSmithKline (GSK)',
    referenceType: 'referencia',
    bulaSlug: 'aciclovir',
    bulaUrl: 'https://www.bulas.med.br/bula/aciclovir-comprimido-200-mg-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Aciclovir',
    anvisaRegNumber: '1.0107.0101'
  },
  tenofovir: {
    brandName: 'Viread®',
    manufacturer: 'Gilead Sciences Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'viread',
    bulaUrl: 'https://www.bulas.med.br/bula/viread',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Viread',
    anvisaRegNumber: '1.0929.0003'
  },
  lamivudina: {
    brandName: 'Epivir®',
    manufacturer: 'GlaxoSmithKline (GSK)',
    referenceType: 'referencia',
    bulaSlug: 'lamivudina',
    bulaUrl: 'https://www.bulas.med.br/bula/epivir',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Epivir',
    anvisaRegNumber: '1.0107.0142'
  },
  noradrenalina: {
    brandName: 'Levophed® / Hyponor®',
    manufacturer: 'Pfizer / Hypofarma',
    referenceType: 'referencia',
    bulaSlug: 'hemitartarato-de-norepinefrina',
    bulaUrl: 'https://www.bulas.med.br/bula/hyponor',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Levophed',
    anvisaRegNumber: '1.0216.0089'
  },
  amiodarona: {
    brandName: 'Ancoron®',
    manufacturer: 'Libbs Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'ancoron',
    bulaUrl: 'https://www.bulas.med.br/bula/ancoron-comprimido',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Ancoron',
    anvisaRegNumber: '1.0033.0039'
  },
  nitroprussiato: {
    brandName: 'Nipride®',
    manufacturer: 'Biolab Sanus Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'nipride',
    bulaUrl: 'https://www.bulas.med.br/bula/nitroprus',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Nipride',
    anvisaRegNumber: '1.0974.0116'
  },
  nitroglicerina: {
    brandName: 'Tridil®',
    manufacturer: 'Cristália Produtos Químicos Farmacêuticos',
    referenceType: 'referencia',
    bulaSlug: 'tridil',
    bulaUrl: 'https://www.bulas.med.br/bula/tridil',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Tridil',
    anvisaRegNumber: '1.0298.0080'
  },
  enoxaparina: {
    brandName: 'Clexane®',
    manufacturer: 'Sanofi Medley',
    referenceType: 'referencia',
    bulaSlug: 'clexane',
    bulaUrl: 'https://www.bulas.med.br/bula/clexane-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Clexane',
    anvisaRegNumber: '1.1300.0276'
  },
  rivaroxabana: {
    brandName: 'Xarelto®',
    manufacturer: 'Bayer',
    referenceType: 'referencia',
    bulaSlug: 'xarelto',
    bulaUrl: 'https://www.bulas.med.br/bula/xarelto-10-mg-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Xarelto',
    anvisaRegNumber: '1.7056.0097'
  },
  varfarina: {
    brandName: 'Marevan®',
    manufacturer: 'Farmoquímica (FQM)',
    referenceType: 'referencia',
    bulaSlug: 'marevan',
    bulaUrl: 'https://www.bulas.med.br/bula/marevan',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Marevan',
    anvisaRegNumber: '1.0390.0150'
  },
  omeprazol: {
    brandName: 'Losec Mups® (Genérico Teuto)',
    manufacturer: 'AstraZeneca / Laboratório Teuto',
    referenceType: 'referencia',
    bulaSlug: 'omeprazol',
    bulaUrl: 'https://www.bulas.med.br/bula/omeprazol-capsula-40-mg-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Losec',
    anvisaRegNumber: '1.1618.0019'
  },
  pantoprazol: {
    brandName: 'Pantozol®',
    manufacturer: 'Takeda Pharma',
    referenceType: 'referencia',
    bulaSlug: 'pantozol',
    bulaUrl: 'https://www.bulas.med.br/bula/pantozol-comprimido-20-mg',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Pantozol',
    anvisaRegNumber: '1.0639.0182'
  },
  prednisona: {
    brandName: 'Meticorten®',
    manufacturer: 'Schering-Plough / Mantecorp',
    referenceType: 'referencia',
    bulaSlug: 'meticorten',
    bulaUrl: 'https://www.bulas.med.br/bula/meticorten-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Meticorten',
    anvisaRegNumber: '1.0093.0039'
  },
  prednisolona: {
    brandName: 'Prelone®',
    manufacturer: 'Aché Laboratórios',
    referenceType: 'referencia',
    bulaSlug: 'prednisolona',
    bulaUrl: 'https://www.bulas.med.br/bula/prednisolona-comprimido-5-mg-e-20-mg-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Prelone',
    anvisaRegNumber: '1.0573.0232'
  },
  metilprednisolona: {
    brandName: 'Solu-Medrol®',
    manufacturer: 'Pfizer',
    referenceType: 'referencia',
    bulaSlug: 'solu-medrol',
    bulaUrl: 'https://www.bulas.med.br/bula/solu-medrol',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Solu-Medrol',
    anvisaRegNumber: '1.0216.0094'
  },
  dexametasona: {
    brandName: 'Decadron®',
    manufacturer: 'Aché Laboratórios',
    referenceType: 'referencia',
    bulaSlug: 'decadron',
    bulaUrl: 'https://www.bulas.med.br/bula/decadron-comprimido-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Decadron',
    anvisaRegNumber: '1.0573.0002'
  },
  hidrocortisona: {
    brandName: 'Solu-Cortef® / Flebodil®',
    manufacturer: 'Pfizer / Teuto',
    referenceType: 'referencia',
    bulaSlug: 'solu-cortef',
    bulaUrl: 'https://www.bulas.med.br/bula/succinato-sodico-de-hidrocortisona-injetavel-100-mg',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Solu-Cortef',
    anvisaRegNumber: '1.0216.0095'
  },
  betametasona: {
    brandName: 'Celestone®',
    manufacturer: 'Schering-Plough / Mantecorp',
    referenceType: 'referencia',
    bulaSlug: 'celestone',
    bulaUrl: 'https://www.bulas.med.br/bula/celestone-soluspan-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Celestone',
    anvisaRegNumber: '1.0093.0045'
  },
  budesonida: {
    brandName: 'Pulmicort®',
    manufacturer: 'AstraZeneca',
    referenceType: 'referencia',
    bulaSlug: 'pulmicort',
    bulaUrl: 'https://www.bulas.med.br/bula/pulmicort',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Pulmicort',
    anvisaRegNumber: '1.1618.0069'
  },
  gabapentina: {
    brandName: 'Neurontin®',
    manufacturer: 'Pfizer',
    referenceType: 'referencia',
    bulaSlug: 'neurontin',
    bulaUrl: 'https://www.bulas.med.br/bula/neurontin',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Neurontin',
    anvisaRegNumber: '1.0216.0062'
  },
  pregabalina: {
    brandName: 'Lyrica®',
    manufacturer: 'Pfizer',
    referenceType: 'referencia',
    bulaSlug: 'lyrica',
    bulaUrl: 'https://www.bulas.med.br/bula/lyrica',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Lyrica',
    anvisaRegNumber: '1.0216.0149'
  },
  tramadol: {
    brandName: 'Tramal®',
    manufacturer: 'Grünenthal do Brasil',
    referenceType: 'referencia',
    bulaSlug: 'tramal',
    bulaUrl: 'https://www.bulas.med.br/bula/tramal-capsula-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Tramal',
    anvisaRegNumber: '1.8610.0002'
  },
  fluoxetina: {
    brandName: 'Prozac®',
    manufacturer: 'Eli Lilly do Brasil',
    referenceType: 'referencia',
    bulaSlug: 'prozac',
    bulaUrl: 'https://www.bulas.med.br/bula/prozac-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Prozac',
    anvisaRegNumber: '1.1260.0007'
  },
  sertralina: {
    brandName: 'Zoloft®',
    manufacturer: 'Pfizer',
    referenceType: 'referencia',
    bulaSlug: 'zoloft',
    bulaUrl: 'https://www.bulas.med.br/bula/zoloft',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Zoloft',
    anvisaRegNumber: '1.0216.0084'
  },
  escitalopram: {
    brandName: 'Lexapro®',
    manufacturer: 'Lundbeck Brasil',
    referenceType: 'referencia',
    bulaSlug: 'lexapro',
    bulaUrl: 'https://www.bulas.med.br/bula/lexapro-comprimidos',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Lexapro',
    anvisaRegNumber: '1.0475.0044'
  },
  citalopram: {
    brandName: 'Cipramil®',
    manufacturer: 'Lundbeck Brasil',
    referenceType: 'referencia',
    bulaSlug: 'cipramil',
    bulaUrl: 'https://www.bulas.med.br/bula/cipramil',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Cipramil',
    anvisaRegNumber: '1.0475.0039'
  },
  paroxetina: {
    brandName: 'Aropax®',
    manufacturer: 'GlaxoSmithKline (GSK)',
    referenceType: 'referencia',
    bulaSlug: 'aropax',
    bulaUrl: 'https://www.bulas.med.br/bula/aropax',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Aropax',
    anvisaRegNumber: '1.0107.0145'
  },
  duloxetina: {
    brandName: 'Cymbalta®',
    manufacturer: 'Eli Lilly do Brasil',
    referenceType: 'referencia',
    bulaSlug: 'cymbalta',
    bulaUrl: 'https://www.bulas.med.br/bula/cymbalta-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Cymbalta',
    anvisaRegNumber: '1.1260.0163'
  },
  venlafaxina: {
    brandName: 'Efexor XR®',
    manufacturer: 'Pfizer',
    referenceType: 'referencia',
    bulaSlug: 'efexor-xr',
    bulaUrl: 'https://www.bulas.med.br/bula/efexor-xr',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Efexor',
    anvisaRegNumber: '1.0216.0102'
  },
  amitriptilina: {
    brandName: 'Tryptanol®',
    manufacturer: 'Merck Sharp & Dohme (MSD)',
    referenceType: 'referencia',
    bulaSlug: 'tryptanol',
    bulaUrl: 'https://www.bulas.med.br/bula/cloridrato-de-amitriptilina-25-mg-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Tryptanol',
    anvisaRegNumber: '1.0029.0016'
  },
  bupropiona: {
    brandName: 'Wellbutrin XL®',
    manufacturer: 'GlaxoSmithKline (GSK)',
    referenceType: 'referencia',
    bulaSlug: 'cloridrato-de-bupropiona',
    bulaUrl: 'https://www.bulas.med.br/bula/wellbutrin-xl',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Wellbutrin',
    anvisaRegNumber: '1.0107.0250'
  },
  mirtazapina: {
    brandName: 'Remeron SolTab®',
    manufacturer: 'Organon / MSD',
    referenceType: 'referencia',
    bulaSlug: 'remeron-soltab',
    bulaUrl: 'https://www.bulas.med.br/bula/remeron-soltab-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Remeron',
    anvisaRegNumber: '1.0171.0084'
  },
  clonazepam: {
    brandName: 'Rivotril®',
    manufacturer: 'Roche',
    referenceType: 'referencia',
    bulaSlug: 'rivotril',
    bulaUrl: 'https://www.bulas.med.br/bula/rivotril-comprimido-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Rivotril',
    anvisaRegNumber: '1.0100.0072'
  },
  lamotrigina: {
    brandName: 'Lamictal®',
    manufacturer: 'GlaxoSmithKline (GSK)',
    referenceType: 'referencia',
    bulaSlug: 'lamictal',
    bulaUrl: 'https://www.bulas.med.br/bula/lamictal-comprimido',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Lamictal',
    anvisaRegNumber: '1.0107.0141'
  },
  risperidona: {
    brandName: 'Risperdal®',
    manufacturer: 'Janssen-Cilag Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'risperdal',
    bulaUrl: 'https://www.bulas.med.br/bula/risperdal-comprimido',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Risperdal',
    anvisaRegNumber: '1.1236.3323'
  },
  olanzapina: {
    brandName: 'Zyprexa®',
    manufacturer: 'Eli Lilly do Brasil',
    referenceType: 'referencia',
    bulaSlug: 'zyprexa',
    bulaUrl: 'https://www.bulas.med.br/bula/zyprexa',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Zyprexa',
    anvisaRegNumber: '1.1260.0074'
  },
  donepezila: {
    brandName: 'Erandis® / Eranz®',
    manufacturer: 'Wyeth / Pfizer',
    referenceType: 'referencia',
    bulaSlug: 'eranz',
    bulaUrl: 'https://www.bulas.med.br/bula/eranz',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Eranz',
    anvisaRegNumber: '1.2110.0088'
  },
  memantina: {
    brandName: 'Ebix®',
    manufacturer: 'Lundbeck Brasil',
    referenceType: 'referencia',
    bulaSlug: 'ebix',
    bulaUrl: 'https://www.bulas.med.br/bula/ebix',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Ebix',
    anvisaRegNumber: '1.0475.0049'
  },
  losartana: {
    brandName: 'Cozaar®',
    manufacturer: 'Organon / Merck Sharp & Dohme',
    referenceType: 'referencia',
    bulaSlug: 'losartana',
    bulaUrl: 'https://www.bulas.med.br/bula/cozaar',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Cozaar',
    anvisaRegNumber: '1.0029.0016'
  },
  olmesartana: {
    brandName: 'Benicar®',
    manufacturer: 'Daiichi Sankyo Brasil',
    referenceType: 'referencia',
    bulaSlug: 'benicar',
    bulaUrl: 'https://www.bulas.med.br/bula/benicar',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Benicar',
    anvisaRegNumber: '1.0454.0163'
  },
  valsartana: {
    brandName: 'Diovan®',
    manufacturer: 'Novartis Biociências',
    referenceType: 'referencia',
    bulaSlug: 'diovan',
    bulaUrl: 'https://www.bulas.med.br/bula/diovan',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Diovan',
    anvisaRegNumber: '1.0068.0175'
  },
  telmisartana: {
    brandName: 'Micardis®',
    manufacturer: 'Boehringer Ingelheim',
    referenceType: 'referencia',
    bulaSlug: 'micardis',
    bulaUrl: 'https://www.bulas.med.br/bula/micardis',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Micardis',
    anvisaRegNumber: '1.0367.0135'
  },
  candesartana: {
    brandName: 'Atacand®',
    manufacturer: 'AstraZeneca do Brasil',
    referenceType: 'referencia',
    bulaSlug: 'atacand',
    bulaUrl: 'https://www.bulas.med.br/bula/atacand',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Atacand',
    anvisaRegNumber: '1.1618.0084'
  },
  hidroclorotiazida: {
    brandName: 'Clorana®',
    manufacturer: 'Sanofi Medley / Teuto',
    referenceType: 'referencia',
    bulaSlug: 'clorana',
    bulaUrl: 'https://www.bulas.med.br/bula/clorana',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Clorana',
    anvisaRegNumber: '1.1300.0232'
  },
  indapamida: {
    brandName: 'Natrilix SR®',
    manufacturer: 'Laboratórios Servier',
    referenceType: 'referencia',
    bulaSlug: 'indapamida',
    bulaUrl: 'https://www.bulas.med.br/bula/natrilix',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Natrilix',
    anvisaRegNumber: '1.1278.0003'
  },
  clortalidona: {
    brandName: 'Higroton®',
    manufacturer: 'Novartis Biociências',
    referenceType: 'referencia',
    bulaSlug: 'higroton',
    bulaUrl: 'https://www.bulas.med.br/bula/higroton-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Higroton',
    anvisaRegNumber: '1.0068.0039'
  },
  espironolactona: {
    brandName: 'Aldactone®',
    manufacturer: 'Pfizer Brasil',
    referenceType: 'referencia',
    bulaSlug: 'aldactone',
    bulaUrl: 'https://www.bulas.med.br/bula/aldactone',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Aldactone',
    anvisaRegNumber: '1.0216.0020'
  },
  atenolol: {
    brandName: 'Atenol®',
    manufacturer: 'AstraZeneca do Brasil',
    referenceType: 'referencia',
    bulaSlug: 'atenol',
    bulaUrl: 'https://www.bulas.med.br/bula/atenol',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Atenol',
    anvisaRegNumber: '1.1618.0006'
  },
  bisoprolol: {
    brandName: 'Concor®',
    manufacturer: 'Merck S/A',
    referenceType: 'referencia',
    bulaSlug: 'concor',
    bulaUrl: 'https://www.bulas.med.br/bula/concor',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Concor',
    anvisaRegNumber: '1.0089.0305'
  },
  nebivolol: {
    brandName: 'Nebilet®',
    manufacturer: 'Torrent do Brasil / Menarini',
    referenceType: 'referencia',
    bulaSlug: 'nebilet',
    bulaUrl: 'https://www.bulas.med.br/bula/nebilet-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Nebilet',
    anvisaRegNumber: '1.0525.0044'
  },
  metoprolol: {
    brandName: 'Selozok®',
    manufacturer: 'AstraZeneca do Brasil',
    referenceType: 'referencia',
    bulaSlug: 'selozok',
    bulaUrl: 'https://www.bulas.med.br/bula/selozok-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Selozok',
    anvisaRegNumber: '1.1618.0055'
  },
  carvedilol: {
    brandName: 'Coreg®',
    manufacturer: 'Roche Farma / EMS',
    referenceType: 'referencia',
    bulaSlug: 'coreg',
    bulaUrl: 'https://www.bulas.med.br/bula/coreg',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Coreg',
    anvisaRegNumber: '1.0100.0538'
  },
  propranolol: {
    brandName: 'Inderal®',
    manufacturer: 'AstraZeneca do Brasil',
    referenceType: 'referencia',
    bulaSlug: 'inderal',
    bulaUrl: 'https://www.bulas.med.br/bula/propranolol-comprimidos-10-mg-40-mg-e-80-mg',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Inderal',
    anvisaRegNumber: '1.1618.0008'
  },
  captopril: {
    brandName: 'Capoten®',
    manufacturer: 'Bristol-Myers Squibb / Sanofi Medley',
    referenceType: 'referencia',
    bulaSlug: 'capoten',
    bulaUrl: 'https://www.bulas.med.br/bula/captopril-comprimido-12-5-mg',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Capoten',
    anvisaRegNumber: '1.0180.0044'
  },
  enalapril: {
    brandName: 'Renitec®',
    manufacturer: 'Organon / Merck Sharp & Dohme',
    referenceType: 'referencia',
    bulaSlug: 'renitec',
    bulaUrl: 'https://www.bulas.med.br/bula/renitec-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Renitec',
    anvisaRegNumber: '1.0029.0006'
  },
  lisinopril: {
    brandName: 'Zestril®',
    manufacturer: 'AstraZeneca do Brasil',
    referenceType: 'referencia',
    bulaSlug: 'zestril',
    bulaUrl: 'https://www.bulas.med.br/bula/zestril',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Zestril',
    anvisaRegNumber: '1.1618.0051'
  },
  ramipril: {
    brandName: 'Triatec®',
    manufacturer: 'Sanofi Medley Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'triatec',
    bulaUrl: 'https://www.bulas.med.br/bula/triatec-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Triatec',
    anvisaRegNumber: '1.1300.0271'
  },
  anlodipino: {
    brandName: 'Norvasc®',
    manufacturer: 'Pfizer Brasil',
    referenceType: 'referencia',
    bulaSlug: 'norvasc',
    bulaUrl: 'https://www.bulas.med.br/bula/norvasc',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Norvasc',
    anvisaRegNumber: '1.0216.0027'
  },
  nifedipino: {
    brandName: 'Adalat OROS®',
    manufacturer: 'Bayer S.A.',
    referenceType: 'referencia',
    bulaSlug: 'adalat-oros',
    bulaUrl: 'https://www.bulas.med.br/bula/adalat-oros',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Adalat',
    anvisaRegNumber: '1.7056.0003'
  },
  verapamil: {
    brandName: 'Dilacoron®',
    manufacturer: 'Abbott Laboratórios do Brasil',
    referenceType: 'referencia',
    bulaSlug: 'dilacoron',
    bulaUrl: 'https://www.bulas.med.br/bula/dilacoron-retard',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Dilacoron',
    anvisaRegNumber: '1.0553.0234'
  },
  diltiazem: {
    brandName: 'Cardizem®',
    manufacturer: 'Bausch Health / Sanofi Medley',
    referenceType: 'referencia',
    bulaSlug: 'cloridrato-de-diltiazem',
    bulaUrl: 'https://www.bulas.med.br/bula/cardizem-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Cardizem',
    anvisaRegNumber: '1.0573.0125'
  },
  propafenona: {
    brandName: 'Ritmonorm®',
    manufacturer: 'Abbott Laboratórios do Brasil',
    referenceType: 'referencia',
    bulaSlug: 'ritmonorm',
    bulaUrl: 'https://www.bulas.med.br/bula/ritmonorm-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Ritmonorm',
    anvisaRegNumber: '1.0553.0235'
  },
  sotalol: {
    brandName: 'Sotacor®',
    manufacturer: 'Bristol-Myers Squibb / Teuto',
    referenceType: 'referencia',
    bulaSlug: 'sotacor',
    bulaUrl: 'https://www.bulas.med.br/bula/cloridrato-de-sotalol-comprimido-120-mg',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Sotacor',
    anvisaRegNumber: '1.0180.0076'
  },
  digoxina: {
    brandName: 'Digoxina®',
    manufacturer: 'GlaxoSmithKline / Aspen Pharma',
    referenceType: 'referencia',
    bulaSlug: 'digoxina',
    bulaUrl: 'https://www.bulas.med.br/bula/digoxina-comprimido-0-25-mg',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Digoxina',
    anvisaRegNumber: '1.0107.0142'
  },
  rosuvastatina: {
    brandName: 'Crestor®',
    manufacturer: 'AstraZeneca do Brasil',
    referenceType: 'referencia',
    bulaSlug: 'crestor',
    bulaUrl: 'https://www.bulas.med.br/bula/crestor',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Crestor',
    anvisaRegNumber: '1.1618.0067'
  },
  sinvastatina: {
    brandName: 'Zocor®',
    manufacturer: 'Organon / Merck Sharp & Dohme',
    referenceType: 'referencia',
    bulaSlug: 'zocor',
    bulaUrl: 'https://www.bulas.med.br/bula/sinvastatina-20-mg-e-40-mg-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Zocor',
    anvisaRegNumber: '1.0029.0011'
  },
  atorvastatina: {
    brandName: 'Lipitor®',
    manufacturer: 'Pfizer Brasil',
    referenceType: 'referencia',
    bulaSlug: 'lipitor',
    bulaUrl: 'https://www.bulas.med.br/bula/lipitor',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Lipitor',
    anvisaRegNumber: '1.0216.0028'
  },
  ezetimiba: {
    brandName: 'Zetia®',
    manufacturer: 'Organon / Schering-Plough',
    referenceType: 'referencia',
    bulaSlug: 'zetia',
    bulaUrl: 'https://www.bulas.med.br/bula/zetia',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Zetia',
    anvisaRegNumber: '1.0029.0178'
  },
  fenofibrato: {
    brandName: 'Lipidil®',
    manufacturer: 'Abbott Laboratórios do Brasil',
    referenceType: 'referencia',
    bulaSlug: 'lipidil',
    bulaUrl: 'https://www.bulas.med.br/bula/lipidil-capsula-200-mg',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Lipidil',
    anvisaRegNumber: '1.0553.0298'
  },
  metformina: {
    brandName: 'Glifage® / Glifage XR®',
    manufacturer: 'Merck S/A',
    referenceType: 'referencia',
    bulaSlug: 'glifage',
    bulaUrl: 'https://www.bulas.med.br/bula/glifage',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Glifage',
    anvisaRegNumber: '1.0089.0267'
  },
  dapagliflozina: {
    brandName: 'Forxiga®',
    manufacturer: 'AstraZeneca do Brasil',
    referenceType: 'referencia',
    bulaSlug: 'forxiga',
    bulaUrl: 'https://www.bulas.med.br/bula/forxiga-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Forxiga',
    anvisaRegNumber: '1.1618.0263'
  },
  empagliflozina: {
    brandName: 'Jardiance®',
    manufacturer: 'Boehringer Ingelheim',
    referenceType: 'referencia',
    bulaSlug: 'jardiance',
    bulaUrl: 'https://www.bulas.med.br/bula/jardiance-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Jardiance',
    anvisaRegNumber: '1.0367.0169'
  },
  glibenclamida: {
    brandName: 'Daonil®',
    manufacturer: 'Sanofi Medley Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'daonil',
    bulaUrl: 'https://www.bulas.med.br/bula/daonil',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Daonil',
    anvisaRegNumber: '1.1300.0035'
  },
  gliclazida: {
    brandName: 'Diamicron MR®',
    manufacturer: 'Laboratórios Servier',
    referenceType: 'referencia',
    bulaSlug: 'diamicron-mr',
    bulaUrl: 'https://www.bulas.med.br/bula/diamicron-mr-30-mg',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Diamicron',
    anvisaRegNumber: '1.1278.0004'
  },
  sitagliptina: {
    brandName: 'Januvia®',
    manufacturer: 'Organon / Merck Sharp & Dohme',
    referenceType: 'referencia',
    bulaSlug: 'januvia',
    bulaUrl: 'https://www.bulas.med.br/bula/januvia',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Januvia',
    anvisaRegNumber: '1.0029.0188'
  },
  linagliptina: {
    brandName: 'Trayenta®',
    manufacturer: 'Boehringer Ingelheim',
    referenceType: 'referencia',
    bulaSlug: 'trayenta',
    bulaUrl: 'https://www.bulas.med.br/bula/trayenta-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Trayenta',
    anvisaRegNumber: '1.0367.0163'
  },
  saxagliptina: {
    brandName: 'Onglyza®',
    manufacturer: 'AstraZeneca do Brasil',
    referenceType: 'referencia',
    bulaSlug: 'onglyza',
    bulaUrl: 'https://bula.com.br/onglyza',
    bulaLabel: 'Bula Online (bula.com.br)',
    anvisaSearchQuery: 'Onglyza',
    anvisaRegNumber: '1.1618.0229'
  },
  ivermectina: {
    brandName: 'Revectina®',
    manufacturer: 'Abbott Laboratórios do Brasil',
    referenceType: 'referencia',
    bulaSlug: 'revectina',
    bulaUrl: 'https://www.bulas.med.br/bula/revectina',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Revectina',
    anvisaRegNumber: '1.0553.0270'
  },
  nitazoxanida: {
    brandName: 'Annita®',
    manufacturer: 'Farmoquímica S/A (FQM)',
    referenceType: 'referencia',
    bulaSlug: 'annita',
    bulaUrl: 'https://www.bulas.med.br/bula/annita-comprimido-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Annita',
    anvisaRegNumber: '1.0390.0173'
  },
  lacosamida: {
    brandName: 'Vimpat®',
    manufacturer: 'UCB Biopharma',
    referenceType: 'referencia',
    bulaSlug: 'vimpat',
    bulaUrl: 'https://www.bulas.med.br/bula/vimpat-comprimido',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Vimpat',
    anvisaRegNumber: '1.2310.0062'
  },
  eritropoietina: {
    brandName: 'Eprex® / Hemax®',
    manufacturer: 'Janssen-Cilag / Cristália Produtos Químicos',
    referenceType: 'referencia',
    bulaSlug: 'alfaepoetina',
    bulaUrl: 'https://www.bulas.med.br/bula/eprex',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Alfaepoetina',
    anvisaRegNumber: '1.1236.3340'
  },
  etomidato: {
    brandName: 'Hypnomidate®',
    manufacturer: 'Janssen-Cilag Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'hypnomidate',
    bulaUrl: 'https://www.bulas.med.br/bula/hypnomidate',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Hypnomidate',
    anvisaRegNumber: '1.1236.3312'
  },
  tiopental: {
    brandName: 'Tiopentax® / Tiopental Cristália',
    manufacturer: 'Cristália Produtos Químicos Farmacêuticos',
    referenceType: 'referencia',
    bulaSlug: 'tiopental',
    bulaUrl: 'https://www.bulas.med.br/bula/thiopentax',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Tiopental Sodico',
    anvisaRegNumber: '1.0298.0123'
  },
  flumazenil: {
    brandName: 'Lanexat®',
    manufacturer: 'Produtos Roche Químicos e Farmacêuticos',
    referenceType: 'referencia',
    bulaSlug: 'lanexat',
    bulaUrl: 'https://www.bulas.med.br/bula/lanexat',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Lanexat',
    anvisaRegNumber: '1.0100.0528'
  },
  naloxona: {
    brandName: 'Narcan®',
    manufacturer: 'Cristália / Adapt Pharma',
    referenceType: 'referencia',
    bulaSlug: 'narcan',
    bulaUrl: 'https://www.bulas.med.br/bula/narcan',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Narcan',
    anvisaRegNumber: '1.0298.0134'
  },
  eszopiclona: {
    brandName: 'Prysma®',
    manufacturer: 'Eurofarma Laboratórios',
    referenceType: 'referencia',
    bulaSlug: 'prysma',
    bulaUrl: 'https://www.bulas.med.br/bula/prysma',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Prysma',
    anvisaRegNumber: '1.0043.1098'
  },
  zolpidem: {
    brandName: 'Stilnox®',
    manufacturer: 'Sanofi-Aventis Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'stilnox',
    bulaUrl: 'https://www.bulas.med.br/bula/stilnox',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Stilnox',
    anvisaRegNumber: '1.8326.0125'
  },
  difenidramina: {
    brandName: 'Difenidrin®',
    manufacturer: 'Cristália Produtos Químicos Farmacêuticos',
    referenceType: 'referencia',
    bulaSlug: 'difenidrin',
    bulaUrl: 'https://www.bulas.med.br/bula/difenidrin',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Difenidrin',
    anvisaRegNumber: '1.0298.0051'
  },
  dexclorfeniramina: {
    brandName: 'Polaramine®',
    manufacturer: 'Cosmed / Hypera Pharma',
    referenceType: 'referencia',
    bulaSlug: 'polaramine',
    bulaUrl: 'https://www.bulas.med.br/bula/polaramine-comprimido',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Polaramine',
    anvisaRegNumber: '1.7817.0792'
  },
  dimenidrinato: {
    brandName: 'Dramin®',
    manufacturer: 'Takeda Pharma / Cosmed',
    referenceType: 'referencia',
    bulaSlug: 'dramin',
    bulaUrl: 'https://www.bulas.med.br/bula/dramin-comprimido-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Dramin',
    anvisaRegNumber: '1.0639.0116'
  },
  prometazina: {
    brandName: 'Fenergan®',
    manufacturer: 'Sanofi-Aventis Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'prometazina',
    bulaUrl: 'https://www.bulas.med.br/bula/fenergan-comprimido',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Fenergan',
    anvisaRegNumber: '1.8326.0142'
  },
  succinilcolina: {
    brandName: 'Succitrat® / Quelicin®',
    manufacturer: 'União Química Farmacêutica Nacional',
    referenceType: 'referencia',
    bulaSlug: 'succitrat',
    bulaUrl: 'https://www.bulas.med.br/bula/succitrat-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Succitrat',
    anvisaRegNumber: '1.0497.0267'
  },
  rocuronio: {
    brandName: 'Esmeron®',
    manufacturer: 'Organon / MSD Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'esmeron',
    bulaUrl: 'https://www.bulas.med.br/bula/esmeron',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Esmeron',
    anvisaRegNumber: '1.0170.0163'
  },
  vecuronio: {
    brandName: 'Norcuron® / Vecron®',
    manufacturer: 'Organon / Cristália',
    referenceType: 'referencia',
    bulaSlug: 'brometo-de-vecuronio',
    bulaUrl: 'https://www.bulas.med.br/bula/vecuron',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Norcuron',
    anvisaRegNumber: '1.0170.0152'
  },
  atracurio: {
    brandName: 'Tracrium®',
    manufacturer: 'GlaxoSmithKline (GSK)',
    referenceType: 'referencia',
    bulaSlug: 'tracrium',
    bulaUrl: 'https://www.bulas.med.br/bula/tracrium',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Tracrium',
    anvisaRegNumber: '1.0107.0135'
  },
  cisatracurio: {
    brandName: 'Nimbex®',
    manufacturer: 'AbbVie Farmacêutica / GSK',
    referenceType: 'referencia',
    bulaSlug: 'besilato-de-cisatracurio',
    bulaUrl: 'https://www.bulas.med.br/bula/besilato-de-cisatracurio-injetavel-2-mg-ml-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Nimbex',
    anvisaRegNumber: '1.9860.0011'
  },

  // --- NOVOS MEDICAMENTOS CADASTRADOS ---
  ampicilina: {
    brandName: 'Binotal® (Genérico Teuto / Eurofarma)',
    manufacturer: 'Bayer / Laboratório Teuto',
    referenceType: 'referencia',
    bulaSlug: 'ampicilina',
    bulaUrl: 'https://www.bulas.med.br/bula/ampicilina-capsula-500-mg-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Binotal',
    anvisaRegNumber: '1.7056.0014'
  },
  deslanosideo: {
    brandName: 'Cedilanide® / Deslanosídeo',
    manufacturer: 'Novartis Biociências / União Química',
    referenceType: 'referencia',
    bulaSlug: 'deslanosideo',
    bulaUrl: 'https://www.bulas.med.br/bula/deslanol',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Deslanosideo',
    anvisaRegNumber: '1.0497.1189'
  },
  ganciclovir: {
    brandName: 'Cymevir® (Bolsa Pronta RTU) / Cymevene®',
    manufacturer: 'Halex Istar Indústria Farmacêutica / Roche',
    referenceType: 'referencia',
    bulaSlug: 'cymevir',
    bulaUrl: 'https://www.bulas.med.br/bula/cymevir',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Cymevir',
    anvisaRegNumber: '1.0311.0100'
  },
  simeticona: {
    brandName: 'Luftal®',
    manufacturer: 'Reckitt Benckiser Brasil',
    referenceType: 'referencia',
    bulaSlug: 'luftal',
    bulaUrl: 'https://www.bulas.med.br/bula/luftal-comprimido-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Luftal',
    anvisaRegNumber: '1.0367.0079'
  },
  piridoxina: {
    brandName: 'Seis-B® / Vitamina B6',
    manufacturer: 'Sanofi Medley / Hipolabor',
    referenceType: 'referencia',
    bulaSlug: 'cloridrato-de-piridoxina',
    bulaUrl: 'https://bula.com.br/cloridrato-de-piridoxina',
    bulaLabel: 'Bula Online (bula.com.br)',
    anvisaSearchQuery: 'Piridoxina',
    anvisaRegNumber: '1.0298.0039'
  },
  alteplase: {
    brandName: 'Actilyse® (rt-PA)',
    manufacturer: 'Boehringer Ingelheim do Brasil',
    referenceType: 'referencia',
    bulaSlug: 'actilyse',
    bulaUrl: 'https://www.bulas.med.br/bula/actilyse',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Actilyse',
    anvisaRegNumber: '1.0367.0029'
  },
  metilergometrina: {
    brandName: 'Methergin®',
    manufacturer: 'Novartis Biociências',
    referenceType: 'referencia',
    bulaSlug: 'methergin',
    bulaUrl: 'https://www.bulas.med.br/bula/methergin-drageas',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Methergin',
    anvisaRegNumber: '1.0068.0051'
  },
  mesna: {
    brandName: 'Mitexan® / Mesna Eurofarma',
    manufacturer: 'Baxter Hospitalar / Eurofarma',
    referenceType: 'referencia',
    bulaSlug: 'mesna',
    bulaUrl: 'https://www.bulas.med.br/bula/mesna-injetavel-100-mg-ml',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Mesna',
    anvisaRegNumber: '1.0068.1065'
  },
  milrinona: {
    brandName: 'Primacor®',
    manufacturer: 'Sanofi-Aventis Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'primacor',
    bulaUrl: 'https://www.bulas.med.br/bula/primacor-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Primacor',
    anvisaRegNumber: '1.1300.0272'
  },
  neostigmina: {
    brandName: 'Prostigmine®',
    manufacturer: 'Bausch Health / Valeant Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'prostigmine',
    bulaUrl: 'https://www.bulas.med.br/bula/metilsulfato-de-neostigmina-injetavel-0-5-mg-ml',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Prostigmine',
    anvisaRegNumber: '1.1961.0021'
  },
  desmopressina: {
    brandName: 'DDAVP®',
    manufacturer: 'Ferring Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'ddavp',
    bulaUrl: 'https://www.bulas.med.br/bula/acetato-de-desmopressina-spray-nasal-0-1-mg-ml',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'DDAVP',
    anvisaRegNumber: '1.2876.0003'
  },
  efedrina: {
    brandName: 'Sulfato de Efedrina Cristália',
    manufacturer: 'Cristália Produtos Químicos Farmacêuticos',
    referenceType: 'referencia',
    bulaSlug: 'sulfato-de-efedrina',
    bulaUrl: 'https://www.bulas.med.br/bula/sulfato-de-efedrina-injetavel-50-mg-ml-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Sulfato de Efedrina',
    anvisaRegNumber: '1.0298.0263'
  },
  esmolol: {
    brandName: 'Brevibloc®',
    manufacturer: 'Baxter Hospitalar',
    referenceType: 'referencia',
    bulaSlug: 'brevibloc',
    bulaUrl: 'https://www.bulas.med.br/bula/brevibloc',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Brevibloc',
    anvisaRegNumber: '1.0068.1030'
  },
  fitomenadiona: {
    brandName: 'Kanakion MM® (Vitamina K1)',
    manufacturer: 'Produtos Roche Químicos e Farmacêuticos',
    referenceType: 'referencia',
    bulaSlug: 'kanakion-mm',
    bulaUrl: 'https://www.bulas.med.br/bula/kanakion-mm',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Kanakion',
    anvisaRegNumber: '1.0100.0163'
  },
  monoetanolamina: {
    brandName: 'Ethamolin® (Oleato de Monoetanolamina)',
    manufacturer: 'Zest Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'ethamolin',
    bulaUrl: 'https://www.bulas.med.br/bula/ethamolin-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Ethamolin',
    anvisaRegNumber: '1.4107.0012'
  },
  vasopressina: {
    brandName: 'Encrise® / Vasopressina',
    manufacturer: 'Biolab Sanus Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'encrise',
    bulaUrl: 'https://www.bulas.med.br/bula/encrise-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Encrise',
    anvisaRegNumber: '1.0974.0152'
  },
  terlipressina: {
    brandName: 'Glypressin®',
    manufacturer: 'Ferring Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'glypressin',
    bulaUrl: 'https://www.bulas.med.br/bula/glypressin',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Glypressin',
    anvisaRegNumber: '1.2876.0006'
  },
  protamina: {
    brandName: 'Protamina 1000 UI/mL',
    manufacturer: 'Eurofarma Laboratórios / Isofarma',
    referenceType: 'referencia',
    bulaSlug: 'cloridrato-de-protamina',
    bulaUrl: 'https://www.bulas.med.br/bula/protamina',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Protamina',
    anvisaRegNumber: '1.0043.0802'
  },
  polidocanol: {
    brandName: 'Polidocanol (Aethoxysklerol®)',
    manufacturer: 'Chemische Fabrik Kreussler / Farmácia Hospitalar',
    referenceType: 'referencia',
    bulaSlug: 'polidocanol',
    bulaUrl: 'https://bula.com.br/buscar?termo=Polidocanol',
    bulaLabel: 'Bula Online (bula.com.br)',
    anvisaSearchQuery: 'Polidocanol',
    anvisaRegNumber: '1.0573.0031'
  },
  biperideno: {
    brandName: 'Akineton®',
    manufacturer: 'Abbott Laboratórios do Brasil',
    referenceType: 'referencia',
    bulaSlug: 'akineton',
    bulaUrl: 'https://www.bulas.med.br/bula/akineton',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Akineton',
    anvisaRegNumber: '1.0553.0236'
  },
  clorpromazina: {
    brandName: 'Amplictil®',
    manufacturer: 'Sanofi Medley Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'amplictil',
    bulaUrl: 'https://www.bulas.med.br/bula/amplictil-comprimido-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Amplictil',
    anvisaRegNumber: '1.1300.0243'
  },
  codeina: {
    brandName: 'Codein®',
    manufacturer: 'Cristália Produtos Químicos Farmacêuticos',
    referenceType: 'referencia',
    bulaSlug: 'fosfato-de-codeina',
    bulaUrl: 'https://www.bulas.med.br/bula/codein-comprimido-30-mg',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Codein',
    anvisaRegNumber: '1.0298.0016'
  },
  clopidogrel: {
    brandName: 'Plavix®',
    manufacturer: 'Sanofi Medley Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'plavix',
    bulaUrl: 'https://www.bulas.med.br/bula/plavix',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Plavix'
  },
  acido_acetilsalicilico: {
    brandName: 'Aspirina® / AAS Protect®',
    manufacturer: 'Bayer S.A. / Sanofi',
    referenceType: 'referencia',
    bulaSlug: 'aspirina',
    bulaUrl: 'https://www.bulas.med.br/bula/aspirina-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Aspirina'
  },
  eritromicina: {
    brandName: 'Ilosone® / Eritrex®',
    manufacturer: 'Cosmed / Aché Laboratórios',
    referenceType: 'referencia',
    bulaSlug: 'ilosone',
    bulaUrl: 'https://www.bulas.med.br/bula/ilosone-drageas',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Ilosone'
  },
  diclofenaco: {
    brandName: 'Voltaren® / Cataflam®',
    manufacturer: 'Novartis Biociências',
    referenceType: 'referencia',
    bulaSlug: 'voltaren',
    bulaUrl: 'https://www.bulas.med.br/bula/voltaren-comprimido-50-mg',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Voltaren'
  },
  cetoprofeno: {
    brandName: 'Profenid®',
    manufacturer: 'Sanofi Medley Farmacêutica',
    referenceType: 'referencia',
    bulaSlug: 'profenid',
    bulaUrl: 'https://www.bulas.med.br/bula/profenid-capsula',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Profenid'
  },
  apixabana: {
    brandName: 'Eliquis®',
    manufacturer: 'Pfizer / Bristol-Myers Squibb',
    referenceType: 'referencia',
    bulaSlug: 'eliquis',
    bulaUrl: 'https://www.bulas.med.br/bula/eliquis',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Eliquis'
  },
  levotiroxina: {
    brandName: 'Puran T4® / Euthyrox®',
    manufacturer: 'Sanofi Medley / Merck S/A',
    referenceType: 'referencia',
    bulaSlug: 'puran-t4',
    bulaUrl: 'https://www.bulas.med.br/bula/puran-t4-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Puran T4'
  },
  lorazepam: {
    brandName: 'Lorax®',
    manufacturer: 'Pfizer / Wyeth',
    referenceType: 'referencia',
    bulaSlug: 'lorax',
    bulaUrl: 'https://www.bulas.med.br/bula/lorax',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Lorax'
  },
  carbonato_de_litio: {
    brandName: 'Carbolitium®',
    manufacturer: 'Eurofarma Laboratórios',
    referenceType: 'referencia',
    bulaSlug: 'carbolitium',
    bulaUrl: 'https://www.bulas.med.br/bula/carbolitium',
    bulaLabel: 'Bula Online (bulas.med.br)',
    anvisaSearchQuery: 'Carbolitium'
  },
  metilfenidato: {
    brandName: 'Ritalina® / Ritalina LA®',
    manufacturer: 'Novartis Biociências',
    referenceType: 'referencia',
    bulaSlug: 'ritalina',
    bulaUrl: 'https://www.bulas.med.br/bula/ritalina-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Ritalina'
  },
  lisdexanfetamina: {
    brandName: 'Venvanse®',
    manufacturer: 'Takeda Pharma',
    referenceType: 'referencia',
    bulaSlug: 'venvanse',
    bulaUrl: 'https://www.bulas.med.br/bula/venvanse-profissional',
    bulaLabel: 'Bula Profissional (bulas.med.br)',
    anvisaSearchQuery: 'Venvanse'
  }
};
