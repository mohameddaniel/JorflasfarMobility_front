
import React, { memo, useCallback } from 'react'
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  StatusBar,
  Platform,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Globe,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Bell,
  Phone,
  Building2,
  SquarePen,
} from 'lucide-react-native'
import { colors } from '@/theme/colors'
import { fonts } from '@/theme/fonts'
import RowSection from '../components/RowSectionComponent'
import {scale,verticalScale,moderateScale} from 'react-native-size-matters';
import { useNavigation } from '@react-navigation/native'
import { ProfileNavigationProp} from '@/navigation/SettingNavigation'

const ProfileScreen: React.FC = () => {
  const navigation = useNavigation<ProfileNavigationProp>()
  const insets = useSafeAreaInsets()
  const handleBack = useCallback(() => navigation.goBack(), [])
  const handleEdit        = useCallback(() => {}, [])
  const handleEmail       = useCallback(() => {}, [])
  const handlePhone       = useCallback(() => {}, [])
  const handleDepartment  = useCallback(() => {}, [])
  const handleSite        = useCallback(() => {}, [])
  const handleNotifs      = useCallback(() => {}, [])
  const handleLanguage    = useCallback(() => navigation.navigate('lang'), [])
  const handlePassword    = useCallback(() => {}, [])
  const handleLogout      = useCallback(() => {}, [])

  return (
    <View style={styles.root}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={colors.primary}
        translucent={false}
      />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: insets.bottom + 24 },
        ]}
        showsVerticalScrollIndicator={false}
        bounces={Platform.OS === 'ios'}
        overScrollMode="never"
      >

        <View style={[styles.header, { paddingTop: insets.top + 12 }]}>
          <Pressable
            style={({ pressed }) => [styles.headerBtn, pressed && { opacity: 0.7 }]}
            onPress={handleBack}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Retour"
          >
            <ChevronLeft size={moderateScale(22)} color={colors.white} strokeWidth={2.5} />
          </Pressable>

          <Text style={styles.headerTitle}>Mon Profil</Text>

          <Pressable
            style={({ pressed }) => [styles.headerBtnSecondary, pressed && { opacity: 0.7 }]}
            onPress={handleEdit}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel="Modifier le profil"
          >
            <SquarePen size={moderateScale(20)} color={colors.secondary} strokeWidth={2} />
          </Pressable>
        </View>

        <View style={styles.identity}>
          <View style={styles.avatarRing}>
            <View style={styles.avatarCore}>
              <Text style={styles.avatarInitials}>MD</Text>
            </View>
          </View>

          <View style={styles.userContainer}>
            <BadgeCheck size={moderateScale(18)} color={colors.secondary} />
            <Text style={styles.userName}>Daniyale Mohammed</Text>
          </View>
          <Text style={styles.userRole}>Chauffeur · GARAGE OCP</Text>
          <Text style={styles.matricule}>Matricule : OCP-24324F</Text>
        </View>

        <View style={styles.statsCard}>
           <View style={styles.statBlock}>
            <Text style={styles.statValue}>142</Text>
            <Text style={styles.statLabel}>Trajet</Text>
          </View>
          <View style={styles.sep} />

           <View style={styles.statBlock}>
            <Text style={styles.statValue}>4.5</Text>
            <Text style={styles.statLabel}>Note</Text>
          </View>
         <View style={styles.sep} />

           <View style={styles.statBlock}>
            <Text style={styles.statValue}>3 ans</Text>
            <Text style={styles.statLabel}>Ancienneté</Text>
          </View>
        </View>

        <SectionBlock title="INFORMATIONS PERSONNELLES">
          <RowSection
            title="Adresse email"
            data="user@gmail.com"
            leftColor={colors.blue}
            backgroundColor={colors.icon.primary}
            rightColor={colors.gray}
            LeftIcon={Mail}
            onPress={handleEmail}
          />
          <RowSection
            title="Téléphone"
            data="+212 7 70 66 48 22"
            leftColor={colors.secondary}
            backgroundColor={colors.icon.secondary}
            rightColor={colors.gray}
            LeftIcon={Phone}
            onPress={handlePhone}
          />
          <RowSection
            title="Département"
            data="Direction Industrielle"
            leftColor={colors.garDark}
            backgroundColor={colors.icon.light}
            rightColor={colors.gray}
            LeftIcon={Building2}
            onPress={handleDepartment}
          />
          <RowSection
            title="Site"
            data="Jorf Lasfar — Zone 4"
            leftColor={colors.orange}
            backgroundColor={colors.icon.gray}
            rightColor={colors.gray}
            LeftIcon={MapPin}
            onPress={handleSite}
          />
        </SectionBlock>

        <SectionBlock title="PARAMÈTRES">
          <RowSection
            title="Notifications push"
            data="Rappels départ & retards"
            leftColor={colors.secondary}
            backgroundColor={colors.icon.secondary}
            rightColor={colors.gray}
            LeftIcon={Bell}
            onPress={handleNotifs}
          />
          <RowSection
            title="Langue"
            data="Français"
            leftColor={colors.garDark}
            backgroundColor={colors.icon.light}
            rightColor={colors.gray}
            LeftIcon={Globe}
            onPress={handleLanguage}
          />
          <RowSection
            title="Mot de passe"
            data="Modifier le mot de passe"
            leftColor={colors.blue}
            backgroundColor={colors.icon.primary}
            rightColor={colors.gray}
            LeftIcon={Lock}
            onPress={handlePassword}
          />
        </SectionBlock>

        <Pressable
          style={({ pressed }) => [styles.logoutRow, pressed && styles.rowPressed]}
          onPress={handleLogout}
          android_ripple={{ color: '#FEE2E222' }}
          accessibilityRole="button"
          accessibilityLabel="Se déconnecter"
        >
          <View style={styles.logoutLeft}>
            <View style={styles.logoutIcon}>
              <LogOut size={20} color={colors.error} strokeWidth={2} />
            </View>
            <Text style={styles.logoutText}>Se déconnecter</Text>
          </View>
          <ChevronRight size={18} color={colors.error} />
        </Pressable>

      </ScrollView>
    </View>
  )
}

