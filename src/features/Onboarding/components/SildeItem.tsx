import { Dimensions, StyleSheet, Text, View,Image } from 'react-native'
import React from 'react'
import { OnboardingSlidesProps } from '../types/types'
import { fonts } from '@/theme/fonts'
import { colors } from '@/theme/colors'
import useTranslation from '@/i18n/useTranslation'

const {height,width} = Dimensions.get('window')

const SildeItem: React.FC<OnboardingSlidesProps> = ({item}) => {
  const {t} = useTranslation()

  return (
    <View style={styles.slide}>
      <Image source={item.image} style={styles.image}/>
      <View>
        <Text style={styles.title}>{t(item.title)}</Text>
        <Text style={styles.description}>{t(item.description)}</Text>
      </View>
    </View>
  )
}

export default SildeItem 

const styles = StyleSheet.create({
    slide: {
        width,
        alignItems:'center',
        justifyContent:'center',
        paddingHorizontal:32,
        flex:1
    },

    title:{
        fontSize:fonts.size.xxl,
        fontFamily:fonts.family.bold,
        color:colors.primary,
        textAlign:'center'
    },
    description:{
        fontSize:fonts.size.xl,
        fontFamily:fonts.family.light,
        color:colors.primaryLight,
        marginTop:8,
        textAlign:'center'
    },
    image:{
        width:width*0.4,
        height:height*0.4,
        resizeMode:'contain',
        marginBottom:32
    }
})