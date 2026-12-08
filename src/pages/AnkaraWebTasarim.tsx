import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SEO } from '../components/SEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { VerticalLine, HorizontalLine } from '../components/Decorations';
import { breadcrumbSchema, faqSchema, graph, serviceSchema } from '../data/schema';
import { caseStudiesData } from '../data/caseStudies';

/** Web tasarım etiketli vakalar — referans bölümü veriden beslenir, elle yazılmaz. */
const webProjects = caseStudiesData.filter((study) =>
  study.tags.some((tag) => tag.toLowerCase().includes('web'))
);

/**
 * Fiyat aralıkları, sitedeki "Ankara web site fiyatları 2026" yazısıyla aynı
 * kaynaktır. Rakamlar değişirse iki yeri birlikte güncelleyin.
 */
const PRICE_POST = '/blog/ankara-web-site-fiyatlari-2026-kurumsal-e-ticaret-ve-ozel-yazilim-maliyetleri';
const prices = [
  ['Kurumsal tanıtım sitesi', '15.000 – 35.000 TL', '5–10 sayfa, mobil uyumlu, temel SEO altyapısı ve kurumsal kimliğe uygun tasarım.'],
  ['Özel tasarım / gelişmiş web projesi', '40.000 – 90.000 TL+', 'Özel arayüz, yüksek performans, ölçeklenebilir mimari ve ileri seviye teknik SEO.'],
  ['E-ticaret ve kapsamlı platform', '50.000 – 120.000 TL+', 'Sanal POS, ürün ve stok yönetimi, kargo entegrasyonları ve kampanya altyapısı.']
];

const steps = [
  ['Keşif', 'Hedeflerinizi, hedef kitlenizi, rakiplerinizi ve mevcut sitenizin verilerini inceleriz. Hangi aramalarda görünmek istediğinizi baştan belirleriz.'],
  ['Site haritası ve içerik', 'Ziyaretçinin karar vermek için ihtiyaç duyduğu sayfaları ve metinleri planlarız. Tasarım, yer tutucu metne değil gerçek içeriğe göre yapılır.'],
  ['Tasarım', 'Marka kimliğinize uygun arayüzü önce mobil için tasarlar, onayınıza sunarız.'],
  ['Geliştirme ve teknik SEO', 'Hız, başlık hiyerarşisi, yapılandırılmış veri, kalıcı URL yapısı ve taranabilirlik geliştirme sırasında kurulur; sonradan yamanmaz.'],
  ['Yayın ve ölçüm', 'Search Console, analitik ve form/telefon dönüşüm takibi yayından önce hazır olur. İlk aydan itibaren hangi sayfanın talep ürettiğini görürsünüz.']
];

const districts = ['Çankaya', 'Yenimahalle', 'Batıkent', 'Eryaman', 'Elvankent', 'Etimesgut', 'Keçiören', 'Altındağ', 'Balgat', 'Ostim', 'İvedik OSB', 'Siteler'];

const services = [
  ['Kurumsal Web Tasarım', 'Marka hikâyenizi, hizmetlerinizi ve uzmanlığınızı açık biçimde anlatan; güven oluşturan, hızlı ve mobil uyumlu kurumsal web siteleri tasarlarız.'],
  ['E-ticaret ve Ürün Deneyimi', 'Ürün keşfini, kategori yapısını, içerik akışını ve satın alma deneyimini hem kullanıcı hem operasyon ihtiyaçlarına göre planlarız.'],
  ['SEO Uyumlu Altyapı', 'Başlık yapısı, sayfa hızı, mobil deneyim, görsel optimizasyonu ve taranabilir içerik mimarisini geliştirme sürecinin başından itibaren kurarız.'],
  ['Dönüşüm Optimizasyonu', 'Ziyaretçilerin doğru bilgiye ulaşmasını ve telefon, form ya da WhatsApp üzerinden kolayca iletişime geçmesini sağlayan net kullanıcı akışları oluştururuz.']
];

