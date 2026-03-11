import { useEffect, useState } from "react";
import { BiometricType,authenticateWithBiometric,checkBiometricSupport,createBiometricKeys } from "../api/biometric.api";
import { UseBiometricReturn } from "../types/types";


export const useBiometric = (): UseBiometricReturn => {
    const [isAvailable, setIsAvailable] = useState(false)
    const [biometryType, setBiometryType] = useState<BiometricType>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        const check = async () => {
            const {available,biometryType} = await checkBiometricSupport();
            setIsAvailable(available);
            setBiometryType(biometryType);
        }
        check();
    },[])

    const authenticate = async (): Promise<boolean> => {    
        setIsLoading(true);
        setError(null);
        try {
            const {success,error} = await authenticateWithBiometric();
            if(!success && error) setError(error);
            return success;
        } finally {
            setIsLoading(false);
        }
    }

    return {isAvailable, biometryType, isLoading, error, authenticate}
}