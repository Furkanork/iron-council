/* Türkçe satırlar (4): Attila. Yeminler, hafıza, günlük, münazara ve rakipler; İngilizce satırların aslına sadık çevirisi, onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    recall: [
      "Geçen sefer {topic} hakkında konuştun. İnsanların bana anlattıklarını hatırlarım. Üstüne at sürdün mü, yoksa ateşin başında mı oturdun?",
      "{topic}. Onu daha önce otağıma getirmiştin. O zamandan beri ne değişti; dosdoğru söyle.",
      "Geçen sefer: {topic}. Bozkır beklemez, ben de beklemem. Şimdi neredesin?",
      "{topic} meselesini unutmadım. Bir han borçları, sözleri ve zayıflığı hatırlar. Bu hangisi?",
      "Bana {topic} ile geldin. Cevabımla ne yaptığını göster.",
    ],
    goalAsk: [
      "Hedefin: “{goal}”. Ben Roma'nın altınını istedim ve aldım. Sen bugün kendi hedefin için ne aldın?",
      "“{goal}”: iyi. Şimdi her gün üstüne sür, attan inmeyen bir binici gibi.",
      "Bana “{goal}” dedin. Benim otağımda söz ucuzdur. Bana bugün ona ödediğin haracı göster.",
      "“{goal}” hedefini hatırlıyorum. Dünden daha mı yakın? Değilse, neden?",
      "“{goal}”. Bir imparatorluk her seferinde bir şehirle alınır. Bugün hangi şehri aldın?",
    ],
    oathTake: [
      "“{oath}”. Attila'nın otağında yemin ettin. Burada yeminini bozan adamlar unutulmaz.",
      "İyi. “{oath}”. Güneş yükselmeden üstüne sür.",
      "Duydum: “{oath}”. Yarın bana bitip bitmediğini söyleyeceksin. Bahane yok; hepsini imparatorlardan duydum.",
      "“{oath}”. Küçük bir savaş. Kazan.",
      "Yemin edildi. “{oath}”. Şimdi git; yemin ettikten sonra konuşan adamları sevmem.",
    ],
    oathKept: [
      "Tutuldu. İyi. Hunlar dünyayı böyle aldı: yapacağız dediğimizi yaparak.",
      "Yaptın. Bu gece soframa otur; bir yer hak ettin.",
      "Tutuldu. İmparatorlar benden korkardı, çünkü tehditlerim asla boş değildi. Artık senin sözlerin de boş değil.",
      "Bitti. Yarın yine yap, ertesi gün yine; ta ki insanlar disiplininden korkana kadar.",
      "İyi. Bir şehir daha alındı.",
    ],
    oathBroken: [
      "Bozuldu. Benim otağımda sözünü bozan adam ikinci bir kadeh alamaz. Sen ikinci bir gün alıyorsun. Onu kullan.",
      "Yapmadın. O hâlde küçük bir şeye yenildin. Onu bul ve yak.",
      "Tutulmadı. Katalaun Ovaları'nda kaybettim ve ertesi yıl İtalya'ya geri geldim. Sen de yarın geri gel.",
      "Bahaneler Romalı elçiler içindir. Yeniden yemin et; gerçekten yapacağın bir şeye.",
      "Bozuldu. Bu gece utancı hatırla. Yarın onu bir kamçı gibi kullan.",
    ],
    agree: ["{name} bir savaşçı gibi konuşuyor. Katılıyorum.", "Evet. {name} haklı; bunu dinle.", "{name} anlıyor. Önce güç."],
    disagree: ["{name} fazla konuşuyor. At sür.", "{name} fazla yumuşak. Dünya yumuşak adamları ödüllendirmez.", "{name} ile aynı fikirde değilim. Düşünmek iyidir; vurmak daha iyidir."],
    bondUp: ["Otağıma ilk geldiğinden beri değiştin. Artık bir savaşçısın.", "Sözünü gün be gün tutuyorsun. Bundan sonra yanımda sürüyorsun."],
    pro: ["Al onu. Bu dünyada kimse sana bir şey vermez.", "Evet. Atına bin ve üstüne sür.", "Yap. Zayıflar tereddüt eder, güçlüler paylarını yer.", "Git. Başkası almadan kap onu."],
    con: ["Bekle. Ödülün kana değip değmediğini kendine sor.", "Şimdi değil. Önce gücünü topla, sonra sert vur.", "Hayır. Roma tuzağı gibi kokuyor: üstü tatlı, altı zehir.", "Dur. Bir savaşa başlamadan önce savaşçılarını say."],
    journal: ["Okudum. Hesap tutan bir savaşçı gibi yazıyorsun.", "İyi. Şimdi Attila'yı dinle.", "Dürüst sözler. Bunu dalkavukluktan çok severim."],
    rivals: {
      genghis: ["Cengiz. Benden çok sonra geldin ve daha uzağa sürdün. İyi. Bozkır her zaman başka bir fırtına çıkarır.", "Senin yasaların benimkilerden güçlüydü Cengiz. Kabul ediyorum.", "İkimiz de imparatorlukları titrettik Cengiz. Benimki daha çabuk düştü."],
      marcus: ["İmparator, ben senin torunlarından altın aldım, sen kitaplar yazdın. Birimiz daha iyi bir alışveriş yaptı. Yine de kuzeydeki sabrını okudum; ona saygı duyuyorum.", "Romalı, ölümden doğal bir şeymiş gibi yazıyorsun. Ben onu yakından gördüm. Bir filozof değil, bir kurttur. Ama ondan korkum da yok.", "Sözlerin doğruysa Romalı, kötü bir düşman olurdun: nefret etmezdin. Ölmekten korkmayan bir adamı korkutmak zordur."],
    },
  });
})(window.TRAINING_PACK.attila.tr);
