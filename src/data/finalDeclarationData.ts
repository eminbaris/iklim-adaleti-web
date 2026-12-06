/**
 * Uluslararası İklim Adaleti Forumu Sonuç Bildirgesi (15–16–17 Kasım 2026 / Antalya)
 * Türkçe (TR) ve İngilizce (EN) Tam Metin Veri Yapısı (76 Madde, 11 Bölüm)
 */

export type DeclarationLang = 'tr' | 'en';

export interface FinalDeclarationArticleItem {
  num: number;
  text: string;
}

export interface FinalDeclarationChapter {
  id: string;
  roman?: string;
  shortTitle: string;
  fullTitle: string;
  rangeLabel: string;
  articles: FinalDeclarationArticleItem[];
  bridgeStatement?: string;
  closingParagraphs?: string[];
  closingSlogans?: string[];
  signature?: string;
}

export interface FinalDeclarationLocaleContent {
  lang: DeclarationLang;
  badge: string;
  title: string;
  dateLocation: string;
  subtitle: string;
  coverQuote: string;
  pdfUrl: string;
  pdfFilename: string;
  shareUrl: string;
  ui: {
    tocTitle: string;
    allSectionsBtn: string;
    searchPlaceholder: string;
    clearSearch: string;
    articlePrefix: string;
    downloadPdf: string;
    printBtn: string;
    shareWhatsapp: string;
    shareTwitter: string;
    copyLink: string;
    copiedLink: string;
    signCta: string;
    readTimeLabel: string;
    noResults: string;
    otherDeclarationsHeading: string;
  };
  chapters: FinalDeclarationChapter[];
}

export const FINAL_DECLARATION_COVER_IMAGE =
  '/uploads/uluslararasi-iklim-adaleti-forumu-sonuc-bildirgesi-kapak.jpg';

