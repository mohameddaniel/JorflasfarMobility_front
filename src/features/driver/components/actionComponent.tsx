import { StyleSheet, Text, Pressable, View } from 'react-native'
import React, { useCallback } from 'react'
import { ActionComponentsProps } from '../types/types'
import { colors } from '@/theme/colors'
import { fonts } from '@/theme/fonts'

const ActionComponents: React.FC<ActionComponentsProps> = ({ item, isActive, onPress }) => {

  const handlePress = useCallback(() => {
    onPress?.()
  }, [onPress])

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [
        styles.cardContainer,
        isActive && styles.backgroundActive,
        pressed && styles.pressed
      ]}
    >
      <item.icon size={26} color={isActive ? colors.primary : colors.white} />
      <Text numberOfLines={1} style={[styles.title, isActive && styles.textActive]}>
        {item?.title}
      </Text>
      <Text numberOfLines={1} style={[styles.subtitle, isActive && styles.textActive]}>
        {item?.subtitle}
      </Text>
    </Pressable>
  )
}

export default React.memo(ActionComponents)

const styles = StyleSheet.create({
  cardContainer: {
    height: 80,
    width: 80,
    backgroundColor: colors.primary,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  title: {
    fontSize: fonts.size.sm,   
    fontFamily: fonts.family.bold,
    color: colors.white,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: fonts.size.xs,  
    fontFamily: fonts.family.medium,
    color: colors.white,
    textAlign: 'center',
  },
  backgroundActive: {
    backgroundColor: colors.secondary,
  },
  textActive: {
    color: colors.primary,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.96 }],
  },
})