const faqs = [
  ['Ankara’da kurumsal web sitesi fiyatları ne kadar?', '5–10 sayfalık kurumsal tanıtım siteleri ortalama 15.000 – 35.000 TL aralığından başlar. Özel tasarım ve gelişmiş projeler 40.000 – 90.000 TL+, e-ticaret siteleri ise 50.000 – 120.000 TL+ bandındadır. Net fiyat; sayfa sayısı, içerik, entegrasyonlar ve SEO kapsamına göre teklifte belirlenir.'],
  ['Ankara’nın hangi semtlerindeki işletmelerle çalışıyorsunuz?', 'Çankaya, Yenimahalle, Batıkent, Eryaman, Elvankent, Etimesgut, Keçiören, Altındağ ve Balgat başta olmak üzere Ankara’nın tamamındaki işletmelerle çalışıyoruz. Siteler, OSTİM ve İvedik OSB’deki üreticiler için sektöre özel sayfalarımız da var.'],
  ['Ankara web tasarım projesi nasıl başlar?', 'İş hedeflerinizi, hedef kitlenizi, rakiplerinizi ve mevcut dijital varlıklarınızı değerlendiririz. Ardından sayfa yapısı, içerik ihtiyaçları, tasarım dili ve teknik kapsam için net bir proje planı çıkarırız.'],
  ['Web sitesinin SEO uyumlu olması ne anlama gelir?', 'Hız, mobil uyumluluk, sayfa hiyerarşisi, semantik içerik, görsel optimizasyonu ve taranabilir teknik altyapının arama motorları ile kullanıcı deneyimi için doğru kurgulanmasıdır.'],
  ['Web tasarım ile SEO neden birlikte düşünülmeli?', 'Site yayınlandıktan sonra teknik hataları ve içerik eksiklerini gidermek maliyetli olabilir. SEO gereksinimlerini tasarım sürecine dahil etmek, görünürlük ve performans için daha güçlü bir başlangıç sağlar.'],
  ['Ankara’daki işletmeler için yerel web tasarımın avantajı nedir?', 'Yerel pazarın dilini, hizmet bölgelerini ve müşteri beklentilerini yansıtan sayfalar; ilgili aramalarda daha anlaşılır bir deneyim ve daha nitelikli iletişim talebi oluşturabilir.']
];

const crumbs = [
  { name: 'Ana Sayfa', path: '/' },
  { name: 'Ankara Web Tasarım', path: '/ankara-web-tasarim' }
];

const schema = graph(
  serviceSchema({
    name: 'Ankara Web Tasarım Hizmeti',
    description:
      'Ankara işletmeleri için SEO uyumlu, hızlı ve dönüşüm odaklı web tasarım ve geliştirme hizmeti.',
    path: '/ankara-web-tasarim',
    serviceType: 'Web Tasarım ve Geliştirme',
    offers: services.map(([title]) => title)
  }),
  faqSchema(faqs.map(([question, answer]) => ({ question, answer }))),
  breadcrumbSchema(crumbs)
);

