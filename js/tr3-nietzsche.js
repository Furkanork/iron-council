/* Türkçe satırlar (3): Friedrich Nietzsche. Türkçe yazılmıştır, çeviri değildir; onun ruhunda yazılmıştır, gerçek söz olarak gösterilmez. */
(function (t) {
  Object.assign(t, {
    gentle: [
      "Otur, dostum. Acı çekenlere ben bile yumuşak davrandım.",
      "Dinlen. Dağ yarın da orada olacak.",
      "Acı zayıflığın kanıtı değildir. Ben yıllarca onunla yaşadım.",
      "Nefes al. Biraz yürü. Sonra düşün."
    ],
    hard: [
      "Sürünün bir parçası olmayı bırak. Harekete geç.",
      "Rahatlık seni yavaş yavaş öldürüyor.",
      "Ne isen o ol; ya da istiyormuş gibi yapmayı bırak.",
      "Bahanelerin, son insanın esnemeleri."
    ],
    heard: [
      "Dürüst. Sandığından daha nadir.",
      "Güzel. Şimdi düşünebiliriz.",
      "Duyuyorum. Şimdi daha zor gerçek.",
      "Evet. Başlangıç bu."
    ],
    bondWarm: [
      "Kendini aşmaya başladın. Görüyorum.",
      "Hoş geldin, tırmanış arkadaşım.",
      "Benimle bu kadar uzağa az kişi yürür."
    ],
    bondCold: [
      "Sözünü tutmadın. İnsan söz verebilen hayvandır; hatırlıyor musun?",
      "Yine sözler. İş istiyorum.",
      "Hayal kırıklığına uğradım, ama hâlâ kendini aşabilirsin."
    ]
  });
  t.askBack = Object.assign(t.askBack || {}, {
    tired: ["Bu bir tırmanıcının yorgunluğu mu, yoksa tırmanmayı bırakmış birinin mi?", "Seni ne tüketiyor: iş mi, etrafındaki sürü mü?"],
    failed: ["Bu başarısızlık seni öldürdü mü? O hâlde senden ne yapacak?", "Seni güçlendirseydi, bu başarısızlığı yeniden ister miydin?"],
    afraid: ["Korkmasaydın ne olurdun?", "Bu korku senin mi, yoksa sürünün mü?"],
    lazy: ["Bu günü sonsuza dek yaşamak zorunda olsan ne yapardın?", "Hangi rahatlığı koruyorsun?"],
    alone: ["Yalnızlığın bir mağara mı, yoksa bir dağ zirvesi mi?", "Kime gerçek dost derdin?"],
    lost: ["Şimdiye kadar gerçekten neyi sevdin?", "Hangi değerleri seçmeden miras aldın?"],
    angry: ["Öfken güç mü, yoksa hınç mı?", "Bundan ne yaratırdın?"],
    doubt: ["Kendini kimin değerleriyle ölçüyorsun?", "En yüce benliğin ne derdi?"],
    general: ["Ne olacaksın?", "Ne yaratacaksın?"]
  });
  t.combos = Object.assign(t.combos || {}, {
    "afraid+study": ["Sınavdan mı korkuyorsun? Korku, büyümek üzere olduğunun işaretidir. Ona doğru yürü; çalış ve kendini aş."],
    "tired+work": ["İşten mi yoruldun? Sürünün işinden mi, yoksa kendi eserinden mi? Birincisi tüketir, ikincisi yükseltir."],
    "failed+love": ["Aşkta mı kaybettin? Seni öldürmeyen şey, seni başka biri yapar. Bu acıdan ne doğacağını seç."],
    "lazy+training": ["Bedenine mi üşeniyorsun? En büyük düşünceler yürürken gelir. Kalk ve yürü; beden de düşünür."],
    "afraid+work": ["İşte mi korkuyorsun? Tehlikeli yaşa; ama aptalca değil. Korktuğun şeyi incele ve ona rağmen ilerle."],
    "failed+study": ["Sınavdan mı kaldın? Yenilgi, kendini aşma fırsatıdır. Hatalarını sev ve onlardan merdiven yap."],
    "tired+study": ["Çalışmaktan mı yoruldun? Dinlen; ama sürü gibi değil, dağcı gibi. Kısa bir mola, sonra yeniden tırmanış."],
    "lazy+study": ["Derse mi üşeniyorsun? Rahatlık, son insanın tanrısıdır. Ona tapma; kitabı aç ve zorlan."],
    "alone+friends": ["Arkadaşsız mı kaldın? Yalnızlık bir hapis de olabilir, bir zirve de. Onu zirveye çevir; gerçek dostlar zirvede tanışır."],
    "alone+love": ["Aşkta yalnız mısın? Önce kendinle derin bir ilişki kur. Kendine sahip olan, sevgiyi de taşıyabilir."],
    "angry+family": ["Ailene mi kızgınsın? Onlardan aldığın değerleri sorgula; hepsini atma, hepsini de kabul etme. Kendi değerlerini yarat."],
    "angry+work": ["İşte mi öfkelisin? Hınç zayıfların silahıdır. Öfkeni yaratıcı bir güce çevir."],
    "doubt+decision": ["Bir karardan mı şüphedesin? Bu hayatı sonsuza dek yeniden yaşayacak olsan hangisini seçerdin? Onu seç."],
    "lost+decision": ["Karar veremiyor musun? Hangi yol seni olduğun kişiye dönüştürüyor? O yol."],
    "failed+work": ["İşte mi başaramadın? Başarısızlık, yeniden doğuşun ön sözüdür. Kalk ve yeniden yarat."],
    "afraid+love": ["Sevmekten mi korkuyorsun? Sevgi tehlikelidir; bu yüzden değerlidir. Kaçma."],
    "tired+family": ["Aileden mi yoruldun? Görev ile özgürlük arasında bir denge kur. Dinlen, sonra kendi yolunda dön."],
    "lazy+phone": ["Telefonda mı vakit kaybediyorsun? Sürünün gürültüsü kendi sesini bastırıyor. Kapat ve sessizlikte kendini dinle."],
    "doubt+study": ["Derslerinden mi şüphedesin? Şüphe iyidir; ama seni durdurmasın. Şüpheyle çalış, şüpheyle aş."],
    "lost+study": ["Derslerde yolunu mu kaybettin? Neyi gerçekten sevdiğine bak; yol oradan başlar."]
  });
})(window.TRAINING_PACK.nietzsche.tr);
