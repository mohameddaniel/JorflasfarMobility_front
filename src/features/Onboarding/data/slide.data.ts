import { OnboardingItems } from "../types/types";

export const SLIDES:OnboardingItems[] = [
    {
        id:1,
        title: 'onboarding.transport.title',
        description: 'onboarding.transport.description',
        image: require('@assets/images/pic/transport.png')
    },
    {
        id:2,
        title: 'onboarding.tracking.title',
        description: 'onboarding.tracking.description',
        image: require('@assets/images/pic/traking.png')
    },
    {
        id:3,
        title: 'onboarding.security.title',
        description: 'onboarding.security.description',
        image: require('@assets/images/pic/security.png')
    }
]