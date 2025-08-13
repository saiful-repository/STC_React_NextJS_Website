export interface Translations {
  loading: string;
  error: string;
  tryAgain: string;
  noContentAvailable: string;
  failedToLoad: string;
  failedToLoadPrivacyPolicy: string;
  failedToLoadTermsAndConditions: string;
  loadingPrivacyPolicy: string;
  loadingTermsAndConditions: string;
  noPrivacyPolicyContent: string;
  noTermsAndConditionsContent: string;
  // Contact Form Messages
  pleaseConfirmNotRobot: string;
  unableToProcessRequest: string;
  pleaseCheckDataAndTryAgain: string;
  serverErrorTryAgainLater: string;
  pleaseEnterFirstName: string;
  pleaseEnterCompanyName: string;
  pleaseEnterEmail: string;
  pleaseEnterPhone: string;
  pleaseSelectCity: string;
  pleaseSelectService: string;
  pleaseSelectRequestType: string;
  pleaseEnterSubject: string;
  pleaseEnterMessage: string;
  pleaseEnterAccountNumber: string;
  submit: string;
  submitting: string;
  // Success Messages
  messageSentSuccessfully: string;
  continue: string;
  // Blog and Navigation
  readNow: string;
  browseMore: string;
  // Form Labels
  firstName: string;
  companyName: string;
  emailAddress: string;
  phoneNumber: string;
  city: string;
  requiredService: string;
  requestType: string;
  accountNumber: string;
  subject: string;
  message: string;
  // Request Types
  generalInquiry: string;
  suggestions: string;
  complaint: string;
  other: string;
  // Services
  businessCriticalNetwork: string;
  forunByStc: string;
  eventManagementPlatform: string;
  tetra: string;
  pushToTalkOverSatellite: string;
}

