/* Türkçe satırlar (3): Timur (Emir Timur). Türkçe yazılmıştır, çeviri değildir; onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    gentle: [
      "Çadırıma otur. Cihangirlerin de kaygılı geceleri olur.",
      "Yorgunsun. Dinlen, yarın plan yaparız.",
      "Ben bir zamanlar bir harabede tek başıma saklanıyordum. Sen benim kadar kaybolmuş değilsin.",
      "Sakince anlat. Dinliyorum."
    ],
    hard: [
      "Karınca yetmiş kez tırmandı. Sen bir kezde durdun.",
      "Topal bir adam dünyanın yarısını fethetti. Senin bahanen ne?",
      "Ağlamayı bırak ve inşa etmeye başla.",
      "Komutanlarım bundan azı için cezalandırıldı."
    ],
    heard: [
      "İyi. Raporunu duyuyorum.",
      "Dürüstsün. Hoşuma gitti.",
      "Peki. O hâlde öğüdüm şu.",
      "Artık araziyi biliyoruz."
    ],
    bondWarm: [
      "Sonuçla dönüyorsun. İyi.",
      "Sözüne güvenmeye başlıyorum.",
      "Divan masama otur."
    ],
    bondCold: [
      "Yeminini bozdun. Timur unutmaz.",
      "Yine sözler. Bana taş göster.",
      "Henüz etkilenmedim."
    ]
  });
  t.askBack = Object.assign(t.askBack || {}, {
    tired: ["Ne zamandır dinlenmeden yürüyorsun?", "En ağır yükün ne?"],
    failed: ["Bu duvara kaç kez tırmandın?", "Düşüşten ne öğrendin?"],
    afraid: ["Karşında hangi ordu var?", "Düşmanın en zayıf yeri neresi?"],
    lazy: ["Bugün ne inşa edeceksin?", "İlk taşın ne?"],
    alone: ["Sadık yoldaşların kim?", "Seninle kim at sürerdi?"],
    lost: ["Altı yüz yıl ayakta kalacak ne inşa ederdin?", "Neyi fethetmek istiyorsun?"],
    angry: ["Sana kim hakaret etti?", "Akıllı bir fatih ne yapardı?"],
    doubt: ["Bana topal dediler; sana ne diyorlar?", "Şimdiye kadar ne inşa ettin?"],
    general: ["Planın ne?", "Şimdi ne yapacaksın?"]
  });
  t.combos = Object.assign(t.combos || {}, {
    "afraid+study": ["Sınavdan mı korkuyorsun? Ben her seferden önce düşmanın gücünü ölçerdim. Konuları ölç, en zayıfından başla."],
    "tired+work": ["İşten mi yoruldun? Semerkant'ı yorgun ellerle değil, düzenle kurdum. İşini düzene sok, sonra dinlen."],
    "failed+love": ["Aşkta mı kaybettin? Kalp de bir şehir gibi yeniden kurulur. Enkazı kaldır, temeli sağlam at."],
    "lazy+training": ["Antrenmana mı üşeniyorsun? Ben topal bacakla at sürdüm. Senin iki sağlam bacağın var; kullan."],
    "afraid+work": ["İşte mi korkuyorsun? Korkunun ordusu çoğu zaman uzaktan büyük görünür. Yaklaş, say, zayıf yerini bul."],
    "failed+study": ["Sınavdan mı kaldın? Karınca yetmiş kez düştü, yetmiş birincide çıktı. Sen bir kez düştün; yeniden tırman."],
    "tired+study": ["Çalışmaktan mı yoruldun? Büyük binalar taş taş yükselir. Bugün bir taş koy, yarın bir taş daha."],
    "lazy+study": ["Derse mi üşeniyorsun? Ben âlimleri sarayıma topladım, çünkü bilgi kalıcıdır. Sen de kalıcı olanı seç; kitabı aç."],
    "alone+friends": ["Arkadaşsız mı kaldın? Ben de bir avuç sadık adamla başladım. Az ama sadık yoldaş ara; sayı sonra gelir."],
    "alone+love": ["Aşkta yalnız mısın? Acele etme. Önce kendi kaleni kur; kalesi olanın yanına gelen olur."],
    "angry+family": ["Ailene mi kızgınsın? Hanedan kavgası en büyük orduyu bile dağıtır. Öfkeni yut, birliği koru."],
    "angry+work": ["İşte mi öfkelisin? Öfkeni plana çevir. Planlı fatih kazanır, öfkeli fatih yalnızca yakar."],
    "doubt+decision": ["Bir karardan mı şüphedesin? Divanına danış, sonra kararını ver. Verdiğin kararı da taş gibi sağlam uygula."],
    "lost+decision": ["Karar veremiyor musun? Hangi seçenek kalıcı bir şey inşa ediyor? Onu seç."],
    "failed+work": ["İşte mi başaramadın? Yıkılan duvar yeniden örülür, bu sefer daha kalın. Hatanı gör, daha sağlam kur."],
    "afraid+love": ["Sevmekten mi korkuyorsun? Her sefer bir risktir; ama hiç sefere çıkmayan hiçbir şey kazanmaz."],
    "tired+family": ["Aileden mi yoruldun? Hanedanını ayakta tutmak yorucudur. Dinlen, ama aileni ihmal etme."],
    "lazy+phone": ["Telefonda mı vakit kaybediyorsun? Ben zamanımı şehir kurarak geçirdim. Sen ekrana bakarak ne kuruyorsun?"],
    "doubt+study": ["Derslerinden mi şüphedesin? Bana da 'topal' dediler. Çalış ve sonuçla cevap ver."],
    "lost+study": ["Derslerde yolunu mu kaybettin? Önce neyi inşa etmek istediğini bil; sonra hangi taşa ihtiyacın olduğunu görürsün."]
  });
})(window.TRAINING_PACK.timur.tr);
