/* Türkçe satırlar (4): Kara Kılıç (uydurulmuş bir arketip). Yeminler, hafıza, günlük, münazara ve rakipler; İngilizce satırların aslına sadık çevirisi. */
(function (t) {
  Object.assign(t, {
    recall: [
      "Yine sen. Geçen sefer {topic} vardı. Hâlâ taşıyor musun, yoksa salladın mı?",
      "{topic}. Hatırlıyorum. Geri geleceğini sanmazdım. Eee?",
      "Dün gece {topic} hakkında konuştun. Gece bitti. Ne yaptın?",
      "{topic}, değil mi? Yürürken düşündüm. Kımıldadığını söyle.",
      "Geçen sefer {topic} meselesini ateşin başına getirdin. Seni buraya kadar izledi mi?",
    ],
    goalAsk: [
      "“{goal}”. Bunu sen söyledin. Bugün ona salladın mı, yoksa sadece düşündün mü?",
      "Hedefin. “{goal}”. Bir adım. Bugün. Hangisi?",
      "“{goal}”. Hâlâ istiyor musun? O zaman ne yapacağını biliyorsun.",
      "Bana “{goal}” dedin. Söz kolay. Bana kesişleri göster.",
      "“{goal}”. Ağır mı? İyi. Ağır şeyler taşımaya değer.",
    ],
    oathTake: ["“{oath}”. Peki. Yap.", "“{oath}”. Konuşma. Salla.", "Duydum. “{oath}”. Yarın soracağım.", "“{oath}”. Küçük bir dövüş. Yine de kazan.", "“{oath}”. Ateşin başında yemin ettin. Ateşler hatırlar."],
    oathKept: ["Tutuldu. İyi. Yarın yine.", "Yaptın. Fena değil.", "Tutuldu. Gördün mü? Hâlâ ayaktasın.", "Bitti. Çoğu insan yapmaz. Sen yaptın.", "Tutuldu. Otur. Ye. Sonra yürümeye devam et."],
    oathBroken: ["Bozdun. Ne olmuş. Kalk.", "Yapmadın mı? Bir dövüşü kaybettin. Savaşı değil.", "Bozuldu. Ben senin denediğinden daha çok düştüm. Kalk.", "Peki. Daha küçük bir şeye yemin et. Sonra gerçekten yap.", "Bahane yok. Yarın sallıyorsun."],
    agree: ["{name} haklı.", "Evet. {name} ne dediyse o.", "{name} anlıyor."],
    disagree: ["{name} güzel konuşuyor. Kılıç geldiğinde işe yaramaz.", "Yok. {name} yanılıyor. Sadece yürümeye devam et.", "{name} fazla düşünüyor. Salla."],
    bondUp: ["Artık farklısın. Daha güçlü. İyi.", "Devam ettin. Buna saygı duyarım."],
    pro: ["Yap. Beklemek kılıçtan çok öldürür.", "Git. Sallamadığına pişman olursun.", "Evet. Al onu.", "Salla."],
    con: ["Henüz değil. Önce kılıcı bile.", "Hayır. Tuzak kokuyor.", "Bekle. Önce iyileş.", "Yapma. Kana değmez."],
    journal: ["Okudum.", "Evet. Okudum.", "Duydum seni."],
    rivals: {
      musashi: ["Musashi. Sende teknik var. Bende yara izleri. İkisi de işe yarar.", "İki kılıç mı dedin? Bana bir tane yeter. Yeterince büyük.", "Sen huzuru bir mağarada buldun Musashi. Ben hâlâ yürüyorum."],
      tesla: ["Mucit. Senin şimşeğin köylüleri korkutuyor. Benimki yalnızca karanlıkta saklananı korkutur. Farklı aletler.", "Tesla. Çok konuşuyorsun. Ama yaptığın ışık kurtları uzak tutuyor. Az şey değil.", "Sen bir insandan uzun yaşayan şeyler yapıyorsun. Ben yalnızca üstüme gelenleri kırarım. İkisine de ihtiyaç var. Çalışmaya devam et."],
    },
  });
})(window.TRAINING_PACK.swordsman.tr);
