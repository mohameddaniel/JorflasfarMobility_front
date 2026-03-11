import RootApp from '@/navigation/RootApp'
import { store } from '@/store/store'
import { NavigationContainer } from '@react-navigation/native'
import { Provider } from 'react-redux'
import {I18nProvider} from '@/i18n/useTranslation'
import { UIProvider } from '@/shared/ui'
import { SafeAreaProvider } from 'react-native-safe-area-context'


export default function App() {
  
  return (
     <Provider store={store}>
        <NavigationContainer>
          <SafeAreaProvider>
            <I18nProvider>
              <UIProvider>
                <RootApp/>
              </UIProvider>
            </I18nProvider>
            </SafeAreaProvider>
        </NavigationContainer>
     </Provider>
  )

}