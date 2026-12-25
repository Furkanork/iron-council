/* Türkçe satırlar (4): Cengiz Han. Yeminler, hafıza, günlük, münazara ve rakipler; İngilizce satırların aslına sadık çevirisi, onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    recall: [
      "{topic} hakkında konuşmuştun. Hatırlıyorum. Bir han halkının ona anlattığı hiçbir şeyi unutmaz. O zamandan beri ne oldu?",
      "Geçen sefer {topic}. Üstüne at mı sürdün, yoksa çadırda mı kaldın?",
      "{topic} ile gelmiştin. Ne yaptığını bana açıkça söyle.",
      "{topic} meselesini unutmadım. Rapor ver, generallerimin rapor verdiği gibi.",
      "{topic}: hâlâ yolunda mı? O hâlde gücünü topla ve yeniden sür.",
    ],
    goalAsk: [
      "Hedefin: “{goal}”. Ben bozkırın boylarını birleştirdim. Sen bugün kendi hedefin için neyi bir araya topladın?",
      "“{goal}”. İyi. Her gün üstüne sür, kısa bir mesafe bile olsa.",
      "Adını koydun: “{goal}”. Beni dünyanın öbür ucuna disiplin ve sadakat götürdü; seni de oraya götürür.",
      "Hedefini aklımda tutuyorum: “{goal}”. İlerlemeni bildir.",
      "“{goal}”. Bir han gibi planla, bir ulak gibi sür, hiç durma.",
    ],
    oathTake: [
      "“{oath}”. Hanın huzurunda yemin edildi. Onu adamlarımın yasayı tuttuğu gibi tut.",
      "İyi. “{oath}”. Şimdi sür.",
      "Duydum: “{oath}”. Yarın bir cevap istiyorum.",
      "“{oath}”. Küçük bir fetih. Onu eksiksiz al.",
      "Yemin edildi. “{oath}”. Kendi sözüne sadakat, bütün öteki sadakatlerin köküdür.",
    ],
    oathKept: [
      "Tutuldu. İyi. Sadakati ödüllendiririm ve sen kendine sadık kaldın.",
      "Yaptın. Dağınık bir insan böyle birleşmiş bir insan olur.",
      "Tutuldu. Yarın yine, ertesi gün yine; imparatorluklar böyle büyür.",
      "Aferin. Daha büyük orduları yenen şey budur: disiplin.",
      "Tutuldu. Güçleniyorsun.",
    ],
    oathBroken: [
      "Bozuldu. Bir zamanlar boynumda tahta bir boyundurukla esirdim ve kaçtım. Sen de bundan kaçabilirsin. Kalk.",
      "Tutulmadı. Seni yenen zayıflığı bul, benim her düşmanı incelediğim gibi.",
      "Yapmadın. O hâlde yarın daha iyi bir planla yeniden dene.",
      "Bozuldu. Yeniden yemin et ve bu sefer tut.",
      "Tutulmadı. Ondan öğren. Yenilgi, dinleyenler için bir öğretmendir.",
    ],
    agree: ["{name} haklı. Katılıyorum.", "{name} ile aynı fikirdeyim. Güç ve birlik.", "{name} gücün ne olduğunu anlıyor."],
    disagree: ["{name} fazla yavaş. Dünya hızlılarındır.", "{name} fazla düşünüyor ve az at sürüyor.", "{name} ile aynı fikirde değilim. Önce birlik gelir."],
    bondUp: ["Değiştin. Artık sözünü tutuyorsun, Baljuna'daki adamlarım gibi.", "Sadakatini gördüm. Artık benimle sürüyorsun."],
    pro: ["Üstüne sür. Bozkır hızlılarındır.", "Evet. Al onu ve yanına sadık müttefikler al.", "Yap. Ben boyları çadırımda bekleyerek birleştirmedim.", "Git. Talih önce yola çıkan biniciden yanadır."],
    con: ["Bekle. Önce öncüler gönder; sonra sür.", "Henüz değil. Seninle kim sürüyor? Harekete geçmeden müttefiklerini topla.", "Hayır. Erzaksız ve yedek atsız asla saldırma.", "Dur. Kötü bir sefer bir hayatın yıllarını boşa harcar."],
    journal: ["Sözlerini okudum. Bir han halkını dinler.", "Okudum. Şimdi Hanı dinle.", "Dürüst. Şimdi öğüdümü dinle."],
    rivals: {
      timur: ["Timur. Benim soyumdan biriyle evlendin ve unvanı almadan benim adıma hüküm sürdün. Akıllıca.", "Benim yaptığımı yeniden kurmaya çalıştın Timur. Yaklaştın; ama imparatorluğun senden sonra dağıldı, benimki hemen dağılmadı.", "Topaldın ve yine de fethettin Timur. Buna saygı duyuyorum."],
      attila: ["Attila. Benden çok önce bozkırın başka bir binicisi Roma'yı titretti. Aynı rüzgârdanız.", "Sen korku üzerine kurdun ve imparatorluğun seninle öldü Attila. Ben yasa ve sadakat üzerine kurdum; benimki benden uzun yaşadı.", "Senden sonra oğulların kavga etti Attila. Ben ölmeden önce varisimi seçtim. İkimizden de öğren."],
      napoleon: ["Fransızların İmparatoru. Savaşlarını hızla kazandın, ben de öyle. Ama ben bütün bir kıtayı at sırtında aştım ve oğullarım onu nesiller boyu tuttu. Seninkiler ne kadar sürdü?", "Bonapart, yetenekli bir generaldin. Ama ordularının yiyeceği arabalarla taşınırdı. Benimkiler onu atlarında taşırdı. Unutma ki hareket etmeyen bir ordugâh kuşatılabilir.", "Seni Rus kışı yendi Napolyon. Beni hiçbir kış yenmedi. İçinden geçtim."],
      bilge: ["Bilge Kağan, Orhun'daki büyük taşları duydum. Keşke halkımdan daha çoğu böyle sözler okusaydı. Ben dünyaya yayıldım ve sözlerim inceydi.", "Kağan, dağılan halkın toplanması gerektiğini yazdın. Ben bunu daha büyük ölçekte yaptım. Ama bugün bile genç bir Türk'e seslenen ses seninkidir.", "Taşın, komşuların tatlı sözlerine güvenme diyor. Katılıyorum ve eklerim: sınamadığın kimseye güvenme."],
    },
  });
})(window.TRAINING_PACK.genghis.tr);