export const FINAL_DECLARATION_DATA: Record<DeclarationLang, FinalDeclarationLocaleContent> = {
  tr: {
    lang: 'tr',
    badge: '15–16–17 Kasım 2026 · Antalya',
    title: 'ULUSLARARASI İKLİM ADALETİ FORUMU SONUÇ BİLDİRGESİ',
    dateLocation: '15–16–17 Kasım 2026 / ANTALYA',
    subtitle:
      'Zamanın Eşiğinde, Yaşamın Tarafında: Yerellerden Evrensele İklim Adaleti İçin Ortak Mücadele!',
    coverQuote:
      'Yalnızca yok edilmekte olanı korumak için değil, başka bir dünyayı birlikte yaratmak için mücadele ediyoruz.',
    pdfUrl: '/uploads/uluslararasi-iklim-adaleti-forumu-sonuc-bildirgesi-tr.pdf',
    pdfFilename: 'Uluslararasi-Iklim-Adaleti-Forumu-Sonuc-Bildirgesi-TR.pdf',
    shareUrl: 'https://iklimadaleti.org/sonuc-bildirgesi',
    ui: {
      tocTitle: 'Bölümler & İçindekiler',
      allSectionsBtn: 'Tüm Metin (76 Madde)',
      searchPlaceholder: 'Bildirgede kelime veya madde ara...',
      clearSearch: 'Temizle',
      articlePrefix: 'Madde',
      downloadPdf: 'PDF İndir (TR)',
      printBtn: 'Yazdır',
      shareWhatsapp: "WhatsApp'ta Paylaş",
      shareTwitter: 'X (Twitter)',
      copyLink: 'Linki Kopyala',
      copiedLink: 'Link Kopyalandı!',
      signCta: 'Çağrıya İmza Ver',
      readTimeLabel: '76 Madde · 11 Ana Bölüm',
      noResults: 'Aramanızla eşleşen madde bulunamadı.',
      otherDeclarationsHeading: 'Yerel ve Bölgesel Forum Sonuç Bildirgeleri (Arşiv)'
    },
    chapters: [
      {
        id: 'giris',
        roman: 'Giriş',
        shortTitle: 'Giriş ve Süreç Değerlendirmesi',
        fullTitle: 'GİRİŞ VE SÜREÇ DEĞERLENDİRMESİ (COP31 VE YERELLERDEN EVRENSELE MÜCADELE)',
        rangeLabel: 'Maddeler 1–12',
        articles: [
          {
            num: 1,
            text: "28 Ocak 2026 tarihinde Antalya Barosunun çağrısıyla başlayan ve ülkemizin farklı bölgelerinde düzenlenen yerel ve bölgesel forumlarla büyüyen İklim Adaleti Forumu olarak, 15–16–17 Kasım 2026 tarihlerinde Antalya'da gerçekleştirdiğimiz Uluslararası İklim Adaleti Forumu tamamlanmıştır. Üç gün boyunca iklim krizinin nedenleri, yarattığı toplumsal ve ekolojik yıkım, bu yıkımın sorumluları ve ortak mücadele olanakları tartışılmıştır. Sonuç bildirgesi halk kürsüsü başta olmak üzere tüm bu etkinlik ve süreci farklı alanlardan ele alan bakışların detaylı biçimde incelenmesi, özünün ortaya çıkarılmaya çalışılması ve sentezlenmesiyle ortaya çıkmıştır."
          },
          {
            num: 2,
            text: "Uluslararası İklim Adaleti Forumu süresince farklı kentlerden, mesleklerden ve mücadele alanlarından gelen işçiler, köylüler, küçük üreticiler, kadınlar, hayvan hakları savunucuları, gençler, emekliler, hukukçular, bilim insanları, gazeteciler, sendikalar, meslek örgütleri, demokratik kitle örgütleri, ekoloji hareketleri ve hak savunucuları bir araya gelmiştir. Bu buluşma, yalnızca uzmanların konuştuğu bir konferans değil; halkın, emeğiyle yaşayanların, doğayı ve yaşam alanlarını savunanların kendi sözünü doğrudan söylediği bir mücadele zemini olarak yapılandırılmıştır. Karadeniz'in dağlarından Ege'nin zeytinliklerine, Trakya'nın tarım alanlarından İç Anadolu'nun bozkırlarına, Marmara'nın ormanlarından Doğu ve Güneydoğu Anadolu'nun su havzalarına, Akdeniz'in kıyılarından dünyanın farklı coğrafyalarına uzanan mücadeleler Antalya'da bir araya gelmiştir."
          },
          {
            num: 3,
            text: "Hukuksuz biçimde yıkılan Antalya Müzesi önünden Büyük İklim Adaleti Yürüyüşüyle başlayan forum süreci, ardından gerçekleştirilen Halk Kürsüsü ve iki gün boyunca süren forum oturumlarıyla farklı mücadele deneyimleri ve talepleri ortaklaştırılmıştır. Doğanın metalaştırılması, büyüme ve sermaye birikimi ilişkisi, ekoloji mücadelesinde adalet, küresel afetler, iklim politikalarında kamuculuk, hayvanların hak özneliği ve hayvanlara yönelik kanıksanmış sömürü/ihlal sistemi, bağımsızlık ve demokrasi, toplumsal cinsiyet ve iklim adaletiyle birlikte hukuksal mücadele olanakları ele alınmıştır. Bu buluşma bir kez daha göstermiştir ki iklim krizi yalnızca çevresel bir sorun ya da geleceğe ilişkin bir tehlike değildir. Kapitalist-emperyalist sistemin sınırsız büyüme, kâr ve sermaye birikimi üzerine kurulu işleyişinin yarattığı tarihsel ve yapısal bir sorunu ifade etmektedir."
          },
          {
            num: 4,
            text: "Kapitalist üretim ve tüketim düzeni, doğayı ve emeği sermaye birikiminin araçlarına dönüştürmektedir. Emperyalist güçler arasındaki rekabet, enerji ve hammadde kaynakları üzerindeki hakimiyet mücadelesi ve pazarların paylaşılması bu yıkımı daha da derinleştirmektedir. Madencilikten enerjiye, tarımdan ulaşıma, inşaattan sanayiye kadar pek çok alanda doğal varlıklar ve emek, daha fazla kâr elde etmenin aracı olarak kullanılmaktadır. Doğanın talan edilmesi, emeğin sömürülmesi ve yaşam alanlarının yok edilmesi bu sistemin birbirinden ayrı düşünülemeyecek sonuçlarıdır. Bu yıkımın bedelini ise sermaye sahipleri değil, emekçiler, yoksullar, kadınlar, hayvanlar ve bir bütün olarak halk ödemektedir."
          },
          {
            num: 5,
            text: "İklim krizi ve getirdiği yapısal sorunlar; yaşam hakkını, çalışma koşullarını, barınmayı, beslenmeyi, sağlığı, eğitimi, temiz suya ve havaya erişimi tehdit etmektedir. Mevcut sınıfsal, toplumsal ve uluslararası eşitsizlikleri daha da derinleştirmektedir. Ancak iklim krizinin sorumluluğunu bir bütün olarak insanlığa eşit biçimde yüklememek gerekmektedir. Krizi yaratan üretim ve tüketim ilişkilerinden en fazla kazanç sağlayanlarla, krizin sonuçlarını en ağır biçimde yaşayanlar aynı değildir. Bu nedenle iklim krizini kapitalist-emperyalist sistemin işleyişinden bağımsız ele almak, gerçek nedenleri ve sorumluları görünmez kılmak anlamına gelmektedir."
          },
          {
            num: 6,
            text: "Krizin bedelini en ağır biçimde emekçiler, yoksullar, kadınlar, çocuklar, gençler, yaşlılar, engelliler, LGBTİ+ bireyler, hayvanlar, küçük üreticiler, köylüler ve en nihayetinde yaşam alanları talan edilen yereller ödemektedir. Kuraklık, orman yangınları, seller, aşırı sıcaklar, afetler, gıda ve su krizi mevcut eşitsizlikleri derinleştirmekte, hak ihlallerini artırmakta ve yaşam koşullarını ağırlaştırmaktadır. Bu nedenle iklim krizi aynı zamanda sınıfsal, toplumsal, ekonomik ve siyasal bir adalet sorunudur. Dolayısıyla iklim adaletinin krizin gerçek nedenlerini ve sorumlularını tartışılmaksızın, teknik çözümlerle, karbon ticaretiyle, piyasa mekanizmalarıyla veya şirketlerin gönüllü taahhütleriyle sağlanabilmesi mümkün değildir."
          },
          {
            num: 7,
            text: "Doğayı ve yaşamı piyasanın çıkarlarına bırakan, ekolojik yıkımı yeni bir kâr alanına dönüştüren politikalar çözüm değildir. Aksine, krizi sürekli biçimde yeniden üretilmekte, sistem risk ve kriz anlatılarıyla yeni rant ve sömürü alanları yaratmaktadır. Bu anlamda gerçek bir iklim adaleti için emeği ve doğayı sermayenin kâr hesaplarının önüne koyan bir toplumsal dönüşüm gerekmektedir. Fosil yakıtlardan çıkış, doğal varlıkların kamusal yönetimi, kamusal sorumluluk, doğanın sömürüsüne ve hayvanlara karşı türcü politikalara son verilmesi, halkın kendi yaşamı üzerinde söz ve karar sahibi olması bu dönüşümün temel unsurlarıdır. İklim politikaları, şirketlerin ve sermaye gruplarının çıkarlarına göre değil, toplumun ortak ihtiyaçları ve yaşam hakkı temelinde belirlenmelidir."
          },
          {
            num: 8,
            text: "22 Kasım 2026 tarihinde genel bir siyasi sonuç metni üzerinde dahi uzlaşma sağlanamadan sona eren COP31, mevcut uluslararası iklim rejiminin çıkmazlarını bir kez daha ortaya koymuştur. Siyasal iktidarın da COP31'i sermaye düzeninin ve egemen iklim siyasetinin bir parçası olarak büyük bir tanıtım ve meşruiyet gösterisine dönüştürme gayreti toplumsal gerçekliğin duvarlarına çarpmak suretiyle bir uzlaşmazlıkla sonuçlanmıştır. İklim krizinin çözümünü, krizi yaratan sermayenin çıkarları ekseninde aramanın sonucu olarak da fiyasko denebilecek bir sonla biten süreç denge politikasının da kaçınılmaz bir iflası niteliğinde tezahür etmiştir. Birleşmiş Milletler İklim Değişikliği Çerçeve Sözleşmesi 31. Taraflar Konferansı (COP31) Başkanı ve Türkiye Cumhuriyeti Çevre, Şehircilik ve İklim Değişikliği Bakanı Murat Kurum'un diplomatik teamüllere dahi uzak tavırlarının da sonucu olarak mevcut yönetememe krizini aşmak için dünya kamuoyu önündeki son çabalar da sonuçsuz kalmıştır."
          },
          {
            num: 9,
            text: "İklim krizinin temel nedenleriyle yüzleşmekten kaçınan, fosil yakıtlardan çıkış konusunda ortak bir irade oluşturamayan bu müzakere düzeni, halkın söz ve karar hakkını da esaslı biçimde dışarıda bırakmıştır. Gelinen aşamada gezegenin geleceği de bu anlamda kapalı devre işleyen diplomatik pazarlıklara ve sermaye gruplarının çıkarlarına bırakılabilecek eşiği çoktan aşmıştır. İklim adaleti tartışması diplomatik müzakere masalarına ya da beş yıldızlı otellerin konforlu salonlarına hapsedilebilecek boyutun ötesine geçmiştir. Bu tartışmanın gerçek zemini, yaşamı üreten halkın doğrudan katıldığı demokratik kamusal alanlardır."
          },
          {
            num: 10,
            text: "COP31 süreci, ekoloji mücadelesinde profesyonel sivil toplumculuğun sınırlarını da tartışmayı gerekli kılmıştır. Fon ve proje ilişkileri yalnızca bir finansman meselesi değildir. Mücadelenin gündemini kimin belirlediği, önceliklerin nasıl oluşturulduğu ve kararların kimler tarafından hangi yöntemlerle alındığı da bu tartışmanın esaslı bir parçası niteliğindedir. Toplumsal mücadeleyi fon takvimlerine, proje hedeflerine ve profesyonel temsil ilişkilerine indirgeyen anlayış, halkın kendi mücadelesi üzerindeki söz ve karar hakkını zayıflatmaktadır. Dolayısıyla tıpkı COP toplantıları sürecinin yöntemsel iflası gibi bir proje ekseninde alternatif zirve mantığıyla ortaya konan pratiklerin de halkın iklim adaleti mücadelesi ile süreklilik ilişkisi kuramadığı ve esaslı bir kopuşu ifade ettiği görülmüştür."
          },
          {
            num: 11,
            text: "Bu anlamda İklim Adaleti Forumu hiçbir ulusal veya uluslararası fondan yararlanmadan, gönüllü emeğe, yatay örgütlenmeye, ortak iradeye ve halkın dayanışmasına dayanarak çalışmalarını yürütmüştür. Bu deneyim, sermayeden ve fon ilişkilerinden bağımsız bir mücadelenin yalnızca mümkün olduğunu değil, hayata geçirilebileceğini de somut olarak göstermiştir. İklim adaleti mücadelesinde gerçek enternasyonalizmin temelinde, kendi yaşam alanlarında mücadele eden yereller bulunmaktadır. Enternasyonalizm, yalnızca farklı ülkelerden temsilcilerin aynı salonda buluşması veya uluslararası kurumsal ağların genişlemesi değildir. Farklı coğrafyalardaki emekçilerin, köylülerin, kadınların ve toplulukların kendi mücadelelerini eşitlik, karşılıklı dayanışma ve ortak mücadele temelinde aynı zeminde buluşturabilmesidir."
          },
          {
            num: 12,
            text: "Bu anlamda İklim Adaleti Forumu, 28 Ocak 2026'dan bu yana çalışmalarının merkezine yerel mücadeleleri koymuştur. 15 Kasım 2026 tarihinde yıkılan Antalya Müzesinin önünden başlayan Büyük İklim Adaleti Yürüyüşünde, Halk Kürsüsünde ve forum oturumlarında bu anlayışın somut karşılıkları ortaya çıkmıştır. Yerel mücadeleler, başkalarının adına konuştuğu veya yalnızca dayanışma gösterilen topluluklar olarak değil, iklim adaleti mücadelesinin doğrudan kurucu özneleri olarak bir araya gelmiştir. Karadeniz'den Ege'ye, Trakya'dan İç Anadolu'ya, Marmara'dan Doğu ve Güneydoğu Anadolu'ya, Akdeniz'den dünyanın farklı bölgelerine uzanan mücadelelerin ortaklaşması, yerelden evrensele uzanan dayanışmanın önemini bir kez daha ortaya koymuştur."
          }
        ],
        bridgeStatement:
          "Bizler, Uluslararası İklim Adaleti Forumu'nun ortaya koyduğu düşünsel ve toplumsal birikimden hareketle aşağıdaki tespitleri, talepleri ve mücadele perspektifini kamuoyuna ilan ediyoruz."
      },
      {
        id: 'bolum-1',
        roman: 'I',
        shortTitle: 'Tarihsel ve Sınıfsal Nitelik',
        fullTitle:
          'I. İKLİM DEĞİŞİKLİĞİNİN TARİHSEL VE SINIFSAL NİTELİĞİ: SERMAYE BİRİKİMİNE KARŞI YAŞAM',
        rangeLabel: 'Maddeler 13–18',
        articles: [
          {
            num: 13,
            text: 'İklim krizi bütün insanlığın eşit ölçüde sorumlu olduğu, toplumsal ve tarihsel ilişkilerden bağımsız bir çevre sorunu değildir. İklim krizi; doğayı, insan emeğini, hayvanları ve yaşamın devamını sağlayan bütün kaynakları sınırsız sermaye birikiminin aracı haline getiren kapitalist üretim düzeninin bir sonucudur. Doğanın tahrip edilmesi ile emeğin sömürülmesi birbirinden ayrı sorunlar değil, aynı ekonomik sistemin birbirini besleyen sonuçlarıdır. Bu nedenle iklim adaleti mücadelesi yalnızca çevresel ve teknik bir mücadele değil aynı zamanda toplumsal, tarihsel, hukuksal, siyasal ve sınıfsal bir mücadeledir.'
          },
          {
            num: 14,
            text: 'Kapitalizm, sürekli daha fazla üretim ve kâr elde etmeyi hedefleyen bir ekonomi-politik sistemi ifade etmektedir. Ancak bu anlayış, doğanın sınırlı kaynaklarıyla ve gezegenin kendini yenileme kapasitesiyle çelişmektedir. Kapitalist sistem açısından doğa, sınırsızca kullanılabilecek bir hammadde deposu olarak görülmektedir. Ormanlar, dereler, meralar, kıyılar, tarım alanları, denizler ve yeraltı kaynakları sermaye birikiminin araçlarına dönüştürülmektedir. Doğal varlıkların metalaştırılması, doğanın ve yaşamın piyasa ilişkilerine tabi kılınması, kâr odaklı üretim düzeninin temel unsurlarındandır. Bu anlayış ekosistemleri parçalamakta, yaşam alanlarını yok etmekte ve yaşamı mümkün kılan doğal koşulları ortadan kaldırmaktadır.'
          },
          {
            num: 15,
            text: 'Doğal varlıklar üzerindeki bu talan, yalnızca ulusal ölçekteki ekonomik tercihlerden kaynaklanmamaktadır. Emperyalist hegemonya ilişkileriyle biçimlenen küresel ekonomik düzende enerji, maden ve hammadde kaynaklarının kontrolü, bu kaynaklara erişim ve pazarların paylaşılması uğruna yürütülen rekabet ekolojik yıkımı daha da derinleştirmektedir. Finans sermayesinin, silah sanayisinin, büyük teknoloji şirketlerinin ve doğal varlıkların çıkarılmasına dayalı sektörlerin ekonomik ve siyasal gücü arttıkça halkın kendi yaşamları üzerindeki söz ve karar hakkı zayıflatılmaktadır. Sermaye birikiminin yarattığı ekonomik ve ekolojik yıkımın bedelini ise emekçiler, kadınlar, köylüler, yoksullar, hayvanlar ve gelecek kuşaklar ödemektedir. Bu maliyetlerin toplumun geniş kesimlerine yüklenmesi ise sistemin bir hatası değil, kapitalist düzenin işleyişinin olağan bir sonucudur.'
          },
          {
            num: 16,
            text: "Akbelen'de, İkizdere'de ve ülkenin dört bir yanında yaşanan doğa talanı, doğal varlıkları sermayenin ihtiyaçlarına göre şekillendiren politikaların sonucudur. Enerji, madencilik, turizm, inşaat ve altyapı projeleri yatırım ve büyüme gerekçesiyle hayata geçirilirken ekolojik ve toplumsal etkiler göz ardı edilmekte, halkın karar süreçlerine katılımı engellenmekte, yaşam alanlarını savunanlar baskıyla karşılaşmaktadır. Ekolojik yıkım demokratik hak ve özgürlüklerin kısıtlanmasından, otoriterleşmeden ve toplumsal eşitsizliklerin derinleşmesinden bağımsız değildir. Şirketler doğal varlıkları kendi çıkarları doğrultusunda kullanırken, yaşam alanlarını savunan halkın baskıya uğradığı, sermayenin ayrıcalıklı bir hukuksal ve siyasal düzen içerisinde hareket ettiği, halkın ise kendi yaşam alanlarını savunduğu için baskıya uğradığı bir toplumsal yapı içerisinde iklim adaletinin gerçekleştirilmesi mümkün değildir."
          },
          {
            num: 17,
            text: 'Doğanın korunması, yalnızca koruma alanları ilan etmekle veya çevresel zararı azaltmaya yönelik önlemler almakla sağlanamaz. Doğal varlıkların nasıl kullanılacağına, kimlerin yararına yönetileceğine ve hangi toplumsal ihtiyaçların esas alınacağına demokratik ve kamusal biçimde karar verilmelidir. Ne üretileceği, ne kadar üretileceği ve üretimin kimin ihtiyaçlarını karşılayacağı toplumun karar süreçlerine katılımıyla belirlenmelidir. Doğaya zarar veren ve toplumun gerçek ihtiyaçlarını karşılamayan üretimden vazgeçilmeli; barınma, beslenme, sağlık, eğitim ve enerji gibi temel yaşam ihtiyaçları kâr amacıyla değil, kamusal sorumluluk anlayışıyla karşılanmalıdır. Servet ve kaynaklar adil biçimde paylaşılmalı, üretim toplumsal ihtiyaçlar doğrultusunda planlanmalı ve demokratik denetime açılmalıdır.'
          },
          {
            num: 18,
            text: 'Gerçek bir ekolojik dönüşüm, emeğin ve doğanın sermaye birikiminin aracı olmaktan çıkarılmasını gerektirmektedir. Doğal varlıklar, şirketlerin ve sermaye gruplarının kâr elde etmek için kullanabileceği kaynaklar değil, bütün canlıların ortak yaşam değerleridir. İklim adaleti; halkın kendi yaşam alanları üzerinde söz ve karar sahibi olduğu, doğal varlıkların kamusal sorumlulukla korunduğu, emeğin sömürülmediği ve toplumsal ihtiyaçların kârın önünde tutulduğu bir toplumsal yapının kurulabilmesiyle mümkündür.'
          }
        ]
      },
      {
        id: 'bolum-2',
        roman: 'II',
        shortTitle: 'COP Süreçleri ve Yeşil Kapitalizm',
        fullTitle:
          'II. EGEMEN İKLİM REJİMİNİN, COP SÜREÇLERİNİN VE YEŞİL KAPİTALİZMİN ELEŞTİRİSİ',
        rangeLabel: 'Maddeler 19–20',
        articles: [
          {
            num: 19,
            text: 'Birleşmiş Milletler iklim müzakerelerinde, iklim değişikliğinin bilimsel gerçekliği kabul edilmesine rağmen, sorunun özü ortaya konulmamış; kapitalist üretim ve sermaye birikim ilişkilerinin sorunu yeniden üreten niteliği tartışma dışı bırakılmıştır. Devletlerin ve uluslararası sermayenin belirleyiciliğinde yürütülen COP süreçlerinde iklim krizi meselesi adalet perspektifinden uzak biçimde şirketlerin çıkarlarını, ekonomik rekabeti ve doğal varlıklar üzerindeki hakimiyet mücadelelerini öne çıkarır biçimde ele alınmıştır.'
          },
          {
            num: 20,
            text: 'COP toplantılarında çözüm olarak sunulan karbon ticareti, karbon kredileri ve emisyon denkleştirme mekanizmaları, doğayı korumak yerine yeni piyasa ve finans alanlarına dönüştürmektedir. Fosil yakıt şirketlerinin ve doğayı tahrip eden sermaye gruplarının iklim çözümlerinin ortağı olarak sunulması yeşil aklama politikalarının bir parçasıdır. Yeşil kapitalizm, krizin nedenlerini ortadan kaldırmak yerine doğal varlıkları, enerji kaynaklarını ve ekosistemleri yeni sermaye birikimi alanlarına dönüştürmektedir. İklim krizinin çözümü, iklim politikalarının şirketlerin ve sermayenin çıkarlarına göre belirlenmesinden vazgeçilmesini ve halkın ihtiyaçlarını esas alan politikaların hayata geçirilmesini gerektirmektedir. Bunun için enerji kaynaklarının, suyun, ormanların, toprağın ve diğer doğal varlıkların özel mülkiyet ve şirket denetiminden çıkarılarak kamusal mülkiyet altına alınması, üretim ve kaynak kullanımının demokratik kamusal planlama ve toplumsal denetimle düzenlenmesi gerekmektedir. Bu anlamda özelleştirmeye ve piyasalaştırmaya karşı kamusal mülkiyeti temel alan, halkın karar süreçlerinde söz sahibi olduğu bir düzeni savunuyoruz. İklim politikalarının belirleyicisi şirketler ve piyasalar değil, halkın ortak iradesi ve kamu yararı olmalıdır.'
          }
        ]
      },
      {
        id: 'bolum-3',
        roman: 'III',
        shortTitle: 'Enerjide Kamusal Mülkiyet ve Planlama',
        fullTitle:
          'III. ENERJİDE KAMUSAL MÜLKİYET, KAMUSAL PLANLAMA VE FOSİL YAKITLARDAN ÇIKIŞ',
        rangeLabel: 'Maddeler 21–28',
        articles: [
          {
            num: 21,
            text: 'Kamuculuk anlayışımızın hareket noktası, “Kim için, ne için, ne pahasına üretim?” sorusudur. Kârlılığı, rekabeti ve üretim artışını temel başarı ölçütleri haline getiren neoliberal yaklaşımın kamu politikalarındaki belirleyiciliğini reddediyoruz. Üretimin toplumsal amacı, emeğin koşulları, halk sağlığı ve doğanın kendini yenileme kapasitesi ekonomik hesapların dışında bırakılamaz. Enerji ve hammadde ihtiyacının hangi faaliyetlerden kaynaklandığı, kimin ihtiyacını karşıladığı ve hangi bedellerle karşılandığı demokratik tartışmaya açılmalıdır. Kamu kaynaklarının kullanımı ve yatırımların yönü, toplumun temel ihtiyaçları ve ekolojik koşullar gözetilerek belirlenmelidir.'
          },
          {
            num: 22,
            text: 'Fosil yakıtlara dayalı enerji sistemi, kapitalist üretim ve sermaye birikim düzeninin temel unsurlarından biridir. Enerji kaynaklarının uluslararası sermayenin ve özel şirketlerin denetimine bırakılması, iklim krizini derinleştirirken ülkelerin bağımsızlığını ve halkın yaşam hakkını da tehdit etmektedir. Fosil yakıtlardan çıkış, yalnızca enerji kaynaklarının değiştirilmesiyle değil, enerji alanındaki mülkiyet ve üretim ilişkilerinin dönüştürülmesiyle de mümkündür. Bu dönüşümün temeli; enerji kaynakları ve altyapısında kamusal mülkiyet, demokratik kamusal planlama, toplumsal denetim ve enerjinin temel bir kamusal hak olarak güvence altına alınması olmalıdır.'
          },
          {
            num: 23,
            text: 'Fosil yakıtlara dayalı enerji sistemi, kapitalist üretim ve sınırsız büyüme modelinin temel dayanaklarından biridir. Kömür, petrol ve doğalgaz bağımlılığının sürdürülmesi, yeni fosil yakıt yatırımları ve enerji kaynaklarının sermaye birikimi doğrultusunda kullanılması iklim krizini derinleştirmektedir. Enerji, özel şirketlerin kâr elde edeceği bir meta değil, toplumun ortak varlığı ve temel bir kamusal haktır.'
          },
          {
            num: 24,
            text: 'Enerji kaynakları üzerindeki uluslararası rekabet, kaynakların ve pazarların kontrolü, emperyalist hegemonya ilişkilerinin de önemli unsurlarındandır. Enerji politikaları yalnızca teknik ve ekonomik tercihler değil, ülkelerin bağımsızlığını, halkın yaşamını ve uluslararası eşitsizlikleri etkileyen siyasal tercihlerdir. Enerji kaynaklarının, üretim tesislerinin ve dağıtım altyapısının uluslararası sermayenin ve özel şirketlerin denetimine bırakılmasını reddediyoruz. Doğal varlıkların büyük ölçekte çıkarılmasını ve küresel sermaye birikiminin ihtiyaçları doğrultusunda kullanılmasını esas alan politikalara (ekstraktivizm) karşı çıkıyoruz. Madencilikten endüstriyel tarıma ve enerji yatırımlarına uzanan bu model, halkın yaşadığı coğrafyaları hammadde, enerji ve ihracat alanlarına dönüştürmektedir. Toprak sömürgeciliği, yerli ve uluslararası sermayenin devletlerin desteğiyle toprağın mülkiyeti, kullanımı ve ürünleri üzerinde denetim kurmasıyla sürdürülmektedir. Köylülerin ve yerellerin topraklarından uzaklaştırılmasına, meraların ve ormanların şirketlere tahsis edilmesine, ortak kullanım haklarının ortadan kaldırılmasına karşı mücadele ediyoruz. “Yeşil dönüşüm” adına yeni maden sahaları açılması ve geniş arazilerin enerji yatırımlarına tahsis edilmesi de aynı mülksüzleştirme ilişkileri içinde değerlendirilmelidir.'
          },
          {
            num: 25,
            text: 'Enerji alanında kamusal mülkiyet temel ilke olmalıdır. Enerji kaynakları, üretim tesisleri, iletim ve dağıtım altyapısı özel şirketlerin mülkiyet ve kâr alanı olmaktan çıkarılmalı, kamu mülkiyetinde ve toplumsal denetim altında örgütlenmelidir. Enerji üretimi ve dağıtımında özelleştirme, piyasalaştırma ve şirketlerin belirleyiciliği kamu yararı ile bağdaşmamaktadır. Kamusal mülkiyet, emekçilerin ve halkın karar iradesiyle birlikte örgütlenmelidir. Devlet işletmelerinin ticari kârlılık ve sürekli büyüme hedefleriyle yönetilmesi, toplumsal ve ekolojik ihtiyaçların karşılanmasını güvenceye almamaktadır. Çalışanların, üreticilerin, yerel toplulukların ve onların demokratik örgütlerinin yatırım, üretim ve denetim süreçlerinde etkili söz ve karar sahibi olmasını savunuyoruz. Kamu işletmeleri ve hizmetleri “zarar ediyor” gerekçesiyle tasfiye edilmemeli; bunların toplumsal yararı, temel ihtiyaçlara erişimi, güvenceli istihdamı ve ekolojik onarımı ne ölçüde sağladıkları üzerinden değerlendirilmelidir.'
          },
          {
            num: 26,
            text: 'Fosil yakıtlardan çıkış, şirketlere yeni kâr alanları yaratan piyasa mekanizmalarına bırakılamaz. Enerji dönüşümü kamusal mülkiyet, demokratik ve merkezi kamusal planlama, bilimsel bilgi, ekolojik sınırlar ve toplumsal ihtiyaçlar temelinde yürütülmelidir. Bu süreçte enerji politikalarının belirlenmesinde emekçilerin, yerellerin ve halkın karar süreçlerine katılımı güvence altına alınmalıdır. Enerji üretimi ve dağıtımında kamu yararı esas alınmalı; enerji yoksulluğuna son verilmeli, herkesin erişilebilir, güvenilir ve kesintisiz enerjiye ulaşması sağlanmalıdır. Enerji hizmetleri ticari kâr ölçütlerine göre değil, toplumsal ihtiyaçlara göre düzenlenmelidir. Enerji dönüşümünün maliyeti emekçilere ve yoksullara yüklenmemelidir.'
          },
          {
            num: 27,
            text: 'Toprağın, suyun, meraların, ormanların ve tohumların şirket denetimine geçirilmesine karşı müşterek kullanım hakları korunmalıdır. Tarım ve enerji politikalarını birlikte ele alan demokratik kamusal planlama, üreticilerin kendi yaşam alanlarında geçimlerini sürdürebilmelerini güvenceye almalıdır. Küçük üreticiliği ve agroekolojik üretimi destekleyen kamusal araştırma, yayım, kredi, girdi temini, işleme ve alım kurumları güçlendirilmeli, tasfiye edilen kamusal işlevler yeniden kurulmalıdır. Üreticilerin demokratik kooperatifler ve sendikalar içinde örgütlenmesinin önündeki engeller kaldırılmalıdır. Kırsal alanlarda eğitim, sağlık, ulaşım ve diğer kamusal hizmetlere erişim sağlanmalıdır. İthal girdilere bağımlılığı derinleştiren ve ihracat gelirini artırmak uğruna toprağı, suyu ve emeği dış pazarların taleplerine tabi kılan politikalara karşı, halkın beslenme ihtiyaçlarını ve üreticinin bağımsızlığını esas alan bir zemini savunuyoruz.'
          },
          {
            num: 28,
            text: 'Fosil yakıtlardan çıkış, iklim krizine karşı ertelenemez bir zorunluluktur. Ancak enerji dönüşümünün mevcut mülkiyet ve üretim ilişkileri içerisinde gerçekleştirilmesi, yeni sömürü ve mülksüzleştirme biçimleri yaratmaktadır. Elektrikli araçlar, yenilenebilir enerji teknolojileri ve dijital altyapılar için ihtiyaç duyulan minerallerin çıkarılması adına yeni coğrafyaların yağmalanması; su havzalarının, meraların ve tarım alanlarının enerji yatırımlarına tahsis edilmesi, iklim adaletinin değil, yeni yeşil feda bölgelerinin oluşturulması anlamına gelmektedir. Bir coğrafyanın ekolojik dönüşümü, başka bir coğrafyanın yıkımı üzerine kurulamaz.'
          }
        ]
      },
      {
        id: 'bolum-4',
        roman: 'IV',
        shortTitle: 'Emek Adaleti ve Gıda Egemenliği',
        fullTitle:
          'IV. EMEK ADALETİ, GIDA EGEMENLİĞİ VE KENT-KIR MÜCADELELERİNİN BÜTÜNLÜĞÜ',
        rangeLabel: 'Maddeler 29–35',
        articles: [
          {
            num: 29,
            text: 'Emek adaleti olmaksızın iklim adaleti gerçekleştirilemez. İklim krizinin sonuçlarının ağırlaştırdığı çalışma koşulları, aşırı sıcaklar, güvencesiz istihdam, iş cinayetleri ve meslek hastalıkları, iklim politikalarının merkezinde yer almalıdır. İşçilerin yaşamı ve sağlığı şirketlerin üretim hedeflerine tabi kılınamaz. İklim koşullarına uygun çalışma süreleri, ücret ve istihdam güvencesi, iş sağlığı ve güvenliği önlemleri, sendikal haklar ve toplu iş sözleşmesi mekanizmaları güçlendirilmelidir. Emeklilerin insanca yaşama koşulları ve bütün toplumun sosyal güvenlik hakları iklim krizinin ağırlaştırdığı ekonomik eşitsizlikler karşısında güvence altına alınmalıdır.'
          },
          {
            num: 30,
            text: 'Mevcut adaletsiz üretim ilişkileri korunarak yalnızca enerji kaynaklarının değiştirilmesi olarak kabul edilen "adil geçiş" perspektifi emekçiler yönünden soruna çözüm getirmekten uzak niteliktedir. Soma örneğinde görüldüğü gibi, tarımsal üretimden koparılan köylüler ve onların çocukları geçimlerini sağlamak için madenlerde çalışmak zorunda bırakılmaktadır. Bu durum, insanların topraklarından ve üretim araçlarından yoksun bırakılmasıyla işçileştirilmesi arasındaki tarihsel bağı açıkça ortaya koymaktadır. İliç\'te ve diğer maden sahalarında yaşanan facialar, doğanın ve insan emeğinin aynı ekonomik düzen içerisinde nasıl sömürüldüğünü açıkça göstermektedir. Dönüştürücü ve demokratik bir geçiş; işçilerin geçimlerini sağlamak için doğanın tahrip edildiği işlerde çalışmak zorunda bırakılmadığı, işsizlik tehdidiyle karşı karşıya kalmadığı, yeni ve güvenceli çalışma olanaklarının yaratıldığı bir zeminin kurulmasını gerektirmektedir. Bu süreçte üretim kararları şirketlerin kârına göre değil, toplumsal ihtiyaçlar ve ekolojik dengeler gözetilerek alınmalı, emekçiler bu kararlarda söz ve karar sahibi olmalıdır.'
          },
          {
            num: 31,
            text: "Emperyalist sistemin IMF, Dünya Bankası ve Dünya Ticaret Örgütü gibi kurumlar aracılığıyla dayattığı tarım politikaları, tohumdan üretime, tarımsal girdilerden pazarlamaya kadar bütün üretim süreçlerini küresel şirketlerin denetimine bırakmaktadır. Türkiye'de de uygulanan bu politikalar sonucunda tarım şirketleşmekte, ithalata dayalı bir gıda sistemi oluşturulmaktadır. Hangi ürünü üretirse üretsin emeğinin karşılığını alamayan çiftçiler üretimden koparılmakta, küçük ve orta ölçekli üreticiler tasfiye edilmekte, kırsal alanlar enerji ve maden şirketlerinin kullanımına açılarak doğal yaşam ve ekolojik dengeler tahrip edilmektedir. Bu süreç aynı zamanda köylülerin topraklarından ve üretim araçlarından koparıldığı bir mülksüzleştirme sürecidir."
          },
          {
            num: 32,
            text: 'Kullanılan kimyasalların üretimi, nakliyesi, depolanması için harcanan enerji ve kullanıldığı zaman toprakta ve ekosistemde yarattığı tahribat iklim krizinin temel nedenlerinden biridir. İklim krizine %44 oranında olumsuz etkide bulunmaktadır. Endüstriyel tarıma ve tarımın şirketlerin denetimine girmesine karşı küçük çiftçilerin, köylülerin ve yerel üreticilerin savunduğu ekolojik tarım, yerel tohumların korunması, biyolojik çeşitliliğin sürdürülmesi ve doğayla uyumlu üretim temelinde gerçek bir alternatiftir. Gıda egemenliği, her halkın kendi kültürüne ve ihtiyaçlarına uygun gıdayı üretme, tüketme ve kendi gıda sistemleri hakkında karar verme hakkıdır. Tarım politikaları şirketlerin ve piyasanın çıkarlarına göre değil, üreticilerin ve tüketicilerin demokratik katılımıyla belirlenmelidir.'
          },
          {
            num: 33,
            text: "Sağlıklı gıdaya erişim; temiz suyun, kirletilmemiş toprağın, sağlıklı tohumların ve korunmuş ekosistemlerin varlığına bağlıdır. 2018 yılında Birleşmiş Milletler Genel Kurulunda kabul edilen Köylüler ve Kırsalda Yaşayan Diğer İnsanların Hakları Bildirgesi (Köylü Hakları Deklarasyonu) köylülerin bu haklarını tanımlamakta ve devletlere de sorumluluklar yüklemektedir. Türkiye'nin bu bildirgenin oylamasında çekimser kalması ve bildirgede yer alan yükümlülüklerin hayata geçirilmemesi kabul edilemez."
          },
          {
            num: 34,
            text: 'İklim kriziyle mücadele, tarımın şirketlerin denetiminden çıkarılmasını, köylülerin ve küçük üreticilerin üretim ve karar süreçlerinde söz sahibi olmasını, yerel tohumların ve biyolojik çeşitliliğin korunmasını, ekolojik köylü tarımının desteklenmesini gerektirmektedir. Gıda egemenliğinin ve köylü haklarının güvence altına alınması; köylülerin, küçük çiftçilerin, göçerlerin, kıyı balıkçılarının, işçilerin, kent yoksullarının, ekoloji hareketlerinin ve tüketicilerin ortak mücadelesiyle mümkündür.'
          },
          {
            num: 35,
            text: 'Agroekoloji, yalnızca daha az kimyasal girdi kullanılan bir tarımsal üretim tekniği değildir. Çiftçilerin/köylülerin tarım politikalarının oluşmasında söz ve karar sahibi olduğu bilimsel ve geleneksel bilginin, doğayla uyumlu üretimin ve gıda egemenliği mücadelesinin bütünlüğüdür. Tarımsal toprak reformu, üreticiler için adil fiyatlar, kooperatifleşme, dayanışmacı üretim ve dağıtım ağları desteklenmelidir. Dijital tarım, yapay zeka ve diğer teknolojik dönüşümler ise üreticilerin bağımsızlığı, mülkiyet ilişkileri, istihdam ve ekolojik maliyetler bakımından sorgulanmalıdır. Teknolojik ilerleme adına köylülerin yeni ekonomik ve teknolojik bağımlılık ilişkilerine sürüklenmesi kabul edilemez.'
          }
        ]
      },
      {
        id: 'bolum-5',
        roman: 'V',
        shortTitle: 'Toplumsal Cinsiyet, Halk Sağlığı ve Kent',
        fullTitle:
          'V. TOPLUMSAL CİNSİYET, HALK SAĞLIĞI, AFET ADALETİ VE KENT HAKKI',
        rangeLabel: 'Maddeler 36–41',
        articles: [
          {
            num: 36,
            text: 'İklim krizi, ataerkil toplumsal ilişkilerden bağımsız değildir. Kadınların ücretli emek süreçlerinde karşı karşıya kaldıkları eşitsizlikler, görünmeyen ve karşılıksız bakım emeği, suya ve gıdaya erişimde üstlendikleri sorumluluklar, afetler ve ekonomik krizler nedeniyle ağırlaşmaktadır. Kadınların yaşam alanı mücadelelerindeki öncülükleri tanınmalı, iklim politikalarının oluşturulmasında eşit ve doğrudan katılımları sağlanmalıdır. Ekoloji hareketleri de kendi içerisindeki ataerkil ilişkilerle, kadınların emeğinin ve mücadelelerinin görünmez kılınmasıyla yüzleşmelidir. Feminist mücadele ile iklim adaleti mücadelesinin birbirinden koparılması, toplumsal dönüşümün eksik bırakılması anlamına gelmektedir.'
          },
          {
            num: 37,
            text: 'İklim krizi karşısında daha ağır koşullarla yüz yüze kalan toplumsal kesimler ekonomik, toplumsal ve siyasal ilişkiler içerisinde dezavantajlı hale getirilmiş kesimlerdir. Çocukların, gençlerin, yaşlıların, emeklilerin, engellilerin, göçmenlerin, kadınların, LGBTİ+ bireylerin, yoksulların ve güvencesiz çalışanların yaşadıkları özgün eşitsizlikler iklim politikalarında esas alınmalıdır. İklim adaleti, mevcut eşitsizliklerin yalnızca sonuçlarını hafifletmeyi değil, bu eşitsizlikleri üreten toplumsal ilişkileri dönüştürmeyi amaçlamalıdır.'
          },
          {
            num: 38,
            text: 'Halk sağlığı, hastalıkların tedavi edilmesinden önce hastalıkları meydana getiren toplumsal ve ekolojik koşulların ortadan kaldırılmasını gerektirmektedir. Temiz hava, sağlıklı su, güvenli gıda, güvenceli çalışma ve insanca barınma koşulları halk sağlığının ayrılmaz unsurlarıdır. Sağlıklı ve ekolojik gıdanın yüksek gelirli toplumsal kesimlerin satın alabileceği bir ayrıcalığa dönüştürülmesi kabul edilemez. Çevresel kirleticilere ilişkin bilimsel araştırmalar bağımsız biçimde yürütülmeli, halkın sağlık sorunlarına ilişkin doğrudan tanıklıkları dikkate alınmalı ve elde edilen veriler kamuoyuyla paylaşılmalıdır. Bir faaliyetin mevzuattaki sınır değerlere uygun olması, onun sağlık ve yaşam açısından kesinlikle zararsız olduğu anlamına gelmemektedir.'
          },
          {
            num: 39,
            text: 'Afetler karşısında ortaya çıkan toplumsal yıkım, yalnızca doğa olaylarının kaçınılmaz sonucu olarak değerlendirilemez. Bilimsel planlamadan uzak kentleşme, yapılaşma tercihleri, kamusal denetimin yetersizliği ve toplumsal eşitsizlikler afetlerin sonuçlarını ağırlaştırmaktadır. İklim krizi, yanlış planlama ve uygulamaların, idari sorumlulukların ve sermaye merkezli yatırım tercihlerinin üzerini örten bir gerekçeye dönüştürülemez. Afet öncesinde önleyici politikalar, afet sırasında eşit ve etkin kamusal hizmetler, afet sonrasında ise hak temelli, bilimsel ve demokratik yeniden inşa süreçleri güvence altına alınmalıdır.'
          },
          {
            num: 40,
            text: "Hatay'da yaşanan deprem sonrası yeniden inşa süreçlerinde olduğu gibi afetlerin yarattığı yıkımın halkın yeniden mülksüzleştirilmesinin ve sermayeye yeni rant alanları açılmasının gerekçesi haline getirilmesine karşı çıkıyoruz. Barınma hakkı, toprak hakkıyla; yeniden inşa, halk sağlığıyla; yapılaşma, ekolojik bütünlükle karşı karşıya getirilemez. Halkın yaşadığı coğrafyada kalabilme hakkı, kültürel ve toplumsal bağlarının korunması, kadınların ve doğrudan etkilenen bütün toplumsal kesimlerin karar süreçlerine katılması afet adaletinin temel koşullarıdır."
          },
          {
            num: 41,
            text: "Kentler, sermaye birikiminin, turizm yatırımlarının ve gayrimenkul rantının sınırsız alanları haline getirilemez. Kıyılara, kamusal alanlara, yeşil alanlara, gölgeye, temiz suya, güvenli ulaşıma ve insanca barınma koşullarına erişim kent hakkının ayrılmaz parçalarıdır. Antalya'nın kıyılarının, ormanlarının ve su kaynaklarının turizm sermayesinin ihtiyaçları doğrultusunda kullanılması ile turizm emekçilerinin ağır çalışma koşulları aynı ekonomik ilişkinin iki yönüdür. Yıkılan Antalya Müzesi örneği ise kentin tarihsel ve kültürel belleğinin ekonomik ve idari tercihler karşısında nasıl gözden çıkarılabildiğini göstermektedir. Kültürel mirasın ve coğrafi belleğin savunulması, iklim adaletinin ve demokratik kent hakkının asli unsurudur."
          }
        ]
      },
      {
        id: 'bolum-6',
        roman: 'VI',
        shortTitle: 'Çocukların ve Gençlerin Hakları',
        fullTitle:
          'VI. ÇOCUKLARIN VE GENÇLERİN HAKLARI, YAŞAM HAKKI VE GELECEK HAKKI',
        rangeLabel: 'Maddeler 42–47',
        articles: [
          {
            num: 42,
            text: 'Kapitalist üretim ve tüketim düzeninin yarattığı ekolojik yıkım, çocukların ve gençlerin bugününü ve geleceğini tehdit etmektedir. Temiz hava, temiz su, sağlıklı gıda, barınma, sağlık, eğitim, oyun ve dinlenme hakları birbirinden ayrı düşünülemez. Çocukların sağlıklı ve güvenli bir çevrede yaşaması, yalnızca toplumsal bir beklenti değil, anayasal güvence altındaki temel bir haktır.'
          },
          {
            num: 43,
            text: 'İklim krizinin etkileri çocuklar açısından çok yönlüdür. Sağlıklı beslenmeye erişimin zorlaşması, temiz su kaynaklarının azalması, bulaşıcı hastalık risklerinin artması, aşırı sıcaklıkların fiziksel ve ruhsal sağlık üzerindeki etkileri, eğitim süreçlerinin kesintiye uğraması ve güvenli yaşam alanlarının daralması, çocukların yaşamını doğrudan etkilemektedir. Özellikle kız çocukları, yoksulluk içinde yaşayan, engelli, göçmen ya da afet riski yüksek bölgelerde bulunan çocuklar açısından bu etkiler çok daha ağır sonuçlar doğurmaktadır.'
          },
          {
            num: 44,
            text: 'Forum süresince hukukçuların ve akademisyenlerin vurguladığı gibi çocuklar, bütün yasaların üzerinde olan Anayasanın öncelikli muhataplarıdır. Anayasa yalnızca yetişkinlerin haklarını düzenleyen bir metin olarak değil, çocukların hak ve özgürlüklerini güvence altına alan, onların yararına yorumlanması gereken temel hukuk belgesi olarak ele alınmalıdır. Anayasa, Birleşmiş Milletler Çocuk Haklarına Dair Sözleşme ve 5395 sayılı Çocuk Koruma Kanunu; çocukların yaşama, gelişme, korunma, eğitim, sağlık, ayrımcılığa uğramama ve katılım haklarını güvence altına almaktadır. Çocuğun üstün yararı, bütün kamusal kararların temel ölçütü olmalıdır. Çocuklar iklim krizinin sorumlusu olmamakla birlikte sonuçlarını en uzun süre yaşayacak kuşaklardandır. Bu nedenle iklim politikaları, kent planlaması, enerji ve eğitim kararları çocukların bugünkü hakları ve gelecek kuşakların yaşam koşulları gözetilerek belirlenmelidir.'
          },
          {
            num: 45,
            text: 'Çocukların eğitim hakkı, afetler ve iklim politikaları gerekçe gösterilerek ikinci plana itilemez. Her çocuğun eşit, parasız ve nitelikli eğitime erişimi; sağlıklı, güvenli ve erişilebilir okullarda eğitim görmesi devletin anayasal yükümlülüğüdür. Gençlerin de düşüncelerini özgürce ifade etme, örgütlenme, eğitim, çalışma ve kendilerini ilgilendiren karar süreçlerine katılma hakları güvence altına alınmalıdır.'
          },
          {
            num: 46,
            text: 'Yetişkinler olarak sorumluluğumuz, çocuklar adına karar vermekle sınırlı değildir. Onların haklarını tanımak, görüşlerini dinlemek, hak ihlallerine karşı harekete geçmek ve gelecek kuşakların yaşam hakkını savunmak zorundayız. Okullarda, kamu kurumlarında veya yaşam alanlarında ortaya çıkan hak ihlallerinde ilgili kamu kurumlarına ve Kamu Denetçiliği Kurumuna başvurmalı; çocuklar da hak ihlallerine ilişkin, baroların çocuk hakları merkezleri ve hukukçular bu süreçlerde etkin rol üstlenmelidir.'
          },
          {
            num: 47,
            text: 'Çocukların ve gençlerin geleceği sermayenin kâr ve büyüme hedeflerine bırakılamaz. Çocukların ve gençlerin haklarını, yaşamını ve geleceğini korumak yetişkinlerin, devletin ve toplumun ortak sorumluluğudur.'
          }
        ]
      },
      {
        id: 'bolum-7',
        roman: 'VII',
        shortTitle: 'Türler Arası İklim Adaleti',
        fullTitle:
          'VII. İNSAN MERKEZCİLİĞİN AŞILMASI VE TÜRLER ARASI İKLİM ADALETİ',
        rangeLabel: 'Maddeler 48–54',
        articles: [
          {
            num: 48,
            text: 'İklim adaleti anlayışımız, yalnızca insanlar arasındaki ekolojik eşitsizliklerin giderilmesiyle sınırlı değildir. İnsanın doğa üzerindeki tahakkümünün daha adil biçimde paylaşılmasını değil, tahakkümün kendisinin sorgulanmasını esas alıyoruz. İklim politikalarında hayvanlar çoğunlukla yalnızca biyolojik çeşitlilik başlığı altında, tür ve ekosistem düzeyinde ele alınmakta; her bir hayvanın yaşamı ve çıkarı dikkate alınmamaktadır. Hayvanlar, insanlara sağladıkları faydalar, ekonomik değerleri veya ekosistem içerisindeki işlevleri nedeniyle korunması gereken kaynaklar değil, kendi yaşamları bakımından bağımsız hak özneleridir. Yaşam hakkı, bir canlının acı hissetme kapasitesine ya da insan için taşıdığı değere bağlı değildir. Türlerin ve biyolojik çeşitliliğin devamlılığı kadar her bir canlının yaşamı, doğal gereksinimleri ve yaşam alanı da iklim adaletinin konusudur.'
          },
          {
            num: 49,
            text: 'Hayvanlara yönelik şiddetin ekonomik verimlilik, kamu yararı, kalkınma, güvenlik ve ekolojik yönetim gerekçeleriyle olağanlaştırılmasını reddediyoruz. Endüstriyel hayvancılıkta, su ve arazi kullanımı politikalarında, altyapı projelerinde, savaşlarda ve istilacı türlere yönelik itlaf uygulamalarında hayvanların yaşamı, kaçınılmaz bir bedel olarak görülmektedir. Hayvanların mağdur olarak tanınmaması ve karar süreçlerinde temsil edilmemesi, bu zararın sorgulanmadan sürmesine yol açmaktadır. Endüstriyel hayvancılık, hayvanların yaşamlarının ve biyolojik varoluşlarının sermaye birikimine tabi kılınmasının en sistematik biçimlerinden biridir ve iklim krizini de derinleştirmektedir. Hayvan refahının iyileştirilmesi önemli olmakla birlikte, hayvanları sömürü ilişkilerine mahkum eden koşulların kendisi de sorgulanmalıdır.'
          },
          {
            num: 50,
            text: 'Sokakta yaşayan hayvanların yaşam hakkını ortadan kaldıran, onları toplumsal yaşamdan dışlayan ve yaşamlarını tehdit eden uygulamaları kabul etmiyoruz. Hayvanlara yönelik şiddet, istismar, sömürü ve kötü muameleyle mücadele edilmesini; bakım, beslenme, kısırlaştırma ve rehabilitasyon çalışmalarının bilimsel, etik ve kamusal sorumluluk temelinde yürütülmesini savunuyoruz.'
          },
          {
            num: 51,
            text: 'İklim krizinin yol açtığı kuraklık, orman yangını, sel ve aşırı sıcaklar gibi etkiler, hayvanların yaşamını ve yaşam alanlarını doğrudan tehdit etmektedir. Afet risk planlarının, kuraklık yönetiminin ve iklim uyum politikalarının, yalnızca insanları ve ekonomik varlıkları değil, yabani, sokakta yaşayan ve üretim amacıyla tutulan hayvanları da kapsamasını talep ediyoruz. Bu alanlarda hayvanların bakımı, korunması ve tahliyesine ilişkin kamusal sorumluluk açıkça tanımlanmalıdır.'
          },
          {
            num: 52,
            text: 'Şirketlerin ve kamu kurumlarının faaliyetlerinin hayvanlar ve yaşam alanları üzerindeki etkilerinin çevresel ve sosyal sorumluluk raporlamasında, çevresel etki değerlendirmelerinde ve yatırım kararlarında şeffaf biçimde ortaya konulmasını talep ediyoruz. Hayvanların yaşamına ve yaşam alanlarına yönelik zarar, tazmin edilerek meşrulaştırılabilecek bir maliyet kalemi değildir. Bu nedenle zararın telafisine değil, öncelikle zararın önlenmesine dayanan bir yaklaşımı savunuyoruz.'
          },
          {
            num: 53,
            text: 'Hayvanların hukuk düzenindeki konumu, onlara yönelik koruma anlayışını belirleyen temel unsurlardan biridir. Hayvanların mülkiyet konusu olan eşyaya benzer bir rejime tabi tutulması yaklaşımını değiştiren; hayvanları kendi yaşamı ve çıkarları bulunan canlılar olarak tanıyan, bu çıkarların korunmasını yalnızca refah düzenlemelerine bırakmayan bir hukuki çerçeve talep ediyoruz. Bu çerçevede hayvanların yaşam hakkının ve yaşam alanlarının korunmasının güvence altına alınmasını, hayvanlara yönelik ihlallerde etkili yaptırımların uygulanmasını, hayvan hakları alanında çalışan kurum ve kuruluşların hayvanlar adına hukuki yollara başvurabilmesini ve mağdur sıfatıyla sürece katılabilmesini savunuyoruz.'
          },
          {
            num: 54,
            text: 'Kendi adına söz alamayan hayvanların çıkarlarının, iklim politikalarının planlama, etki değerlendirmesi ve karar aşamalarında temsil edilmesini talep ediyoruz. Türler arası iklim adaleti, hayvanların yalnızca korunan bir kaynak olarak değil, çıkarları gözetilen özneler olarak karar süreçlerinde yer aldığı demokratik kamusal alanlarla mümkündür.'
          }
        ]
      },
      {
        id: 'bolum-8',
        roman: 'VIII',
        shortTitle: 'Hukuk Devleti ve Hukuki Mücadele',
        fullTitle:
          'VIII. HUKUK DEVLETİ, EKOLOJİK HAKLAR VE HUKUKİ MÜCADELENİN DÖNÜŞTÜRÜCÜ NİTELİĞİ',
        rangeLabel: 'Maddeler 55–60',
        articles: [
          {
            num: 55,
            text: "Demokratik hukuk devletinin varlığı iklim adaleti mücadelesinin en önemli zeminlerinden birini teşkil etmektedir. Türkiye Cumhuriyeti Anayasası'nın çevrenin, ormanların, kıyıların, tarım alanlarının ve kültürel varlıkların korunmasına ilişkin hükümleri bir bütün olarak değerlendirilmeli; devletin çevreyi koruma, geliştirme ve ekolojik yıkımı önleme yükümlülükleri etkin biçimde uygulanmalıdır. Devletin doğal varlıklar üzerindeki egemenliği sınırsız tasarruf yetkisi değil, yaşamı koruma sorumluluğu olarak yorumlanmalıdır. Hukuk devleti anlayışı biyosferin bütünlüğünü, doğanın hak özneliğini ve yaşamın ekolojik koşullarını kapsayacak biçimde geliştirilmelidir."
          },
          {
            num: 56,
            text: "Kamu yararı ve üstün kamu yararı kavramlarının şirketlerin yatırım faaliyetlerini meşrulaştırmak amacıyla araçsallaştırılmasına karşı çıkıyoruz. Acele kamulaştırmalar, süper izin uygulamaları, çevresel koruma güvencelerini aşındıran yasal düzenlemeler ve şirketlere ayrıcalık sağlayan idari işlemler etkin anayasal ve yargısal denetime tabi tutulmalıdır. Türkiye'nin uluslararası iklim ve çevre yükümlülükleriyle çelişen iç hukuk düzenlemeleri yeniden ele alınmalıdır. Anayasal güvenceler, doğal varlıkların ekonomik faaliyetlere tahsis edilmesinin değil, yaşamın ve müştereklerin korunmasının hukuksal dayanağı olarak uygulanmalıdır."
          },
          {
            num: 57,
            text: "İklim kriziyle mücadele, gönüllü taahhütlere, siyasi açıklamalara, yaptırımdan yoksun strateji belgelerine ve piyasa mekanizmalarına bırakılamaz. Türkiye'nin İklim Kanunu, bilimsel verilere dayanan, niceliksel, takvime bağlanmış ve yargısal denetime elverişli mutlak emisyon azaltım yükümlülüklerini içerecek biçimde yeniden düzenlenmelidir. Ulusal Katkı Beyanları ile iklim stratejileri ve eylem planlarının bağlayıcılığı ve dava edilebilirliği güvence altına alınmalıdır. Uluslararası iklim hukukunda ve insan hakları yargısında ortaya çıkan gelişmeler, devletlerin yükümlülüklerinin somutlaştırılması ve etkili hukuki mücadele araçlarının geliştirilmesi bakımından değerlendirilmelidir."
          },
          {
            num: 58,
            text: 'Çevre davalarında adalete erişimin önündeki ekonomik ve usuli engeller kaldırılmalıdır. Doğrudan etkilenen yurttaşların, toplumsal örgütlerin, meslek kuruluşlarının ve yaşam savunucularının kolektif hak arama olanakları güçlendirilmelidir. Yürütmenin durdurulması kararlarının alınmasına kadar doğal yaşam alanlarının geri dönülemez biçimde tahrip edilmesi, hukuksal korumanın etkisiz bırakılmasıdır. İhtiyat ve önleme ilkelerine dayalı geçici hukuki koruma mekanizmaları güçlendirilmeli; mahkeme kararlarının uygulanmaması veya yeni ÇED süreçleriyle etkisizleştirilmesine son verilmelidir. Yargısal denetimin etkinliği, yalnızca verilen kararlarla değil, ekolojik zararın gerçekten önlenip önlenemediğiyle değerlendirilmelidir.'
          },
          {
            num: 59,
            text: 'Hukukun üretilmesi, devletlerin, yasama organlarının ve uzmanların tekeline bırakılamaz. Yerellerin, köylülerin, yerli toplulukların ve yaşam savunucularının kuşaklar boyunca geliştirdikleri bilgi birikimi, bilimsel ve hukuksal bilgiyle buluşturulmalıdır. Halk yalnızca hukukun koruduğu veya kendisine hukuk uygulanan bir topluluk değil, hukuk üretiminin de öznesi olmalıdır.'
          },
          {
            num: 60,
            text: 'Hukuki mücadele, toplumsal mücadelenin yerine geçen değil, onu bütünleyen bir mücadele alanıdır. Baroların, avukatların ve hukuk akademisyenlerinin sorumluluğu yalnızca mevcut hukuk kurallarını uygulamakla sınırlı değildir. Hukukun yaşamdan yana yorumlanması, yeni hakların tanınması, yeni demokratik güvencelerin geliştirilmesi ve hukuksal bilginin toplumsallaştırılması da bu sorumluluğun parçasıdır. Barolar arasında ekoloji davalarına, stratejik iklim davalarına ve yaşam savunucularının korunmasına yönelik kalıcı hukuki dayanışma mekanizmaları geliştirilmelidir.'
          }
        ]
      },
      {
        id: 'bolum-9',
        roman: 'IX',
        shortTitle: 'Ekoloji Savunucuları ve Hafıza',
        fullTitle:
          'IX. EKOLOJİ SAVUNUCULARI İÇİN ÖZGÜRLÜK VE ADALET, BİLGİ HAKKI VE MÜCADELE HAFIZASI',
        rangeLabel: 'Maddeler 61–65',
        articles: [
          {
            num: 61,
            text: "Cihan Eren'i, Metin Lokumcu'yu, Ali Ulvi Büyüknohutçu'yu, Aysin Büyüknohutçu'yu, Reşit Kibar'ı, Hakan Tosun'u, İliç'te yaşamını yitiren Uğur Yıldız'ı ve bütün maden emekçilerini; Brezilya'da katledilen Dilma Ferreira'yı ve dünyanın dört bir yanında yaşamı savunurken hayatlarını kaybeden bütün mücadele insanlarını saygıyla anıyoruz. Onların mücadeleleri yalnızca yakınlarının ve yaşadıkları coğrafyaların değil, bütün iklim adaleti hareketinin ortak tarihsel hafızasıdır. Adalet arayışlarını kendi mücadelemiz olarak görüyor, cezasızlığa karşı mücadeleyi tarihsel bir sorumluluk olarak üstleniyoruz."
          },
          {
            num: 62,
            text: 'Yaşam savunucularına yönelik tehdit, şiddet, cinayet, hukuki ve ekonomik yıldırma faaliyetleri; emekçilerin ve çocukların yaşamını kaybettiği iş cinayetleri ve ekolojik facialar bütün boyutlarıyla etkin biçimde soruşturulmalıdır. Soruşturmalar yalnızca doğrudan faillerle sınırlı tutulmamalı; varsa azmettiriciler, şirket yöneticileri, izin ve ruhsatlandırma süreçlerinde görev alanlar ile kamu makamlarının sorumlulukları da ortaya çıkarılmalıdır. Yaşam savunucularına karşı açılan stratejik yıldırma davalarına karşı hukuki güvenceler geliştirilmeli; toplantı ve gösteri yürüyüşü hakkı, ifade özgürlüğü, örgütlenme özgürlüğü ve savunma hakkı korunmalıdır.'
          },
          {
            num: 63,
            text: 'Yaşam savunucularının korunması, bireysel güvenlik tedbirlerine indirgenemez. Mücadelelerin belirli kişiler üzerinden yürütülmesi ve bu kişilerin yalnızlaştırılması karşısında kolektif güvenlik, ortak sorumluluk ve dayanışma esas alınmalıdır. Yerel mücadelelerin birbirlerinin davalarını ve mücadelelerini sahiplenmeleri, yaşam savunucularının ailelerinin uzun vadeli hukuki ve toplumsal dayanışmayla desteklenmeleri sağlanmalıdır. Hiçbir yaşam savunucusunun, hiçbir işçi ailesinin ve hiçbir yerel mücadelenin adalet arayışı kendi coğrafyasına terk edilememelidir.'
          },
          {
            num: 64,
            text: 'Halkın bilme hakkı iklim adaletinin ön koşullarından biridir. Medya sahipliğinin sermaye ilişkileri içerisinde yoğunlaşması, çevresel bilgiye erişimin engellenmesi, gazetecilerin ve bilim insanlarının faaliyetleri nedeniyle baskıya uğramaları ekolojik yıkımın görünmez kılınmasına hizmet etmektedir. Ekoloji haberciliğinin bağımsızlığı korunmalı; çevresel verilerin, şirket faaliyetlerinin, ruhsatların, kamu teşviklerinin ve denetim sonuçlarının kamuoyuna açıklanması sağlanmalıdır. Bilgiye erişim, karar alma süreçlerine katılım ve çevresel konularda adalete erişim hakları ulusal ve uluslararası düzeyde güçlendirilmelidir.'
          },
          {
            num: 65,
            text: "Ekoloji mücadelelerinin hafızası yalnızca yaşanan facialardan, kaybedilen yaşamlardan ve uğranılan haksızlıklardan oluşmamaktadır. Bergama'dan bugüne halkın örgütlü mücadelesiyle elde edilen kazanımlar, önlenen ekolojik yıkımlar, korunan yaşam alanları ve geliştirilen kolektif üretim deneyimleri de bu hafızanın parçasıdır. Bağımsız gazeteciler, bilim insanları, hukukçular ve yerel mücadelelerin ortak çalışmalarıyla bu tarihsel birikim belgelenmeli ve toplumsallaştırılmalıdır. Halkın kendi mücadele deneyimlerinden öğrenmesi ve kazanımlarının farkında olması, gelecekteki mücadelelerin en önemli dayanaklarından biridir."
          }
        ]
      },
      {
        id: 'bolum-10',
        roman: 'X',
        shortTitle: 'Savaşlara ve Emperyalizme Karşı Dayanışma',
        fullTitle:
          'X. SAVAŞLARA, EMPERYALİZME VE SÖMÜRGECİLİĞE KARŞI ULUSLARARASI DAYANIŞMA',
        rangeLabel: 'Maddeler 66–68',
        articles: [
          {
            num: 66,
            text: 'İklim adaleti mücadelesi antiemperyalist ve savaş karşıtı bir mücadeledir. Savaşlar, işgaller, silahlanma ve militarizm yalnızca insan yaşamını değil; toprağı, suyu, tarımsal üretimi, ormanları, hayvanların yaşam alanlarını ve halkın kendi yaşamlarını yeniden kurabilme olanaklarını da tahrip etmektedir. Emperyalist müdahalelerin iklim ve ekosistemler üzerindeki etkilerinin görünmez kılınmasına, savaş ekonomisinin yarattığı ekolojik maliyetlerin halka ve bütün canlılara yüklenmesine karşı çıkıyoruz. Silahlanmaya ayrılan kaynaklar halkın temel ihtiyaçlarına, ekolojik onarıma ve iklim krizine karşı toplumsal dönüşüme yönlendirilmelidir.'
          },
          {
            num: 67,
            text: "Filistin'den Sudan'a, Kongo'dan Latin Amerika'ya, dünyanın farklı coğrafyalarında savaşlara, sömürgeciliğe, mülksüzleştirmeye ve doğal varlıkların yağmalanmasına karşı mücadele eden dünya halklarıyla dayanışma içerisindeyiz. Dünya halklarının kendi geleceklerini, üretim biçimlerini ve yaşam alanlarını belirleme haklarını savunuyoruz. Barış, iklim adaleti mücadelesine sonradan eklenen bir dayanışma konusu değil, onun kurucu unsurlarından biridir. Savaşsız, sömürüsüz ve doğayla barışık bir dünyanın kurulması ortak mücadelemizin tarihsel hedefidir."
          },
          {
            num: 68,
            text: "La Via Campesina'nın ve Brezilya Barajlardan Etkilenen İnsanlar Hareketi'nin Forumumuza taşıdığı mücadele deneyimleri, farklı coğrafyalarda yaşayan halkların da ortak sorunlar karşısında nasıl ortak mücadeleler geliştirebildiklerini göstermiştir. Uluslararası dayanışmanın diplomatik ilişkilerle, akademik iş birlikleriyle veya profesyonel sivil toplum faaliyetleriyle sınırlandırılmasına karşı; köylülerin, işçilerin, kadınların, yaşam savunucularının ve yerel mücadele hareketlerinin doğrudan birbirleriyle kurdukları ilişkileri esas alıyoruz. Yerellerden evrensele uzanan bir iklim adaleti hareketi, halk dayanışmalarına dayanmalıdır."
          }
        ]
      },
      {
        id: 'bolum-11',
        roman: 'XI',
        shortTitle: 'COP31 Sonrası Birleşik Mücadele',
        fullTitle:
          'XI. COP31 SONRASINDA İKLİM ADALETİ FORUMU: BAĞIMSIZ, HALKÇI VE BİRLEŞİK MÜCADELE',
        rangeLabel: 'Maddeler 69–76 & Son Söz',
        articles: [
          {
            num: 69,
            text: 'İklim Adaleti Forumu, kendisini resmi COP süreçlerinin tamamlayıcısı, bu süreçlere toplumsal meşruiyet sağlayan bir yapı ya da halkın taleplerini egemen karar mekanizmalarına ileten bir aracı olarak görmemektedir. Amacımız, halkın kendi iklim adaleti perspektifini, mücadele araçlarını ve ortak sözünü doğrudan oluşturmasıdır. İklim mücadelesinin diplomatik konferansların takvimine hapsedilmesini, halkın kendi geleceği üzerindeki söz ve karar hakkını devletlere, şirketlere ve profesyonel temsil mekanizmalarına devredilmesini reddediyoruz. COP31 bizim için bir son değil, yerellerden evrensele uzanan mücadelemizin yeni bir örgütlenmesidir.'
          },
          {
            num: 70,
            text: 'COP31 sona ermiş olsa da iklim krizi sona ermeyecektir. Çünkü iklim krizini yaratan kapitalist-emperyalist sistemin sınırsız büyüme ve sermaye birikimine dayalı işleyişi varlığını sürdürmektedir. Doğal varlıkların talanı, fosil yakıtlara bağımlılık, şirketlerin kâr politikaları, emek sömürüsü, mülksüzleştirme ve uluslararası eşitsizlikler bu sistemin yapısal sonuçlarıdır. Bu düzen değişmeden iklim krizinin nedenleri ortadan kalkmayacaktır.'
          },
          {
            num: 71,
            text: 'İklim adaleti mücadelesinin bağımsızlığını; politik, düşünsel, örgütsel ve mali bağımsızlığın bir bütünü olarak görüyoruz. Ulusal ve uluslararası devlet, şirket ve sivil toplum fonlarına dayalı profesyonel örgütlenme modelleri yerine halkın gönüllü emeğini, dayanışmasını ve kolektif üretimini esas alıyoruz. Mücadelenin gündeminin, önceliklerinin ve kararlarının fon sağlayıcılar, şirketler veya uluslararası kurumlar tarafından belirlenmesini reddediyoruz.'
          },
          {
            num: 72,
            text: 'Yerel mücadelelerin kendi coğrafyalarıyla sınırlı kalmasının, ortak ekonomik ve siyasal ilişkiler karşısında yeterli olmadığını biliyoruz. Bir köyün suyu başka bir kentin gıdasıyla, bir bölgenin ormanı başka bir bölgenin iklimiyle, bir işçinin çalışma koşulları bütün toplumun yaşam koşullarıyla bağlantılıdır. Toprağını savunan köylünün, grevdeki işçinin, su hakkı için mücadele eden yurttaşın, emeğini görünür kılan kadının, yaşam alanlarını savunan gencin ve gelecek kuşakların, hayvanların yaşam hakkı için mücadele edenlerin direnişleri ortak bir mücadelenin parçalarıdır. Mücadelenin özü; yerel mücadelelerin kendi özgünlüklerini ve örgütsel özerkliklerini koruyarak ulusal ve uluslararası dayanışma ağları oluşturması, kolektif mücadelesi, kurulacak yeni yaşanabilir bir dünyanın bugünkü maddi ve toplumsal temelidir.'
          },
          {
            num: 73,
            text: 'İnsanları, hayvanları ve bütün ekosistemi ortak yaşamın ayrılmaz parçaları olarak görüyoruz. Doğayı yalnızca insanın kullanımına sunulmuş bir kaynak olarak değerlendiren anlayışı reddediyoruz. İklim adaleti mücadelesini gelecek kuşakların, hayvanların ve bütün canlıların yaşam hakkını savunan bir mücadele olarak ele alıyoruz. Kapitalist-emperyalist sistemin yarattığı ekolojik yıkıma; savaşlara, sömürüye, eşitsizliklere, mülksüzleştirmeye ve bütün tahakküm ilişkilerine karşı mücadeleyi bir bütün olarak görüyoruz.'
          },
          {
            num: 74,
            text: 'Uluslararası İklim Adaleti Forumu olarak; yaşamın sermaye birikimine tabi kılınmasına, doğanın ve emeğin metalaştırılmasına, halkın mülksüzleştirilmesine ve bütün canlıların yaşam hakkını tehdit eden sömürü ilişkilerine karşı mücadelemizi sürdüreceğimizi ilan ediyoruz. Mücadelemiz yalnızca yok edilmekte olanı korumakla sınırlı değildir; yaşamın müşterek olduğu, üretimin kâr için değil toplumsal ihtiyaçlar için gerçekleştirildiği, halkın kendi gelecekleri üzerinde söz ve karar sahibi olduğu, bütün canlıların yaşam hakkının güvence altına alındığı eşitlikçi, özgür ve demokratik bir dünyanın birlikte kurulması içindir.'
          },
          {
            num: 75,
            text: "Uluslararası İklim Adaleti Forumu'nun ortaya koyduğu bu tespitler, talepler ve mücadele perspektifi, COP31 sonrasında sürdürülecek çalışmalarımızın temel ilke ve esaslarını oluşturmaktadır. Önümüzdeki dönemde öncelikli hedefimiz, mevcut yerel forumların güçlendirilmesi, yeni yerel forumların kurulması ve ülkemizin dört bir yanındaki yaşam mücadelelerinin kendi özgünlüklerini ve örgütsel özerkliklerini koruyarak ortak bir mücadele hattında buluşmasıdır."
          },
          {
            num: 76,
            text: "İklim Adaleti Forumu'nun örgütlenme anlayışının temelini yataylık, tabandan katılım, demokratik işleyiş, kolektif sorumluluk, mali ve siyasal bağımsızlık, gönüllü emek ve halk dayanışması oluşturmaktadır. Yerel forumların, çalışma gruplarının ve inisiyatiflerin ilişkilerini merkezi ve hiyerarşik bir yapı oluşturmak yerine, yerellerin öznelliğini ve ortak mücadele kapasitesini güçlendirecek biçimde geliştirmeyi esas alıyoruz. Farklı mücadelelerin kendi politik ve örgütsel bağımsızlıklarını koruyarak ortak talepler etrafında birleşmesini savunuyoruz."
          }
        ],
        closingParagraphs: [
          'Bilimsel ve mesleki uzmanlığın mücadeleye katkısını önemsiyor; ancak uzmanların halk adına karar verdiği hiyerarşik ve temsilci örgütlenme anlayışını reddediyoruz. Mücadelenin gerçek öznesi, yaşamı üreten, savunan ve dönüştüren halktır.',
          'Bizler, yalnızca yok edilmekte olanı korumak için değil, henüz kurulmamış olanı birlikte yaratmak için mücadele ediyoruz. Yaşamın müşterek olduğu, üretimin kâr için değil toplumsal ihtiyaçlar için gerçekleştirildiği, doğal varlıkların kamusal mülkiyet ve toplumsal denetim altında korunduğu, halkın kendi geleceği üzerinde söz ve karar sahibi olduğu, bütün canlıların yaşam hakkının güvence altına alındığı eşitlikçi, özgür ve demokratik bir dünyanın mümkün olduğuna inanıyoruz.',
          'Bu dünyayı egemenlerin vaatlerinden, şirketlerin projelerinden ve diplomatik müzakerelerden beklemiyoruz. Kendi mücadelemizle, kendi emeğimizle, kendi irademizle ve dayanışmamızla, yerellerden evrensele birlikte kuracağız. Kapitalist-Emperyalist Sömürü Düzenine Karşı; Kamucu, Demokratik, Eşitlikçi ve Halkın Söz Sahibi Olduğu Bir Yaşam İçin Mücadeleyi Büyütüyoruz!'
        ],
        closingSlogans: [
          'COP31 bitti, mücadele sürüyor!',
          'YAŞAMI SAVUNACAĞIZ, GELECEĞİMİZİ BİRLİKTE KURACAĞIZ!'
        ],
        signature: 'ULUSLARARASI İKLİM ADALETİ FORUMU'
      }
    ]
  },
  en: {
    lang: 'en',
    badge: '15–17 November 2026 · Antalya, Türkiye',
    title: 'FINAL DECLARATION OF THE INTERNATIONAL CLIMATE JUSTICE FORUM',
    dateLocation: '15–17 November 2026 / ANTALYA',
    subtitle:
      'At the Threshold of Our Times, on the Side of Life: A Common Struggle for Climate Justice, from the Local to the Global!',
    coverQuote:
      'We struggle not only to protect what is being destroyed, but also to create together what has yet to be built.',
    pdfUrl: '/uploads/international-climate-justice-forum-final-declaration-en.pdf',
    pdfFilename: 'International-Climate-Justice-Forum-Final-Declaration-EN.pdf',
    shareUrl: 'https://iklimadaleti.org/declaration',
    ui: {
      tocTitle: 'Chapters & Contents',
      allSectionsBtn: 'Full Text (76 Articles)',
      searchPlaceholder: 'Search articles or keywords...',
      clearSearch: 'Clear',
      articlePrefix: 'Art.',
      downloadPdf: 'Download PDF (EN)',
      printBtn: 'Print',
      shareWhatsapp: 'Share on WhatsApp',
      shareTwitter: 'X (Twitter)',
      copyLink: 'Copy Link',
      copiedLink: 'Link Copied!',
      signCta: 'Sign the Call',
      readTimeLabel: '76 Articles · 11 Chapters',
      noResults: 'No matching articles found.',
      otherDeclarationsHeading: 'Regional & Local Forum Declarations (Archive)'
    },
    chapters: [
      {
        id: 'giris',
        roman: 'Intro',
        shortTitle: 'Introduction & Process Assessment',
        fullTitle: 'INTRODUCTION & ASSESSMENT OF THE PROCESS (COP31 AND COLLECTIVE STRUGGLE)',
        rangeLabel: 'Articles 1–12',
        articles: [
          {
            num: 1,
            text: 'The International Climate Justice Forum, held in Antalya on 15–17 November 2026, has concluded. The Climate Justice Forum process began on 28 January 2026 in response to a call from the Antalya Bar Association and grew through local and regional forums across the country. Over three days, participants discussed the causes of the climate crisis, the social and ecological destruction it produces, those responsible for this destruction, and the possibilities for collective struggle. This final declaration emerged from a detailed examination and synthesis of the perspectives brought to these events and the wider process from different fields, above all through the People’s Platform, seeking to identify their essential substance.'
          },
          {
            num: 2,
            text: 'The International Climate Justice Forum brought together workers, peasants, small-scale producers, women, animal rights defenders, young people, pensioners, lawyers, scientists, journalists, trade unions, professional organisations, democratic mass organisations, ecology movements and rights defenders from different cities, professions and fields of struggle. The gathering was organised not as a conference at which only experts spoke, but as a space of struggle in which the people, those who live by their labour, and those defending nature and their territories could speak directly for themselves. Struggles extending from the mountains of the Black Sea region to the olive groves of the Aegean, from the agricultural lands of Thrace to the steppes of Central Anatolia, from the forests of Marmara to the river basins of Eastern and South-Eastern Anatolia, and from the Mediterranean coast to other parts of the world came together in Antalya.'
          },
          {
            num: 3,
            text: 'The Forum process began with the Great Climate Justice March, setting off from outside the unlawfully demolished Antalya Museum. The People’s Platform that followed and two days of Forum sessions brought different experiences of struggle and demands onto common ground. Discussions addressed the commodification of nature, the relationship between growth and capital accumulation, justice in ecological struggles, global disasters, public ownership and provision in climate policy, animals’ status as rights-bearing subjects and the normalised system of exploitation and violations inflicted upon them, independence and democracy, gender and climate justice, and the possibilities for legal struggle. This gathering demonstrated once again that the climate crisis is more than an environmental problem or a future threat. It is a historical and structural problem generated by the capitalist-imperialist system and its organisation around limitless growth, profit and capital accumulation.'
          },
          {
            num: 4,
            text: 'The capitalist organisation of production and consumption turns nature and labour into instruments of capital accumulation. Competition between imperialist powers, struggles for control over energy and raw materials, and the division of markets deepen this destruction. Across mining, energy, agriculture, transport, construction, industry and many other sectors, natural wealth and labour are used to generate ever greater profits. The plunder of nature, the exploitation of labour and the destruction of territories are inseparable consequences of this system. The costs are borne by working people, the poor, women, animals and the people as a whole, rather than by the owners of capital.'
          },
          {
            num: 5,
            text: 'The climate crisis and the structural problems it brings threaten the right to life, working conditions, housing, nutrition, health, education, and access to clean water and air. They deepen existing class, social and international inequalities. Responsibility for the climate crisis must not, however, be attributed equally to humanity as a whole. Those who profit most from the relations of production and consumption that generate the crisis are not the same as those who suffer its harshest consequences. To treat the climate crisis separately from the workings of the capitalist-imperialist system therefore obscures its actual causes and those responsible.'
          },
          {
            num: 6,
            text: 'Working people, the poor, women, children, young people, older people, disabled people, LGBTI+ people, animals, small-scale producers, peasants and, ultimately, local communities whose territories are being plundered bear the heaviest costs of the crisis. Droughts, wildfires, floods, extreme heat, disasters, and food and water crises deepen existing inequalities, intensify rights violations and worsen living conditions. The climate crisis is therefore also a question of class, social, economic and political justice. Climate justice cannot be achieved through technical solutions, carbon trading, market mechanisms or voluntary corporate commitments without addressing the crisis’s actual causes and those responsible.'
          },
          {
            num: 7,
            text: 'Policies that subordinate nature and life to market interests and turn ecological destruction into a new source of profit offer no solution. On the contrary, they continually reproduce the crisis, while the system uses narratives of risk and crisis to open up new opportunities for rent extraction and exploitation. Genuine climate justice requires a social transformation that places labour and nature before capital’s calculations of profit. Phasing out fossil fuels, public stewardship of natural wealth, public responsibility, ending the exploitation of nature and speciesist policies towards animals, and ensuring that people have a say and decision-making power over their own lives are essential elements of this transformation. Climate policy must be determined by society’s shared needs and the right to life, rather than the interests of companies and capital groups.'
          },
          {
            num: 8,
            text: 'COP31 ended on 22 November 2026 without agreement even on a general political outcome document, exposing once again the impasses of the existing international climate regime. The government’s attempt to turn COP31 into a major spectacle of publicity and legitimation, as part of the rule of capital and dominant climate politics, came up against social realities and ended in deadlock. The process, which ended in what can be described as a fiasco because it sought a solution to the climate crisis within the interests of the capital that generates it, also marked the inevitable failure of the strategy of balancing competing interests. The final efforts made before the eyes of the world to overcome the existing crisis of governability also proved fruitless, in part because of conduct that fell short even of diplomatic conventions on the part of Murat Kurum, President of the 31st Conference of the Parties to the United Nations Framework Convention on Climate Change (COP31) and Minister of Environment, Urbanisation and Climate Change of the Republic of Türkiye.'
          },
          {
            num: 9,
            text: 'This negotiating order, which avoids confronting the root causes of the climate crisis and has failed to establish a collective commitment to phasing out fossil fuels, has also fundamentally excluded people’s right to a say and to make decisions. The planet’s future has long since passed the point at which it can be entrusted to closed-door diplomatic bargaining and the interests of capital groups. The debate on climate justice has outgrown any attempt to confine it to diplomatic negotiating tables or the comfortable conference rooms of five-star hotels. Its proper ground is the democratic public spaces in which the people who produce and sustain life participate directly.'
          },
          {
            num: 10,
            text: 'The COP31 process has also made it necessary to examine the limits of professionalised, NGO-style civil society politics (‘NGO-ism’) in ecological struggles. Funding and project relationships are more than a question of finance. Who sets the movement’s agenda, how priorities are established, and who makes decisions and by what methods are central to this discussion. An approach that reduces social struggle to funding cycles, project targets and professional representation weakens people’s say and decision-making power over their own struggles. Just as the COP process has demonstrated the failure of its methods, project-based practices organised around the idea of an alternative summit have also proved unable to establish continuity with people’s struggle for climate justice, revealing a fundamental disconnection.'
          },
          {
            num: 11,
            text: 'The Climate Justice Forum has therefore carried out its work without drawing on any national or international funds, relying on voluntary labour, horizontal organising, collective resolve and popular solidarity. This experience has demonstrated in practice that a struggle independent of capital and funding relationships can be organised and sustained. Genuine internationalism in the struggle for climate justice is rooted in local communities struggling in their own territories. Internationalism extends beyond representatives from different countries gathering in the same room or the expansion of international institutional networks. It means workers, peasants, women and communities across different regions bringing their struggles together on a common ground of equality, mutual solidarity and collective struggle.'
          },
          {
            num: 12,
            text: 'The Climate Justice Forum has accordingly placed local struggles at the centre of its work since 28 January 2026. The Great Climate Justice March set off from outside Antalya Museum, which was demolished on 15 November 2026. The march, the People’s Platform and the Forum sessions gave concrete expression to this approach. Local struggles came together as direct, constitutive subjects of the climate justice movement, rather than as communities spoken for by others or merely offered solidarity. The coming together of struggles from the Black Sea to the Aegean, from Thrace to Central Anatolia, from Marmara to Eastern and South-Eastern Anatolia, and from the Mediterranean to other parts of the world once again demonstrated the importance of solidarity extending from the local to the global.'
          }
        ],
        bridgeStatement:
          'Drawing on the intellectual and collective experience developed through the International Climate Justice Forum, we publicly declare the following assessments, demands and perspective for struggle.'
      },
      {
        id: 'bolum-1',
        roman: 'I',
        shortTitle: 'Historical & Class Character',
        fullTitle:
          'I. THE HISTORICAL AND CLASS CHARACTER OF THE CLIMATE CRISIS: LIFE AGAINST CAPITAL ACCUMULATION',
        rangeLabel: 'Articles 13–18',
        articles: [
          {
            num: 13,
            text: 'The climate crisis is not an environmental problem detached from social and historical relations for which all humanity bears equal responsibility. It is a consequence of the capitalist organisation of production, which turns nature, human labour, animals and all the resources that sustain life into instruments of limitless capital accumulation. The destruction of nature and the exploitation of labour are not separate problems, but mutually reinforcing consequences of the same economic system. The struggle for climate justice is therefore not merely an environmental and technical struggle, but also a social, historical, legal, political and class struggle.'
          },
          {
            num: 14,
            text: 'Capitalism is a political-economic system that seeks continually to increase production and profit. This drive conflicts with nature’s finite resources and the planet’s capacity to regenerate. Under capitalism, nature is treated as a storehouse of raw materials available for unlimited use. Forests, streams, pastures, coasts, agricultural land, seas and underground resources are turned into instruments of capital accumulation. The commodification of natural wealth and the subordination of nature and life to market relations are fundamental to an organisation of production driven by profit. This logic fragments ecosystems, destroys habitats and territories, and undermines the natural conditions that make life possible.'
          },
          {
            num: 15,
            text: 'This plunder of natural wealth cannot be explained solely by economic choices made at national level. In a global economic order shaped by relations of imperialist hegemony, competition over the control of energy, minerals and raw materials, access to these resources and the division of markets deepens ecological destruction. As the economic and political power of finance capital, the arms industry, major technology companies and extractive sectors grows, people’s say and decision-making power over their own lives are weakened. Working people, women, peasants, the poor, animals and future generations bear the costs of the economic and ecological destruction generated by capital accumulation. Imposing these costs on broad sections of society is a normal consequence of how the capitalist order operates, rather than a malfunction of the system.'
          },
          {
            num: 16,
            text: 'The plunder of nature in Akbelen, İkizdere and across the country is the outcome of policies that organise natural wealth around the needs of capital. Energy, mining, tourism, construction and infrastructure projects proceed in the name of investment and growth while their ecological and social effects are disregarded, public participation in decisions is obstructed, and those defending their territories face repression. Ecological destruction is inseparable from restrictions on democratic rights and freedoms, authoritarianism and deepening social inequalities. Climate justice cannot be achieved within a social order in which companies use natural wealth for their own interests, capital enjoys legal and political privileges, and people are subjected to repression for defending their own territories.'
          },
          {
            num: 17,
            text: 'Protecting nature requires more than designating protected areas or taking measures to reduce environmental harm. Decisions about how natural wealth is used, in whose interests it is managed and which social needs take priority must be made democratically and publicly. What is produced, how much is produced and whose needs production serves must be determined through public participation in decision-making. Production that damages nature and fails to meet society’s genuine needs must be abandoned. Basic needs such as housing, nutrition, health, education and energy must be met through public responsibility rather than the pursuit of profit. Wealth and resources must be distributed fairly, and production must be planned around social needs and subject to democratic oversight.'
          },
          {
            num: 18,
            text: 'Genuine ecological transformation requires freeing labour and nature from their subordination to capital accumulation. Natural wealth constitutes shared sources of life for all living beings, rather than resources available for companies and capital groups to exploit for profit. Climate justice requires a social order in which people have a say and decision-making power over their territories, natural wealth is protected through public responsibility, labour is free from exploitation, and social needs take precedence over profit.'
          }
        ]
      },
      {
        id: 'bolum-2',
        roman: 'II',
        shortTitle: 'COP Processes & Green Capitalism',
        fullTitle:
          'II. A CRITIQUE OF THE DOMINANT CLIMATE REGIME, COP PROCESSES AND GREEN CAPITALISM',
        rangeLabel: 'Articles 19–20',
        articles: [
          {
            num: 19,
            text: 'Although United Nations climate negotiations have acknowledged the scientific reality of the climate crisis, they have failed to address the substance of the problem. The ways in which capitalist production and relations of capital accumulation reproduce the crisis have been excluded from discussion. In COP processes dominated by states and international capital, the climate crisis has been approached in ways that privilege corporate interests, economic competition and struggles for control over natural wealth, with little regard for justice.'
          },
          {
            num: 20,
            text: 'Carbon trading, carbon credits and emissions offsetting mechanisms, presented as solutions at COP meetings, turn nature into new markets and opportunities for financial accumulation rather than protecting it. Presenting fossil fuel companies and capital groups responsible for ecological destruction as partners in climate solutions is part of greenwashing. Green capitalism turns natural wealth, energy resources and ecosystems into new sites of capital accumulation instead of addressing the causes of the crisis. Resolving the climate crisis requires an end to the subordination of climate policy to corporate and capitalist interests and the implementation of policies centred on people’s needs. Energy resources, water, forests, land and other forms of natural wealth must therefore be brought out of private ownership and corporate control and into public ownership. Production and resource use must be organised through democratic public planning and social oversight. Against privatisation and marketisation, we defend an order founded on public ownership in which people have a say in decisions. Climate policy must be determined by the collective will of the people and the public interest, rather than by companies and markets.'
          }
        ]
      },
      {
        id: 'bolum-3',
        roman: 'III',
        shortTitle: 'Public Ownership & Phase-Out of Fossil Fuels',
        fullTitle:
          'III. PUBLIC OWNERSHIP AND PUBLIC PLANNING IN ENERGY AND THE PHASE-OUT OF FOSSIL FUELS',
        rangeLabel: 'Articles 21–28',
        articles: [
          {
            num: 21,
            text: 'Our commitment to public ownership and provision begins with the question, ‘Production for whom, for what purpose, and at what cost?’ We reject the dominance within public policy of the neoliberal approach that makes profitability, competition and rising output the principal measures of success. The social purpose of production, conditions of labour, public health and nature’s capacity to regenerate cannot be excluded from economic calculations. Which activities generate demand for energy and raw materials, whose needs this demand serves and at what cost it is met must be opened to democratic debate. The use of public resources and the direction of investment must be determined with regard to society’s basic needs and ecological conditions.'
          },
          {
            num: 22,
            text: 'The fossil-fuel-based energy system is a fundamental element of the capitalist organisation of production and capital accumulation. Placing energy resources under the control of international capital and private companies deepens the climate crisis while threatening national independence and people’s right to life. Phasing out fossil fuels requires transforming ownership and production relations in energy alongside changing energy sources. This transformation must rest on public ownership of energy resources and infrastructure, democratic public planning, social oversight and the guarantee of energy as a fundamental public right.'
          },
          {
            num: 23,
            text: 'The fossil-fuel-based energy system is a central pillar of capitalist production and the model of limitless growth. Continued dependence on coal, oil and gas, new fossil fuel investments and the use of energy resources for capital accumulation deepen the climate crisis. Energy is a common social good and a fundamental public right, rather than a commodity through which private companies make profits.'
          },
          {
            num: 24,
            text: 'International competition over energy resources and control over resources and markets are important elements of relations of imperialist hegemony. Energy policies are political choices affecting national independence, people’s lives and international inequalities, as well as technical and economic choices. We reject the transfer of control over energy resources, production facilities and distribution infrastructure to international capital and private companies. We oppose policies based on the large-scale extraction and use of natural wealth to meet the needs of global capital accumulation — extractivism. Extending from mining to industrial agriculture and energy investment, this model turns people’s territories into zones of raw material extraction, energy production and export-oriented activity. Land colonialism is perpetuated as domestic and international capital, with state support, establishes control over land ownership, land use and what the land produces. We struggle against the displacement of peasants and local communities from their land, the allocation of pastures and forests to companies, and the abolition of common use rights. Opening new mining sites and allocating vast tracts of land to energy investments in the name of the ‘green transition’ must be understood within these same relations of dispossession.'
          },
          {
            num: 25,
            text: 'Public ownership must be the fundamental principle in energy. Energy resources, production facilities, and transmission and distribution infrastructure must be removed from private corporate ownership and profit-making and organised under public ownership and social oversight. Privatisation, marketisation and corporate dominance in energy production and distribution are incompatible with the public interest. Public ownership must be organised together with the decision-making power of workers and the public. Running state enterprises according to commercial profitability and perpetual growth does not guarantee that social and ecological needs will be met. We defend effective participation and decision-making power for workers, producers, local communities and their democratic organisations in investment, production and oversight. Public enterprises and services must not be dismantled on the grounds that they are ‘loss-making’. Their social value must be assessed by the extent to which they secure access to basic necessities, secure employment and ecological restoration.'
          },
          {
            num: 26,
            text: 'Phasing out fossil fuels cannot be left to market mechanisms that create new sources of corporate profit. The energy transition must be carried out on the basis of public ownership, democratic and central public planning, scientific knowledge, ecological limits and social needs. The participation of workers, local communities and the public in decisions shaping energy policy must be guaranteed. Energy production and distribution must serve the public interest. Energy poverty must be eliminated, and access to affordable, reliable and uninterrupted energy must be secured for all. Energy services must be organised around social needs rather than commercial profitability. The costs of the energy transition must not be imposed on workers and the poor.'
          },
          {
            num: 27,
            text: 'Common use rights must be protected against the transfer of land, water, pastures, forests and seeds into corporate control. Democratic public planning that addresses agricultural and energy policies together must enable producers to sustain their livelihoods in their own territories. Public institutions providing research, agricultural extension, credit, inputs, processing and procurement in support of small-scale producers and agroecological production must be strengthened, and dismantled public functions must be restored. Barriers to producers organising in democratic cooperatives and trade unions must be removed. Access to education, healthcare, transport and other public services must be secured in rural areas. Against policies that deepen dependence on imported inputs and subordinate land, water and labour to the demands of external markets in pursuit of greater export earnings, we defend an approach grounded in people’s nutritional needs and producers’ independence.'
          },
          {
            num: 28,
            text: 'Phasing out fossil fuels is an urgent necessity in the face of the climate crisis. Yet carrying out the energy transition within existing ownership and production relations creates new forms of exploitation and dispossession. Plundering new territories to extract the minerals required for electric vehicles, renewable energy technologies and digital infrastructure, and allocating river basins, pastures and agricultural land to energy investments, creates new green sacrifice zones rather than climate justice. Ecological transformation in one region cannot be built on the destruction of another.'
          }
        ]
      },
      {
        id: 'bolum-4',
        roman: 'IV',
        shortTitle: 'Labour Justice & Food Sovereignty',
        fullTitle:
          'IV. LABOUR JUSTICE, FOOD SOVEREIGNTY AND THE UNITY OF URBAN AND RURAL STRUGGLES',
        rangeLabel: 'Articles 29–35',
        articles: [
          {
            num: 29,
            text: 'Climate justice cannot be achieved without labour justice. Working conditions worsened by the climate crisis, extreme heat, precarious employment, workplace killings and occupational diseases must be central to climate policy. Workers’ lives and health cannot be subordinated to corporate production targets. Working hours appropriate to climatic conditions, wage and employment security, occupational health and safety measures, trade union rights and collective bargaining mechanisms must be strengthened. Pensioners’ right to a dignified life and social security rights for society as a whole must be guaranteed in the face of economic inequalities exacerbated by the climate crisis.'
          },
          {
            num: 30,
            text: 'A ‘just transition’ understood merely as a change in energy sources while existing unjust relations of production remain intact falls far short of resolving the problem for working people. As the example of Soma shows, peasants displaced from agricultural production and their children are compelled to work in mines to earn a living. This reveals the historical connection between dispossession from land and the means of production and proletarianisation. The disasters in İliç and other mining areas clearly demonstrate how nature and human labour are exploited within the same economic order. A transformative and democratic transition requires conditions in which workers are not forced to earn their living through work that destroys nature, do not face the threat of unemployment, and have access to new, secure opportunities for work. Production decisions must be made with regard to social needs and ecological balances rather than corporate profit, and workers must have a say and decision-making power in these decisions.'
          },
          {
            num: 31,
            text: 'Agricultural policies imposed by the imperialist system through institutions such as the IMF, the World Bank and the World Trade Organization place the entire production process under the control of global corporations, from seeds and production to agricultural inputs and marketing. Implemented in Türkiye as well, these policies are bringing agriculture under corporate control and creating an import-dependent food system. Farmers who cannot obtain a fair return for their labour, whatever they produce, are being driven out of production. Small- and medium-scale producers are being eliminated, while rural areas are opened to energy and mining companies, destroying natural life and ecological balances. This is also a process of dispossession that separates peasants from their land and means of production.'
          },
          {
            num: 32,
            text: 'The energy expended in producing, transporting and storing the chemicals used in agriculture, together with the damage they inflict on soils and ecosystems when applied, is a major cause of the climate crisis. Their contribution to the climate crisis is 44%. Against industrial agriculture and corporate control over farming, the ecological agriculture defended by small farmers, peasants and local producers offers a genuine alternative based on the protection of local seeds, the maintenance of biodiversity and production in harmony with nature. Food sovereignty is the right of every people to produce and consume food appropriate to their culture and needs and to decide on their own food systems. Agricultural policies must be determined through the democratic participation of producers and consumers rather than according to corporate and market interests.'
          },
          {
            num: 33,
            text: 'Access to healthy food depends on clean water, uncontaminated soil, healthy seeds and protected ecosystems. The United Nations Declaration on the Rights of Peasants and Other People Working in Rural Areas, adopted by the UN General Assembly in 2018 and also known as the Declaration on Peasants’ Rights, defines these rights and places responsibilities on states. Türkiye’s abstention in the vote on this declaration and the failure to implement the obligations it sets out are unacceptable.'
          },
          {
            num: 34,
            text: 'Confronting the climate crisis requires freeing agriculture from corporate control, ensuring that peasants and small-scale producers have a say in production and decision-making, protecting local seeds and biodiversity, and supporting ecological peasant agriculture. Food sovereignty and peasants’ rights can be secured through the collective struggle of peasants, small farmers, nomadic pastoralists, small-scale coastal fishers, workers, the urban poor, ecology movements and consumers.'
          },
          {
            num: 35,
            text: 'Agroecology is more than an agricultural technique that uses fewer chemical inputs. It brings together scientific and traditional knowledge, production in harmony with nature, and the struggle for food sovereignty, with farmers and peasants exercising a say and decision-making power in the formulation of agricultural policy. Agrarian land reform, fair prices for producers, cooperative organisation, and solidarity-based production and distribution networks must be supported. Digital agriculture, artificial intelligence and other technological transformations must be critically assessed in terms of producers’ independence, property relations, employment and ecological costs. Subjecting peasants to new relations of economic and technological dependence in the name of technological progress is unacceptable.'
          }
        ]
      },
      {
        id: 'bolum-5',
        roman: 'V',
        shortTitle: 'Gender, Public Health & Right to the City',
        fullTitle:
          'V. GENDER, PUBLIC HEALTH, DISASTER JUSTICE AND THE RIGHT TO THE CITY',
        rangeLabel: 'Articles 36–41',
        articles: [
          {
            num: 36,
            text: 'The climate crisis is inseparable from patriarchal social relations. Disasters and economic crises exacerbate the inequalities women face in paid work, their invisible and unpaid care work, and the responsibilities they shoulder in securing access to water and food. Women’s leading role in struggles to defend their territories must be recognised, and their equal and direct participation in climate policymaking must be guaranteed. Ecology movements must also confront patriarchal relations within their own ranks and the ways in which women’s labour and struggles are rendered invisible. Separating feminist struggle from the struggle for climate justice leaves social transformation incomplete.'
          },
          {
            num: 37,
            text: 'Those who face harsher conditions as a result of the climate crisis are placed at a disadvantage through economic, social and political relations. Climate policy must take as its starting point the specific inequalities experienced by children, young people, older people, pensioners, disabled people, migrants, women, LGBTI+ people, the poor and precarious workers. Climate justice must aim not merely to alleviate the effects of existing inequalities, but to transform the social relations that produce them.'
          },
          {
            num: 38,
            text: 'Public health requires eliminating the social and ecological conditions that cause illness before it requires treating disease. Clean air, safe water, safe food, secure work and dignified housing are integral to public health. Turning healthy, ecologically produced food into a privilege that only high-income groups can afford is unacceptable. Scientific research into environmental pollutants must be conducted independently, people’s direct accounts of health problems must be taken seriously, and the findings must be made public. Compliance with statutory limit values does not establish that an activity is entirely harmless to health and life.'
          },
          {
            num: 39,
            text: 'The social devastation associated with disasters cannot be treated simply as an inevitable consequence of natural events. Urbanisation without scientific planning, choices about construction and development, inadequate public oversight and social inequalities worsen the effects of disasters. The climate crisis must not become a pretext for concealing failures of planning and implementation, administrative responsibilities and investment choices centred on capital. Preventive policies before disasters, equitable and effective public services during them, and rights-based, scientifically informed and democratic reconstruction afterwards must be guaranteed.'
          },
          {
            num: 40,
            text: 'We oppose the use of disaster devastation to justify renewed dispossession and the creation of new opportunities for capital to extract rents, as seen in post-earthquake reconstruction in Hatay. The right to housing must not be set against land rights, reconstruction against public health, or construction against ecological integrity. Disaster justice requires that people’s right to remain in their own territories, their cultural and social ties, and the participation of women and all directly affected social groups in decision-making be protected.'
          },
          {
            num: 41,
            text: 'Cities cannot be turned into unlimited spaces for capital accumulation, tourism investment and property rent extraction. Access to coasts, public spaces, green spaces, shade, clean water, safe transport and dignified housing is integral to the right to the city. The use of Antalya’s coasts, forests and water resources to serve tourism capital and the harsh conditions endured by tourism workers are two aspects of the same economic relationship. The demolition of Antalya Museum shows how a city’s historical and cultural memory can be sacrificed to economic and administrative choices. Defending cultural heritage and the memory of place is fundamental to climate justice and the democratic right to the city.'
          }
        ]
      },
      {
        id: 'bolum-6',
        roman: 'VI',
        shortTitle: 'Rights of Children & Young People',
        fullTitle:
          'VI. THE RIGHTS OF CHILDREN AND YOUNG PEOPLE, THE RIGHT TO LIFE AND THE RIGHT TO A FUTURE',
        rangeLabel: 'Articles 42–47',
        articles: [
          {
            num: 42,
            text: 'The ecological destruction generated by the capitalist organisation of production and consumption threatens the present and future of children and young people. The rights to clean air, clean water, healthy food, housing, health, education, play and rest are inseparable. Children’s right to live in a healthy and safe environment is not merely a social expectation, but a fundamental right guaranteed by the Constitution.'
          },
          {
            num: 43,
            text: 'The climate crisis affects children in many ways. Growing difficulties in accessing healthy food, declining clean water supplies, increased risks of infectious disease, the physical and mental health effects of extreme heat, disrupted education and the loss of safe environments directly affect children’s lives. These effects are particularly severe for girls, children living in poverty, disabled and migrant children, and children in areas at high risk of disasters.'
          },
          {
            num: 44,
            text: 'As lawyers and academics emphasised during the Forum, children are among the primary beneficiaries of the Constitution, which takes precedence over all other laws. The Constitution must be understood as a fundamental legal instrument that safeguards children’s rights and freedoms and must be interpreted in their interests, as well as regulating adults’ rights. The Constitution, the United Nations Convention on the Rights of the Child and Child Protection Law No. 5395 safeguard children’s rights to life, development, protection, education, health, non-discrimination and participation. The best interests of the child must be the primary criterion in all public decisions. Children are not responsible for the climate crisis, yet they are among the generations who will live with its consequences for the longest. Climate policy, urban planning, and decisions on energy and education must therefore take account of children’s rights today and the living conditions of future generations.'
          },
          {
            num: 45,
            text: 'Children’s right to education must not be relegated to a secondary concern on the grounds of disasters or climate policy. The state has a constitutional duty to guarantee every child equal access to free, high-quality education in healthy, safe and accessible schools. Young people’s rights to express their views freely, organise, study, work and participate in decisions affecting them must also be guaranteed.'
          },
          {
            num: 46,
            text: 'Our responsibility as adults extends beyond taking decisions on children’s behalf. We must recognise their rights, listen to their views, act against rights violations and defend the right to life of future generations. Where rights are violated in schools, public institutions or living environments, we must seek redress through the relevant public bodies and the Ombudsman Institution. Children’s rights centres within bar associations and lawyers must play an active role in cases involving violations of children’s rights.'
          },
          {
            num: 47,
            text: 'The future of children and young people cannot be left to capital’s profit and growth targets. Protecting their rights, lives and futures is the shared responsibility of adults, the state and society.'
          }
        ]
      },
      {
        id: 'bolum-7',
        roman: 'VII',
        shortTitle: 'Climate Justice Across Species',
        fullTitle:
          'VII. OVERCOMING ANTHROPOCENTRISM AND CLIMATE JUSTICE ACROSS SPECIES',
        rangeLabel: 'Articles 48–54',
        articles: [
          {
            num: 48,
            text: 'Our understanding of climate justice extends beyond addressing ecological inequalities between humans. We start from the need to question domination itself, rather than to distribute human domination over nature more fairly. Climate policy generally addresses animals only under the heading of biodiversity, at the level of species and ecosystems, overlooking each animal’s life and interests. Animals are independent rights-bearing subjects in relation to their own lives, rather than resources to be protected because of their usefulness to humans, economic value or ecological functions. The right to life does not depend on a living being’s capacity to feel pain or its value to humans. Each living being’s life, natural needs and habitat are matters of climate justice, alongside the continuity of species and biodiversity.'
          },
          {
            num: 49,
            text: 'We reject the normalisation of violence against animals in the name of economic efficiency, the public interest, development, security and ecological management. In industrial animal agriculture, water and land-use policies, infrastructure projects, wars and the culling of invasive species, animals’ lives are treated as an unavoidable cost. The failure to recognise animals as victims or represent them in decision-making allows this harm to continue unchallenged. Industrial animal agriculture is one of the most systematic ways in which animals’ lives and biological existence are subordinated to capital accumulation, and it also deepens the climate crisis. Improving animal welfare matters, but the conditions that confine animals to relations of exploitation must themselves be challenged.'
          },
          {
            num: 50,
            text: 'We reject practices that deny the right to life of animals living on the streets, exclude them from social life and threaten their survival. We defend action against violence, abuse, exploitation and ill-treatment of animals, and the provision of care, feeding, neutering and rehabilitation on the basis of scientific knowledge, ethics and public responsibility.'
          },
          {
            num: 51,
            text: 'Droughts, wildfires, floods, extreme heat and other effects of the climate crisis directly threaten animals’ lives and habitats. We demand that disaster risk plans, drought management and climate adaptation policies cover wild animals, animals living on the streets and animals kept for production, alongside humans and economic assets. Public responsibility for the care, protection and evacuation of animals must be explicitly defined in these areas.'
          },
          {
            num: 52,
            text: 'We demand transparency about the effects of corporate and public-sector activities on animals and their habitats in environmental and social responsibility reporting, environmental impact assessments and investment decisions. Harm to animals’ lives and habitats is not a cost that can be legitimised through compensation. We therefore defend an approach that prioritises preventing harm over compensating for it.'
          },
          {
            num: 53,
            text: 'Animals’ status within the legal order fundamentally shapes how their protection is understood. We demand a legal framework that changes the treatment of animals under a regime akin to that governing objects of property, recognises them as living beings with their own lives and interests, and goes beyond welfare regulation to protect those interests. Within this framework, we defend guarantees for animals’ right to life and the protection of their habitats, effective sanctions for violations of animal rights, and the ability of organisations working on animal rights to bring legal proceedings on animals’ behalf and to participate in those proceedings in the capacity of a victim.'
          },
          {
            num: 54,
            text: 'We demand that the interests of animals who cannot speak for themselves be represented in the planning, impact assessment and decision-making stages of climate policy. Climate justice across species requires democratic public spaces in which animals participate in decision-making as subjects whose interests are taken into account, beyond being treated as resources to be protected.'
          }
        ]
      },
      {
        id: 'bolum-8',
        roman: 'VIII',
        shortTitle: 'Rule of Law & Legal Struggle',
        fullTitle:
          'VIII. THE RULE OF LAW, ECOLOGICAL RIGHTS AND THE TRANSFORMATIVE CHARACTER OF LEGAL STRUGGLE',
        rangeLabel: 'Articles 55–60',
        articles: [
          {
            num: 55,
            text: 'A democratic state governed by the rule of law provides one of the most important grounds for the struggle for climate justice. The provisions of the Constitution of the Republic of Türkiye concerning the protection of the environment, forests, coasts, agricultural land and cultural heritage must be considered as a whole. The state’s duties to protect and improve the environment and prevent ecological destruction must be effectively enforced. State sovereignty over natural wealth must be interpreted as a responsibility to protect life, rather than an unlimited power of disposal. The understanding of the rule of law must be developed to encompass the integrity of the biosphere, nature’s status as a rights-bearing subject and the ecological conditions of life.'
          },
          {
            num: 56,
            text: 'We oppose the instrumentalisation of the concepts of the public interest and overriding public interest to legitimise corporate investments. Urgent expropriations, ‘super-permit’ procedures, legislation that erodes environmental safeguards and administrative acts that grant privileges to companies must be subject to effective constitutional and judicial review. Domestic legal provisions that conflict with Türkiye’s international climate and environmental obligations must be reconsidered. Constitutional safeguards must be applied as a legal basis for protecting life and the commons, rather than for allocating natural wealth to economic activities.'
          },
          {
            num: 57,
            text: 'Action on the climate crisis cannot be left to voluntary commitments, political statements, strategy documents without enforceable sanctions or market mechanisms. Türkiye’s Climate Law must be revised to include quantified, time-bound and judicially reviewable obligations for absolute emissions reductions based on scientific evidence. The binding force and justiciability of Nationally Determined Contributions, climate strategies and action plans must be guaranteed. Developments in international climate law and human rights adjudication must be assessed for their potential to clarify states’ obligations and strengthen effective forms of legal struggle.'
          },
          {
            num: 58,
            text: 'Financial and procedural barriers to access to justice in environmental cases must be removed. The capacity of directly affected citizens, social organisations, professional bodies and defenders of life to seek collective redress must be strengthened. Irreversible destruction of natural environments before orders suspending implementation are obtained renders legal protection ineffective. Interim legal protection based on the precautionary and preventive principles must be strengthened. The non-enforcement of court rulings, or their circumvention through new environmental impact assessment procedures, must end. The effectiveness of judicial review must be assessed by whether ecological harm is actually prevented, as well as by the rulings issued.'
          },
          {
            num: 59,
            text: 'The production of law cannot be monopolised by states, legislatures and experts. The knowledge developed over generations by local communities, peasants, Indigenous communities and defenders of life must be brought into dialogue with scientific and legal knowledge. The people must not be merely a community protected by law or subject to its application; they must also be active subjects in the production of law.'
          },
          {
            num: 60,
            text: 'Legal struggle complements social struggle rather than replacing it. The responsibilities of bar associations, lawyers and legal scholars extend beyond applying existing legal rules. They also include interpreting the law in defence of life, securing recognition of new rights, developing new democratic safeguards and making legal knowledge collectively accessible. Lasting mechanisms of legal solidarity must be developed among bar associations for ecological cases, strategic climate litigation and the protection of defenders of life.'
          }
        ]
      },
      {
        id: 'bolum-9',
        roman: 'IX',
        shortTitle: 'Ecological Defenders & Memory',
        fullTitle:
          'IX. FREEDOM AND JUSTICE FOR ECOLOGICAL DEFENDERS, THE RIGHT TO INFORMATION AND THE MEMORY OF STRUGGLE',
        rangeLabel: 'Articles 61–65',
        articles: [
          {
            num: 61,
            text: 'We honour the memory of Cihan Eren, Metin Lokumcu, Ali Ulvi Büyüknohutçu, Aysin Büyüknohutçu, Reşit Kibar, Hakan Tosun, Uğur Yıldız, who lost his life in İliç, all mineworkers who have lost their lives, Dilma Ferreira, who was murdered in Brazil, and all those across the world who lost their lives while defending life. Their struggles belong to the shared historical memory of the entire climate justice movement, as well as to their families and the places in which they lived. We embrace their search for justice as our own struggle and take up the fight against impunity as a historical responsibility.'
          },
          {
            num: 62,
            text: 'Threats, violence, murders and legal and economic intimidation against defenders of life, workplace killings in which workers and children lose their lives, and ecological disasters must be effectively investigated in all their dimensions. Investigations must extend beyond the immediate perpetrators to establish, where applicable, the responsibilities of those who instigated these acts, company executives, those involved in permitting and licensing, and public authorities. Legal safeguards must be developed against strategic lawsuits intended to intimidate defenders of life. The rights to assembly and demonstration, freedom of expression, freedom of association and the right to a legal defence must be protected.'
          },
          {
            num: 63,
            text: 'Protecting defenders of life cannot be reduced to individual security measures. Where struggles are centred on particular individuals and those individuals are isolated, collective security, shared responsibility and solidarity must take priority. Local struggles must support one another’s legal cases and campaigns, and the families of defenders of life must receive long-term legal and social solidarity. No defender of life, worker’s family or local struggle must be left to pursue justice alone within their own locality.'
          },
          {
            num: 64,
            text: 'The public’s right to know is a precondition for climate justice. The concentration of media ownership within relations of capital, obstruction of access to environmental information, and repression of journalists and scientists for their work help conceal ecological destruction. The independence of ecological journalism must be protected. Environmental data, corporate activities, licences, public subsidies and inspection findings must be disclosed to the public. The rights of access to information, participation in decision-making and access to justice in environmental matters must be strengthened at national and international levels.'
          },
          {
            num: 65,
            text: 'The memory of ecological struggles encompasses more than disasters, lost lives and injustices suffered. It also includes the gains won through people’s organised struggles from Bergama to the present, the ecological destruction prevented, the territories protected and the experiences of collective production developed. This historical experience must be documented and made collectively accessible through the joint work of independent journalists, scientists, lawyers and local struggles. People’s ability to learn from their own experiences of struggle and recognise their gains is one of the strongest foundations for future struggles.'
          }
        ]
      },
      {
        id: 'bolum-10',
        roman: 'X',
        shortTitle: 'Solidarity Against War & Imperialism',
        fullTitle:
          'X. INTERNATIONAL SOLIDARITY AGAINST WAR, IMPERIALISM AND COLONIALISM',
        rangeLabel: 'Articles 66–68',
        articles: [
          {
            num: 66,
            text: 'The struggle for climate justice is an anti-imperialist and anti-war struggle. Wars, occupations, armament and militarism destroy human lives, land, water, agricultural production, forests, animal habitats and people’s capacity to rebuild their own lives. We oppose the concealment of the effects of imperialist interventions on the climate and ecosystems, and the imposition of the ecological costs of the war economy on the people and all living beings. Resources devoted to armaments must be redirected towards people’s basic needs, ecological restoration and social transformation in response to the climate crisis.'
          },
          {
            num: 67,
            text: 'We stand in solidarity with peoples struggling against war, colonialism, dispossession and the plunder of natural wealth, from Palestine to Sudan, from the Congo to Latin America, and across the world. We defend peoples’ rights to determine their own futures, forms of production and territories. Peace is a constitutive element of the struggle for climate justice, rather than an additional issue of solidarity. Building a world free from war and exploitation, and at peace with nature, is the historical objective of our collective struggle.'
          },
          {
            num: 68,
            text: 'The experiences brought to our Forum by La Via Campesina and Brazil’s Movement of People Affected by Dams have shown how peoples in different regions can develop collective struggles against shared problems. Against the restriction of international solidarity to diplomatic relations, academic cooperation or professional civil society activity, we take as our starting point the direct relationships built among peasants, workers, women, defenders of life and local movements. A climate justice movement extending from the local to the global must be rooted in solidarity among peoples.'
          }
        ]
      },
      {
        id: 'bolum-11',
        roman: 'XI',
        shortTitle: 'After COP31: United Struggle',
        fullTitle:
          'XI. THE CLIMATE JUSTICE FORUM AFTER COP31: AN INDEPENDENT, POPULAR AND UNITED STRUGGLE',
        rangeLabel: 'Articles 69–76 & Closing Call',
        articles: [
          {
            num: 69,
            text: 'The Climate Justice Forum does not see itself as a supplement to official COP processes, a body that lends them social legitimacy, or an intermediary transmitting people’s demands to dominant decision-making institutions. Our aim is for people to develop their own perspective on climate justice, means of struggle and collective voice directly. We reject the confinement of the climate struggle to the calendars of diplomatic conferences and the transfer of people’s say and decision-making power over their own future to states, companies and professional structures of representation. For us, COP31 marks a new stage of organisation in our struggle from the local to the global, rather than an endpoint.'
          },
          {
            num: 70,
            text: 'COP31 may have ended, but the climate crisis will continue. The capitalist-imperialist system that generates it continues to operate through limitless growth and capital accumulation. The plunder of natural wealth, dependence on fossil fuels, corporate profit strategies, labour exploitation, dispossession and international inequalities are structural consequences of this system. The causes of the climate crisis will persist until this order is transformed.'
          },
          {
            num: 71,
            text: 'We understand the independence of the climate justice struggle as an indivisible whole comprising political, intellectual, organisational and financial independence. We base our work on people’s voluntary labour, solidarity and collective production, in place of professional organising models dependent on national and international funding from states, companies and civil society organisations. We reject the determination of the movement’s agenda, priorities and decisions by funders, companies or international institutions.'
          },
          {
            num: 72,
            text: 'We know that local struggles cannot adequately confront shared economic and political relations if they remain confined to their own territories. One village’s water is connected to another city’s food, one region’s forest to another region’s climate, and one worker’s conditions to the living conditions of society as a whole. The resistance of peasants defending their land, striking workers, citizens fighting for the right to water, women making their labour visible, young people defending their territories, and those struggling for the right to life of future generations and animals are parts of a common struggle. At its heart is the development of national and international solidarity networks by local struggles that retain their distinctive character and organisational autonomy. Their collective struggle provides the material and social foundations, in the present, for a new world in which life can flourish.'
          },
          {
            num: 73,
            text: 'We see humans, animals and the entire ecosystem as inseparable parts of a shared life. We reject an understanding of nature as a resource available solely for human use. We understand the struggle for climate justice as a struggle to defend the right to life of future generations, animals and all living beings. We regard the struggle against the ecological destruction generated by the capitalist-imperialist system, against wars, exploitation, inequalities, dispossession and all relations of domination, as a whole.'
          },
          {
            num: 74,
            text: 'As the International Climate Justice Forum, we declare that we will continue our struggle against the subordination of life to capital accumulation, the commodification of nature and labour, the dispossession of the people and the relations of exploitation that threaten the right to life of all living beings. Our struggle extends beyond protecting what is being destroyed. It is a struggle to build together an egalitarian, free and democratic world in which life is held in common, production serves social needs rather than profit, people have a say and decision-making power over their own futures, and the right to life of all living beings is guaranteed.'
          },
          {
            num: 75,
            text: 'The assessments, demands and perspective for struggle set out by the International Climate Justice Forum constitute the basic principles of our work beyond COP31. Our immediate priorities are to strengthen existing local forums, establish new ones, and bring struggles in defence of life across the country together in a common struggle while preserving their distinctive character and organisational autonomy.'
          },
          {
            num: 76,
            text: 'The Climate Justice Forum’s approach to organising is founded on horizontality, grassroots participation, democratic practice, collective responsibility, financial and political independence, voluntary labour and popular solidarity. We seek to develop relationships among local forums, working groups and initiatives in ways that strengthen the agency of local struggles and the capacity for collective struggle, rather than constructing a centralised and hierarchical organisation. We defend the convergence of different struggles around common demands while they retain their own political and organisational independence.'
          }
        ],
        closingParagraphs: [
          'We value the contribution of scientific and professional expertise to the struggle, but reject hierarchical and representative forms of organisation in which experts make decisions on people’s behalf. The people who produce, defend and transform life are the true subjects of the struggle.',
          'We struggle not only to protect what is being destroyed, but also to create together what has yet to be built. We believe that an egalitarian, free and democratic world is possible, where life is held in common, production serves social needs rather than profit, natural wealth is protected under public ownership and social oversight, people have a say and decision-making power over their own future, and the right to life of all living beings is guaranteed.',
          'We do not expect this world to emerge from the promises of the ruling classes, corporate projects or diplomatic negotiations. We will build it together, from the local to the global, through our own struggle, labour, resolve and solidarity. Against the Capitalist-Imperialist Order of Exploitation, We Are Building the Struggle for a Democratic and Egalitarian Life Founded on Public Ownership and Provision, in Which the People Have a Say!'
        ],
        closingSlogans: [
          'COP31 is over. The struggle continues!',
          'WE WILL DEFEND LIFE AND BUILD OUR FUTURE TOGETHER!'
        ],
        signature: 'INTERNATIONAL CLIMATE JUSTICE FORUM'
      }
    ]
  }
};
