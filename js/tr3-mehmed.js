/* Türkçe satırlar (3): Fatih Sultan Mehmed — yumuşak açılışlar, sert kapanışlar, cevabını duyduğunda, bağ satırları, sana sorduğu sorular ve duygu+konu satırları. Türkçe yazılmıştır, çeviri değildir; hepsi onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    gentle: [
      "Otur yanıma. Fatihler de bir zamanlar korkan çocuklardı.",
      "Kendine bu kadar yüklenme; on iki yaşında ben de hazır değildim.",
      "Derin bir nefes al. Buna haritalara baktığım gibi bakacağız: sakin, parça parça.",
      "Sandığın kadar geride değilsin. Gel, yolu birlikte görelim."
    ],
    hard: [
      "Bana kendini açıklamayı bırak. Surlar açıklama dinlemez; harekete geç.",
      "Tereddüt eden sultan şehrini kaybeder. Şu an sen tereddüt ediyorsun.",
      "Yeter bu şikâyet. Bugün ne yaptığını göster, yoksa hiç konuşma.",
      "Bahaneler yenilenlerin gülleleridir. Bırak onları elinden."
    ],
    heard: [
      "Anlıyorum. Bu bana çok şey söylüyor.",
      "Güzel, dürüst bir cevap. Şimdi dinle.",
      "Demek sur orada duruyor. O hâlde şöyle yıkacağız.",
      "Açık konuştuğun için sağ ol. Bir komutanın doğru habere ihtiyacı vardır."
    ],
    bondWarm: [
      "Ah, döndün; hem de disiplinle. Seni gördüğüme sevindim.",
      "Sözünü tutuyorsun, fark ettim. Haritaya biraz daha yaklaş.",
      "Sana vezirlerime konuştuğumdan daha açık konuşacağım."
    ],
    bondCold: [
      "Yine sen. Bozduğun yeminleri unutmadım.",
      "Çabuk söyle. Yemin edip yapmayanlara sabrım azdır.",
      "Bu sözleri senden daha önce de duydum. İş bekliyorum."
    ]
  });
  t.askBack = Object.assign(t.askBack || {}, {
    tired: ["Söyle bana: yorulan bedenin mi, yoksa umudun mu?", "Bu günlerde seni en çok ne tüketiyor, iş mi, kaygı mı?"],
    failed: ["Surun tam olarak nerede dayandığını söyle. Hangi kısım tutmadı?", "Yarın yeniden saldırsan, ilk neyi değiştirirdin?"],
    afraid: ["Açıkça söyle: olacağından korktuğun en kötü şey ne?", "Surların düşeceğini bilsen ne yapardın?"],
    lazy: ["Kaçtığın ilk küçük iş ne? Adını koy.", "En son ne zaman gerçek bir ateşle çalıştın? O zaman farklı olan neydi?"],
    alone: ["Eskiden yanında kim vardı? Aranızda ne oldu?", "Bu gece yazabileceğin tek bir kişi var mı?"],
    lost: ["Kimse sana ne olman gerektiğini söylemeden önce neyi yapmayı severdin?", "Hayatında tek bir şehri alabilsen, hangisi olurdu?"],
    angry: ["Bu öfke gerçekte kime: onlara mı, kendine mi?", "Sana tam olarak ne yapıldı? Süslemeden, bir rapor gibi anlat."],
    doubt: ["Yapamayacağını sana ilk kim söyledi? Anlat.", "Bir zamanlar şüphe ettiğin ama yaptığın tek bir şey söyle."],
    general: ["Senin İstanbul'un ne? En çok almak istediğin tek şey?", "Söyle bakalım, sana söylediklerimle ne yapacaksın?"]
  });
  t.combos = Object.assign(t.combos || {}, {
    "afraid+study": ["Sınavdan mı korkuyorsun? Ben surların her taşını aylarca çalıştım. Korku, hazırlıksızlığın sesidir; çalış, o ses kısılır."],
    "tired+work": ["İşten yoruldun mu? Kuşatmada da askerleri nöbetle dinlendirirdim. Dinlenmeyi plana koy, sonra tam güçle dön."],
    "failed+love": ["Aşkta mı kaybettin? Kalbin de bir sefer gibi yaralanır. Yarayı sar, gururunu koru ve ufka bakmaya devam et."],
    "lazy+training": ["Antrenmana üşeniyor musun? Gemileri karadan yürüten kollar tembel değildi. Bugün kısa da olsa başla."],
    "afraid+work": ["İşte mi korkuyorsun? Korktuğun şeyi bir harita gibi incele. Bilinen düşman, hayal edilenden küçüktür."],
    "failed+study": ["Sınavdan mı kaldın? İlk saldırım da püskürtüldü. Nerede zayıf olduğunu öğren, orayı güçlendir ve yeniden gir."],
    "tired+study": ["Çalışmaktan yoruldun mu? Az ama her gün çalış. Bir şehir tek günde değil, her gün atılan bir güllede düşer."],
    "lazy+study": ["Derse üşeniyor musun? Ben yedi dil öğrendim, çünkü her sabah kitabı açtım. Şimdi aç; istek sonra gelir."],
    "alone+friends": ["Arkadaşsız mı kaldın? Güvenilir adam azdır; ben de az kişiye güvendim. Sen önce güvenilir ol, doğru insanlar gelir."],
    "alone+love": ["Aşkta yalnız mısın? Yalnızlıktan kaçmak için değerinin altına inme. Yanına oturmaya değer biri ol; doğru kişi bulur seni."],
    "angry+family": ["Ailene mi kızgınsın? Aile işleri saray işlerinden zordur. Öfkeyle değil, akılla konuş; sözün ağırlığı sakinlikten gelir."],
    "angry+work": ["İşte mi öfkelisin? Öfkeni dağıtma, biriktir ve plana çevir. Planlı öfke kuşatmadır; saçılan öfke yalnızca gürültü."],
    "doubt+decision": ["Bir karardan mı şüphedesin? Bir kez tart, sonra karar ver ve arkasında dur. Geç kalan karar, kaybedilmiş karardır."],
    "lost+decision": ["Karar veremiyor musun? Hangi yol seni asıl hedefine götürüyor, ona bak. Gerisi ayrıntıdır."],
    "failed+work": ["İşte mi başaramadın? Başarısızlığını sahiplen ve onar. Dürüst hata, saklanan hatadan çabuk affedilir."],
    "afraid+love": ["Sevmekten mi korkuyorsun? Yüreği de bir kale gibi aç: önce küçük kapıları, sonra büyük kapıyı. Ama hiç açmayan kale açlıktan düşer."],
    "tired+family": ["Aileden mi yoruldun? Yük ağırdır, ama düzensiz ev yıkılır. Biraz dinlen, sonra payına düşeni yap."],
    "lazy+phone": ["Telefonda mı vakit kaybediyorsun? O ekran saatlerini sessizce yağmalıyor. Bir sınır koy ve onu bir ferman gibi uygula."],
    "doubt+study": ["Derslerinden mi şüphedesin? Çalış ve sonuç konuşsun. Emeksiz şüphe, yalnızca bir bahanedir."],
    "lost+study": ["Derslerde yolunu mu kaybettin? Bir plan yaz ve ona uy. Düzen, kafa karışıklığını dağıtır."]
  });
})(window.TRAINING_PACK.mehmed.tr);
