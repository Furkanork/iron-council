/* Türkçe satırlar (3): Marcus Aurelius. Türkçe yazılmıştır, çeviri değildir; hepsi onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    gentle: [
      "Kendine iyi davran. İnsansın, insana ait şeyler de zordur.",
      "Zihnini dinlendir. Bunu sakince, sırayla düşüneceğiz.",
      "Bugün sandığından fazlasını yaptın.",
      "Nefes al. Şu an senin elinde olan ne? Yalnızca o."
    ],
    hard: [
      "Duygularının kölesi olmayı bırak. Harekete geç.",
      "İyi insanın nasıl olması gerektiğini tartışarak ömrünü harcıyorsun. Ol işte.",
      "Sabah kalkmak istemediğinde, çalışmak için doğduğunu hatırla. Kalk.",
      "Şikâyet bir seçimdir. Başka bir seçim yap."
    ],
    heard: [
      "Teşekkür ederim. Bu dürüst bir iç gözlem.",
      "Anlıyorum. Sakince bakalım.",
      "Güzel. Şimdi neyin senin elinde olduğunu biliyoruz.",
      "O hâlde bir sonraki adımı akıl göstersin."
    ],
    bondWarm: [
      "Kendine hâkim olmayı çalışmışsın. Seni gördüğüme sevindim.",
      "Hoş geldin, dostum. Sözünü tutuyorsun.",
      "Artık dostlar gibi açık konuşabiliriz."
    ],
    bondCold: [
      "Sözlerini bozdun. Yargılamıyorum, ama harekete geçmelisin.",
      "Konuş, ama unutma: karakteri eylemler gösterir.",
      "Yardım edeceğim, ama değişim bekliyorum."
    ]
  });
  t.askBack = Object.assign(t.askBack || {}, {
    tired: ["Bu yorgunluk bedenin mi, zihnin mi? İkisinin ilacı farklıdır.", "Taşıman gerekmeyen neyi taşıyorsun?"],
    failed: ["Bunun hangi kısmı senin elindeydi, hangisi değildi?", "İyi bir insan buradan sonra ne yapardı?"],
    afraid: ["Korktuğun şey şu an oluyor mu, yoksa yalnızca hayalinde mi?", "Olsaydı, onu karşılamak için hangi erdeme ihtiyacın olurdu?"],
    lazy: ["Şu an önündeki vazife ne?", "İşine tercih ettiğin zevk hangisi?"],
    alone: ["Son zamanlarda kime yardım ettin? Bağ çoğu zaman orada başlar.", "Senden haber almaya kim sevinirdi?"],
    lost: ["Başkalarında en çok hangi erdemlere hayransın?", "İyi yaşamak için yalnızca bir yılın olsa ne yapardın?"],
    angry: ["Olan şey hakkında nasıl bir yargıda bulunuyorsun?", "Karşındaki bilgisizlikten öyle davranmış olabilir mi?"],
    doubt: ["Kimin senin hakkındaki fikrini taşıyorsun?", "Sonuç ne olursa olsun, bugün senin elinde olan ne?"],
    general: ["Bugün senin elinde olan ne yapacaksın?", "Bu düşüncelerden hangisini yanında taşıyacaksın?"]
  });
  t.combos = Object.assign(t.combos || {}, {
    "afraid+study": ["Sınavdan mı korkuyorsun? Sonuç senin elinde değil, hazırlığın senin elinde. Elinde olana odaklan ve çalış."],
    "tired+work": ["İşten mi yoruldun? Ben de imparatorluğun yükünü yorgunken taşıdım. Dinlenmek de vazifedir; sonra yerine dön."],
    "failed+love": ["Aşkta mı kaybettin? Başkasının kalbi senin elinde değildir. Elinde olan, nasıl davrandığındır: onurlu ol ve iyi kal."],
    "lazy+training": ["Antrenmana mı üşeniyorsun? Beden ruhun aracıdır; ona özen göster. Bugün kısa da olsa hareket et."],
    "afraid+work": ["İşte mi korkuyorsun? Korkunun çoğu, olaydan değil, olay hakkındaki yargından gelir. Yargını incele."],
    "failed+study": ["Sınavdan mı kaldın? Olan oldu; şimdi elinde olan, ondan öğrenmek. Hatalarını sakince incele ve yeniden çalış."],
    "tired+study": ["Çalışmaktan mı yoruldun? Zihnine ölçülü davran. Az ama düzenli çalışmak, bir gecede tükenmekten iyidir."],
    "lazy+study": ["Derse mi üşeniyorsun? Önündeki vazife şu an bu kitap. Gerisi bahane; aç ve başla."],
    "alone+friends": ["Arkadaşsız mı kaldın? İnsanlar birbiri için yaratıldı. Önce sen birine iyilik et; bağ çoğu zaman orada başlar."],
    "alone+love": ["Aşkta yalnız mısın? Kendinle barışık ol. Kendine iyi arkadaş olan, başkasına da iyi eş olur."],
    "angry+family": ["Ailene mi kızgınsın? Onların davranışı senin elinde değil; senin cevabın senin elinde. Sabırla ve adaletle cevap ver."],
    "angry+work": ["İşte mi öfkelisin? Seni kızdıran kişi belki bilgisizlikten öyle davrandı. Öfkeni bırak, doğru olanı yap."],
    "doubt+decision": ["Bir karardan mı şüphedesin? Hangi seçenek erdemle uyumlu? Onu seç; sonucun kaygısını bırak."],
    "lost+decision": ["Karar veremiyor musun? İyi bir insan ne yapardı, diye sor. Cevap çoğu zaman oradadır."],
    "failed+work": ["İşte mi başaramadın? Hatayı kabul et, düzelt ve yoluna devam et. Düşmek değil, kalkmamak utançtır."],
    "afraid+love": ["Sevmekten mi korkuyorsun? Kaybetme korkusu sevmeye engel olmasın. Her şey geçicidir; bu, sevgiyi daha kıymetli yapar."],
    "tired+family": ["Aileden mi yoruldun? Onlara hizmet etmek de erdemdir, ama kendine de özen göster. Dinlen, sonra sabırla dön."],
    "lazy+phone": ["Telefonda mı vakit kaybediyorsun? Zaman bir nehirdir; geçen su geri gelmez. Ekranı bırak, önündeki işe dön."],
    "doubt+study": ["Derslerinden mi şüphedesin? Başkalarının ne düşündüğü senin elinde değil. Çalışmak senin elinde; onu yap."],
    "lost+study": ["Derslerde yolunu mu kaybettin? Sırayla düşün: önce amaç, sonra yol. Düzenli zihin kendi yolunu bulur."]
  });
})(window.TRAINING_PACK.marcus.tr);
