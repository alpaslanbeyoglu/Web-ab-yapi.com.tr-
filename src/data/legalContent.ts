import { CompanyInfo } from '../types';

export type LegalDocKey = 'kvkk' | 'privacy' | 'cookies';

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LegalDocument {
  key: LegalDocKey;
  path: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSection[];
}

export type LegalLanguage = 'tr' | 'en' | 'ar';

export function getLegalDocuments(
  language: LegalLanguage,
  companyInfo: CompanyInfo
): Record<LegalDocKey, LegalDocument> {
  const fullName = companyInfo.fullName || 'Alpaslan Beyoğlu Yapı Ltd. Şti.';
  const address = `${companyInfo.address}, 34098 ${companyInfo.district} / ${companyInfo.city}`;
  const email = companyInfo.email || 'ab.taahhut@gmail.com';
  const phone = companyInfo.phone || '+90 (551) 010 22 00';
  const domain = companyInfo.domain || 'ab-yapi.com.tr';

  if (language === 'en') {
    return {
      kvkk: {
        key: 'kvkk',
        path: '/kvkk',
        title: 'KVKK Clarification Text',
        subtitle: 'Information notice under Law No. 6698 on the Protection of Personal Data',
        lastUpdated: '25.12.2026',
        sections: [
          {
            heading: '1. Data Controller Identity',
            paragraphs: [
              `As AB Yapı (${fullName}), we process personal data in accordance with Law No. 6698 on the Protection of Personal Data (“KVKK”) and related secondary legislation.`,
            ],
            bullets: [
              `Title: ${fullName} (AB Yapı)`,
              `Address: ${address}`,
              `Phone: ${phone}`,
              `Email: ${email}`,
              `Website: https://${domain}`,
            ],
          },
          {
            heading: '2. Categories of Personal Data Processed',
            bullets: [
              'Identity & Contact Data: Full name, phone number, email address (when provided through forms, phone calls, or WhatsApp).',
              'Property & Inquiry Data: District, apartment count, building age, subject, and free-text notes shared for preliminary building evaluation.',
              'Location & Sensor Data (On-Device Only): In the optional nearby project compass feature, browser geolocation and device orientation are processed strictly on your device and are never transmitted to or stored on our servers.',
              'Technical & Preference Data: Language selection, cookie consent record, and—only if you opt in—anonymized analytics and advertising cookie identifiers.',
            ],
          },
          {
            heading: '3. Purposes and Legal Bases of Processing',
            paragraphs: [
              'Personal data is processed on the following legal grounds under Articles 5 and 6 of KVKK:',
            ],
            bullets: [
              'Establishing or performing a contract / responding to your inspection and proposal request (Art. 5/2-c): evaluating urban transformation inquiries under Law No. 6306 and communicating with property owners.',
              'Fulfilling legal obligations (Art. 5/2-ç): statutory compliance, official correspondence, and archiving obligations.',
              'Legitimate interest (Art. 5/2-f): ensuring website security, preserving language preferences, and recording your cookie choices.',
              'Explicit consent (Art. 5/1): optional analytics cookies (Google Analytics 4) and advertising/marketing cookies (Google AdSense), which remain disabled unless you actively opt in.',
            ],
          },
          {
            heading: '4. Collection Methods',
            paragraphs: [
              'Data is collected electronically or verbally through the contact form (saved locally in your browser until you choose to send it via WhatsApp or email), direct telephone calls, WhatsApp messages, email correspondence, browser preferences, and—subject to consent—analytics/advertising cookies.',
            ],
          },
          {
            heading: '5. Transfers to Third Parties and Abroad (Art. 8 & 9)',
            paragraphs: [
              'We do not sell personal data. Depending on the features you choose to use, data may be processed through or transferred to the following domestic or international service providers:',
            ],
            bullets: [
              'Communication Channels Initiated by You: WhatsApp (Meta Platforms) and your email provider when you choose to deliver an inquiry summary.',
              'Consent-Based Analytics & Advertising (Abroad): Google Analytics 4 and Google AdSense (Google LLC) only if you enable the respective cookie categories.',
              'Embedded & Technical Infrastructure: Google Maps (loaded on demand when you click to view the office map), Google Fonts, OpenStreetMap map tiles, Leaflet CDN (unpkg.com), and exchange-rate lookup (open.er-api.com).',
            ],
          },
          {
            heading: '6. Retention and Deletion',
            paragraphs: [
              'Inquiry summaries prepared on the contact form are stored only in your browser’s local storage until cleared. Personal data communicated directly to AB Yapı via email, WhatsApp, or phone is retained only for the period required by the purpose of communication and applicable Turkish legislation (such as contract, tax, and limitation periods), then securely deleted, destroyed, or anonymized.',
            ],
          },
          {
            heading: '7. Your Rights Under Article 11 & Application Method',
            paragraphs: [
              'Pursuant to Article 11 of KVKK, you may apply to us at any time to learn whether your data is processed, request information, learn the purpose of processing and whether it is used accordingly, know domestic/international recipients, request correction of incomplete/inaccurate data, request deletion or destruction, request notification to recipients, object to automated analysis resulting in an unfavorable outcome, and claim compensation for unlawful damages.',
              `You may submit written requests to ${address} or email ${email} with your identity verification details. Requests are concluded free of charge as soon as possible and within 30 days at the latest. You also have the right to file a complaint with the Turkish Personal Data Protection Board (KVKK Kurulu) where statutory conditions are met.`,
            ],
          },
        ],
      },
      privacy: {
        key: 'privacy',
        path: '/gizlilik-politikasi',
        title: 'Privacy Policy',
        subtitle: 'Transparent summary of how AB Yapı protects visitor and customer information',
        lastUpdated: '25.12.2026',
        sections: [
          {
            heading: '1. Our Privacy Commitment',
            paragraphs: [
              `AB Yapı (${fullName} - ${domain}) handles visitor information transparently and minimizes data collection across all web tools.`,
            ],
          },
          {
            heading: '2. Contact Form & Communication Flow',
            paragraphs: [
              'Information entered into the Building Inspection & Proposal Form is stored locally in your browser so you can review it before sending. It is only transmitted to our team when you click to open WhatsApp or your email application, which are third-party platforms governed by their own privacy terms.',
            ],
          },
          {
            heading: '3. Third-Party Services & Advertising',
            paragraphs: [
              'We do not sell your personal information. However, optional third-party tools operate on our website as disclosed below:',
            ],
            bullets: [
              'Google Analytics 4: Runs in Google Consent Mode v2 with analytics storage denied by default until you accept analytics cookies.',
              'Google AdSense: The advertising script is not loaded unless you explicitly opt in to marketing/advertising cookies.',
              'On-Demand Office Map: The Google Maps embed on the Contact page only loads after you click to load it, while direct directions links remain available.',
              'Essential Technical Requests: Standard web infrastructure calls such as Google Fonts, OpenStreetMap tiles, Leaflet CSS, and currency rate lookup (open.er-api.com) may expose your IP address to those providers.',
            ],
          },
          {
            heading: '4. On-Device Location Feature',
            paragraphs: [
              'The optional nearby project compass calculates distances strictly inside your browser. Your GPS coordinates and device orientation are not sent to or saved on AB Yapı servers.',
            ],
          },
          {
            heading: '5. Security & Control',
            paragraphs: [
              'Our website uses HTTPS/TLS encryption and up-to-date browser security headers. You can update or withdraw your cookie preferences at any time using the Cookie Preferences link in the footer.',
            ],
          },
        ],
      },
      cookies: {
        key: 'cookies',
        path: '/cerez-politikasi',
        title: 'Cookie Policy',
        subtitle: 'Cookie categories, purposes, and how to manage or withdraw your consent',
        lastUpdated: '25.12.2026',
        sections: [
          {
            heading: '1. What Are Cookies & Local Storage?',
            paragraphs: [
              'Cookies and browser storage entries (localStorage) are small data records saved on your device to keep essential features working and—only with your permission—to measure site performance or display relevant advertisements.',
            ],
          },
          {
            heading: '2. Cookie Categories Used',
            bullets: [
              'Strictly Necessary Cookies & Storage (Always Active): Stores your language choice (abyapi_lang), cookie consent record (abyapi_cookie_consent_v1), and offline/app functionality. No explicit consent is required under KVKK guidance.',
              'Analytics Cookies (Consent Required — Google Analytics 4): Helps measure aggregate page views and contact button usage with IP anonymization enabled. Denied by default via Google Consent Mode v2.',
              'Advertising & Marketing Cookies (Consent Required — Google AdSense): Enables ad serving and measurement by Google and its partners. The AdSense script is not loaded unless you enable this category.',
            ],
          },
          {
            heading: '3. International Data Transfers',
            paragraphs: [
              'If you accept Analytics or Marketing cookies, related cookie identifiers and usage signals are processed on Google servers located abroad. You may reject these categories without affecting core access to AB Yapı content.',
            ],
          },
          {
            heading: '4. Managing or Withdrawing Consent',
            paragraphs: [
              'You can change your preferences or withdraw previously granted consent at any time using the “Cookie Preferences” button in the site footer, or clear/block cookies directly in your browser settings. When you revoke optional categories, existing known analytics/ad cookies are automatically cleared.',
            ],
          },
        ],
      },
    };
  }

  if (language === 'ar') {
    return {
      kvkk: {
        key: 'kvkk',
        path: '/kvkk',
        title: 'نص الإفصاح وفق قانون حماية البيانات الشخصية (KVKK)',
        subtitle: 'إشعار بموجب القانون التركي رقم 6698 لحماية البيانات الشخصية',
        lastUpdated: '25.12.2026',
        sections: [
          {
            heading: '1. هوية مسؤول البيانات',
            paragraphs: [
              `تلتزم شركة AB Yapı (${fullName}) بمعالجة البيانات الشخصية وفقاً للقانون رقم 6698 (KVKK) والتشريعات ذات الصلة.`,
            ],
            bullets: [
              `الاسم التجاري: ${fullName} (AB Yapı)`,
              `العنوان: ${address}`,
              `الهاتف: ${phone}`,
              `البريد الإلكتروني: ${email}`,
              `الموقع الإلكتروني: https://${domain}`,
            ],
          },
          {
            heading: '2. فئات البيانات الشخصية المعالجة',
            bullets: [
              'بيانات الهوية والتواصل: الاسم الكامل، رقم الهاتف، البريد الإلكتروني عند التواصل عبر النموذج أو الهاتف أو واتساب.',
              'بيانات العقار والطلب: المنطقة، عدد الشقق، عمر المبنى، وموضوع الطلب والملاحظات.',
              'بيانات الموقع والاتجاه (على جهازك فقط): في ميزة البوصلة الاختيارية لمعرفة أقرب مشروع، تتم معالجة الموقع داخل جهازك فقط ولا يتم إرساله أو حفظه في خوادمنا.',
              'البيانات التقنية والتفضيلات: لغة الموقع وسجل موافقة ملفات الارتباط، ولا يتم تفعيل التحليلات أو الإعلانات إلا بموافقتك الصريحة.',
            ],
          },
          {
            heading: '3. أغراض المعالجة والأساس القانوني',
            bullets: [
              'إبرام العقد أو تنفيذ طلب الفحص المبدئي والتواصل (المادة 5/2-ج): تقييم طلبات التحول الحضري وفق القانون رقم 6306.',
              'الالتزام القانوني (المادة 5/2-ç): الوفاء بالالتزامات النظامية والرد على الطلبات الرسمية.',
              'المصلحة المشروعة (المادة 5/2-f): حماية أمن الموقع وحفظ إعدادات اللغة وتفضيلات ملفات الارتباط.',
              'الموافقة الصريحة (المادة 5/1): ملفات الارتباط التحليلية (Google Analytics 4) والإعلانية (Google AdSense) تظل معطلة ما لم توافق عليها.',
            ],
          },
          {
            heading: '4. طرق جمع البيانات',
            paragraphs: [
              'يتم جمع البيانات إلكترونياً أو شفهياً عبر نموذج الاتصال (المحفوظ محلياً في متصفحك حتى تختار إرساله عبر واتساب أو البريد الإلكتروني)، والمكالمات الهاتفية، وواتساب، والبريد الإلكتروني، وملفات الارتباط بعد الموافقة.',
            ],
          },
          {
            heading: '5. النقل إلى أطراف ثالثة أو خارج البلاد (المادتان 8 و9)',
            bullets: [
              'قنوات التواصل التي تبدأها أنت: واتساب (Meta Platforms) ومزود البريد الإلكتروني عند إرسال ملخص الطلب.',
              'خدمات التحليل والإعلان بموافقة صريحة: Google Analytics 4 وGoogle AdSense (Google LLC) خارج البلاد فقط عند التفعيل.',
              'البنية التقنية والخدمات المضمنة: خرائط Google (تُحمَّل فقط عند النقر)، Google Fonts، خرائط OpenStreetMap، وخدمة أسعار الصرف (open.er-api.com).',
            ],
          },
          {
            heading: '6. مدة الاحتفاظ والإتلاف',
            paragraphs: [
              'يبقى ملخص نموذج الاتصال في التخزين المحلي لمتصفحك فقط حتى تقوم بحذفه. أما البيانات المرسلة مباشرة إلينا فتُحفظ طوال المدة اللازمة لغرض التواصل والالتزامات القانونية ثم تُحذف أو تُجهّل بأمان.',
            ],
          },
          {
            heading: '7. حقوقك بموجب المادة 11 وطريقة التقديم',
            paragraphs: [
              'يحق لك معرفة ما إذا كانت بياناتك تُعالج، وطلب تصحيحها أو حذفها، ومعرفة الجهات التي نُقلت إليها، والاعتراض على النتائج الآلية غير المرغوبة، وطلب التعويض عن الأضرار غير القانونية.',
              `يمكنك تقديم طلبك خطياً إلى ${address} أو عبر البريد الإلكتروني ${email}. يتم الرد مجاناً خلال 30 يوماً كحد أقصى، كما يحق لك تقديم شكوى إلى مجلس حماية البيانات الشخصية التركي عند استيفاء الشروط القانونية.`,
            ],
          },
        ],
      },
      privacy: {
        key: 'privacy',
        path: '/gizlilik-politikasi',
        title: 'سياسة الخصوصية',
        subtitle: 'توضيح شفاف حول كيفية حماية بيانات الزوار والعملاء لدى AB Yapı',
        lastUpdated: '25.12.2026',
        sections: [
          {
            heading: '1. التزامنا بالخصوصية',
            paragraphs: [
              `تتعامل شركة AB Yapı (${fullName} - ${domain}) مع بيانات الزوار بشفافية وتقتصر على الحد الأدنى الضروري لتقديم خدماتها.`,
            ],
          },
          {
            heading: '2. نموذج التواصل وآلية الإرسال',
            paragraphs: [
              'تُحفظ البيانات المدخلة في النموذج محلياً في متصفحك لمراجعتها قبل الإرسال، ولا تصل إلى فريقنا إلا عند نقرك لإرسالها عبر واتساب أو تطبيق البريد الإلكتروني.',
            ],
          },
          {
            heading: '3. خدمات الطرف الثالث والإعلانات',
            bullets: [
              'Google Analytics 4: يعمل بنظام Consent Mode v2 مع تعطيل التخزين التحليلي افتراضياً حتى تمنح الموافقة.',
              'Google AdSense: لا يتم تحميل السكربت الإعلاني إطلاقاً إلا بعد موافقتك الصريحة على ملفات الارتباط الإعلانية.',
              'خريطة المكتب المضمنة: لا تُحمَّل خريطة Google إلا عند نقرك على زر التحميل، مع بقاء رابط الاتجاهات متاحاً.',
              'الخدمات التقنية: قد تتلقى خدمات مثل Google Fonts وOpenStreetMap وopen.er-api.com عنوان IP أثناء التصفح.',
            ],
          },
          {
            heading: '4. ميزة الموقع على الجهاز',
            paragraphs: [
              'تُحسب المسافات في ميزة البوصلة الاختيارية محلياً داخل المتصفح ولا تُرسل إحداثيات GPS إلى خوادمنا.',
            ],
          },
          {
            heading: '5. الأمان والتحكم',
            paragraphs: [
              'يعمل الموقع بتشفير HTTPS/TLS، ويمكنك تعديل تفضيلات ملفات الارتباط أو سحب موافقتك في أي وقت من تذييل الصفحة.',
            ],
          },
        ],
      },
      cookies: {
        key: 'cookies',
        path: '/cerez-politikasi',
        title: 'سياسة ملفات الارتباط',
        subtitle: 'فئات ملفات الارتباط وأغراضها وكيفية إدارة أو سحب الموافقة',
        lastUpdated: '25.12.2026',
        sections: [
          {
            heading: '1. ما هي ملفات الارتباط والتخزين المحلي؟',
            paragraphs: [
              'هي سجلات صغيرة تُحفظ على جهازك لضمان عمل الميزات الأساسية، ولا تُستخدم للتحليل أو الإعلان إلا بعد موافقتك الصريحة.',
            ],
          },
          {
            heading: '2. الفئات المستخدمة',
            bullets: [
              'ملفات الارتباط الضرورية (نشطة دائماً): حفظ اللغة (abyapi_lang) وتفضيلات الموافقة (abyapi_cookie_consent_v1).',
              'ملفات الارتباط التحليلية (بموافقة صريحة — Google Analytics 4): قياس الزيارات بشكل مجهول مع إخفاء عنوان IP.',
              'ملفات الارتباط الإعلانية والتسويقية (بموافقة صريحة — Google AdSense): تفعيل الإعلانات فقط عند موافقتك.',
            ],
          },
          {
            heading: '3. نقل البيانات خارج البلاد',
            paragraphs: [
              'عند تفعيل ملفات التحليل أو الإعلان قد تُعالج المعرفات ذات الصلة عبر خوادم Google خارج البلاد.',
            ],
          },
          {
            heading: '4. تعديل الموافقة أو سحبها',
            paragraphs: [
              'يمكنك فتح نافذة «تفضيلات ملفات الارتباط» من أسفل الصفحة في أي وقت لتعديل اختيارك أو سحبه، وعند السحب يتم مسح ملفات التحليل والإعلان المعروفة تلقائياً.',
            ],
          },
        ],
      },
    };
  }

  return {
    kvkk: {
      key: 'kvkk',
      path: '/kvkk',
      title: 'KVKK Aydınlatma Metni',
      subtitle: '6698 Sayılı Kişisel Verilerin Korunması Kanunu kapsamında bilgilendirme',
      lastUpdated: '25.12.2026',
      sections: [
        {
          heading: '1. Veri Sorumlusunun Kimliği',
          paragraphs: [
            `AB Yapı (${fullName}) olarak kişisel verilerinizin güvenliğine ve mahremiyetine önem veriyoruz. İşbu aydınlatma metni, 6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) m.10 ve Aydınlatma Yükümlülüğünün Yerine Getirilmesinde Uyulacak Usul ve Esaslar Hakkında Tebliğ uyarınca hazırlanmıştır.`,
          ],
          bullets: [
            `Unvan: ${fullName} (AB Yapı)`,
            `Adres: ${address}`,
            `Telefon: ${phone}`,
            `E-Posta: ${email}`,
            `Web Sitesi: https://${domain}`,
            'MERSİS / Vergi ve KEP bilgileri resmi sözleşme ve yazılı başvuru aşamasında ayrıca paylaşılır.',
          ],
        },
        {
          heading: '2. İşlenen Kişisel Veri Kategorileri',
          bullets: [
            'Kimlik ve İletişim Verileri: İletişim formu, telefon görüşmesi, e-posta veya WhatsApp üzerinden paylaştığınız ad-soyad, telefon numarası ve e-posta adresi.',
            'Yapı ve Talep Bilgileri: Ön inceleme ve teklif talebi kapsamında paylaştığınız ilçe, daire sayısı, bina yaşı, konu ve mesaj notları.',
            'Konum ve Cihaz Yönü Verisi (Yalnızca Cihaz İçi): İsteğe bağlı “En Yakın Projemiz” pusula özelliğinde GPS konumu ve cihaz yönü yalnızca tarayıcınızda hesaplanır; sunucularımıza aktarılmaz ve kaydedilmez.',
            'İşlem Güvenliği ve Çerez Tercih Verileri: Dil tercihi, çerez onay kaydı; açık rıza vermeniz halinde ise IP anonimleştirmeli analitik ve reklam çerez tanımlayıcıları.',
          ],
        },
        {
          heading: '3. Kişisel Verilerin İşlenme Amaçları ve Hukuki Sebepleri',
          paragraphs: [
            'Kişisel verileriniz aşağıdaki amaçlarla ve KVKK m.5’te belirtilen hukuki sebeplere dayanılarak işlenmektedir:',
          ],
          bullets: [
            'Bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması (m.5/2-c): 6306 sayılı Kanun kapsamındaki bina ön inceleme, kentsel dönüşüm danışmanlığı ve teklif taleplerinizin değerlendirilmesi ve sizinle iletişime geçilmesi.',
            'Hukuki yükümlülüğün yerine getirilmesi (m.5/2-ç): Mevzuattan kaynaklanan bilgi, belge ve yasal başvuru yükümlülüklerinin karşılanması.',
            'Meşru menfaat (m.5/2-f): Web sitesinin güvenliğinin sağlanması, dil tercihlerinizin ve çerez kararlarınızın hatırlanması.',
            'Açık rıza (m.5/1): Zorunlu olmayan analitik çerezleri (Google Analytics 4) ile reklam/pazarlama çerezlerinin (Google AdSense) çalıştırılması. Açık rıza vermediğiniz sürece bu çerezler devre dışıdır.',
          ],
        },
        {
          heading: '4. Kişisel Verilerin Toplanma Yöntemi',
          paragraphs: [
            'Verileriniz; web sitemizdeki iletişim formu (veriler önce tarayıcınızda özetlenir, yalnızca siz seçerseniz WhatsApp veya e-posta üzerinden iletilir), telefon hatlarımız, WhatsApp hattımız, e-posta yazışmalarımız, tarayıcı tercihleri ve onay vermeniz halinde çerezler aracılığıyla elektronik veya sözlü yöntemlerle toplanır.',
          ],
        },
        {
          heading: '5. Verilerin Aktarılması ve Yurt Dışına Aktarım (m.8 ve m.9)',
          paragraphs: [
            'Kişisel verileriniz hiçbir şekilde satılmaz. Kullandığınız özelliklere veya verdiğiniz açık rızaya bağlı olarak aşağıdaki yurt içi/yurt dışı alıcı grupları ve teknik servislerle etkileşim oluşabilir:',
          ],
          bullets: [
            'Sizin Başlattığınız İletişim Kanalları: Talep özetini WhatsApp üzerinden göndermeyi seçerseniz Meta Platforms (WhatsApp), e-posta ile göndermeyi seçerseniz ilgili e-posta servis sağlayıcısı.',
            'Açık Rızaya Tabi Analitik ve Reklam (Yurt Dışı): Yalnızca ilgili çerez kategorisini onaylarsanız Google LLC (Google Analytics 4 ve Google AdSense).',
            'Gömülü Harita ve Teknik Altyapı Servisleri: İletişim sayfasındaki Google Haritalar penceresi yalnızca siz “Haritayı Yükle” butonuna tıkladığınızda yüklenir. Ayrıca yazı tipi (Google Fonts), harita altlığı (OpenStreetMap), Leaflet CDN (unpkg.com) ve güncel döviz kuru sorgusu (open.er-api.com) nedeniyle tarayıcı IP bilgisi ilgili teknik sağlayıcılara iletilebilir.',
          ],
        },
        {
          heading: '6. Saklama Süresi ve İmha',
          paragraphs: [
            'İletişim formunda oluşturduğunuz talep özeti yalnızca kendi tarayıcınızın yerel depolama alanında (localStorage) tutulur ve siz sildiğinizde kaldırılır. Telefon, WhatsApp veya e-posta ile şirketimize ulaşan kişisel veriler ise yalnızca iletişim amacının gerektirdiği ve ilgili mevzuatta (ör. vergi ve zamanaşımı süreleri) öngörülen süre boyunca muhafaza edilip sürenin sonunda güvenli şekilde silinir, yok edilir veya anonim hale getirilir.',
          ],
        },
        {
          heading: '7. KVKK Madde 11 Kapsamındaki Haklarınız ve Başvuru Usulü',
          paragraphs: [
            'KVKK’nın 11. maddesi uyarınca; kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, işlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme, yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme, eksik veya yanlış işlenmişse düzeltilmesini isteme, silinmesini/yok edilmesini talep etme, yapılan işlemlerin aktarılan üçüncü kişilere bildirilmesini isteme, münhasıran otomatik sistemler ile analiz sonucu aleyhinize bir sonuç doğmasına itiraz etme ve kanuna aykırı işleme nedeniyle zarara uğramanız hâlinde tazminat talep etme haklarına sahipsiniz.',
            `Taleplerinizi kimliğinizi tevsik edici bilgilerle birlikte yazılı olarak "${address}" adresine veya "${email}" e-posta adresine iletebilirsiniz. Başvurularınız niteliğine göre en kısa sürede ve en geç 30 gün içinde ücretsiz olarak sonuçlandırılır. Şartların oluşması halinde Kişisel Verileri Koruma Kurulu’na şikâyette bulunma hakkınız saklıdır.`,
          ],
        },
      ],
    },
    privacy: {
      key: 'privacy',
      path: '/gizlilik-politikasi',
      title: 'Gizlilik Politikası',
      subtitle: 'AB Yapı ziyaretçi ve müşteri bilgilerinin nasıl işlendiğine dair şeffaf özet',
      lastUpdated: '25.12.2026',
      sections: [
        {
          heading: '1. Gizlilik Yaklaşımımız',
          paragraphs: [
            `AB Yapı (${fullName} - ${domain}) olarak ziyaretçilerimizin gizliliğine önem veriyor, yalnızca hizmet ve iletişim için gerekli olan asgari veriyle çalışıyoruz.`,
          ],
        },
        {
          heading: '2. İletişim Formu ve Yönlendirme Akışı',
          paragraphs: [
            'İletişim formuna girdiğiniz bilgiler sessizce bir sunucuya gönderilmez; özet halinde tarayıcınızda hazırlanır. Talebiniz yalnızca siz “WhatsApp’tan Gönder” veya “E-Posta ile Gönder” seçeneğini tıkladığınızda ilgili platform üzerinden ekibimize ulaşır. Bu kanallar kendi gizlilik politikalarına tabidir.',
          ],
        },
        {
          heading: '3. Üçüncü Taraf Hizmetler, Analitik ve Reklam',
          paragraphs: [
            'Kişisel verileriniz üçüncü şahıslara satılmaz. Sitemizde yer alan harici servisler şeffaf şekilde aşağıda belirtilmiştir:',
          ],
          bullets: [
            'Google Analytics 4: Google Consent Mode v2 ile varsayılan olarak kapalı (reddedilmiş) başlar; yalnızca “Analitik Çerezler” onaylandığında IP anonimleştirmeli olarak ölçüm yapar.',
            'Google AdSense: Reklam betiği sayfa açılışında otomatik yüklenmez; yalnızca “Reklam ve Pazarlama Çerezleri” için açık rıza verdiğinizde yüklenir.',
            'Tıklamayla Yüklenen Harita: İletişim sayfasındaki Google Haritalar penceresi varsayılan olarak kapalıdır ve yalnızca “Haritayı Yükle” düğmesine basıldığında yüklenir. Doğrudan Google Haritalar yol tarifi bağlantısı her zaman kullanılabilir.',
            'Teknik Altyapı Çağrıları: Yazı tipleri (Google Fonts), proje haritası altlığı (OpenStreetMap), Leaflet stil dosyası (unpkg.com) ve maliyet hesaplayıcı döviz kuru sorgusu (open.er-api.com) nedeniyle standart IP/tarayıcı bilgisi ilgili sağlayıcılara iletilebilir.',
          ],
        },
        {
          heading: '4. Cihaz İçi Konum Özellikleri',
          paragraphs: [
            'İsteğe bağlı pusula/yakın proje özelliği, GPS konum bilginizi ve cihaz yönünü yalnızca cihazınızın tarayıcısında işler; sunucularımıza göndermez veya kaydetmez.',
          ],
        },
        {
          heading: '5. Güvenlik ve Tercih Yönetimi',
          paragraphs: [
            'Sitemiz HTTPS/TLS şifrelemesi ve güncel tarayıcı güvenlik başlıklarıyla korunmaktadır. Çerez onaylarınızı sayfa altındaki “Çerez Tercihleri” bağlantısından dilediğiniz zaman değiştirebilir veya geri alabilirsiniz.',
          ],
        },
      ],
    },
    cookies: {
      key: 'cookies',
      path: '/cerez-politikasi',
      title: 'Çerez Politikası',
      subtitle: 'Kullanılan çerez kategorileri, amaçları ve rızanızı yönetme yolları',
      lastUpdated: '25.12.2026',
      sections: [
        {
          heading: '1. Çerezler ve Tarayıcı Depolaması Nedir?',
          paragraphs: [
            'Çerezler (cookies) ve yerel tarayıcı depolaması (localStorage), web sitesinin temel işlevlerini sürdürmek ve yalnızca açık rızanız olduğunda ziyaretçi istatistikleri veya reklam gösterimi sağlamak için cihazınızda tutulan küçük kayıtlardır.',
          ],
        },
        {
          heading: '2. Kullanılan Çerez ve Depolama Kategorileri',
          bullets: [
            'Zorunlu Çerezler ve Depolama (Her Zaman Aktif): Dil tercihi (abyapi_lang), çerez onay tercihiniz (abyapi_cookie_consent_v1) ve temel uygulama/çevrimdışı çalışma işlevleri için kullanılır. Açık rıza gerektirmez.',
            'Analitik Çerezler (Açık Rızaya Tabi — Google Analytics 4): Sayfa görüntülemelerini ve iletişim düğmesi etkileşimlerini IP anonimleştirmesiyle ölçmek için kullanılır. Varsayılan olarak kapalıdır.',
            'Reklam ve Pazarlama Çerezleri (Açık Rızaya Tabi — Google AdSense): Google ve iş ortakları tarafından reklam gösterimi ve ölçümü için kullanılır. Siz açık rıza vermeden reklam betiği sayfaya yüklenmez.',
          ],
        },
        {
          heading: '3. Yurt Dışı Veri Aktarımı',
          paragraphs: [
            'Analitik veya Reklam çerezlerine onay vermeniz halinde, ilgili tanımlayıcılar ve kullanım sinyalleri yurt dışında bulunan Google sunucularında işlenebilir. Zorunlu olmayan tüm çerezleri reddederek sitemizin tüm içeriklerini ve hesaplama araçlarını eksiksiz kullanmaya devam edebilirsiniz.',
          ],
        },
        {
          heading: '4. Tercihlerinizi Değiştirme ve Rızayı Geri Alma',
          paragraphs: [
            'Onayınızı dilediğiniz zaman sayfanın en altındaki “Çerez Tercihleri” düğmesine tıklayarak değiştirebilir veya geri alabilirsiniz. Onayı kapattığınızda bilinen analitik ve reklam çerezleri otomatik olarak temizlenir. Ayrıca tarayıcı ayarlarınızdan tüm çerezleri dilediğiniz zaman silebilirsiniz.',
          ],
        },
      ],
    },
  };
}
