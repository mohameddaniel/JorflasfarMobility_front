import { FlatList, StyleSheet, View, StatusBar } from 'react-native'
import React, {useCallback } from 'react'
import { colors } from '@/theme/colors'
import { routesData } from '../data/route.data'
import RouteComponent from '../components/routeComponent'
import HeaderComponent from '../components/headerComponent'
import ListHeaderComponent from '../components/listHeaderComponent'



const DriverScreen = () => {

  const renderItem = useCallback(({ item }:any) => (
    <RouteComponent item={item} onPress={() => {}} />
  ), [])

   const keyExtractor = useCallback((item:any) => item?.id?.toString(), [])
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={colors.primary}
        translucent={false}
      />
      <FlatList
        data={routesData}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        ListHeaderComponent={
          <>
            <HeaderComponent/>
            <ListHeaderComponent />
          </>
        }
        contentContainerStyle={styles.flatListContent}
        showsVerticalScrollIndicator={false}
        removeClippedSubviews
        windowSize={5}
        initialNumToRender={10}
        maxToRenderPerBatch={5}
        updateCellsBatchingPeriod={30}
      />
    </View>
  )
}

export default DriverScreen

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  flatListContent: {
    paddingBottom: 20,
    minHeight:'100%'
  },
})