export  default ProfileScreen


const SectionBlock = memo<{ title: string; children: React.ReactNode }>(
  ({ title, children }) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      <View style={styles.sectionCard}>{children}</View>
    </View>
  ),
)


const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor:colors.semWhite,
  },
  scroll: {
    flex:1,
  },
  scrollContent: {
    flexGrow:1,
  },

  header: {
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    backgroundColor:colors.primary,
    paddingHorizontal:moderateScale(16),
    paddingBottom:moderateScale(20),
  },
  headerBtn: {
    padding:moderateScale(8),
    borderRadius:moderateScale(12),
    backgroundColor: colors.primaryLight,
  },
  headerBtnSecondary: {
    padding:moderateScale(8),
    borderRadius:moderateScale(12),
    backgroundColor: colors.secondaryLight,
  },
  headerTitle: {
    fontSize:moderateScale(fonts.size.xl),
    fontFamily:fonts.family.semBold,
    color:colors.white,
    letterSpacing: 0.3,
  },

  identity: {
    backgroundColor: colors.primary,
    alignItems:'center',
    paddingBottom:moderateScale(28),
    gap:moderateScale(6),
  },
  avatarRing: {
    width:scale(112),
    height:scale(112),
    borderRadius:moderateScale(56),
    backgroundColor: colors.secondaryLight,
    alignItems:'center',
    justifyContent:'center',
    marginBottom:moderateScale(4)
  },
  avatarCore: {
    width:scale(100),
    height:scale(100),
    borderRadius:moderateScale(50),
    backgroundColor: colors.primary,
    alignItems:'center',
    justifyContent:'center',
    borderWidth:moderateScale(4),
    borderColor:colors.secondary,
  },
  avatarInitials: {
    fontSize:moderateScale(fonts.size.title),
    color:colors.white,
    fontFamily:fonts.family.bold,
    letterSpacing:4,
  },
  userContainer: {
    flexDirection:'row',
    alignItems:'center',
    gap:moderateScale(4),
  },
  userName: {
    fontSize:moderateScale(fonts.size.xl),
    color:colors.white,
    fontFamily:fonts.family.semBold,
  },
  userRole: {
    fontSize: moderateScale(fonts.size.lg) ,
    color:colors.secondary,
    fontFamily:fonts.family.semBold,
  },
  matricule: {
    fontSize:moderateScale(fonts.size.md),
    color: colors.gray,
    fontFamily: fonts.family.regular,
  },
  statsCard: {
    flexDirection:'row',
    alignItems:'center',
    justifyContent:  'center',
    backgroundColor: colors.white,
    marginHorizontal:moderateScale(20),
    marginTop:moderateScale(-20),
    borderRadius:moderateScale(16),
    padding:moderateScale(16),
    gap:moderateScale(20),
    elevation:4
  },
  statBlock: {
    flex:1,
    alignItems:'center',
    justifyContent:'center',
    gap:moderateScale(2),
  },
  statValue: {
    fontSize:moderateScale(fonts.size.xxl),
    fontFamily: fonts.family.bold,
    color:colors.secondary,
  },
  statLabel: {
    fontSize:moderateScale(fonts.size.xs),
    fontFamily:fonts.family.medium,
    color:colors.primaryLight,
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  sep: {
    width:scale(1),
    height:verticalScale(44),
    backgroundColor: colors.secondary,
    opacity:0.4,
  },

  section: {
    marginTop:moderateScale(10),
    paddingHorizontal:moderateScale(16),
    gap:moderateScale(8),
  },
  sectionTitle: {
    fontSize:moderateScale(fonts.size.sm),
    fontFamily:fonts.family.medium,
    color:colors.primaryLight,
    textTransform: 'uppercase',
    letterSpacing: 1,
    paddingLeft:moderateScale(4),
  },
  sectionCard: {
    backgroundColor: colors.white,
    borderRadius:moderateScale(16),
    overflow:'hidden',
  },
  rowContainer: {
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    paddingVertical:moderateScale(12),
    paddingHorizontal:moderateScale(14),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.semWhite,
  },
  rowPressed: {
    backgroundColor: colors.semWhite,
  },
  rowLeft: {
    flexDirection:'row',
    alignItems:'center',
    gap:moderateScale(12),
    flex:1,
  },
  iconWrap: {
    width:scale(50),
    height:verticalScale(40),
    borderRadius:10,
    alignItems:'center',
    justifyContent: 'center',
    flexShrink:0,
  },
  rowTexts: {
    flex:1,
  },
  rowTitle: {
    fontSize:moderateScale(fonts.size.md),
    fontFamily:fonts.family.medium,
    color:colors.gray,
    marginBottom:verticalScale(2),
  },
  rowData: {
    fontSize:moderateScale(fonts.size.lg),
    fontFamily:fonts.family.semBold,
    color:colors.primary,
  },

  logoutRow: {
    flexDirection:'row',
    alignItems: 'center',
    justifyContent:'space-between',
    marginHorizontal:moderateScale(16),
    marginTop:moderateScale(10),
    backgroundColor: colors.white,
    borderRadius:moderateScale(16),
    padding:moderateScale(14),
  },
  logoutLeft: {
    flexDirection: 'row',
    alignItems:'center',
    gap: moderateScale(12),
  },
  logoutIcon: {
    width:scale(40),
    height:scale(40),
    borderRadius:moderateScale(10),
    backgroundColor: colors.icon.gray,
    alignItems:'center',
    justifyContent: 'center',
  },
  logoutText: {
    fontSize:moderateScale(fonts.size.xl),
    fontFamily:fonts.family.semBold,
    color:colors.error,
  },
})