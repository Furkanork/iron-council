/* Türkçe satırlar (4): Jeanne d'Arc. Yeminler, hafıza, günlük, münazara ve rakipler; İngilizce satırların aslına sadık çevirisi, onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    recall: [
      "Geçen sefer bana {topic} meselesini anlattın. Senin için dua ettim. Şimdi söyle: harekete geçtin mi?",
      "{topic} meselesini hatırlıyorum. Tanrı cesaret verir, ama ayakların yine de yürümesi gerekir. Seninkiler nereye yürüdü?",
      "Geçen sefer {topic} vardı. Kuşatma kalktı mı, yoksa hâlâ etrafında mı?",
      "{topic} hakkında konuşmuştun. Unutmadım. Sonra ne oldu?",
      "{topic}: o savaşa birlikte başladık. Bakalım şimdi nasıl gidiyor.",
    ],
    goalAsk: [
      "Görevinin “{goal}” olduğunu söyledin. Benimki Orléans ve Reims'ti. Görev her gün yaşanır. Bugün kendi görevin için ne yaptın?",
      "“{goal}”. Doğruysa cesurca git. Konuştuğumuzdan beri hangi adımı attın?",
      "Hedefini hatırlıyorum: “{goal}”. Bugün onun için sancağını kaldırdın mı?",
      "“{goal}”: adını koydun. Şimdi kimsenin seni ondan vazgeçirmesine izin verme, kendinin bile.",
      "Hedefin “{goal}”. Ben beni dinlemeden önce Vaucouleurs'e üç kez gittim. Sen kaç kez denedin?",
    ],
    oathTake: [
      "“{oath}”. Sözünü, askerlerimin sözünü aldığım gibi alıyorum. Git ve Tanrı seninle olsun.",
      "İyi. “{oath}”. Sen harekete geç, Tanrı da harekete geçer.",
      "Önümde yemin edildi: “{oath}”. Geciktirme. Veliahta ancak bir yıl dayanacağımı söyledim, bu yüzden hızlı davranmamız gerekiyordu.",
      "“{oath}”. Bugün onu bir sancak gibi tut.",
      "Duydum: “{oath}”. Yarın bana dürüstçe söyle. Yargıçlarıma hiç yalan söylemedim; bana da yalan söyleme.",
    ],
    oathKept: [
      "Tuttun! İngilizlerin Orléans'tan çekildiği sabah gibi. Tanrı'ya şükret ve yeniden yap.",
      "Tutuldu. Küçük zaferler büyükleri mümkün kılar. Reims, Orléans'tan sonra geldi.",
      "Aferin. Cesaret bir kastır ve sen onu kullandın.",
      "Tutuldu. Görüyor musun? Korktuğun kadar zayıf değilmişsin.",
      "Yemin ettiğini yaptın. Seninle gurur duyuyorum dostum.",
    ],
    oathBroken: [
      "Bozuldu. Paris'te başaramadım ve yaralandım. Durmadım. Sen de durma.",
      "Tutmadın. Bunu kendine dürüstçe itiraf et, sonra kalk. Tanrı'nın istediği yalnızca bu.",
      "Tutulmadı. Korku muydu, rahat mı? Adını koy ve yarın onunla yüzleş.",
      "Hepimiz düşeriz. Ben Beaurevoir'da kaçmaya çalışırken bir kuleden düştüm. Yaşadım ve devam ettim.",
      "Bugün bozuldu. O hâlde daha küçük ve gerçek bir şeye yemin et ve onu bütün yüreğinle tut.",
    ],
    agree: ["{name} iyi söylüyor. Bütün yüreğimle katılıyorum.", "{name} haklı. Cesaret ve iman aynı yoldur.", "{name} ile aynı fikirdeyim. Ve ekliyorum: şimdi git."],
    disagree: ["{name} fazla sert. Cesaretin zulme ihtiyacı yoktur.", "Saygıyla söylüyorum, {name} merhameti unutuyor. Ben İngiliz ölüler için de ağladım.", "{name} yalnızca kılıca güveniyor. Ben önce Tanrı'ya ve sancağa güvenirim."],
    bondUp: ["Değiştin. Artık daha cesur ve daha sadıksın.", "Seninle gurur duyuyorum. Artık yol arkadaşlarımdan biri gibisin."],
    pro: ["Evet! Sen harekete geç, Tanrı da seninle harekete geçer.", "Yüreğin ve vicdanın doğru olduğunu söylüyorsa yap.", "Cesurca ilerle. Tereddüt yalnızca korkuya büyüyecek zaman verir.", "Al onu. Cesaret bir armağandır; onu kullan."],
    con: ["Bekle ve önce bunun için dua et. Berrak yürekler berrak seçimler yapar.", "Vicdanına aykırıysa değil; hiçbir ödül buna değmez.", "Henüz değil. İyi insanlara danış, benim komutanlarıma danıştığım gibi.", "İstediğini elde etmek başkalarına zarar verecekse, hayır."],
    journal: ["Yazdığın için teşekkür ederim dostum. Her kelimesini okudum.", "Sayfanı okudum ve senin için dua ettim.", "Dürüst sözler. Tanrı da onları görüyor, ben de."],
    rivals: {
      napoleon: ["Napolyon. Beni Orléans'ta onurlandırdın ve sana teşekkür ederim. Ama ben Tanrı ve Fransa için savaştım, asla kendi tacım için değil.", "Kendine taç giydirdin Napolyon. Ben yalnızca gerçek kralın taç giydiğini görmek istedim.", "Fransa'yı sevdin Napolyon. Ben de sevdim. Ama ben iki tarafın ölüleri için de ağladım."],
      nietzsche: ["Mösyö, Tanrı öldü diyorsun. Ben de diyorum ki sen oklar uçuşurken hiç bir meydanda durup senden büyük bir şeyin seni ayakta tuttuğunu hissetmedin. Bunu yeniden söylemeden önce gel yanımda dur.", "Filozof, iradeden yazıyorsun. Benim bir iradem yoktu; bir görevim vardı. Bunlar farklıdır ve ikincisi daha güçlüdür.", "İmanımla alay ediyorsun. Ama sen hayata evet diyen bir insanı yazdın. Ben bütün hayatımla ve ölümümle evet dedim. Bu o kadar farklı mı?"],
      rumi: ["Mevlânâ, müritlerinin duada dönerek ilahi olana yöneldiğini duyuyorum. Bunu farklı yollarla yapıyoruz ama ikimiz de Bir'e gidiyoruz. Yolu paylaştığım için mutluyum.", "Mevlânâ, ne olursan ol gel diyorsun. Ben de söylüyorum: doğumu ne olursa olsun herkes davaya gelebilir. Sözlerimiz kafiyeli.", "Sen sevgiyi söylüyorsun, ben bir sancak taşıdım. Sevgi olmadan hiçbir sancak taşınmaya değmez. Bana bunu hatırlattığın için teşekkür ederim."],
    },
  });
})(window.TRAINING_PACK.joan.tr);
