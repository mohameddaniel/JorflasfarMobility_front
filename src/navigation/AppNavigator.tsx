import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SignIn from '@/features/auth/screens/signIn';
import SplacheScreen from '@/features/splach/screens/splache-screen';
import OnboardingScreen from '@/features/Onboarding/screens/OnboardingScreen';
import EmployeScreen from '@/features/employe/screen/employeHome';
import DriverNavigation from './DriverNavigation';
import GPSscreen from '@/features/gps/screens/gps';

export type StackPramList = {
    signin:undefined
    driverNav:undefined
    onBoarding:undefined
    spalch:undefined
    employe:undefined
    gps:undefined
}
const Stack = createNativeStackNavigator<StackPramList>()

const AppNavigator = () => {


  return (
    <Stack.Navigator  initialRouteName = 'spalch' screenOptions={{
      headerShown:false,
      animation:'fade',
      }}>
      <Stack.Screen name='spalch' component={SplacheScreen}/>
      <Stack.Screen name='onBoarding' component={OnboardingScreen}/>
      <Stack.Screen name='signin' component={SignIn}/>
      <Stack.Screen name='driverNav' component={DriverNavigation}/>
      <Stack.Screen name='employe' component={EmployeScreen}/>
      <Stack.Screen name='gps' component={GPSscreen}/>
    </Stack.Navigator>
  )
}

export default AppNavigator
