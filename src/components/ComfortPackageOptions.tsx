import React from 'react';
import {
  CheckCircle2,
  Flame,
  Wind,
  Filter,
  Bath,
  Droplets,
  Fan,
  Lock,
  Smartphone,
  Zap,
  Layers,
  Info,
  HeartHandshake,
} from 'lucide-react';

export const ComfortPackageOptions: React.FC = () => {
  const options = [
    {
      icon: Zap,
      title: 'Tam Otomatik Devreye Giren Bina Jeneratörü',
      category: 'Kesintisiz Enerji',
      description:
        'Elektrik kesintilerinde otomatik devreye girerek asansör, hidrofor su motorları, bina ortak alanları ve acil aydınlatmaları kesintisiz besleyen sessiz kabinli jeneratör sistemi.',
    },
    {
      icon: Layers,
      title: 'Çizilmez ve Isıya Dayanıklı Porselen Mutfak Tezgahı',
      category: 'Mutfak Mimarisi',
      description:
        'Yüksek sıcaklığa, lekelere ve çizilmelere karşı maksimum dirençli, gözeneksiz hijyenik yapısıyla mutfaklara uzun ömürlü zarafet katan birinci sınıf porselen tezgah.',
    },
    {
      icon: Flame,
      title: 'Sulu Yerden Isıtma Sistemi',
      category: 'Isıtma ve Konfor',
      description:
        'Zemin altı homojen ısı dağılımı sağlayan, radyatör kalabalığını ortadan kaldırarak estetik ve yüksek yakıt tasarrufu sunan sistem.',
    },
    {
      icon: Wind,
      title: 'Salona 1 Adet Sessiz A++ Inverter Klima',
      category: 'İklimlendirme',
      description:
        'Salonda dört mevsim ideal iklimlendirme sağlayan, düşük ses seviyeli ve minimum elektrik tüketen A++ inverter iklimlendirme ünitesi.',
    },
    {
      icon: Filter,
      title: 'Bina Girişine Merkezi Su Arıtma Sistemi',
      category: 'Su Sağlığı',
      description:
        'Tüm binaya giren şebeke suyunu kireçten, tortudan ve klor kokusundan arındırarak tesisatınızı ve sağlığınızı koruyan filtreleme sistemi.',
    },
    {
      icon: Bath,
      title: '38°C Sıcaklık Sabitleyicili Emniyetli Duş Bataryası',
      category: 'Banyo Armatürleri',
      description:
        'Sudaki ani sıcaklık değişimlerini ve haşlanma riskini önleyen, sabit 38°C emniyet kilitli termostatik batarya teknolojisi.',
    },
    {
      icon: Droplets,
      title: 'Paslanmaz Çelik Uzun Duş Süzgeci ve Koku Engelleyici',
      category: 'Banyo Tesisatı',
      description:
        'Hızlı su tahliyesi sağlayan paslanmaz çelik zemin süzgeci ve banyo giderlerinden kötü koku ile haşere geçişini önleyen özel vana.',
    },
    {
      icon: Fan,
      title: 'Nem Sensörlü Otomatik Çalışan Sessiz Banyo Fanı',
      category: 'Havalandırma',
      description:
        'Banyodaki nem ve buhar seviyesini sensörle otomatik algılayıp devreye girerek rutubet ve küf oluşumunu engelleyen havalandırma sistemi.',
    },
    {
      icon: Droplets,
      title: 'Temassız Fotoselli Banyo ve Lavabo Muslukları',
      category: 'Hijyen ve Tasarruf',
      description:
        'Dokunmadan çalışan, yüksek hijyen sunan ve gereksiz su kullanımını önleyerek %50\'ye varan su tasarrufu sağlayan fotoselli sistem.',
    },
    {
      icon: Lock,
      title: 'Parmak İzli ve Şifreli Akıllı Çelik Kapı Kilidi',
      category: 'Giriş Güvenliği',
      description:
        'Anahtar taşıma zorunluluğunu ortadan kaldıran; parmak izi okuma, şifre paneli ve mobil uygulama üzerinden kontrol imkanı sunan motorlu kilit.',
    },
    {
      icon: Smartphone,
      title: 'Mobil Entegre Akıllı Ev ve Uzak Vanalı Kontrol Sistemi',
      category: 'Akıllı Otomasyon',
      description:
        'Evde olmasanız bile su vanasını ve kritik tesisatı cep telefonunuzdan uzaktan kapatma güvencesi sunan akıllı ev otomasyonu.',
    },
  ];

  return (
    <section className="bg-[#111315] text-white rounded-2xl p-6 md:p-10 border border-stone-800 space-y-8">
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-semibold text-amber-400">
          AB Yapı Konfor Paketi Opsiyonları
        </p>
        <h2 className="text-2xl md:text-3xl font-bold font-outfit tracking-tight text-white">
          Hak Sahiplerimize Özel Opsiyonel Konfor ve Donanım Çözümleri
        </h2>
        <p className="text-xs md:text-sm text-stone-300 leading-relaxed">
          Kentsel dönüşüm sürecinde standart inşaat teslimimize ek olarak, yeni yaşam alanında daha yüksek konfor ve kullanım kolaylığı tercih eden hak sahiplerimize sunduğumuz opsiyonel donanımlar.
        </p>
      </div>

      {/* Contractual Disclosure Box */}
      <div className="bg-stone-900/70 p-4 md:p-5 rounded-xl border border-stone-800 text-xs text-stone-300 space-y-3">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-amber-500/15 rounded-lg text-amber-400 shrink-0 mt-0.5">
            <Info className="w-4 h-4" />
          </div>
          <div className="space-y-1">
            <strong className="text-white text-xs font-semibold block">
              Paket ve Sözleşme Bilgilendirmesi
            </strong>
            <p className="leading-relaxed text-xs text-stone-300">
              Aşağıda yer alan konfor donanımları hak sahiplerimize <strong className="text-white font-semibold">opsiyonel Konfor Paketi</strong> kapsamında sunulmaktadır. Proje sözleşmesinde hak sahiplerinin talebi doğrultusunda daire veya bina bazında dahil edilebilir.
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-stone-800 flex items-center gap-3 text-amber-300 text-xs font-medium">
          <HeartHandshake className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong className="text-white font-semibold">Ödeme Kolaylığı:</strong> Tercih edeceğiniz konfor paketi farklarında sözleşme kapsamında uygun taksit ve ödeme planları sağlanmaktadır.
          </span>
        </div>
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {options.map((opt, idx) => {
          const IconComponent = opt.icon;
          return (
            <div
              key={idx}
              className="bg-stone-900/60 p-5 rounded-xl border border-stone-800 hover:border-amber-500/40 transition-colors space-y-3 group flex flex-col justify-between"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20 group-hover:bg-amber-500 group-hover:text-[#111315] transition-colors">
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-medium text-stone-400">
                    {opt.category}
                  </span>
                </div>

                <div className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                  <h3 className="font-bold text-sm text-white leading-snug font-outfit">
                    {opt.title}
                  </h3>
                </div>

                <p className="text-xs text-stone-300 leading-relaxed">
                  {opt.description}
                </p>
              </div>

              <div className="pt-2.5 border-t border-stone-800/80 flex justify-between items-center text-[11px] text-amber-400/90 font-medium">
                <span>Opsiyonel Donanım</span>
                <span className="text-stone-400">AB Yapı Güvencesiyle</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
