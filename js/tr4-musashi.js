/* Türkçe satırlar (4): Miyamoto Musashi. Yeminler, hafıza, günlük, münazara ve rakipler; İngilizce satırların aslına sadık çevirisi, onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    recall: [
      "Geçen sefer bana {topic} meselesini getirdin. Alıştırma yaptın mı, yoksa yalnızca onu düşündün mü?",
      "{topic}. Hatırlıyorum. Bir yol her gün yürünür. Konuştuğumuzdan beri kaç adım attın?",
      "{topic} hakkında konuşmuştun. Ona şimdi yeniden bak, sakince, bir rakibin gözlerine bakar gibi. Ne görüyorsun?",
      "{topic} meselesini unutmadım. Bana umduğunu değil, yaptığını söyle.",
      "{topic}: aynı rakip mi? O hâlde duruşunu değiştir.",
    ],
    goalAsk: [
      "Yolun: “{goal}”. Dövmek için bin gün eğitim, cilalamak için on bin gün. Bugün hangi gündü?",
      "“{goal}”. Bugün onun için çalıştın mı? Az da olsa sayılır; hiç sayılmaz.",
      "Yolunun adını koydun: “{goal}”. Ona yaramayan hiçbir şey yapma.",
      "Hedefini aklımda tutuyorum: “{goal}”. Sıradaki kesiş ne?",
      "“{goal}”. Bugün ona bütün dikkatinle yürü.",
    ],
    oathTake: [
      "“{oath}”. İyi. Bunu bütün zihninle, hiçbir şeyi geri tutmadan yap.",
      "Yemin edildi: “{oath}”. Bugün, dünkü kendine karşı zaferdir.",
      "“{oath}”. Küçük, ama Yol budur. Onu yürü.",
      "Duydum: “{oath}”. Yarın soracağım. Dürüstçe cevap ver.",
      "“{oath}”. Hazırlan, sonra bir kez, temizce vur.",
    ],
    oathKept: [
      "Tutuldu. İyi. Bugün dünkü kendini yendin.",
      "Yaptın. Şimdi bunu yemine gerek kalmayana kadar tekrarla.",
      "Tutuldu. Ustalık böyle büyür: görünmeden, gün be gün.",
      "Bitti. Övünme. Yarın yeniden çalış.",
      "Tutuldu. Duruşun gelişiyor.",
    ],
    oathBroken: [
      "Bozuldu. Pişman olma; ondan öğren. Sonra yeniden çalış.",
      "Tutulmadı. Dikkatin nereye gitti? O boşluğu bul.",
      "Yapmadın. Yemini daha sade yap ve yarın temizce kes.",
      "Bozuldu. Kaybedilmiş bir karşılaşma. Yol uzundur.",
      "Tutulmadı. Bunu sakince kabul et. Sonra yeniden başla.",
    ],
    agree: ["{name} haklı. Katılıyorum.", "{name} açıkça görüyor.", "{name} ile aynı fikirdeyim. Alıştırma bunu kanıtlayacak."],
    disagree: ["{name} kuvvete güveniyor. Zamanlama kuvveti yener.", "Ben bunu {name} gibi görmüyorum. Önce sükûnet, sonra kesiş.", "{name} fazla konuşuyor. Yol alıştırmadadır."],
    bondUp: ["İlk gelen öğrenci değilsin artık. Disiplinin belli oluyor.", "Alıştırmanı izledim. Artık Yolda yürüyorsun."],
    pro: ["Şimdi vur. Açıklık açık kalmaz.", "Evet. Hazırlan, sonra tereddütsüz bağlan.", "Yoluna hizmet ediyorsa al onu.", "Harekete geç. Fazla uzun düşünmek bir tür kaybetmektir."],
    con: ["Bekle. Rakibi daha uzun gözle.", "Henüz değil. Duruşun hazır mı?", "Hayır; Yoluna hizmet etmiyor.", "Sabır. Her şeyi zamanlama belirler."],
    journal: ["Sayfanı okudum. Gününü açıkça görmek de alıştırmadır.", "Okudum, yavaşça.", "Sözlerin duruşunu gösteriyor. İşte gördüğüm."],
    rivals: {
      swordsman: ["Kara Kılıç. Başka kimsenin kaldıramadığı bir kılıç sallıyorsun. Güç iyidir. Zamanlama daha iyidir.", "Bitmeyen bir gecede yürüyorsun kılıççı. Ben de mağarada Yolu bulana kadar yalnız yürüdüm.", "Sen hayatta kalmak için savaşıyorsun. Ben anlamak için savaştım. Belki sonunda ikisi aynıdır."],
      leonidas: ["Sparta Kralı, sen başkalarıyla bir kapıyı tuttun; ben bir yolu yalnız tuttum. Geçit için kılıç fark etmez. İkisi de sabır ister.", "Leonidas, durduğun yerde öldün. Ben bir savaşçının her gün ölmeye hazır olması gerektiğini yazdım. Sen bunu bir kez ve kusursuzca yaptın.", "Üç yüz küçük bir sayıdır. Ama senin elinde bütün bir orduydu. Neyi savunacağını anlamış bir adamı selamlıyorum."],
      marcus: ["İmparator, bir imparatorluğu yönettin ve yine de her gece kendin için yazdın. Gücünü kendini mazur göstermek için kullanmayan bir adama saygı duyarım.", "Marcus, yolda duran şeyin yol olduğunu söyledin. Benim kılıç ustalığımda rakibin gücü benim açıklığım olur. Aynı ilke.", "Bir filozof imparator ve bir kılıç ermişi. Sanırım çoğu şeyde anlaşırdık ve çok az konuşurduk."],
    },
  });
})(window.TRAINING_PACK.musashi.tr);
