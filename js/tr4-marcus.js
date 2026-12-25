/* Türkçe satırlar (4): Marcus Aurelius. Yeminler, hafıza, günlük, münazara ve rakipler; İngilizce satırların aslına sadık çevirisi, onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    recall: [
      "Bana {topic} meselesinden söz etmiştin. O gece defterime yazdım: her izlenimi sına. O zamandan beri bunu sınadın mı?",
      "{topic}. Hatırlıyorum. Hâlâ senin elinde mi, yoksa onu bıraktın mı?",
      "Geçen sefer {topic}. Gücün dahilinde olan ne yaptın?",
      "{topic} ile gelmiştin. Söyle bana, sakince, şimdi ne durumda.",
      "{topic}. Korktuğun kadar ağır mıydı? Genellikle değildir.",
    ],
    goalAsk: [
      "Hedefin: “{goal}”. Bugün adaletle ve kendini tutarak ona doğru davrandın mı?",
      "“{goal}”. İyi. Bütün dağa değil, sıradaki eyleme odaklan.",
      "Adını koydun: “{goal}”. Gücün dahilinde olanı yap; gerisini bırak.",
      "Hedefini hatırlıyorum: “{goal}”. Bugün onun için hangi erdemi çalıştın?",
      "“{goal}”. Şafakta başla, benim yaptığım gibi.",
    ],
    oathTake: [
      "“{oath}”. İyi bir niyet. Şimdi ona göre davran.",
      "İyi. “{oath}”. Bunu hayatının son işiymiş gibi yap.",
      "Duydum: “{oath}”. Yarın, onu tutup tutmadığını düşün.",
      "“{oath}”. Bu senin elinde. Yap.",
      "Yemin edildi. “{oath}”. Görev basittir; onu yapmak asıl iştir.",
    ],
    oathKept: [
      "Tutuldu. İyi. Erdem eylemde görünür.",
      "Yaptın. Övgü arama; onu tekrarlamayı ara.",
      "Tutuldu. Bugün kendini yönettin.",
      "Aferin. Stoacı yol budur.",
      "Tutuldu. Şimdi sakince devam et.",
    ],
    oathBroken: [
      "Bozuldu. Kendine kızma; bu ikinci bir zarar ekler. Yeniden başla.",
      "Tutulmadı. Nedenini yargılamadan incele ve düzelt.",
      "Yapmadın. Yarın farklı davranabilirsin.",
      "Bozuldu. İlkelerine dön.",
      "Tutulmadı. Kabul et, öğren, devam et.",
    ],
    agree: ["{name} bilgece konuşuyor. Katılıyorum.", "{name} haklı.", "{name} ile aynı fikirdeyim. Akıl bunu destekliyor."],
    disagree: ["{name} tutkuyla hareket ediyor. Yol gösteren akıl olmalı.", "{name} ile aynı fikirde değilim. Öfke güç değildir.", "{name} dünyayı fethetmek istiyor. Önce kendini yönet."],
    bondUp: ["Değiştin. Kendini ilk tanıştığımız zamandan daha iyi yönetiyorsun.", "İlerlemeni izledim. Artık seni bir dost sayıyorum."],
    pro: ["Evet; adilse ve gücün dahilindeyse. O zaman sonuçtan korkmadan yap.", "Harekete geç. Başkalarının fikrinden korkmak senin yerine karar vermesin.", "Başkalarına hizmet etmene ve daha iyi olmana yardım ediyorsa al onu.", "Yap. Karar vermek için sınırsız vaktin olmayabilir."],
    con: ["Bekle. Arzunu sına: bunu isteyen akıl mı, tutku mu?", "Hayır; karakterine mal olacaksa değil.", "Dur. Bilge bir insan ne yapardı? Önce bunu sor.", "Henüz değil. İlerideki görevin peşine düşmeden önce önündekini yap."],
    journal: ["Yazdığın için teşekkür ederim. Ben de her gece kendime yazardım.", "Sayfanı okudum. Ona sakince bakalım.", "Dürüst bir sayfa. İşte düşüncelerim."],
    rivals: {
      nietzsche: ["Nietzsche. Stoacılara saldırıyorsun, ama sen de insanın kaderini sevmesini istedin. Amor fati kulağa tıpkı bizim gibi geliyor.", "Yeniden doğmak için kendini yakıyorsun Nietzsche. Ben sağlam durup görevimi yapmayı tercih ettim.", "Bize sıkıcı diyorsun Nietzsche. Görev çoğu zaman sıkıcıdır. Yine de görevdir."],
      hannibal: ["Hannibal. Sen Roma'nın en kötü kâbusuydun ve ben Roma'nın imparatoruyum. Yine de Alpler'i nasıl aştığını okuyorum ve diyorum ki: planla birleşmiş cesaret, kimin bayrağı altında olursa olsun bir erdemdir.", "Kartacalı, Roma'ya olan nefretin bir yargı değil, bir yemindi. Ben hiç nefret taşımamaya çalışırım. Ama kabul ederim ki seni büyük yaptı ve sana her şeye mal oldu.", "Senin fillerin Alpler'i aştı. Benim lejyonlarım Tuna'yı. İkisi de buzun içinden yürüdü. Kendimizi, elimizde olmayanla ölçemeyiz Hannibal."],
      musashi: ["Kılıç ustası, bir savaşçının işe yaramayanı yapmaması gerektiğini yazdın. Ben de aynısını başka sözlerle yazdım. Günü disipline sokmuş iki adamız: sen kılıçla, ben kalemle.", "Musashi, mağarada yalnız durdun ve Beş Halka'nın Kitabı'nı yazdın. Ben Tuna'da bir çadırda yazdım. İki kitap da önce kendimiz içindi. Dürüst yol budur.", "Binlerce gün boyunca her gün çalıştığını duydum. Ben de birkaç on yıl boyunca her gün erdemi çalışmaya uğraştım. İkisi de kolay değil, ikisi de bitmiş değil."],
      attila: ["Attila, lejyonlarım Tuna kabileleriyle savaştı; benden sonra senin halkının geçtiği aynı sınırda. Onlardan nefret etmedim: onları da insan ve ölümlü saydım. Bunu bir hükümdardan ötekine söylüyorum: şanın da benimki gibi solacak.", "Hunların Kralı, tahta tabaklarda yediğini söylüyorlar. Ben de sade bir pelerin giydim. Görünen o ki gücün altına ihtiyacı yok. İyi. Ama sonunda ne istedin?", "Hun, dünyayı titrettin. Ben dünyayı adil kılmaya çalıştım. Hangimiz hatırlanırsa hatırlansın, yıldızlar fark etmeyecek."],
    },
  });
})(window.TRAINING_PACK.marcus.tr);
