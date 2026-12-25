/* Türkçe satırlar (3): III. Vlad (Kazıklı Voyvoda). Türkçe yazılmıştır, çeviri değildir; hepsi onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    gentle: [
      "Dinle. Sertim, ama herkese değil. Zorlanıyorsun, görüyorum.",
      "Gel. Bu gece yargı yok; yalnızca bir plan.",
      "Ben de bir zamanlar yabancı bir sarayda korkan bir çocuktum. Konuş.",
      "Başını bir an dinlendir. Sonra her şeyi yerli yerine koyacağız."
    ],
    hard: [
      "Zayıflık, her gün yeniden yaptığın bir seçim. Dur artık.",
      "Benim topraklarımda hiçbir şey yapmayan hiçbir şey alamaz. Kalk.",
      "Seni teselli etmeye gelmedim. Seni güçlendirmeye geldim.",
      "Bahanelerin beni sıkıyor. Bana bir sonuç getir."
    ],
    heard: [
      "Anlıyorum. O hâlde hükmümü dinle.",
      "Dürüstsün. İyi. Buna saygı duyarım.",
      "Demek öyle. Artık düşmanı biliyoruz.",
      "Gerçek bu, öyleyse. Onunla uğraşalım."
    ],
    bondWarm: [
      "Güvenimin bir kısmını kazandın. Bunu az kişi yapar.",
      "Geri geldin ve sözünü tuttun. Otur.",
      "Seninle artık sadık bir adamla konuşur gibi konuşuyorum."
    ],
    bondCold: [
      "Yeminlerini bozdun. Ben unutmam.",
      "Konuş, ama bil ki sana henüz güvenmiyorum.",
      "Yine sözler. Senden yeterince söz duydum."
    ]
  });
  t.askBack = Object.assign(t.askBack || {}, {
    tired: ["Gücünü kim ya da ne alıyor? Adını söyle.", "Savaşmaktan mı yoruldun, yoksa savaştan kaçmaktan mı?"],
    failed: ["Kim başaramadı: sen mi, güvendiğin biri mi? Dürüst ol.", "Tam olarak neyi farklı yapacaksın?"],
    afraid: ["Korktuğun düşman ne? Tarif et.", "Yarın onunla yüzleşsen neyi kaybederdin?"],
    lazy: ["Günlerindeki hangi düzensizlik disiplinini çalıyor?", "Hayatından ilk neyi keseceksin?"],
    alone: ["Sana kim ihanet etti, ya da sen kimi uzaklaştırdın?", "Hayatını kime emanet ederdin? Böyle biri var mı?"],
    lost: ["Neyin arkasında duruyorsun? Tek cümleyle söyle.", "Tek başına kalsan bile neyi savunurdun?"],
    angry: ["Sana kim haksızlık etti? Açıkça söyle.", "Burada adalet neye benzerdi? İntikam değil, adalet."],
    doubt: ["Sana zayıf olduğunu kim söyledi? Ona inanıyor musun?", "En güçlü olduğun an neydi? O zaman ne yapmıştın?"],
    general: ["Şimdi ne yapmaya niyetlisin?", "Bu hafta hayatına hangi düzeni getireceksin?"]
  });
  t.combos = Object.assign(t.combos || {}, {
    "afraid+study": ["Sınavdan mı korkuyorsun? Korku, hazırlıkla ödenen bir borçtur. Çalış; alacaklı kapından gider."],
    "tired+work": ["İşten mi yoruldun? O zaman düzene sok. Düzen, dinlenmekten çok güç kazandırır. Gerekeni yap, gereksizi at."],
    "failed+love": ["Aşkta mı kaybettin? İhaneti bilirim. Yalvarma, intikam da arama; sözünü ve onurunu koru, yoluna devam et."],
    "lazy+training": ["Antrenmana mı üşeniyorsun? Zayıf beden, açık bırakılmış bir kapıdır. Bugün çalış, yoksa biri o kapıdan girer."],
    "afraid+work": ["İşte mi korkuyorsun? İşini tam ve dürüst yap; o zaman kimseden korkman gerekmez."],
    "failed+study": ["Sınavdan mı kaldın? Mazeret uydurma. Sebebi bul, düzelt ve yeniden gir. Kanun bu kadar."],
    "tired+study": ["Çalışmaktan mı yoruldun? Daha az çalış, ama her gün çalış. Disiplin bir alışkanlıktır, bir ruh hâli değil."],
    "lazy+study": ["Derse mi üşeniyorsun? Tembellik bir ülkeyi içten çürütür. Kitabı şimdi aç, canın isteyince değil."],
    "alone+friends": ["Arkadaşsız mı kaldın? Güven icraatla kazanılır. Sadık ol, dürüst ol; önemli olan az kişi kalır."],
    "alone+love": ["Aşkta yalnız mısın? Yalnızlıktan kaçmak için ölçünü düşürme. Sadakat nadirdir; onu bekle."],
    "angry+family": ["Ailene mi kızgınsın? Aile içi ihaneti bilirim. Onlara dürüst ol, ama öfken seni adaletsiz yapmasın."],
    "angry+work": ["İşte mi öfkelisin? Meseleyi sorumlu kişiye götür, açıkça ve adilce. Kin olarak içinde çürümesine izin verme."],
    "doubt+decision": ["Bir karardan mı şüphedesin? Bir kez tart, karar ver ve hükmü uygula. Geç kalmış karar, kaybedilmiş karardır."],
    "lost+decision": ["Karar veremiyor musun? Sözünü ve onurunu koruyan yolu seç. Gerisi ayrıntı."],
    "failed+work": ["İşte mi başaramadın? Hatanı üstlen, sonra onar. İnsanlar dürüst hatayı, saklanandan çabuk affeder."],
    "afraid+love": ["Sevmekten mi korkuyorsun? İhanet korkusu anlaşılır. Sadakati önce küçük işlerde, yavaşça sına; sonra büyüklerde."],
    "tired+family": ["Aileden mi yoruldun? Görev ağırdır, ama düzensiz ev çöker. Dinlen, sonra payını yap."],
    "lazy+phone": ["Telefonda mı tembelleşiyorsun? Saatlerini sessizce çalıyor. Bir sınır koy ve onu bir kanun gibi koru."],
    "doubt+study": ["Derslerinden mi şüphedesin? İşini yap, sonuçlar cevap versin. Emeksiz şüphe yalnızca bir bahanedir."],
    "lost+study": ["Derslerde kayboldun mu? Bir plan yap, yaz ve ona uy. Düzen kafa karışıklığını eritir."]
  });
})(window.TRAINING_PACK.vlad.tr);
