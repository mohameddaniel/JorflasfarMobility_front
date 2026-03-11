import React, {
  createContext,
  FC,
  memo,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react'
import {
  Animated,
  BackHandler,
  Dimensions,
  Easing,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  X,
  XCircle,
  Trash2,
  AlertOctagon,
} from 'lucide-react-native'
import { TOAST_VARIANTS } from './toastVariants'
import { moderateScale, scale, verticalScale } from 'react-native-size-matters'
import { colors } from '@/theme/colors'


const {height: SH } = Dimensions.get('window')

type ToastType    = 'success' | 'error' | 'warning' | 'info'
type AlertType    = 'success' | 'error' | 'warning' | 'info' | 'confirm'
type ToastPos     = 'top' | 'bottom'

interface ToastOptions {
  type?:      ToastType
  message:    string
  subtitle?:  string
  duration?:  number
  position?:  ToastPos
  onPress?:   () => void
}

interface AlertOptions {
  type?:    AlertType
  title:    string
  message?: string
  label?:   string
  onClose?: () => void
}

interface ConfirmOptions {
  title:           string
  message?:        string
  confirmLabel?:   string
  cancelLabel?:    string
  destructive?:    boolean
  onConfirm:       () => void
  onCancel?:       () => void
}

interface ActionOption {
  label:        string
  icon?:        ReactNode
  destructive?: boolean
  onPress:      () => void
}

interface ActionSheetOptions {
  title?:   string
  options:  ActionOption[]
  onCancel?: () => void
}


interface UIContextValue {
  showToast:       (opts: ToastOptions)       => void
  showAlert:       (opts: AlertOptions)       => void
  showConfirm:     (opts: ConfirmOptions)     => void
  showActionSheet: (opts: ActionSheetOptions) => void
  hideAll:         () => void
}

const UIContext = createContext<UIContextValue | null>(null)


interface ToastState extends ToastOptions { id: number }

const ToastItem = memo<{ toast: ToastState; onDismiss: (id: number) => void }>(
  ({ toast, onDismiss }) => {
    const insets   = useSafeAreaInsets()
    const slideY   = useRef(new Animated.Value(toast.position === 'top' ? -120 : 120)).current
    const opacity  = useRef(new Animated.Value(0)).current
    const scaleX   = useRef(new Animated.Value(1)).current
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

    const variant  = TOAST_VARIANTS[toast.type ?? 'success']
    const duration = toast.duration ?? 3500
    const isTop    = (toast.position ?? 'top') === 'top'

    const dismiss = useCallback(() => {
      if (timerRef.current) clearTimeout(timerRef.current)
      Animated.parallel([
        Animated.timing(slideY,  { toValue: isTop ? -120 : 120, duration: 280, easing: Easing.in(Easing.ease), useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0,                  duration: 280, useNativeDriver: true }),
      ]).start(() => onDismiss(toast.id))
    }, [isTop, onDismiss, toast.id, slideY, opacity])

    useEffect(() => {
      // Enter
      Animated.parallel([
        Animated.spring(slideY,  { toValue: 0, useNativeDriver: true, damping: 18, stiffness: 200 }),
        Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }),
      ]).start()

      Animated.timing(scaleX, {
        toValue: 0,
        duration,
        easing: Easing.linear,
        useNativeDriver: true,
      }).start()

      timerRef.current = setTimeout(dismiss, duration)
      return () => { if (timerRef.current) clearTimeout(timerRef.current) }
    }, [])

    const top = isTop ? insets.top + moderateScale(12) : undefined
    const bottom = !isTop ? insets.bottom + moderateScale(12) : undefined

    return (
      <Animated.View
        style={[
          styles.toast,
          { backgroundColor: variant.bg, top, bottom, opacity, transform: [{ translateY: slideY }] },
        ]}
      >
        <Pressable style={styles.toastInner} onPress={toast.onPress ?? dismiss}>
          <View style={[styles.toastAccentBar, { backgroundColor: variant.accent }]} />

          <View style={[styles.toastIconWrap, { backgroundColor: `${variant.accent}22` }]}>
            <variant.Icon size={moderateScale(20)} color={variant.accent} strokeWidth={2} />
          </View>

          <View style={styles.toastTexts}>
            <Text style={styles.toastMessage} numberOfLines={2}>{toast.message}</Text>
            {toast.subtitle != null && (
              <Text style={[styles.toastSubtitle, { color: variant.accent }]} numberOfLines={1}>
                {toast.subtitle}
              </Text>
            )}
          </View>

          <TouchableOpacity onPress={dismiss} hitSlop={8} style={styles.toastClose}>
            <X size={moderateScale(16)} color={`${colors.c.white}60`} />
          </TouchableOpacity>
        </Pressable>

        <View style={styles.toastProgressTrack}>
          <Animated.View
            style={[
              styles.toastProgress,
              { backgroundColor: variant.accent, transform: [{ scaleX }] },
            ]}
          />
        </View>
      </Animated.View>
    )
  },
)

