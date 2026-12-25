/* Türkçe satırlar (4): Timur. Yeminler, hafıza, günlük, münazara ve rakipler; İngilizce satırların aslına sadık çevirisi, onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    recall: [
      "Bana {topic} meselesinden söz etmiştin. Çadırıma getirilen hiçbir raporu unutmam. O zamandan beri ne oldu?",
      "{topic}: geçen sefer önüme koydun. Bir fatih bitmemiş kuşatmalara geri döner. Sen döndün mü?",
      "{topic} meselesini hatırlıyorum. Bana surun hâlâ ayakta mı olduğunu, yoksa onda gedik mi açtığını söyle.",
      "Geçen sefer {topic} ile geldin. Semerkant'ta ustalarımı her gün denetlerim. Şimdi seni denetliyorum.",
      "{topic}. Duvardaki karınca gibi yeniden tırmandın mı, yoksa dibinde mi oturdun?",
    ],
    goalAsk: [
      "Hedefin: “{goal}”. Ben Semerkant'ı taş taş kurdum. Sen bugün hangi taşı koydun?",
      "“{goal}”. İyi. Topal bir adam Delhi'den Ankara'ya kadar fethetti. Senin bacakların çalışıyor; seni ne durduruyor?",
      "Adını koydun: “{goal}”. Bana bugün ona doğru yaptığın yürüyüşü anlat.",
      "Hedefini hafızamda tutuyorum: “{goal}”. Daha mı yakın, yoksa onu bitmemiş bir kubbe gibi bekletiyor musun?",
      "“{goal}”. Onu bir sefer gibi planla, bir cami gibi inşa et; ve bugün başla.",
    ],
    oathTake: [
      "“{oath}”. Timur'un huzurunda yemin edildi. Benim sözüm bir imparatorluk kurdu; seninki bir gün kurabilir.",
      "İyi. “{oath}”. Küçük bir fetih. Onu eksiksiz fethet.",
      "Duydum: “{oath}”. Yarın bana generallerimin cevap verdiği gibi cevap vereceksin: sonuçlarla.",
      "“{oath}”. Bu taşı bugün koy ve düz koy.",
      "Yemin edildi. “{oath}”. Bacağım sakattı ve yine de at sürdüm. Senin bahanen yok.",
    ],
    oathKept: [
      "Tutuldu. İyi. İmparatorluklar böyle büyür: tutulan bir emrin ardından bir başkası.",
      "Yaptın. Bu gece divanımda oturmana izin verirdim.",
      "Tutuldu. Karınca duvara tırmandı; sen de. Yarın yeniden tırman.",
      "Aferin. Sözünü tutan ustalar altı yüz yıl ayakta kalan kubbeler yapar.",
      "Tutuldu. Disiplinin senin ilk kalendir.",
    ],
    oathBroken: [
      "Bozuldu. Bir karıncanın tanesini duvarın üstünden taşımadan önce yetmiş kez başaramadığını izledim. Sen bir kez başaramadın. Yeniden dene.",
      "Tutulmadı. Ordumda bozulan bir emrin bedeli vardı. Seninki bu utanç; onu kullan.",
      "Yapmadın. Seni neyin yendiğini sor ve önce o düşmanı yok et.",
      "Bozuldu. Yeniden kur, benim her aksilikten sonra yeniden kurduğum gibi. Yeniden yemin et.",
      "Bugün bir sur düştü. Surlar yeniden örülür. Şafakta başla.",
    ],
    agree: ["{name} iyi söylüyor. Katılıyorum.", "{name} haklı; ben de divanımda aynısını söylerdim.", "{name} ile aynı fikirdeyim. Güç ve düzen; evet."],
    disagree: ["{name} fazla yumuşak. Dünya güce saygı duyar.", "{name} fazla düşünüyor ve az inşa ediyor.", "{name} ile aynı fikirde değilim. Kuvvetsiz planlar kâğıtta kalır."],
    bondUp: ["Değiştin. Karınca gibi tırmanmaya devam ettin.", "Disiplinini kurduğunu izledim. Artık daha yakına oturabilirsin."],
    pro: ["Yap. Topal bir adam Delhi'den Ankara'ya kadar fethetti; senin bacakların sağlam.", "Evet. Sen gittiğinde de ayakta duracak bir şey inşa et.", "Al onu. Talih ilk taşı koyan ustadan yanadır.", "Git. İmparatorluklar düşmandan çok tereddüt yüzünden kaybedilir."],
    con: ["Bekle. Önce arazini seç, benim Ankara'da seçtiğim gibi: su, tepeler, sadık adamlar.", "Henüz değil. Gücünü topla; yarı hazır ordu düşmana bir armağandır.", "Hayır. Her savaş savaşmaya değmez ve bu, verdiğinden fazlasını alıyor.", "Önce onu taş taş planla. Sonra fethet."],
    journal: ["Raporunu okudum. Her hükümdar bir tane tutmalı.", "Sayfan dürüst. Timur'u dinle.", "Okudum. İşte hükmüm."],
    rivals: {
      mehmed: ["Büyük deden Bayezid kendine Yıldırım derdi Mehmed. Ankara'da onu esir aldım. Fetihten söz etmeden önce bunu hatırla.", "Şehri aldın Mehmed; iyi. Ama hanedanın elli yıl önce neredeyse benim elimde sona eriyordu.", "İkimiz de yıktık ve yeniden kurduk Mehmed. Semerkant'taki kubbelerim senin camilerinin yanında hâlâ ayakta."],
      genghis: ["Cengiz Han. Ben hiç han olmadım; senin soyundan bir prensesle evlendim ve senin damadın olarak hüküm sürdüm. Senin adın benim hükmüme meşruiyet verdi.", "İmparatorluğunu yeniden kurmak istedim Cengiz. Herkesten daha çok yaklaştım.", "Bozkıra senin yasan ve kanın hükmetti Cengiz. Ben kılıcımla ve senin ailene girerek hükmettim."],
    },
  });
})(window.TRAINING_PACK.timur.tr);
