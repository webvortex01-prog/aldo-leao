import { initializeApp, getApps, getApp } from 'firebase/app';
import {
    getFirestore,
    doc,
    getDoc,
    setDoc,
    onSnapshot
} from 'firebase/firestore';
import { SiteConfig, ConsultationRequest } from '../types';

export const firebaseConfig = {
    apiKey: "AIzaSyAuzyWuNEhvlbmKvVI20kH3y_u79bVr1BA",
    authDomain: "aldo-leao.firebaseapp.com",
    projectId: "aldo-leao",
    storageBucket: "aldo-leao.firebasestorage.app",
    messagingSenderId: "628024774113",
    appId: "1:628024774113:web:c8da1936582721534716a0"
};

// Inicialização segura com padrão Singleton
export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app);

const CONFIG_DOC_PATH = { collection: 'site_settings', docId: 'current' };

/**
 * Remove recursivamente propriedades undefined (o Firestore rejeita valores undefined em setDoc)
 */
function stripUndefined<T>(value: T): T {
    if (value === undefined) return value;
    if (Array.isArray(value)) {
        return value
            .filter((item) => item !== undefined)
            .map((item) => stripUndefined(item)) as unknown as T;
    }
    if (value && typeof value === 'object' && !(value instanceof Date)) {
        const clean: Record<string, any> = {};
        for (const key of Object.keys(value)) {
            const v = (value as Record<string, any>)[key];
            if (v !== undefined) {
                clean[key] = stripUndefined(v);
            }
        }
        return clean as T;
    }
    return value;
}

export interface FirebaseSaveResult {
    ok: boolean;
    errorCode?: string;
    errorMessage?: string;
}

/**
 * Salva as configurações completas do site no Firebase Firestore (Nuvem em tempo real)
 */
export async function saveSiteConfigToFirebase(config: SiteConfig): Promise<FirebaseSaveResult> {
    try {
        const docRef = doc(db, CONFIG_DOC_PATH.collection, CONFIG_DOC_PATH.docId);
        const sanitized = stripUndefined({
            ...config,
            _updatedAt: new Date().toISOString()
        });
        await setDoc(docRef, sanitized, { merge: true });
        return { ok: true };
    } catch (error: any) {
        const code = error?.code || 'unknown';
        const message = error?.message || 'Erro desconhecido ao salvar no Firestore';
        console.warn('[Firebase] Aviso ao salvar configurações no Firestore:', code, message);
        return { ok: false, errorCode: code, errorMessage: message };
    }
}

/**
 * Ouve em tempo real qualquer alteração feita no site a partir de qualquer dispositivo
 */
export function subscribeToSiteConfig(
    onUpdate: (config: SiteConfig) => void,
    onError?: (error: any) => void
): () => void {
    try {
        const docRef = doc(db, CONFIG_DOC_PATH.collection, CONFIG_DOC_PATH.docId);
        const unsubscribe = onSnapshot(
            docRef,
            (snap: any) => {
                if (snap && typeof snap.exists === 'function' && snap.exists()) {
                    const data = snap.data() as SiteConfig;
                    onUpdate(data);
                }
            },
            (error: any) => {
                console.warn('[Firebase] Aviso ao conectar listener do Firestore:', error);
                if (onError) onError(error);
            }
        );
        return unsubscribe;
    } catch (error) {
        console.warn('[Firebase] Não foi possível iniciar o listener do Firestore:', error);
        if (onError) onError(error);
        return () => { };
    }
}

/**
 * Salva um pedido de agendamento / consulta jurídica na coleção de leads do Firestore
 */
export async function saveLeadToFirebase(lead: ConsultationRequest): Promise<boolean> {
    try {
        const leadId = lead.id || `lead-${Date.now()}`;
        const docRef = doc(db, 'leads', leadId);
        await setDoc(docRef, {
            ...lead,
            createdAt: lead.createdAt || new Date().toISOString()
        });
        return true;
    } catch (error) {
        console.warn('[Firebase] Aviso ao registrar lead no Firestore:', error);
        return false;
    }
}
