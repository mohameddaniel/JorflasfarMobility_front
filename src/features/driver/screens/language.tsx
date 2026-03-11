import { StyleSheet, Text, View, Pressable, Image } from 'react-native'
import React, { useState, useCallback, useEffect } from 'react'
import { moderateScale, scale } from 'react-native-size-matters'
import { fonts } from '@/theme/fonts'
import { colors } from '@/theme/colors'
import { Check } from 'lucide-react-native'
import Header from '@/shared/components/headerComponent'
import { useNavigation } from '@react-navigation/native'
import { ProfileNavigationProp } from '@/navigation/SettingNavigation'
import { LANGUAGES } from '../data/language.data'
import useTranslation from '@/i18n/useTranslation'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { STORAGE_KEY } from '@/utils/constants'
import { useToast } from '@/shared/ui'


/**
 * 
 * 1 biometric 
 * 2 contact us 
 * privacy
 * version 
 */

const LanguageScreen = () => {
  const [selected, setSelected] = useState<string>('fr')
  const navigation = useNavigation<ProfileNavigationProp>()
  const {setLocale,t} = useTranslation()
  const toast = useToast()


  useEffect(() => {
    const getLang = async() => {
      const lang = await AsyncStorage.getItem(STORAGE_KEY)
      setSelected(lang as string)
    }

    getLang()
  },[])

  const handleSelect = useCallback((id: string) => {
    setSelected(id)
  }, [])

  const handleConfirm = useCallback( async() => {
    await setLocale(selected)
    toast.show({
      type:'success',
      position:'top',
      duration:1000,
      message:`${t('settings.language_updated')}`,
      subtitle:`${t('settings.language_changed_successfully')}`,
    })

    navigation.goBack()
  }, [selected])

  return (
    <View style={styles.container}>
      <Header
        onPress={() => navigation.goBack() }
        title= {`${t('settings.language')}`} />
      <View style={styles.header}>
        <Text style={styles.title}>
          {t('settings.selectLanguage')}
        </Text>
        <Text numberOfLines={2} style={styles.description}>
          Sélectionnez votre langue préférée pour utiliser{' '}
          <Text style={styles.appName}>JlMobility</Text>
        </Text>
      </View>

      <View style={styles.listContainer}>
        {LANGUAGES.map((lang) => {
          const isSelected = selected === lang.id

          return (
            <Pressable
              key={lang.id}
              onPress={() => handleSelect(lang.id)}
              style={({ pressed }) => [
                styles.card,
                isSelected && styles.cardActive,
                pressed && styles.cardPressed,
              ]}
            >
              <Image
                source={lang.flag}
                style={styles.flagImage}/>

              <View style={styles.labelContainer}>
                <Text style={[styles.langLabel, isSelected && styles.langLabelActive]}>
                  {lang.label}
                </Text>
                <Text style={[styles.langSubLabel, isSelected && styles.langSubLabelActive]}>
                  {lang.localLabel}
                </Text>
              </View>

              <View style={[styles.checkCircle, isSelected && styles.checkCircleActive]}>
                {isSelected && <Check size={14} color={colors.white} strokeWidth={3} />}
              </View>
            </Pressable>
          )
        })}
      </View>

      <Pressable
        onPress={handleConfirm}
        style={({ pressed }) => [
          styles.button,
          pressed && styles.buttonPressed
        ]}
      >
        <Text style={styles.buttonText}>Confirmer</Text>
      </Pressable>

    </View>
  )
}

export default LanguageScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    padding: moderateScale(20),
  },

  header: {
    alignItems: 'center',
    paddingVertical: moderateScale(20),
    gap: moderateScale(8),
  },
  title: {
    fontSize: moderateScale(fonts.size.xl),
    fontFamily: fonts.family.semBold,
    color: colors.primary,
  },
  description: {
    fontSize: moderateScale(fonts.size.md),
    fontFamily: fonts.family.regular,
    color: colors.primaryLight,
    textAlign: 'center',
    lineHeight: moderateScale(22),
  },
  appName: {
    fontFamily: fonts.family.bold,
    fontSize: moderateScale(fonts.size.md),
    color: colors.secondary,
    letterSpacing: 1,
  },

  listContainer: {
    flex: 1,
    gap: moderateScale(12),
    marginTop: moderateScale(10),
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: moderateScale(16),
    borderRadius: moderateScale(14),
    borderWidth: 2,
    borderColor: colors.primaryLight + '40',
    backgroundColor: colors.white,
    gap: moderateScale(14),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  cardActive: {
    borderColor: colors.secondary,
    backgroundColor: colors.icon.secondary,
  },
  cardPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },

  flag: {
    fontSize: moderateScale(36),
  },

  labelContainer: {
    flex: 1,
    gap: moderateScale(2),
  },
  langLabel: {
    fontSize: moderateScale(fonts.size.lg),
    fontFamily: fonts.family.semBold,
    color: colors.primary,
  },
  langLabelActive: {
    color: colors.secondary,
  },
  langSubLabel: {
    fontSize: moderateScale(fonts.size.sm),
    fontFamily: fonts.family.regular,
    color: colors.primaryLight,
  },
  langSubLabelActive: {
    color: colors.secondary + 'CC',
  },

  checkCircle: {
    width: scale(24),
    height: scale(24),
    borderRadius: moderateScale(12),
    borderWidth: 2,
    borderColor: colors.primaryLight + '60',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkCircleActive: {
    backgroundColor: colors.secondary,
    borderColor: colors.secondary,
  },

  button: {
    backgroundColor: colors.primary,
    paddingVertical: moderateScale(16),
    borderRadius: moderateScale(14),
    alignItems: 'center',
    marginTop: moderateScale(10),
    marginBottom: moderateScale(10),
    shadowColor: colors.secondary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonPressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    fontSize: moderateScale(fonts.size.lg),
    fontFamily: fonts.family.bold,
    color: colors.white,
    letterSpacing: 0.5,
  },
  flagImage:{
    width:scale(30),
    height:scale(30),
    resizeMode:'contain'
  }
})