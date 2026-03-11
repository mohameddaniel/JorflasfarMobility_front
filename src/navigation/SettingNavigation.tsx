import { View, Text } from 'react-native'
import React from 'react'
import { createNativeStackNavigator, NativeStackNavigationProp } from '@react-navigation/native-stack'
import ProfileScreen from "@/features/driver/screens/profile";
import LanguageScreen from '@/features/driver/screens/language';
import { CompositeNavigationProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { NativeTabParamList } from './DriverNavigation';
import { fonts } from '@/theme/fonts';
import { moderateScale } from 'react-native-size-matters';


export  type SettingsStackParamsList = {
    profile:undefined
    lang:undefined
}

export type ProfileNavigationProp = CompositeNavigationProp<
  NativeStackNavigationProp<SettingsStackParamsList, 'profile'>,
  BottomTabNavigationProp<NativeTabParamList>
>

const Stack = createNativeStackNavigator<SettingsStackParamsList>()

const SettingNavigation = () => {
  return (
    <Stack.Navigator 
        screenOptions={{
          headerShown:false,
          animation:'slide_from_right'
        }}
        initialRouteName='profile'>
        <Stack.Screen
          name='profile'
          component={ProfileScreen}
        />

        <Stack.Screen
          name='lang'
          component={LanguageScreen}
        />
    </Stack.Navigator>
  )
}

export default SettingNavigation