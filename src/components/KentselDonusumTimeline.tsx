import React, { useState } from 'react';
import {
  ShieldAlert,
  FileText,
  Truck,
  Building2,
  Key,
  Scale,
  Wrench,
  CheckCircle2,
  Clock,
  FileCheck2,
  AlertCircle,
  MessageSquare,
  ChevronRight,
  ChevronLeft,
  Landmark,
  Layers,
  Award,
  Users,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { trackEvent, trackWhatsAppClick } from '../utils/analytics';

export interface TimelineStepData {
  id: string;
  stepNumber: string;
  progressPercent: number;
  icon: React.ElementType;
  tr: {
    shortTitle: string;
    title: string;
    tagline: string;
    duration: string;
    responsible: string;
    legalSummary: string;
    legalItems: string[];
    lawRef: string;
    techSummary: string;
    techItems: string[];
    techStandard: string;
    requiredDocuments: string[];
    keyMilestone: string;
    residentTips: string;
    whatsAppInquiry: string;
    nextActionAdvice: string;
  };
  en: {
    shortTitle: string;
    title: string;
    tagline: string;
    duration: string;
    responsible: string;
    legalSummary: string;
    legalItems: string[];
    lawRef: string;
    techSummary: string;
    techItems: string[];
    techStandard: string;
    requiredDocuments: string[];
    keyMilestone: string;
    residentTips: string;
    whatsAppInquiry: string;
    nextActionAdvice: string;
  };
  ar: {
    shortTitle: string;
    title: string;
    tagline: string;
    duration: string;
    responsible: string;
    legalSummary: string;
    legalItems: string[];
    lawRef: string;
    techSummary: string;
    techItems: string[];
    techStandard: string;
    requiredDocuments: string[];
    keyMilestone: string;
    residentTips: string;
    whatsAppInquiry: string;
    nextActionAdvice: string;
  };
}

export const TIMELINE_STEPS: TimelineStepData[] = [
  {
    id: 'risk-tespiti',
    stepNumber: '01',
    progressPercent: 20,
    icon: ShieldAlert,
    tr: {
      shortTitle: 'Risk Tespiti ve Karot',
      title: '1. Lisanslı Risk Tespiti ve Statik Karot Analizi',
      tagline:
        'Binanın deprem güvenliğinin bakanlık lisanslı laboratuvar tarafından resmen incelenip tapuya işlenmesi.',
      duration: '15 - 30 Gün',
      responsible: 'Lisanslı Yapı Laboratuvarı ve Kentsel Dönüşüm Başkanlığı',
      legalSummary:
        'Başvuru için bina çoğunluğuna gerek yoktur; tek bir kat malikinin talebi yasal olarak yeterlidir.',
      legalItems: [
        'Kat maliklerinden herhangi birinin Çevre, Şehircilik ve İklim Değişikliği Bakanlığı lisanslı kuruluşuna başvurmasıyla süreç resmen başlar.',
        'Hazırlanan teknik rapor Bakanlık İl Müdürlüğü tarafından incelenir ve onaylanır.',
        'Onaylanan rapor ile tapu siciline "6306 Sayılı Kanun Kapsamında Riskli Yapıdır" şerhi tescil edilir.',
        'Tapu tebligatının tüm kat maliklerine ulaşmasından itibaren 15 gün içinde teknik heyete resmi itiraz hakkı vardır.',
      ],
      lawRef: '6306 Sayılı Kanun Madde 3 (Riskli Yapı Tespiti ve İtiraz)',
      techSummary:
        'Taşıyıcı kolonlardan karot beton silindiri alınır, donatılar röntgenlenir ve sismik bilgisayar modeli simüle edilir.',
      techItems: [
        'Kritik kat kolon ve perdelerinden elmas uçlu karot makinesiyle numune silindirler alınır.',
        'Laboratuvar ortamında basınç kırılma dayanımı (MPa) testleri uygulanır.',
        'Ferroscan cihazıyla kolon içindeki demir çapı, etriye sıklığı ve korozyon payı ölçülür.',
        '2018 Türkiye Bina Deprem Yönetmeliği (TBDY) uyarınca 3 boyutlu statik performans analizi çıkarılır.',
      ],
      techStandard: '2018 Türkiye Bina Deprem Yönetmeliği (TBDY 2018)',
      requiredDocuments: [
        'Başvuru yapan malikin güncel tapu senedi örneği',
        'T.C. Kimlik fotokopisi ve iletişim bilgileri',
        'Belediye imar arşivinden temin edilen onaylı eski statik/mimari proje (varsa)',
      ],
      keyMilestone:
        'Riskli yapı tespit raporunun onaylanması ve tapu kütüğüne resmi risk şerhinin tescili.',
      residentTips:
        'Karot alma işlemi binaya zarar vermez; açılan silindir yuvaları yüksek mukavemetli tamir harcı (grout) ile kapatılır.',
      whatsAppInquiry:
        'Merhaba AB Yapı, binamız için lisanslı riskli yapı tespiti ve karot analizi hakkında bilgi almak istiyoruz.',
      nextActionAdvice:
        'Rapor onaylandığında 15 günlük itiraz süresini beklerken, kat malikleriyle bir araya gelip mimari teklifleri incelemeye başlayın.',
    },
    en: {
      shortTitle: 'Risk Assessment & Core Test',
      title: '1. Licensed Seismic Risk Assessment & Core Sampling',
      tagline:
        'Official determination of structural safety by a ministry-licensed laboratory and registration onto the title deed.',
      duration: '15 - 30 Days',
      responsible: 'Ministry Licensed Testing Laboratory & Urban Transformation Directorate',
      legalSummary:
        'No apartment majority is needed for application; a request by a single title owner is legally sufficient.',
      legalItems: [
        'The process is legally initiated upon application by any property owner to a ministry-certified laboratory.',
        'The structural risk report is submitted to the Provincial Directorate of Urbanization for verification.',
        'Upon approval, a formal annotation stating "Risky Structure under Law No. 6306" is entered into the land registry.',
        'Owners have a legal right of appeal to a technical university committee within 15 days of receiving notice.',
      ],
      lawRef: 'Law No. 6306 Article 3 (Risky Building Determination)',
      techSummary:
        'Core samples are extracted from structural columns, rebars are scanned, and a 3D earthquake simulation is performed.',
      techItems: [
        'Concrete core cylinders are extracted from load-bearing columns and shear walls using diamond-tipped drillers.',
        'Laboratory pressure failure tests (MPa) are conducted to measure concrete compression strength.',
        'Ferroscan electromagnetic scanning measures internal rebar diameter, stirrup spacing, and corrosion.',
        'A comprehensive 3D static computational simulation is solved according to the 2018 Turkish Seismic Building Code.',
      ],
      techStandard: '2018 Turkish Building Earthquake Code (TBDY 2018)',
      requiredDocuments: [
        'Recent title deed copy of the applicant owner',
        'ID copy and verified contact information',
        'Archived architectural & structural plans from municipality records (if available)',
      ],
      keyMilestone: 'Official registration of the risky building annotation on the property registry.',
      residentTips:
        'Core drilling does not weaken columns; test cavities are immediately sealed with high-strength repair grout.',
      whatsAppInquiry:
        'Hello AB Yapı, we would like to get information regarding licensed building risk assessment and core testing.',
      nextActionAdvice:
        'While the report is being approved, gather your building co-owners to start reviewing architectural renewal proposals.',
    },
    ar: {
      shortTitle: 'تقييم المخاطر وعينات الخرسانة',
      title: '1. تقييم المخاطر الإنشائية المرخص واختبار عينات الخرسانة',
      tagline:
        'الفحص الرسمي لسلامة المبنى من الزلازل بواسطة مختبر مرخص من الوزارة وتسجيله في السجل العقاري.',
      duration: '15 - 30 يوماً',
      responsible: 'مختبر فحص مرخص ومديرية التحول الحضري',
      legalSummary:
        'لا يشترط وجود أغلبية للتقديم؛ يكفي قانوناً تقديم طلب من مالك حصة عقارية واحد فقط.',
      legalItems: [
        'تبدأ الإجراءات قانونياً بطلب من أي مالك شقة إلى مؤسسة مرخصة من وزارة البيئة والتطوير العمراني وتغير المناخ.',
        'يقوم المختبر بإعداد التقرير الفني واعتماده من مديرية الوزارة المختصة.',
        'يتم وضع إشارة "مبنى خطر بموجب القانون رقم 6306" رسمياً على صحيفة الطابو في السجل العقاري.',
        'يحق للمالكين الاعتراض أمام لجنة فنية خلال 15 يوماً من تاريخ التبليغ الرسمي.',
      ],
      lawRef: 'القانون رقم 6306 المادة 3 (تحديد المباني الخطرة والاعتراض)',
      techSummary:
        'يتم استخراج أسطوانات خرسانية من الأعمدة وفحص حديد التسليح وحل نموذج زلزالي ثلاثي الأبعاد.',
      techItems: [
        'أخذ عينات أسطوانية من خرسانة الأعمدة الحاملة باستخدام أجهزة الكور الماسية.',
        'إجراء اختبارات مقاومة الضغط والكسر (MPa) في المختبرات المعتمدة.',
        'فحص أقطار حديد التسليح والكانات ونسبة الصدأ والتآكل بواسطة جهاز فيروسكان.',
        'إجراء تحليل حسابي ثلاثي الأبعاد وفقاً للائحة الزلازل التركية لعام 2018.',
      ],
      techStandard: 'كود الزلازل التركي للمباني لعام 2018 (TBDY 2018)',
      requiredDocuments: [
        'نسخة من سند الملكية (الطابو) للمالك المتقدم بالطلب',
        'صورة الهوية وبيانات التواصل المعتمدة',
        'المخططات المعمارية والإنشائية القديمة من أرشيف البلدية (إن وجدت)',
      ],
      keyMilestone: 'اعتماد تقرير المبنى الخطر رسمياً وتثبيت الإشارة في سجل الطابو.',
      residentTips:
        'أخذ عينات الكور لا يؤثر على سلامة الأعمدة؛ حيث يتم ملء الفجوات فوراً بمونة إسمنتية عالية المقاومة.',
      whatsAppInquiry:
        'مرحباً AB Yapı، نود الحصول على استشارة بخصوص اختبار الكور وتقييم مخاطر المبنى.',
      nextActionAdvice:
        'أثناء فترة انتظار تثبيت التقرير، اجتمع مع ملاك البناء لبدء استعراض العروض المعمارية والهندسية.',
    },
  },
  {
    id: 'uzlasma-sozlesme',
    stepNumber: '02',
    progressPercent: 40,
    icon: FileText,
    tr: {
      shortTitle: '%50+1 Uzlaşma ve Sözleşme',
      title: '2. Kat Malikleri %50+1 Çoğunluk Kararı ve Noter Sözleşmesi',
      tagline:
        'Kat malikleri kurulunda arsa payı salt çoğunluğu ile dönüşüm kararı alınması ve inşaat sözleşmesinin imzalanması.',
      duration: '30 - 60 Gün',
      responsible: 'Kat Malikleri Kurulu ve AB Yapı Hukuk & Mimarlık Heyeti',
      legalSummary:
        'Eski 2/3 kuralı kalkmıştır; 6306 Sayılı Kanun\'da yapılan güncel düzenleme ile arsa payının %50+1 salt çoğunluğu yeterlidir.',
      legalItems: [
        'Kat malikleri genel kurulunda arsa payı %50+1 salt çoğunluğu ile AB Yapı mimari teklifi ve paylaşım sözleşmesi onaylanır.',
        'Alınan karar bina karar defterine işlenerek resmiyet kazanır.',
        'Anlaşmaya katılmayan maliklere noter aracılığıyla 15 günlük yasal ihtarname tebliğ edilir.',
        'Süresi içinde katılmayan paylar, Bakanlık ve ilgili idare gözetiminde diğer paydaşlara açık artırma prosedürüne tabi tutulabilir.',
        'Anlaşan maliklerle noter tasdikli Kat Karşılığı veya İnşaat Taahhüt Sözleşmesi imzalanır.',
      ],
      lawRef: '6306 Sayılı Kanun Madde 6 (Salt Çoğunluk Hükmü)',
      techSummary:
        'İmar çapı, yol kotu ve avan mimari kütle planları çıkarılarak bağımsız bölümlerin şerefiye paylaşım matrisi belirlenir.',
      techItems: [
        'İlçe belediyesinden güncel imar durum belgesi (imar çapı) ve aplikasyon krokisi temin edilir.',
        'Arsanın emsal, kat yüksekliği ve TAKS/KAKS katsayılarına göre güncel avan mimari proje çizilir.',
        'SPK lisanslı değerleme kriterlerine uygun adil şerefiye ve daire dağılım tablosu oluşturulur.',
        'Kat maliklerinin kullanım tercihleri doğrultusunda mimari kat planları netleştirilir.',
      ],
      techStandard: 'İmar Yönetmeliği ve SPK Lisanslı Şerefiye Dağılım İlkeleri',
      requiredDocuments: [
        'Tüm bağımsız bölümlere ait güncel tapu senedi fotokopileri',
        'Kat Malikleri Karar Defteri ve toplantı imza tutanağı',
        'Noterden onaylı yetkilendirme ve sözleşme imza beyannameleri',
        'Belediye güncel İmar Çapı Belgesi',
      ],
      keyMilestone:
        '%50+1 arsa payı salt çoğunluğu ile noter onaylı resmi inşaat sözleşmesinin imzalanması.',
      residentTips:
        'Şeffaf bir uzlaşma süreci için AB Yapı mimar ve teknik ekibini apartman toplantınıza davet edin; tüm maliklerin hakları noter sözleşmesiyle güvence altına alınır.',
      whatsAppInquiry:
        'Merhaba AB Yapı, apartmanımızda %50+1 çoğunluk toplantısı ve kat paylaşım sözleşmesi için teknik sunum desteği rica ediyoruz.',
      nextActionAdvice:
        'Noter sözleşmesi tamamlandığında, yasal tahliye takvimine ve güncel Bakanlık kira/tahliye desteği başvurularının hazırlanmasına geçin.',
    },
    en: {
      shortTitle: '50%+1 Agreement & Contract',
      title: '2. 50%+1 Simple Majority Decision & Notarized Contract',
      tagline:
        'Approval of the urban renewal proposal with simple majority of land shares and signing the formal notarized contract.',
      duration: '30 - 60 Days',
      responsible: 'Board of Flat Owners & AB Yapı Legal and Architecture Team',
      legalSummary:
        'The previous 2/3 majority requirement was repealed; 50%+1 simple majority of land shares is now legally sufficient under Law No. 6306.',
      legalItems: [
        'The reconstruction proposal is approved with 50%+1 land share majority at the general assembly of property owners.',
        'The decision is officially recorded and signed in the apartment building decision ledger.',
        'A 15-day formal notarized notice is served to any dissenting or non-attending property owners.',
        'Shares of owners who fail to participate within 15 days can be auctioned to remaining co-owners under official supervision.',
        'A Notarized Flat-for-Land or Contracting Construction Agreement is executed.',
      ],
      lawRef: 'Law No. 6306 Article 6 (Simple Majority Clause)',
      techSummary:
        'Zoning permits and preliminary architectural layouts are drafted to establish fair property allocation matrices.',
      techItems: [
        'Official zoning status certificates and road elevation markers are procured from the municipality.',
        'Architectural preliminary mass models are designed taking into account parcel floor-area ratios (FAR).',
        'A transparent flat distribution matrix is established based on certified valuation and goodwill criteria.',
        'Floor plans are refined to accommodate owners\' functional preferences and spatial needs.',
      ],
      techStandard: 'Municipal Zoning Regulations & Certified Appraisal Standards',
      requiredDocuments: [
        'Updated title deed copies for all units',
        'Building Owners\' Meeting Decision Ledger with attendance signatures',
        'Notarized Power of Attorney / representation forms',
        'Official Zoning Certificate issued by district municipality',
      ],
      keyMilestone: 'Execution of the notarized construction agreement with 50%+1 simple majority.',
      residentTips:
        'Invite AB Yapı architectural and technical teams to your apartment meeting for clear, binding, and transparent terms.',
      whatsAppInquiry:
        'Hello AB Yapı, we need meeting assistance and contract formulation for our 50%+1 apartment majority.',
      nextActionAdvice:
        'Once the notarized contract is executed, prepare eviction steps and official rental/relocation assistance applications under current Ministry guidelines.',
    },
    ar: {
      shortTitle: 'أغلبية 50%+1 والعقد',
      title: '2. قرار أغلبية 50%+1 في حصص الأرض وتوقيع عقد النوتر',
      tagline:
        'اتخاذ قرار التحول الحضري بالأغلبية البسيطة لحصص الأرض وتوقيع عقد البناء الرسمي لدى كاتب العدل.',
      duration: '30 - 60 يوماً',
      responsible: 'مجلس مالكي الشقق والفريق القانوني والمعماري لشركة AB Yapı',
      legalSummary:
        'تم إلغاء شرط أغلبية الثلثين القديم؛ يكفي الآن قانوناً الأغلبية البسيطة (50%+1) من حصص الأرض بموجب القانون رقم 6306.',
      legalItems: [
        'الموافقة على العرض المعماري وتقاسم الشقق في اجتماع المالكين بنسبة 50%+1 من حصص الأرض.',
        'تسجيل القرار وتوقيعه رسمياً في دفتر قرارات البناء.',
        'إرسال إخطار عدلي رسمي (نوتر) لمدة 15 يوماً للمالكين غير المشاركين أو المعارضين.',
        'يمكن طرح حصص غير الموافقين للمزاد العلني بين المالكين الآخرين بإشراف رسمي من الجهة المختصة.',
        'توقيع عقد البناء الرسمي الموثق لدى كاتب العدل (النوتر).',
      ],
      lawRef: 'القانون رقم 6306 المادة 6 (حكم الأغلبية البسيطة)',
      techSummary:
        'استخراج المخطط التنظيمي وحساب المساحات وتصميم المساقط المعمارية وتوزيع الشقق بعدالة.',
      techItems: [
        'استخراج وثيقة المخطط التنظيمي والإحداثيات من بلدية المنطقة.',
        'رسم المخطط المعماري الأولي الحديث وفقاً لمعامل البناء والارتفاع المسموح.',
        'إعداد جدول تقاسم الحصص والشقق وفق معايير التقييم العقاري المعتمدة.',
        'تحديد توزيع الغرف والمساحات الداخلية بالتوافق مع احتياجات مالكي الشقق.',
      ],
      techStandard: 'لائحة التنظيم العمراني ومعايير التقييم العقاري المعتمدة',
      requiredDocuments: [
        'نسخ حديثة من سندات الملكية (الطابو) لجميع الشقق',
        'دفتر قرارات البناء ومحضر توقيع اجتماع المالكين',
        'وكالات وتوكيلات كاتب العدل المعتمدة',
        'وثيقة المخطط التنظيمي الصادرة من البلدية',
      ],
      keyMilestone: 'توقيع عقد البناء الموثق لدى النوتر بأغلبية 50%+1 من حصص الأرض.',
      residentTips:
        'احرص على دعوة الفريق الهندسي والمعماري لشركة AB Yapı لاجتماع البناء لضمان الشفافية الكاملة وتوثيق حقوق الجميع.',
      whatsAppInquiry:
        'مرحباً AB Yapı، نود تنظيم اجتماع لمالكي البناء وتجهيز مسودة عقد النوتر لأغلبية 50%+1.',
      nextActionAdvice:
        'بعد إتمام العقد، ابدأ في تجهيز إجراءات الإخلاء والتقديم على دعم الإيجار والإخلاء وفقاً للوائح الوزارة السارية.',
    },
  },
  {
    id: 'tahliye-yikim',
    stepNumber: '03',
    progressPercent: 60,
    icon: Truck,
    tr: {
      shortTitle: 'Tahliye ve Yıkım',
      title: '3. Güvenli Tahliye, Resmi Destek Başvuruları ve Kontrollü Yıkım',
      tagline:
        'Binanın boşaltılması, güncel Bakanlık esaslarına göre kira/tahliye desteklerine başvurulması ve güvenli çevre önlemleriyle yıkım.',
      duration: '60 - 90 Gün',
      responsible: 'İlçe Belediyesi İmar/Yıkım Müdürlüğü, Kat Malikleri ve AB Yapı',
      legalSummary:
        'Tahliye süreci yasal koruma altındadır; hak sahibi malikler ve kiracılar Çevre, Şehircilik ve İklim Değişikliği Bakanlığı\'nın güncel esasları kapsamında kira ve taşınma desteklerinden yararlanır.',
      legalItems: [
        'Riskli yapı kesinleşince idare tarafından maliklere mevzuat gereği 60 güne kadar yasal tahliye süresi verilir (gerekirse ek süre tanınır).',
        'Tahliye edilen bağımsız bölümlerdeki hak sahibi malikler için Bakanlığın yürürlükteki uygulama esaslarına göre kira desteği başvurusu yapılır.',
        'Kiracılar, güncel mevzuat çerçevesinde tanımlanan taşınma desteğinden yararlanır.',
        'Tüm bağımsız bölümlere 6306 Sayılı Kanun kapsamında noter, tapu tescil harcı ve damga vergisi muafiyeti tanımlanır.',
      ],
      lawRef: '6306 Sayılı Kanun Madde 5 ve Güncel Bakanlık Uygulama Esasları',
      techSummary:
        'Altyapı hatları kesilir, asbest bertaraf edilir ve sulamalı iş makineleriyle komşu binalar korunarak yıkım yapılır.',
      techItems: [
        'İSKİ, İGDAŞ, BEDAŞ ve telekomünikasyon hatları resmi tutanakla kapatılıp mühürlenir.',
        'Lisanslı uzmanlarca asbest ve tehlikeli madde tespiti yapılarak bertaraf raporu düzenlenir.',
        'Belediyeden onaylı resmi Yıkım Ruhsatı çıkarılır.',
        'Toz bastırmalı basınçlı sulama sistemleri ve çevre güvenlik bariyerleri eşliğinde kontrollü yıkım tamamlanır.',
        'Hafriyat molozları lisanslı döküm sahalarına taşınarak arsa inşaata hazır zemin kotuna getirilir.',
      ],
      techStandard: 'Binaların Yıkılması Hakkında Yönetmelik ve İSG Şantiye Güvenliği',
      requiredDocuments: [
        'İSKİ, İGDAŞ ve BEDAŞ sayaç söküm / ilişik kesme tutanakları',
        'e-Devlet veya Kentsel Dönüşüm Başkanlığı üzerinden yapılan Destek Müracaat Formu',
        'Hak sahibi IBAN bilgileri ve ikametgah belgesi',
        'Belediye Yıkım Ruhsatı Belgesi',
      ],
      keyMilestone:
        'Eski riskli binanın kontrollü biçimde yıkılarak arsanın yeni yapı ruhsatına hazır hale getirilmesi.',
      residentTips:
        'Kira ve tahliye desteği başvurunuzu bina tahliye edilir edilmez e-Devlet üzerinden tamamlayın; güncel tutar ve ödeme takvimi başvuru tarihindeki Bakanlık esaslarına göre yürütülür.',
      whatsAppInquiry:
        'Merhaba AB Yapı, tahliye süreci, belediye yıkım ruhsatı ve güncel resmi destek başvuruları hakkında bilgi almak istiyorum.',
      nextActionAdvice:
        'Yıkım tamamlanıp arsa tesviye edildiğinde belediyeden yeni inşaat ruhsatı (Yapı Ruhsatı) alma aşamasına geçilir.',
    },
    en: {
      shortTitle: 'Eviction & Demolition',
      title: '3. Safe Eviction, Official Support Applications & Controlled Demolition',
      tagline:
        'Vacating the building, applying for official rent and relocation support under current Ministry regulations, and eco-safe demolition.',
      duration: '60 - 90 Days',
      responsible: 'District Municipality Demolition Directorate, Owners & AB Yapı Crew',
      legalSummary:
        'Eviction is legally protected; eligible owners and tenants benefit from rent and relocation assistance governed by current Ministry guidelines.',
      legalItems: [
        'Municipal authorities grant owners up to 60 days of legal evacuation time (with extensions if applicable).',
        'Evacuated resident owners apply for government rent assistance according to current Ministry of Environment, Urbanization and Climate Change guidelines.',
        'Tenants benefit from official relocation assistance defined under active Ministry regulations.',
        'Exemptions from notary fees, land registry fees, and municipal stamp duties are applied under Law No. 6306.',
      ],
      lawRef: 'Law No. 6306 Article 5 & Current Ministry Implementation Guidelines',
      techSummary:
        'Utilities are disconnected, hazardous asbestos abated, and dust-suppressed hydraulic machinery razes the building safely.',
      techItems: [
        'Water, gas, electricity, and telecommunication lines are disconnected and officially sealed.',
        'Hazardous materials and asbestos surveys are performed by certified laboratories prior to razing.',
        'A formal Municipal Demolition Permit is issued.',
        'Controlled hydraulic demolition with pressurized mist dust suppression protects adjoining structures.',
        'Debris is transported to licensed disposal sites, preparing clean ground for structural excavation.',
      ],
      techStandard: 'Demolition of Structures Regulation & Occupational Site Safety Standards',
      requiredDocuments: [
        'Utility clearance certificates (Water, Electricity, Natural Gas meter removal)',
        'Official Rental/Relocation Support Application filed via e-Government or directorate',
        'Title owner IBAN and residence certificate',
        'Municipal Demolition Permit',
      ],
      keyMilestone:
        'Controlled demolition of the risky structure and preparation of the parcel for the new building permit.',
      residentTips:
        'Submit your support application on e-Government immediately after vacating; exact eligibility and payment terms are confirmed per active Ministry rules.',
      whatsAppInquiry:
        'Hello AB Yapı, we need guidance on eviction timelines, demolition permits, and official rental support applications.',
      nextActionAdvice:
        'Once demolition is complete and the site is leveled, proceed to ground engineering and Building Permit issuance.',
    },
    ar: {
      shortTitle: 'الإخلاء والهدم',
      title: '3. الإخلاء الآمن، طلبات الدعم الرسمي والهدم المحكوم',
      tagline:
        'إخلاء المبنى بأمان، والتقديم على دعم الإيجار والإخلاء وفقاً للوائح الوزارة الحالية، والهدم المحكوم تحت تدابير السلامة البيئية.',
      duration: '60 - 90 يوماً',
      responsible: 'مديرية الهدم في البلدية، الملاك، وفريق هدم AB Yapı',
      legalSummary:
        'إجراءات الإخلاء خاضعة للحماية القانونية؛ ويستفيد الملاك والمستأجرون المستحقون من دعم الإيجار والنقل وفقاً للوائح الوزارة السارية.',
      legalItems: [
        'تمنح البلدية مهلة قانونية تصل إلى 60 يوماً للإخلاء بعد اعتماد المبنى كخطر (مع إمكانية التمديد عند الحاجة).',
        'التقديم على دعم الإيجار الحكومي لمالكي الشقق المقيمين وفقاً للشروط والمدد المعتمدة حالياً من الوزارة.',
        'يستفيد المستأجرون في المبنى من مساعدة الانتقال وفقاً للوائح الرسمية السارية.',
        'إعفاء قانوني من رسوم النوتر ورسوم الطابو ورسوم البلدية بموجب القانون رقم 6306.',
      ],
      lawRef: 'القانون رقم 6306 المادة 5 ولوائح الوزارة التطبيقية السارية',
      techSummary:
        'فصل شبكات البنية التحتية، إزالة الأسبستوس، وهدم محكوم بآلات مجهزة برشاشات مياه لمنع الغبار.',
      techItems: [
        'فصل وتشميع عدادات الغاز الطبيعي والماء والكهرباء والاتصالات بمحاضر رسمية.',
        'إجراء فحص الأسبستوس والمواد الخطرة بواسطة خبراء مرخصين والحصول على تقرير التخلص الآمن.',
        'استخراج رخصة الهدم الرسمية المعتمدة من البلدية.',
        'تنفيذ الهدم المحكوم بآليات متطورة مع رش المياه المضغوطة لحماية الأبنية المجاورة.',
        'نقل الردم إلى المقالب المعتمدة وتجهيز منسوب الأرض للحفر الإنشائي.',
      ],
      techStandard: 'لائحة هدم المباني وبروتوكولات السلامة والصحة المهنية',
      requiredDocuments: [
        'محاضر فك العدادات وبراءة الذمة من شركات الماء والغاز والكهرباء',
        'نموذج طلب الدعم الرسمي عبر بوابة الحكومة الإلكترونية (e-Devlet)',
        'بيانات الحساب البنكي (IBAN) للمالك وسند الإقامة',
        'رخصة الهدم الرسمية الصادرة من البلدية',
      ],
      keyMilestone: 'هدم البناء الخطر بالكامل وتسوية قطعة الأرض وتجهيزها لرخصة البناء الجديدة.',
      residentTips:
        'قدّم طلب الدعم فور إخلاء الشقة عبر بوابة e-Devlet؛ حيث تُحدد المبالغ والمدد وفق الضوابط السارية للوزارة وقت التقديم.',
      whatsAppInquiry:
        'مرحباً AB Yapı، نود الاستفسار عن تفاصيل مهلة الإخلاء، رخصة الهدم، والتقديم على الدعم الحكومي.',
      nextActionAdvice:
        'بمجرد تنظيف الأرض، ننتقل فوراً إلى استخراج رخصة البناء الجديدة وتنفيذ أعمال الأساسات.',
    },
  },
  {
    id: 'ruhsatli-insaat',
    stepNumber: '04',
    progressPercent: 80,
    icon: Building2,
    tr: {
      shortTitle: 'Ruhsat ve Sismik İnşaat',
      title: '4. Resmi Yapı Ruhsatı ve Depreme Dayanıklı İnşaat',
      tagline:
        'Sismik radye temel, minimum C30 güvencesiyle onaylı proje statik hesabına uygun hazır beton ve bağımsız yapı denetim ile sıfırdan güvenli inşaat.',
      duration: '12 - 18 Ay',
      responsible: 'AB Yapı Şantiye Yönetimi, Bağımsız Yapı Denetim ve Belediye Fen İşleri',
      legalSummary:
        '3194 Sayılı İmar Kanunu ve 6306 Sayılı Kanun harç muafiyetleriyle belediye onaylı resmi Yapı Ruhsatı çıkarılır.',
      legalItems: [
        'Mimari, statik, mekanik, elektrik ve zemin etüt projeleri belediye teknik kurullarınca onaylanır.',
        '6306 Sayılı Kanun güvencesiyle belediye harçları ve ilgili vergilerden yasal muafiyet uygulanır.',
        'Resmi Yapı Ruhsatı (İnşaat İzin Belgesi) tescil edilir.',
        'T.C. Çevre, Şehircilik ve İklim Değişikliği Bakanlığı Ulusal Yapı Denetim Sistemi üzerinden atanan bağımsız yapı denetim firması her aşamayı denetler.',
      ],
      lawRef: '3194 Sayılı İmar Kanunu ve 4708 Sayılı Yapı Denetimi Kanunu',
      techSummary:
        'Radye temel, minimum C30 ve projeye özel C35/C40+ beton sınıfı, perde duvarlar, standartlara uygun ısı yalıtımı ve opsiyonel Konfor Paketi imalatı.',
      techItems: [
        'Zemin mekaniği raporuna göre gerekirse jet-grouting veya fore kazık zemin iyileştirmesi uygulanır.',
        'Su yalıtımlı bohçalamalı radye jeneral temel ve sismik perde kolonlar imal edilir.',
        'Yönetmelik gereği minimum C30 güvencesiyle, proje statik hesabına ve zemin etüdüne uygun olarak (C35, C40 ve üzeri) yüksek dayanımlı hazır beton ve B420C nervürlü çelik kullanılır; her dökümde laboratuvar kırım testleri yapılır.',
        'Proje detayına ve ısı yalıtım hesabına uygun yüksek standartlı dış cephe yalıtımı (taşyünü, EPS/XPS vb.) uygulanır.',
        'Opsiyonel Konfor Paketi donanımları (yerden ısıtma, jeneratör, porselen tezgah, akıllı diafon) monte edilir.',
      ],
      techStandard: 'TS 500 Betonarme Tasarımı ve 2018 Türkiye Bina Deprem Yönetmeliği',
      requiredDocuments: [
        'Belediye Onaylı Ruhsat Projeleri (Mimari, Statik, Mekanik, Elektrik)',
        'Akredite Jeolojik Zemin Etüt Raporu',
        'Resmi Yapı Ruhsatı Belgesi',
        'Bakanlık Yapı Denetim Sözleşmesi ve Hakediş Tutanakları',
      ],
      keyMilestone:
        'Kaba ve ince inşaatın statik şartnameye ve mimari projeye %100 uygun olarak eksiksiz tamamlanması.',
      residentTips:
        'AB Yapı şeffaf şantiye modeliyle hak sahiplerine düzenli görsel ilerleme raporları ve beton laboratuvar kırım sonuçlarını iletir.',
      whatsAppInquiry:
        'Merhaba AB Yapı, proje statik inşaat standartlarınız, yapı denetim süreçleri ve şantiye takviminiz hakkında bilgi almak istiyorum.',
      nextActionAdvice:
        'İnşaatın ince işleri tamamlandığında bağımsız bölüm kabul kontrollerine ve belediyeden iskan (Yapı Kullanma İzni) müracaatına geçilir.',
    },
    en: {
      shortTitle: 'Permit & Seismic Construction',
      title: '4. Official Building Permit & Project-Specific Seismic Construction',
      tagline:
        'Constructing the new earthquake-resistant building with raft foundations, minimum C30 and project-approved C35/C40+ concrete, and independent inspection.',
      duration: '12 - 18 Months',
      responsible: 'AB Yapı Site Management, Independent Building Inspection & Municipality Engineers',
      legalSummary:
        'Building permit is issued under Law No. 3194 with municipal fee and tax exemptions under Law No. 6306.',
      legalItems: [
        'Architectural, structural, mechanical, electrical, and geotechnical designs are approved by municipal boards.',
        'Statutory exemptions from municipality building fees and stamp taxes are granted under Law No. 6306.',
        'Official Building Permit (Construction License) is registered.',
        'An independent building inspection firm appointed via the Ministry\'s National Inspection Registry audits every phase.',
      ],
      lawRef: 'Zoning Law No. 3194 & Building Inspection Law No. 4708',
      techSummary:
        'Continuous raft foundation, minimum C30 and project-specified C35/C40+ concrete, seismic shear walls, code-compliant insulation, and comfort finishes.',
      techItems: [
        'Soil engineering measures such as jet-grouting or bored piles are installed if ground mechanics demand reinforcement.',
        'Tanked waterproofed continuous raft foundation and lateral seismic shear walls are cast.',
        'High-strength ready-mix concrete (minimum C30 per seismic code, and project-specified C35/C40+ per structural calculations) and ribbed B420C steel are utilized; laboratory crush tests certify every pour.',
        'High-standard thermal and acoustic exterior facade insulation systems (rockwool, EPS/XPS per approved calculations) are installed.',
        'Optional Comfort Package amenities (underfloor heating, building backup generator, porcelain countertops) are installed.',
      ],
      techStandard: 'TS 500 Reinforced Concrete Design & 2018 Seismic Building Code',
      requiredDocuments: [
        'Approved Architectural, Structural, Mechanical & Electrical Design Sets',
        'Certified Geotechnical Soil Survey Report',
        'Official Building Permit Certificate',
        'Ministry Building Inspection Contract and Milestone Progress Deeds',
      ],
      keyMilestone:
        '100% structural and architectural completion strictly abiding by the engineering specification.',
      residentTips:
        'AB Yapı operates a transparent construction model, sharing regular progress updates and laboratory concrete break test certificates with all owners.',
      whatsAppInquiry:
        'Hello AB Yapı, we would like detailed information regarding your seismic concrete standards and construction schedule.',
      nextActionAdvice:
        'As finishing works near completion, schedule on-site unit inspection walks and apply for the Municipal Occupancy Permit (İskan).',
    },
    ar: {
      shortTitle: 'الرخصة والتشييد المقاوم للزلازل',
      title: '4. رخصة البناء الرسمية والتشييد المقاوم للزلازل',
      tagline:
        'بناء المبنى الجديد بأحدث معايير الأمان الزلزالي وأساسات الحصيرة وخرسانة بحد أدنى C30 وحتى C35/C40+ حسب المشروع ورقابة هندسية مستقلة.',
      duration: '12 - 18 شهراً',
      responsible: 'إدارة الموقع في AB Yapı، شركة فحص البناء المستقلة، وقسم الشؤون الفنية في البلدية',
      legalSummary:
        'استخراج رخصة البناء الرسمية بموجب قانون الإعمار 3194 مع الإعفاءات القانونية من الرسوم بموجب القانون رقم 6306.',
      legalItems: [
        'اعتماد المخططات المعمارية والإنشائية والميكانيكية والكهربائية وفحص التربة من لجان البلدية الفنية.',
        'تطبيق الإعفاءات القانونية من رسوم البلدية والضرائب ذات الصلة بموجب القانون رقم 6306.',
        'إصدار رخصة البناء الرسمية (تصريح بدء التشييد).',
        'تتولى شركة تدقيق هندسي مستقلة معينة عبر نظام فحص المباني الوطني التابع للوزارة مراقبة وتوثيق كل مرحلة صب.',
      ],
      lawRef: 'قانون الإعمار رقم 3194 وقانون الرقابة على المباني رقم 4708',
      techSummary:
        'أساسات حصيرة معزولة، خرسانة مسلحة بحد أدنى C30 وحتى C35/C40+ حسب المشروع، عزل حراري معتمد، ومواصفات حزمة الراحة.',
      techItems: [
        'تنفيذ أعمال تحسين التربة (أوتاد حفرية أو حقن) في حال أظهرت تقارير ميكانيكا التربة حاجة لذلك.',
        'صب أساسات حصيرة عامة مع عزل مائي كامل وجدران قص زلزالية محيطية.',
        'استخدام خرسانة جاهزة عالية المقاومة بحد أدنى C30 وفق الكود، وتصل إلى C35/C40+ حسب الحسابات الإنشائية للمشروع، مع حديد تسليح B420C واختبارات كسر معملية لكل صبة.',
        'تركيب واجهات معمارية عازلة للحرارة والصوت وفق المخطط المعتمد للمشروع (صوف صخري أو EPS/XPS).',
        'تركيب تجهيزات حزمة الراحة الاختيارية (تدفئة أرضية، مولد كهربائي، أسطح بورسلين، اتصال ذكي).',
      ],
      techStandard: 'كود تصميم الخرسانة المسلحة TS 500 وكود الزلازل التركي 2018',
      requiredDocuments: [
        'مجموعات المخططات المعتمدة من البلدية (معماري، إنشائي، ميكانيكي، كهربائي)',
        'تقرير فحص التربة الجيولوجي المعتمد',
        'وثيقة رخصة البناء الرسمية الصادرة من البلدية',
        'عقد التدقيق الهندسي للوزارة ومحاضر تقدم مراحل الإنجاز',
      ],
      keyMilestone: 'إتمام الهيكل الإنشائي والتشطيبات بالكامل بنسبة 100% وفق المواصفات الفنية المعتمدة.',
      residentTips:
        'تعتمد AB Yapı مبدأ الموقع الشفاف؛ حيث تشارك المالكين تقارير مصورة دورية مع نتائج اختبارات كسر الخرسانة المعملية.',
      whatsAppInquiry:
        'مرحباً AB Yapı، نود الاطلاع على المعايير الهندسية للخرسانة المقاومة للزلازل وجدول مراحل البناء لديكم.',
      nextActionAdvice:
        'مع انتهاء التشطيبات الداخلية، ننتقل مباشرة إلى مرحلة الفحص الميداني واستخراج رخصة السكن (الإسكان).',
    },
  },
  {
    id: 'iskan-anahtar-teslim',
    stepNumber: '05',
    progressPercent: 100,
    icon: Key,
    tr: {
      shortTitle: 'İskan ve Anahtar Teslim',
      title: '5. Resmi İskan (Yapı Kullanma İzni), Kat Mülkiyeti ve Anahtar Teslim',
      tagline:
        'Resmi iskan belgesinin alınması, bağımsız kat mülkiyeti tapularının dağıtılması ve yeni güvenli yuvaya taşınma.',
      duration: '1 - 2 Ay',
      responsible: 'Tapu ve Kadastro Müdürlüğü, İlçe Belediyesi İmar Heyeti ve AB Yapı',
      legalSummary:
        'Arsa payından ferdi kat mülkiyetine geçilir; 6306 Sayılı Kanun kapsamında hak sahibi konut teslimlerinde KDV %1 olarak uygulanır.',
      legalItems: [
        'Belediye teknik heyeti inşaatı yerinde denetleyerek onaylı projeye %100 uyumu tespit eder ve resmi Yapı Kullanma İzin Belgesi (İskan) verir.',
        'Tapu dairesinde cins tashihi yapılarak arsa paylı tapular bağımsız bölüm "Kat Mülkiyeti Tapusu"na dönüştürülür.',
        '6306 Sayılı Kanun kapsamında hak sahibi konut teslimlerinde indirimli %1 KDV avantajı uygulanır.',
        'İnşaat sözleşmesinde taahhüt edilen şartlar eksiksiz yerine getirilerek karşılıklı teslim ve kabul protokolü tamamlanır.',
      ],
      lawRef: '634 Sayılı Kat Mülkiyeti Kanunu ve 6306 Sayılı Kanun Madde 7',
      techSummary:
        'Tüm mekanik, elektrik ve asansör sistemleri test edilir; yeşil etiket onayları ile daire anahtarları teslim edilir.',
      techItems: [
        'Tüm daire içi mekanik, elektrik, sıhhi tesisat ve doğalgaz boruları basınç sızdırmazlık testlerinden geçirilir.',
        'Bina jeneratörü, hidrofor ve yangın duman tahliye sistemlerinin otomatik devreye girme testleri yapılır.',
        'Asansörler A Tipi Akredite Muayene Kuruluşunca denetlenerek Yeşil Bilgi Etiketi belgesi alır.',
        'Kat maliki ile birlikte yerinde bağımsız bölüm teknik kabul tutanağı düzenlenerek anahtarlar teslim edilir.',
      ],
      techStandard: 'Yapı Kullanma İzni (İskan) ve Asansör Yeşil Bilgi Etiketi Standartları',
      requiredDocuments: [
        'Belediye Onaylı İskan (Yapı Kullanma İzin) Belgesi',
        'İtfaiye ve Sığınak Uygunluk Raporları',
        'Bağımsız Bölüm Kat Mülkiyeti Tapu Senetleri',
        'Zorunlu Deprem Sigortası (DASK) Poliçeleri',
        'Daire Teslim ve Kabul Protokol Tutanakları',
      ],
      keyMilestone:
        'Kat maliklerinin sıfır, depreme dayanıklı, iskanlı ve kat mülkiyetli yeni evlerinin anahtarlarını teslim alması.',
      residentTips:
        'Yeni evinize taşınmadan önce bireysel elektrik, su ve doğalgaz aboneliklerinizi yeni kat mülkiyeti tapunuz ve DASK poliçenizle hızlıca açtırabilirsiniz.',
      whatsAppInquiry:
        'Merhaba AB Yapı, tamamlanan projelerinizin teslim standartları, iskan süreçleri ve yeni projeleriniz hakkında bilgi almak istiyorum.',
      nextActionAdvice:
        'Güvene yükselen, güncel deprem yönetmeliğine tam uyumlu yeni yuvanızda ailenizle huzurla yaşayabilirsiniz.',
    },
    en: {
      shortTitle: 'Occupancy & Key Delivery',
      title: '5. Official Occupancy Permit (İskan), Title Deeds & Key Handover',
      tagline:
        'Procuring the official occupancy permit, delivering individualized freehold title deeds, and moving into your earthquake-safe home.',
      duration: '1 - 2 Months',
      responsible: 'Land Registry Office, District Municipality Inspection Directorate & AB Yapı',
      legalSummary:
        'Land shares convert into separate freehold property titles; VAT is reduced to 1% for eligible residential handovers under Law No. 6306.',
      legalItems: [
        'Municipal technical engineers conduct on-site audits, certifying 100% adherence to blueprints to grant the Occupancy Permit (İskan).',
        'Land registry titles are converted from shared ground titles to individualized Freehold Condominium Deeds (Kat Mülkiyeti).',
        'A preferential 1% VAT rate is applied to eligible residential unit handovers under Law No. 6306.',
        'Mutual acceptance protocols are executed upon complete contractual fulfillment.',
      ],
      lawRef: 'Condominium Law No. 634 & Urban Renewal Law No. 6306 Article 7',
      techSummary:
        'Pressure seal tests, elevator green tag certification, and automatic backup generators are commissioned prior to handover.',
      techItems: [
        'Gas, electrical, and plumbing circuits undergo rigorous high-pressure seal and insulation testing.',
        'Building backup generator, booster water pumps, and fire smoke evacuation systems are tested and verified.',
        'Elevators are inspected by accredited Type-A certification bodies, earning the Green Safety Label.',
        'A room-by-room technical acceptance walkthrough is conducted with each owner prior to key turnover.',
      ],
      techStandard: 'Municipal Occupancy Permit (İskan) & Accredited Green Tag Elevator Standards',
      requiredDocuments: [
        'Municipality Approved Occupancy Permit (İskan)',
        'Fire Brigade & Shelter Safety Compliance Approvals',
        'Individual Condominium Title Deeds (Kat Mülkiyeti)',
        'Mandatory Earthquake Insurance (DASK) Policies',
        'Unit Handover & Acceptance Deeds',
      ],
      keyMilestone:
        'Owners receiving the keys to their brand-new, earthquake-resistant, fully licensed, and deeded apartments.',
      residentTips:
        'You can open personal electricity, water, and natural gas utility accounts promptly using your new title deed and DASK policy.',
      whatsAppInquiry:
        'Hello AB Yapı, we would like information about your occupancy permit process and handover standards.',
      nextActionAdvice:
        'You and your family can now move peacefully into your earthquake-safe, code-compliant home.',
    },
    ar: {
      shortTitle: 'رخصة السكن وتسليم المفتاح',
      title: '5. رخصة السكن الرسمية (الإسكان)، سندات الملكية التامة وتسليم المفاتيح',
      tagline:
        'استخراج وثيقة الإسكان الرسمية، توزيع سندات الملكية التامة (Kat Mülkiyeti)، والانتقال للمنزل الجديد المقاوم للزلازل.',
      duration: '1 - 2 شهر',
      responsible: 'مديرية الطابو والسجل العقاري، قسم الإشراف في البلدية، وشركة AB Yapı',
      legalSummary:
        'التحويل من حصة أرض إلى طابو ملكية تامة مستقل؛ وتطبيق ضريبة القيمة المضافة المخفضة 1% وفق القانون رقم 6306.',
      legalItems: [
        'تقوم لجنة البلدية الفنية بفحص المبنى في الموقع والتأكد من مطابقته للمخططات بنسبة 100% لمنح رخصة السكن (الإسكان).',
        'تحويل سندات الملكية في الطابو من حصص أرض إلى سندات ملكية تامة للشقق (Kat Mülkiyeti).',
        'تطبيق نسبة ضريبة قيمة مضافة مخفضة 1% على تسليم الوحدات السكنية المستحقة بموجب القانون رقم 6306.',
        'إتمام بنود عقد البناء بالكامل وتوقيع محاضر التسليم والاستلام الرسمية.',
      ],
      lawRef: 'قانون الملكية الطابقية رقم 634 والقانون رقم 6306 المادة 7',
      techSummary:
        'فحص ضغط التمديدات، ترخيص المصاعد بالملصق الأخضر، وتشغيل المولدات والمضخات وتسليم المفاتيح.',
      techItems: [
        'إجراء اختبارات ضغط وعزل شبكات الغاز الطبيعي والماء والكهرباء في كل شقة.',
        'تشغيل واختبار المولد الكهربائي الاحتياطي للمبنى ومضخات المياه وأنظمة إخلاء الدخان أوتوماتيكياً.',
        'فحص المصاعد من قبل هيئة فحص معتمدة من الفئة (A) والحصول على الملصق الأخضر.',
        'إجراء جولة استلام فني للشقة مع كل مالك وتوقيع محضر الاستلام الرسمي وتسليم المفاتيح.',
      ],
      techStandard: 'رخصة استخدام المبنى (الإسكان) ومعايير الملصق الأخضر للمصاعد',
      requiredDocuments: [
        'رخصة السكن الرسمية (الإسكان) المعتمدة من البلدية',
        'تقارير مطابقة الإطفاء والملاجئ والسلامة العامة',
        'سندات الملكية التامة للشقق (Kat Mülkiyeti)',
        'وثائق تأمين الزلازل الإلزامي (DASK)',
        'محاضر استلام وتسليم الشقق الرسمية',
      ],
      keyMilestone: 'استلام المالكين مفاتيح شققهم الجديدة المرخصة والمطابقة لأعلى معايير الأمان الزلزالي.',
      residentTips:
        'يمكنك فتح اشتراكات الكهرباء والماء والغاز للشقة بسهولة باستخدام سند الملكية الجديد ووثيقة تأمين DASK.',
      whatsAppInquiry:
        'مرحباً AB Yapı، نود الاستفسار عن معايير تسليم المشاريع وإجراءات استخراج رخصة السكن لديكم.',
      nextActionAdvice:
        'يمكنك الآن الانتقال بأمان وراحة بال مع عائلتك إلى منزلك الحديث المقاوم للزلازل.',
    },
  },
];

interface KentselDonusumTimelineProps {
  whatsappNumber?: string;
  defaultStepId?: string;
}

export const KentselDonusumTimeline: React.FC<KentselDonusumTimelineProps> = ({
  whatsappNumber = '905510102200',
  defaultStepId = 'risk-tespiti',
}) => {
  const { language } = useLanguage();
  const [activeStepId, setActiveStepId] = useState<string>(defaultStepId);
  const [viewMode, setViewMode] = useState<'stepDetail' | 'fullFlow'>('stepDetail');
  const [activeAspect, setActiveAspect] = useState<'all' | 'legal' | 'technical'>('all');
  const [selectedUserStageId, setSelectedUserStageId] = useState<string>('risk-tespiti');

  const formattedWhatsapp = whatsappNumber.replace(/\D/g, '');

  const activeStep =
    TIMELINE_STEPS.find((s) => s.id === activeStepId) || TIMELINE_STEPS[0];
  const activeStepIndex = TIMELINE_STEPS.findIndex((s) => s.id === activeStep.id);

  const selectedUserStage =
    TIMELINE_STEPS.find((s) => s.id === selectedUserStageId) || TIMELINE_STEPS[0];
  const selectedUserStageIndex = TIMELINE_STEPS.findIndex(
    (s) => s.id === selectedUserStage.id
  );

  const lang = (language === 'en' || language === 'ar' ? language : 'tr') as 'tr' | 'en' | 'ar';
  const content = activeStep[lang];
  const userStageContent = selectedUserStage[lang];

  const handleStepSelect = (stepId: string) => {
    setActiveStepId(stepId);
    trackEvent('timeline_step_select', {
      step_id: stepId,
      step_number: TIMELINE_STEPS.find((s) => s.id === stepId)?.stepNumber,
    });
  };

  const handleNextStep = () => {
    const nextIdx = (activeStepIndex + 1) % TIMELINE_STEPS.length;
    handleStepSelect(TIMELINE_STEPS[nextIdx].id);
  };

  const handlePrevStep = () => {
    const prevIdx =
      (activeStepIndex - 1 + TIMELINE_STEPS.length) % TIMELINE_STEPS.length;
    handleStepSelect(TIMELINE_STEPS[prevIdx].id);
  };

  const uiTexts = {
    tr: {
      badge: '6306 Sayılı Kanun Kapsamında Adım Adım Rehber',
      mainTitle: 'Risk Tespitinden Anahtar Teslime 5 Aşamalı Kentsel Dönüşüm',
      mainDesc:
        'Lisanslı karot analizinden %50+1 malikler uzlaşmasına, güncel Bakanlık desteklerinden projeye özel sismik inşaata ve iskanlı tapu teslimine kadar tüm yasal ve teknik yol haritası.',
      btnInteractive: 'İnteraktif Adım İncelemesi',
      btnRoadmap: 'Tüm Süreç Akışı (Özet)',
      overallProgress: 'Süreç İlerlemesi',
      stageLabel: 'Aşama',
      estimatedTotal: 'Ortalama Toplam Süre: ~14 - 22 Ay',
      prevBtn: 'Önceki Aşama',
      nextBtn: 'Sonraki Aşama',
      filterLabel: 'Görünüm:',
      focusAll: 'Hukuki ve Teknik Birlikte',
      focusLegal: 'Sadece Hukuki Boyut (6306)',
      focusTech: 'Sadece Teknik ve Mühendislik',
      legalTitle: 'Hukuki Süreç ve Hak Sahipliği',
      legalSubtitle: '6306 Sayılı Kanun Hükümleri ve Sözleşme Hakları',
      legalTag: 'Yasal Prosedürler',
      legalListHeading: 'Kanuni Maddeler ve Prosedür',
      techTitle: 'Teknik ve Statik Mühendislik Süreci',
      techSubtitle: 'TBDY 2018 Standartları, Zemin Etüdü ve Minimum C30 / C35-C40+ Beton',
      techTag: 'Mühendislik Standartları',
      techListHeading: 'Uygulanan Standartlar ve Denetim',
      docsTitle: 'Bu Aşamada Kat Maliklerinden İstenen Evraklar',
      tipsTitle: 'Hak Sahipleri İçin Önemli Not ve Hedef Çıktı',
      targetOutput: 'Hedef Çıktı:',
      askQuestionTitle: 'Bu aşamayla ilgili hukuki veya teknik sorunuz mu var?',
      askQuestionDesc:
        'AB Yapı kentsel dönüşüm koordinatörü ve statik mühendislerimizle doğrudan görüşün.',
      btnAskConsultant: 'Bu Aşama İçin Ücretsiz Danışın',
      lawRefPrefix: 'Resmi Dayanak:',
      techStdPrefix: 'Teknik Standart:',
      progressWord: 'İlerleme',
      legalSummaryLabel: 'Hukuki Özet',
      techSummaryLabel: 'Teknik Özet',
      inspectDetails: 'Tüm Detayları, Evrakları ve Hakları İncele',
      simulatorBadge: 'İnteraktif Durum Değerlendirmesi',
      simulatorTitle: 'Binanız şu an hangi aşamada?',
      simulatorDesc:
        'Aşağıdan binanızın mevcut durumunu seçin; anahtar teslime kadar kalan adımları ve öncelikli hazırlıkları anında görüntüleyin.',
      remainingSteps: 'Kalan Aşama Sayısı:',
      remainingEst: 'Kalan Tahmini Süre:',
      remainingDurations: [
        '~14 - 22 Ay',
        '~12 - 20 Ay',
        '~11 - 18 Ay',
        '~1 - 2 Ay',
        'Teslim Aşamasındasınız',
      ],
      immediateActionTitle: 'Öncelikli Eylem Planı:',
      simulatorNote:
        'Binanızın mevcut imar ve hak sahipliği durumuna göre teknik fizibilite çalışması hazırlayalım.',
      btnSimulatorCta: 'Aşamanıza Özel Yol Haritası Alın',
    },
    en: {
      badge: 'Step-by-Step Guide under Law No. 6306',
      mainTitle: '5-Stage Urban Renewal Process: From Risk Assessment to Key Delivery',
      mainDesc:
        'Complete legal and technical roadmap from licensed core sampling to 50%+1 owner agreement, official support applications, seismic construction, and occupancy deed handover.',
      btnInteractive: 'Interactive Step Deep Dive',
      btnRoadmap: 'Full Flow Roadmap (Overview)',
      overallProgress: 'Process Progress',
      stageLabel: 'Stage',
      estimatedTotal: 'Estimated Total Timeline: ~14 - 22 Months',
      prevBtn: 'Previous Stage',
      nextBtn: 'Next Stage',
      filterLabel: 'View:',
      focusAll: 'Legal & Technical Combined',
      focusLegal: 'Legal Framework (Law 6306)',
      focusTech: 'Technical & Engineering Standards',
      legalTitle: 'Legal Procedures & Property Rights',
      legalSubtitle: 'Provisions of Law No. 6306 & Contract Protection',
      legalTag: 'Statutory Procedures',
      legalListHeading: 'Statutory Clauses & Procedure',
      techTitle: 'Technical & Structural Engineering',
      techSubtitle: 'Seismic Code 2018, Soil Survey & Min. C30 / Project C35-C40+ Concrete',
      techTag: 'Engineering Standards',
      techListHeading: 'Applied Standards & Supervision',
      docsTitle: 'Documents Required from Owners in this Stage',
      tipsTitle: 'Key Advice & Milestone Target for Residents',
      targetOutput: 'Key Milestone Target:',
      askQuestionTitle: 'Have questions about this renewal stage?',
      askQuestionDesc:
        'Connect directly with AB Yapı urban transformation coordinators and structural engineers.',
      btnAskConsultant: 'Consult Free on This Stage',
      lawRefPrefix: 'Official Law Reference:',
      techStdPrefix: 'Technical Standard:',
      progressWord: 'Progress',
      legalSummaryLabel: 'Legal Summary',
      techSummaryLabel: 'Technical Summary',
      inspectDetails: 'Inspect Full Details, Documents & Rights',
      simulatorBadge: 'Interactive Status Assessment',
      simulatorTitle: 'Where does your building stand right now?',
      simulatorDesc:
        'Select your current building status below to see the remaining stages until key delivery and recommended priority actions.',
      remainingSteps: 'Remaining Stages:',
      remainingEst: 'Estimated Remaining Time:',
      remainingDurations: [
        '~14 - 22 Months',
        '~12 - 20 Months',
        '~11 - 18 Months',
        '~1 - 2 Months',
        'Handover Stage',
      ],
      immediateActionTitle: 'Recommended Priority Action:',
      simulatorNote:
        'Let us prepare a technical feasibility study tailored to your parcel zoning and ownership structure.',
      btnSimulatorCta: 'Get Custom Roadmap for Your Stage',
    },
    ar: {
      badge: 'دليل خطوة بخطوة بموجب القانون رقم 6306',
      mainTitle: '5 مراحل للتحول الحضري: من فحص المخاطر إلى تسليم المفاتيح',
      mainDesc:
        'خريطة الطريق القانونية والهندسية الكاملة من فحص عينات الكور المرخص إلى اتفاق أغلبية 50%+1، والدعم الرسمي، والتشييد المقاوم للزلازل، وتسليم سندات الملكية.',
      btnInteractive: 'فحص المراحل تفاعلياً',
      btnRoadmap: 'المسار الكامل للمشروع (ملخص)',
      overallProgress: 'تقدم المسار',
      stageLabel: 'المرحلة',
      estimatedTotal: 'المدة الإجمالية التقديرية: ~14 - 22 شهراً',
      prevBtn: 'المرحلة السابقة',
      nextBtn: 'المرحلة التالية',
      filterLabel: 'العرض:',
      focusAll: 'القانوني والتقني معاً',
      focusLegal: 'المسار القانوني (القانون 6306)',
      focusTech: 'المعايير الهندسية والإنشائية',
      legalTitle: 'الإجراءات القانونية وحقوق الملكية',
      legalSubtitle: 'أحكام القانون رقم 6306 وحماية عقود المالكين',
      legalTag: 'الإجراءات القانونية',
      legalListHeading: 'المواد القانونية والإجراءات',
      techTitle: 'المعايير الهندسية والإنشائية',
      techSubtitle: 'كود الزلازل 2018، فحص التربة وخرسانة بحد أدنى C30 وحتى C35/C40+',
      techTag: 'المعايير الهندسية',
      techListHeading: 'المعايير المطبقة والرقابة الهندسية',
      docsTitle: 'الوثائق المطلوبة من مالكي الشقق في هذه المرحلة',
      tipsTitle: 'نصيحة هامة للمالكين والهدف الإنجازي',
      targetOutput: 'المخرج الإنجازي المستهدف:',
      askQuestionTitle: 'هل لديك استفسار قانوني أو فني حول هذه المرحلة؟',
      askQuestionDesc:
        'تواصل مباشرة مع منسقي التحول الحضري والمهندسين الإنشائيين في AB Yapı.',
      btnAskConsultant: 'استشر مجاناً حول هذه المرحلة',
      lawRefPrefix: 'السند القانوني الرسمي:',
      techStdPrefix: 'المعيار الهندسي المعتمد:',
      progressWord: 'الإنجاز',
      legalSummaryLabel: 'الملخص القانوني',
      techSummaryLabel: 'الملخص الهندسي',
      inspectDetails: 'استعراض كافة التفاصيل والوثائق والحقوق',
      simulatorBadge: 'التقييم التفاعلي لحالة المبنى',
      simulatorTitle: 'في أي مرحلة يقع مبناكم حالياً؟',
      simulatorDesc:
        'حدد الوضع الحالي لمبناكم أدناه لمعرفة المراحل المتبقية حتى استلام المفتاح والخطوات الفورية المطلوبة.',
      remainingSteps: 'عدد المراحل المتبقية:',
      remainingEst: 'المدة التقديرية المتبقية:',
      remainingDurations: [
        '~14 - 22 شهراً',
        '~12 - 20 شهراً',
        '~11 - 18 شهراً',
        '~1 - 2 شهر',
        'مرحلة التسليم',
      ],
      immediateActionTitle: 'الإجراء الأولي الموصى به:',
      simulatorNote:
        'نعد لكم دراسة جدوى فنية مخصصة بناءً على الوضع التنظيمي وحصص الملكية لمبناكم.',
      btnSimulatorCta: 'احصل على خطة طريق لمرحلة مبناكم',
    },
  };

  const ui = uiTexts[lang];

  return (
    <section
      id="kentsel-donusum-zaman-cizelgesi"
      className="bg-white rounded-2xl border border-stone-200 p-6 md:p-10 space-y-10 scroll-mt-24"
    >
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-stone-200">
        <div className="space-y-2.5 max-w-3xl">
          <p className="text-xs font-semibold text-teal-800 flex items-center gap-1.5">
            <Scale className="w-3.5 h-3.5 text-teal-800 shrink-0" />
            <span>{ui.badge}</span>
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-[#111315] font-outfit tracking-tight">
            {ui.mainTitle}
          </h2>
          <p className="text-stone-600 text-xs md:text-sm leading-relaxed">
            {ui.mainDesc}
          </p>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-1 p-1 bg-[#FAF9F6] rounded-xl border border-stone-200 self-start lg:self-end shrink-0">
          <button
            onClick={() => {
              setViewMode('stepDetail');
              trackEvent('timeline_view_mode', { mode: 'stepDetail' });
            }}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              viewMode === 'stepDetail'
                ? 'bg-[#111315] text-white'
                : 'text-stone-600 hover:text-[#111315]'
            }`}
          >
            {ui.btnInteractive}
          </button>
          <button
            onClick={() => {
              setViewMode('fullFlow');
              trackEvent('timeline_view_mode', { mode: 'fullFlow' });
            }}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              viewMode === 'fullFlow'
                ? 'bg-[#111315] text-white'
                : 'text-stone-600 hover:text-[#111315]'
            }`}
          >
            {ui.btnRoadmap}
          </button>
        </div>
      </div>

      {/* Connected Step Progress Bar */}
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-stone-600 font-medium px-1">
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#111315] tabular-nums">
              {ui.stageLabel} {activeStep.stepNumber} / 05:
            </span>
            <span className="text-teal-800 font-semibold">{content.shortTitle}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="tabular-nums font-semibold text-[#111315]">
              %{activeStep.progressPercent} {ui.overallProgress}
            </span>
            <span className="text-stone-300 hidden sm:inline">·</span>
            <span className="text-stone-500 tabular-nums">{ui.estimatedTotal}</span>
          </div>
        </div>

        {/* Dynamic Continuous Progress Track */}
        <div className="relative w-full bg-stone-100 h-2 rounded-full overflow-hidden border border-stone-200">
          <div
            className="bg-teal-700 h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${activeStep.progressPercent}%` }}
          />
        </div>

        {/* 5-Node Interactive Stepper Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-1">
          {TIMELINE_STEPS.map((step, idx) => {
            const Icon = step.icon;
            const isSelected = activeStep.id === step.id;
            const isCompleted = idx < activeStepIndex;
            const stepContent = step[lang];

            return (
              <button
                key={step.id}
                onClick={() => handleStepSelect(step.id)}
                className={`relative flex flex-col text-left p-3.5 rounded-xl border transition-colors text-xs cursor-pointer ${
                  isSelected
                    ? 'bg-[#111315] text-white border-[#111315]'
                    : isCompleted
                    ? 'bg-teal-50/70 border-teal-200 text-[#111315] hover:bg-teal-50'
                    : 'bg-[#FAF9F6] border-stone-200 text-stone-700 hover:bg-white hover:border-stone-300'
                }`}
              >
                <div className="flex items-center justify-between gap-1 w-full mb-2">
                  <span
                    className={`font-outfit font-bold text-sm tabular-nums ${
                      isSelected
                        ? 'text-amber-400'
                        : isCompleted
                        ? 'text-teal-800'
                        : 'text-stone-400'
                    }`}
                  >
                    {step.stepNumber}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                      isSelected
                        ? 'bg-teal-700 text-white'
                        : isCompleted
                        ? 'bg-teal-800 text-white'
                        : 'bg-stone-200 text-stone-600'
                    }`}
                  >
                    {isCompleted && !isSelected ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <Icon className="w-4 h-4" />
                    )}
                  </div>
                </div>

                <div className="font-bold text-[12px] sm:text-[13px] leading-snug line-clamp-1 font-outfit">
                  {stepContent.shortTitle}
                </div>

                <div
                  className={`text-[11px] mt-1 flex items-center gap-1 tabular-nums ${
                    isSelected ? 'text-stone-300' : 'text-stone-500'
                  }`}
                >
                  <Clock className="w-3 h-3 shrink-0" />
                  <span>{stepContent.duration}</span>
                </div>

                <div
                  className={`text-[10px] font-semibold mt-2 pt-1.5 border-t tabular-nums ${
                    isSelected
                      ? 'border-stone-800 text-teal-400'
                      : isCompleted
                      ? 'border-teal-200 text-teal-800'
                      : 'border-stone-200 text-stone-400'
                  }`}
                >
                  %{step.progressPercent}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* VIEW MODE 1: STEP DETAIL */}
      {viewMode === 'stepDetail' && (
        <div className="space-y-8 pt-2">
          {/* Active Step Header Card */}
          <div className="bg-[#111315] text-white rounded-2xl p-6 md:p-8 space-y-5 border border-stone-800">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="space-y-2 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-teal-400 tabular-nums">
                  <span className="text-amber-400 font-semibold">
                    {ui.stageLabel} {activeStep.stepNumber}
                  </span>
                  <span aria-hidden="true" className="text-stone-600">
                    ·
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {content.duration}
                  </span>
                  <span aria-hidden="true" className="text-stone-600">
                    ·
                  </span>
                  <span className="flex items-center gap-1 text-stone-300">
                    <Users className="w-3.5 h-3.5 text-teal-400" /> {content.responsible}
                  </span>
                </div>

                <h3 className="text-xl md:text-2xl font-bold font-outfit tracking-tight text-white">
                  {content.title}
                </h3>
                <p className="text-xs md:text-sm text-stone-300 leading-relaxed max-w-2xl">
                  {content.tagline}
                </p>
              </div>

              {/* Prev / Next Controls */}
              <div className="flex items-center gap-2 shrink-0 self-start md:self-center">
                <button
                  onClick={handlePrevStep}
                  className="px-3.5 py-2 bg-stone-900 hover:bg-stone-800 text-stone-200 text-xs font-semibold rounded-xl border border-stone-700 transition-colors flex items-center gap-1 cursor-pointer"
                  aria-label={ui.prevBtn}
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>{ui.prevBtn}</span>
                </button>
                <button
                  onClick={handleNextStep}
                  className="px-4 py-2 bg-teal-700 hover:bg-teal-600 text-white text-xs font-semibold rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
                  aria-label={ui.nextBtn}
                >
                  <span>{ui.nextBtn}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Aspect Filter Control */}
            <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-stone-800 text-xs">
              <span className="text-stone-400 text-xs font-medium mr-1">{ui.filterLabel}</span>
              <button
                onClick={() => setActiveAspect('all')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors cursor-pointer ${
                  activeAspect === 'all'
                    ? 'bg-teal-700 text-white'
                    : 'bg-stone-900 text-stone-300 hover:text-white border border-stone-800'
                }`}
              >
                {ui.focusAll}
              </button>
              <button
                onClick={() => setActiveAspect('legal')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
                  activeAspect === 'legal'
                    ? 'bg-amber-600 text-white'
                    : 'bg-stone-900 text-stone-300 hover:text-white border border-stone-800'
                }`}
              >
                <Scale className="w-3.5 h-3.5" />
                <span>{ui.focusLegal}</span>
              </button>
              <button
                onClick={() => setActiveAspect('technical')}
                className={`px-3 py-1.5 rounded-lg font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
                  activeAspect === 'technical'
                    ? 'bg-teal-700 text-white'
                    : 'bg-stone-900 text-stone-300 hover:text-white border border-stone-800'
                }`}
              >
                <Wrench className="w-3.5 h-3.5" />
                <span>{ui.focusTech}</span>
              </button>
            </div>
          </div>

          {/* Legal and Technical Breakdown Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Legal Column */}
            {(activeAspect === 'all' || activeAspect === 'legal') && (
              <div
                className={`bg-white rounded-2xl border p-6 md:p-7 space-y-4 ${
                  activeAspect === 'legal'
                    ? 'lg:col-span-2 border-amber-400'
                    : 'border-stone-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-stone-100">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center shrink-0">
                      <Scale className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#111315] text-base font-outfit">
                        {ui.legalTitle}
                      </h4>
                      <p className="text-xs text-stone-500">{ui.legalSubtitle}</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-amber-800 shrink-0">
                    {ui.legalTag}
                  </span>
                </div>

                <p className="text-xs md:text-sm text-stone-700 leading-relaxed font-medium">
                  {content.legalSummary}
                </p>

                <div className="space-y-2.5">
                  <div className="text-xs font-semibold text-stone-500">
                    {ui.legalListHeading}
                  </div>
                  <ul className="space-y-2">
                    {content.legalItems.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs text-stone-700 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center gap-2 text-xs text-amber-900 font-semibold bg-amber-50/70 p-3 rounded-xl border border-amber-200/70">
                  <Landmark className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>
                    {ui.lawRefPrefix} {content.lawRef}
                  </span>
                </div>
              </div>
            )}

            {/* Technical Column */}
            {(activeAspect === 'all' || activeAspect === 'technical') && (
              <div
                className={`bg-white rounded-2xl border p-6 md:p-7 space-y-4 ${
                  activeAspect === 'technical'
                    ? 'lg:col-span-2 border-teal-600'
                    : 'border-stone-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-stone-100">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-800 border border-teal-200 flex items-center justify-center shrink-0">
                      <Wrench className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#111315] text-base font-outfit">
                        {ui.techTitle}
                      </h4>
                      <p className="text-xs text-stone-500">{ui.techSubtitle}</p>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-teal-800 shrink-0">
                    {ui.techTag}
                  </span>
                </div>

                <p className="text-xs md:text-sm text-stone-700 leading-relaxed font-medium">
                  {content.techSummary}
                </p>

                <div className="space-y-2.5">
                  <div className="text-xs font-semibold text-stone-500">
                    {ui.techListHeading}
                  </div>
                  <ul className="space-y-2">
                    {content.techItems.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs text-stone-700 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center gap-2 text-xs text-teal-900 font-semibold bg-teal-50/70 p-3 rounded-xl border border-teal-200/70">
                  <Layers className="w-4 h-4 text-teal-800 shrink-0" />
                  <span>
                    {ui.techStdPrefix} {content.techStandard}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Documents & Resident Advice Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-[#FAF9F6] rounded-2xl p-6 border border-stone-200 space-y-3.5">
              <div className="flex items-center gap-2 font-bold text-[#111315] text-sm font-outfit">
                <FileCheck2 className="w-4 h-4 text-teal-800" />
                <span>{ui.docsTitle}</span>
              </div>
              <ul className="space-y-2 text-xs text-stone-700">
                {content.requiredDocuments.map((doc, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="text-teal-700 font-bold">·</span>
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-amber-50/50 rounded-2xl p-6 border border-amber-200/80 space-y-3.5 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 font-bold text-amber-950 text-sm font-outfit">
                  <AlertCircle className="w-4 h-4 text-amber-700" />
                  <span>{ui.tipsTitle}</span>
                </div>
                <p className="text-xs text-stone-700 leading-relaxed">
                  {content.residentTips}
                </p>
              </div>

              <div className="text-xs font-medium text-amber-950 flex items-start gap-2 bg-white p-3 rounded-xl border border-amber-200/70">
                <Award className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-amber-900 mr-1">{ui.targetOutput}</span>
                  <span>{content.keyMilestone}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Row for This Step */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-6 rounded-2xl bg-[#FAF9F6] border border-stone-200">
            <div className="space-y-1">
              <div className="text-sm font-bold text-[#111315] font-outfit">
                {ui.askQuestionTitle}
              </div>
              <div className="text-xs text-stone-600">{ui.askQuestionDesc}</div>
            </div>

            <a
              href={`https://wa.me/${formattedWhatsapp}?text=${encodeURIComponent(
                content.whatsAppInquiry
              )}`}
              onClick={() => trackWhatsAppClick(`timeline_step_${activeStep.id}`, content.title)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-teal-800 hover:bg-teal-900 text-white font-semibold text-xs px-5 py-3 rounded-xl flex items-center gap-2 transition-colors shrink-0 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{ui.btnAskConsultant}</span>
            </a>
          </div>
        </div>
      )}

      {/* VIEW MODE 2: FULL FLOW */}
      {viewMode === 'fullFlow' && (
        <div className="space-y-6 pt-2">
          <div className="relative pl-6 sm:pl-8 border-l-2 border-stone-200 space-y-6 my-4">
            {TIMELINE_STEPS.map((step) => {
              const Icon = step.icon;
              const stepContent = step[lang];
              const isSelected = activeStep.id === step.id;

              return (
                <div key={step.id} className="relative">
                  <div
                    className={`absolute -left-[31px] sm:-left-[39px] top-2 w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-teal-800 text-white border-teal-800'
                        : 'bg-[#111315] text-teal-400 border-stone-800'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>

                  <div className="bg-[#FAF9F6] hover:bg-white p-6 rounded-2xl border border-stone-200 hover:border-stone-300 transition-colors space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-stone-200">
                      <div>
                        <div className="text-xs font-semibold text-teal-800 font-outfit flex flex-wrap items-center gap-2 tabular-nums">
                          <span>
                            {ui.stageLabel} {step.stepNumber}
                          </span>
                          <span aria-hidden="true" className="text-stone-300">
                            ·
                          </span>
                          <span>{stepContent.duration}</span>
                          <span aria-hidden="true" className="text-stone-300">
                            ·
                          </span>
                          <span className="text-stone-500 font-normal">
                            %{step.progressPercent} {ui.progressWord}
                          </span>
                        </div>
                        <h4 className="text-base md:text-lg font-bold text-[#111315] mt-1 font-outfit">
                          {stepContent.title}
                        </h4>
                      </div>
                      <span className="text-xs font-medium text-stone-600 self-start sm:self-center">
                        {stepContent.responsible}
                      </span>
                    </div>

                    <p className="text-xs text-stone-600 leading-relaxed">
                      {stepContent.tagline}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-xs">
                      <div className="p-4 bg-white rounded-xl border border-stone-200 space-y-1">
                        <div className="font-semibold text-amber-800 text-xs flex items-center gap-1.5">
                          <Scale className="w-3.5 h-3.5 text-amber-700" />
                          <span>{ui.legalSummaryLabel}</span>
                        </div>
                        <p className="text-stone-700 text-xs leading-relaxed">
                          {stepContent.legalSummary}
                        </p>
                      </div>

                      <div className="p-4 bg-white rounded-xl border border-stone-200 space-y-1">
                        <div className="font-semibold text-teal-800 text-xs flex items-center gap-1.5">
                          <Wrench className="w-3.5 h-3.5 text-teal-700" />
                          <span>{ui.techSummaryLabel}</span>
                        </div>
                        <p className="text-stone-700 text-xs leading-relaxed">
                          {stepContent.techSummary}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2 border-t border-stone-200">
                      <button
                        onClick={() => {
                          setActiveStepId(step.id);
                          setViewMode('stepDetail');
                        }}
                        className="text-xs font-semibold text-teal-800 hover:text-teal-950 flex items-center gap-1 cursor-pointer"
                      >
                        <span>{ui.inspectDetails}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>

                      <span className="text-[11px] text-stone-500 font-medium">
                        {stepContent.lawRef}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Interactive Progress Diagnostic Tool */}
      <div className="bg-[#111315] text-white rounded-2xl p-6 md:p-8 space-y-6 border border-stone-800">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold text-amber-400">{ui.simulatorBadge}</p>
          <h3 className="text-xl md:text-2xl font-bold font-outfit text-white">
            {ui.simulatorTitle}
          </h3>
          <p className="text-stone-300 text-xs md:text-sm max-w-2xl leading-relaxed">
            {ui.simulatorDesc}
          </p>
        </div>

        {/* Stage Selector Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {TIMELINE_STEPS.map((stage) => {
            const isSelected = selectedUserStageId === stage.id;
            const stageText = stage[lang];

            return (
              <button
                key={stage.id}
                onClick={() => {
                  setSelectedUserStageId(stage.id);
                  trackEvent('stage_quiz_select', { stage_id: stage.id });
                }}
                className={`p-3.5 rounded-xl text-xs font-semibold text-left transition-colors cursor-pointer flex flex-col justify-between min-h-20 border ${
                  isSelected
                    ? 'bg-teal-700 text-white border-teal-500'
                    : 'bg-stone-900/70 hover:bg-stone-800 text-stone-300 border-stone-800'
                }`}
              >
                <div className="text-[11px] font-semibold opacity-80 tabular-nums">
                  {ui.stageLabel} {stage.stepNumber}
                </div>
                <div className="text-xs leading-tight line-clamp-2 font-outfit">
                  {stageText.shortTitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Diagnosis & Next Action Card */}
        <div className="bg-stone-900/80 border border-stone-800 rounded-xl p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-stone-800 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-stone-400">{ui.remainingSteps}</span>
              <span className="text-teal-400 font-bold tabular-nums">
                {Math.max(0, 5 - selectedUserStageIndex)} / 5
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-stone-400">{ui.remainingEst}</span>
              <span className="text-amber-400 font-bold tabular-nums">
                {ui.remainingDurations[selectedUserStageIndex] || ui.remainingDurations[0]}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="font-bold text-teal-400 text-sm flex items-center gap-2 font-outfit">
              <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
              <span>{ui.immediateActionTitle}</span>
            </div>
            <p className="text-xs text-stone-300 leading-relaxed pl-6">
              {userStageContent.nextActionAdvice}
            </p>
          </div>

          <div className="pt-3 border-t border-stone-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <span className="text-xs text-stone-400">{ui.simulatorNote}</span>
            <a
              href={`https://wa.me/${formattedWhatsapp}?text=${encodeURIComponent(
                `Merhaba AB Yapı, binamız kentsel dönüşüm sürecinde "${selectedUserStage.stepNumber}. ${userStageContent.shortTitle}" aşamasında bulunuyor. Sonraki adımlar için teknik danışmanlık almak istiyoruz.`
              )}`}
              onClick={() =>
                trackWhatsAppClick(
                  'timeline_diagnosis_cta',
                  `Stage ${selectedUserStage.stepNumber} - ${userStageContent.shortTitle}`
                )
              }
              target="_blank"
              rel="noopener noreferrer"
              className="bg-teal-700 hover:bg-teal-600 text-white font-semibold text-xs px-5 py-3 rounded-xl flex items-center gap-2 transition-colors shrink-0 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{ui.btnSimulatorCta}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
