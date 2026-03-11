import ReactNativeBiometrics ,{BiometryType} from "react-native-biometrics";

const rnBiometrics = new ReactNativeBiometrics();
export type BiometricType = 'TouchID' | 'FaceID' | 'Biometrics' | null;

export const checkBiometricSupport = async (): Promise<{
    available: boolean;
    biometryType: BiometricType;
}> => {
    try {
        const {available, biometryType} = await rnBiometrics.isSensorAvailable();
        return {
            available,
            biometryType: biometryType as BiometricType ?? null
        };
    }catch{
        return {
            available: false,
            biometryType: null
        }
    }
}


export const authenticateWithBiometric = async (): Promise<{
    success: boolean;
    error?: string;
}> => {
    try {
        const {success} = await rnBiometrics.simplePrompt({
            promptMessage:' Confirmez votre identité',
            cancelButtonText:'Annuler',
            fallbackPromptMessage:'Utilisez votre PIN'
        });

        return {
            success
        }
    }catch (error) { 
        return {
            success: false,
            error: (error as Error).message || 'Authentication failed'
        }
    }
}


export const createBiometricKeys = async (): Promise<boolean> => {
    try {
        const {keysExist} = await rnBiometrics.biometricKeysExist();
        if (!keysExist) {
            const {publicKey} = await rnBiometrics.createKeys();
            console.log('Public Key:', publicKey);
        } 
        return true;
    } catch {
        return false;
    }
}