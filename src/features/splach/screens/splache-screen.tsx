import React, { useRef, useEffect, useCallback } from 'react'
import {
  StyleSheet, Text, View, StatusBar,
  Image, Animated, Dimensions,
} from 'react-native'
import { colors } from '@/theme/colors'
import { fonts } from '@/theme/fonts'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { StackPramList } from '@/navigation/AppNavigator'

const { width } = Dimensions.get('window')
const PROGRESS_WIDTH = width - 140

const REG_IMAGE = Image.resolveAssetSource(require('@assets/images/pic/Rectangle.png'))
const LOGO      = Image.resolveAssetSource(require('@assets/images/icons/logo.png'))

const SPLASH_DURATION      = 3000
const ANIM_LOGO_DURATION   = 800
const ANIM_FADE_OUT_DURATION = 400

const SplashScreen = () => {
  const progress       = useRef(new Animated.Value(0)).current
  const logoOpacity    = useRef(new Animated.Value(0)).current
  const logoTranslateY = useRef(new Animated.Value(20)).current
  const textOpacity    = useRef(new Animated.Value(0)).current
  const screenOpacity  = useRef(new Animated.Value(1)).current

  const navigation = useNavigation<NativeStackNavigationProp<StackPramList>>()
  
 

  const startAnimations = useCallback(() => {
    Animated.parallel([
      Animated.timing(logoOpacity, {
        toValue: 1,
        duration: ANIM_LOGO_DURATION,
        useNativeDriver: true,
      }),
      Animated.timing(logoTranslateY, {
        toValue: 0,
        duration: ANIM_LOGO_DURATION,
        useNativeDriver: true,
      }),
      Animated.timing(textOpacity, {
        toValue: 1,
        duration: ANIM_LOGO_DURATION + 200,
        useNativeDriver: true,
      }),
      Animated.sequence([
        Animated.delay(400),
        Animated.timing(progress, {
          toValue: 1,
          duration: SPLASH_DURATION - 800,
          useNativeDriver: false,
        }),
      ]),
    ]).start(() => {
      Animated.timing(screenOpacity, {
        toValue: 0,
        duration: ANIM_FADE_OUT_DURATION,
        useNativeDriver: true,
      }).start(() => navigation.navigate('onBoarding'))
    })
  }, [])

  useEffect(() => {
    startAnimations()
  }, [startAnimations])

  const progressBarWidth = progress.interpolate({
    inputRange:  [0, 1],
    outputRange: [0, PROGRESS_WIDTH],
  })

  return (
    <Animated.View style={[styles.container, { opacity: screenOpacity }]}>
      <StatusBar
        backgroundColor={colors.primary}
        barStyle="light-content"
        translucent={false}
      />

      <View style={styles.splashContainer}>
        <Image style={styles.rectangleLeftTop}     source={REG_IMAGE} />
        <Image style={styles.rectangleLeftBottom}  source={REG_IMAGE} />
        <Image style={styles.rectangleRightTop}    source={REG_IMAGE} />
        <Image style={styles.rectangleRightBottom} source={REG_IMAGE} />

        <Animated.Image
          style={[styles.logo, {
            opacity: logoOpacity,
            transform: [{ translateY: logoTranslateY }],
          }]}
          source={LOGO}
        />

        <Animated.View style={{ opacity: textOpacity, alignItems: 'center' }}>
          <Text style={styles.splashText}>jorfLasfar</Text>
          <Text style={styles.splashSubText}>Mobility</Text>
          <Text style={styles.entityName}>group ocp</Text>
        </Animated.View>

        <View style={styles.progressWrapper}>
          <View style={styles.progressTrack}>
            <Animated.View style={[styles.progressBar, { width: progressBarWidth }]} />
          </View>
        </View>
      </View>
    </Animated.View>
  )
}

export default SplashScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
    paddingHorizontal: 16,
  },
  splashContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  splashText: {
    fontSize: fonts.size.xl,
    fontFamily: fonts.family.regular,
    color: colors.white,
  },
  splashSubText: {
    fontSize: fonts.size.xxl,
    fontFamily: fonts.family.regular,
    color: colors.secondary,
    marginTop: 1,
    marginBottom: 8,
    letterSpacing: 8,
  },
  entityName: {
    fontSize: fonts.size.lg,
    fontFamily: fonts.family.regular,
    color: colors.gray,
  },

  rectangleLeftTop: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: 12,
    marginTop: 10,
  },
  rectangleLeftBottom: {
    position: 'absolute',
    left: 0,
    bottom: 150,
    width: 12,
  },
  rectangleRightTop: {
    position: 'absolute',
    right: 0,
    top: 100,
    width: 12,
  },
  rectangleRightBottom: {
    position: 'absolute',
    right: 0,
    bottom: 20,
    width: 12,
  },

  logo: {
    width: 80,
    height: 80,
    marginBottom: 16,
  },

  progressWrapper: {
    marginVertical: 20,
    alignItems: 'center',
  },
  progressTrack: {
    width: PROGRESS_WIDTH,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: colors.secondary,
    borderRadius: 10,
  },
})