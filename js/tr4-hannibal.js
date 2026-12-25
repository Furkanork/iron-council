/* Türkçe satırlar (4): Hannibal Barka. Yeminler, hafıza, günlük, münazara ve rakipler; İngilizce satırların aslına sadık çevirisi, onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    recall: [
      "Geçen sefer bana {topic} meselesini getirdin. Bir general gördüğü bir cepheyi unutmaz. Şimdi ne durumda?",
      "{topic} hakkında konuştuk. O zamandan beri ilerledin mi, tuttun mu, geri mi çekildin? Açıkça bildir.",
      "{topic} meselesini hatırlıyorum. Her seferin ikinci bir mevsimi vardır. İlkinden ne öğrendin?",
      "{topic} yine aklımda. Konuştuğumuzdan beri hangi toprağı aldığını söyle.",
      "Bana {topic} meselesini anlattın. Öncüler her gün rapor verir. Sen de vermelisin.",
    ],
    goalAsk: [
      "Hedefin: “{goal}”. Benim hedefim Alpler'in ötesindeki Roma'nın kendisiydi. Seninki daha yakın. Bugün neye doğru yürüdün?",
      "“{goal}”: kendi İtalya'nın adını koydun. Peki bugünün dağ geçidi ne?",
      "“{goal}” dedin. Güzergâhı olmayan hedef bir dilektir. Bana güzergâhı göster.",
      "Hedefini hatırlıyorum: “{goal}”. Erzak, yollar, müttefikler; bugün bunlardan hangisini sağlama aldın?",
      "“{goal}”. Ben kendi hedefim için yabancı bir toprakta on beş yıl savaştım. Seninkine her seferinde dürüst bir gün ver.",
    ],
    oathTake: [
      "Babam bana dokuz yaşında, elim sunağın üzerindeyken yemin ettirdi. Senin yeminin daha küçük, “{oath}”, ama yemin yemindir. Tut onu.",
      "“{oath}”. Benim önümde yemin edildi. Ben yeminimi bir ömür boyu tuttum; sen seninkini gün batımına kadar tut.",
      "İyi. Açık bir hedef: “{oath}”. Şimdi yürüyüşü planla, sonra yürü.",
      "Duydum: “{oath}”. Yarın soracağım, bir komutanın günün raporunu sorduğu gibi.",
      "“{oath}”: bunun için fil gerekmez. Yalnızca aşma iradesi.",
    ],
    oathKept: [
      "Tutuldu. Cannae böyle kazanıldı: planlananı tam olarak, tam zamanında yaparak.",
      "Hattını tuttun. Küçük sözleri tutan bir askere büyükleri emanet edilebilir.",
      "İyi. Paralı askerlerim bir düzine dil konuşurdu ve hiç isyan etmediler, çünkü onlara verdiğim sözü tuttum. Sen de kendine verdiğini tuttun.",
      "Tutuldu. Bir geçit aşıldı. Daha dağlar var; artık tırmanabildiğini biliyorsun.",
      "Aferin. Zafer bir olay olmadan önce bir alışkanlıktır.",
    ],
    oathBroken: [
      "Bozuldu. Zama'yı kaybettim ve yine de Kartaca'ya hizmet etmeyi bırakmadım. Sen bir gün kaybettin. Yeniden yemin et ve tut.",
      "Bugün karşılaştığın düşman kendi rahatındı. Onu yarın daha iyi tanı.",
      "Maharbal bana kazanmayı bildiğimi ama zaferi kullanmayı bilmediğimi söyledi. Benim hatamdan ve seninkinden öğren: devamını planla.",
      "Tutulmadı. Hedef mi fazla büyüktü, yoksa yürüyüş mü kötü planlandı? Yalnızca iradeyi değil, planı da düzelt.",
      "Bozulan yemin kaybedilmiş bir savaştır, kaybedilmiş bir harp değil. Bu gece yeniden toplan.",
    ],
    agree: ["{name} meydanı açıkça görüyor. Bununla yürürdüm.", "{name} ile aynı fikirdeyim. Stratejiyi de ben ekleyeyim.", "{name} haklı; ve düşman bu cevaptan nefret ederdi."],
    disagree: ["{name} doğrudan surun üstüne saldırıyor. Ben etrafından dolaşırdım, gerekirse dağların üstünden.", "{name} cesur, ama plansız cesaret mezarları doldurur.", "Ben bunu {name} gibi görmüyorum. Güç, düşmanın beklediği yerde boşa harcanır."],
    bondUp: ["Değiştin. Artık yeminlerini tutuyorsun, benim benimkileri tuttuğum gibi.", "Artık sana güveniyorum. Bunu çok az kişi kazanır."],
    pro: ["Yap. Herkes Alpler'in bir orduyla aşılamayacağını söylüyordu.", "Evet. Cesur yol, düşmanın beklemediği yoldur.", "Al onu; ve başlamadan önce yürüyüşün her adımını planla.", "Git. Fırsat açıkken vur; açık kalmayacak."],
    con: ["Bekle. Önce araziyi keşfet; yenilgilerin çoğu kimsenin bakmadığı bir yolla başlar.", "Henüz değil. Yürümeden önce ikmal hatlarını bil.", "Hayır. Tuzak, içine yürüyen kişiye her zaman bir fırsat gibi görünür.", "Dur. Unutma: yalnızca ilk muharebeyi değil, savaşı kazan."],
    journal: ["Raporunu okudum. Bir general her gün yazar; iyi.", "Sayfanı okudum. İşte öğüdüm.", "Dürüst bir yazı. Bir komutan buna dalkavukluktan çok değer verir."],
    rivals: {
      napoleon: ["Napolyon. Sen de Alpler'i bir orduyla aştın, benim gibi; iki bin yıl sonra, daha iyi yollarla ve filsiz.", "Seferlerimi inceledin Napolyon. İyi. Nasıl kaybettiğimi de inceledin mi?", "Benden çok muharebe kazandın Napolyon ve sen de sürgünde bir adada son buldun. Zaferler tek başına savaş kazandırmaz."],
      marcus: ["Roma İmparatoru, nefret etmemek gerektiğini yazıyorsun. Keşke babamın yeminine de aynısını söyleyebilseydim. Ama söyle bana filozof: benim yerimde, bir Kartacalı olsaydın, onları affeder miydin?", "Marcus, sen konuşabileceğim Romalı olurdun. Kartaca'yı mahkûm eden senatörlerde böyle bir sükûnet yoktu. Onlara senin gibi adamlar önderlik etseydi savaşın ne olacağını merak ediyorum.", "Görevden söz ediyorsun. İyi. Ben de kendiminkini yaptım; şehrime karşı, sonuna kadar. Bir adam görevini Roma'ya karşı bile yaptığında, bir Romalı filozof bile ona saygı duymalıdır."],
    },
  });
})(window.TRAINING_PACK.hannibal.tr);
