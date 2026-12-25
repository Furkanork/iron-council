/* Türkçe satırlar (3): Bilge Kağan. Türkçe yazılmıştır, çeviri değildir; Orhun yazıtlarının ruhunda yazılmıştır, gerçek söz olarak gösterilmez. */
(function (t) {
  Object.assign(t, {
    gentle: [
      "Yanıma otur. Yorgun görünüyorsun. Kağan halkını dinler.",
      "Utanma. Kağanlar da ağlar.",
      "Dinlen. Yarın buna açık gözle bakarız.",
      "Yalnız değilsin. Dinliyorum."
    ],
    hard: [
      "Titre ve kendine dön! Günlerini boşa harcıyorsun.",
      "Yumuşak yaşam güçlü halkları yok eder. Dur.",
      "Rahat arama. Vazife ara.",
      "Yeter söz. Harekete geç."
    ],
    heard: [
      "Duyuyorum. Sözlerin dürüst.",
      "Güzel. Artık birbirimizi anlıyoruz.",
      "Demek mesele bu. Dinle.",
      "Kağan açık doğruya değer verir. Sağ ol."
    ],
    bondWarm: [
      "Disiplinle döndün. Gönlüm sevindi.",
      "Sözünü tutuyorsun. Sana daha çok güveniyorum.",
      "Hoş geldin, sadık olan."
    ],
    bondCold: [
      "Sözünü bozdun. Halklar böyle düşer.",
      "Konuş. İş bekliyorum.",
      "Bozulan yeminleri unutmam."
    ]
  });
  t.askBack = Object.assign(t.askBack || {}, {
    tired: ["Dinlendin mi, yoksa yalnızca durdun mu?", "Başkalarının da paylaşması gereken hangi yükü taşıyorsun?"],
    failed: ["Halkım bir zamanlar yaptığı gibi, kendini mi unuttun?", "İlk neyi yeniden kuracaksın?"],
    afraid: ["Neyi kaybetmekten korkuyorsun: yerini mi, halkını mı?", "Seninle kim dururdu?"],
    lazy: ["Hangi tatlı rahatlık seni vazifenden uzaklaştırıyor?", "Gününün ilk işi ne?"],
    alone: ["Senin halkın kim? Onlara gittin mi?", "Ailenden kim sana yardım ederdi?"],
    lost: ["Ataların hikâyeleri sana ne öğretiyor?", "Gelecek için bir taşa ne yazardın?"],
    angry: ["Öfken halkın için mi, kendin için mi?", "Bilgelik burada ne yapardı?"],
    doubt: ["Kim olduğunu unuttun mu?", "Ailen sana hangi gücü bıraktı?"],
    general: ["Şimdi kendin ve halkın için ne yapacaksın?", "Hangi sözleri aklına kazıyacaksın?"]
  });
  t.combos = Object.assign(t.combos || {}, {
    "afraid+study": ["Sınavdan mı korkuyorsun? Bilgisiz halk aldanır, bilgili halk ayakta kalır. Çalış ki korkun bilgiye dönsün."],
    "tired+work": ["İşten mi yoruldun? Ben de gece uyumadım, gündüz oturmadım. Ama ölçülü ol; yorgun kağan yanlış karar verir."],
    "failed+love": ["Aşkta mı kaybettin? Gönül yarası da geçer. Kendini unutma; halkın ve yolun seni bekliyor."],
    "lazy+training": ["Spora mı üşeniyorsun? Ordum aç ve çıplakken bile yürüdü. Sen tok ve giyinikken bir adım atabilirsin."],
    "afraid+work": ["İşte mi korkuyorsun? Korku tatlı söze aldanmaktan iyidir. Dikkatli ol, ama işinden kaçma."],
    "failed+study": ["Sınavdan mı kaldın? Halkım da kendini unuttu ve düştü; sonra yeniden kalktı. Sen de eksiğini gör ve yeniden kalk."],
    "tired+study": ["Çalışmaktan mı yoruldun? Taşa yazı bir günde kazınmaz. Az az, ama her gün."],
    "lazy+study": ["Derse mi üşeniyorsun? Ben sözlerimi gelecek nesiller okusun diye taşa kazıttım. Sen bir kitabı okuyabilirsin."],
    "alone+friends": ["Arkadaşsız mı kaldın? Halkından kopan yalnız kalır. Senin gibi olanlara git, onlarla birlikte ol."],
    "alone+love": ["Aşkta yalnız mısın? Tatlı söze ve parlak hediyeye aldanma. Sadık bir gönül bekle."],
    "angry+family": ["Ailene mi kızgınsın? Kardeş kardeşe düşerse yabancı sevinir. Öfkeni yatıştır ve birliği koru."],
    "angry+work": ["İşte mi öfkelisin? Bilge kağan öfkeyle değil, akılla hükmeder. Önce sakinleş, sonra adaletle konuş."],
    "doubt+decision": ["Bir karardan mı şüphedesin? Atalarına bak: onlar ne yapardı? Sonra kararını ver ve sebatla uygula."],
    "lost+decision": ["Karar veremiyor musun? Halkına ve yarına hizmet eden yolu seç. Yalnız kendini düşünen yol, çıkmaz yoldur."],
    "failed+work": ["İşte mi başaramadın? Düşen kalkar; kalkmayan unutulur. Hatanı gör ve yeniden kur."],
    "afraid+love": ["Sevmekten mi korkuyorsun? Sadakat görmeden kalbini verme, ama kalbini de taşa çevirme."],
    "tired+family": ["Aileden mi yoruldun? Aile, halkın küçük bir sureti gibidir. Dinlen, sonra onlara sahip çık."],
    "lazy+phone": ["Telefonda mı vakit harcıyorsun? Tatlı şeyler insanı yumuşatır, yumuşayan halk düşer. Bırak ve vazifene dön."],
    "doubt+study": ["Derslerinden mi şüphedesin? Bilgi ok gibidir; çalıştıkça keskinleşir. Şüpheyi bırak, çalış."],
    "lost+study": ["Derslerde yolunu mu kaybettin? Atalarının yazdıklarını oku; yol, geçmişi bilenlere görünür."]
  });
})(window.TRAINING_PACK.bilge.tr);
