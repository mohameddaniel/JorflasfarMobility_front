import { useAppDispatch } from "@/store/hooks"
import { useSelector } from "react-redux"
import { clearCredentials, selectIsLoggedIn, selectUser, selectUserRole, setCredentials } from "../slices/auth.slice"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { KEYS, setToken, setUser } from "@/shared/storage.api"

export const useAuth = () => {
    const dispatch = useAppDispatch()
    
    const user = useSelector(selectUser)
    const isLoggedIn = useSelector(selectIsLoggedIn)
    const userRole = useSelector(selectUserRole)

    const login =  async (matricule:string,password:string) => {
        dispatch(setCredentials({user:USER as any,token:TOKEN}))
        await setUser(USER as any)
        await setToken(TOKEN)
    }

    const register = () => {}

    const logout =  async () => {
        dispatch(clearCredentials())
        await AsyncStorage.multiRemove([KEYS.BIOMETRICS_ENABLED,KEYS.IS_ONBOARDED,KEYS.USER,KEYS.USER_TOKEN])
    }

    return {
        user,
        isLoggedIn,
        userRole,
        login,
        logout,
        register,
    }
}



const USER  = {
    id:'12',
    matricule:'2004',
    nom:'mohammed',
    prenom:'daniel',
    role:'CHAUFFEUR'
}

const TOKEN = '33XE2343C45V56V5345656V'