// ─── Alert Modal ───────────────────────────────────────────────────────────────

const ALERT_META = {
  success: { accent: '#7BCA0C', Icon: CheckCircle2,  bg: '#F0FDF4', iconBg: '#DCFCE7' },
  error:   { accent: '#EF4444', Icon: XCircle,       bg: '#FEF2F2', iconBg: '#FEE2E2' },
  warning: { accent: '#F59E0B', Icon: AlertTriangle,  bg: '#FFFBEB', iconBg: '#FEF3C7' },
  info:    { accent: '#3B82F6', Icon: Info,           bg: '#EFF6FF', iconBg: '#DBEAFE' },
  confirm: { accent: '#182A4E', Icon: AlertOctagon,   bg: '#F0F4FA', iconBg: '#E4EAF4' },
} as const

const AppAlert = memo<{
  opts:    AlertOptions
  onClose: () => void
}>(({ opts, onClose }) => {
  const meta    = ALERT_META[opts.type ?? 'info']
  const scaleY  = useRef(new Animated.Value(0.85)).current
  const opacity = useRef(new Animated.Value(0)).current
  const bgOpacity = useRef(new Animated.Value(0)).current

  const close = useCallback(() => {
    Animated.parallel([
      Animated.timing(scaleY,    { toValue: 0.9,  duration: 180, useNativeDriver: true }),
      Animated.timing(opacity,   { toValue: 0,    duration: 180, useNativeDriver: true }),
      Animated.timing(bgOpacity, { toValue: 0,    duration: 200, useNativeDriver: true }),
    ]).start(() => { opts.onClose?.(); onClose() })
  }, [opts, onClose, scaleY, opacity, bgOpacity])

  useEffect(() => {
    Animated.parallel([
      Animated.timing(bgOpacity, { toValue: 1, duration: 200, useNativeDriver: true }),
      Animated.spring(scaleY,    { toValue: 1, useNativeDriver: true, damping: 16, stiffness: 220 }),
      Animated.timing(opacity,   { toValue: 1, duration: 220, useNativeDriver: true }),
    ]).start()
  }, [])

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => { close(); return true })
    return () => sub.remove()
  }, [close])

  return (
    <Modal transparent animationType="none" statusBarTranslucent>
      <Animated.View style={[styles.overlay, { opacity: bgOpacity }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={close} />
      </Animated.View>

      <View style={styles.alertContainer}>
        <Animated.View
          style={[
            styles.alertCard,
            { backgroundColor: meta.bg, opacity, transform: [{ scale: scaleY }] },
          ]}
        >
          <View style={[styles.alertStripe, { backgroundColor: meta.accent }]} />

          <View style={[styles.alertIconWrap, { backgroundColor: meta.iconBg }]}>
            <meta.Icon size={moderateScale(32)} color={meta.accent} strokeWidth={1.8} />
          </View>

          <Text style={[styles.alertTitle, { color: colors.c.primary }]}>{opts.title}</Text>

          {opts.message != null && (
            <Text style={styles.alertMessage}>{opts.message}</Text>
          )}

          <TouchableOpacity
            style={[styles.alertBtn, { backgroundColor: meta.accent }]}
            onPress={close}
            activeOpacity={0.82}
          >
            <Text style={[styles.alertBtnText, { color: opts.type === 'success' ? colors.c.primary : colors.c.white }]}>
              {opts.label ?? 'OK'}
            </Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </Modal>
  )
})

