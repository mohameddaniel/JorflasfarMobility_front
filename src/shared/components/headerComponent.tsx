import { Pressable, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { ArrowLeft, ChevronLeft, MoveLeft } from 'lucide-react-native'
import { moderateScale } from 'react-native-size-matters'
import { colors } from '@/theme/colors'
import { fonts } from '@/theme/fonts'
import useTranslation from '@/i18n/useTranslation'

interface HeaderProps {
    onPress:() => void
    title:string
}

const Header:React.FC<HeaderProps> = ({onPress,title}) => {
    const {t} = useTranslation()
  return (
    <View style={styles.container}>
    <Pressable
        onPress={onPress}
        style={({pressed}) => [
            styles.button,
            pressed && styles.buttonPressed
        ]}>
        <ChevronLeft size={moderateScale(28)} color={colors.primary}/>
    </Pressable>
     <Text style={styles.text}>
        {title}
     </Text>
    </View>
  )
}

export default Header

const styles = StyleSheet.create({
    container:{
        flexDirection:'row',
        gap:moderateScale(15),
        alignItems:'center',
    },
    text:{
        fontSize:moderateScale(fonts.size.xxl),
        fontFamily:fonts.family.medium,
        color:colors.primary,
    },
    buttonPressed:{
        opacity:0.5,
        transform:[{scale:0.95}]
    },
    button:{
        padding:moderateScale(5)
    }
})