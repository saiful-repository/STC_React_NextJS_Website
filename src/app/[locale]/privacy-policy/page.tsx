'use client';

import React from 'react';

interface PrivacyPolicyPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default function PrivacyPolicyPage({ params }: PrivacyPolicyPageProps) {
  const { locale } = React.use(params);

  const isArabic = locale === 'ar';

  return (
    <section className="terms-section-content">
      <div className="container-fluid px-7">
        <div className="row">
          <div className="col-12">
            <div className="terms-content">
              {isArabic ? (
                // Arabic Content
                <>
                  <h1>سياسة الخصوصية</h1>
                  <h2>إشعار خصوصية موقع ويب</h2>
                  <p>تعد خصوصية البينات الشخصية أمرًا مهمًا لشركة specialized by stc يهدف إشعار الخصوصية هذا إلى إعلامك كيف ولماذا سيتم استخدام بياناتك الشخصية، تحديدًا لأغراض التسجيل في موقع الويب، ومدة الاحتفاظ بها. يزودك بمعلومات معينة يجب توفيرها بموجب نظام حماية البيانات الشخصية (م / 19) 1443 هـ والمبادئ العامة لحماية البيانات الشخصية كما ينطبق إشعار الخصوصية هذا على جميع القطاعات ووحدات الأعمال في الشركة. ويلتزم جميع موظفي الشركة والمقاولين والمتعاقدين الذين يعملون إما على أساس دائم أو مؤقت باتباع المعايير المحددة.</p>
                  <p>إذا كانت لديك أي أسئلة أو مخاوف بشأن إشعار الخصوصية هذا أو بياناتك الشخصية، فيرجى التواصل معنا من خلال الهاتف الموحد : (909) أو عن طريق البريد الالكتروني : <a href="mailto:DMO@stcsc.sa">DMO@stcsc.sa</a></p>
                  <h3>specialized by stc</h3>
                  <p>تعد شركة specialized by stc التابعة لشركة stc بموجب تأسيس رقم (1010150269) بتاريخ (1419/03/04) لأغراض تقديم المعطيات اللاسلكية وتقديم خدمة الاتصالات باستخدام نظام الفيسات و اصلاح وصيانة أجهزة الاتصالات العسكرية والبيع بالجملة للأجهزة الأمنية وتشغيل الطائرات بدون طيار لأغراض التصوير الجوي والتدريب في مجال الطائرات بدون طيار والبيع بالتجزئة للطائرات بدون طيار.</p>
                  <h3>لماذا نجمع بياناتك الشخصية ونستخدمها</h3>
                  <p>لتقديم أعلى مستوى من الخدمة والمنتجات، نجمع بياناتك الشخصية ونستخدمها.</p>
                  <p>الأساس القانوني لمعالجة بياناتك الشخصية هو:</p>
                  <ul>
                    <li>تعاقدي - للوفاء بالتزامات الخدمة تجاهك.</li>
                    <li>الموافقة - للأنشطة الأخرى مثل المعلومات والمبيعات والتسويق.</li>
                    <li>الالتزام القانوني - للامتثال للمتطلبات الحكومية بما في ذلك على سبيل المثال لا الحصر، الأمن القومي وحماية الصحة العامة.</li>
                  </ul>
                  <h3>ما هي البيانات الشخصية التي نجمعها ونستخدمها</h3>
                  <p>الأنواع البيانات الشخصية الرئيسية التي نجمعها منك ونستخدمها تشمل ما يلي:</p>
                  <ul>
                    <li>البيانات المطلوبة عند التسجيل في خدماتنا (مثل الاسم وعنوان البريد الإلكتروني والعنوان ورقم الهاتف وتاريخ الميلاد والجنسية والجنس).</li>
                    <li>البيانات المطلوبة لك لاستخدام خدماتنا أو مواقعنا الإلكترونية أو تطبيقات الهاتف المحمول (مثل ملفات تعريف الارتباط وبيانات الاستخدام).</li>
                    <li>البيانات التي يتم تبادلها أثناء التواصل معك (مثل طلبات دعم العملاء والتغذية المرجعية منك).</li>
                    <li>بيانات الجهاز لتوصيات المنتج وحل الشكاوى التقنية (مثل معرف الجهاز).</li>
                    <li>البيانات المطلوبة لتحسين الخدمات التشغيلية وحل الشكاوى المتعلقة بالشبكة (مثل بيانات موقع العميل).</li>
                  </ul>
                  <h3>كيف نجمع بياناتك الشخصية</h3>
                  <p>قد يتم جمع البيانات الشخصية بطرق مختلفة، بما في ذلك:</p>
                  <ul>
                    <li><strong>المنتجات والخدمات</strong> - عند التسجيل أو استخدام أو توقيع عقد لتصبح عميلاً لدينا وتستخدم أحد منتجاتنا أو خدماتنا.</li>
                    <li><strong>التفاعلات المباشرة</strong> - عند إكمال نموذج وإرساله إلينا عبر موقعنا الإلكتروني أو تطبيقات الهاتف المحمول أو البريد الإلكتروني أو البريد أو عبر مكالمة هاتفية إلى مركز الاتصال الخاص بنا. يتضمن ذلك أي بيانات شخصية تقدمها لنا عند إجراء استفسار أو المشاركة في عرض ترويجي.</li>
                    <li><strong>تفاعلات وسائل التواصل الاجتماعي</strong> - أي منشورات وتفاعلات تجريها معنا مباشرة على قنوات التواصل الاجتماعي.</li>
                    <li><strong>التصفح</strong> - بيانات حول كيفية استخدامك لموقع الويب الخاص بنا، بما في ذلك تاريخ ووقت زيارتك ونوع متصفح الإنترنت الذي تستخدمه وكيف تمت إحالتك إلى موقع الويب الخاص بنا.</li>
                    <li><strong>استطلاعات الويب</strong> - تمكّننا استطلاعات الويب الخاصة بنا عبر الإنترنت من جمع بيانات محددة تتعلق بقضايا مثل ملاحظاتك على شكل ومظهر موقعنا الإلكتروني وتطبيقات الأجهزة المحمولة. بالإضافة إلى ذلك، قد نطلب أيضًا معلومات حول العديد من عناصر خدمة العملاء لدينا. ملاحظاتك حيوية ونقدرها وتمكننا من تحسين جودة خدمة العملاء التي نقدمها. ويعتبر توفير اسمك والتفاصيل الأخرى أمرًا اختياريًا.</li>
                    <li><strong>شبكة الاتصالات</strong> - عند استخدام شبكات specialized by stc</li>
                  </ul>
                  <h3>ما مدة احتفاظنا ببياناتك الشخصية</h3>
                  <p>يتم تخزين بياناتك الشخصية طالما كانت ضرورية، وفقًا لفترات الاحتفاظ المحددة، للأغراض التي تم جمعها من أجلها ولتلبية أي متطلبات قانونية أو تنظيمية أو محاسبية أو إعداد تقارير.</p>
                  <h3>كيفية الانسحاب من الرسائل الاعلانية</h3>
                  <ul>
                    <li><strong>البريد الإلكتروني:</strong> يمكنك النقر فوق رابط إلغاء الاشتراك الموجود في البريد الإلكتروني الذي تتلقاه منا.</li>
                    <li><strong>الرسائل القصيرة:</strong> يمكنك اتباع التعليمات الواردة في الرسائل التي تتلقاها منا.</li>
                    <li>او اتصل بنا على الرقم 909</li>
                  </ul>
                  <h3>حماية البيانات والإفصاح عنها</h3>
                  <p>نحن نأخذ حماية بياناتك على محمل الجد وسنستخدم إجراءات أمنية تنظيمية وفنية مناسبة لحماية بياناتك والمحافظة عليها - بما في ذلك التدقيق الداخلي والخارجي وتدريب الموظفين والمقاولين على الخصوصية وتقديم التقارير إلى لجاننا التوجيهية للتدقيق وإدارة البيانات والسلطات التنظيمية - لحماية بياناتك من أي إفشاء أو معالجة غير مصرح به.</p>
                  <p>تحافظ specialized by stc دائمًا على خصوصية وسرية جميع البيانات الشخصية التي يتم جمعها. فلا يجوز الكشف عن هذه البيانات أو مشاركتها إلا عند توافقها مع القانون أو طلبها بموجب القانون أو عندما نعتقد أن هذا الإجراء ضروري أو مرغوب فيه لتوفير المنتجات والخدمات أو الدعم الفني.</p>
                  <p>لن نستخدم أيًا من بياناتك الشخصية لأغراض تجارية أو نشاركها مع أي طرف ثالث بخلاف specialized by stc أو الشركات الشريكة دون موافقة منك ما لم يتم جمعها بدون معرفات على أساس جمع لأغراض تحليلية ودراسات وتقارير مع الالتزام بأنظمة حماية البيانات الشخصية في المملكة العربية السعودية.</p>
                  <p>باستثناء حالات الضرورة القصوى للحفاظ على حياة أو صحة الفرد أو مصالحهم الحيوية أو لمنع أو فحص أو علاج العدوى، لا يجوز لـ specialized by stc نقل البيانات الشخصية خارج المملكة العربية السعودية أو الكشف عنها لطرف خارج المملكة العربية السعودية، ما لم يكن ذلك تنفيذا لالتزام بموجب اتفاقية تكون المملكة العربية السعودية طرفاً فيها أو لخدمة مصالحها.</p>
                  <p>لن تقوم specialized by stc بالكشف عن بياناتك الشخصية دون موافقتك إلا في ظل الظروف التالية حيث يكون الكيان الذي يطلب الكشف كيانًا عامًا وفي هذه الحالة ستتم مشاركة البيانات وفقًا للضوابط والإجراءات المنصوص عليها في قانون حماية البيانات الشخصية المعمول به في المملكة العربية السعودية:</p>
                  <ul>
                    <li>لأغراض أمنية</li>
                    <li>لتطبيق قانون آخر</li>
                    <li>لاستيفاء المتطلبات القضائية</li>
                    <li>لحماية الصحة العامة أو السلامة</li>
                    <li>لحماية حياة أو صحة الفرد</li>
                  </ul>
                  <h3>ما هي حقوق الخصوصية الخاصة بك؟</h3>
                  <p>تود specialized by stc التأكد من أنك على دراية كاملة بجميع حقوق الخصوصية الخاصة بك والتي تشمل:</p>
                  <ul>
                    <li><strong>الحق في الوصول:</strong> يحق لك طلب نسخة من بياناتك الشخصية.</li>
                    <li><strong>الحق في التصحيح:</strong> إذا كنت تعتقد أن البيانات التي نحتفظ بها عنك قد لا تكون محدثة أو دقيقة أو كاملة ، فيمكنك الاتصال بنا لتصحيح تلك البيانات. نحن نبذل جهودًا حسنة النية لمنحك طرقًا لتحديث بياناتك الشخصية ، على الرغم من أن بعض التغييرات تتطلب اتصالًا شخصيًا بممثل specialized by stc.</li>
                    <li><strong>الحق في محو البيانات أو تقييد معالجتها:</strong> يحق لك طلب مسح بياناتك الشخصية أو تقييد معالجتها ، في ظل ظروف معينة ، بما في ذلك إثبات أن هذه البيانات قد تم إرسالها إلينا عن طريق الخطأ ولكن ممارسة هذا الحق قد يؤثر على وصولك لبعض خدماتنا.</li>
                    <li><strong>الحق في الاعتراض:</strong> يحق لك الاعتراض على معالجة specialized by stc لبياناتك الشخصية ، في ظل ظروف معينة.</li>
                    <li><strong>الحق في سحب الموافقة في أي وقت (حيث تعتمد المعالجة على الموافقة):</strong> عندما نعالج البيانات الشخصية بناءً على الموافقة ، يحق لك سحب الموافقة في أي وقت ، يمكنك أيضًا الرجوع إلى قسم- "كيفية الانسحاب"؟</li>
                  </ul>
                  <p>يرجى ملاحظة أن توفير البيانات الشخصية شرط مسبق للتعاقد. ولذلك، فإن عدم إكمال جمع البيانات الشخصية كما هو مطلوب في specialized by stc سيؤثر على توفير الخدمات المطلوبة. كما قد يشمل إنهاء الخدمات المطلوبة</p>
                  <h3>معلومات الخصوصية الخاصة بموقع specialized by stc الإلكتروني وتطبيقات الجوال استخدام ملفات تعريف الارتباط</h3>
                  <p>تستخدم specialized by stc ملفات تعريف الارتباط والتقنيات المماثلة لتحسين تجربتك على موقعنا على الويب. وهذا يشمل ما يلي:</p>
                  <ul>
                    <li>الاحتفاظ بتسجيل الدخول</li>
                    <li>ضرورة تشغيل الموقع</li>
                    <li>فهم كيفية استخدامك لموقعنا على الويب وتطبيقات الهاتف المحمول.</li>
                  </ul>
                  <h3>التغيرات على هذه السياسة</h3>
                  <p>من أجل ضمان استمرارنا في تقديم أفضل تجربة ممكنة وأعلى مستوى من الحماية لك، نحتفظ بالحق في تحديث إشعار الخصوصية عندما يكون ذلك ضروريًا ومناسبًا على سبيل المثال وفقًا للقوانين الجديدة سيكون أي تحديث لإشعار الخصوصية هذا متاحًا على موقعنا على stcsc.sa ولذلك نوصيك بالتحقق من ذلك بشكل دوري.</p>
                  <p>تم آخر تحديث لهذه السياسة يوم Sunday, August 3, 2025</p>
                  <h3>تقديم المعلومات الشخصية</h3>
                  <p>عندما نحتاج إلى جمع البيانات الشخصية بموجب القانون أو بموجب شروط عقد أبرمناه معك وفشلت في تقديم البيانات الشخصية عند الطلب، فقد لا نتمكن من تقديم الخدمات التي طلبتها أو تنفيذ جوانب معينة منها أو قد يتم منعنا من الامتثال لالتزاماتنا القانونية أو التنظيمية.</p>
                  <h3>اتصل بنا</h3>
                  <p>في حال وجود أي استفسارات تتعلق بهذه السياسة، يمكنك التواصل معنا من خلال الرقم 909</p>
                  <h3>سياسة الخصوصية للمواقع الأخرى</h3>
                  <p>يحتوي موقع specialized by stc على روابط لمواقع أخرى. ينطبق إشعار الخصوصية الخاص بنا فقط على موقعنا، لذلك إذا قمت بالنقر فوق ارتباط إلى موقع ويب آخر، فيجب عليك قراءة سياسة الخصوصية الخاصة به.</p>
                  <h3>المراجع</h3>
                  <p>اشعار خصوصية موقع ويب الخاص بشركة الاتصالات السعودية STC</p>
                </>
              ) : (
                // English Content
                <>
                  <h1>Privacy Policy</h1>
                  <h2>Website Privacy Notice</h2>
                  <p>Privacy of personal data is important to specialized by stc. This Privacy Notice aims to let you know how and why your personal data will be used, specifically for website registration purposes, and how long it will be kept. Provides you with certain information that must be provided under the Personal Data Protection System (M/19) A1443 and the General Principles of Personal Data Protection. This Privacy Notice applies to all sectors and business units of the Company. All of the company's employees, contractors and contractors operating either on a permanent or temporary basis are bound by the established criteria.</p>
                  <p>If you have any questions or concerns about this Privacy Notice or your Personal Data, please contact us by standardized phone: (909) or by email: <a href="mailto:DMO@stcsc.sa">DMO@stcsc.sa</a></p>
                  <h3>specialized by stc</h3>
                  <p>specialized by STC is a STC company, under the establishment of No. (1010150269) dated 1419/03/04 for the purposes of providing wireless data, providing VSAT communications service, repair and maintenance of military communications devices, wholesale sale of security devices, operation of drones for aerial photography, drone training and retail of drones.</p>
                  <h3>Why we collect and use your personal data</h3>
                  <p>To provide the highest level of service and products, we collect and use your personal data.</p>
                  <p>The legal basis for processing your personal data is:</p>
                  <ul>
                    <li>Contractual - to meet your service obligations.</li>
                    <li>Approval - for other activities such as information, sales and marketing.</li>
                    <li>Legal obligation - to comply with government requirements including but not limited to, national security and the protection of public health.</li>
                  </ul>
                  <p>The purposes of collecting such data include:</p>
                  <ul>
                    <li>Enabling us to develop, improve, market and/or deliver products and services to specialized by stc customers</li>
                    <li>Enable and support our processes and systems to ensure the continuity and quality of our services and provide accurate invoices and enable us to process product and service payments.</li>
                    <li>Understand customers' needs and eligibility for products and services and recommend products and services that may be relevant to you.</li>
                    <li>Notification of new products and services.</li>
                    <li>Respond to any queries or complaints you have allowing us to provide you with a personalized customer experience across all our channels.</li>
                    <li>Submit reports to external entities and/or customers where these reports do not contain any personal information about you or any information that may identify you as a person in accordance with local privacy regulations</li>
                    <li>For credit checks in certain scenarios, for example when contracting any new products or services and sometimes supplementing the information we collect about you with information from other sources to assess the accuracy of the information we hold, for example the data we collect from government agencies.</li>
                    <li>Prevent fraud where we process your usage data in order to protect and detect fraud, protect and detect misuse or damage to our networks, recover debt, or track those who owe us money resulting from the use of our services.</li>
                  </ul>
                  <p>In addition, specialized by stc may work with others to ensure quality service provision. If your personal data is disclosed to these entities, it will be limited to the purposes specified in this Privacy Notice and approved by you.</p>
                  <h3>What personal data we collect and use</h3>
                  <p>The types of key personal data we collect and use from you include:</p>
                  <ul>
                    <li>The data required when registering for our services (such as name, email address, address, telephone number, date of birth, nationality and sex).</li>
                    <li>The data required for you to use our services, websites or mobile applications (such as cookies and usage data).</li>
                    <li>Data exchanged while communicating with you (such as customer support requests and reference feeding from you).</li>
                    <li>Device data for product recommendations and technical complaints resolution (such as device ID).</li>
                    <li>Data required to improve operational services and resolve grid-related complaints (e.g. client location data).</li>
                  </ul>
                  <h3>How to collect your personal data</h3>
                  <p>Personal data may be collected in different ways, including:</p>
                  <ul>
                    <li><strong>Products and Services</strong> - When you register, use or sign a contract to become our customer and use one of our products or services.</li>
                    <li><strong>Direct interactions</strong> - when you complete a form and send it to us via our website, mobile applications, email, mail, or via a phone call to our call center. This includes any personal data you provide to us when making an enquiry or participating in a promotion.</li>
                    <li><strong>Social media interactions</strong> - any posts and interactions you have with us directly on social media channels.</li>
                    <li><strong>Browsing</strong> - data on how you use our website, including the date and time of your visit, the type of internet browser you use, and how you were referred to our website.</li>
                    <li><strong>Web surveys</strong> - Our online web surveys enable us to collect specific data related to issues such as your feedback on the shape and appearance of our website and mobile applications. In addition, we may also request information about many of our customer service items. Your feedback is vital and we value it and enable us to improve the quality of customer service we offer. Providing your name and other details is optional.</li>
                    <li><strong>Telecommunications network</strong> - when using specialized networks</li>
                  </ul>
                  <h3>How long do we keep your personal data</h3>
                  <p>Your personal data is stored as long as it is necessary, according to the specified retention periods, for the purposes for which it was collected and to meet any legal, regulatory, accounting or reporting requirements.</p>
                  <h3>How to withdraw from advertising messages</h3>
                  <ul>
                    <li><strong>Email:</strong> You can click on the unsubscribe link in the email you receive from us.</li>
                    <li><strong>SMS:</strong> You can follow the instructions contained in the messages you receive from us.</li>
                    <li>Or call us on 909</li>
                  </ul>
                  <h3>Data protection and disclosure</h3>
                  <p>We take the protection of your data seriously and will use appropriate regulatory and technical security procedures to protect and maintain your data - including internal and external auditing, privacy training of employees and contractors, reporting to our audit and data management steering committees and regulatory authorities - to protect your data from any unauthorized disclosure or processing.</p>
                  <p>specialized by stc always maintains the privacy and confidentiality of all personal data collected. Such data may be disclosed or shared only when they are in accordance with the law or are required by law or where we believe that such action is necessary or desirable to provide technical products, services or support.</p>
                  <p>We will not use any of your personal data for commercial purposes or share it with any third party other than specialized by stc or partner companies without your consent unless collected without identification on the basis of collection for analytical purposes, studies and reports with adherence to personal data protection systems in Saudi Arabia.</p>
                  <p>Except where it is absolutely necessary to preserve the life, health or vital interests of the individual or to prevent, examine or treat the infection, specialized by stc may not transfer or disclose personal data outside Saudi Arabia to a party outside Saudi Arabia unless it is in compliance with an obligation under an agreement to which Saudi Arabia is a party or in the service of its interests.</p>
                  <p>specialized by stc will only disclose your personal data without your consent under the following circumstances where the entity requesting disclosure is a public entity in which case the data will be shared in accordance with the controls and procedures set out in the Personal Data Protection Act applicable in Saudi Arabia:</p>
                  <ul>
                    <li>For security purposes</li>
                    <li>Application of another law</li>
                    <li>to meet judicial requirements</li>
                    <li>To protect public health or safety</li>
                    <li>To protect the life or health of the individual</li>
                  </ul>
                  <h3>What are your privacy rights?</h3>
                  <p>specialized by stc would like to make sure you are fully aware of all your privacy rights which include:</p>
                  <ul>
                    <li><strong>Right of Access:</strong> You are entitled to request a copy of your personal data.</li>
                    <li><strong>Right to correction:</strong> If you believe that the data we hold about you may not be up to date, accurate or complete, you can contact us to correct that data. We are making good faith efforts to give you ways to update your personal data, although some changes require personal contact with a specialized by stc representative.</li>
                    <li><strong>Right to erase or restrict the processing of data:</strong> You have the right to request that your personal data be cleared or restricted in processing, under certain circumstances, including by proving that such data was sent to us in error but exercising this right may affect your access to some of our services.</li>
                    <li><strong>Right to object:</strong> You are entitled to object to the specialized by stc processing of your personal data, under certain circumstances.</li>
                    <li><strong>Right to withdraw consent at any time (where processing depends on consent):</strong> When we process personal data based on consent, you have the right to withdraw consent at any time, you can also refer to the section - "How to withdraw"?</li>
                  </ul>
                  <p>Please note that the provision of personal data is a prerequisite for contracting. Therefore, failure to complete the collection of personal data as required by specialized by stc will affect the provision of the required services. It may also include termination of required services</p>
                  <h3>Privacy Information for specialized by stc website and mobile apps Use cookies</h3>
                  <p>specialized by stc uses cookies and similar technologies to improve your experience on our website. This includes:</p>
                  <ul>
                    <li>Keep Login</li>
                    <li>Need to operate the site</li>
                    <li>Understand how you use our website and mobile apps.</li>
                  </ul>
                  <h3>Changes to this policy</h3>
                  <p>In order to ensure we continue to offer you the best possible experience and the highest level of protection, we reserve the right to update the Privacy Notice when necessary and appropriate for example in accordance with the new laws. Any update to this Privacy Notice will be available on our stcsc.sa website and we therefore recommend that you check this periodically.</p>
                  <p>This policy was last updated on Sunday, August 3, 2025</p>
                  <h3>Submission of personal information</h3>
                  <p>When we need to collect personal data under the law or under the terms of a contract, we entered into with you and failed to provide personal data upon request, we may not be able to provide the services you have requested or perform certain aspects of it or may be prevented from complying with our legal or regulatory obligations.</p>
                  <h3>Contact Us</h3>
                  <p>If you have any questions about this policy, you can contact us at 909</p>
                  <h3>Privacy Policy for Other Sites</h3>
                  <p>The specialized by stc website contains links to other sites. Our privacy notice only applies to our site, so if you click on a link to another website, you should read its privacy policy.</p>
                  <h3>References</h3>
                  <p>Website Privacy Notice/Policy of Saudi Telecommunication Company STC</p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 