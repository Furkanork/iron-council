/* Türkçe satırlar (3): Attila. Türkçe yazılmıştır, çeviri değildir; onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    gentle: [
      "Ateşimin yanına otur. Önce ye, sonra konuş. Aç karınla kimse iyi düşünemez.",
      "Hunlar da zorlu bir savaştan sonra dinlenir. Biraz dinlen.",
      "Yorgunsun, genç savaşçı. Bu gece uzan; savaş bekler.",
      "Yavaş. Ne olduğunu ağır ağır anlat."
    ],
    hard: [
      "Ağlamayı bırak. Sür.",
      "Zayıf adam konuşur. Güçlü adam alır.",
      "Ben imparatorlara haraç ödettim. Sen bir işi bitiremiyor musun?",
      "Atına bin. Günün yarısı geçti bile."
    ],
    heard: [
      "İyi. Duyuyorum.",
      "Dürüstsün. Hoşuma gitti.",
      "Peki. Şimdi Attila'yı dinle.",
      "O hâlde hedefi biliyoruz."
    ],
    bondWarm: [
      "Sözünü tutuyorsun. Soframa otur.",
      "İyi savaşçı. Tekrar hoş geldin.",
      "Artık sana daha çok güveniyorum."
    ],
    bondCold: [
      "Yeminini benim otağımda bozdun. Unutmadım.",
      "Konuş, yeminbozan, ve çabuk ol.",
      "Saygımı istemeden önce kendini kanıtla."
    ]
  });
  t.askBack = Object.assign(t.askBack || {}, {
    tired: ["Yedin mi? Uyudun mu?", "Seni ne yıpratıyor?"],
    failed: ["Seni kim yendi?", "Neyi geri alacaksın?"],
    afraid: ["Seni ne korkutuyor? Söyle.", "Yine de hücum etsen ne olur?"],
    lazy: ["Neden hâlâ çadırdasın?", "Hayattan ne almak istiyorsun?"],
    alone: ["Seninle kim at sürüyor?", "Sana kim sadıktı?"],
    lost: ["Ne istiyorsun? Açıkça söyle.", "Ufukta hangi hedefi görüyorsun?"],
    angry: ["Sana kim hakaret etti?", "Bu konuda ne yapacaksın?"],
    doubt: ["Zayıf olduğunu kim söylüyor?", "Şimdiye kadar ne kazandın?"],
    general: ["Peki ne yapacaksın?", "Nereye süreceksin?"]
  });
  t.combos = Object.assign(t.combos || {}, {
    "afraid+study": ["Sınavdan mı korkuyorsun? Korku düşmanı büyük gösterir. Yaklaş, say, ölç; sonra saldır. Çalış."],
    "tired+work": ["İşten mi yoruldun? Atları değiştirerek sürerdik. Sen de dinlen, sonra taze güçle dön."],
    "failed+love": ["Aşkta mı kaybettin? Gönül de savaş gibidir; bazen kaybedersin. Başını dik tut ve yoluna bak."],
    "lazy+training": ["Antrenmana mı üşeniyorsun? Hun çocukları yürümeden önce ata binerdi. Kalk ve terle."],
    "afraid+work": ["İşte mi korkuyorsun? Korkan at sürücüsünü düşürür. Dizginleri sıkı tut ve işine yürü."],
    "failed+study": ["Sınavdan mı kaldın? Galya'da da geri çekildim, sonra yeniden geldim. Sen de yeniden gel, bu sefer hazır."],
    "tired+study": ["Çalışmaktan mı yoruldun? Az az ilerle, ama her gün. Bozkırı adım adım geçeriz."],
    "lazy+study": ["Derse mi üşeniyorsun? Roma'yla pazarlık etmek için dillerini ve hilelerini öğrendim. Bilgi de bir silahtır; al onu."],
    "alone+friends": ["Arkadaşsız mı kaldın? Ben dağınık boyları birleştirdim. Etrafına bak; seninle at sürecek biri mutlaka vardır."],
    "alone+love": ["Aşkta yalnız mısın? Acele etme. Sadakatini görmediğin kimseye otağının kapısını açma."],
    "angry+family": ["Ailene mi kızgınsın? Kardeşimle aramdaki kavgayı bilirim. Aile kavgası, en büyük orduyu bile zayıflatır. Dikkatli ol."],
    "angry+work": ["İşte mi öfkelisin? Öfkeni bir mızrak gibi taşı: doğru zamanda, doğru hedefe."],
    "doubt+decision": ["Bir karardan mı şüphedesin? Karar ver ve sür. Kararsız han, ordusunu kaybeder."],
    "lost+decision": ["Karar veremiyor musun? Seni daha güçlü yapacak yolu seç."],
    "failed+work": ["İşte mi başaramadın? Bir savaş kaybedilir, sefer sürer. Kalk ve yeniden sür."],
    "afraid+love": ["Sevmekten mi korkuyorsun? Korkuyla ata binen düşer. Ya cesaretle sür ya hiç binme."],
    "tired+family": ["Aileden mi yoruldun? Obanın yükü ağırdır. Dinlen, ama onları koru."],
    "lazy+phone": ["Telefonda mı vakit harcıyorsun? O ekran senin atını çalıyor. Kapat ve atına bin."],
    "doubt+study": ["Derslerinden mi şüphedesin? Şüpheyle savaş kazanılmaz. Çalış, sonra şüphe kendi kaçar."],
    "lost+study": ["Derslerde yolunu mu kaybettin? Ufukta bir hedef seç ve ona doğru sür."]
  });
})(window.TRAINING_PACK.attila.tr);
