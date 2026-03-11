import React, { useCallback, useState } from 'react'
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native'
import { ChevronRight } from 'lucide-react-native'
import { colors } from '@/theme/colors'
import { fonts } from '@/theme/fonts'
import { ACTIONS } from '../data/actions.data'
import ActionComponents from './actionComponent'
import useTranslation from '@/i18n/useTranslation'
import { moderateScale } from 'react-native-size-matters'


interface ListHeaderProps {
  onSeeAll?: () => void
}

const ListHeader: React.FC<ListHeaderProps> = ({ onSeeAll }) => {
  const [isActive, setIsActive] = useState(0)
  const {t} = useTranslation()

  const handleActionPress = useCallback((index: number) => {
    setIsActive(index)
  }, [])

  return (
    <View style={styles.body}>
      <Text style={styles.sectionTitle}>
        {t('home.quickActions')}
      </Text>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.actionsContainer}
      >
        {ACTIONS.map((value, index) => (
          <ActionComponents
            item={value}
            isActive={isActive === index}
            onPress={() => handleActionPress(index)}
            key={index}
          />
        ))}
      </ScrollView>

      <View style={styles.routeSection}>
        <Text style={styles.sectionTitle}>
          {t('home.myTrips')}
        </Text>
        <Pressable style={styles.seeMore} onPress={onSeeAll}>
          <Text style={styles.textMore}>
            {t('common.seeAll')}
          </Text>
          <ChevronRight size={16} color={colors.secondary} />
        </Pressable>
      </View>
    </View>
  )
}

export default React.memo(ListHeader)

const styles = StyleSheet.create({
  body: {
    paddingHorizontal: moderateScale(15),
    paddingTop: moderateScale(15),
    gap: moderateScale(12),
  },
  actionsContainer: {
    gap: moderateScale(10),
    paddingRight: moderateScale(5),
    paddingVertical: moderateScale(4),
  },
  sectionTitle: {
    fontSize: moderateScale(fonts.size.lg),
    fontFamily: fonts.family.semBold,
    color: colors.primaryLight,
    letterSpacing: 0.5,
  },
  routeSection: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  seeMore: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(2),
  },
  textMore: {
    fontSize: moderateScale(fonts.size.sm),
    fontFamily: fonts.family.medium,
    color: colors.secondary,
  },
})