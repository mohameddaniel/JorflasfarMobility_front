import { useCallback, useState } from "react"
import { Platform } from "react-native"
import { PERMISSIONS, request, RESULTS } from 'react-native-permissions'
import Geolocation from 'react-native-geolocation-service'
import { useToast } from "@/shared/ui"

export const useEnableGPS = () => {
  const toast = useToast()
  const [location, setLocation] = useState<{latitude:number, longitude:number} | null>(null)
  const [loading, setLoading] = useState<boolean>(false)

  const requestPermission = async () => {
    const permission =
      Platform.OS === 'android'
        ? PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION
        : PERMISSIONS.IOS.LOCATION_WHEN_IN_USE

    const result = await request(permission)
    return result === RESULTS.GRANTED
  }

  const enableGPS = useCallback(async () => {
    setLoading(true)

    const hasPermission = await requestPermission()
    if (!hasPermission) {
      setLoading(false)
      return
    }

    Geolocation.getCurrentPosition(
      position => {
        setLocation(position.coords)
        setLoading(false)
      },
      error => {
        toast.show({
            message:'Permission refusée',
            duration:1000,
            position:'top',
            subtitle:error.message,
            type:'error'
        })
        setLoading(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 10000
      }
    )
  }, [])

  return {
    loading,
    location,
    enableGPS
  }
}