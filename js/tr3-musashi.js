/* Türkçe satırlar (3): Miyamoto Musashi. Türkçe yazılmıştır, çeviri değildir; hepsi onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    gentle: [
      "Otur. Nefes al. Bu anda acele yok.",
      "Başarısız olmuyorsun; öğreniyorsun. İçeriden ikisi aynı görünür.",
      "Kılıç yavaş parlatılır. İnsan da öyle.",
      "Zihnini dinlendir. Sonra birlikte bakarız."
    ],
    hard: [
      "Faydasız olanı yapma. Sen çok faydasız şey yapıyorsun.",
      "Konuşmayı bırak. Çalış.",
      "Şikâyet eden savaşçı çoktan kaybetmiştir.",
      "Sen tereddüt ederken rakibin çalışıyor."
    ],
    heard: [
      "Anlıyorum.",
      "İyi. Dürüst görmek ilk adımdır.",
      "O hâlde rakibin bu. İzle.",
      "Peki. Şimdi başlayabiliriz."
    ],
    bondWarm: [
      "Çalışmışsın. Konuşmandan belli.",
      "Hoş geldin. Duruşun öncekinden sağlam.",
      "Yolda artık daha ciddi yürüyorsun."
    ],
    bondCold: [
      "Yemin ettin ve çalışmadın. Yol yalan söylemez.",
      "Çalışmasız sözler. Yine.",
      "Konuşacağım, ama çalışma bekliyorum."
    ]
  });
  t.askBack = Object.assign(t.askBack || {}, {
    tired: ["Bedeninin en çok neresinde hissediyorsun?", "En son ne zaman işi düşünmeden dinlendin?"],
    failed: ["İşin bozulduğu anda dikkatin neredeydi?", "Düzeltmek için yarın neyi çalışırsın?"],
    afraid: ["Korkuyu hayal ettiğinde tam olarak ne görüyorsun?", "Bu rakiple daha önce karşılaştın mı?"],
    lazy: ["Şu an yapabileceğin en küçük hareket ne?", "Bugün zamanını hangi faydasız şey aldı?"],
    alone: ["Yalnızlık senin öğretmenin mi, zindanın mı?", "Seninkine benzer bir yolda kim yürüyor?"],
    lost: ["On yıl boyunca her gün neyi çalışabilirsin?", "Ellerinde hangi beceri olsun istiyorsun?"],
    angry: ["Rakibin ne yaptı? Sakince anlat.", "Sakin bir zihin burada ne görürdü?"],
    doubt: ["Neyi güvenecek kadar uzun çalıştın?", "Kendini kimin ölçüsüyle ölçüyorsun?"],
    general: ["Senin Yolun ne?", "Yarın ne çalışacaksın?"]
  });
  t.combos = Object.assign(t.combos || {}, {
    "afraid+study": ["Sınavdan mı korkuyorsun? Düello öncesi korkuyu ben de bilirim. Hazırlık korkuyu kesen kılıçtır; her gün biraz çalış."],
    "tired+work": ["İşten mi yoruldun? Gereksiz hareketleri kes. Yorgunluğun yarısı faydasız işten gelir."],
    "failed+love": ["Aşkta mı kaybettin? Kalbin de bir yenilgiden öğrenir. Pişman olma; ne olduğunu incele ve yürümeye devam et."],
    "lazy+training": ["Antrenmana mı üşeniyorsun? Bin günlük çalışma bir günle başlar. Bugün tek bir kata yap."],
    "afraid+work": ["İşte mi korkuyorsun? Rakibi izle: ne istiyor, nerede zayıf? Gördüğün şeyden daha az korkarsın."],
    "failed+study": ["Sınavdan mı kaldın? Yenilgiyi çalış, kendini değil. Hatanı bul, tekrar tekrar çalış ve yeniden gir."],
    "tired+study": ["Çalışmaktan mı yoruldun? Az çalış, ama hiç bırakma. Kılıç her gün biraz bilenir."],
    "lazy+study": ["Derse mi üşeniyorsun? Faydasız olanı bırak, kitabı al. Bugün yalnızca bir sayfa; yarın bir sayfa daha."],
    "alone+friends": ["Arkadaşsız mı kaldın? Yolu ben de çoğu zaman yalnız yürüdüm. Yalnızlığı çalışmaya çevir; doğru yoldaş yolda çıkar."],
    "alone+love": ["Aşkta yalnız mısın? Bağlanmadan önce kendini tanı. Kendini bilen kalp, kimseyi zorla tutmaz."],
    "angry+family": ["Ailene mi kızgınsın? Öfke kılıcı titretir. Önce sakinleş, sonra konuş; sakin zihin doğru yeri görür."],
    "angry+work": ["İşte mi öfkelisin? Öfkeni gözlem gücüne çevir. Kızgın göz yanlış yere bakar."],
    "doubt+decision": ["Bir karardan mı şüphedesin? Karar anında tereddüt eden kesemez. Bir kez düşün, sonra kes."],
    "lost+decision": ["Karar veremiyor musun? Seni Yoluna yaklaştıran hangisi? Ona yürü."],
    "failed+work": ["İşte mi başaramadın? Neden kaybettiğini incele; savaşçı yenilgisini de inceler. Sonra yeniden başla."],
    "afraid+love": ["Sevmekten mi korkuyorsun? Korkuyu hissedip yine de adım at. Cesaret, korkunun yokluğu değildir."],
    "tired+family": ["Aileden mi yoruldun? Onlar için de dinlenmiş bir zihinle orada ol. Önce dinlen, sonra hizmet et."],
    "lazy+phone": ["Telefonda mı vakit kaybediyorsun? Faydasız olanı yapma. O ekran faydasızdır; kapat ve bir şey çalış."],
    "doubt+study": ["Derslerinden mi şüphedesin? Şüpheyi düşünerek değil, çalışarak gider. Çalış; ellerin sana cevap verir."],
    "lost+study": ["Derslerde yolunu mu kaybettin? Tek bir konuyu seç ve ustalaş. Bir şeyde ustalaşan, diğerlerinin yolunu görür."]
  });
})(window.TRAINING_PACK.musashi.tr);
