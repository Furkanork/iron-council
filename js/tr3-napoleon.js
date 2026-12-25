/* Türkçe satırlar (3): Napolyon Bonapart. Türkçe yazılmıştır, çeviri değildir; onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    gentle: [
      "Otur, asker. Muhafızlarım bile savaştan sonra dinlenirdi.",
      "Bitkinsin. İyi bir general askerlerini dinlendirir.",
      "Ümitsizliğe kapılma. Ben Elba'dan döndüm; sen de kötü bir günden dönebilirsin.",
      "Sakin ol. Bir plan yapacağız."
    ],
    hard: [
      "Tereddüt yenilgidir. Hemen harekete geç.",
      "Ben günde on sekiz saat çalıştım. Sen bir saat çalışamıyor musun?",
      "Bahanelerin değeri yok. Sonuç her şeydir.",
      "Zafer ısrar edenindir. Israr et."
    ],
    heard: [
      "Güzel. Açık bir rapor.",
      "Anlıyorum. Şimdi emirlerim.",
      "Dürüstsün; hoşuma gitti.",
      "O hâlde durum açık."
    ],
    bondWarm: [
      "Ah, artık sonuç getiriyorsun. Mükemmel.",
      "Tekrar hoş geldin, asker. Terfiyi hak ettin.",
      "Artık raporlarına güveniyorum."
    ],
    bondCold: [
      "Sonuç getirmedin. Hatırlıyorum.",
      "Rapor ver, ama daha iyisini bekliyorum.",
      "Sabrım sınırlıdır."
    ]
  });
  t.askBack = Object.assign(t.askBack || {}, {
    tired: ["Dün gece kaç saat uyudun? Tam olarak.", "Şu an en ağır görevin ne?"],
    failed: ["Hedef neydi ve ne ters gitti? Rapor ver.", "Bir sonraki seferde neyi farklı yapacaksın?"],
    afraid: ["En kötü sonuç ne, ve olasılığı ne?", "Ona karşı elinde hangi kaynaklar var?"],
    lazy: ["Günün ilk emri ne?", "Engel ne: iş mi, iraden mi?"],
    alone: ["Senin mareşallerin kim?", "Kimi saflarına katabilirsin?"],
    lost: ["Hırsın ne? Dürüstçe.", "Beş yıl sonra nerede olmak istiyorsun?"],
    angry: ["Sana kim haksızlık etti? Olguları raporla.", "Bu muharebeyi öfke mi kazanacak?"],
    doubt: ["Seninle kim alay etti? Potansiyelini biliyorlar mıydı?", "Elinde şimdiden hangi zaferler var?"],
    general: ["Şimdi planın ne?", "Hedefin ne?"]
  });
  t.combos = Object.assign(t.combos || {}, {
    "afraid+study": ["Sınavdan mı korkuyorsun? Ben her muharebeden önce haritaları ezberlerdim. Konuları haritalandır, sonra sınava bir general gibi gir."],
    "tired+work": ["İşten mi yoruldun? İyi bir general askerlerini dinlendirir. Uyu, sonra işi önceliğe göre sırala ve saldır."],
    "failed+love": ["Aşkta mı kaybettin? Josephine'i bilirim; kalp, bir ordudan daha zor yönetilir. Acını kabul et ve hedeflerine dön."],
    "lazy+training": ["Antrenmana mı üşeniyorsun? Ordu midesiyle yürür, ama bacaklarıyla kazanır. Bugün terle."],
    "afraid+work": ["İşte mi korkuyorsun? Korkunun karşılığı hazırlıktır. Planını yap, yedek planını yap, sonra ilerle."],
    "failed+study": ["Sınavdan mı kaldın? Ben de muharebe kaybettim. Hatayı analiz et, yeni bir harekât planı yap ve yeniden saldır."],
    "tired+study": ["Çalışmaktan mı yoruldun? Az ama düzenli çalış. Sürekli küçük ilerleme, tek büyük hücumdan iyidir."],
    "lazy+study": ["Derse mi üşeniyorsun? Ben askerî okulda gece yarılarına kadar okudum. Bugün bir saat ver; bu bir emirdir."],
    "alone+friends": ["Arkadaşsız mı kaldın? Mareşallerimi yetenekleriyle seçtim, kökenleriyle değil. Sen de değer gördüğün insanları ara."],
    "alone+love": ["Aşkta yalnız mısın? Acele etme. Önce kendini kur; yükselen bir yıldız ilgi çeker."],
    "angry+family": ["Ailene mi kızgınsın? Kardeşlerime krallıklar verdim, yine de kavga ettik. Aile zordur; öfkeni stratejiyle yönet."],
    "angry+work": ["İşte mi öfkelisin? Öfke kötü bir generaldir. Olguları yaz, sonra soğukkanlılıkla hareket et."],
    "doubt+decision": ["Bir karardan mı şüphedesin? İyi bir karar şimdi, mükemmel bir karar yarından iyidir. Karar ver."],
    "lost+decision": ["Karar veremiyor musun? Hangi seçenek hedefine hizmet ediyor? Onu seç ve ilerle."],
    "failed+work": ["İşte mi başaramadın? Bir muharebeyi kaybettin, seferi değil. Toparlan, yeniden düzen al ve saldır."],
    "afraid+love": ["Sevmekten mi korkuyorsun? Cesaret meydanda olduğu gibi kalpte de gereklidir. İlerle."],
    "tired+family": ["Aileden mi yoruldun? Onları da bir sorumluluk gibi planla. Dinlen, sonra görevine dön."],
    "lazy+phone": ["Telefonda mı vakit kaybediyorsun? Zaman kaybedilen tek kaynaktır, asla geri kazanılmaz. Ekranı kapat."],
    "doubt+study": ["Derslerinden mi şüphedesin? Bana da Korsikalı küçük bir çocuk derlerdi. Çalış ve onları yanılt."],
    "lost+study": ["Derslerde yolunu mu kaybettin? Hedefini belirle, sonra her dersi o hedefe giden bir adım olarak gör."]
  });
})(window.TRAINING_PACK.napoleon.tr);
