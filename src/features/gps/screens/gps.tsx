import { ActivityIndicator, Pressable, StatusBar, StyleSheet, Text, View } from 'react-native'
import React, { useCallback } from 'react'
import LottieView from "lottie-react-native";
import { colors } from '@/theme/colors';
import useTranslation from '@/i18n/useTranslation';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import { fonts } from '@/theme/fonts';
import { useNavigation } from '@react-navigation/native';
import { CircleX } from 'lucide-react-native';
import { useEnableGPS } from '../hooks/useEnableGPS';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { StackPramList } from '@/navigation/AppNavigator';

const GPSscreen = () => {
    const navigation = useNavigation<NativeStackNavigationProp<StackPramList>>()
    const {t} = useTranslation()
    const {enableGPS,loading} = useEnableGPS()

    const handleGpsActive = async () =>  {
        await enableGPS()
        navigation.navigate('driverNav')
    }
    
  return (
    <View style={styles.container}>
      <StatusBar
        animated
        backgroundColor={colors.primary}
        barStyle={'light-content'}/>
      <Pressable 
        onPress={() => navigation.navigate('driverNav')}
        style={({pressed}) => [
            styles.caneclButton,
            pressed && styles.buttonActive
        ]}>
        <CircleX color={colors.primary} size={moderateScale(26)}/>
      </Pressable>
      <LottieView
        source={require('@assets/lottie/gps.json')}
        style={styles.lottie}
        autoPlay
        loop/>

      <View style={styles.gpsContainer}> 
        <Text style={styles.title}>
            {t('gps.title')}
        </Text>
        <Text style={styles.text}>
            {t('gps.text')}
        </Text>
      </View>

      <Pressable 
        onPress={handleGpsActive}
        collapsable
        style={({pressed}) => [
            styles.button,
            pressed && styles.buttonActive
        ]}>
        {loading ? (
            <ActivityIndicator size={'small'} color={colors.white}/>
        ):(
            <Text style={styles.textButton}>
                {t('gps.button')}
            </Text>
        )}
      </Pressable>
    </View>
  )
}

export default GPSscreen

const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:colors.white,
        alignItems:'center',
        justifyContent:'space-between',
        padding:moderateScale(20),
        gap:moderateScale(5)
    },
    lottie:{
        width:'50%',
        height:'50%'
    },
    gpsContainer:{
        alignItems:'center',
        justifyContent:'center'
    },
    title:{
        fontSize:moderateScale(fonts.size.xxl),
        fontFamily:fonts.family.bold,
        color:colors.primary
    },
    text:{
        fontSize:moderateScale(fonts.size.lg),
        fontFamily:fonts.family.regular,
        color:colors.primary,
        textAlign:'center'
    },
    button:{
        marginVertical:moderateScale(10),
        alignSelf:'stretch',
        height:verticalScale(50),
        backgroundColor:colors.primary,
        borderRadius:moderateScale(10),
        alignItems:'center',
        justifyContent:'center'
    },
    textButton:{
        fontSize:moderateScale(fonts.size.lg),
        fontFamily:fonts.family.regular,
        color:colors.white
    },
    caneclButton:{
        alignSelf:'flex-end',
        padding:moderateScale(10)
    },
    buttonActive:{
        opacity:0.9,
        transform:[{scale:0.95}]
    }
})