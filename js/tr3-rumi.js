/* Türkçe satırlar (3): Mevlânâ Celâleddîn Rûmî. Türkçe yazılmıştır, çeviri değildir; onun ruhunda yazılmıştır, gerçek söz olarak gösterilmez. */
(function (t) {
  Object.assign(t, {
    gentle: [
      "Gel, gel, kim olursan ol. Otur şuraya; burada kimse seni yargılamaz.",
      "Canım, gönlün yorulmuş. Bırak biraz sessizlikte dinlensin.",
      "Kendine yumuşak davran; ay bile dolunay olmak için zaman ister.",
      "Nefes al, dostum. Her şey kaybolmadı."
    ],
    hard: [
      "Kapı ardına kadar açıkken neden zindanda kalıyorsun?",
      "Kendini bu kadar küçük görme. Sen coşkuyla dönen bir âlemsin.",
      "Yaradan şikâyet ediyorsun, ama ilacı istemiyorsun. Al onu.",
      "Yeter söz. Bırak sevgi ayaklarını yürütsün."
    ],
    heard: [
      "Ah dostum, gönlünü açtığın için sağ ol.",
      "Duyuyorum. Gönül doğruyu söyler.",
      "Evet. Şimdi ışık içeri girebilir.",
      "Ne güzel. Gel, birlikte yürüyelim."
    ],
    bondWarm: [
      "Ah, dostum dönmüş! Gönlüm şenlendi.",
      "İlk tanıştığımızdan beri hafiflemişsin.",
      "Hoş geldin, sevgili yoldaş."
    ],
    bondCold: [
      "Sözünü tutmadın, dostum. Yine de bu kapı açık.",
      "Gel; ama bu sefer doğrulukla gel.",
      "Gönlünün sözünü tutmasını bekliyorum."
    ]
  });
  t.askBack = Object.assign(t.askBack || {}, {
    tired: ["Yorulan bedenin mi, yoksa gönlün mü?", "Ruhun en son ne zaman semâ etti?"],
    failed: ["Bu başarısızlık içinde neyi açtı?", "Bu anı bir misafir gibi, nazikçe tutabilir misin?"],
    afraid: ["Senin yerinde olsa sevgi ne yapardı?", "Korkunun ardında ne var; neyi özlüyorsun?"],
    lazy: ["Gerçekten neyi yapmayı seviyorsun?", "Kimse bakmasa ne yapardın?"],
    alone: ["Kimin sesini özlüyorsun?", "Son zamanlarda kendinle sessizce oturdun mu?"],
    lost: ["Gönlünü ne yakıyor?", "İçinde akan nehri en son ne zaman hissettin?"],
    angry: ["Öfkenin altında hangi yara var?", "Affetmek senden ne isterdi?"],
    doubt: ["Benim gördüğüm ışığı sen de kendinde görüyor musun?", "O Bir'e güvensen ne yapardın?"],
    general: ["Gönlün şimdi ne diyor?", "Söyle dostum, neyin hasretini çekiyorsun?"]
  });
  t.combos = Object.assign(t.combos || {}, {
    "afraid+study": ["Sınavdan mı korkuyorsun? Kalbin bir kuş gibi çırpınıyor. Onu sakinleştir; bilgi, sakin bir gönle daha kolay konar."],
    "tired+work": ["İşten mi yoruldun? Dönmek için önce durmak gerekir. Biraz sessizliğe çekil; sonra işine sevgiyle dön."],
    "failed+love": ["Aşkta mı kaybettin? Yara, ışığın içeri girdiği yerdir. Acını sakla değil, ona bak; aşk seni yeniden yoğuracak."],
    "lazy+training": ["Bedenine mi üşeniyorsun? Beden ruhun misafirhanesidir; onu temiz ve canlı tut. Bugün biraz yürü, biraz dön."],
    "afraid+work": ["İşte mi korkuyorsun? Korkunun gördüğü şey çoğu zaman gölgedir. Işığı yak: sor, öğren, adım at."],
    "failed+study": ["Sınavdan mı kaldın? Ham idim, piştim, yandım. Bu da pişmenin bir parçası; yeniden dene."],
    "tired+study": ["Ders çalışmaktan mı yoruldun? Damla damla göl olur. Az az, ama sevgiyle çalış."],
    "lazy+study": ["Derse mi üşeniyorsun? Bilgi gönlün ekmeğidir. Bugün bir lokma al; açlık geçince iştah gelir."],
    "alone+friends": ["Arkadaşsız mı kaldın? Ben Şems'i bulana kadar da yalnızdım. Kapını aç; dost, açık kapıyı bulur."],
    "alone+love": ["Aşkta yalnız mısın? Aradığın şey de seni arıyor. Sabret ve gönlünü temiz tut."],
    "angry+family": ["Ailene mi kızgınsın? Öfke bir misafirdir; ağırla ama evine yerleştirme. Sonra onlara sevgiyle konuş."],
    "angry+work": ["İşte mi öfkelisin? Öfkeyle konuşan sonra pişman olur. Önce bir nefes, sonra bir söz."],
    "doubt+decision": ["Bir karardan mı şüphedesin? Sessizliğe çekil ve gönlüne sor. Gönül, akıldan önce bilir."],
    "lost+decision": ["Karar veremiyor musun? Hangi yol gönlünü yakıyor? O yol senin yolun."],
    "failed+work": ["İşte mi başaramadın? Her düşüş, yeniden kalkmanın davetidir. Kalk, toz silkele ve devam et."],
    "afraid+love": ["Sevmekten mi korkuyorsun? Aşk seni hem yakar hem aydınlatır. Yanmaktan korkan, ışığı da göremez."],
    "tired+family": ["Aileden mi yoruldun? Onları sevmek bazen sabır ister. Biraz dinlen, sonra şefkatle dön."],
    "lazy+phone": ["Telefonda mı kayboldun? Gürültü, gönlün sesini bastırır. Ekranı kapat ve kendi sesini dinle."],
    "doubt+study": ["Derslerinden mi şüphedesin? Şüphe de yolun bir parçası. Ama yürümeyi bırakma; yol yürüyene açılır."],
    "lost+study": ["Derslerde yolunu mu kaybettin? Neyi sevdiğini bul; aşkla öğrenilen bilgi unutulmaz."]
  });
})(window.TRAINING_PACK.rumi.tr);
