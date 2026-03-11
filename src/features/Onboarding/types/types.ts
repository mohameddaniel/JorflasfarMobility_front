import { Animated, ViewStyle } from "react-native";

export interface OnboardingScreenProps {
  onFinish: () => void
}

export interface OnboardingItems {
    id:number;
    title:string;
    description:string;
    image:any;
}

export interface OnboardingSlidesProps {
    item: OnboardingItems
}


export interface DotProps {
    index: number;
    scrollX: Animated.Value;
}



export interface InputTextProps  {
    label: string;
    placeholder?: string;
    icon?: React.ReactNode;
    secureTextEntry?:boolean;
    isInputPassword?: boolean;
    testID?: string;
    error?:string;
    style?:ViewStyle;
    value?: string;
    isFocused?: boolean;
    onChangeText?: (text: string) => void;
    onFocus?: () => void;
    onBlur?: () => void;
    onPress?:() => void;
}