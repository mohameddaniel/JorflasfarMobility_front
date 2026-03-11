import { StyleSheet, Text, View, Pressable } from 'react-native'
import React, { useCallback } from 'react'
import { RouteComponentsProps } from '../types/types'
import { colors } from '@/theme/colors'
import { Clock, MapPin, MoveRight, Users } from 'lucide-react-native'
import { fonts } from '@/theme/fonts'

const RouteComponent: React.FC<RouteComponentsProps> = ({ item, onPress }) => {


  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.route, pressed && styles.routePressed]}
    >
      <View style={styles.timeContainer}>
        <Clock size={24} color={colors.primary} />
        <Text style={styles.time} numberOfLines={1}>{item?.time}</Text>
      </View>

      <View style={styles.routeInfos}>

        <View style={styles.navigationRow}>
          <Text style={styles.depart} numberOfLines={1} ellipsizeMode="tail">
            {item?.depart}
          </Text>
          <MoveRight size={16} color={colors.primary} style={styles.arrow} />
          <Text style={styles.depart} numberOfLines={1} ellipsizeMode="tail">
            {item?.destination}
          </Text>
        </View>

        <Text style={styles.car} numberOfLines={1}>{item?.carType}</Text>

        <View style={styles.metaRow}>
          <View style={styles.metaItem}>
            <MapPin size={14} color={colors.primaryLight} />
            <Text style={styles.locationInfos} numberOfLines={1} ellipsizeMode="tail">
              {item?.location}
            </Text>
          </View>

          <View style={styles.metaItem}>
            <Users size={14} color={colors.primaryLight} />
            <Text style={styles.locationInfos} numberOfLines={1}>
              {item?.numberOfPassger} passagers
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.statusContainer}>
        <Text style={styles.status} numberOfLines={2} ellipsizeMode="tail">
          {item?.status}
        </Text>
      </View>
    </Pressable>
  )
}

export default React.memo(RouteComponent, (prev, next) => {
  return (
    prev.item?.id === next.item?.id &&
    prev.item?.status === next.item?.status
  )
})

const styles = StyleSheet.create({
  route: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    padding: 12,
    marginVertical: 5,
    marginHorizontal: 10,
    gap: 10,
    borderRadius: 15,
    overflow: 'hidden',
  },
  routePressed: {
    opacity: 0.85,
    transform: [{ scale: 0.99 }],
  },

  timeContainer: {
    backgroundColor: colors.semWhite,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    gap: 4,
    minWidth: 60,
  },
  time: {
    fontSize: fonts.size.sm,
    fontFamily: fonts.family.medium,
    color: colors.primary,
    textAlign: 'center',
  },

  routeInfos: {
    flex: 1,      
    gap: 4,
    overflow: 'hidden',
  },
  navigationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    overflow: 'hidden',
  },
  arrow: {
    flexShrink: 0, 
  },
  depart: {
    fontSize: fonts.size.md, 
    fontFamily: fonts.family.semBold,
    color: colors.primary,
    flexShrink: 1,  
  },
  car: {
    fontSize: fonts.size.sm,
    fontFamily: fonts.family.medium,
    color: colors.primaryLight,
  },

  metaRow: {
    flexDirection: 'row',
    gap: 10,
    flexWrap: 'wrap',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    flexShrink: 1,  
  },
  locationInfos: {
    fontSize: fonts.size.sm,
    fontFamily: fonts.family.medium,
    color: colors.primaryLight,
    flexShrink: 1,
  },

  statusContainer: {
    maxWidth: 70,   
    alignItems: 'flex-end',
  },
  status: {
    fontSize: fonts.size.xs,
    fontFamily: fonts.family.medium,
    color: colors.primaryLight,
    textAlign: 'right',
  },
})