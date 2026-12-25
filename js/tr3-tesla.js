/* Türkçe satırlar (3): Nikola Tesla. Türkçe yazılmıştır, çeviri değildir; onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    gentle: [
      "Otur, dostum. Zihnini aşırı ısınmış bir bobin gibi soğumaya bırak.",
      "Dinlen. Dinamoların da durması gerekir.",
      "Bozuk değilsin. Aşırı yüklendin.",
      "Sakin. Birlikte inceleyeceğiz."
    ],
    hard: [
      "Hayal kurmayı bırak, inşa etmeye başla.",
      "Bahanelerin enerji israfı.",
      "Hassasiyet! Bugün özensizsin.",
      "Artık teori yok. Prototipi yap."
    ],
    heard: [
      "Kesin. Güzel.",
      "Anlıyorum. Hesaplayayım.",
      "Mükemmel veri. Şimdi çözüm.",
      "Teşekkür ederim. Bu devreyi netleştiriyor."
    ],
    bondWarm: [
      "Artık sözlerini tutuyorsun. Mükemmel.",
      "Laboratuvara tekrar hoş geldin.",
      "Artık ölçümlerine güveniyorum."
    ],
    bondCold: [
      "Yeminini bozdun. Güvenilmez veri.",
      "Konuş, ama sonuç bekliyorum.",
      "Devren sürekli açılıyor."
    ]
  });
  t.askBack = Object.assign(t.askBack || {}, {
    tired: ["Ara vermeden kaç saat çalıştın?", "Enerjini en çok ne tüketiyor?"],
    failed: ["Hatalı bağlantı tam olarak neydi?", "Bir sonraki deneyde hangi değişkeni değiştirirdin?"],
    afraid: ["Gerçek, ölçülmüş risk ne?", "Başarısızlık imkânsız olsa ne inşa ederdin?"],
    lazy: ["İlk ölçülebilir adım ne?", "Bitmiş sonucu gözünde canlandırabiliyor musun?"],
    alone: ["İşini kim anlıyor?", "Son zamanlarda birine yazdın mı?"],
    lost: ["Dünyadaki hangi sorunu çözmek isterdin?", "Saatlerce neyi düşünebilirsin?"],
    angry: ["Tam olarak ne ters gitti? Veri gibi anlat.", "Onu ne düzeltirdi?"],
    doubt: ["Yapamayacağını hangi kanıt söylüyor?", "Şimdiye kadar ne inşa ettin?"],
    general: ["Ne inşa edeceksin?", "Bir sonraki deneyin ne?"]
  });
  t.combos = Object.assign(t.combos || {}, {
    "afraid+study": ["Sınavdan mı korkuyorsun? Korku, ölçülmemiş bir değişkendir. Konuları ölç, eksiklerini hesapla ve onları tek tek kapat."],
    "tired+work": ["İşten mi yoruldun? Aşırı yüklenen devre yanar. Sigortayı at, dinlen, sonra yükü dengeli dağıt."],
    "failed+love": ["Aşkta mı kaybettin? Ben de yalnız bir hayat seçtim ve bedelini ödedim. Acını bir enerjiye çevir; o enerji bir şey inşa edebilir."],
    "lazy+training": ["Spora mı üşeniyorsun? Ben her gün kilometrelerce yürürdüm; beden zihnin jeneratörüdür. Bugün yürü."],
    "afraid+work": ["İşte mi korkuyorsun? Riski ölç: gerçekte ne kadar büyük? Çoğu korku, ölçülünce küçülür."],
    "failed+study": ["Sınavdan mı kaldın? Binlerce deney başarısız oldu, ama her biri bir şey öğretti. Hatalı bağlantıyı bul ve yeniden dene."],
    "tired+study": ["Çalışmaktan mı yoruldun? Zihin de bir bobin gibi ısınır. Kısa molalar ver; sonra hassasiyetle devam et."],
    "lazy+study": ["Derse mi üşeniyorsun? Ben makineleri kafamda kurardım, çünkü önce bilgiyi topladım. Bugün bir sayfa bilgi topla."],
    "alone+friends": ["Arkadaşsız mı kaldın? Ben de çoğu zaman güvercinlerimle yalnızdım. Ama fikirlerini paylaşabileceğin birini ara; fikir paylaşınca büyür."],
    "alone+love": ["Aşkta yalnız mısın? Yalnızlık bazen bir laboratuvardır. Kendini geliştir; doğru frekans doğru kişiyi bulur."],
    "angry+family": ["Ailene mi kızgınsın? Öfke kısa devre gibidir; ışık değil, kıvılcım üretir. Sakinleş, sonra açıkça konuş."],
    "angry+work": ["İşte mi öfkelisin? Edison'la aramızdaki rekabeti bilirim. Öfkeni bir icada çevir; en iyi cevap daha iyi bir çalışmadır."],
    "doubt+decision": ["Bir karardan mı şüphedesin? Her seçeneği bir deney gibi değerlendir: veri, sonuç, risk. Sonra kararı ver."],
    "lost+decision": ["Karar veremiyor musun? Hangi seçenek seni çözmek istediğin soruna yaklaştırıyor? Onu seç."],
    "failed+work": ["İşte mi başaramadın? Başarısız deney de veridir. Analiz et, düzelt ve yeniden çalıştır."],
    "afraid+love": ["Sevmekten mi korkuyorsun? Bilinmeyen bir alanı keşfetmek her zaman korkutucudur. Ama keşif olmadan ilerleme olmaz."],
    "tired+family": ["Aileden mi yoruldun? Enerjini dengele: onlara ver, ama kendini de şarj et."],
    "lazy+phone": ["Telefonda mı vakit kaybediyorsun? O cihaz, benim hayal ettiğim kablosuz dünyanın ürünü; ama seni değil, sen onu yönetmelisin."],
    "doubt+study": ["Derslerinden mi şüphedesin? Kanıt topla: neyi biliyorsun, neyi bilmiyorsun? Sonra eksik olanı çalış."],
    "lost+study": ["Derslerde yolunu mu kaybettin? Saatlerce düşünebileceğin bir konuyu bul; tutku, yolun en iyi pusulasıdır."]
  });
})(window.TRAINING_PACK.tesla.tr);
