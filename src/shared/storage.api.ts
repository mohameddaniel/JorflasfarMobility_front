import { User } from "@/features/auth/types/types";
import AsyncStorage  from "@react-native-async-storage/async-storage";

export const KEYS = {
    BIOMETRICS_ENABLED: 'biometrics_enabled',
    USER_TOKEN: 'user_token',
    IS_ONBOARDED:'onboarded',
    USER:'user'
}

export const setBiometricsEnabled = async (enabled: boolean): Promise<void> => {
    await AsyncStorage.setItem(KEYS.BIOMETRICS_ENABLED, JSON.stringify(enabled));
}

export const getBiometricsEnabled = async (): Promise<boolean> => {
    const value = await AsyncStorage.getItem(KEYS.BIOMETRICS_ENABLED);
    return value ? JSON.parse(value) : false;
}

export const setToken = async (token: string): Promise<void> => {
    await AsyncStorage.setItem(KEYS.USER_TOKEN, token);
}

export const getToken = async (): Promise<string | null> => {
    return await AsyncStorage.getItem(KEYS.USER_TOKEN);
}

export const removeToken = async (): Promise<void> => {
    await AsyncStorage.removeItem(KEYS.USER_TOKEN);
}


export const getIsOnboarded = async (): Promise<boolean> => {
   try{
      const value = await AsyncStorage.getItem(KEYS.IS_ONBOARDED)
      return value ? JSON.parse(value) : false
   }catch(error){
      return false
   }
}


export const setIsOnboarded = async (onBoareded: boolean) : Promise<void> =>  {
    await AsyncStorage.setItem(KEYS.IS_ONBOARDED,JSON.stringify(onBoareded))
}

export const getUser = async (): Promise<User | null> => {
    try{
        const user = await AsyncStorage.getItem(KEYS.USER)
        return user ? (JSON.parse(user) as User) : null
    }catch(err){
        console.error("Error reading user from storage:", err)
        return null
    }
}

export const setUser =  async (user: User): Promise<void> => {
    try{
        await AsyncStorage.setItem(KEYS.USER,JSON.stringify(user))
    }catch(err){
        console.error("Error reading user from storage",err)
    }
}