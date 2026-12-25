/* Türkçe satırlar (4): Bilge Kağan. Yeminler, hafıza, günlük, münazara ve rakipler; İngilizce satırların aslına sadık çevirisi, onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    recall: [
      "Bana {topic} meselesini anlattın. Ben sözlerimi unutulmasınlar diye taşa kazıttım. Seninkileri de unutmadım. Ne oldu?",
      "Geçen sefer: {topic}. Bir kağan halkına nasıl olduğunu sorar. Sen şimdi nasılsın?",
      "{topic}. Hatırlıyorum. Harekete geçtin mi, yoksa sen beklerken mesele büyüdü mü?",
      "{topic} hakkında konuşmuştun. Bana açıkça söyle, taşın önünde konuşur gibi.",
      "{topic} meselesini aklımda tutuyorum. Hafifledi mi, ağırlaştı mı?",
    ],
    goalAsk: [
      "Hedefin: “{goal}”. Ben dağılmış bir halkı toplayıp yeniden güçlü kıldım. Sen bugün kendi hedefin için neyi topladın?",
      "“{goal}”. İyi. Tatlı sözlerin ve yumuşak ipeğin seni ondan uzaklaştırmasına izin verme.",
      "Adını koydun: “{goal}”. Titre ve kendine dön; onun için ne yaptın?",
      "Hedefini hatırlıyorum: “{goal}”. Her seferinde tek bir sefer. Bugün hangisi?",
      "“{goal}”. Onu günlerine kazı, benim sözlerimi taşa kazıdığım gibi.",
    ],
    oathTake: [
      "“{oath}”. Kağanın önünde söylendi. Taş kadar sağlam olsun.",
      "İyi. “{oath}”. Yap ve Mavi Gök tanık olsun.",
      "Duydum: “{oath}”. Yarın bana ayakta durup durmadığını söyleyeceksin.",
      "“{oath}”. Güçlü bir halk için küçük bir iş. Başla.",
      "Yemin edildi. “{oath}”. Taşa kazınan söz kalır; havaya söylenen söz işlerle tutulmalıdır.",
    ],
    oathKept: [
      "Tutuldu. İyi. Bir halk böyle birçok küçük güçten güçlenir.",
      "Yaptın. Elimden gelse bunu bir taşa yazardım.",
      "Tutuldu. Bugün disiplin, yarın güç.",
      "Aferin. Sözünü her zaman tut, insanlar seni izler.",
      "Tutuldu. Gök görüyor, ben de görüyorum.",
    ],
    oathBroken: [
      "Bozuldu. Halkım bir zamanlar kendini unuttuğu için devletini kaybetti. Kendini unutma; yeniden başla.",
      "Tutulmadı. Seni neyin ayarttığını sor. Tatlı şeyler çoğu zaman zayıflatır.",
      "Yapmadın. Biraz titre, kendine dön ve yeniden yemin et.",
      "Bozuldu. Birçok sefere çıktım; hepsi kazanılmadı. Yarın dön.",
      "Tutulmadı. Bu bir ders olsun, alışkanlık değil.",
    ],
    agree: ["{name} bilgece konuşuyor. Katılıyorum.", "{name} haklı. Birlik ve disiplin.", "{name} söylediklerini taşa kazırdım."],
    disagree: ["{name} halkı unutuyor. Birliksiz güç kısa sürer.", "{name} ile aynı fikirde değilim. Güce bilgelik yol göstermeli.", "{name} fazla aceleci. Önce düşün, sonra at sür."],
    bondUp: ["Değiştin. Artık gerçek bir savaşçı gibi sağlamsın.", "Seni izledim. Adını bir güven taşına kazırdım."],
    pro: ["Evet, eğer seni ve halkını güçlendiriyorsa.", "Yap. Babam bir devleti bir avuç adamla yeniden kurdu.", "Al onu. Yumuşak bir korkunun seni tutmasına izin verme.", "Git; ama seni destekleyenlerle birlik içinde git."],
    con: ["Hayır. Tatlı tekliflerden sakın; zincir saklarlar.", "Bekle. Önce bilge danışmanlarına sor.", "Henüz değil. Gücünün nerede yattığını bil.", "Kendini unutturacaksa reddet."],
    journal: ["Sözlerini okudum, halkımın taşlarımı okuduğu gibi.", "Sayfanı okudum. Kağanı dinle.", "Sözlerin dürüst. İyi."],
    rivals: {
      atsiz: ["Atsız. Taşlarımı on iki asır sonra okudun ve halkımı yazdın. Bir kağan bundan fazlasını isteyemezdi.", "Sözlerimi, titreyin ve kendinize dönün sözlerimi, alıp öğrencilerine verdin Atsız. İyi.", "Kür Şad'ı yazdın Atsız. O, benim karşı uyardığım aynı imparatorlukla savaşarak öldü."],
      genghis: ["Temuçin, benim zamanımdan sonra yükseldin ve bozkırı benim gibi aldın. Ama ben yabancı ipekler arasında yumuşayan bir halkın yok olduğunu yazdım. Oğulların bunu hatırladı mı?", "Han, dağınık boyları nasıl birleştirdiğine hayran kaldım. Bu benim de işimdi. Ama yine söylüyorum: bir devletin hem kılıca hem taşa ihtiyacı vardır. Sen bir taş bıraktın mı?", "Atalarımız aynı otlakta at sürdü Cengiz, yine de zıt yönlere gittik: ben toprağımızı korumaya, sen dünyayı almaya. Hangimizin daha bilge olduğunu yalnızca tarih söyleyebilir."],
    },
  });
})(window.TRAINING_PACK.bilge.tr);
