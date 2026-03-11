import AppNavigator from './AppNavigator'
import { useAppInit } from '@/app/hooks/useAppInit'

const RootApp = () => {
    useAppInit()
   return <AppNavigator/>
}

export default RootApp
