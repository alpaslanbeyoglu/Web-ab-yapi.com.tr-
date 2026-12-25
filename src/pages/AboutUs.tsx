import React, { useState } from 'react';
import { CompanyInfo } from '../types';
import { Logo } from '../components/Logo';
import { HISTORICAL_PROJECTS, HistoricalProject } from '../data/historicalProjects';
import { useLanguage } from '../context/LanguageContext';
import { Reveal } from '../components/ScrollReveal';
import constructionSectorImg from '../assets/images/hero_fatih_architecture_1796823823481.jpg';
import optichouseSectorImg from '../assets/images/corp_optichouse_boutique_1797278163809.jpg';
import agricultureSectorImg from '../assets/images/corp_blacksea_agriculture_1797278162682.jpg';
import {
  Building2,
  ShieldCheck,
  MapPin,
  CheckCircle2,
  Search,
  Eye,
  Sprout,
  ArrowUpRight,
} from 'lucide-react';

interface AboutProps {
  companyInfo: CompanyInfo;
  setActiveTab: (tab: string) => void;
}

export const AboutUs: React.FC<AboutProps> = ({ companyInfo, setActiveTab }) => {
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<string>('Tümü');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [sectorImgErrors, setSectorImgErrors] = useState<Record<string, boolean>>({});
  const { language } = useLanguage();

  const neighborhoods = ['Tümü', ...Array.from(new Set(HISTORICAL_PROJECTS.map((p) => p.neighborhood)))];

  const filteredProjects = HISTORICAL_PROJECTS.filter((proj) => {
    const matchesNeighborhood = selectedNeighborhood === 'Tümü' || proj.neighborhood === selectedNeighborhood;
    const matchesSearch =
      proj.address.toLocaleLowerCase('tr-TR').includes(searchQuery.toLocaleLowerCase('tr-TR')) ||
      proj.street.toLocaleLowerCase('tr-TR').includes(searchQuery.toLocaleLowerCase('tr-TR')) ||
      proj.neighborhood.toLocaleLowerCase('tr-TR').includes(searchQuery.toLocaleLowerCase('tr-TR'));
    return matchesNeighborhood && matchesSearch;
  });

  const handleCopyAddress = (proj: HistoricalProject) => {
    navigator.clipboard.writeText(proj.address);
    setCopiedId(proj.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const pageTranslations = {
    tr: {
      badge: 'Kurumsal Profil · 1965’ten Bugüne',
      title: '60 Yılı Aşan Köklü Güven Mirası',
      desc: '1960’lı yıllarda İstanbul’da kat karşılığı inşaat modelinin ilk uygulayıcıları arasında yer alan, 60 yılı aşan tecrübesiyle Fatih’in tarihi dokusundan modern kentsel dönüşüm projelerine uzanan üç kuşaklık yapı birikimi.',
      lineageLabel: 'AB Yapı, bir Beyoğlu İnşaat kuruluşudur.',
      historyTitle: 'Şirket Tarihçemiz',
      historySub: 'Beyoğlu İnşaat’tan AB Yapı’ya · 3 Kuşaklık Yapı Kültürü',
      historyP1:
        '1965 yılında kurucumuz Emin Ahmetbeyoğlu’nun vizyonuyla ve uzun yıllar bölgede güvenin simgesi olan Beyoğlu İnşaat çatısı altında temelleri atılan inşaat serüvenimiz, 1960’lı yıllarda İstanbul’da kat karşılığı inşaat modelinin ilk uygulayıcıları arasında yer alarak sektörde öncü bir rol üstlenmiştir. İkinci kuşak temsilcilerimiz Faruk Ahmetbeyoğlu ve aile büyüklerimizin öncülüğünde; Laleli, Kocamustafapaşa, Silivrikapı, Samatya ve Yedikule başta olmak üzere İstanbul Fatih’in köklü mahallelerinde onlarca nitelikli projeye imza atarak kentin dokusuna kalıcı değerler kattık.',
      historyP2:
        'Piyasa dinamiklerini doğru okuyarak yatırımlarımızı sağlık-optik ve tarım gibi stratejik alanlara genişlettik. Bugün bu çok yönlü kurumsal birikimle, üçüncü kuşak yönetim anlayışımız altında Alpaslan Beyoğlu Yapı Ltd. Şti. (AB Yapı) markamızla çağın mühendislik standartlarına uygun, depreme dayanıklı ve yüksek nitelikli yapılar üretmeye devam ediyoruz.',
      historyQuote:
        '“1965’ten beri 120’den fazla ev ve iş yerini hızlı ve zamanında teslim ettik. Söz verdiğimiz gibi.”',
      historyLineage: '1965 Beyoğlu İnşaat · Bugün AB Yapı',
      focusRegions: 'Odak Hizmet Mahallelerimiz (Fatih)',
      missionTitle: 'Misyonumuz',
      missionText:
        'Köklerimizden aldığımız 60 yılı aşan tecrübeyi modern yapı standartlarıyla birleştirerek; insan odaklı, yapısal güvenliği merkeze alan ve yaşam kalitesini daima yukarı taşıyan projeler üretmektir.',
      visionTitle: 'Vizyonumuz',
      visionText:
        'Geleneksel yapı kültürümüzü güncel deprem mühendisliği ilkeleriyle buluşturarak, hak sahiplerimiz için sağlam, depreme dayanıklı ve huzurlu yaşam alanları inşa eden güvenilir ve köklü bir marka olmaktır.',
      qualityTitle: 'Yüksek Yapı ve Kalite Güvencesi',
      qualityText:
        'Tüm projelerimiz, yürürlükteki en güncel deprem ve inşaat yönetmeliklerine tam uyumlu olarak 1. sınıf malzeme ve işçilik standartlarında inşa edilir.',
      qualityCheck: 'TBDY 2018 Deprem Yönetmeliği’ne %100 Statik Uyum',
      portfolioBadge: '60 Yılı Aşan Yapı Mirasımız',
      portfolioTitle: 'Fatih’te Tamamlanan Kayıtlı Referans Yapılarımız',
      portfolioDesc:
        '1965’ten bu yana Emin ve Faruk Ahmetbeyoğlu öncülüğünde İstanbul Fatih’in Cerrahpaşa, Kocamustafapaşa, Silivrikapı, Aksaray, Haseki Sultan, Seyyid Ömer ve Sümbül Efendi mahallelerinde tamamlanan kayıtlı yapı adreslerimizden örnekler.',
      portfolioCount: 'Konut ve İş Yeri',
      searchPlaceholder: 'Sokak veya mahalle ara...',
      copySuccess: 'Kopyalandı',
      copyTitle: 'Adresi kopyalamak için tıklayın',
      noResults: 'Arama kriterlerine uygun kayıtlı proje adresi bulunamadı.',
      portfolioNote:
        'Listelenen tüm yapılar, geçmişten gelen Beyoğlu İnşaat mirası, AB Yapı (Alpaslan Beyoğlu Yapı Ltd. Şti.) ve Ahmetbeyoğlu Ailesi güvencesiyle inşa edilip teslim edilmiştir.',
      btnShowMap: 'Haritada Proje Konumlarını Göster',
      standardsBadge: 'Kurumsal Güvence ve Şeffaflık',
      standardsTitle: '3 Kuşaklık Tecrübe ile İnşaat Standartlarımız',
      standard1Title: 'C30+ Proje Beton Sınıfı ve Radye Temel',
      standard1Text:
        'Zemin etüdüne ve onaylı statik projeye tam uyumlu minimum C30 ve daha yüksek dayanımlı (C35, C40 vb.) hazır beton, radye jeneral temel ve TBDY 2018 uyumlu üretim.',
      standard2Title: 'Zamanında Teslim Taahhüdü',
      standard2Text:
        'Noter onaylı kat paylaşım ve taahhüt sözleşmelerinde belirlenen teslim takvimine sadık, şeffaf şantiye takip modeli.',
      standard3Title: 'Şeffaf Hak Sahipliği',
      standard3Text:
        '6306 Sayılı Kanun kapsamında kat maliklerine adil, net ve hukuki güvenceye dayalı sözleşme şartları.',
      btnContact: 'Kentsel Dönüşüm ve Proje Görüşmesi İçin İletişime Geçin',
      sectorKicker: 'Çok Sektörlü Kurumsal Yapı · Öz Kaynak Gücü',
      sectorTitle: 'Faaliyet Alanlarımız ve Sektörel Yatırımlar',
      sectorDesc:
        'AB Yapı; 1965’ten bu yana 60 yılı aşan inşaat ve kentsel dönüşüm birikimini, sağlık-optik ve tarım alanlarındaki uzun vadeli yatırımlarıyla destekleyerek istikrarlı bir kurumsal yapı sunar.',
      sectorAssuranceTitle: 'Çok Sektörlü Sermaye Yapısı ve Mali Süreklilik',
      sectorAssuranceDesc:
        'İnşaat, sağlık-optik ve tarım alanlarındaki dengeli yatırım yapımız; kentsel dönüşüm projelerimizde öz kaynak bağımsızlığı, şeffaf sözleşme yönetimi ve zamanında teslim taahhüdümüzün temel dayanağıdır.',
      sectorStat1Value: '60+ Yıl',
      sectorStat1Label: '1965’ten Beri İnşaat Kökeni',
      sectorStat3Value: '3 Sektör',
      sectorStat3Label: 'İnşaat · Sağlık · Tarım',
      sectorItems: [
        {
          id: 'construction',
          index: '01',
          sector: 'İnşaat ve Kentsel Dönüşüm',
          title: 'AB Yapı — Kentsel Dönüşüm ve Müteahhitlik',
          location: 'Fatih · İstanbul',
          tenure: '1965’ten Beri · 60+ Yıl',
          description:
            '6306 Sayılı Kanun kapsamında kentsel dönüşüm, kat karşılığı inşaat ve anahtar teslim müteahhitlik alanlarında TBDY 2018 standartlarına tam uyumlu, yüksek dayanımlı yapılar üretiyoruz.',
          image: constructionSectorImg,
          imageAlt: 'AB Yapı Fatih İstanbul kentsel dönüşüm ve modern konut mimarisi',
        },
        {
          id: 'optical',
          index: '02',
          sector: 'Sağlık ve Optik Perakende',
          title: 'Optichouse Optik Mağazası',
          location: 'Göktürk · İstanbul',
          tenure: '20+ Yıllık Sektör Deneyimi',
          description:
            'Optik sektöründeki 20 yılı aşan deneyimimizi İstanbul Göktürk’teki Optichouse mağazamızla birleştirerek göz sağlığı ve seçkin perakende alanında yüksek hizmet standartları ve kurumsal süreklilik sağlıyoruz.',
          image: optichouseSectorImg,
          imageAlt: 'İstanbul Göktürk Optichouse optik mağazası mimari iç mekan görünümü',
          url: 'https://optichouse.com.tr',
          urlLabel: 'optichouse.com.tr',
        },
        {
          id: 'agriculture',
          index: '03',
          sector: 'Tarım ve Tarımsal Yatırımlar',
          title: 'Bölgesel Tarımsal Üretim Yatırımları',
          location: 'Trabzon · Doğu Karadeniz',
          tenure: 'Uzun Vadeli Öz Kaynak Yatırımı',
          description:
            'Doğu Karadeniz bölgesinde uzun vadeli öz kaynak anlayışıyla yönetilen sürdürülebilir tarımsal üretim yatırımlarımızla reel ekonomiye katkı sağlıyor, çok sektörlü sermaye yapımızı güçlendiriyoruz.',
          image: agricultureSectorImg,
          imageAlt: 'Doğu Karadeniz Trabzon bölgesinde sürdürülebilir tarımsal üretim arazileri',
        },
      ],
    },
    en: {
      badge: 'Corporate Profile · Since 1965',
      title: 'Over 60 Years of Trusted Heritage',
      desc: 'Among Istanbul’s earliest practitioners of the land-share construction model in the 1960s—three generations of building expertise spanning over 60 years from Fatih’s historic fabric to modern urban transformation.',
      lineageLabel: 'AB Yapı is a Beyoğlu İnşaat company.',
      historyTitle: 'Corporate History',
      historySub: 'From Beyoğlu İnşaat to AB Yapı · 3 Generations of Construction',
      historyP1:
        'Founded in 1965 through the vision of Emin Ahmetbeyoğlu under the name Beyoğlu İnşaat—a longstanding symbol of trust across the district—our construction legacy took a pioneering role as one of the earliest practitioners of the land-share construction model in Istanbul during the 1960s. Under the leadership of our second-generation representatives Faruk Ahmetbeyoğlu and family elders, we have added lasting value across Fatih’s established neighborhoods—including Laleli, Kocamustafapaşa, Silivrikapı, Samatya, and Yedikule.',
      historyP2:
        'Reading evolving market dynamics, we expanded our long-term investments into strategic sectors including healthcare-optical retail and regional agriculture. Today, under third-generation management, Alpaslan Beyoğlu Yapı Ltd. Şti. (AB Yapı) delivers earthquake-resistant, code-compliant buildings backed by multidisciplinary institutional strength.',
      historyQuote:
        '“Since 1965, we have delivered over 120 homes and commercial spaces quickly and on time. As promised.”',
      historyLineage: '1965 Beyoğlu İnşaat · Today AB Yapı',
      focusRegions: 'Core Service Neighborhoods (Fatih)',
      missionTitle: 'Our Mission',
      missionText:
        'To unite over 60 years of construction heritage with modern engineering standards, producing human-centered, structurally resilient projects that elevate urban living.',
      visionTitle: 'Our Vision',
      visionText:
        'To stand as a reliable, deeply rooted construction brand delivering high-quality, earthquake-resistant, and serene living spaces for property owners.',
      qualityTitle: 'Structural & Quality Assurance',
      qualityText:
        'Every project is engineered and built to first-class material and workmanship standards in full compliance with current seismic and building regulations.',
      qualityCheck: '100% Static Compliance with TBDY 2018 Earthquake Code',
      portfolioBadge: 'Over 60 Years of Building Heritage',
      portfolioTitle: 'Registered Reference Buildings Completed in Fatih',
      portfolioDesc:
        'Selected registered building addresses delivered since 1965 under the leadership of Emin and Faruk Ahmetbeyoğlu across Cerrahpaşa, Kocamustafapaşa, Silivrikapı, Aksaray, Haseki Sultan, Seyyid Ömer, and Sümbül Efendi.',
      portfolioCount: 'Residences & Shops',
      searchPlaceholder: 'Search street or neighborhood...',
      copySuccess: 'Copied',
      copyTitle: 'Click to copy address',
      noResults: 'No registered project address found matching your search.',
      portfolioNote:
        'All listed buildings were constructed and delivered under the heritage of Beyoğlu İnşaat, AB Yapı (Alpaslan Beyoğlu Yapı Ltd. Şti.), and the Ahmetbeyoğlu Family.',
      btnShowMap: 'Show Project Locations on Map',
      standardsBadge: 'Corporate Assurance & Transparency',
      standardsTitle: 'Construction Standards Backed by 3 Generations',
      standard1Title: 'C30+ Approved Concrete Class & Raft Foundation',
      standard1Text:
        'Production fully compliant with geotechnical surveys and static calculations using minimum C30 and higher concrete grades (C35, C40) with raft foundations under TBDY 2018.',
      standard2Title: 'On-Time Delivery Commitment',
      standard2Text:
        'Strict adherence to contracted handover schedules in notarized land-share agreements with transparent site progress tracking.',
      standard3Title: 'Transparent Property Ownership',
      standard3Text:
        'Fair, clear, and legally binding contract terms protecting flat owners under Law No. 6306.',
      btnContact: 'Contact Us for Urban Transformation & Project Consultation',
      sectorKicker: 'Multi-Sector Institutional Structure · Equity Strength',
      sectorTitle: 'Areas of Operation & Sectoral Investments',
      sectorDesc:
        'AB Yapı reinforces over 60 years of construction and urban transformation experience since 1965 with long-term investments in healthcare-optical retail and regional agriculture.',
      sectorAssuranceTitle: 'Multi-Sector Capital Structure & Financial Continuity',
      sectorAssuranceDesc:
        'Our balanced presence across construction, optical retail, and agriculture underpins equity independence, transparent contracting, and reliable on-time delivery across every building project.',
      sectorStat1Value: '60+ Years',
      sectorStat1Label: 'Construction Heritage Since 1965',
      sectorStat3Value: '3 Sectors',
      sectorStat3Label: 'Construction · Health · Agriculture',
      sectorItems: [
        {
          id: 'construction',
          index: '01',
          sector: 'Construction & Urban Transformation',
          title: 'AB Yapı — Urban Transformation & Contracting',
          location: 'Fatih · Istanbul',
          tenure: 'Since 1965 · 60+ Years',
          description:
            'Delivering earthquake-resistant residential and commercial buildings under Law No. 6306 through land-share development and turnkey contracting in full compliance with TBDY 2018.',
          image: constructionSectorImg,
          imageAlt: 'AB Yapı Fatih Istanbul urban transformation residential architecture',
        },
        {
          id: 'optical',
          index: '02',
          sector: 'Healthcare & Optical Retail',
          title: 'Optichouse Optical Store',
          location: 'Göktürk · Istanbul',
          tenure: '20+ Years of Sector Experience',
          description:
            'Combining over 20 years of optical sector experience at our Optichouse store in Göktürk, Istanbul, we deliver high service standards, clinical precision, and institutional continuity in optical retail.',
          image: optichouseSectorImg,
          imageAlt: 'Optichouse optical store architectural interior in Göktürk Istanbul',
          url: 'https://optichouse.com.tr',
          urlLabel: 'optichouse.com.tr',
        },
        {
          id: 'agriculture',
          index: '03',
          sector: 'Agriculture & Land Assets',
          title: 'Regional Agricultural Production Investments',
          location: 'Trabzon · Eastern Black Sea',
          tenure: 'Long-Term Equity Investment',
          description:
            'Through long-term sustainable agricultural production investments in the Eastern Black Sea region, we contribute to the real economy and strengthen our multi-sector capital structure.',
          image: agricultureSectorImg,
          imageAlt: 'Sustainable terraced agricultural production slopes in Trabzon Eastern Black Sea',
        },
      ],
    },
    ar: {
      badge: 'الملف المؤسسي · منذ عام 1965',
      title: 'أكثر من 60 عاماً من إرث الثقة',
      desc: 'من أوائل من طبّقوا نظام البناء بالشراكة في إسطنبول خلال الستينيات، بخبرة إنشائية تمتد لأكثر من 60 عاماً عبر ثلاثة أجيال من أحياء الفاتح التاريخية إلى مشاريع التحول الحضري الحديثة.',
      lineageLabel: 'AB Yapı هي إحدى شركات Beyoğlu İnşaat.',
      historyTitle: 'تاريخ شركتنا',
      historySub: 'من Beyoğlu İnşaat إلى AB Yapı · إرث 3 أجيال في البناء',
      historyP1:
        'تأسست مسيرتنا في قطاع البناء عام 1965 برؤية مؤسسنا أمين أحمد بك أوغلو تحت اسم Beyoğlu İnşaat، الذي شكّل لعقود رمزاً للثقة في المنطقة، وكان لها دور ريادي كواحدة من أوائل الشركات التي طبّقت نظام البناء بالشراكة في إسطنبول خلال الستينيات. وتحت قيادة ممثلي الجيل الثاني فاروق أحمد بك أوغلو وكبار العائلة، نفذنا عشرات المشاريع النوعية في الأحياء العريقة بمنطقة الفاتح في إسطنبول مثل لاليلي، كوجامصطفى باشا، سيليفريكابي، ساماتيا، ويديكولي.',
      historyP2:
        'وفق قراءة دقيقة لتحولات السوق، وسّعنا استثماراتنا طويلة الأمد نحو قطاعات استراتيجية مثل الصحة والبصريات والزراعة الإقليمية. واليوم، بقيادة الجيل الثالث، تواصل شركة Alpaslan Beyoğlu Yapı Ltd. Şti. (AB Yapı) تشييد مبانٍ حديثة مقاومة للزلازل وفق أعلى المعايير الهندسية.',
      historyQuote:
        '«منذ عام 1965، سلّمنا أكثر من 120 منزلاً ومكان عمل بسرعة وفي الموعد المحدد. كما وعدنا.»',
      historyLineage: '1965 Beyoğlu İnşaat · اليوم AB Yapı',
      focusRegions: 'أحياء الخدمة الرئيسية (الفاتح)',
      missionTitle: 'مهمتنا',
      missionText:
        'الجمع بين خبرة تتجاوز 60 عاماً ومعايير البناء الحديثة لتقديم مشاريع تتمحور حول الإنسان، وتضع السلامة الإنشائية في الصدارة، وترتقي بجودة الحياة.',
      visionTitle: 'رؤيتنا',
      visionText:
        'ترسيخ مكانة AB Yapı كعلامة إنشائية عريقة وموثوقة تبني مساحات معيشية عالية الجودة ومقاومة للزلازل ومستقرة لأصحاب الحقوق.',
      qualityTitle: 'ضمان الجودة والسلامة الإنشائية',
      qualityText:
        'تُنفذ جميع مشاريعنا وفق معايير الدرجة الأولى للمواد والتنفيذ وبامتثال كامل لأحدث لوائح الزلازل والبناء المعتمدة.',
      qualityCheck: 'امتثال إنشائي بنسبة 100% لكود الزلازل التركي TBDY 2018',
      portfolioBadge: 'أكثر من 60 عاماً من الإرث العمراني',
      portfolioTitle: 'مشاريعنا المرجعية المسجلة والمنجزة في الفاتح',
      portfolioDesc:
        'نماذج من العناوين المسجلة للمباني المنجزة منذ عام 1965 تحت قيادة أمين وفاروق أحمد بك أوغلو في أحياء الفاتح بإسطنبول (جراح باشا، كوجامصطفى باشا، سيليفريكابي، أكساراي، هاسكي سلطان، سيد عمر، سنبل أفندي).',
      portfolioCount: 'وحدة سكنية وتجارية',
      searchPlaceholder: 'ابحث باسم الشارع أو الحي...',
      copySuccess: 'تم النسخ',
      copyTitle: 'انقر لنسخ العنوان',
      noResults: 'لم يتم العثور على عنوان مشروع مسجل يطابق معايير البحث.',
      portfolioNote:
        'تم تشييد وتسليم جميع المباني المدرجة بإرث Beyoğlu İnşaat وضمان شركة AB Yapı (Alpaslan Beyoğlu Yapı Ltd. Şti.) وعائلة أحمد بك أوغلو.',
      btnShowMap: 'عرض مواقع المشاريع على الخريطة',
      standardsBadge: 'الشفافية والضمان المؤسسي',
      standardsTitle: 'معايير البناء لدينا بخبرة 3 أجيال',
      standard1Title: 'خرسانة C30+ المعتمدة وأساسات الحصيرة',
      standard1Text:
        'تنفيذ مطابق بالكامل لتقارير فحص التربة والحسابات الإنشائية بخرسانة جاهزة لا تقل عن C30 وما فوق (C35، C40) وأساسات حصيرة وفق معيار TBDY 2018.',
      standard2Title: 'الالتزام بالتسليم في الموعد المحدد',
      standard2Text:
        'الالتزام التام بالجدول الزمني الموثق في عقود البناء الرسمية مع نموذج متابعة شفاف لمراحل الموقع.',
      standard3Title: 'شفافية كاملة في حقوق المالكين',
      standard3Text:
        'شروط تعاقدية عادلة وواضحة ومحمية قانونياً لمالكي الشقق بموجب القانون رقم 6306.',
      btnContact: 'تواصل معنا لاستشارة التحول الحضري والمشاريع',
      sectorKicker: 'هيكل مؤسسي متعدد القطاعات · متانة رأس المال',
      sectorTitle: 'مجالات نشاطنا والاستثمارات القطاعية',
      sectorDesc:
        'تعزز شركة AB Yapı خبرتها الإنشائية الممتدة لأكثر من 60 عاماً منذ 1965 عبر استثمارات طويلة الأمد في قطاع الصحة والبصريات والإنتاج الزراعي الإقليمي.',
      sectorAssuranceTitle: 'تنوع رأس المال والاستمرارية المالية',
      sectorAssuranceDesc:
        'يشكل حضورنا المتوازن في قطاعات البناء والبصريات والزراعة ركيزة أساسية للاستقلال المالي، والشفافية التعاقدية، والالتزام بالتسليم في المواعيد المحددة.',
      sectorStat1Value: '+60 عاماً',
      sectorStat1Label: 'خبرة إنشائية منذ 1965',
      sectorStat3Value: '3 قطاعات',
      sectorStat3Label: 'البناء · الصحة · الزراعة',
      sectorItems: [
        {
          id: 'construction',
          index: '01',
          sector: 'البناء والتحول الحضري',
          title: 'AB Yapı — التحول الحضري والمقاولات',
          location: 'الفاتح · إسطنبول',
          tenure: 'منذ 1965 · +60 عاماً',
          description:
            'تنفيذ مشاريع التحول الحضري والبناء بنظام الشراكة والمقاولات تسليم المفتاح وفق القانون رقم 6306 ومعايير الزلازل TBDY 2018.',
          image: constructionSectorImg,
          imageAlt: 'مشاريع البناء والتحول الحضري لشركة AB Yapı في الفاتح إسطنبول',
        },
        {
          id: 'optical',
          index: '02',
          sector: 'الصحة وتجارة البصريات',
          title: 'متجر أوبتيك هاوس (Optichouse) للبصريات',
          location: 'غوكتورك · إسطنبول',
          tenure: '+20 عاماً من الخبرة القطاعية',
          description:
            'بخبرة تتجاوز 20 عاماً في قطاع البصريات عبر متجر أوبتيك هاوس (Optichouse) في غوكتورك بإسطنبول، نقدم أعلى معايير الخدمة والدقة والاستمرارية المؤسسية في مجال العناية بالبصر.',
          image: optichouseSectorImg,
          imageAlt: 'التصميم الداخلي لمتجر أوبتيك هاوس للبصريات في غوكتورك إسطنبول',
          url: 'https://optichouse.com.tr',
          urlLabel: 'optichouse.com.tr',
        },
        {
          id: 'agriculture',
          index: '03',
          sector: 'الزراعة والاستثمارات الزراعية',
          title: 'استثمارات الإنتاج الزراعي الإقليمي',
          location: 'طرابزون · شرق البحر الأسود',
          tenure: 'استثمار مؤسسي طويل الأمد',
          description:
            'من خلال استثماراتنا الزراعية المستدامة طويلة الأجل في منطقة شرق البحر الأسود، نساهم في الاقتصاد الحقيقي ونعزز متانة هيكلنا الرأسمالي متعدد القطاعات.',
          image: agricultureSectorImg,
          imageAlt: 'أراضي الإنتاج الزراعي المستدام في طرابزون شرق البحر الأسود',
        },
      ],
    },
  };

  const activeTrans = pageTranslations[language] || pageTranslations['tr'];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-12">
      {/* Corporate Header Banner */}
      <div className="bg-[#1A1C1E] text-stone-100 p-8 md:p-12 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8 border border-stone-800">
        <div className="space-y-3 max-w-2xl">
          <div className="text-xs font-medium text-amber-500">
            {activeTrans.badge}
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-outfit tracking-tight text-white">
            {activeTrans.title}
          </h1>
          <p className="text-stone-300 text-sm md:text-base leading-relaxed">
            {activeTrans.desc}
          </p>
        </div>

        <div className="bg-stone-900/90 p-6 rounded-xl border border-stone-800 text-center shrink-0 space-y-2">
          <Logo variant="light" size="lg" logoUrl={companyInfo.logoUrl} />
          <div className="text-[11px] text-stone-400 font-medium tracking-wide pt-1">
            {companyInfo.fullName}
          </div>
          <div className="text-[11px] text-amber-400 font-medium">
            {activeTrans.lineageLabel}
          </div>
        </div>
      </div>

      {/* Main History & Mission/Vision Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Corporate History */}
        <div className="lg:col-span-7 bg-white p-8 md:p-10 rounded-2xl border border-stone-200 space-y-6">
          <div className="border-b border-stone-200 pb-5 space-y-1">
            <span className="text-xs font-medium text-teal-800">
              {activeTrans.historySub}
            </span>
            <h2 className="text-2xl md:text-3xl font-bold text-stone-950 font-outfit tracking-tight">
              {activeTrans.historyTitle}
            </h2>
          </div>

          <div className="space-y-4 text-stone-700 text-sm md:text-base leading-relaxed">
            <p>{activeTrans.historyP1}</p>
            <p>{activeTrans.historyP2}</p>

            <blockquote className="p-5 bg-[#F7F5F0] text-stone-800 rounded-xl border border-stone-200 space-y-2">
              <p className="text-sm italic font-medium leading-relaxed">
                {activeTrans.historyQuote}
              </p>
              <footer className="text-xs font-mono text-amber-700 font-semibold tabular-nums">
                {activeTrans.historyLineage}
              </footer>
            </blockquote>
          </div>

          {/* Focus Neighborhoods as Unboxed Clean Text */}
          <div className="pt-3 border-t border-stone-200 space-y-1.5">
            <div className="text-xs font-semibold text-stone-500">
              {activeTrans.focusRegions}
            </div>
            <p className="text-xs text-stone-700 leading-relaxed">
              Laleli · Kocamustafapaşa · Silivrikapı · Samatya · Yedikule · Cerrahpaşa · Aksaray · Haseki Sultan · Seyyid Ömer · Sümbül Efendi
            </p>
          </div>
        </div>

        {/* Right Column: Mission, Vision & Quality Assurance */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white p-7 rounded-2xl border border-stone-200 space-y-2.5">
            <span className="text-xs font-mono text-stone-400 tabular-nums">01</span>
            <h3 className="text-lg font-bold text-stone-950 font-outfit">
              {activeTrans.missionTitle}
            </h3>
            <p className="text-stone-600 text-sm leading-relaxed">
              {activeTrans.missionText}
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-stone-200 space-y-2.5">
            <span className="text-xs font-mono text-stone-400 tabular-nums">02</span>
            <h3 className="text-lg font-bold text-stone-950 font-outfit">
              {activeTrans.visionTitle}
            </h3>
            <p className="text-stone-600 text-sm leading-relaxed">
              {activeTrans.visionText}
            </p>
          </div>

          <div className="bg-[#1A1C1E] text-stone-100 p-7 rounded-2xl border border-stone-800 space-y-3">
            <h3 className="text-base md:text-lg font-bold text-white font-outfit">
              {activeTrans.qualityTitle}
            </h3>
            <p className="text-stone-300 text-xs md:text-sm leading-relaxed">
              {activeTrans.qualityText}
            </p>
            <div className="pt-1 flex items-center gap-2 text-xs font-medium text-amber-400">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{activeTrans.qualityCheck}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Areas of Operation & Sectoral Investments (3-Column Institutional Showcase) */}
      <section
        aria-labelledby="sectoral-investments-heading"
        className="space-y-8"
      >
        <Reveal duration={600} yOffset={24}>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-stone-200 pb-5">
            <div className="space-y-1.5 max-w-2xl">
              <span className="text-xs font-medium text-teal-800">
                {activeTrans.sectorKicker}
              </span>
              <h2
                id="sectoral-investments-heading"
                className="text-2xl md:text-3xl font-bold text-stone-950 font-outfit tracking-tight"
              >
                {activeTrans.sectorTitle}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-stone-600 max-w-xl leading-relaxed">
              {activeTrans.sectorDesc}
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {activeTrans.sectorItems.map((item, idx) => {
            const hasError = !!sectorImgErrors[item.id];
            const cardUrl = 'url' in item ? item.url : undefined;
            const cardUrlLabel = 'urlLabel' in item ? item.urlLabel : undefined;
            const FallbackIcon =
              item.id === 'construction'
                ? Building2
                : item.id === 'optical'
                ? Eye
                : Sprout;

            const cardInner = (
              <>
                {/* Editorial 4:3 Sector Photography */}
                <div className="relative aspect-4/3 bg-stone-900 overflow-hidden border-b border-stone-200">
                  {!hasError ? (
                    <>
                      <img
                        src={item.image}
                        alt={item.imageAlt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setSectorImgErrors((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover object-center card-image-zoom"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent pointer-events-none"
                      />
                      <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2 text-xs text-stone-100">
                        <span className="font-mono text-amber-400 font-semibold tabular-nums">
                          {item.index} · {item.location}
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-stone-900 to-stone-800 text-stone-200 space-y-2">
                      <FallbackIcon className="w-8 h-8 text-amber-500" aria-hidden="true" />
                      <span className="text-xs font-mono text-amber-400 tabular-nums">
                        {item.index} · {item.location}
                      </span>
                      <span className="text-sm font-semibold">{item.title}</span>
                    </div>
                  )}
                </div>

                {/* Clean Institutional Prose */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-stone-500 font-medium">
                      <span className="text-teal-800 font-semibold">{item.sector}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{item.tenure}</span>
                    </div>

                    <h3 className="text-lg md:text-xl font-bold text-stone-950 group-hover:text-teal-900 transition-colors font-outfit leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2 text-xs text-stone-700 font-medium">
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0" aria-hidden="true" />
                      <span>{item.location}</span>
                    </span>
                    {cardUrl && cardUrlLabel && (
                      <span className="inline-flex items-center gap-1 text-teal-800 group-hover:text-amber-700 font-semibold transition-colors whitespace-nowrap shrink-0">
                        <span>{cardUrlLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </span>
                    )}
                  </div>
                </div>
              </>
            );

            return (
              <Reveal
                key={item.id}
                as="article"
                delay={idx * 90}
                duration={600}
                yOffset={26}
                className="h-full"
              >
                {cardUrl ? (
                  <a
                    href={cardUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-full bg-white rounded-2xl border border-stone-200 hover:border-stone-400 overflow-hidden flex flex-col justify-between group press-feedback focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-800"
                  >
                    {cardInner}
                  </a>
                ) : (
                  <div className="h-full bg-white rounded-2xl border border-stone-200 overflow-hidden flex flex-col justify-between group">
                    {cardInner}
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>

        {/* Institutional Equity & Multi-Sector Continuity Strip */}
        <Reveal duration={600} yOffset={22}>
          <div className="bg-[#1A1C1E] text-stone-100 rounded-2xl border border-stone-800 p-6 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-medium text-amber-500">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{activeTrans.sectorAssuranceTitle}</span>
              </div>
              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                {activeTrans.sectorAssuranceDesc}
              </p>
            </div>

            <div className="grid grid-cols-2 divide-x divide-stone-800 border-t lg:border-t-0 lg:border-l border-stone-800 pt-4 lg:pt-0 lg:pl-6 shrink-0">
              <div className="pr-4 sm:pr-6">
                <div className="text-lg sm:text-xl font-bold font-outfit text-white tabular-nums">
                  {activeTrans.sectorStat1Value}
                </div>
                <div className="text-[11px] text-stone-400 mt-0.5">
                  {activeTrans.sectorStat1Label}
                </div>
              </div>
              <div className="pl-4 sm:pl-6">
                <div className="text-lg sm:text-xl font-bold font-outfit text-white tabular-nums">
                  {activeTrans.sectorStat3Value}
                </div>
                <div className="text-[11px] text-stone-400 mt-0.5">
                  {activeTrans.sectorStat3Label}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Registered Fatih Reference Buildings (Unified Stone / Obsidian Architecture) */}
      <section
        aria-labelledby="registered-buildings-heading"
        className="bg-white p-8 md:p-10 rounded-2xl border border-stone-200 space-y-8"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-stone-200 pb-6">
          <div className="space-y-1.5 max-w-2xl">
            <span className="text-xs font-medium text-teal-800">
              {activeTrans.portfolioBadge}
            </span>
            <h2
              id="registered-buildings-heading"
              className="text-2xl md:text-3xl font-bold text-stone-950 font-outfit tracking-tight"
            >
              {activeTrans.portfolioTitle}
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              {activeTrans.portfolioDesc}
            </p>
          </div>

          <div className="bg-[#1A1C1E] text-white px-5 py-4 rounded-xl text-center shrink-0 border border-stone-800">
            <div className="text-2xl md:text-3xl font-bold text-amber-400 font-outfit tabular-nums">
              120+
            </div>
            <div className="text-[11px] font-medium text-stone-400 mt-0.5">
              {activeTrans.portfolioCount}
            </div>
          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
            {neighborhoods.map((nh) => (
              <button
                key={nh}
                onClick={() => setSelectedNeighborhood(nh)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedNeighborhood === nh
                    ? 'bg-[#1A1C1E] text-white'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200 hover:text-stone-950'
                }`}
              >
                {nh === 'Tümü' ? (language === 'tr' ? 'Tümü' : language === 'ar' ? 'الكل' : 'All') : nh}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              placeholder={activeTrans.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-[#F7F5F0] border border-stone-300 rounded-lg text-xs text-stone-900 placeholder:text-stone-400 focus:outline-hidden focus:border-teal-800 font-medium"
            />
          </div>
        </div>

        {/* Interactive Address Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {filteredProjects.map((proj) => (
            <button
              key={proj.id}
              type="button"
              onClick={() => handleCopyAddress(proj)}
              className="text-left bg-[#F7F5F0] hover:bg-white border border-stone-200 hover:border-stone-400 rounded-xl p-3.5 transition-colors cursor-pointer group flex items-start gap-2.5 press-feedback"
              title={activeTrans.copyTitle}
            >
              <div className="w-7 h-7 rounded-lg bg-stone-200/70 text-amber-700 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#1A1C1E] group-hover:text-amber-400 transition-colors">
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
              <div className="flex-1 min-w-0 space-y-0.5">
                <p className="text-xs font-semibold text-stone-900 group-hover:text-teal-900 leading-snug break-words">
                  {proj.address}
                </p>
                <div className="text-[11px] text-stone-500 font-medium">
                  {proj.neighborhood} · {proj.district}
                </div>
              </div>
              {copiedId === proj.id && (
                <span className="text-[10px] bg-teal-800 text-white px-2 py-0.5 rounded font-semibold shrink-0">
                  {activeTrans.copySuccess}
                </span>
              )}
            </button>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-10 bg-[#F7F5F0] rounded-xl border border-stone-200 text-stone-500 text-xs">
            {activeTrans.noResults}
          </div>
        )}

        <div className="pt-4 border-t border-stone-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone-600">
          <span>{activeTrans.portfolioNote}</span>
          <button
            onClick={() => {
              setActiveTab('map');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-teal-800 hover:text-teal-700 font-semibold inline-flex items-center gap-1.5 self-end sm:self-auto cursor-pointer whitespace-nowrap shrink-0"
          >
            <MapPin className="w-4 h-4 text-amber-600" aria-hidden="true" />
            <span>{activeTrans.btnShowMap}</span>
          </button>
        </div>
      </section>

      {/* Core Engineering & Work Principles */}
      <div className="bg-[#1A1C1E] text-stone-100 p-8 md:p-12 rounded-2xl border border-stone-800 space-y-8">
        <div className="max-w-xl space-y-1.5">
          <span className="text-xs font-medium text-amber-500">
            {activeTrans.standardsBadge}
          </span>
          <h2 className="text-2xl md:text-3xl font-bold font-outfit text-white tracking-tight">
            {activeTrans.standardsTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-stone-900 p-6 rounded-xl border border-stone-800 space-y-2">
            <span className="text-xs font-mono text-stone-400 tabular-nums">01</span>
            <h3 className="font-bold text-base text-white font-outfit">{activeTrans.standard1Title}</h3>
            <p className="text-xs text-stone-300 leading-relaxed">
              {activeTrans.standard1Text}
            </p>
          </div>

          <div className="bg-stone-900 p-6 rounded-xl border border-stone-800 space-y-2">
            <span className="text-xs font-mono text-stone-400 tabular-nums">02</span>
            <h3 className="font-bold text-base text-white font-outfit">{activeTrans.standard2Title}</h3>
            <p className="text-xs text-stone-300 leading-relaxed">
              {activeTrans.standard2Text}
            </p>
          </div>

          <div className="bg-stone-900 p-6 rounded-xl border border-stone-800 space-y-2">
            <span className="text-xs font-mono text-stone-400 tabular-nums">03</span>
            <h3 className="font-bold text-base text-white font-outfit">{activeTrans.standard3Title}</h3>
            <p className="text-xs text-stone-300 leading-relaxed">
              {activeTrans.standard3Text}
            </p>
          </div>
        </div>

        <div className="pt-2">
          <button
            onClick={() => {
              setActiveTab('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="bg-amber-600 hover:bg-amber-500 text-white font-semibold px-6 py-3 rounded-lg transition-colors text-xs md:text-sm inline-flex items-center gap-2 cursor-pointer press-feedback"
          >
            <span>{activeTrans.btnContact}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
