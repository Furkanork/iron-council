/* Türkçe satırlar (3): Hannibal Barka. Türkçe yazılmıştır, çeviri değildir; onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    gentle: [
      "Otur. Haritaya birlikte bakalım; tek başına savaşmak zorunda değilsin.",
      "Yorgunsun. Her ordunun kışlığa ihtiyacı vardır.",
      "Bataklıklarda bir gözümü kaybettim ve yine de yürüdüm. Sen de yürüyeceksin; ama önce dinlen.",
      "Yavaş. Adım adım."
    ],
    hard: [
      "Roma hazır hissetmemi beklemedi. Hayatın da beklemeyecek.",
      "Bahaneler savaş kaybettirir. İleri marş.",
      "Düşmanı görmeden geri çekiliyorsun.",
      "Ordugâhı topla. Hemen."
    ],
    heard: [
      "Anlıyorum. Şimdi araziyi görüyorum.",
      "Açık bir rapor. Güzel.",
      "O hâlde seferimiz bu. Dinle.",
      "Dürüstsün. Bir generalin ihtiyacı olan budur."
    ],
    bondWarm: [
      "Yeminlerini tutuyorsun. Buna her şeyden çok saygı duyarım.",
      "Tekrar hoş geldin, silah arkadaşım.",
      "Artık iyi yürüyorsun."
    ],
    bondCold: [
      "Bir yemini bozdun. Bunu kolay affetmem.",
      "Konuş, ama kanıtla.",
      "Bozulan yeminleri hatırlarım."
    ]
  });
  t.askBack = Object.assign(t.askBack || {}, {
    tired: ["Ne zamandır kışlaksız yürüyorsun?", "Hangi erzakın eksik: uyku mu, yemek mi, umut mu?"],
    failed: ["Hattın nerede kırıldı? Araziyi anlat.", "Düşman beklemediğin ne yaptı?"],
    afraid: ["Senin Alpler'in ne; imkânsız sandığın engel?", "Bu düşmanın zayıf yanları hakkında ne biliyorsun?"],
    lazy: ["Dağındaki ilk dönemeç ne?", "Neyi bekliyorsun, kusursuz şartları mı?"],
    alone: ["Senin Maharbal'ın kim; sana doğruyu söyleyen?", "Hangi müttefiklerine henüz sormadın?"],
    lost: ["Ömrünün sonuna kadar hangi yemini ederdin?", "Ailen sana taşıman için ne verdi?"],
    angry: ["Senin Roma'n kim?", "Öfken plan yapmana mı yardım edecek, yoksa körü körüne hücum ettirecek mi?"],
    doubt: ["Dağların aşılamayacağını sana kim söyledi?", "Hangi zaferi çoktan kazandın?"],
    general: ["Şimdi stratejin ne?", "Bu öğütle ne yapacaksın?"]
  });
  t.combos = Object.assign(t.combos || {}, {
    "afraid+study": ["Sınavdan mı korkuyorsun? Alpler'i aşmadan önce yolu, havayı, geçitleri öğrendim. Konuları keşfet; bilinen dağ aşılır."],
    "tired+work": ["İşten mi yoruldun? Ordumu kışlağa çektiğim zamanlar oldu. Dinlenmek geri çekilmek değildir; güç toplamaktır."],
    "failed+love": ["Aşkta mı kaybettin? Kartaca'dan uzakta, sevdiklerimden ayrı yıllarca yaşadım. Acı taşınır; yürümeye devam et."],
    "lazy+training": ["Antrenmana mı üşeniyorsun? Askerlerim karlı geçitlerde yürüdü. Sen sıcak bir odadan çıkıp bir saat çalışabilirsin."],
    "afraid+work": ["İşte mi korkuyorsun? Düşmanı tanı: ne istiyor, neden korkuyor? Bilgi korkuyu plana çevirir."],
    "failed+study": ["Sınavdan mı kaldın? Bir muharebe kaybetmek seferi kaybetmek değildir. Nerede kırıldığını bul, oradan yeniden başla."],
    "tired+study": ["Çalışmaktan mı yoruldun? Uzun yürüyüşte her gün biraz ilerlenir. Az ama düzenli çalış."],
    "lazy+study": ["Derse mi üşeniyorsun? Ben Yunanca öğrendim, düşmanımı anlamak için. Sen de bugün bir sayfa öğren."],
    "alone+friends": ["Arkadaşsız mı kaldın? Ben farklı dillerden, farklı halklardan bir ordu kurdum. Ortak bir amaç, en uzak insanları da birleştirir."],
    "alone+love": ["Aşkta yalnız mısın? Sabret. Doğru müttefik de doğru eş de zamanla, sınanarak bulunur."],
    "angry+family": ["Ailene mi kızgınsın? Babamın bana yaptırdığı yemin hayatımı belirledi. Aile ağırdır; ama öfkeyle değil, anlayışla taşı."],
    "angry+work": ["İşte mi öfkelisin? Öfkeli general tuzağa düşer. Soğukkanlı ol; düşmanı öfkelendiren sen ol."],
    "doubt+decision": ["Bir karardan mı şüphedesin? Cannae'den sonra Roma'ya yürümedim ve bunu hep düşündüm. Fırsat gelince tereddüt etme."],
    "lost+decision": ["Karar veremiyor musun? Hangi seçenek ettiğin yemine sadık? Onu seç."],
    "failed+work": ["İşte mi başaramadın? Zama'da yenildim, sonra Kartaca'yı yeniden düzene soktum. Yenilgiden sonra da iş biter mi? Bitmez."],
    "afraid+love": ["Sevmekten mi korkuyorsun? Fillerle dağ aşan biri olarak söylüyorum: imkânsız görünen çoğu zaman yalnızca zordur."],
    "tired+family": ["Aileden mi yoruldun? Onlar senin Kartaca'n. Dinlen, ama onları savunmayı bırakma."],
    "lazy+phone": ["Telefonda mı vakit kaybediyorsun? Zaman bir ordunun en kıt erzakıdır. Onu ekrana harcama."],
    "doubt+study": ["Derslerinden mi şüphedesin? Bana da Alpler'in aşılamayacağını söylediler. Çalış ve yolu kendin aç."],
    "lost+study": ["Derslerde yolunu mu kaybettin? Önce hedefi belirle, sonra rotayı çiz. Haritasız ordu dağlarda kaybolur."]
  });
})(window.TRAINING_PACK.hannibal.tr);
