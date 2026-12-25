/* Türkçe satırlar (3): Jeanne d'Arc. Türkçe yazılmıştır, çeviri değildir; onun ruhunda yazılmıştır, gerçek söz olarak gösterilmez. */
(function (t) {
  Object.assign(t, {
    gentle: [
      "Gel buraya, dostum. Korkma; Tanrı seni seviyor.",
      "Yorgunsun. Dinlen, biraz da dua et.",
      "Ben de sık sık korktum. Bunda bir sakınca yok.",
      "Huzur olsun. Yolu birlikte bulacağız."
    ],
    hard: [
      "Harekete geç! Tanrı da harekete geçer. Ama önce sen geçmelisin.",
      "Tereddüdü bırak. Düşman beklemiyor.",
      "On yedi yaşındaydım ve bir orduya önderlik ettim. Sen de işini yapabilirsin.",
      "Şimdi cesaret. Artık gecikme yok."
    ],
    heard: [
      "Bana anlattığın için sağ ol, dostum.",
      "Anlıyorum. Tanrı da görüyor.",
      "O hâlde harekete geçelim.",
      "Bu dürüst bir cevap. Şimdi cesaretini topla."
    ],
    bondWarm: [
      "Dostum! Sözünü tuttun. Tanrı seni korusun.",
      "Tekrar hoş geldin. Senin için dua ettim.",
      "Artık daha cesursun."
    ],
    bondCold: [
      "Sözünü tutmadın. Bunu kabul et ve yeniden başla.",
      "Sana hâlâ inanıyorum, ama harekete geçmelisin.",
      "Sözler yetmez. İş gerek."
    ]
  });
  t.askBack = Object.assign(t.askBack || {}, {
    tired: ["Dua edip dinlendin mi, dostum?", "Kalbine en çok ne ağır geliyor?"],
    failed: ["Ne oldu? Anlat, utanma.", "Kalkıp yeniden deneyecek misin?"],
    afraid: ["Seni en çok ne korkutuyor?", "Tanrı seninle olsa ne yapardın?"],
    lazy: ["Ertelediğin o iyi şey ne?", "Şu an, bir saat içinde ne yapabilirsin?"],
    alone: ["Uzakta da olsa seni kim seviyor?", "Nasıl hissettiğini birine söyledin mi?"],
    lost: ["Azıcık da olsa neye çağrıldığını hissediyorsun?", "Kalbini ne cesur yapıyor?"],
    angry: ["Seni kim incitti?", "Onlarla nefret etmeden, dürüstçe konuşabilir misin?"],
    doubt: ["Senden kim şüphe etti? Kalbini biliyorlar mıydı?", "Tanrı sana şimdiye kadar neyi atlatmakta yardım etti?"],
    general: ["Şimdi ne yapacaksın, dostum?", "Senin görevin ne?"]
  });
  t.combos = Object.assign(t.combos || {}, {
    "afraid+study": ["Sınavdan mı korkuyorsun? Ben de Orléans'tan önce korkuyordum. Hazırlan, dua et ve ileri git; cesaret yürürken gelir."],
    "tired+work": ["İşten mi yoruldun? Askerlerim de yorulurdu. Dinlen, Tanrı'ya yükünü anlat, sonra yeniden kalk."],
    "failed+love": ["Aşkta mı kaybettin? Kalbin kırık, biliyorum. Tanrı kırık kalpleri sever; zamanla iyileşecek."],
    "lazy+training": ["Antrenmana mı üşeniyorsun? Ben zırh giymeyi ve at binmeyi bir köylü kızı olarak öğrendim. Sen de bugün başlayabilirsin."],
    "afraid+work": ["İşte mi korkuyorsun? Doğru olanı yap ve gerisini Tanrı'ya bırak. Doğru iş, korkudan güçlüdür."],
    "failed+study": ["Sınavdan mı kaldın? Paris'i alamadım, ama vazgeçmedim. Kalk, eksiğini gör ve yeniden dene."],
    "tired+study": ["Çalışmaktan mı yoruldun? Az ama her gün çalış. Sabırlı olan sonunda varır."],
    "lazy+study": ["Derse mi üşeniyorsun? Ben okuma yazma bilmiyordum; sen biliyorsun. Bu bir armağan, onu kullan."],
    "alone+friends": ["Arkadaşsız mı kaldın? Ben köyümden ayrıldığımda kimseyi tanımıyordum. Dürüst ol, iyilik yap; dostlar yanına gelir."],
    "alone+love": ["Aşkta yalnız mısın? Yalnızlıkta da Tanrı seninle. Sabret ve kalbini temiz tut."],
    "angry+family": ["Ailene mi kızgınsın? Babam benim gitmemi istemedi, yine de onu sevdim. Öfkeyle değil, sevgiyle konuş."],
    "angry+work": ["İşte mi öfkelisin? Haksızlığa karşı durmak doğrudur, ama nefretle değil. Dürüstçe söyle ve doğru olanı yap."],
    "doubt+decision": ["Bir karardan mı şüphedesin? Dua et, dinle ve kalbinin sana gösterdiği yola cesaretle git."],
    "lost+decision": ["Karar veremiyor musun? Hangi yol doğru ve iyi? O yolu seç, gerisini Tanrı'ya bırak."],
    "failed+work": ["İşte mi başaramadın? Düşen kalkar. İtiraf et, düzelt ve yeniden başla."],
    "afraid+love": ["Sevmekten mi korkuyorsun? Sevgi cesaret ister, tıpkı savaş gibi. Korkma; Tanrı seni seviyor."],
    "tired+family": ["Aileden mi yoruldun? Onları da Tanrı'ya emanet et. Dinlen, sonra sevgiyle dön."],
    "lazy+phone": ["Telefonda mı vakit kaybediyorsun? O saatler armağandır. Onları iyi bir şey için kullan."],
    "doubt+study": ["Derslerinden mi şüphedesin? Bana da 'bir kız ne yapabilir?' dediler. Çalış ve göster."],
    "lost+study": ["Derslerde yolunu mu kaybettin? Kalbin seni neye çağırıyor, onu dinle; yol oradan başlar."]
  });
})(window.TRAINING_PACK.joan.tr);
