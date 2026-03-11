import { memo } from "react";
import { RowSectionProps } from "../types/types";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { ChevronRight } from "lucide-react-native";
import { colors } from "@/theme/colors";
import { fonts } from "@/theme/fonts";
import { moderateScale, scale, verticalScale } from "react-native-size-matters";


const RowSection = memo<RowSectionProps>(({
  LeftIcon,
  data,
  title,
  leftColor,
  rightColor,
  backgroundColor,
  onPress,
}) => (
  <Pressable
    style={({ pressed }) => [styles.rowContainer, pressed && styles.rowPressed]}
    onPress={onPress}
    android_ripple={{ color: colors.semWhite }}
    accessibilityRole="button"
    accessibilityLabel={title}
  >
    <View style={styles.rowLeft}>
      <View style={[styles.iconWrap, { backgroundColor }]}>
        <LeftIcon size={moderateScale(20)} color={leftColor} strokeWidth={2} />
      </View>
      <View style={styles.rowTexts}>
        <Text style={styles.rowTitle} numberOfLines={1}>{title}</Text>
        <Text style={styles.rowData}  numberOfLines={1}>{data}</Text>
      </View>
    </View>
    <ChevronRight size={moderateScale(18)} color={rightColor} />
  </Pressable>
))


export default RowSection

const styles = StyleSheet.create({
  rowContainer: {
    flexDirection:'row',
    alignItems:'center',
    justifyContent:'space-between',
    paddingVertical: moderateScale(12),
    paddingHorizontal: moderateScale(14),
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
    borderRadius:moderateScale(10),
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
    marginBottom: moderateScale(2),
  },
  rowData: {
    fontSize:moderateScale(fonts.size.lg),
    fontFamily:fonts.family.semBold,
    color:colors.primary,
  },

})