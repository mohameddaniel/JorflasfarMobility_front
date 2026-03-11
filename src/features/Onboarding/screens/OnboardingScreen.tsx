import React, { useRef, useState, useCallback } from 'react'
import {
  View,
  FlatList,
  TouchableOpacity,
  Text, 
  Animated, 
  StyleSheet, 
  StatusBar,
  ViewToken,
   Dimensions,
} from 'react-native'

import { colors } from '@/theme/colors'
import { fonts } from '@/theme/fonts'
import SlideItem from '../components/SildeItem'
import Dot from '../components/Dot'
import { SLIDES } from '../data/slide.data'
import { useNavigation } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { StackPramList } from '@/navigation/AppNavigator'
import useTranslation from '@/i18n/useTranslation'


const { width } = Dimensions.get('window')

const OnboardingScreen = () => {

  const [currentIndex, setCurrentIndex] = useState(0)
  const scrollX     = useRef(new Animated.Value(0)).current
  const flatListRef = useRef<FlatList>(null)
  
  const navigation = useNavigation<NativeStackNavigationProp<StackPramList>>()
  const {t} = useTranslation()

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems[0]?.index !== null) {
        setCurrentIndex(viewableItems[0].index ?? 0)
      }
    }
  ).current

  const viewabilityConfig = useRef({
    viewAreaCoveragePercentThreshold: 50,
  }).current

  const handleNext = useCallback(() => {
    if (currentIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({ index: currentIndex + 1 })
    } else {
      onFinish()
    }
  }, [currentIndex])

  const isLastSlide = currentIndex === SLIDES.length - 1
  
  const onFinish =  async () => {
       navigation.navigate('signin')

  }
  return (
    <View style={styles.container}>
      <StatusBar backgroundColor={colors.primary} barStyle="light-content" />

      {!isLastSlide && (
        <TouchableOpacity style={styles.skip} onPress={onFinish}>
          <Text style={styles.skipText}>Passer</Text>
        </TouchableOpacity>
      )}

      <FlatList
        ref={flatListRef}
        data={SLIDES}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <SlideItem item={item} />}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        bounces={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { x: scrollX } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={viewabilityConfig}
      />

      <View style={styles.footer}>
        <View style={styles.dots}>
          {SLIDES.map((_, i) => (
            <Dot key={i} index={i} scrollX={scrollX} />
          ))}
        </View>
        <TouchableOpacity
          style={styles.button}
          onPress={handleNext}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>
            {isLastSlide ? t("common.start") : t('common.next')}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default OnboardingScreen

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: colors.white 
  },
  skip: { 
    position: 'absolute', 
    top: 50, 
    right: 24, 
    zIndex: 10, 
    padding: 8, 
  },
  skipText: { 
    fontSize: fonts.size.xl, 
    color: colors.primaryLight, 
    fontFamily: fonts.family.regular 
  },
  footer: { 
    paddingHorizontal: 32, 
    paddingBottom: 50, 
    alignItems: 'center', 
    gap: 24 
  },
  dots: { 
    flexDirection: 'row', 
    alignItems: 'center' 
  },
  button: { 
    width: '100%', 
    height: 54, 
    backgroundColor: colors.primary, 
    borderRadius: 12, 
    alignItems: 'center', 
    justifyContent: 'center'
  },
  buttonText: { 
    fontSize: fonts.size.xl, 
    color: colors.white, 
    fontFamily: fonts.family.regular, 
    fontWeight: '600' 
  },
})