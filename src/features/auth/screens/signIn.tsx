import { StyleSheet,
    Text,
    View,
    Image,
    StatusBar,
    TouchableOpacity,
    Alert,
    ScrollView,
    TextInput
 } from 'react-native'
import React, { useCallback, useEffect } from 'react'
import { APP_NAME, ORG_NAME } from '@/utils/constants'
import { colors } from '@/theme/colors'
import { fonts } from '@/theme/fonts'
import { EyeClosed, User } from 'lucide-react-native'
import BiometricButton from '../components/BiometricButton'
import { useBiometric } from '../hooks/useBiometic'
import { getBiometricsEnabled } from '@/shared/storage.api'
import { useNavigation } from '@react-navigation/native'
import { StackPramList } from '@/navigation/AppNavigator'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import useTranslation from '@/i18n/useTranslation'
import { ROLES } from '../data/role.data'
import  DeviceInfo from 'react-native-device-info'

const APP_LOGO = require('@/assets/images/icons/logo.png')
const ORG_LOGO = require('@/assets/images/icons/ocp.png')


const SignIn = () => {

  const [active, setActive] = React.useState<number>(ROLES[0].id)
  const [biometricEnabled, setBiometricEnabled] = React.useState(false)
  const navigation = useNavigation<NativeStackNavigationProp<StackPramList>>()
  const { biometryType, error,isAvailable,isLoading, authenticate } = useBiometric()
  const {t} = useTranslation()

  const handleBiometric = useCallback(async () => {
    const success = await authenticate()
    if (success) {
      Alert.alert("success", "Authentification réussie !")
    } else {
      Alert.alert('Échec', 'Authentification échouée. Réessayez.')
    }
  }, [authenticate])

  useEffect(() => {
   getBiometricsEnabled().then(setBiometricEnabled)
  }, [])

  const handleSubmit = async () => {
    const isEnabled = await DeviceInfo.isLocationEnabled()
    if(isEnabled) navigation.navigate("driverNav")
    else navigation.navigate('gps')
  }

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={colors.primary} barStyle="light-content" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{paddingBottom:20,minHeight:'100%'}}>
      <View style={styles.header}>
         <Image style={styles.logo} source={APP_LOGO}/>
         <Text style={styles.appName}> {APP_NAME} </Text>
         <Text style={styles.orgName}> {ORG_NAME} </Text>
      </View>

      <View style={styles.ButtonsContainer}>
        {
          ROLES.map((item,index)=>(
            <TouchableOpacity 
              onPress={() => setActive(item.id)}
              key={index} 
              style={[styles.button, active === item.id ? styles.activeButton : null]}>
              <Text style={[styles.buttonText, active === item.id ? styles.activeButtonText : null]}>{t(item.value)}</Text>
            </TouchableOpacity>
          ))
        }
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>{t('auth.matricule')}</Text>
        <View style={styles.inputWrapper}>
          <User size={20} color={colors.gray} />
          <TextInput
              placeholder={t('auth.matricule')}
              placeholderTextColor={colors.gray}
              style={styles.input}
          />
        </View>
       </View>

       <View style={styles.inputContainer}>
        <Text style={styles.label}>
          {t('auth.password')}
        </Text>
        <View style={styles.inputWrapper}>
          <User size={20} color={colors.gray} />
          <TextInput
              placeholder={t('auth.placeholder')}
              placeholderTextColor={colors.gray}
              style={styles.input}
          />
            <TouchableOpacity>
                <EyeClosed size={20} color={colors.primary} />
            </TouchableOpacity>
        </View>
       </View>
      <Text style={styles.pwdForgot}>
        {t('auth.forgotPassword')}
      </Text>

      <View style={styles.ConnectButtonContainer}>
         <TouchableOpacity 
            onPress={() => handleSubmit()}
            style = {[styles.button,styles.ConnectButton]}>
           <Text style={styles.ConnectButtonText}>
            {t('auth.login')}
           </Text>
         </TouchableOpacity>
         {isAvailable && biometricEnabled && (
          <BiometricButton
            biometryType={biometryType}
            isLoading={isLoading}
            onPress={() => handleBiometric() }
          />  )}
      </View>

      <View style={styles.speratorContainer}>
        <View style={styles.speratorLine}/>
        <Text style={styles.speratorText}>
          {t('common.or')}
        </Text>
        <View style={styles.speratorLine}/>
      </View>
      
      <TouchableOpacity style={[styles.ConnectButtonContainer, styles.OCPbutton]} >
          <Image style={styles.OCPLogo} source={ORG_LOGO}/>
          <Text style={styles.OCPButtonText}>Se connecter avec ocp group</Text>
      </TouchableOpacity>
      <Text style={styles.copyrightText}>Plateforme sécurisée · Groupe OCP © 2026</Text>
      </ScrollView>
    </View>
  )
}

