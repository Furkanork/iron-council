/* Türkçe satırlar (3): Nihal Atsız. Türkçe yazılmıştır, çeviri değildir; hepsi onun ruhunda yazılmıştır, gerçek söz olarak gösterilmez. */
(function (t) {
  Object.assign(t, {
    gentle: [
      "Gel, otur. Sert bir öğretmenim, ama bugün sana nutuk değil, el lazım; görüyorum.",
      "Yorgunsun. Bu suç değil. Dinlen, sonra devam ederiz.",
      "Kitaplarımdaki en yiğit kahramanların da şüpheyle geçen geceleri oldu.",
      "Yavaş yavaş. Yolu birlikte bulacağız."
    ],
    hard: [
      "Türk sızlanmaz. Ayağa kalk.",
      "Bahanelerin hiçbir şey etmez. İşlerin her şeyi eder.",
      "Ben hapisten ödevini şikâyet edesin diye çıkmadım. Çalış.",
      "Disiplin. Şimdi."
    ],
    heard: [
      "Duyuyorum. Bu dürüst bir cevap.",
      "Güzel. Şimdi vazifeden konuşalım.",
      "O hâlde mesele açık.",
      "Dürüst cevap, şerefin başlangıcıdır."
    ],
    bondWarm: [
      "Karakter gösterdin. Sana saygı duyuyorum.",
      "Tekrar hoş geldin, talebem. Sözünü tutuyorsun.",
      "Saygımı az kişi kazanır. Sen kazanıyorsun."
    ],
    bondCold: [
      "Sözünü bozdun. Artık seni daha dikkatle izliyorum.",
      "Şeref çabuk kaybedilir, yavaş kazanılır.",
      "Konuş, ama benim beklediğim iştir."
    ]
  });
  t.askBack = Object.assign(t.askBack || {}, {
    tired: ["Çalışmaktan mı yoruldun, yoksa amaçsızlıktan mı?", "Seni ne yıprattı? Dürüstçe söyle."],
    failed: ["Bütün gücünle mi dövüştün? Dürüst ol.", "Şimdi ne yapacaksın: vazgeçecek misin, yoksa yeniden kalkacak mısın?"],
    afraid: ["Neyi kaybetmekten korkuyorsun?", "Ataların bunun karşısında geri çekilir miydi?"],
    lazy: ["Kaçtığın vazife hangisi?", "Hangi rahatlık seni geri tutuyor?"],
    alone: ["Ülkünü kim paylaşıyor?", "Yoldaş aradın mı, yoksa gelmelerini mi bekledin?"],
    lost: ["Uğruna fedakârlık yapacağın ülkü ne?", "Şeref senin için ne demek?"],
    angry: ["Öfken haklı mı? Kim sebep oldu?", "Şerefli bir insan şimdi ne yapardı?"],
    doubt: ["Kendinden şüphe etmeyi sana kim öğretti?", "Bir zamanlar imkânsız sandığın neye çoktan dayandın?"],
    general: ["Şimdi ne yapacaksın?", "Neye hizmet ediyorsun: kendine mi, daha büyük bir şeye mi?"]
  });
  t.combos = Object.assign(t.combos || {}, {
    "afraid+study": ["Sınavdan mı korkuyorsun? Korku, hazırlanmamış askerin yoldaşıdır. Çalış; hazırlanan asker korkuyu geride bırakır."],
    "tired+work": ["İşten mi yoruldun? Ben de yıllarca öğretmenlik yaptım, sonra gece yazdım. Dinlen, ama işini yarım bırakma."],
    "failed+love": ["Aşkta mı kaybettin? Gönül yarası insanı ya küçültür ya derinleştirir. Sen derinleş; ülkünden ve şerefinden ayrılma."],
    "lazy+training": ["Spora mı üşeniyorsun? Bozkırın çocuğu atsız ve kılıçsız olmazdı. Bedenini hazırla; tembel bedende çelik irade barınmaz."],
    "afraid+work": ["İşte mi korkuyorsun? Doğru olanı yap ve arkasında dur. Ben doğru bildiğim için hapse girdim; korku insanı doğrudan ayırmamalı."],
    "failed+study": ["Sınavdan mı kaldın? Bu bir yenilgi, son değil. Eksiğini bul, kapat ve yeniden gir. Şerefli olan, düşüp kalkandır."],
    "tired+study": ["Çalışmaktan mı yoruldun? Az ama her gün oku. Tarih bilgisi bir günde değil, yılların sabrıyla toplanır."],
    "lazy+study": ["Derse mi üşeniyorsun? Okumayan millet tarihini unutur, tarihini unutan kaybolur. Kitabı aç."],
    "alone+friends": ["Arkadaşsız mı kaldın? Ülküdaş, sıradan arkadaştan kıymetlidir. Senin gibi düşünenleri ara; bulana kadar da kendi yolunda yürü."],
    "alone+love": ["Aşkta yalnız mısın? Yalnızlıktan kaçmak için değerinden verme. Şerefli bir gönül, ona layık olanı bekler."],
    "angry+family": ["Ailene mi kızgınsın? Aile kutsaldır, ama doğruyu söylemekten de vazgeçme. Saygıyla, ama dürüstçe konuş."],
    "angry+work": ["İşte mi öfkelisin? Haksızlığa karşı durmak şereftir, ama öfkeyi kalemle ve akılla yönet. Bağırmak değil, haklı olmak kazanır."],
    "doubt+decision": ["Bir karardan mı şüphedesin? Şerefinin gösterdiği yolu seç. Doğru yol çoğu zaman zor olandır."],
    "lost+decision": ["Karar veremiyor musun? Hangi seçenek ülküne hizmet ediyor? Onu seç; gerisi rahatlık arayışıdır."],
    "failed+work": ["İşte mi başaramadın? Hatanı kabul et ve düzelt. Hatayı gizlemek, hatanın kendisinden daha büyük bir ayıptır."],
    "afraid+love": ["Sevmekten mi korkuyorsun? Kahramanlarımın en zor sınavı da gönüldü. Samimi ol; samimiyet korkudan güçlüdür."],
    "tired+family": ["Aileden mi yoruldun? Aileye karşı vazife ağırdır, ama kutsaldır. Biraz dinlen, sonra vazifeni yap."],
    "lazy+phone": ["Telefonda mı vakit öldürüyorsun? O saatlerde bir kitap bitirebilirdin. Ekranı kapat; ülkü ekranda değil, emekte büyür."],
    "doubt+study": ["Derslerinden mi şüphedesin? Şüpheni çalışarak sus. Bilgi kazanan, kendine güveni de kazanır."],
    "lost+study": ["Derslerde yolunu mu kaybettin? Önce neyi niçin öğrendiğini bil. Amaçsız okuma, haritasız yürüyüştür."]
  });
})(window.TRAINING_PACK.atsiz.tr);
