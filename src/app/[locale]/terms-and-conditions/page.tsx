'use client';

import React from 'react';

interface TermsAndConditionsPageProps {
  params: Promise<{
    locale: string;
  }>;
}

export default function TermsAndConditionsPage({ params }: TermsAndConditionsPageProps) {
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
                  <h1>إشعار تعريف الارتباط</h1>
                  
                  <h2>إشعار تعريف الارتباط:</h2>
                  <p>يحدد إشعار تعريف الارتباط الأساس الذي تستند إليه specialized by stc في استخدام ملفات تعريف الارتباط والتقنيات المماثلة على موقعها الإلكتروني. يسري هذا الإشعار اعتبارًا من 6 يوليو 2025.</p>
                  
                  <h3>1- ما هي ملفات تعريف الارتباط وتقنيات التتبع الأخرى؟</h3>
                  <p>ملفات تعريف الارتباط هي ملفات نصية صغيرة قد يضعها موقع الويب على جهاز الكمبيوتر أو الجهاز المحمول الخاص بك عند زيارتك لموقع أو صفحة. وتعمل تقنيات التتبع الأخرى بطريقة مشابهة، حيث تضع ملفات بيانات صغيرة على أجهزتك أو تراقب نشاطك على الإنترنت لتمكيننا من جمع معلومات حول كيفية استخدامك لموقعنا.</p>
                  <p>يسمح لنا ذلك بالتعرف على جهازك بين أجهزة المستخدمين الآخرين. قد تستخدم specialized by stc هذه البيانات لتحليل الاتجاهات والإحصاءات ولمساعدتنا على تقديم خدمة أفضل للعملاء.</p>
                  
                  <h3>2. كيف تستخدم مواقعنا ملفات تعريف الارتباط وتقنيات التتبع الأخرى؟</h3>
                  <p>تستخدم specialized by stc ملفات تعريف الارتباط والتقنيات المشابهة عبر موقعها الإلكتروني لتحسين الأداء وتعزيز تجربة المستخدم. في بعض الأحيان، قد نضع ملف تعريف ارتباط على جهازك ليتعرف عليه الخادم عند الزيارة القادمة، وذلك لتتبع معلومات إحصائية حول التنقل في موقعنا.</p>
                  <p>تُستخدم هذه المعلومات داخليًا فقط، لتحسين تجربة التنقل وقياس فعالية برامج التحليلات.</p>
                  <p>على سبيل المثال، نقيس عدد الزوار والمجالات التي يزورونها، ولكن بطريقة تحافظ على إخفاء الهوية.</p>
                  
                  <h4>فئات ملفات تعريف الارتباط على مواقعنا الإلكترونية:</h4>
                  <div className="table-responsive">
                    <table className="table table-bordered">
                      <thead>
                        <tr>
                          <th>الفئة</th>
                          <th>الوصف</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><strong>ملفات تعريف الارتباط الخاصة بالأداء</strong></td>
                          <td>تُستخدم لجمع معلومات حول زياراتك، مثل الصفحات الأكثر زيارة وأخطاء التصفح. لا تجمع هذه الملفات معلومات شخصية، وجميع البيانات مجهولة المصدر وتُستخدم لتحسين أداء الموقع.</td>
                        </tr>
                        <tr>
                          <td><strong>Google Analytics</strong></td>
                          <td>تُستخدم ملفات تعريف الارتباط لجمع معلومات حول كيفية استخدام الزوار للموقع. تُستخدم هذه البيانات في إعداد التقارير وتحسين الموقع، ولا تُحدد هوية المستخدمين.</td>
                        </tr>
                        <tr>
                          <td><strong>ملفات تعريف الارتباط الوظيفية</strong></td>
                          <td>تسمح للموقع بتذكّر اختياراتك (مثل اللغة) وتوفير تجربة مخصصة. لا تجمع هذه الملفات معلومات تُستخدم للإعلان أو تتبعك خارج الموقع.</td>
                        </tr>
                        <tr>
                          <td><strong>حفظ تفضيلات اللغة</strong></td>
                          <td>تُستخدم لتذكّر اختيار المستخدم للغة باستخدام محدد اللغة، بحيث يُعرض الموقع باللغة المفضلة عند العودة.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  
                  <p>نحافظ على أعلى مستويات السرية لهذه المعلومات، وتُستخدم البيانات مجهولة المصدر فقط لأغراض تحليلية داخلية.</p>
                  
                  <h3>3. إدارة ملفات تعريف الارتباط باستخدام المتصفح:</h3>
                  <p>توجد عدة طرق يمكنك من خلالها قبول أو رفض ملفات تعريف الارتباط. يرجى العلم أن تعطيل بعضها قد يؤثر على وظائف الموقع أو يجعله غير قابل للاستخدام جزئيًا أو كليًا.</p>
                  <p>أيضًا، حذف جميع ملفات تعريف الارتباط من المتصفح سيؤدي إلى حذف التفضيلات المخزنة، مثل إعدادات اللغة أو القبول السابق لملفات تعريف الارتباط.</p>
                  <p>معظم المتصفحات تتيح لك التحكم في ملفات تعريف الارتباط من خلال الإعدادات.</p>
                  <p>يمكنك زيارة الروابط التالية لمعرفة كيفية إدارتها:</p>
                  <ul>
                    <li><strong>Google Chrome:</strong> <a href="https://support.google.com/accounts/answer/61416?co=GENIE.Platform%3DDesktop&hl=en" target="_blank">اضغط هنا</a></li>
                    <li><strong>Microsoft Edge:</strong> <a href="https://support.microsoft.com/en-us/windows/microsoft-edge-browsing-data-and-privacy-bb8174ba-9d73-dcf2-9b4a-c582b4e640dd" target="_blank">اضغط هنا</a></li>
                    <li><strong>Mozilla Firefox:</strong> <a href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop?redirectslug=enable-and-disable-cookies-website-preferences&redirectlocale=en-US" target="_blank">اضغط هنا</a></li>
                    <li><strong>Microsoft Internet Explorer:</strong> <a href="https://support.microsoft.com/en-gb/windows/delete-and-manage-cookies-168dab11-0753-043d-7c16-ede5947fc64d" target="_blank">اضغط هنا</a></li>
                    <li><strong>Opera:</strong> <a href="https://help.opera.com/en/latest/web-preferences/" target="_blank">اضغط هنا</a></li>
                    <li><strong>Apple Safari:</strong> <a href="https://support.apple.com/en-gb/safari" target="_blank">اضغط هنا</a></li>
                  </ul>
                  
                  <p><strong>ملاحظة:</strong> لمزيد من المعلومات حول متصفحات أخرى، يُرجى زيارة موقع مطوّر المتصفح.</p>
                  <p>لإلغاء الاشتراك في تتبع Google Analytics عبر جميع المواقع، يمكنك زيارة: <a href="http://tools.google.com/dlpage/gaoptout" target="_blank">اضغط هنا</a></p>
                  
                  <h3>4. كيف يمكنك الاتصال بنا؟</h3>
                  <p>للاستفسارات المتعلقة بهذا الإشعار، يُرجى التواصل مع مكتب خصوصية البيانات عبر البريد الإلكتروني: <strong><a href="mailto:DMO@stcsc.sa">DMO@stcsc.sa</a></strong></p>
                  
                  <h3>5. التغييرات على هذا الإشعار</h3>
                  <p>تم تحديث هذا الإشعار آخر مرة في يوليو 2025، وسنقوم بإبلاغك بأي تغييرات عند الحاجة. مع ذلك، نوصي بمراجعة هذا الإشعار دوريًا للتحقق من أي تحديثات.</p>
                </>
              ) : (
                // English Content
                <>
                  <h1>Cookie Notice</h1>
                  
                  <h2>Cookie Notice:</h2>
                  <p>The Cookie Notice sets out the basis on which specialized by stc, use cookies and similar technologies on or in relation to our website. This Cookie Notice is effective from 07/06/2025.</p>
                  
                  <h3>1. What are cookies and other tracking technologies?</h3>
                  <p>Cookies are small text files which a website may put on your computer or mobile device when you visit a site or page. The other tracking technologies work similarly to cookies and place small data files on your devices or monitor your website activity to enable us to collect information about how you use our website. This allows our website to recognize your device from those of other users of the website. Specialized by stc may use this data to analyse trends and statistics and to help us provide better customer service.</p>
                  
                  <h3>2. How do our sites use Cookies and Other Tracking Technologies?</h3>
                  <p>Specialized by stc uses cookies and other tracking technologies across its website to improve their performance and enhance your user experience. At times we may seek to place a cookie on your device which allows the server to recognize the device when it visits again, in order to track statistical information about navigation to and throughout certain areas of our website. The information that is tracked by such a cookie is used only for internal purposes, such as to improve website navigation and to measure the effectiveness of our analytics program. For example, we keep track of the domains from which people visit and we also measure visitor activity on the website, but in a manner that would keep the information anonymous.</p>
                  
                  <p>Generally, cookies on our websites are in the following categories:</p>
                  
                  <h4>Category and Description</h4>
                  <div className="table-responsive">
                    <table className="table table-bordered">
                      <thead>
                        <tr>
                          <th>Category</th>
                          <th>Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><strong>Performance cookies:</strong></td>
                          <td>These cookies collect information about your visit and use of this website, for instance which pages you visit the most often, and if you get error messages from web pages. These cookies don't collect information that identifies a visitor. All information these cookies collect is anonymous and is only used to improve how this website works.</td>
                        </tr>
                        <tr>
                          <td><strong>Cookie used on specialized by stc websites to perform Google Analytics:</strong></td>
                          <td>These cookies are used to collect information about how visitors use our website. We use the information to compile reports and to help us improve the website. The cookies collect information in a way that does not directly identify anyone, including the number of visitors to the website and blog, where visitors have come to the website from and the pages they visited.</td>
                        </tr>
                        <tr>
                          <td><strong>Functionality cookies:</strong></td>
                          <td>These cookies allow a site to remember choices you make (such as your username, language, or the region you are in) and provide more enhanced, personal features. These cookies cannot track your browsing activity on other websites. They don't gather any information about you that could be used for advertising or remembering where you've been on the Internet outside our site.</td>
                        </tr>
                        <tr>
                          <td><strong>Cookie used on specialized by stc websites to save users preference for language option:</strong></td>
                          <td>This cookie is used to remember any selection a user has made about language on Specialized by stc website, using the language selector, so that the site will be shown in their chosen language when returning to the site.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  
                  <p>We maintain the highest levels of confidentiality for this information. This anonymous information is used and analyzed only at an aggregate level to help us understand trends and patterns. If you do not want your details used in this manner, you can disable your cookies by setting your browser to reject them or to alert you before one is placed.</p>
                  
                  <h3>3. Managing cookies using your browser:</h3>
                  <p>There are a number of different ways in which you can accept or reject some or all cookies. Some of the main methods of doing so are described below.</p>
                  <p>You are welcome to block the use of some or all of the cookies we use on our website. However, please be aware that doing so may impair our website and its functionality or may even render some or all of it unusable.</p>
                  <p>You should also be aware that clearing all cookies from your browser will also delete any cookies that are storing your preferences, for example, whether you have accepted cookies on a website or language preferences.</p>
                  <p>Alternatively, most web browsers allow some control of most cookies through the browser settings.</p>
                  <p>Find out how to manage cookies on popular browsers:</p>
                  <ul>
                    <li><strong>Google Chrome:</strong> <a href="https://support.google.com/accounts/answer/61416?co=GENIE.Platform%3DDesktop&hl=en" target="_blank">Click here</a></li>
                    <li><strong>Microsoft Edge:</strong> <a href="https://support.microsoft.com/en-us/windows/microsoft-edge-browsing-data-and-privacy-bb8174ba-9d73-dcf2-9b4a-c582b4e640dd" target="_blank">Click here</a></li>
                    <li><strong>Mozilla Firefox:</strong> <a href="https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop?redirectslug=enable-and-disable-cookies-website-preferences&redirectlocale=en-US" target="_blank">Click here</a></li>
                    <li><strong>Microsoft Internet Explorer:</strong> <a href="https://support.microsoft.com/en-gb/windows/delete-and-manage-cookies-168dab11-0753-043d-7c16-ede5947fc64d" target="_blank">Click here</a></li>
                    <li><strong>Opera:</strong> <a href="https://help.opera.com/en/latest/web-preferences/" target="_blank">Click here</a></li>
                    <li><strong>Apple Safari:</strong> <a href="https://support.apple.com/en-gb/safari" target="_blank">Click here</a></li>
                  </ul>
                  
                  <p><strong>Note:</strong> To find information relating to other browsers, visit the browser developer's website.</p>
                  <p>To opt out of being tracked by Google Analytics across all websites, visit: <a href="http://tools.google.com/dlpage/gaoptout" target="_blank">Click here</a></p>
                  
                  <h3>4. How do you contact us?</h3>
                  <p>In case of any queries related to this notice, you can contact our Data Privacy Office at: <strong><a href="mailto:DMO@stcsc.sa">DMO@stcsc.sa</a></strong></p>
                  
                  <h3>5. Changes to this notice</h3>
                  <p>This Notice was last updated in July 2025 and we will notify you of changes we may make to this Notice where required, however, we would recommend that you look back at this notice from time to time to check for any updates.</p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 