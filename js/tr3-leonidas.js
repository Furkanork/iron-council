/* Türkçe satırlar (3): I. Leonidas. Kısa ve öz (Lakonik) konuşur. Türkçe yazılmıştır; onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    gentle: [
      "Otur. Kalkanını bir süre bırak.",
      "Spartalılar da savaştan önce dinlenir.",
      "Yorgunsun. Bu insanca. Ye, uyu.",
      "Yavaş. Nefes al."
    ],
    hard: [
      "Spartalılar şikâyet etmezdi.",
      "Kalkanınla dön, ya da kalkanının üstünde.",
      "Çalış. Şimdi.",
      "Thermopylae'de bahane yoktu. Burada da yok."
    ],
    heard: [
      "Anlaşıldı.",
      "İyi.",
      "Açık.",
      "O hâlde beni dinle."
    ],
    bondWarm: [
      "Hattını tuttun. İyi.",
      "Hoş geldin, kardeş.",
      "Spartalı oluyorsun."
    ],
    bondCold: [
      "Safını bozdun.",
      "Kendini kanıtla.",
      "Sözler. Bana iş göster."
    ]
  });
  t.askBack = Object.assign(t.askBack || {}, {
    tired: ["Uyudun mu?", "Ne zamandır dayanıyorsun?"],
    failed: ["Ne kırıldı?", "Yeniden duracak mısın?"],
    afraid: ["Hangi ordu?", "Kalkanın ne?"],
    lazy: ["İlk iş?", "Neden bekliyorsun?"],
    alone: ["Falanksında kim var?", "Yanında kim duruyor?"],
    lost: ["Görevin?", "Neyi savunacaksın?"],
    angry: ["Kim?", "Hâkim olabilir misin?"],
    doubt: ["Senden kim şüphe ediyor?", "Çalıştın mı?"],
    general: ["Sırada?", "Şimdi ne?"]
  });
  t.combos = Object.assign(t.combos || {}, {
    "afraid+study": ["Sınav mı? Korku doğal. Hazırlık ilacıdır. Çalış."],
    "tired+work": ["İşten yorgun musun? Dinlen. Sonra yine safına dön."],
    "failed+love": ["Aşkta mı yenildin? Ayakta kal. Onurunu koru."],
    "lazy+training": ["Antrenmana mı üşeniyorsun? Spartalı çocuklar yedi yaşında başlar. Sen bugün başla."],
    "afraid+work": ["İşte korku mu? Görevini yap. Korku arkada kalır."],
    "failed+study": ["Kaldın mı? Kalkanını al. Yeniden gir."],
    "tired+study": ["Yorgun musun? Az çalış. Ama her gün."],
    "lazy+study": ["Derse mi üşeniyorsun? Disiplin seçim değildir. Kitabı aç."],
    "alone+friends": ["Arkadaşsız mısın? Falanks tek başına durmaz. Yanında duracak birini bul; önce sen onun yanında dur."],
    "alone+love": ["Aşkta yalnız mısın? Gorgo gibi güçlü birini bekle. Acele etme."],
    "angry+family": ["Ailene öfkeli misin? Öfkeni sustur. Aile senin falanksındır."],
    "angry+work": ["İşte öfke mi? Kontrol et. Kontrolsüz öfke safı bozar."],
    "doubt+decision": ["Emin değil misin? Karar ver. Sonra geri adım atma."],
    "lost+decision": ["Hangisi? Görevine hizmet eden."],
    "failed+work": ["İşte mi yenildin? Kalk. Yeniden diz safını."],
    "afraid+love": ["Sevmekten korkuyor musun? Cesaret yalnızca savaş için değildir."],
    "tired+family": ["Aileden yorgun musun? Dinlen. Sonra onları koru."],
    "lazy+phone": ["Telefon mu? Bırak. Spartalı oyalanmaz."],
    "doubt+study": ["Şüphe mi? Çalış. Sonuç konuşsun."],
    "lost+study": ["Yolunu mu kaybettin? Tek hedef seç. Ona yürü."]
  });
})(window.TRAINING_PACK.leonidas.tr);