export const translations: Record<string, Translations> = {
  en: {
    loading: 'Loading...',
    error: 'Error',
    tryAgain: 'Try Again',
    noContentAvailable: 'No content available.',
    failedToLoad: 'Failed to load content',
    failedToLoadPrivacyPolicy: 'Failed to load privacy policy content',
    failedToLoadTermsAndConditions: 'Failed to load terms and conditions content',
    loadingPrivacyPolicy: 'Loading privacy policy...',
    loadingTermsAndConditions: 'Loading terms and conditions...',
    noPrivacyPolicyContent: 'No privacy policy content available.',
    noTermsAndConditionsContent: 'No terms and conditions content available.',
    // Contact Form Messages
    pleaseConfirmNotRobot: 'Please confirm you are not a robot',
    unableToProcessRequest: 'We were unable to process your request. Please try again.',
    pleaseCheckDataAndTryAgain: 'Please check the entered data and try again.',
    serverErrorTryAgainLater: 'An error occurred on the server. Please try again later.',
    pleaseEnterFirstName: 'Please enter your First Name',
    pleaseEnterCompanyName: 'Please enter your Organization / Company Name',
    pleaseEnterEmail: 'Please enter your Email Address',
    pleaseEnterPhone: 'Please enter your Phone Number',
    pleaseSelectCity: 'Please select a City',
    pleaseSelectService: 'Please select a Required Service',
    pleaseSelectRequestType: 'Please select a Request Type',
    pleaseEnterSubject: 'Please enter a Subject',
    pleaseEnterMessage: 'Please enter a Message',
    pleaseEnterAccountNumber: 'Please enter your Account Number',
    submit: 'Submit',
    submitting: 'Submitting...',
    // Success Messages
    messageSentSuccessfully: 'Your message has been sent successfully.',
    continue: 'Continue',
    // Blog and Navigation
    readNow: 'Read Now',
    browseMore: 'Browse More',
    // Form Labels
    firstName: 'First Name',
    companyName: 'Organization / Company Name',
    emailAddress: 'Email Address',
    phoneNumber: 'Phone Number',
    city: 'City',
    requiredService: 'Required Service',
    requestType: 'Request Type',
    accountNumber: 'Account Number',
    subject: 'Subject',
    message: 'Message',
    // Request Types
    generalInquiry: 'General Inquiry',
    suggestions: 'Suggestions',
    complaint: 'Complaint',
    other: 'Other',
    // Services
    businessCriticalNetwork: 'Business Critical Network by STC',
    forunByStc: 'Forun by STC',
    eventManagementPlatform: 'Event Management Platform (EMP)',
    tetra: 'Tetra',
    pushToTalkOverSatellite: 'Push-to-Talk over Satellite',
  },
  ar: {
    loading: 'جاري التحميل...',
    error: 'خطأ',
    tryAgain: 'حاول مرة أخرى',
    noContentAvailable: 'لا يوجد محتوى متاح.',
    failedToLoad: 'فشل في تحميل المحتوى',
    failedToLoadPrivacyPolicy: 'فشل في تحميل محتوى سياسة الخصوصية',
    failedToLoadTermsAndConditions: 'فشل في تحميل محتوى الشروط والأحكام',
    loadingPrivacyPolicy: 'جاري تحميل سياسة الخصوصية...',
    loadingTermsAndConditions: 'جاري تحميل الشروط والأحكام...',
    noPrivacyPolicyContent: 'لا يوجد محتوى لسياسة الخصوصية متاح.',
    noTermsAndConditionsContent: 'لا يوجد محتوى للشروط والأحكام متاح.',
    // Contact Form Messages
    pleaseConfirmNotRobot: 'يرجى التأكد من أنك لست روبوت',
    unableToProcessRequest: 'لم نتمكن من معالجة طلبك. يرجى المحاولة مرة أخرى.',
    pleaseCheckDataAndTryAgain: 'يرجى التحقق من البيانات المدخلة والمحاولة مرة أخرى.',
    serverErrorTryAgainLater: 'حدث خطأ في الخادم. يرجى المحاولة مرة أخرى لاحقاً.',
    pleaseEnterFirstName: 'يرجى إدخال اسمك الأول',
    pleaseEnterCompanyName: 'يرجى إدخال اسم المؤسسة / الشركة',
    pleaseEnterEmail: 'يرجى إدخال عنوان البريد الإلكتروني',
    pleaseEnterPhone: 'يرجى إدخال رقم الهاتف',
    pleaseSelectCity: 'يرجى اختيار المدينة',
    pleaseSelectService: 'يرجى اختيار الخدمة المطلوبة',
    pleaseSelectRequestType: 'يرجى اختيار نوع الطلب',
    pleaseEnterSubject: 'يرجى إدخال الموضوع',
    pleaseEnterMessage: 'يرجى إدخال الرسالة',
    pleaseEnterAccountNumber: 'يرجى إدخال رقم الحساب',
    submit: 'إرسال',
    submitting: 'جاري الإرسال...',
    // Success Messages
    messageSentSuccessfully: 'تم إرسال رسالتك بنجاح.',
    continue: 'استمرار',
    // Blog and Navigation
    readNow: 'قراءة الآن',
    browseMore: 'تصفح المزيد',
    // Form Labels
    firstName: 'الاسم الأول',
    companyName: 'اسم المؤسسة / الشركة',
    emailAddress: 'عنوان البريد الإلكتروني',
    phoneNumber: 'رقم الهاتف',
    city: 'المدينة',
    requiredService: 'الخدمة المطلوبة',
    requestType: 'نوع الطلب',
    accountNumber: 'رقم الحساب',
    subject: 'الموضوع',
    message: 'الرسالة',
    // Request Types
    generalInquiry: 'استفسار عام',
    suggestions: 'اقتراحات',
    complaint: 'شكوى',
    other: 'أخرى',
    // Services
    businessCriticalNetwork: 'شبكة الأعمال الحرجة من stc',
    forunByStc: 'فورن من stc',
    eventManagementPlatform: 'منصة إدارة الأحداث (EMP)',
    tetra: 'تترا',
    pushToTalkOverSatellite: 'الضغط للتحدث عبر الأقمار الصناعية',
  },
};

export function getTranslations(locale: string): Translations {
  return translations[locale] || translations.en;
} 