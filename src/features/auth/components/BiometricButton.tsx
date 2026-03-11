import React from 'react'
import {
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native'
import { colors } from '@/theme/colors'
import { fonts } from '@/theme/fonts'
import { BiometricType } from '../api/biometric.api'
import { FingerprintPattern } from 'lucide-react-native'

interface BiometricButtonProps {
  biometryType: BiometricType
  isLoading: boolean
  onPress: () => void
}


const BiometricButton: React.FC<BiometricButtonProps> = ({
  isLoading,
  onPress,
}) => (
  <TouchableOpacity
    style={styles.button}
    onPress={onPress}
    disabled={isLoading}
  >
    {isLoading ? (
      <ActivityIndicator color={colors.primary} />
    ) : (
      <FingerprintPattern size={40} color={colors.primary} />
    )}
  </TouchableOpacity>
)

export default BiometricButton

const styles = StyleSheet.create({
  button: {
    width: 54,
    height: 54,
    borderWidth: 0.5,
    borderColor: colors.gray,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  label: {
    fontSize: fonts.size.lg,
    fontFamily: fonts.family.regular,
    color: colors.secondary,
    fontWeight: '600',
  },
})