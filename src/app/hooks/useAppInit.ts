import { getIsOnboarded, getToken, getUser, KEYS } from "@/shared/storage.api"
import { useAppDispatch } from "@/store/hooks"
import { useEffect } from "react"
import { setCredentials } from "@/features/auth/slices/auth.slice"
export const useAppInit = () => {
  const dispatch = useAppDispatch()

  useEffect(() => {
    const init = async () => {
      try {
        const [token, user] = await Promise.all([
          getToken(),
          getUser()
        ])

        if (token && user) {
          dispatch(setCredentials({ token, user }))
        }
      } catch (err) {
        console.error("Init error", err)
      } 
    }

    init()
  }, [])
}