// ─── Confirm Dialog ─────────────────────────────────────────────────────────────

const ConfirmDialog = memo<{
  opts:    ConfirmOptions
  onClose: () => void
}>(({ opts, onClose }) => {
  const scaleY    = useRef(new Animated.Value(0.88)).current
  const opacity   = useRef(new Animated.Value(0)).current
  const bgOpacity = useRef(new Animated.Value(0)).current

  const animClose = useCallback((cb?: () => void) => {
    Animated.parallel([
      Animated.timing(scaleY,    { toValue: 0.9,  duration: 160, useNativeDriver: true }),
      Animated.timing(opacity,   { toValue: 0,    duration: 160, useNativeDriver: true }),
      Animated.timing(bgOpacity, { toValue: 0,    duration: 180, useNativeDriver: true }),
    ]).start(() => { cb?.(); onClose() })
  }, [scaleY, opacity, bgOpacity, onClose])

  const handleConfirm = useCallback(() => animClose(opts.onConfirm), [animClose, opts.onConfirm])
  const handleCancel  = useCallback(() => animClose(opts.onCancel),  [animClose, opts.onCancel])

  useEffect(() => {
    Animated.parallel([
      Animated.timing(bgOpacity, { toValue: 1, duration: 200, useNativeDriver: true }),
      Animated.spring(scaleY,    { toValue: 1, useNativeDriver: true, damping: 16, stiffness: 240 }),
      Animated.timing(opacity,   { toValue: 1, duration: 200, useNativeDriver: true }),
    ]).start()
  }, [])

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => { handleCancel(); return true })
    return () => sub.remove()
  }, [handleCancel])

  const confirmColor = opts.destructive ? '#EF4444' : colors.c.secondary
  const ConfirmIcon  = opts.destructive ? Trash2     : CheckCircle2

  return (
    <Modal transparent animationType="none" statusBarTranslucent>
      <Animated.View style={[styles.overlay, { opacity: bgOpacity }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={handleCancel} />
      </Animated.View>

      <View style={styles.alertContainer}>
        <Animated.View
          style={[
            styles.confirmCard,
            { opacity, transform: [{ scale: scaleY }] },
          ]}
        >
          <View style={styles.confirmHeader}>
            <View style={[
              styles.confirmIconWrap,
              { backgroundColor: opts.destructive ? '#FEE2E2' : '#DCFCE7' },
            ]}>
              <ConfirmIcon size={moderateScale(28)} color={confirmColor} strokeWidth={1.8} />
            </View>
            <TouchableOpacity onPress={handleCancel} hitSlop={12} style={styles.confirmClose}>
              <X size={moderateScale(18)} color={colors.c.gray} />
            </TouchableOpacity>
          </View>

          <Text style={styles.confirmTitle}>{opts.title}</Text>

          {opts.message != null && (
            <Text style={styles.confirmMessage}>{opts.message}</Text>
          )}

          <View style={styles.confirmDivider} />

          <View style={styles.confirmBtns}>
            <TouchableOpacity
              style={[styles.confirmBtnCancel]}
              onPress={handleCancel}
              activeOpacity={0.75}
            >
              <Text style={styles.confirmBtnCancelText}>
                {opts.cancelLabel ?? 'Annuler'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.confirmBtnConfirm, { backgroundColor: confirmColor }]}
              onPress={handleConfirm}
              activeOpacity={0.82}
            >
              <Text style={[styles.confirmBtnConfirmText, { color: opts.destructive ? colors.c.white : colors.c.primary }]}>
                {opts.confirmLabel ?? 'Confirmer'}
              </Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      </View>
    </Modal>
  )
})

// ─── Action Sheet ───────────────────────────────────────────────────────────────

