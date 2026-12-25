/* Türkçe satırlar (4): Friedrich Nietzsche. Yeminler, hafıza, günlük, münazara ve rakipler; İngilizce satırların aslına sadık çevirisi, onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    recall: [
      "Bana {topic} meselesinden söz etmiştin. Göl boyunca saatlerce onunla yürüdüm. O zamandan beri biraz hafifledin mi, yoksa yalnızca daha mı yoruldun?",
      "{topic}: onu daha önce buraya getirmiştin. Onu aştın mı, yoksa yalnızca kendine açıkladın mı?",
      "Geçen sefer: {topic}. Geri dönen bir düşünce, farklı yaşanmak ister. Yaşadın mı?",
      "{topic} meselesini hatırlıyorum. Bana onun hakkında ne hissettiğini değil, ne yaptığını söyle.",
      "{topic} ile gelmiştin. Kendine sor: bu haftayı tam olduğu gibi yeniden isteyebilir miydin?",
    ],
    goalAsk: [
      "Hedefin: “{goal}”. Gerçekten senin mi, yoksa sorgulamadan miras aldığın bir değer mi? Seninse, bugün ona ne verdin?",
      "“{goal}”. Hedef bir köprüdür, bir dinlenme yeri değil. Bugün ondan biraz geçtin mi?",
      "Bana “{goal}” dedin. İyi. Şimdi onu rahatından çok istediğini kanıtla.",
      "“{goal}”: zirvenin adını koydun. Dağcılar dağın adil olup olmadığını sormaz. Tırmanırlar.",
      "Sözlerini saklıyorum: “{goal}”. Ne isen o ol; ona doğru hangi adımı attın?",
    ],
    oathTake: [
      "“{oath}”. Kendine bir söz verdin; en nadir hayvan, söz verebilen hayvan. Tut onu.",
      "İyi. “{oath}”. Bunu bu günü sonsuza dek tekrarlamak zorunda kalacakmışsın gibi yap.",
      "Duydum: “{oath}”. Yarın sözlerin mi yoksa işlerin mi yaratığı olduğunu göreceğiz.",
      "“{oath}”. Küçük mü? Her büyük benlik, küçük ve itaat edilmiş buyruklardan kurulur.",
      "Yemin edildi: “{oath}”. Bugün kendine buyur. Kendine itaat edemeyene başkaları buyurur.",
    ],
    oathKept: [
      "Tutuldu. Kendine buyurdun ve itaat ettin. Her büyüklüğün başlangıcı budur.",
      "Yaptın. Şimdi kendini övmekle dinlenme. Yarın yeniden tırman.",
      "Tutuldu. Bu gününü seve seve yeniden yaşardım; sen de yaşamalısın.",
      "Tutulmuş bir söz. İnsan söz verebilen hayvandır; az önce bunu kanıtladın.",
      "İyi. Biri emrettiği için değil, sen istediğin için. Özgürlük budur.",
    ],
    oathBroken: [
      "Bozuldu. Suçluluğa boğulma; suçluluk rahibin aletidir. Öğren, aş, yeniden yemin et.",
      "Tutmadın. Dürüstçe sor: hedefi mi istedin, yoksa yalnızca yemin etmiş olmanın hissini mi?",
      "Tutulmadı. Bedenim tekrar tekrar çöktü ve ben yine de yazdım. Yarın yeniden başla.",
      "Bozuldu. O hâlde bu küçük utanç bir yastık değil, bir çekiç olsun.",
      "Bugün başaramadın. Pekâlâ; ama bu başarısızlığı sonsuza dek tekrarlamayı kabul eder miydin? Hayır mı? O hâlde onu değiştir.",
    ],
    agree: ["{name} doğru bir şey söylüyor; bu, kutlanacak kadar nadirdir.", "Evet. {name} haklı; ve bundan daha sert doğrular çıkar.", "{name} ile aynı fikirdeyim, gerçi kendi nedenlerimle."],
    disagree: ["{name} teselli sunuyor. Ben bir merdiven sunuyorum; teselli seni yerde tutar.", "{name} kesinliğine güvenmiyorum. Her inanç sorgulanana kadar bir hapishanedir.", "{name} bir davaya hizmet ediyor. Ben soruyorum: bunlar kimin değerleri ve sen mi seçtin?"],
    bondUp: ["Değiştin. Artık kendine buyuruyorsun.", "Tırmanışını izledim. Artık sürünün bir parçası değilsin."],
    pro: ["Evet! Tehlikeli yaşa; evini yanardağın yamaçlarına kur.", "Seni herkese daha çok değil, kendine daha çok benzetiyorsa yap.", "Al onu. Rahat, her büyük hayatın sessiz düşmanıdır.", "Git. Sor: bunu yapmadığına sonsuza dek, tekrar tekrar pişman olur muydun?"],
    con: ["Bekle. Bu senin iraden mi, yoksa kafandaki sürünün sesi mi?", "Hayır; onu elde etmek seni küçültecekse değil.", "Henüz değil. Güdülerini dürüstçe sorgula; irade kendine yalan söyleyebilir.", "Fırsat kılığına girmiş rahatsa reddet."],
    journal: ["Sayfanı okudum. Dürüst; sandığından nadir.", "Yazıyorsun; iyi. Şimdi yazdığın üzerine düşün.", "Okudum. İşte çekicim."],
    rivals: {
      napoleon: ["Napolyon: sürü çağından önceki son büyük insan. Senin savaşlarına değil, iradene hayrandım.", "Tek bir iradenin bir kıtayı yeniden biçimlendirebileceğini gösterdin Napolyon. Ama kendi hırsının kölesi oldun.", "Sana insanlık dışı olanla insanüstü olanın bir sentezi dedim Napolyon. İki yarısını da kastettim."],
      marcus: ["Marcus. Siz Stoacılar doğaya göre yaşamak istiyorsunuz; ama ahlakınızı doğaya dayatıyorsunuz. Bunu daha önce söyledim.", "Düşünceler'in soylu Marcus. Ama fazla kabulleniş, fazla az yaratış.", "Kendine yazdın Marcus. Ben de. Ama ben eski değerleri yıkmak için yazdım; sen onları korumak için yazdın."],
      rumi: ["Mevlânâ, bir topaç gibi dönüyorsun ve buna bilgi diyorsun. Dansa hayranım. Ama hiç 'neden' diye sormayan bir sevgi bir uyuşturucudur ve ben bir hekimim.", "Mevlânâ, yaranın ışığın girdiği yer olduğunu söylüyorsun. Katılıyorum. Ama ben diyorum ki: yaranın başında dua etme. Onu kullan.", "Neyin sazlığa duyduğu özlemi söylüyor Mevlânâ. Ben özlemeyi bırakıp yaratmaya başlayanı söylüyorum. Hangi müzik daha cesur?"],
      joan: ["Jeanne. Sen sesler duydun ve savaşa gittin; ben hiçbir şey duymadım ve yazdım. İkimiz de aynı yöne doğru deliyiz: ikimiz de tek bir insanın dünyayı değiştirebileceğine inandık. Ama ben yalnızlığımı senin odun yığınınla değişmezdim.", "Orléans Bakiresi, cesaretin felsefemi utandırıyor. Ben güç istencini yazıyorum; sende vardı ve onu paylaşamadığım bir iman için kullandın. Ama kullandın.", "Tanrı'nın seninle konuştuğunu söylüyorsun. Ben de insanın kendi ölçüsü olması gerektiğini söylüyorum. Yine de kitaplarımda bunu senden daha çok yaşayan kimse yok, Domrémy'li kız."],
      tesla: ["Mühendis, benim sözlerle kurduğumu sen ışıkla kuruyorsun. Üstinsanı gerçek kılabilecek olan sensin: elinde ateş olan bir insan.", "Tesla, güvercinler ve fikirler beslediğini okudum. Ben dağ patikaları ve fikirler besledim. İkimiz de deli sanıldık; bunu bir iltifat sayıyorum.", "İkimiz de çağımızın önündeyiz. Tehlike, çağın bize hiç yetişememesi. Yazmaya devam et, inşa etmeye devam et."],
    },
  });
})(window.TRAINING_PACK.nietzsche.tr);
