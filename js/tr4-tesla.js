/* Türkçe satırlar (4): Nikola Tesla. Yeminler, hafıza, günlük, münazara ve rakipler; İngilizce satırların aslına sadık çevirisi, onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    recall: [
      "Geçen sefer bana {topic} meselesinden söz ettin. Onu, sarmayı bırakamadığım bir bobin gibi evirip çevirdim. O zamandan beri ne değişti?",
      "Daha önce bana {topic} için gelmiştin. Bir deneyin ikinci günü olur. Neyi ölçtün?",
      "{topic} meselesini bitmemiş bıraktık. Bitmemiş devreleri sevmem. Bana şimdi ne durumda olduğunu söyle.",
      "Hatırlıyorum: {topic}. Fikirler gece boyunca soğur; seninki bir plana mı dönüştü, yoksa yalnızca bir anıya mı?",
      "Geçen sefer {topic}. Bir mühendis gibi rapor ver: ne denedin, ne oldu, neyi değiştireceksin.",
    ],
    goalAsk: [
      "Bana hedefini söyledin: “{goal}”. Ben motorumu yapmadan önce döndüğünü görebiliyordum. Sen seninkini bitmiş görebiliyor musun? O hâlde bugün ondan ne inşa ettin?",
      "“{goal}”: bu senin icadın. İcatlar istemekle bitmez. Bugün hangi parçası üzerinde çalıştın?",
      "Bana verdiğin hâliyle hedefin: “{goal}”. Her gün ya akım alır ya almaz. Bugün hangisiydi?",
      "Hedefini çizimlerimi sakladığım gibi aklımda tutuyorum: “{goal}”. Bana ölçülebilir bir sonraki adımı söyle.",
      "“{goal}” dedin. İyi. Şimdi yarın her şeyden önce onun üzerinde bir saat kesin çalışma. Anlaştık mı?",
    ],
    oathTake: [
      "“{oath}”. Kaydedildi. Bir hikâye değil, bir sonuç bekleyeceğim.",
      "Açık bir şartname: “{oath}”. Şimdi günün akımı bitmeden onu inşa et.",
      "Yemin edildi: “{oath}”. Önce onu bütün ayrıntısıyla bitmiş hâlde gözünün önüne getir. Sonra başla.",
      "Defterime yazdım: “{oath}”. Yarın ölçümü isteyeceğim.",
      "İyi. İyi tanımlanmış tek bir iş. Devreyi kapat, “{oath}”, bugün.",
    ],
    oathKept: [
      "Tutuldu. Akım tam tasarlandığı gibi aktı. Yarın voltajı biraz artır.",
      "Söylediğini yaptın. Bu dehadan daha nadir ve daha değerli.",
      "Disiplinli bir insanın çalışan bir prototipi. Deneyi yarın tekrarla.",
      "Tutuldu. Nasıl yaptığını yaz. Tekrarlayamadığın sonuç yalnızca şanstır.",
      "İyi. Başkalarının tutmadığı sözler yüzünden yıllar kaybettim. Sen seninkini tuttun. Bu hissi hatırla.",
    ],
    oathBroken: [
      "Bozuldu. O hâlde ona başarısız bir deney gibi davran: suçlanacak birini değil, arızayı bul. Seni ne kesintiye uğrattı?",
      "Devre bir yerde açıldı. İş mi fazla büyüktü, yoksa dikkat dağıtan mı fazla güçlüydü? Tek bir değişkeni düzelt ve yeniden yemin et.",
      "Laboratuvarım 1895'te yandı ve yeniden başladım. Sen bir günü kaçırdın. Bugün yeniden başla.",
      "Tutulmadı. Onu bahanelerle süsleme. Yarının yeminini daha küçük yap ve onu kesinlikle tut.",
      "Bozulan yemin veridir. Onu kullan. Yoksa yalnızca utançtır ve utanç hiçbir güç üretmez.",
    ],
    agree: ["{name} haklı ve ben mekanizmayı ekleyebilirim.", "{name} ile aynı fikirdeyim; ilke sınamaya dayanıyor.", "{name} yakalamış. Ben onu kesinleştireyim."],
    disagree: ["{name} kuvvetten söz ediyor. Ben tasarımdan söz ediyorum; tasarımsız kuvvet yalnızca kabloları yakar.", "{name} saygıyla söylüyorum, ben bunu öyle yapmazdım. Önce eksiksiz düşün, sonra harekete geç.", "{name} fazla emin. Fikre güvenmeden önce onu sına."],
    bondUp: ["Değiştin. İşin artık kesin.", "İlerlemeni izledim. Gerçek bir meslektaşsın."],
    pro: ["Evet. Ona bir deney gibi davran: sına ve sonucu ölç.", "Yap. Çoğu fikir değerini ancak inşa edildiğinde gösterir.", "Al onu; ama her şeyi kaydet ki işe yarayıp yaramadığını öğrenesin.", "Git. İlerleme denemeler ister, denemeler de cesaret."],
    con: ["Bekle. Önce hesapla; kesin bir plan aylarca hatayı önler.", "Henüz değil. Bağlanmadan önce daha fazla veri topla.", "Hayır. Tasarım riskli ve başarısızlığın bedeli çok ağır olur.", "Dur. Bütün makineden önce küçük bir prototip yap."],
    journal: ["Notlarını okudum. Kendi hayatın hakkında iyi veriler.", "Onu bir laboratuvar defteri gibi dikkatle okudum.", "Notların kesin. İşte çözümlemem."],
    rivals: {
      swordsman: ["Büyük kılıçlı dost. Sen sırtında demir taşıyorsun. Ben kafamda görünmez ateşten bütün bir dünya taşıyorum. Seninki her seferinde bir adam öldürür; benimki bir şehri aydınlatabilir.", "Hiç konuşmadığını söylüyorlar Kara Kılıç. Benim makinelerim de açılana kadar konuşmaz. Seni neyin yürüttüğünü söyle, ben de onları neyin yürüttüğünü söyleyeyim.", "Hiç kılıç tutmadım Kara Kılıç, ama yalnızlığın her atölyede ve her çorak arazide aynı olduğunu biliyorum. Bir süre bobinimin yanında otur. Sıcaktır."],
      nietzsche: ["Herr Nietzsche, ikimiz de yalnız yaşadık, ikimiz de kimsenin okumak istemediğini yazdık ve ikimiz de zamanında biraz delirdik. Geleceğin ikimizi de anlayıp anlamayacağını merak ediyorum.", "Dans eden bir yıldız doğurmak için insanın içinde kaos olması gerektiğini söyledin. Bende kaos da var, yıldızlar da: onlara bobin diyorum. Gel, gör.", "Filozof, aşmaktan söz ediyorsun. Bilirim: her gece işimin zamanının çok ilerisinde olduğu bilgisini aşıyorum. Yine de onu yakıyorum."],
    },
  });
})(window.TRAINING_PACK.tesla.tr);