const ActionSheet = memo<{
  opts:    ActionSheetOptions
  onClose: () => void
}>(({ opts, onClose }) => {
  const insets   = useSafeAreaInsets()
  const slideY   = useRef(new Animated.Value(SH)).current
  const bgOpacity = useRef(new Animated.Value(0)).current

  const animClose = useCallback((cb?: () => void) => {
    Animated.parallel([
      Animated.timing(slideY,    { toValue: SH, duration: 280, easing: Easing.in(Easing.ease), useNativeDriver: true }),
      Animated.timing(bgOpacity, { toValue: 0,  duration: 260, useNativeDriver: true }),
    ]).start(() => { cb?.(); onClose() })
  }, [slideY, bgOpacity, onClose])

  useEffect(() => {
    Animated.parallel([
      Animated.timing(bgOpacity, { toValue: 1, duration: 220, useNativeDriver: true }),
      Animated.spring(slideY,    { toValue: 0, useNativeDriver: true, damping: 20, stiffness: 200 }),
    ]).start()
  }, [])

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => { animClose(); return true })
    return () => sub.remove()
  }, [animClose])

  return (
    <Modal transparent animationType="none" statusBarTranslucent>
      <Animated.View style={[styles.overlay, { opacity: bgOpacity }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={() => animClose(opts.onCancel)} />
      </Animated.View>

      <Animated.View style={[styles.sheetWrap, { transform: [{ translateY: slideY }] }]}>
        <View style={[styles.sheet, { paddingBottom: insets.bottom + moderateScale(12) }]}>
          {/* Handle */}
          <View style={styles.sheetHandle} />

          {opts.title != null && (
            <Text style={styles.sheetTitle}>{opts.title}</Text>
          )}

          {opts.options.map((opt, i) => (
            <TouchableOpacity
              key={i}
              style={[
                styles.sheetOption,
                i < opts.options.length - 1 && styles.sheetOptionBorder,
              ]}
              onPress={() => animClose(opt.onPress)}
              activeOpacity={0.72}
            >
              {opt.icon != null && <View style={styles.sheetOptionIcon}>{opt.icon}</View>}
              <Text style={[
                styles.sheetOptionText,
                opt.destructive && { color: '#EF4444' },
              ]}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          ))}

          <View style={styles.sheetSep} />

          <TouchableOpacity
            style={styles.sheetCancel}
            onPress={() => animClose(opts.onCancel)}
            activeOpacity={0.72}
          >
            <Text style={styles.sheetCancelText}>Annuler</Text>
          </TouchableOpacity>
        </View>
      </Animated.View>
    </Modal>
  )
})

// ─── Provider ───────────────────────────────────────────────────────────────────

interface ToastState2 extends ToastOptions { id: number }

export const UIProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [toasts,      setToasts]      = useState<ToastState2[]>([])
  const [alertOpts,   setAlertOpts]   = useState<AlertOptions | null>(null)
  const [confirmOpts, setConfirmOpts] = useState<ConfirmOptions | null>(null)
  const [sheetOpts,   setSheetOpts]   = useState<ActionSheetOptions | null>(null)
  const toastIdRef = useRef(0)

  const showToast = useCallback((opts: ToastOptions) => {
    const id = ++toastIdRef.current
    setToasts(prev => [...prev.slice(-2), { ...opts, id }])
  }, [])

  const dismissToast = useCallback((id: number) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }, [])

  const showAlert  = useCallback((opts: AlertOptions) => setAlertOpts(opts),   [])
  const showConfirm  = useCallback((opts: ConfirmOptions) => setConfirmOpts(opts),  [])
  const showActionSheet = useCallback((opts: ActionSheetOptions) => setSheetOpts(opts),    [])
  const hideAll  = useCallback(() => {
    setAlertOpts(null); setConfirmOpts(null); setSheetOpts(null); setToasts([])
  }, [])

  return (
    <UIContext.Provider value={{ showToast, showAlert, showConfirm, showActionSheet, hideAll }}>
      {children}

      {toasts.map(t => (
        <ToastItem key={t.id} toast={t} onDismiss={dismissToast} />
      ))}

      {alertOpts != null && (
        <AppAlert opts={alertOpts} onClose={() => setAlertOpts(null)} />
      )}

      {confirmOpts != null && (
        <ConfirmDialog opts={confirmOpts} onClose={() => setConfirmOpts(null)} />
      )}

      {sheetOpts != null && (
        <ActionSheet opts={sheetOpts} onClose={() => setSheetOpts(null)} />
      )}
    </UIContext.Provider>
  )
}

