import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { colors } from '@/theme/colors'


export interface GPSComponentProps {

}

const   GPScomponent = ()  => {
  return (
    <View style={styles.container}>
      <Text>GPScomponet</Text>
    </View>
  )
}


export default GPScomponent

const styles = StyleSheet.create({
    container:{
        position:'absolute',
        width:'100%',
        height:'100%',
        backgroundColor:colors.white,
        zIndex:999
    }
})