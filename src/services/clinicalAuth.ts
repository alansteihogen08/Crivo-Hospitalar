import { ClinicalUser } from '../types';
import { auth, crivoFirestore, DEMO_UID } from './firebase';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  User
} from 'firebase/auth';

/**
 * Autenticação do Crivo.
 *
 * Toda sessão real é uma sessão do Firebase Authentication — é ela que as regras
 * do Firestore enxergam. Não existe mais verificação de senha no navegador.
 * A única exceção é o modo demonstração (uid "demo_user"), que roda sem nuvem.
 */

// Contas antigas, criadas quando o login funcionava só no navegador.
const STORAGE_KEY_LEGACY_USERS = 'crivo_registered_accounts_v1';
const STORAGE_KEY_ACTIVE_SESSION = 'crivo_active_session_v1';

interface LegacyAccount {
  email: string;
  displayName: string;
  passwordHash: string;
  salt: string;
}

async function hashPassword(password: string, salt: string): Promise<string> {
  const data = new TextEncoder().encode(salt + password + salt);
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function getLegacyAccounts(): LegacyAccount[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_LEGACY_USERS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function removeLegacyAccount(email: string) {
  try {
    const rest = getLegacyAccounts().filter((a) => a.email.toLowerCase() !== email);
    if (rest.length) localStorage.setItem(STORAGE_KEY_LEGACY_USERS, JSON.stringify(rest));
    else localStorage.removeItem(STORAGE_KEY_LEGACY_USERS);
  } catch {
    // ignore
  }
}

export function toClinicalUser(u: User): ClinicalUser {
  return {
    uid: u.uid,
    email: u.email,
    displayName: u.displayName || (u.email ? u.email.split('@')[0] : 'Profissional'),
    photoURL: u.photoURL
  };
}

export { DEMO_UID };

export function isDemoUser(user: { uid?: string } | null | undefined): boolean {
  return Boolean(user && user.uid === DEMO_UID);
}

function friendlyAuthError(code: string | undefined, fallback?: string): string {
  switch (code) {
    case 'auth/email-already-in-use':
      return 'Este e-mail já possui cadastro. Alterne para "Faça login" e digite sua senha.';
    case 'auth/invalid-email':
      return 'Endereço de e-mail inválido.';
    case 'auth/weak-password':
      return 'Senha fraca. Use ao menos 6 caracteres.';
    case 'auth/operation-not-allowed':
      return 'O login por e-mail e senha não está habilitado neste projeto do Firebase. Ative em Authentication → Sign-in method.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'E-mail ou senha incorretos.';
    case 'auth/too-many-requests':
      return 'Muitas tentativas. Aguarde alguns minutos e tente novamente.';
    case 'auth/network-request-failed':
      return 'Sem conexão com o servidor. Verifique sua internet e tente novamente.';
    default:
      return fallback || 'Não foi possível autenticar. Tente novamente.';
  }
}

export const clinicalAuth = {
  /** Sessão guardada só para o modo demonstração. Não concede acesso à nuvem. */
  getActiveSession(): ClinicalUser | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_ACTIVE_SESSION);
      if (raw) {
        const parsed = JSON.parse(raw) as ClinicalUser;
        return isDemoUser(parsed) ? parsed : null;
      }
    } catch {
      // ignore
    }
    return null;
  },

  setActiveSession(user: ClinicalUser | null) {
    try {
      if (user && isDemoUser(user)) {
        localStorage.setItem(STORAGE_KEY_ACTIVE_SESSION, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEY_ACTIVE_SESSION);
      }
    } catch {
      // ignore
    }
  },

  async register(
    email: string,
    password: string,
    displayName?: string
  ): Promise<{ user: ClinicalUser; error?: string; verificationSent?: boolean }> {
    const cleanEmail = email.toLowerCase().trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      return { user: null as any, error: 'Por favor, insira um endereço de e-mail válido.' };
    }
    if (!password || password.length < 6) {
      return { user: null as any, error: 'A senha deve conter no mínimo 6 caracteres.' };
    }

    try {
      const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
      const name = displayName?.trim() || cleanEmail.split('@')[0];
      try {
        await updateProfile(cred.user, { displayName: name });
      } catch {
        // nome é opcional
      }
      let verificationSent = false;
      try {
        await sendEmailVerification(cred.user);
        verificationSent = true;
      } catch {
        // o app oferece reenviar depois
      }
      const clinicalUser = toClinicalUser(cred.user);
      crivoFirestore.ensureUsuarioDoc(clinicalUser).catch(() => {});
      return { user: clinicalUser, verificationSent };
    } catch (err: any) {
      return { user: null as any, error: friendlyAuthError(err?.code, err?.message) };
    }
  },

  async login(
    email: string,
    password: string
  ): Promise<{ user: ClinicalUser; error?: string; migrated?: boolean }> {
    const cleanEmail = email.toLowerCase().trim();
    if (!cleanEmail) return { user: null as any, error: 'Informe o seu e-mail cadastrado.' };
    if (!password) return { user: null as any, error: 'Informe a sua senha cadastrada.' };

    try {
      const cred = await signInWithEmailAndPassword(auth, cleanEmail, password);
      const clinicalUser = toClinicalUser(cred.user);
      crivoFirestore.ensureUsuarioDoc(clinicalUser).catch(() => {});
      return { user: clinicalUser };
    } catch (err: any) {
      const code: string | undefined = err?.code;
      const notFound =
        code === 'auth/user-not-found' ||
        code === 'auth/invalid-credential' ||
        code === 'auth/wrong-password';

      // Migração: conta criada antes, só no navegador. Se a senha confere com a
      // guardada aqui, cria a conta no Firebase com a mesma senha e apaga a cópia local.
      if (notFound) {
        const legacy = getLegacyAccounts().find((a) => a.email.toLowerCase() === cleanEmail);
        if (legacy && legacy.passwordHash && legacy.salt !== 'GOOGLE') {
          const testHash = await hashPassword(password, legacy.salt);
          if (testHash === legacy.passwordHash) {
            const created = await this.register(cleanEmail, password, legacy.displayName);
            if (created.error) return { user: null as any, error: created.error };
            removeLegacyAccount(cleanEmail);
            return { user: created.user, migrated: true };
          }
        }
      }
      return { user: null as any, error: friendlyAuthError(code, err?.message) };
    }
  },

  async loginWithGoogle(): Promise<{
    user: ClinicalUser;
    error?: string;
    errorCode?: string;
    unauthorizedDomain?: string;
  }> {
    try {
      const cred = await signInWithPopup(auth, new GoogleAuthProvider());
      const clinicalUser = toClinicalUser(cred.user);
      crivoFirestore.ensureUsuarioDoc(clinicalUser).catch(() => {});
      return { user: clinicalUser };
    } catch (err: any) {
      if (err.code === 'auth/popup-closed-by-user') {
        return { user: null as any, error: 'Login com Google cancelado pelo usuário.' };
      }
      if (err.code === 'auth/unauthorized-domain' || err?.message?.includes('unauthorized-domain')) {
        const domain = typeof window !== 'undefined' ? window.location.hostname : 'vercel.app';
        return {
          user: null as any,
          errorCode: 'auth/unauthorized-domain',
          unauthorizedDomain: domain,
          error: `Domínio (${domain}) não está autorizado no Firebase. Autorize-o no Console ou use e-mail e senha.`
        };
      }
      return { user: null as any, error: err.message || 'Falha ao autenticar com conta Google.' };
    }
  },

  async resendVerification(): Promise<{ ok: boolean; error?: string }> {
    const u = auth.currentUser;
    if (!u) return { ok: false, error: 'Faça login novamente.' };
    try {
      await sendEmailVerification(u);
      return { ok: true };
    } catch (err: any) {
      return { ok: false, error: friendlyAuthError(err?.code, err?.message) };
    }
  },

  /** Recarrega o usuário e devolve se o e-mail já foi verificado. */
  async refreshVerification(): Promise<boolean> {
    const u = auth.currentUser;
    if (!u) return false;
    try {
      await u.reload();
      // força novo token para que as regras do Firestore enxerguem email_verified
      await u.getIdToken(true);
    } catch {
      // ignore
    }
    return Boolean(auth.currentUser?.emailVerified);
  },

  async sendPasswordReset(email: string): Promise<{ ok: boolean; error?: string }> {
    const cleanEmail = email.toLowerCase().trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      return { ok: false, error: 'Informe seu e-mail para receber o link de redefinição.' };
    }
    try {
      await sendPasswordResetEmail(auth, cleanEmail);
      return { ok: true };
    } catch (err: any) {
      // não revela se o e-mail existe
      if (err?.code === 'auth/user-not-found') return { ok: true };
      return { ok: false, error: friendlyAuthError(err?.code, err?.message) };
    }
  },

  async logout() {
    this.setActiveSession(null);
    try {
      await signOut(auth);
    } catch {
      // ignore
    }
  }
};