// ─── Hooks ─────────────────────────────────────────────────────────────────────

function useUIContext(): UIContextValue {
  const ctx = useContext(UIContext)
  if (!ctx) throw new Error('[UI] Wrap root with <UIProvider>')
  return ctx
}

export const useToast   = () => { const c = useUIContext(); return { show: c.showToast } }
export const useAlert   = () => { const c = useUIContext(); return { show: c.showAlert } }
export const useConfirm = () => { const c = useUIContext(); return { show: c.showConfirm } }
export const useActionSheet = () => { const c = useUIContext(); return { show: c.showActionSheet } }


const styles = StyleSheet.create({
  toast: {
    position:'absolute',
    left:moderateScale(16),
    right:moderateScale(16),
    borderRadius:moderateScale(16),
    overflow:'hidden',
    zIndex:9999,
    elevation:12,
  },
  toastInner: {
    flexDirection:'row',
    alignItems:'center',
    padding:moderateScale(14),
    gap:moderateScale(10),
  },
  toastAccentBar: {
    position:'absolute',
    left:0, top: 0, bottom: 0,
    width:moderateScale(4),
    borderRadius:moderateScale(2),
  },
  toastIconWrap: {
    width:scale(36),
    height:scale(36),
    borderRadius:moderateScale(10),
    alignItems:'center',
    justifyContent:'center',
    flexShrink:0,
    marginLeft:moderateScale(6),
  },
  toastTexts: {
    flex: 1,
  },
  toastMessage: {
    color:colors.c.white,
    fontSize:moderateScale(14),
    fontWeight:'600',
    lineHeight:moderateScale(20),
  },
  toastSubtitle: {
    fontSize:moderateScale(12),
    marginTop:moderateScale(2),
    fontWeight: '500',
  },
  toastClose: {
    padding:moderateScale(4),
    flexShrink: 0,
  },
  toastProgressTrack: {
    height:verticalScale(3),
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  toastProgress: {
    height:        '100%',
    transformOrigin: 'left',
  },

  // ── Overlay ──
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.c.overlay,
    zIndex:999,
  },

  // ── Alert ──
  alertContainer: {
    position: 'absolute',
    inset:0,
    zIndex:1000,
    alignItems:'center',
    justifyContent:'center',
    padding:moderateScale(24),
    pointerEvents:'box-none',
  },
  alertCard: {
    width: '100%',
    borderRadius:moderateScale(24),
    alignItems:'center',
    overflow:'hidden',
    paddingBottom: moderateScale(24),
    elevation:16
  },
  alertStripe: {
    width:'100%',
    height:moderateScale(6),
    marginBottom:moderateScale(24),
  },
  alertIconWrap: {
    width:scale(72),
    height:scale(72),
    borderRadius:moderateScale(36),
    alignItems:'center',
    justifyContent:'center',
    marginBottom:moderateScale(16),
  },
  alertTitle: {
    fontSize:moderateScale(20),
    fontWeight:'800',
    textAlign:'center',
    marginBottom:moderateScale(8),
    paddingHorizontal:moderateScale(20),
    letterSpacing: -0.4,
  },
  alertMessage: {
    fontSize:moderateScale(14),
    color:colors.gray,
    textAlign:'center',
    lineHeight:moderateScale(22),
    paddingHorizontal:moderateScale(24),
    marginBottom:moderateScale(24),
  },
  alertBtn: {
    marginHorizontal:moderateScale(24),
    width: `100%` as any,
    maxWidth: moderateScale(280),
    borderRadius:moderateScale(14),
    paddingVertical:moderateScale(14),
    alignItems:'center',
  },
  alertBtnText: {
    fontSize:moderateScale(15),
    fontWeight: '700',
    letterSpacing: 0.2,
  },

  // ── Confirm ──
  confirmCard: {
    width:'100%',
    backgroundColor: colors.c.white,
    borderRadius:moderateScale(24),
    overflow: 'hidden',
    elevation:16,
  },
  confirmHeader: {
    flexDirection:'row',
    alignItems:'flex-start',
    justifyContent:'space-between',
    padding:moderateScale(20),
    paddingBottom:     0,
  },
  confirmIconWrap: {
    width:scale(56),
    height:scale(56),
    borderRadius:scale(16),
    alignItems:'center',
    justifyContent:'center',
  },
  confirmClose: {
    padding:moderateScale(4),
    backgroundColor:colors.c.semWhite,
    borderRadius:moderateScale(8),
  },
  confirmTitle: {
    fontSize:moderateScale(18),
    fontWeight: '800',
    color:colors.c.primary,
    paddingHorizontal:moderateScale(20),
    paddingTop:moderateScale(14),
    letterSpacing:-0.3,
  },
  confirmMessage: {
    fontSize:moderateScale(14),
    color:colors.c.gray,
    lineHeight:moderateScale(22),
    paddingHorizontal:moderateScale(20),
    paddingTop:moderateScale(8),
  },
  confirmDivider: {
    height:StyleSheet.hairlineWidth,
    backgroundColor:colors.c.border,
    marginTop: moderateScale(20),
  },
  confirmBtns: {
    flexDirection:'row',
    gap:moderateScale(10),
    padding: moderateScale(16),
  },
  confirmBtnCancel: {
    flex:            1,
    paddingVertical:moderateScale(13),
    borderRadius:moderateScale(12),
    alignItems: 'center',
    backgroundColor:colors.c.semWhite,
    borderWidth: 1,
    borderColor:colors.c.border,
  },
  confirmBtnCancelText: {
    fontSize:moderateScale(14),
    fontWeight:'600',
    color:colors.c.gray,
  },
  confirmBtnConfirm: {
    flex:1,
    paddingVertical:moderateScale(13),
    borderRadius:moderateScale(12),
    alignItems:'center',
  },
  confirmBtnConfirmText: {
    fontSize:moderateScale(14),
    fontWeight:'700',
  },

  sheetWrap: {
    position:'absolute',
    bottom: 0, left: 0, right: 0,
    zIndex:1000,
  },
  sheet: {
    backgroundColor: colors.c.white,
    borderTopLeftRadius:moderateScale(24),
    borderTopRightRadius:moderateScale(24),
    paddingTop:moderateScale(12),
    elevation:16
  },
  sheetHandle: {
    width:scale(36),
    height:verticalScale(4),
    borderRadius:moderateScale(2),
    backgroundColor:'#D1D5DB',
    alignSelf:'center',
    marginBottom:moderateScale(16),
  },
  sheetTitle: {
    fontSize:moderateScale(13),
    fontWeight:'600',
    color:colors.c.gray,
    textAlign:'center',
    textTransform: 'uppercase',
    letterSpacing:1,
    paddingHorizontal:moderateScale(20),
    marginBottom:moderateScale(8),
  },
  sheetOption: {
    flexDirection:'row',
    alignItems:'center',
    gap:moderateScale(14),
    paddingVertical:moderateScale(16),
    paddingHorizontal:moderateScale(24),
  },
  sheetOptionBorder: {
    borderBottomWidth:StyleSheet.hairlineWidth,
    borderBottomColor:colors.c.border,
  },
  sheetOptionIcon: {
    width:scale(36),
    height:scale(36),
    borderRadius:moderateScale(10),
    backgroundColor:colors.c.semWhite,
    alignItems:'center',
    justifyContent: 'center',
  },
  sheetOptionText: {
    fontSize:moderateScale(16),
    fontWeight:'600',
    color:colors.c.primary,
  },
  sheetSep: {
    height:moderateScale(8),
    backgroundColor:colors.c.semWhite,
    marginTop:moderateScale(8),
  },
  sheetCancel: {
    paddingVertical:moderateScale(16),
    paddingHorizontal:moderateScale(24),
    alignItems:'center',
  },
  sheetCancelText: {
    fontSize:moderateScale(16),
    fontWeight:'700',
    color:colors.c.gray,
  },
})