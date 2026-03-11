import { CheckCircle2, XCircle, AlertTriangle, Info, AlertOctagon } from 'lucide-react-native';

export const ALERT_META = {
  success: { accent: '#7BCA0C', Icon: CheckCircle2,  bg: '#F0FDF4', iconBg: '#DCFCE7' },
  error:   { accent: '#EF4444', Icon: XCircle,       bg: '#FEF2F2', iconBg: '#FEE2E2' },
  warning: { accent: '#F59E0B', Icon: AlertTriangle,  bg: '#FFFBEB', iconBg: '#FEF3C7' },
  info:    { accent: '#3B82F6', Icon: Info,           bg: '#EFF6FF', iconBg: '#DBEAFE' },
  confirm: { accent: '#182A4E', Icon: AlertOctagon,   bg: '#F0F4FA', iconBg: '#E4EAF4' },
} as const;