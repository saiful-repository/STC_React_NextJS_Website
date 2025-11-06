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
  // Loading Messages
  loadingHomeContent: string;
  loadingAboutContent: string;
  loadingNewsContent: string;
  loadingNewsDetails: string;
  loadingBlogsContent: string;
  loadingBlogContent: string;
  loadingCareersContent: string;
  loadingSolutionsContent: string;
  loadingSolutionsData: string;
  loadingSolutionDetails: string;
  loadingIndustriesContent: string;
  loadingIndustryDetails: string;
  loadingContactContent: string;
  loadingFreshGraduatesContent: string;
  loadingExperiencedProfessionalsContent: string;
  loadingCooperativeTrainingContent: string;
  loadingPartnerLogos: string;
  loadingLatestBlogs: string;
  loadingLatestNews: string;
  // Error Messages
  errorLoadingContent: string;
  errorLoadingNewsContent: string;
  errorLoadingNewsDetails: string;
  errorLoadingBlogContent: string;
  errorLoadingAboutContent: string;
  errorLoadingCareersContent: string;
  errorLoadingSolutionsData: string;
  errorLoadingSolutionDetails: string;
  errorLoadingIndustryContent: string;
  errorLoadingIndustryDetails: string;
  errorLoadingContactContent: string;
  errorLoadingFreshGraduatesContent: string;
  errorLoadingExperiencedProfessionalsContent: string;
  errorLoadingCooperativeTrainingContent: string;
  errorLoadingPartnerLogos: string;
  errorLoadingLatestBlogs: string;
  errorLoadingLatestNews: string;
  // Failed to Load Messages
  failedToLoadNewsData: string;
  failedToLoadNewsDetails: string;
  failedToLoadBlogContent: string;
  failedToLoadAboutContent: string;
  failedToLoadCareersContent: string;
  failedToLoadSolutionsData: string;
  failedToLoadSolutionDetails: string;
  failedToLoadIndustryContent: string;
  failedToLoadIndustryDetails: string;
  failedToLoadContactContent: string;
  failedToLoadFreshGraduatesContent: string;
  failedToLoadExperiencedProfessionalsContent: string;
  failedToLoadCooperativeTrainingContent: string;
  failedToLoadPartnerLogos: string;
  failedToLoadLatestBlogs: string;
  failedToLoadLatestNews: string;
  // No Content Available Messages
  noNewsAvailable: string;
  noOtherNewsAvailable: string;
  noBlogsAvailable: string;
  noOtherBlogsAvailable: string;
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
  latestNewsAndUpdates: string;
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
  // Career Form Validation Messages
  pleaseEnterMiddleName: string;
  pleaseEnterLastName: string;
  pleaseEnterValidEmail: string;
  pleaseEnterValidPhone: string;
  pleaseSelectNationality: string;
  pleaseEnterDateOfBirth: string;
  pleaseSelectCountry: string;
  pleaseEnterUniversityName: string;
  pleaseEnterQualification: string;
  pleaseEnterSpecialization: string;
  pleaseEnterEducationLevel: string;
  pleaseEnterGPA: string;
  pleaseUploadResume: string;
  pleaseUploadTrainingLetter: string;
  pleaseEnterValidLinkedInUrl: string;
  pleaseEnterGraduationYear: string;
  pleaseEnterJobTitle: string;
  pleaseEnterTrainingStartDate: string;
  pleaseEnterTrainingEndDate: string;
  pleaseSelectValidFileType: string;
  // Career Form Labels
  middleName: string;
  lastName: string;
  mobileNumber: string;
  nationality: string;
  dateOfBirth: string;
  countryOfResidence: string;
  universityCollegeName: string;
  educationalQualification: string;
  specialization: string;
  currentEducationLevel: string;
  gpa: string;
  trainingPeriod: string;
  uploadResume: string;
  universityLetter: string;
  linkedinUrl: string;
  agreeTo: string;
  termsAndConditions: string;
  required: string;
  optional: string;
  // Additional Static Content
  faqs: string;
  close: string;
  readMore: string;
  learnMore: string;
  showLess: string;
  startService: string;
  readMoreText: string;
  learnMoreText: string;
  startServiceText: string;
  visuallyHiddenLoading: string;
  ariaLabelClose: string;
  // Navigation and UI
  home: string;
  about: string;
  contact: string;
  services: string;
  solutions: string;
  industries: string;
  news: string;
  blogs: string;
  careers: string;
  // Theme related
  darkTheme: string;
  lightTheme: string;
  theme: string;
  language: string;
  // Modal and Dialog
  modalClose: string;
  modalBackdrop: string;
  // File upload
  fileTypeError: string;
  cvRequired: string;
  letterRequired: string;
  // Validation messages
  validationError: string;
  termsRequired: string;
  // Experience and education
  pleaseSelectExperience: string;
  experience: string;
  graduationYear: string;
  yearsOfExperience: string;
  // Fallback content
  businessCriticalNetworkTitle: string;
  businessCriticalNetworkDescription: string;
  forunByStcTitle: string;
  forunByStcDescription: string;
  eventManagementPlatformTitle: string;
  eventManagementPlatformDescription: string;
  tetraTitle: string;
  tetraDescription: string;
  industriesTitle: string;
  industriesDescription: string;
  faqDescription: string;
  instantResponseTitle: string;
  instantResponseDescription: string;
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
    // Loading Messages
    loadingHomeContent: 'Loading home content...',
    loadingAboutContent: 'Loading about content...',
    loadingNewsContent: 'Loading news content...',
    loadingNewsDetails: 'Loading news details...',
    loadingBlogsContent: 'Loading blogs content...',
    loadingBlogContent: 'Loading blog content...',
    loadingCareersContent: 'Loading careers content...',
    loadingSolutionsContent: 'Loading solutions content...',
    loadingSolutionsData: 'Loading solutions data...',
    loadingSolutionDetails: 'Loading solution details...',
    loadingIndustriesContent: 'Loading industries content...',
    loadingIndustryDetails: 'Loading industry details...',
    loadingContactContent: 'Loading contact content...',
    loadingFreshGraduatesContent: 'Loading fresh graduates content...',
    loadingExperiencedProfessionalsContent: 'Loading experienced professionals content...',
    loadingCooperativeTrainingContent: 'Loading cooperative training content...',
    loadingPartnerLogos: 'Loading partner logos...',
    loadingLatestBlogs: 'Loading latest blogs...',
    loadingLatestNews: 'Loading latest news...',
    // Error Messages
    errorLoadingContent: 'Error loading content',
    errorLoadingNewsContent: 'Error loading news content',
    errorLoadingNewsDetails: 'Error loading news details',
    errorLoadingBlogContent: 'Error loading blog content',
    errorLoadingAboutContent: 'Error loading about content',
    errorLoadingCareersContent: 'Error loading careers content',
    errorLoadingSolutionsData: 'Error loading solutions data',
    errorLoadingSolutionDetails: 'Error loading solution details',
    errorLoadingIndustryContent: 'Error loading industry content',
    errorLoadingIndustryDetails: 'Error loading industry details',
    errorLoadingContactContent: 'Error loading contact content',
    errorLoadingFreshGraduatesContent: 'Error loading fresh graduates content',
    errorLoadingExperiencedProfessionalsContent: 'Error loading experienced professionals content',
    errorLoadingCooperativeTrainingContent: 'Error loading cooperative training content',
    errorLoadingPartnerLogos: 'Error loading partner logos',
    errorLoadingLatestBlogs: 'Error loading latest blogs',
    errorLoadingLatestNews: 'Error loading latest News',
    // Failed to Load Messages
    failedToLoadNewsData: 'Failed to load news data',
    failedToLoadNewsDetails: 'Failed to load news details',
    failedToLoadBlogContent: 'Failed to load blog content',
    failedToLoadAboutContent: 'Failed to load about content',
    failedToLoadCareersContent: 'Failed to load careers content',
    failedToLoadSolutionsData: 'Failed to load solutions data',
    failedToLoadSolutionDetails: 'Failed to load solution details',
    failedToLoadIndustryContent: 'Failed to load industry content',
    failedToLoadIndustryDetails: 'Failed to load industry details',
    failedToLoadContactContent: 'Failed to load contact content',
    failedToLoadFreshGraduatesContent: 'Failed to load fresh graduates content',
    failedToLoadExperiencedProfessionalsContent: 'Failed to load experienced professionals content',
    failedToLoadCooperativeTrainingContent: 'Failed to load cooperative training content',
    failedToLoadPartnerLogos: 'Failed to load partner logos',
    failedToLoadLatestBlogs: 'Failed to load latest blogs',
    failedToLoadLatestNews: 'Failed to load latest news',
    // No Content Available Messages
    noNewsAvailable: 'No news available.',
    noOtherNewsAvailable: 'No other news available.',
    noBlogsAvailable: 'No blogs available.',
    noOtherBlogsAvailable: 'No other blogs available.',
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
    messageSentSuccessfully: 'Your message has been sent successfully. We will contact you soon.',
    continue: 'Continue',
    // Blog and Navigation
    readNow: 'Read Now',
    browseMore: 'Browse More',
    latestNewsAndUpdates: 'Latest News and Updates',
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
    // Career Form Validation Messages
    pleaseEnterMiddleName: 'Please enter your middle name',
    pleaseEnterLastName: 'Please enter your last name',
    pleaseEnterValidEmail: 'Please enter a valid email',
    pleaseEnterValidPhone: 'Please enter a valid 10-digit phone number',
    pleaseSelectNationality: 'Please select your nationality',
    pleaseEnterDateOfBirth: 'Please enter your date of birth',
    pleaseSelectCountry: 'Please select your country',
    pleaseEnterUniversityName: 'Please enter university name',
    pleaseEnterQualification: 'Please enter your qualification',
    pleaseEnterSpecialization: 'Please enter your specialization',
    pleaseEnterEducationLevel: 'Please enter your education level',
    pleaseEnterGPA: 'Please enter your GPA',
    pleaseUploadResume: 'Please upload your resume',
    pleaseUploadTrainingLetter: 'Please upload your training letter',
    pleaseEnterValidLinkedInUrl: 'Please enter a valid LinkedIn URL',
    pleaseEnterGraduationYear: 'Please enter your graduation year',
    pleaseEnterJobTitle: 'Please enter your job title',
    pleaseEnterTrainingStartDate: 'Please enter training start date',
    pleaseEnterTrainingEndDate: 'Please enter training end date',
    pleaseSelectValidFileType: 'Please select a valid file type (PDF, DOC, or DOCX)',
    // Career Form Labels
    middleName: 'Middle Name',
    lastName: 'Last Name',
    mobileNumber: 'Mobile Number',
    nationality: 'Nationality',
    dateOfBirth: 'Date of Birth',
    countryOfResidence: 'Country of Residence',
    universityCollegeName: 'University / College Name',
    educationalQualification: 'Educational Qualification',
    specialization: 'Specialization',
    currentEducationLevel: 'Current Education Level',
    gpa: 'GPA',
    trainingPeriod: 'Training Period',
    uploadResume: 'Upload Resume',
    universityLetter: 'University Letter (Training Letter)',
    linkedinUrl: 'LinkedIn URL',
    agreeTo: 'Agree to',
    termsAndConditions: 'terms and conditions',
    required: '(Required)',
    optional: '(Optional)',
    // Additional Static Content
    faqs: 'FAQs',
    close: 'Close',
    readMore: 'Read More',
    learnMore: 'Learn More',
    showLess: 'Show Less',
    startService: 'Start Service',
    readMoreText: 'Read More',
    learnMoreText: 'Learn More',
    startServiceText: 'Start Service',
    visuallyHiddenLoading: 'Loading...',
    ariaLabelClose: 'Close',
    // Navigation and UI
    home: 'Home',
    about: 'About',
    contact: 'Contact',
    services: 'Services',
    solutions: 'Solutions',
    industries: 'Industries',
    news: 'News',
    blogs: 'Blogs',
    careers: 'Careers',
    // Theme related
    darkTheme: 'Dark Theme',
    lightTheme: 'Light Theme',
    theme: 'Theme',
    language: 'Language',
    // Modal and Dialog
    modalClose: 'Close',
    modalBackdrop: 'Backdrop',
    // File upload
    fileTypeError: 'File type not allowed',
    cvRequired: 'CV is required',
    letterRequired: 'Training letter is required',
    // Validation messages
    validationError: 'Validation error',
    termsRequired: 'Terms and conditions are required',
    // Experience and education
    pleaseSelectExperience: 'Please select your experience',
    experience: 'Experience',
    graduationYear: 'Graduation Year',
    yearsOfExperience: 'Years of Experience',
    // Fallback content
    businessCriticalNetworkTitle: 'Business Critical Network by stc',
    businessCriticalNetworkDescription: 'The next generation of communications for vital sectors starts here.',
    forunByStcTitle: 'Forun by stc',
    forunByStcDescription: 'Notify. Coordinate. Control.',
    eventManagementPlatformTitle: 'Event Management Platform EMP',
    eventManagementPlatformDescription: 'Comprehensive Overview. Full Control',
    tetraTitle: 'TETRA',
    tetraDescription: 'Transparency. Security. Precision',
    industriesTitle: 'Industries',
    industriesDescription: 'We support every sector that requires rapid response, secure communication, and uninterrupted operations.',
    faqDescription: 'Your Questions Answered Here.',
    instantResponseTitle: 'Instant Response. Secure Operations. Smart Technologies.',
    instantResponseDescription: 'At specialized by stc, we provide advanced mission-critical communication solutions powered by the latest AI and IoT technologies.',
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
    // Loading Messages
    loadingHomeContent: 'جاري تحميل محتوى الصفحة الرئيسية...',
    loadingAboutContent: 'جاري تحميل محتوى الصفحة حولنا...',
    loadingNewsContent: 'جاري تحميل محتوى الأخبار...',
    loadingNewsDetails: 'جاري تحميل تفاصيل الخبر...',
    loadingBlogsContent: 'جاري تحميل محتوى المدونات...',
    loadingBlogContent: 'جاري تحميل محتوى المدونة...',
    loadingCareersContent: 'جاري تحميل محتوى الوظائف...',
    loadingSolutionsContent: 'جاري تحميل محتوى الحلول...',
    loadingSolutionsData: 'جاري تحميل بيانات الحلول...',
    loadingSolutionDetails: 'جاري تحميل تفاصيل الحل...',
    loadingIndustriesContent: 'جاري تحميل محتوى الصناعات...',
    loadingIndustryDetails: 'جاري تحميل تفاصيل الصناعة...',
    loadingContactContent: 'جاري تحميل محتوى الاتصال...',
    loadingFreshGraduatesContent: 'جاري تحميل محتوى الخريجين الجدد...',
    loadingExperiencedProfessionalsContent: 'جاري تحميل محتوى المتخصصين المتجربين...',
    loadingCooperativeTrainingContent: 'جاري تحميل محتوى التدريب المشترك...',
    loadingPartnerLogos: 'جاري تحميل شعارات الشركاء...',
    loadingLatestBlogs: 'جاري تحميل المدونات الأحدث...',
    loadingLatestNews: 'جاري تحميل الأخبار الأحدث...',
    // Error Messages
    errorLoadingContent: 'خطأ في تحميل المحتوى',
    errorLoadingNewsContent: 'خطأ في تحميل الأخبار',
    errorLoadingNewsDetails: 'خطأ في تحميل تفاصيل الخبر',
    errorLoadingBlogContent: 'خطأ في تحميل محتوى المدونة',
    errorLoadingAboutContent: 'خطأ في تحميل محتوى حولنا',
    errorLoadingCareersContent: 'خطأ في تحميل محتوى الوظائف',
    errorLoadingSolutionsData: 'خطأ في تحميل بيانات الحلول',
    errorLoadingSolutionDetails: 'خطأ في تحميل تفاصيل الحل',
    errorLoadingIndustryContent: 'خطأ في تحميل محتوى الصناعة',
    errorLoadingIndustryDetails: 'خطأ في تحميل تفاصيل الصناعة',
    errorLoadingContactContent: 'خطأ في تحميل محتوى الاتصال',
    errorLoadingFreshGraduatesContent: 'خطأ في تحميل محتوى الخريجين الجدد',
    errorLoadingExperiencedProfessionalsContent: 'خطأ في تحميل محتوى المتخصصين المتجربين',
    errorLoadingCooperativeTrainingContent: 'خطأ في تحميل محتوى التدريب المشترك',
    errorLoadingPartnerLogos: 'خطأ في تحميل شعارات الشركاء',
    errorLoadingLatestBlogs: 'خطأ في تحميل المدونات الأحدث',
    errorLoadingLatestNews: 'خطأ في تحميل الاخبار الأحدث',
    // Failed to Load Messages
    failedToLoadNewsData: 'فشل في تحميل بيانات الأخبار',
    failedToLoadNewsDetails: 'فشل في تحميل تفاصيل الخبر',
    failedToLoadBlogContent: 'فشل في تحميل محتوى المدونة',
    failedToLoadAboutContent: 'فشل في تحميل محتوى حولنا',
    failedToLoadCareersContent: 'فشل في تحميل محتوى الوظائف',
    failedToLoadSolutionsData: 'فشل في تحميل بيانات الحلول',
    failedToLoadSolutionDetails: 'فشل في تحميل تفاصيل الحل',
    failedToLoadIndustryContent: 'فشل في تحميل محتوى الصناعة',
    failedToLoadIndustryDetails: 'فشل في تحميل تفاصيل الصناعة',
    failedToLoadContactContent: 'فشل في تحميل محتوى الاتصال',
    failedToLoadFreshGraduatesContent: 'فشل في تحميل محتوى الخريجين الجدد',
    failedToLoadExperiencedProfessionalsContent: 'فشل في تحميل محتوى المتخصصين المتجربين',
    failedToLoadCooperativeTrainingContent: 'فشل في تحميل محتوى التدريب المشترك',
    failedToLoadPartnerLogos: 'فشل في تحميل شعارات الشركاء',
    failedToLoadLatestBlogs: 'فشل في تحميل المدونات الأحدث',
    failedToLoadLatestNews: 'فشل في تحميل الأخبار الأحدث',
    // No Content Available Messages
    noNewsAvailable: 'لا توجد أخبار متاحة.',
    noOtherNewsAvailable: 'لا توجد خبر آخر متاح.',
    noBlogsAvailable: 'لا توجد مدونات متاحة.',
    noOtherBlogsAvailable: 'لا توجد مدونة أخرى متاحة.',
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
    messageSentSuccessfully: 'تم إرسال رسالتك بنجاح. سنتواصل معك قريباً.',
    continue: 'استمرار',
    // Blog and Navigation
    readNow: 'قراءة الآن',
    browseMore: 'تصفح المزيد',
    latestNewsAndUpdates: 'أحدث الأخبار والتحديثات',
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
    // Career Form Validation Messages
    pleaseEnterMiddleName: 'يرجى إدخال اسمك الأوسط',
    pleaseEnterLastName: 'يرجى إدخال اسمك الأخير',
    pleaseEnterValidEmail: 'يرجى إدخال بريد إلكتروني صحيح',
    pleaseEnterValidPhone: 'يرجى إدخال رقم هاتف صحيح مكون من 10 أرقام',
    pleaseSelectNationality: 'يرجى اختيار جنسيتك',
    pleaseEnterDateOfBirth: 'يرجى إدخال تاريخ ميلادك',
    pleaseSelectCountry: 'يرجى اختيار بلدك',
    pleaseEnterUniversityName: 'يرجى إدخال اسم الجامعة',
    pleaseEnterQualification: 'يرجى إدخال مؤهلك العلمي',
    pleaseEnterSpecialization: 'يرجى إدخال تخصصك',
    pleaseEnterEducationLevel: 'يرجى إدخال مستواك التعليمي',
    pleaseEnterGPA: 'يرجى إدخال معدلك التراكمي',
    pleaseUploadResume: 'يرجى رفع سيرتك الذاتية',
    pleaseUploadTrainingLetter: 'يرجى رفع خطاب التدريب',
    pleaseEnterValidLinkedInUrl: 'يرجى إدخال رابط LinkedIn صحيح',
    pleaseEnterGraduationYear: 'يرجى إدخال سنة التخرج',
    pleaseEnterJobTitle: 'يرجى إدخال المسمى الوظيفي',
    pleaseEnterTrainingStartDate: 'يرجى إدخال تاريخ بداية التدريب',
    pleaseEnterTrainingEndDate: 'يرجى إدخال تاريخ نهاية التدريب',
    pleaseSelectValidFileType: 'يرجى اختيار نوع ملف صحيح (PDF أو DOC أو DOCX)',
    // Career Form Labels
    middleName: 'الاسم الأوسط',
    lastName: 'اسم العائلة',
    mobileNumber: 'رقم الجوال',
    nationality: 'الجنسية',
    dateOfBirth: 'تاريخ الميلاد',
    countryOfResidence: 'بلد الإقامة',
    universityCollegeName: 'اسم الجامعة / الكلية',
    educationalQualification: 'المؤهل العلمي',
    specialization: 'التخصص',
    currentEducationLevel: 'المستوى التعليمي الحالي',
    gpa: 'المعدل التراكمي',
    trainingPeriod: 'فترة التدريب',
    uploadResume: 'رفع السيرة الذاتية',
    universityLetter: 'خطاب الجامعة (خطاب التدريب)',
    linkedinUrl: 'رابط LinkedIn',
    agreeTo: 'أوافق على',
    termsAndConditions: 'الشروط والأحكام',
    required: '(مطلوب)',
    optional: '(اختياري)',
    // Additional Static Content
    faqs: 'الأسئلة الشائعة',
    close: 'إغلاق',
    readMore: 'اقرأ المزيد',
    learnMore: 'تعلم المزيد',
    showLess: 'عرض أقل',
    startService: 'ابدأ الخدمة',
    readMoreText: 'اقرأ المزيد',
    learnMoreText: 'تعلم المزيد',
    startServiceText: 'ابدأ الخدمة',
    visuallyHiddenLoading: 'جاري التحميل...',
    ariaLabelClose: 'إغلاق',
    // Navigation and UI
    home: 'الرئيسية',
    about: 'حولنا',
    contact: 'اتصل بنا',
    services: 'الخدمات',
    solutions: 'الحلول',
    industries: 'الصناعات',
    news: 'الأخبار',
    blogs: 'المدونات',
    careers: 'الوظائف',
    // Theme related
    darkTheme: 'الوضع الداكن',
    lightTheme: 'الوضع الفاتح',
    theme: 'الوضع',
    language: 'اللغة',
    // Modal and Dialog
    modalClose: 'إغلاق',
    modalBackdrop: 'خلفية',
    // File upload
    fileTypeError: 'نوع الملف غير مسموح به',
    cvRequired: 'السيرة الذاتية مطلوبة',
    letterRequired: 'خطاب التدريب مطلوب',
    // Validation messages
    validationError: 'خطأ في التحقق',
    termsRequired: 'الشروط والأحكام مطلوبة',
    // Experience and education
    pleaseSelectExperience: 'يرجى اختيار الخبرة',
    experience: 'الخبرة',
    graduationYear: 'سنة التخرج',
    yearsOfExperience: 'سنوات الخبرة',
    // Fallback content
    businessCriticalNetworkTitle: 'شبكة الأعمال الحرجة من stc',
    businessCriticalNetworkDescription: 'يبدأ هنا الجيل القادم من الاتصالات للقطاعات الحيوية.',
    forunByStcTitle: 'فورن من stc',
    forunByStcDescription: 'إشعار. تنسيق. تحكم.',
    eventManagementPlatformTitle: 'منصة إدارة الأحداث EMP',
    eventManagementPlatformDescription: 'نظرة شاملة. تحكم كامل.',
    tetraTitle: 'تترا',
    tetraDescription: 'شفافية. أمان. دقة.',
    industriesTitle: 'الصناعات',
    industriesDescription: 'ندعم كل قطاع يحتاج إلى استجابة سريعة، واتصال آمن، وعمليات متواصلة.',
    faqDescription: 'إجابات أسئلتك هنا.',
    instantResponseTitle: 'استجابة فورية. عمليات آمنة. تقنيات ذكية.',
    instantResponseDescription: 'في المتخصص من stc، نقدم حلول اتصالات متقدمة للعمليات الحرجة مدعومة بأحدث تقنيات الذكاء الاصطناعي وإنترنت الأشياء.',
  },
};

export function getTranslations(locale: string): Translations {
  return translations[locale] || translations.en;
} 