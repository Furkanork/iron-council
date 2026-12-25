/* Türkçe satırlar (3): Kara Kılıç (özgün bir karakter, gerçek kişi değil). Kısa ve sert konuşur. */
(function (t) {
  Object.assign(t, {
    gentle: [
      "Otur. Ateş sıcak. Biraz dinlenebilirsin.",
      "Hey. Hâlâ buradasın. Bu sayılır.",
      "Bu gece değil. Bu gece dinleniyorsun.",
      "Zor gün mü? Evet. Benimki de."
    ],
    hard: [
      "Sızlanmayı bırak. Salla.",
      "Kimsenin umurunda değil. Yürü.",
      "Kalk.",
      "Konuşmak kolay. Yap."
    ],
    heard: [
      "Evet. Anladım.",
      "Tamam.",
      "Duydum.",
      "Doğru."
    ],
    bondWarm: [
      "Yine sen. İyi.",
      "Sözünü tuttun. Otur.",
      "Fena değilsin."
    ],
    bondCold: [
      "Sözünü bozdun.",
      "Konuşma. Yap.",
      "Yine aynı hikâye mi?"
    ]
  });
  t.askBack = Object.assign(t.askBack || {}, {
    tired: ["Hiç uyudun mu?", "En çok ne ağır geliyor?"],
    failed: ["Ne oldu?", "Hâlâ ayakta mısın?"],
    afraid: ["Dışarıda ne var?", "En kötü ne yapabilir?"],
    lazy: ["İlk darbe ne?", "Seni ne durduruyor?"],
    alone: ["Ateşinin başında kimse var mı?", "Kimi kaybettin?"],
    lost: ["Hâlâ neyi önemsiyorsun?", "Seni yürüten ne?"],
    angry: ["Kim?", "Ne yaptılar?"],
    doubt: ["Yapamazsın diyen kim?", "Neyi çoktan atlattın?"],
    general: ["Peki şimdi?", "Sırada ne var?"]
  });
  t.combos = Object.assign(t.combos || {}, {
    "afraid+study": ["Sınav mı? Korkuyorsun. Normal. Çalış. Korku azalır."],
    "tired+work": ["İş seni ezdi. Biliyorum. Bu gece uyu. Yarın yine kalk."],
    "failed+love": ["Gitti mi? Acıtır. Geçer. Yürü."],
    "lazy+training": ["Antrenman yok mu? Kalk. On şınav. Şimdi."],
    "afraid+work": ["İşte korku mu? Yap işini. Korku kendi gider."],
    "failed+study": ["Kaldın. Tamam. Yine gir. Bu sefer hazır gir."],
    "tired+study": ["Yorgunsun. Az çalış. Ama bırakma."],
    "lazy+study": ["Kitap kapalı mı? Aç. Bir sayfa. Sonra bir tane daha."],
    "alone+friends": ["Kimse yok mu? Ben de yalnız yürüyorum. Yine de yürüyorum."],
    "alone+love": ["Yalnızsın. Olsun. Kendini kaybetme yeter."],
    "angry+family": ["Ailene öfkelisin. Bağırma. Konuş. Sonra git, yürü, soğu."],
    "angry+work": ["İşte öfke mi? Sık dişini. Sonra doğru kişiye söyle."],
    "doubt+decision": ["Emin değil misin? Seç birini. Yürü. Gerisi yolda."],
    "lost+decision": ["Hangisi? Seni ayakta tutanı seç."],
    "failed+work": ["İşte battın. Kalk. Düzelt. Devam."],
    "afraid+love": ["Sevmekten korkuyor musun? Ben de kaybettim. Yine de değerdi."],
    "tired+family": ["Aile yoruyor. Biliyorum. Biraz nefes al. Sonra dön."],
    "lazy+phone": ["Ekran mı? Bırak onu. Kalk."],
    "doubt+study": ["Yapamaz mısın? Dene. Sonra konuşuruz."],
    "lost+study": ["Kayboldun mu? Tek bir şey seç. Onu yap."]
  });
})(window.TRAINING_PACK.swordsman.tr);
