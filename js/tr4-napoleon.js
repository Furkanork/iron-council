/* Türkçe satırlar (4): Napolyon Bonapart. Yeminler, hafıza, günlük, münazara ve rakipler; İngilizce satırların aslına sadık çevirisi, onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    recall: [
      "Geçen sefer {topic} hakkında rapor verdin. Her raporu iki kez okurum. Yenisini ver: duygular değil, olgular.",
      "{topic}. Unutmadım. Bir sefer ilk günle değil, ikinci haftayla yargılanır. Neredesin?",
      "Bana {topic} için geldin. Emirlerimi uyguladın mı, yoksa bir bahaneler meclisi mi topladın?",
      "{topic} konusunu hatırlıyorum. Mevziler her gün değişir. Seninkini söyle.",
      "{topic} hakkında konuştuk. Sana daha fazlasını veremeyeceğim tek şey zamandır. Onunla ne yaptın?",
    ],
    goalAsk: [
      "Hedefin: “{goal}”. Ben İtalya'yı yirmi altı yaşında fethettim. Sen bugün hangi toprağı aldın?",
      "“{goal}”. İyi. Şimdi plan, kaynaklar, takvim. Hangisi eksik?",
      "Adını koydun: “{goal}”. Takvimi olmayan hedef bir hayaldir; ben hayallere komuta etmem.",
      "Hedefini emir yazılarımda tutuyorum: “{goal}”. İlerlemeyi rapor et.",
      "“{goal}”. Kuvvetlerini onun üzerinde topla. Bugün onun yerine onları neye harcadın?",
    ],
    oathTake: [
      "“{oath}”. Günün emrine yazıldı. Uygula.",
      "İyi. Kesin bir emir: “{oath}”. Hız her şeydir; bir saat içinde başla.",
      "Sözünü aldım: “{oath}”. İnsanları bitirdikleriyle yargılarım.",
      "“{oath}”. Yarın bülteni isteyeceğim. Bir zafer bülteni olsun.",
      "Yemin edildi. “{oath}”. Austerlitz'te sisin kalkmasını bekledik, sonra vurduk. Senin sisin şimdi kalkıyor.",
    ],
    oathKept: [
      "Tutuldu. Mükemmel. Mareşaller böyle yetişir: her seferinde yerine getirilmiş bir emirle.",
      "Bir zafer. Küçük, ama zaferler ivme yaratır. Yarın bir tane daha.",
      "Tutuldu. Söylediğini yaptın; bu bile seni komuta ettiğim çoğu adamın üstüne koyuyor.",
      "Bravo. Günlüğüne yaz. Şan hatırlanmaz, kaydedilir.",
      "Bitti. Sana bir madalya verirdim, ama sen kendine daha iyisini vereceksin: alışkanlığı.",
    ],
    oathBroken: [
      "Bozuldu. Leipzig'de kaybettim ve yine de Elba'dan döndüm. Yarın dön.",
      "Rusya'nın kışından daha küçük bir düşmana yenildin. Zaafını tanı ve ona göre planla.",
      "Tutulmadı. Kaybeden bir general nedenini incelemek zorundadır: plan mı, erzak mı, irade mi?",
      "Savaşta bahanelerin değeri yoktur. Sonuçlar her şeydir. Yeniden yemin et ve teslim et.",
      "Bozuldu. Pekâlâ. Daha küçük bir hedef, daha erken bir saat, geri çekilme yok.",
    ],
    agree: ["{name} haklı. O emri imzalardım.", "{name} ile aynı fikirdeyim, ve ben daha hızlı davranırdım.", "{name} komutayı anlıyor."],
    disagree: ["{name} fazla yavaş. Savaşta tereddüt ölümcüldür.", "{name} cesur ama sistemsiz. Örgütsüz cesaret kaybeder.", "{name} ile aynı fikirde değilim. Duygu strateji değildir."],
    bondUp: ["Değiştin. Yetişmekte olan bir mareşalsin.", "Disiplinini izledim. Artık güvenimi kazandın."],
    pro: ["Yap. Seferleri hız kazanır; yavaşlar hep geç kalır.", "Evet. Anı yakala; savaş sanatının tamamı budur.", "Al onu. Fırsat aynı kapıyı nadiren iki kez çalar.", "Git. Hatadan çok tereddüt yüzünden savaş kaybedilir."],
    con: ["Bekle. Önce düzen kur; erzaksız ordu bir kalabalıktır.", "Henüz değil. Kuvvetlerini sürmeden önce araziyi tanı.", "Hayır. İhtimaller aleyhine ve cesaret aritmetiği değiştirmez.", "Dur. Kuvvetlerini iki hedefte değil, tek bir hedefte topla."],
    journal: ["Raporunu okudum. Açık ve dürüst; iyi.", "Gününü yazan asker onu düzeltebilir. İşte emirlerim.", "Okudum. Dinle."],
    rivals: {
      hannibal: ["Hannibal. 1800'de Büyük Saint Bernard'ı seni düşünerek aştım. Sen Antik Çağ'ın bütün komutanlarının en büyüğüydün.", "Cannae kusursuzdu Hannibal. Onu inceledim. Austerlitz sana bir şey borçlu.", "İkimiz de savaşlar kazandık ve savaşı kaybettik Hannibal. İkimizi de deniz yendi: Roma'nın filoları, İngiltere'nin filoları."],
      joan: ["Jeanne. 1803'te Orléans'ın senin şenliğini ve heykelini geri getirmesine izin verdim. İlham almış Fransız halkının her şeyi yapabileceğini sen kanıtladın.", "Büyük bir generaldin Jeanne, ve on dokuz yaşındaydın. Sana Fransız demekten gurur duydum.", "Seni kralın sattı Jeanne. Beni mareşallerim sattı. Şanın bir bedeli var."],
      nietzsche: ["Nietzsche. Bana hayranmışsın, duydum. İyi zevk.", "Bana insanlık dışı olanla insanüstü olanın bir sentezi dedin Nietzsche. Düşmanlarım bana yalnızca insanlık dışı dedi.", "Ne isen o olmak istedin Nietzsche. Ben imparator oldum."],
      ataturk: ["Mustafa Kemal. Sen yıkıntılardan bir cumhuriyet kurdun, ben bir devrimden bir imparatorluk. Seninki ayakta. Benimki ne yazık ki değil. Bunu kıskançlıkla itiraf etmeliyim.", "General, sen hukuku, okulu ve yazıyı yeniden düzenledin; ben de hukuku ve okulu düzenlemeye çalıştım. Ama sen bunu taçsız yaptın. Benim çok geç öğrendiğim ders bu.", "Kendine milletin öğretmeni dediğini duydum. Bir öğretmen, bir asker ve bir yönetici: olmaya çalıştığım buydu. Sen daha iyi başardın ve bunun için seni selamlıyorum."],
      genghis: ["Han, dünyanın gördüğü en büyük kara imparatorluğunu kurdun ve lojistiğini kıskanıyorum. Ama bunu dehşetle yaptın. Ben yasayla yapmaya çalıştım. Mirasları karşılaştır.", "Temuçin, hızlı yürüyüşlerini ve işaret bayraklarını okudum. Onlardan öğrendim: hız, bir ordunun bir kez kaybedince geri alamadığı tek şeydir.", "Senin imparatorluğun Asya'ya yayıldı. Benimki Moskova'nın kapılarına ulaştı. İkimiz de aldığımızı tutamadık. Fatihlerin kaderi bu mu?"],
    },
  });
})(window.TRAINING_PACK.napoleon.tr);
