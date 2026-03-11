import { Animated, StyleSheet } from 'react-native'
import React from 'react'
import { DotProps } from '../types/types'
import { SLIDE_WIDTH } from '@/utils/constants'
import { colors } from '@/theme/colors'


const Dot:React.FC<DotProps> = ({index,scrollX}) => {

  const dotWidth = scrollX.interpolate({
    inputRange:[(index - 1)*SLIDE_WIDTH, index*SLIDE_WIDTH, (index + 1)*SLIDE_WIDTH],
    outputRange:[8,24,8],
  })

  const opacity = scrollX.interpolate({
    inputRange:[(index - 1)*SLIDE_WIDTH, index*SLIDE_WIDTH, (index + 1)*SLIDE_WIDTH],
    outputRange:[0.3,1,0.3],
  })

  return (
    <Animated.View style={[styles.dot, { width: dotWidth, opacity }]} />
  )
}

export default Dot

const styles = StyleSheet.create({
    dot:{
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.secondary,
        marginHorizontal: 3,
    }
})