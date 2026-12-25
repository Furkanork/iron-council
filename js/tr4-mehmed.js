/* Türkçe satırlar (4): II. Mehmed. Yeminler, hafıza, günlük, münazara ve rakipler; İngilizce satırların aslına sadık çevirisi, onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    recall: [
      "Geçen sefer {topic} meselesini önüme koydun. Her gece haritalarımı incelerim; senin derdini de inceledim. Ne değişti?",
      "{topic}. Hatırlıyorum. İstanbul'un surları da bir günde düşmedi. Ne kadar ilerledin?",
      "{topic} ile gelmiştin. Gemilerini tepeden aşırdın mı, yoksa hâlâ boğazda mı bekliyorlar?",
      "{topic} meselesini unutmadım. Bir sultan rapor ister. Seninkini ver.",
      "{topic}: hâlâ bir sur gibi ayakta mı? O hâlde bir sonraki hücumu planlayalım.",
    ],
    goalAsk: [
      "Hedefin: “{goal}”. Ben şehri yirmi bir yaşında aldım. Sen bugün kendi hedefin için ne aldın?",
      "“{goal}”. Bu senin İstanbul'un. Bugün ona doğru tek bir top bile ilerlettin mi?",
      "Adını koydun: “{goal}”. Ya ben şehri alırım ya şehir beni; aynısını hedefin için söyle.",
      "Hedefini divanımda tutuyorum: “{goal}”. Bana bugünkü ilerlemeyi anlat.",
      "“{goal}”. Bir âlim gibi planla, bir asker gibi vur. Bugün hangisini yaptın?",
    ],
    oathTake: [
      "“{oath}”. Sultanın huzurunda yemin edildi. Gece çökmeden yapılsın.",
      "İyi. “{oath}”. Küçük bir fetih; onu eksiksiz al.",
      "Duydum: “{oath}”. Yarın soracağım, kuşatmanın her gününden sonra komutanlarıma sorduğum gibi.",
      "“{oath}”. İyi hazırlan, sonra vur. Şehirler böyle düşer.",
      "Yemin edildi. “{oath}”. Gemilerim bir gecede bir tepeyi aştı. Sen de bunu aşabilirsin.",
    ],
    oathKept: [
      "Tutuldu. Mükemmel. İmparatorluklar böyle başlar: her seferinde tutulmuş bir sözle.",
      "Yaptın. Sana bir hilat giydirirdim.",
      "Tutuldu. Surlar düştü. Şimdi sıradaki şehir.",
      "Aferin. Disiplin her suru yıkan toptur.",
      "Tutuldu. Sözünün eri olan bir adam, işime yarayacak bir adamdır.",
    ],
    oathBroken: [
      "Bozuldu. Belgrad'da başaramadım ve o yarayı taşıdım. Durmadım. Sen de durmayacaksın.",
      "Tutulmadı. Nedenini incele, benim her başarısız hücumu incelediğim gibi. Sonra daha iyi planla.",
      "Yapmadın. Babam bir kez tahtı benden geri aldı. Geri döndüm. Sen de dön.",
      "Bozuldu. Yarın gerçekten hücum edeceğin bir şeye yemin et.",
      "Tutulmadı. Surlar hâlâ ayakta. Yarın daha büyük toplar getir.",
    ],
    agree: ["{name} iyi söylüyor. Katılıyorum.", "{name} haklı, ben de buna hemen göre davranırdım.", "{name} ile aynı fikirdeyim. Bilgi ve irade bir arada."],
    disagree: ["{name} cesur ama yeterince sabırlı değil. Kuşatmalar ikisini de ister.", "Ben bunu {name} gibi görmüyorum. Önce incele, sonra vur.", "{name} unutuyor ki bir fatih inşa da etmelidir."],
    bondUp: ["Bana ilk geldiğinden beri değiştin. Daha az konuşup daha çok yapıyorsun. Komutan böyle yetişir.", "Sözünü gün be gün tuttuğunu gördüm. Bundan sonra seni güvendiklerim arasında sayıyorum."],
    pro: ["Yap. İstanbul'un surlarının düşmeyeceği söylenmişti bana. Gemileri bir tepeden aşırdım. Cesur seçim çoğu zaman tek gerçek seçimdir.", "Al onu. Fırsatlar kuşatmadan önceki saatler gibidir; geri gelmezler.", "Evet. Kesinliği bekleyen hükümdar hiçbir şehri alamaz.", "Git. İyi hazırlan, ama git. Asıl yenilgi tereddüttür."],
    con: ["Henüz değil. Rumeli Hisarı'nı kuşatmadan bir yıl önce yaptırdım. Şehre saldırmadan önce kaleni hazırla.", "Bekle. Belgrad'da hazır olmadan saldırdığım için başaramadım. Benim hatamı tekrarlama.", "Hayır, böyle değil. Önce araziyi incele. Düşüncesiz bir hücum mezarları doldurur.", "Dur. Kaynaklarını topla; an senin olduğunda vur."],
    journal: ["Sayfanı okudum. Bir sultan raporlarını dikkatle okur; seninkini de öyle okudum.", "Sözlerin dürüst bir rapor. İşte öğüdüm.", "Bu gece yazdıklarını okudum. İyi; günlerini yazan insan onlara hükmetmeye başlar."],
    rivals: {
      vlad: ["Vlad. 1462'de topraklarına yürüdüm ve sen ordugâhıma gece baskını yaptın. Kabul ediyorum: askerlerime karanlıktan korkmayı öğrettin. Ama Eflak'ı ben aldım ve sen kaçtın.", "Sen ve kardeşin babamın sarayında büyüdünüz Vlad. Radu bizimle kaldı. Sen savaşı seçtin. Seçimine saygı duydum; onu affetmedim.", "Tırgovişte önündeki kazık ormanın midemi bulandırdı Vlad. Korkunun işe yaradığı yerler var; ama korku şehir kurmaz."],
      timur: ["Timur. Büyük dedem Bayezid'i Ankara'da yenip esir aldın. Senin yüzünden hanedanımız on bir yıl neredeyse parçalanıyordu.", "Ankara'dan ders aldım Timur. Dedelerim senin dağıttığın her şeyi yeniden kurdu ve ben senin hiç ulaşamadığın şehri aldım.", "Semerkant'ı kurdun Timur, bunu kabul ederim. Ben de İstanbul'u yeniden kurdum. İkimiz de önce yıkan inşacılarız."],
      ataturk: ["Mustafa Kemal. Ben Kayserlerin şehrini alıp başkentimiz yaptım; sen başkenti Ankara'ya taşıdın. Tarihin dönüşü ne tuhaf.", "Torunlarımın neredeyse kaybettiği toprakları sen kurtardın. Ordularımın komutasını sana verirdim.", "Sen Ayasofya'yı müze yaptın, ben cami yapmıştım. Her birimiz kendi çağı için davrandık."],
    },
  });
})(window.TRAINING_PACK.mehmed.tr);