export default function AnkaraWebTasarim() {
  return <>
    <SEO
      title="Ankara Web Tasarım | Kurumsal Site ve 2026 Fiyatları | KAPTAN"
      description="Ankara web tasarım: SEO uyumlu, hızlı kurumsal web siteleri ve e-ticaret. 2026 fiyat aralıkları, 5 adımlı süreç ve referans projeler. Ücretsiz teklif alın."
      url="/ankara-web-tasarim"
      schema={schema}
    />
    <main className="pt-32 pb-24 bg-bg relative min-h-screen"><VerticalLine /><div className="max-w-7xl mx-auto px-6"><HorizontalLine />
      <Breadcrumbs items={crumbs} />
      <p className="text-gold font-mono text-sm mb-4 uppercase tracking-wider">Ankara Web Tasarım</p>
      <h1 className="text-4xl md:text-6xl font-display font-semibold max-w-4xl mb-8">Markanızı anlatan, müşteriyi harekete geçiren web siteleri.</h1>
      <div className="max-w-3xl text-muted text-lg leading-relaxed space-y-5 mb-10"><p>Ankara web tasarım hizmetimizde estetik ile iş hedeflerini birlikte ele alırız. Web siteniz, dijital kartvizitten öte; hedef kitlenizin sizi tanıdığı, hizmetlerinizi karşılaştırdığı ve iletişim kurmaya karar verdiği güçlü bir satış noktasıdır.</p><p>Kurumsal web sitesi, e-ticaret deneyimi veya özel dijital platform ihtiyacınız için; marka kimliğinize uygun, hızlı, güvenli ve SEO uyumlu bir temel oluştururuz.</p></div>
      <Link to="/iletisim" className="inline-flex items-center px-6 py-3 rounded-full bg-gold text-bg font-medium hover:bg-gold-light transition-colors">Web tasarım teklifi alın <ArrowUpRight className="w-5 h-5 ml-2" /></Link>
      <section className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-6">{services.map(([title, text], index) => <article key={title} className="bg-surface p-8 rounded-2xl border border-white/5"><span className="text-gold font-mono text-xs">0{index + 1}</span><h2 className="text-2xl font-display font-semibold mt-4 mb-3">{title}</h2><p className="text-muted leading-relaxed">{text}</p></article>)}</section>
      {/*
        Bu sayfa bölgesel sorguları karşılar: Ankara'da kim için, hangi semtte.
        Tasarım ve geliştirme sürecinin ayrıntısı /hizmetler/web-tasarim
        sayfasında anlatılır; buradaki "Süreç" bölümü yalnızca kısa bir özettir.
        "Ankara web tasarım" aramalarının hedef sayfası BU sayfadır: blogdaki
        kurumsal-web-tasarim-ankara-ajans yazısı noindex'tir ve buraya bağlanır.
      */}
      <section className="mt-24 max-w-4xl">
        <p className="text-gold font-mono text-sm mb-4 uppercase tracking-wider">Kimlerle çalışıyoruz</p>
        <h2 className="text-3xl md:text-4xl font-display font-semibold mb-8">Ankara’da her bölgenin kendi ticari dili var.</h2>
        <div className="space-y-5 text-muted text-lg leading-relaxed">
          <p>Aynı web tasarım yaklaşımı Ankara’nın her semtinde işe yaramaz. Siteler’deki bir mobilya üreticisinin ihtiyacı ürün sunumu ve görsel kaliteyken, OSTİM’deki bir imalatçının ihtiyacı teknik veri ve teklif akışıdır. Çankaya’daki bir danışmanlık ofisi ise güven ve uzmanlık kanıtı arar.</p>
          <p>Bu yüzden bölge ve sektör bazlı ayrı sayfalar hazırlıyoruz. Projenize en yakın başlıktan devam edebilirsiniz:</p>
          <ul className="space-y-3 pt-2">
            <li className="flex items-start">
              <CheckCircle2 className="w-5 h-5 text-gold mr-3 shrink-0 mt-1" />
              <span><Link to="/siteler" className="text-gold hover:text-white transition-colors">Siteler</Link> — mobilya, ahşap ve imalat: ürün odaklı dijital vitrin</span>
            </li>
            <li className="flex items-start">
              <CheckCircle2 className="w-5 h-5 text-gold mr-3 shrink-0 mt-1" />
              <span><Link to="/ostim-ivedik" className="text-gold hover:text-white transition-colors">OSTİM &amp; İvedik OSB</Link> — B2B sanayi: teknik katalog ve ihracat altyapısı</span>
            </li>
            <li className="flex items-start">
              <CheckCircle2 className="w-5 h-5 text-gold mr-3 shrink-0 mt-1" />
              <span><Link to="/saglik-turizmi-seo" className="text-gold hover:text-white transition-colors">Klinikler ve sağlık turizmi</Link> — çok dilli yapı ve güven sinyalleri</span>
            </li>
            <li className="flex items-start">
              <CheckCircle2 className="w-5 h-5 text-gold mr-3 shrink-0 mt-1" />
              <span><Link to="/hizmetler/web-tasarim" className="text-gold hover:text-white transition-colors">Tasarım ve geliştirme süreci</Link> — aşamalar, teslim edilenler ve çalışma biçimi</span>
            </li>
          </ul>
        </div>
      </section>
      <section id="fiyatlar" className="mt-24">
        <p className="text-gold font-mono text-sm mb-4 uppercase tracking-wider">Fiyatlar</p>
        <h2 className="text-3xl md:text-4xl font-display font-semibold mb-4 max-w-4xl">Ankara web tasarım fiyatları 2026</h2>
        <p className="text-muted text-lg leading-relaxed max-w-3xl mb-10">Aralıklar başlangıç seviyesini gösterir. Net fiyat; sayfa sayısı, içerik üretimi, entegrasyonlar ve SEO kapsamına göre teklifte netleşir. Ayrıntılı döküm için <Link to={PRICE_POST} className="text-gold hover:text-white transition-colors">web site fiyatları rehberimize</Link> bakabilirsiniz.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">{prices.map(([name, range, text]) => <article key={name} className="bg-surface p-8 rounded-2xl border border-white/5"><h3 className="text-xl font-display font-semibold mb-2">{name}</h3><p className="text-gold font-display text-2xl mb-4">{range}</p><p className="text-muted leading-relaxed">{text}</p></article>)}</div>
      </section>
      <section id="surec" className="mt-24 max-w-4xl">
        <p className="text-gold font-mono text-sm mb-4 uppercase tracking-wider">Süreç</p>
        <h2 className="text-3xl md:text-4xl font-display font-semibold mb-8">Web sitesi projesi 5 adımda nasıl ilerler?</h2>
        <ol className="space-y-4">{steps.map(([title, text], index) => <li key={title} className="bg-surface p-7 rounded-2xl border border-white/5 flex gap-5"><span className="text-gold font-mono text-sm pt-1">0{index + 1}</span><div><h3 className="text-xl font-display font-semibold mb-2">{title}</h3><p className="text-muted leading-relaxed">{text}</p></div></li>)}</ol>
      </section>
      {webProjects.length > 0 && <section id="projeler" className="mt-24">
        <p className="text-gold font-mono text-sm mb-4 uppercase tracking-wider">Referanslar</p>
        <h2 className="text-3xl md:text-4xl font-display font-semibold mb-8 max-w-4xl">Ankara’da yaptığımız web projelerinden örnekler</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">{webProjects.map((study) => <Link key={study.id} to={`/vaka-calismalari/${study.id}`} className="block bg-surface p-8 rounded-2xl border border-white/5 hover:border-gold/40 transition-colors"><p className="text-gold font-mono text-xs uppercase tracking-wider mb-3">{study.industry ?? study.service}</p><h3 className="text-xl font-display font-semibold mb-3">{study.client}</h3><p className="text-muted leading-relaxed mb-4">{study.description}</p><span className="inline-flex items-center text-gold text-sm">Vakayı incele <ArrowUpRight className="w-4 h-4 ml-1" /></span></Link>)}</div>
      </section>}
      <section id="semtler" className="mt-24 max-w-4xl">
        <p className="text-gold font-mono text-sm mb-4 uppercase tracking-wider">Hizmet bölgeleri</p>
        <h2 className="text-3xl md:text-4xl font-display font-semibold mb-6">Ankara’nın her semtinden işletmelerle çalışıyoruz</h2>
        <p className="text-muted text-lg leading-relaxed mb-6">Ofisimiz Altındağ’da. Toplantıları yüz yüze ya da çevrim içi yapıyor, projeyi baştan sona tek ekip olarak yürütüyoruz.</p>
        <ul className="flex flex-wrap gap-3">{districts.map((name) => <li key={name} className="px-4 py-2 rounded-full border border-white/10 text-muted text-sm">{name} web tasarım</li>)}</ul>
      </section>
      <section className="mt-24 max-w-4xl"><p className="text-gold font-mono text-sm mb-4 uppercase tracking-wider">Sık sorulanlar</p><div className="space-y-4">{faqs.map(([question, answer]) => <article key={question} className="bg-surface p-7 rounded-2xl border border-white/5"><h2 className="text-xl font-display font-semibold mb-3">{question}</h2><p className="text-muted leading-relaxed">{answer}</p></article>)}</div></section>
    </div></main>
  </>;
}
