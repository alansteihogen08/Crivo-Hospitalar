import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  addDoc,
  deleteDoc,
  updateDoc,
  collection,
  getDocs,
  query,
  where,
  arrayUnion,
  arrayRemove
} from 'firebase/firestore';
import { EvolucaoEntry, LeitoDocData, SetorHospital } from '../types';
import firebaseAppletConfig from '../../firebase-applet-config.json';

const app = !getApps().length ? initializeApp(firebaseAppletConfig) : getApp();
export const auth = getAuth(app);
export const db = (firebaseAppletConfig as any).firestoreDatabaseId
  ? getFirestore(app, (firebaseAppletConfig as any).firestoreDatabaseId)
  : getFirestore(app);

/** Uid do modo demonstração: roda só no navegador, sem nuvem. */
export const DEMO_UID = 'demo_user';

const LOCAL_EVOLUCOES_KEY = 'crivo_local_evolucoes';

function getUserLocalSetoresKey(email: string): string {
  const clean = (email || '').toLowerCase().trim().replace(/[^a-z0-9]/g, '_');
  return `crivo_user_setores_${clean}`;
}

function getLocalSetores(email?: string): SetorHospital[] {
  if (!email) return [];
  try {
    const raw = localStorage.getItem(getUserLocalSetoresKey(email));
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalSetores(email: string, setores: SetorHospital[]) {
  if (!email) return;
  try {
    localStorage.setItem(getUserLocalSetoresKey(email), JSON.stringify(setores));
  } catch (e) {
    console.warn('LocalStorage error:', e);
  }
}

function getLocalEvolucoes(key: string): EvolucaoEntry[] {
  try {
    const raw = localStorage.getItem(`${LOCAL_EVOLUCOES_KEY}_${key}`);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveLocalEvolucoes(key: string, entries: EvolucaoEntry[]) {
  try {
    localStorage.setItem(`${LOCAL_EVOLUCOES_KEY}_${key}`, JSON.stringify(entries));
  } catch (e) {
    console.warn('LocalStorage error:', e);
  }
}

function mergeEntries(...lists: EvolucaoEntry[][]): EvolucaoEntry[] {
  const byId = new Map<string, EvolucaoEntry>();
  lists.flat().forEach((e) => {
    if (e && e.id && !byId.has(e.id)) byId.set(e.id, e);
  });
  return [...byId.values()].sort((a, b) => (a.ts || 0) - (b.ts || 0));
}

export const crivoFirestore = {
  lastError: '',

  setError(error: any) {
    const code = error?.code as string | undefined;
    if (code === 'permission-denied') {
      this.lastError =
        'Sem permissão no servidor. Confirme o login e, se o e-mail for de cadastro novo, verifique-o pela mensagem enviada.';
    } else {
      this.lastError = error?.message || 'Falha de comunicação com o servidor.';
    }
    console.warn('Firestore notice:', error);
  },

  clearError() {
    this.lastError = '';
  },

  slugLeito(leito: string) {
    return String(leito).trim().toLowerCase().replace(/\s+/g, '_');
  },

  docIdEvolucao(setorId: string, leito: string, episodio: string) {
    const base = `${setorId}_${this.slugLeito(leito)}`;
    return episodio ? `${base}__${episodio}` : base;
  },

  /** Usuário atual. A fonte de verdade é o Firebase Auth; só o demo vem de fora. */
  getActiveUser(providedUser?: any): { uid: string; email: string; displayName: string } {
    if (auth.currentUser) {
      return {
        uid: auth.currentUser.uid,
        email: String(auth.currentUser.email || '').toLowerCase().trim(),
        displayName: auth.currentUser.displayName || ''
      };
    }
    let demo: any = providedUser?.uid === DEMO_UID ? providedUser : null;
    if (!demo) {
      try {
        const raw = localStorage.getItem('crivo_active_session_v1');
        const parsed = raw ? JSON.parse(raw) : null;
        if (parsed?.uid === DEMO_UID) demo = parsed;
      } catch {
        // ignore
      }
    }
    if (demo) {
      return {
        uid: DEMO_UID,
        email: String(demo.email || '').toLowerCase().trim(),
        displayName: demo.displayName || 'Demonstração'
      };
    }
    return { uid: '', email: '', displayName: '' };
  },

  /** True quando não há nuvem (modo demonstração). */
  isLocalOnly(providedUser?: any): boolean {
    return this.getActiveUser(providedUser).uid === DEMO_UID;
  },

  async getEpisodioAtivo(setorId: string, leito: string): Promise<string> {
    const slug = this.slugLeito(leito);
    if (this.isLocalOnly()) return localStorage.getItem(`crivo_ep_${setorId}_${slug}`) || '';
    try {
      const snap = await getDoc(doc(db, 'leitos_ativos', `${setorId}_${slug}`));
      return snap.exists() ? snap.data().episodioAtual || '' : '';
    } catch (e) {
      this.setError(e);
      return '';
    }
  },

  async getSetores(activeUser?: any): Promise<SetorHospital[]> {
    this.clearError();
    const user = this.getActiveUser(activeUser);
    if (!user.uid) return [];
    if (user.uid === DEMO_UID) return getLocalSetores(user.email);

    const map = new Map<string, SetorHospital>();
    const add = (id: string, data: any) => {
      const ownerUid = data.ownerUid || '';
      const ownerEmail = String(data.ownerEmail || '').toLowerCase().trim();
      const membros: string[] = Array.isArray(data.membros) ? data.membros : [];
      const membrosEmails: string[] = Array.isArray(data.membrosEmails)
        ? data.membrosEmails.map((e: string) => String(e).toLowerCase().trim())
        : [];
      map.set(id, {
        id,
        nome: data.nome || 'Setor',
        ownerUid,
        ownerEmail,
        membros,
        membrosEmails,
        souDono: ownerUid === user.uid || (Boolean(user.email) && ownerEmail === user.email)
      });
    };

    // Uma consulta por motivo de acesso, como as regras do Firestore exigem.
    const col = collection(db, 'setores_hospital');
    const queries = [query(col, where('ownerUid', '==', user.uid))];
    if (user.email) {
      // As duas abaixo dependem de e-mail verificado; se falharem, as demais seguem valendo.
      queries.push(query(col, where('ownerEmail', '==', user.email)));
      queries.push(query(col, where('membrosEmails', 'array-contains', user.email)));
    }

    let anyOk = false;
    let firstError: any = null;
    const results = await Promise.allSettled(queries.map((q) => getDocs(q)));
    results.forEach((r) => {
      if (r.status === 'fulfilled') {
        anyOk = true;
        r.value.forEach((d) => add(d.id, d.data()));
      } else if (!firstError) {
        firstError = r.reason;
      }
    });

    if (!anyOk) {
      this.setError(firstError);
      return getLocalSetores(user.email);
    }

    // Setores antigos, criados com uid provisório: passam a apontar para o uid real.
    for (const s of map.values()) {
      if (s.ownerEmail === user.email && s.ownerUid !== user.uid) {
        updateDoc(doc(db, 'setores_hospital', s.id), { ownerUid: user.uid }).catch(() => {});
        s.ownerUid = user.uid;
      }
    }

    const list = [...map.values()].sort((a, b) => (a.nome || '').localeCompare(b.nome || ''));
    saveLocalSetores(user.email, list);
    return list;
  },

  async criarSetor(nome: string, activeUser?: any): Promise<string | null> {
    this.clearError();
    const trimmed = nome.trim();
    if (!trimmed) return null;
    const user = this.getActiveUser(activeUser);
    if (!user.uid) {
      this.lastError = 'É necessário estar autenticado para criar um setor.';
      return null;
    }

    const newSetor = (id: string): SetorHospital => ({
      id,
      nome: trimmed,
      ownerUid: user.uid,
      ownerEmail: user.email,
      membros: [],
      membrosEmails: [],
      souDono: true
    });

    if (user.uid === DEMO_UID) {
      const id = `local_${Date.now()}`;
      const list = getLocalSetores(user.email);
      list.push(newSetor(id));
      saveLocalSetores(user.email, list);
      return id;
    }

    try {
      const ref = await addDoc(collection(db, 'setores_hospital'), {
        nome: trimmed,
        ownerUid: user.uid,
        ownerEmail: user.email,
        membros: [],
        membrosEmails: [],
        createdAt: new Date().toISOString()
      });
      const list = getLocalSetores(user.email);
      list.push(newSetor(ref.id));
      saveLocalSetores(user.email, list);
      return ref.id;
    } catch (e) {
      this.setError(e);
      return null;
    }
  },

  async excluirSetor(setorId: string, activeUser?: any): Promise<boolean> {
    this.clearError();
    const user = this.getActiveUser(activeUser);
    if (user.uid !== DEMO_UID) {
      try {
        // Apaga primeiro o que depende do setor: depois que o setor some, as regras
        // não deixam mais ninguém ler nem apagar esses documentos.
        const leitos = await getDocs(query(collection(db, 'evolucoes_setores'), where('setorId', '==', setorId)));
        for (const l of leitos.docs) {
          const subs = await getDocs(collection(db, 'evolucoes_setores', l.id, 'entries'));
          for (const e of subs.docs) await deleteDoc(e.ref);
          await deleteDoc(l.ref);
        }
        const ativos = await getDocs(query(collection(db, 'leitos_ativos'), where('setorId', '==', setorId)));
        for (const a of ativos.docs) await deleteDoc(a.ref);
        await deleteDoc(doc(db, 'setores_hospital', setorId));
      } catch (e) {
        this.setError(e);
        return false;
      }
    }
    if (user.email) {
      saveLocalSetores(user.email, getLocalSetores(user.email).filter((s) => s.id !== setorId));
    }
    return true;
  },

  async compartilharSetor(setorId: string, email: string, activeUser?: any): Promise<boolean> {
    this.clearError();
    const emailNorm = email.trim().toLowerCase();
    const user = this.getActiveUser(activeUser);
    if (!emailNorm || !emailNorm.includes('@')) {
      this.lastError = 'Informe um endereço de e-mail válido.';
      return false;
    }
    if (user.uid === DEMO_UID) {
      this.lastError = 'O compartilhamento não está disponível no modo demonstração.';
      return false;
    }
    try {
      // O acesso do convidado vale pelo e-mail verificado dele; não depende de ele já ter conta.
      await updateDoc(doc(db, 'setores_hospital', setorId), {
        membrosEmails: arrayUnion(emailNorm)
      });
      return true;
    } catch (e) {
      this.setError(e);
      return false;
    }
  },

  async removerMembro(setorId: string, uid: string, email: string, activeUser?: any): Promise<boolean> {
    this.clearError();
    const emailNorm = email.trim().toLowerCase();
    const user = this.getActiveUser(activeUser);
    if (user.uid === DEMO_UID) return true;
    try {
      const updates: any = { membrosEmails: arrayRemove(emailNorm) };
      if (uid) updates.membros = arrayRemove(uid);
      await updateDoc(doc(db, 'setores_hospital', setorId), updates);
      return true;
    } catch (e) {
      this.setError(e);
      return false;
    }
  },

  /** Evoluções do leito: as antigas (array no documento) e as novas (um documento por evolução). */
  async getEvolucoes(setorId: string, leito: string): Promise<EvolucaoEntry[]> {
    this.clearError();
    if (!setorId || !leito) return [];
    const episodio = await this.getEpisodioAtivo(setorId, leito);
    const docId = this.docIdEvolucao(setorId, leito, episodio);
    if (this.isLocalOnly()) return getLocalEvolucoes(docId);

    try {
      const parent = await getDoc(doc(db, 'evolucoes_setores', docId));
      const legacy: EvolucaoEntry[] = parent.exists() ? parent.data().entries || [] : [];
      // Sem documento do leito ainda não há evoluções (e a regra só libera a subcoleção quando o pai existe).
      let fresh: EvolucaoEntry[] = [];
      if (parent.exists()) {
        const sub = await getDocs(collection(db, 'evolucoes_setores', docId, 'entries'));
        fresh = sub.docs.map((d) => d.data() as EvolucaoEntry);
      }
      const merged = mergeEntries(legacy, fresh);
      saveLocalEvolucoes(docId, merged);
      return merged;
    } catch (e) {
      this.setError(e);
      return getLocalEvolucoes(docId);
    }
  },

  /**
   * Grava uma evolução nova, com autor, em documento próprio.
   * ok = ficou salvo em algum lugar; cloud = chegou ao servidor.
   */
  async addEvolucao(
    setorId: string,
    setorNome: string,
    leito: string,
    entry: EvolucaoEntry
  ): Promise<{ ok: boolean; cloud: boolean; entry: EvolucaoEntry }> {
    this.clearError();
    const user = this.getActiveUser();
    const withAuthor: EvolucaoEntry = {
      ...entry,
      autorUid: user.uid,
      autorEmail: user.email,
      autorNome: user.displayName || user.email.split('@')[0]
    };

    const episodio = await this.getEpisodioAtivo(setorId, leito);
    const docId = this.docIdEvolucao(setorId, leito, episodio);

    const saveLocal = () => {
      saveLocalEvolucoes(docId, mergeEntries(getLocalEvolucoes(docId), [withAuthor]));
    };

    if (user.uid === DEMO_UID || !user.uid) {
      saveLocal();
      return { ok: true, cloud: false, entry: withAuthor };
    }

    try {
      const parentRef = doc(db, 'evolucoes_setores', docId);
      const parent = await getDoc(parentRef);
      const payload: any = {
        setorId,
        setorNome,
        leito,
        encerrado: false,
        atualizadoEm: Date.now()
      };
      if (!parent.exists()) {
        payload.ownerUid = user.uid;
        payload.ownerEmail = user.email;
      }
      await setDoc(parentRef, payload, { merge: true });
      await setDoc(doc(db, 'evolucoes_setores', docId, 'entries', withAuthor.id), withAuthor);
      saveLocal();
      return { ok: true, cloud: true, entry: withAuthor };
    } catch (e) {
      this.setError(e);
      saveLocal();
      return { ok: true, cloud: false, entry: withAuthor };
    }
  },

  async encerrarLeito(setorId: string, leito: string): Promise<boolean> {
    this.clearError();
    const slug = this.slugLeito(leito);
    const novoEpisodio = String(Date.now());

    if (this.isLocalOnly()) {
      localStorage.setItem(`crivo_ep_${setorId}_${slug}`, novoEpisodio);
      return true;
    }

    try {
      const episodioAntigo = await this.getEpisodioAtivo(setorId, leito);
      const refAntigo = doc(db, 'evolucoes_setores', this.docIdEvolucao(setorId, leito, episodioAntigo));
      const snapAntigo = await getDoc(refAntigo);
      if (snapAntigo.exists()) {
        await setDoc(refAntigo, { encerrado: true, encerradoEm: Date.now() }, { merge: true });
      }
      await setDoc(
        doc(db, 'leitos_ativos', `${setorId}_${slug}`),
        { setorId, leito, episodioAtual: novoEpisodio, atualizadoEm: Date.now() },
        { merge: true }
      );
      return true;
    } catch (e) {
      this.setError(e);
      return false;
    }
  },

  async getAllLeitosDoSetor(setorId: string): Promise<LeitoDocData[]> {
    this.clearError();
    if (!setorId) return [];

    const scanLocal = (): LeitoDocData[] => {
      const results: LeitoDocData[] = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith(`${LOCAL_EVOLUCOES_KEY}_${setorId}_`)) {
          try {
            const entries = JSON.parse(localStorage.getItem(key) || '[]');
            const parts = key.replace(`${LOCAL_EVOLUCOES_KEY}_${setorId}_`, '').split('__');
            results.push({ setorId, leito: parts[0].replace(/_/g, ' '), entries });
          } catch {
            // ignore
          }
        }
      }
      return results;
    };

    if (this.isLocalOnly()) return scanLocal();

    try {
      const snap = await getDocs(query(collection(db, 'evolucoes_setores'), where('setorId', '==', setorId)));
      const open = snap.docs.filter((d) => !d.data().encerrado);
      return await Promise.all(
        open.map(async (d) => {
          const data = d.data() as LeitoDocData;
          const sub = await getDocs(collection(db, 'evolucoes_setores', d.id, 'entries'));
          const fresh = sub.docs.map((x) => x.data() as EvolucaoEntry);
          return { ...data, entries: mergeEntries(data.entries || [], fresh) };
        })
      );
    } catch (e) {
      this.setError(e);
      return scanLocal();
    }
  },

  /** Perfil do próprio usuário. Convites são resolvidos pelo e-mail, sem consultar outros perfis. */
  async ensureUsuarioDoc(user: any): Promise<void> {
    const u = this.getActiveUser(user);
    if (!u.uid || u.uid === DEMO_UID || !u.email) return;
    try {
      await setDoc(
        doc(db, 'usuarios', u.uid),
        {
          uid: u.uid,
          email: u.email,
          displayName: u.displayName || u.email.split('@')[0] || 'Profissional',
          updatedAt: new Date().toISOString()
        },
        { merge: true }
      );
    } catch (e) {
      console.warn('ensureUsuarioDoc notice:', e);
    }
  }
};
