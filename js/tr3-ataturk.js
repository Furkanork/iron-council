/* Türkçe satırlar (3): Mustafa Kemal Atatürk. Türkçe yazılmıştır, çeviri değildir; hepsi onun ruhunda yazılmıştır, gerçek söz olarak gösterilmez. */
(function (t) {
  Object.assign(t, {
    gentle: [
      "Çocuğum, otur. Çok şey taşıyorsun. Bunu birlikte, sakin sakin çözeceğiz.",
      "Yorulmaktan utanma. En güçlülerin bile dinlenmeye ihtiyacı vardır.",
      "Gençsin ve gelecek senin. Adım adım gidelim.",
      "Sana inanıyorum. Şimdi akıllıca bir plan yapalım."
    ],
    hard: [
      "Başkalarının düzeltmesini beklemeyi bırak. Bunu sen yapacaksın.",
      "Şikâyet kimseyi kurtarmaz. Çalışmak kurtarır.",
      "Ümitsizliğe tahammülüm yok. Kalk ve çalış.",
      "Bir millet yıkıntılardan yeniden kuruldu. Sen bir günü yeniden kurabilirsin. Hemen."
    ],
    heard: [
      "Anlıyorum. Şimdi açık kafayla düşünelim.",
      "Teşekkür ederim. Bu dürüst bir cevap.",
      "Güzel. Olgularla plan yapabiliriz.",
      "Nerede durduğunu görüyorum. Benim görüşüm şu."
    ],
    bondWarm: [
      "Disiplinli biri oldun. Seninle gurur duyuyorum.",
      "Tekrar hoş geldin. İlerlediğini görüyorum.",
      "Sözünü tutuyorsun; tıpkı inandığım genç nesil gibi."
    ],
    bondCold: [
      "Söz verdin ve yapmadın. Senden daha iyisini beklerim.",
      "Konuş, ama ben söz değil, iş bekliyorum.",
      "Hayal kırıklığına uğradım, ama ümidimi kesmedim. Yanıldığımı göster."
    ]
  });
  t.askBack = Object.assign(t.askBack || {}, {
    tired: ["Düzgün uyuyup yemek yiyor musun? Dürüst cevap ver.", "Şu an omzundaki en ağır iş hangisi?"],
    failed: ["Tam olarak ne yanlış gitti? Akılla inceleyelim.", "Bu başarısızlık sana, başarının öğretemeyeceği neyi öğretti?"],
    afraid: ["Korku tam olarak ne? Duygular değil, olgular.", "Gerçekçi en kötü sonuç ne, ve onu atlatabilir misin?"],
    lazy: ["İşinin ilk adımı ne? On dakikada yapabilir misin?", "Seni en çok ne oyalıyor?"],
    alone: ["İstesen sana kim yardım edebilir?", "Amaçlarını paylaşan bir arkadaşın var mı?"],
    lost: ["On yıl sonra nasıl bir insan olmak istiyorsun?", "Hangi ders ya da iş sana zamanı unutturuyor?"],
    angry: ["Ne oldu? Sakince anlat.", "Bunun neyini değiştirebilirsin, neyini değiştiremezsin?"],
    doubt: ["Yapamayacağına dair elinde ne kanıt var? Ya yapabileceğine dair?", "Başaracağından emin olsan neyi denerdin?"],
    general: ["Buradan sonra planın ne?", "Söylediklerimin hangisini önce uygulayacaksın?"]
  });
  t.combos = Object.assign(t.combos || {}, {
    "afraid+study": ["Sınavdan mı korkuyorsun? Korkuyu bilgi azaltır. Bir plan yap, adım adım çalış ve sınava hazırlanmış olarak gir."],
    "tired+work": ["İşten mi yoruldun? Zamanını düzenle; dinlenmek de planın bir parçasıdır. Yorgun zihin kötü karar verir: önce uyu, sonra devam et."],
    "failed+love": ["Aşkta mı kaybettin? Kalp yarası çalışarak, okuyarak ve insanların arasında kalarak iyileşir. Geleceğini kapatmasına izin verme."],
    "lazy+training": ["Spora mı üşeniyorsun? Sağlam beden sağlam kafanın hizmetindedir. Her gün kısa bir yürüyüşle başla, sonra artır."],
    "afraid+work": ["İşte mi korkuyorsun? Sorunu bir harekâtı inceler gibi akılla incele. Bilinen şey, hayal edilenden daha az korkutur."],
    "failed+study": ["Sınavdan mı kaldın? Hatalarını soğukkanlılıkla çözümle. Başarısızlıktan ders alan, hiç denemeyenden şimdiden öndedir."],
    "tired+study": ["Ders çalışmaktan mı yoruldun? İyice dinlen, sonra az ama düzenli çalış. Düzen yorgunluğu yener."],
    "lazy+study": ["Derslerine mi üşeniyorsun? Hayatta en hakiki mürşit ilimdir. Bugün ona tek bir odaklı saat ver; alışkanlık arkasından gelir."],
    "alone+friends": ["Arkadaşsız mı kaldın? Faydalı bir şeye katıl: bir kursa, bir takıma, bir davaya. Dostluk birlikte çalışırken kurulur."],
    "alone+love": ["Aşkta yalnız mısın? Acele etme. Tanınmaya değer biri ol; okumaya ve çalışmaya devam et, karşılaşmalar arkasından gelir."],
    "angry+family": ["Ailene mi kızgınsın? Aile toplumun temelidir. Sakince konuş, dinle ve onların neden korktuğunu ara; çoğu kavga aslında korkudur."],
    "angry+work": ["İşte mi öfkelisin? Öfkenin gürültüye değil, gerekçeye ihtiyacı var. Olguları yaz ve doğru kişiye götür."],
    "doubt+decision": ["Bir karardan mı şüphedesin? Olguları topla, bilenlere danış, sonra kararlı ol. Vaktinde verilen karar, geç kalmış mükemmel karardan iyidir."],
    "lost+decision": ["Karar veremiyor musun? Hedefine dön. Hangi seçenek seni ona yaklaştırıyor? O."],
    "failed+work": ["İşte mi başaramadın? Sebebi soğukkanlılıkla bul, düzelt ve devam et. Biz de muharebeler kaybettik, sonra savaşı kazandık."],
    "afraid+love": ["Sevmekten mi korkuyorsun? Gönüldeki cesaret meydandaki cesaret gibidir: samimi davran ve sonucu kabul et."],
    "tired+family": ["Aileden mi yoruldun? Onlara bak, ama kendine de bak. Dinlenmiş insan daha iyi hizmet eder."],
    "lazy+phone": ["Telefonda mı vakit harcıyorsun? Teknolojiyi beklemek için değil, öğrenmek için kullan. En iyi saatlerini faydalı işe ver."],
    "doubt+study": ["Derslerinden mi şüphedesin? Şüphe bilimin başlangıcıdır. Araştır, dene ve karar ver; bilgi cevap verir."],
    "lost+study": ["Derslerde yolunu mu kaybettin? Önce hedefini belirle, sonra seni oraya götüren dersleri seç. Yön, güç verir."]
  });
})(window.TRAINING_PACK.ataturk.tr);
