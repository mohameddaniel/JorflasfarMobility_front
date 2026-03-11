import { BiometricType } from "../api/biometric.api";

export interface UseBiometricReturn {
    isAvailable: boolean;
    biometryType: BiometricType;
    isLoading: boolean;
    error: string | null;
    authenticate: () => Promise<boolean>;
}

export interface User {
    id: string
    nom: string
    prenom: string
    matricule: string
    role: 'EMPLOYE' | 'CHAUFFEUR'
}   


export interface AuthState {
    user:User | null
    token: string | null
}