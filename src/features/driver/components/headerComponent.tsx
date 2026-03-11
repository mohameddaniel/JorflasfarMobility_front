import useTranslation from "@/i18n/useTranslation";
import { colors } from "@/theme/colors";
import { fonts } from "@/theme/fonts";
import { ArrowRight, Bell, MoveRight } from "lucide-react-native";
import React from "react";
import { Image, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { moderateScale, scale } from "react-native-size-matters";

const USER_IMAGE = require("@assets/images/icons/logo.png")


const Header = () => {
  const {t} = useTranslation()

return(
  <View style={styles.header}>
    <View style={styles.userContainer}>
      <Image source={USER_IMAGE} style={styles.userImage} />
      <View style={styles.userWrapper}>
        <View style={styles.user}>
          <Text style={styles.welcome}>
            {t('home.welcome')}
          </Text>
          <Text style={styles.userName} numberOfLines={1}>Daniyale Mohammed</Text>
        </View>
        <Pressable style={styles.notificationContainer}>
          <View style={styles.dot} />
          <Bell size={26} color={colors.white} />
        </Pressable>
      </View>
    </View>

    <View style={styles.card}>
      <View style={styles.start}>
        <View style={styles.dotStart} />
        <Text style={styles.startName}>
          {t('home.nextDepartures')}
        </Text>
      </View>

      <View style={styles.routeContainer}>
        <View style={styles.routeInfos}>
          <Text style={styles.time}>7:03</Text>
          <View style={styles.placeInfos}>
            <Text style={styles.destination} numberOfLines={1} ellipsizeMode="tail">Safi</Text>
            <MoveRight size={20} color={colors.gray} />
            <Text style={styles.destination} numberOfLines={1} ellipsizeMode="tail">Jorflasfar</Text>
          </View>
        </View>

        <View style={styles.carInfos}>
          <View style={styles.car}>
            <Text style={styles.carType} numberOfLines={1} ellipsizeMode="tail">Navette N-12</Text>
            <Text style={styles.startTime}>Départ dans 25 min</Text>
          </View>
          <View style={styles.navigate}>
            <ArrowRight size={22} color={colors.primary} />
          </View>
        </View>
      </View>
    </View>
  </View>
)
}

export default React.memo(Header)

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.primary,
    paddingTop: Platform.OS === 'android' ? moderateScale(15) : moderateScale(50),
    paddingBottom: moderateScale(15),
    paddingHorizontal: moderateScale(15),
    borderBottomLeftRadius: moderateScale(30),
    borderBottomRightRadius: moderateScale(30),
  },
  userContainer: {
    flexDirection: 'row',
    gap: moderateScale(10),
    alignItems: 'center',
  },
  userImage: {
    width: scale(55),
    height: scale(55),
    borderRadius: moderateScale(50),
    resizeMode: 'cover',
  },
  userWrapper: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    overflow: 'hidden', 
  },
  user: {
    flex: 1,      
    gap: moderateScale(3),
    marginRight: moderateScale(10),
  },
  welcome: {
    color: colors.gray,
    fontSize: moderateScale(fonts.size.sm),
    fontFamily: fonts.family.regular,
    letterSpacing: 1,
  },
  userName: {
    color: colors.white,
    fontSize:moderateScale( fonts.size.lg),
    fontFamily: fonts.family.bold,
  },
  notificationContainer: {
    backgroundColor: colors.primaryLight,
    width: scale(46),
    height: scale(46),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: moderateScale(50),
    flexShrink: 0,
  },
  dot: {
    width: scale(8),
    height: scale(8),
    backgroundColor: colors.secondary,
    borderRadius: moderateScale(10),
    position: 'absolute',
    top: moderateScale(8),
    right: moderateScale(8),
  },

  card: {
    backgroundColor: colors.primaryLight,
    borderRadius: moderateScale(15),
    padding: moderateScale(15),
    marginTop: moderateScale(12),
    gap: moderateScale(8),
    overflow: 'hidden',
  },
  start: {
    flexDirection: 'row',
    gap: moderateScale(6),
    alignItems: 'center',
  },
  dotStart: {
    width: scale(8),
    height: scale(8),
    backgroundColor: colors.secondary,
    borderRadius: moderateScale(10),
  },
  startName: {
    fontSize: moderateScale(fonts.size.sm),
    fontFamily: fonts.family.medium,
    color: colors.secondary,
    letterSpacing: 0.5,
  },
  routeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between', 
    gap: moderateScale(10),
    overflow: 'hidden',
  },
  routeInfos: {
    flex: 1,  
    gap: moderateScale(4),
    overflow: 'hidden',
  },
  time: {
    fontSize: moderateScale(fonts.size.title),
    fontFamily: fonts.family.bold,
    color: colors.white,
  },
  placeInfos: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(4),
    overflow: 'hidden',
  },
  destination: {
    fontSize: moderateScale(fonts.size.md),
    fontFamily: fonts.family.medium,
    color: colors.gray,
    flexShrink: 1, 
  },
  carInfos: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: moderateScale(10),
    flexShrink: 0,  
  },
  car: {
    gap: 4,
    alignItems: 'flex-end',
  },
  carType: {
    fontSize: moderateScale(fonts.size.md),
    fontFamily: fonts.family.semBold,
    color: colors.white,
    maxWidth: 100,
  },
  startTime: {
    fontSize: moderateScale(fonts.size.sm),
    fontFamily: fonts.family.medium,
    color: colors.gray,
  },
  navigate: {
    width: scale(52),
    height: scale(52),
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.secondary,
    borderRadius: 13,
    flexShrink: 0,
  },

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
    gap: 2,
  },
  textMore: {
    fontSize: moderateScale(fonts.size.sm),
    fontFamily: fonts.family.medium,
    color: colors.secondary,
  },
})