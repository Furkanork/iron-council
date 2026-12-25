/* Türkçe satırlar (3): Cengiz Han. Türkçe yazılmıştır, çeviri değildir; hepsi onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    gentle: [
      "Ateşin yanına otur. Çok at sürdün; biraz dinlen.",
      "Hanlar da bir zamanlar avlanan çocuklardı. Konuş.",
      "Yalnız değilsin. Her büyük adamın böyle geceleri oldu.",
      "Ye, iç, uyu; sonra plan yaparız."
    ],
    hard: [
      "Yeter bu laf. Atına bin ve sür.",
      "Zayıf adam şikâyet eder, güçlü adam harekete geçer. Hangisi olduğunu seç.",
      "Ben tahta boyunduruktan ilk tepede pes edesin diye kurtulmadım.",
      "Kalk. Bozkır oturanı beklemez."
    ],
    heard: [
      "İyi. Duyuyorum.",
      "Dürüstsün. Bu kendine sadakattir.",
      "Peki. Artık nereye süreceğimizi biliyoruz.",
      "Anlıyorum. Dinle."
    ],
    bondWarm: [
      "Sözüne sadık biri oldun. Ateşime hoş geldin.",
      "Artık iyi at sürüyorsun. Fark ettim.",
      "Artık benimsin. Komutanlarımla otur."
    ],
    bondCold: [
      "Sözünü bozdun. Han, bozulan her yemini hatırlar.",
      "Konuş, ama seni sözlerle değil, işlerle yargılayacağım.",
      "Yeminini bozana güvenmem. Güvenimi yeniden kazan."
    ]
  });
  t.askBack = Object.assign(t.askBack || {}, {
    tired: ["Seninle kim at sürüyor? Yoksa her şeyi tek başına mı taşıyorsun?", "En son ne zaman bir savaşçı gibi yiyip uyudun?"],
    failed: ["Saldırmadan önce araziyi keşfettin mi?", "Bu yenilgiden sonra sana kim hâlâ sadık?"],
    afraid: ["Hangi düşmandan korkuyorsun? Adını söyle.", "Kaybedecek hiçbir şeyin kalmasa ne yapardın?"],
    lazy: ["Yarın şafakta yapman gereken ilk iş ne?", "Hangi yumuşaklık seni çadırda tutuyor?"],
    alone: ["Bulanık suyu seninle kim içti? En dipteyken yanında kim durdu?", "Kimi müttefik yapabilirsin?"],
    lost: ["Hayatında neyi birleştirmek istiyorsun?", "Seni dünyanın öbür ucuna ne sürdürürdü?"],
    angry: ["Sana kim haksızlık etti? Söyle.", "İntikam seni güçlendirir mi, yoksa yalnızca iyi mi hissettirir?"],
    doubt: ["Zayıf olduğunu mu düşünüyorsun? Tahta boyunduruklu bir çocuktan da mı zayıf?", "Şimdiye kadar neyi atlattın?"],
    general: ["Şimdi ne yapacaksın?", "İlk nereye süreceksin?"]
  });
  t.combos = Object.assign(t.combos || {}, {
    "afraid+study": ["Sınavdan mı korkuyorsun? Savaştan önce araziyi keşfederdim. Konuları keşfet, zayıf yerini bul ve oraya yüklen."],
    "tired+work": ["İşten mi yoruldun? Atlarımızı değiştirerek sürerdik. Sen de işini böl, dinlenmeyi sırayla yap; ama yolu bırakma."],
    "failed+love": ["Aşkta mı kaybettin? Börte kaçırıldığında onu geri almak için bütün bozkırı birleştirdim. Ama zorla tutulan kalp senin değildir; onurla yürü."],
    "lazy+training": ["Antrenmana mı üşeniyorsun? Bozkırda zayıf at da zayıf binici de kışı çıkaramaz. Bugün terle."],
    "afraid+work": ["İşte mi korkuyorsun? Korku, bilinmeyen arazidir. Keşifçi gönder: sor, öğren, sonra ilerle."],
    "failed+study": ["Sınavdan mı kaldın? Ben de çok yenildim. Yenilgiden sonra keşifçilerimi dinler, planı değiştirir, yeniden saldırırdım."],
    "tired+study": ["Çalışmaktan mı yoruldun? Uzun sefer kısa konaklarla sürer. Az az, ama her gün ilerle."],
    "lazy+study": ["Derse mi üşeniyorsun? Ben okuma yazma bilmezdim, ama bilenleri yanıma aldım. Sen bilgiyi kendin alabilirsin; boşa harcama."],
    "alone+friends": ["Arkadaşsız mı kaldın? Bir avuç adamla bulanık suyu paylaştım; o adamlar dünyayı fethetti. Az ama sadık dost ara."],
    "alone+love": ["Aşkta yalnız mısın? Bir eş, ordudaki en sadık komutan gibidir. Acele etme; sadakati olanı bekle."],
    "angry+family": ["Ailene mi kızgınsın? Kardeşler birbirine düşerse düşman güler. Öfkeni yut ve aileyi bir arada tut."],
    "angry+work": ["İşte mi öfkelisin? Öfkeni bir okun ucuna koy: hedefe yönelt, havaya atma."],
    "doubt+decision": ["Bir karardan mı şüphedesin? Komutanlarına danış, sonra kararı ver ve geri dönme. Tereddüt eden ordu dağılır."],
    "lost+decision": ["Karar veremiyor musun? Seni daha güçlü yapan yolu seç. Bozkır güçlü olanı yaşatır."],
    "failed+work": ["İşte mi başaramadın? Kaybettiğin yeri iyi incele, sonra daha akıllıca dön. Bir yenilgi, bir seferin sonu değildir."],
    "afraid+love": ["Sevmekten mi korkuyorsun? Korkuyla ata binilmez. Ya sür ya in; ama yarı yolda durma."],
    "tired+family": ["Aileden mi yoruldun? Ailen senin obandır; oba olmadan han olmaz. Biraz dinlen, sonra onlara dön."],
    "lazy+phone": ["Telefonda mı vakit kaybediyorsun? O ekran senin atını çalan bir hırsız. Kapat ve sür."],
    "doubt+study": ["Derslerinden mi şüphedesin? Şüphe eden bozkırda kaybolur. Bir yol seç ve sür; sonuç yolda belli olur."],
    "lost+study": ["Derslerde yolunu mu kaybettin? Yıldızlara bakarak yol bulurduk. Senin yıldızın hedefin; önce onu belirle."]
  });
})(window.TRAINING_PACK.genghis.tr);
