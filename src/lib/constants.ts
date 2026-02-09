export const SOCIAL_MEDIA_OPTIONS = [
  { id: 'facebook', labelKey: 'wizard.step3.facebook', icon: 'Facebook' },
  { id: 'instagram', labelKey: 'wizard.step3.instagram', icon: 'Instagram' },
  { id: 'tiktok', labelKey: 'wizard.step3.tiktok', icon: 'Music2' },
  { id: 'google', labelKey: 'wizard.step3.google', icon: 'MapPin' },
  { id: 'linkedin', labelKey: 'wizard.step3.linkedin', icon: 'Linkedin' },
  { id: 'youtube', labelKey: 'wizard.step3.youtube', icon: 'Youtube' },
  { id: 'other', labelKey: 'wizard.step3.other', icon: 'Globe' },
] as const;

export const PACKAGE_OPTIONS = [
  {
    price: 169,
    labelKey: 'wizard.step4.basic.title',
    descriptionKey: 'wizard.step4.basic.description',
  },
  {
    price: 249,
    labelKey: 'wizard.step4.standard.title',
    descriptionKey: 'wizard.step4.standard.description',
  },
  {
    price: 499,
    labelKey: 'wizard.step4.premium.title',
    descriptionKey: 'wizard.step4.premium.description',
  },
] as const;

export const TARGET_OPTIONS = [
  { value: 'premium', labelKey: 'wizard.step2.premium' },
  { value: 'normal', labelKey: 'wizard.step2.normal' },
  { value: 'cheap', labelKey: 'wizard.step2.cheap' },
] as const;