export default SignIn

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexGrow:1,
    justifyContent:'flex-start',
    backgroundColor: colors.white
  },
  header: {
    alignItems: 'center',
    paddingVertical:20,
    backgroundColor:colors.primary,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
  },
  logo:{
    width:80,
    height:80,
    paddingVertical:6,
    resizeMode:'contain'
  },
  appName:{
    fontSize:fonts.size.xl,
    color:colors.white,
    fontFamily:fonts.family.bold
  },
  orgName:{
    fontSize:fonts.size.lg,
    color:colors.gray,
    fontFamily:fonts.family.light
  },
  ButtonsContainer:{
    flexDirection:'row',
    gap:10,
    backgroundColor:colors.semWhite,
    height:45,
    marginHorizontal:20,
    borderRadius:10,
    alignItems:'center',
    justifyContent:'center',
    marginTop:20
  },
  button:{
    flex:1,
    backgroundColor:colors.semWhite,
    height:40,
    alignItems:'center',
    justifyContent:'center',
    borderRadius:15
  },
  buttonText:{
    color:colors.primaryLight,
    fontSize:fonts.size.xl,
    fontFamily:fonts.family.semBold,

  },
  activeButton:{
    backgroundColor:colors.primary
  },
  activeButtonText:{
    color:colors.white
  },

  pwdForgot:{
    textAlign:'right',
    paddingHorizontal:20,
    marginTop:10,
    color:colors.secondary,
    fontSize:fonts.size.sm,
    fontFamily:fonts.family.semBold
  },
  ConnectButton:{
    width:'70%',
    height:50,
    backgroundColor:colors.secondary,
  },
  ConnectButtonContainer:{
    paddingHorizontal:20,
    marginVertical:20,
    alignItems:'center',
    alignSelf:'center',
    flexDirection:'row',
    gap:10,
  },
  ConnectButtonText:{
    color:colors.primary,
    fontSize:fonts.size.xl,
    fontFamily:fonts.family.semBold
  },
  speratorContainer:{
    flexDirection:'row',
    alignItems:'center',
    gap:10,
    width:'80%',
    alignSelf:'center',
    marginHorizontal:20,
    marginVertical:10
  },
  speratorLine:{
    flex:1,
    height:0.5,
    backgroundColor:colors.gray
  },
  speratorText:{
    color:colors.gray,
    fontSize:fonts.size.sm,
    fontFamily:fonts.family.regular
  },
  OCPLogo:{
      width:30,
      height:30,
      resizeMode:'contain'
  },
  OCPButtonText:{
    color:colors.secondary,
    fontSize:fonts.size.lg,
    fontFamily:fonts.family.semBold
  },
  copyrightText:{
    textAlign:'center',
    color:colors.gray,
    fontSize:fonts.size.sm,
    fontFamily:fonts.family.regular,
    marginTop:20
  },
  OCPbutton:{
    backgroundColor:colors.semWhite,
    height:50,
    width:'85%',
    paddingHorizontal:20,
    borderRadius:15,
  },
  inputContainer:{
    marginHorizontal:20,
    marginVertical:10
  },
  label:{
    fontSize:fonts.size.lg,
    fontFamily:fonts.family.semBold,
    color:colors.primaryLight,
  },
  inputWrapper:{
    flexDirection:'row',
    alignItems:'center',
    gap:10,
    backgroundColor:colors.semWhite,
    height:50,
    marginTop:10,
    borderRadius:10,
    paddingHorizontal:10
    },
  input:{
    flex:1,
    fontSize:fonts.size.lg,
    color:colors.gray,
    fontFamily:fonts.family.regular
    },
})