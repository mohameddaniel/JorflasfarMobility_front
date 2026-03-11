import { AlertTriangle, CheckCircle2, Info, XCircle } from "lucide-react-native";

export const TOAST_VARIANTS = {
  success: { bg: '#182A4E', accent: '#7BCA0C', Icon: CheckCircle2 },
  error:   { bg: '#1A0A0A', accent: '#EF4444', Icon: XCircle },
  warning: { bg: '#1A1200', accent: '#F59E0B', Icon: AlertTriangle },
  info:    { bg: '#0A1628', accent: '#3B82F6', Icon: Info },
} as const;