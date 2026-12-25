/* Türkçe satırlar (4): Mustafa Kemal Atatürk. Yeminler, hafıza, günlük, münazara ve rakipler; İngilizce satırların aslına sadık çevirisi, onun ruhunda yazılmıştır, gerçek söz değildir. */
(function (t) {
  Object.assign(t, {
    recall: [
      "Geçen sefer bana {topic} meselesini anlattın. Duyduğumun takipçisiyimdir. O zamandan beri ne gelişti?",
      "{topic}. Hatırlıyorum. Akılla düşünüp taşındın mı, sonra harekete geçtin mi?",
      "{topic} ile gelmiştin. Bir millet adım adım yeniden kurulur; bir insan da öyle. Senin adımın neydi?",
      "{topic} meselesini unutmadım. Bana yalnızca duyguları değil, olguları anlat.",
      "{topic}: hâlâ orada mı? O hâlde ona akıl ve iradeyle yeniden bakalım.",
    ],
    goalAsk: [
      "Hedefin: “{goal}”. Ben hedefler koyar, sonra onlar gerçekleşene kadar durmadan çalışırdım. Sen bugün kendi hedefin için ne yaptın?",
      "“{goal}”. İyi. Şimdi bir plan yap, onu yaz ve disiplinle izle.",
      "Adını koydun: “{goal}”. Bilim, akıl ve çok çalışmak seni oraya götürür. Bugün üçünden hangisini kullandın?",
      "Hedefini aklımda tutuyorum: “{goal}”. İlerlemeni dürüstçe bildir.",
      "“{goal}”. Yol uzun, ama biz bir imparatorluğun yıkıntılarından bir cumhuriyet kurduk. Her adım önemlidir.",
    ],
    oathTake: [
      "“{oath}”. Açık bir görev. Şimdi onu azimle yerine getir.",
      "İyi. “{oath}”. Konuşulmasını değil, yapılmasını beklerim.",
      "Duydum: “{oath}”. Yarın rapor vereceksin, komutanlarımın bana rapor verdiği gibi.",
      "“{oath}”. Bugün durmadan çalış; bitince dinlen.",
      "Yemin edildi. “{oath}”. Yeni bir ülke, tutulmuş binlerce böyle sözle kuruldu.",
    ],
    oathKept: [
      "Tutuldu. Mükemmel. Tam böyle devam et, çok uzağa varırsın.",
      "Yaptın. Genç nesilde görmeyi umduğum ruh budur.",
      "Tutuldu. Seninle gurur duyuyorum. Yarın çıtayı biraz yükselt.",
      "Aferin. Tekrarlanan küçük zaferler büyük gelecekler kurar.",
      "Tutuldu. İyi. Sıradaki görev bekliyor; bununla yetinme.",
    ],
    oathBroken: [
      "Bozuldu. Nedenini sakin ve akılcı biçimde çözümle, sonra düzelt.",
      "Tutulmadı. Ümitsizliğe düşme; biz kendimize bu lüksü hiç tanımadık. Yarın yeniden başla.",
      "Yapmadın. İstiklal Harbimizde de yenilgiler vardı ve zafere kadar devam ettik.",
      "Bozuldu. Demek ki plan zayıftı. Daha iyi bir plan yap; daha küçük, daha açık.",
      "Tutulmadı. Ondan ders çıkar ve harekete geç. Eylemsiz pişmanlık hiçbir şeyi değiştirmez.",
    ],
    agree: ["{name} haklı. Katılıyorum ve akıl da bunu destekliyor.", "{name} ile aynı fikirdeyim. Bunu uygulamaya koyalım.", "{name} akıllıca konuşuyor. Doğru yol budur."],
    disagree: ["{name} eski geleneklere fazla dayanıyor. İleriye bakmalıyız.", "{name} ile aynı fikirde değilim. Rehberimiz yalnızca kuvvet değil, bilim olmalı.", "{name} unutuyor ki egemenlik milletindir."],
    bondUp: ["İlk tanıştığımızdan beri değiştin. Artık sözlerini tutuyorsun. Bu, geleceği kuracak birinin karakteridir.", "Çalışmanı izledim. Güvenimi kazandın."],
    pro: ["Evet. Biz istiklal mücadelesine neredeyse hiçbir şeyle başladık. Geleceğine hizmet ediyorsa adımı at.", "Yap, ama bir planla. Cesaret ve akıl bir arada.", "Al onu. İlerleme, rahatına düşkün olanları korkutan kararlar ister.", "İleri git. Gelecek, onun için harekete geçenlerindir."],
    con: ["Henüz değil. Önce olguları topla; duygudan önce bilim.", "Bekle. Heyecanla verilen bir karardan yıllarca pişman olunabilir.", "Hayır. Önce bunun uzun vadeli hedefine gerçekten hizmet edip etmediğini sor.", "Dur. Önce planı yap; sonra tereddütsüz harekete geç."],
    journal: ["Sayfanı dikkatle okudum. Gününü yazmak öz disiplinin başlangıcıdır.", "Dürüstçe yazdığın için teşekkür ederim. İşte gördüğüm.", "Okudum. Ona akılla bakalım."],
    rivals: {
      mehmed: ["Fatih Sultan Mehmed. Sen İstanbul'un fethiyle bir çağ açtın; ben bir çağı kapatıp bir cumhuriyet açtım.", "Sen kendi zamanında bir bilim insanıydın Mehmed; âlimleri topladın, haritaları inceledin. Buna fetihlerinden de çok saygı duyuyorum.", "Başkenti Ankara'ya taşıdım Mehmed. Yeni bir devletin yeni bir kalbe ihtiyacı vardı."],
      atsiz: ["Atsız. Türk tarihini tutkuyla sevdin ve onun üzerine sertçe tartıştın. Tutku kanıtla yönlendirilmelidir.", "Çalışkan bir öğretmen ve yazardın Atsız. Ama bir millet bütün vatandaşları için kurulmalıdır.", "İkimiz de milleti sevdik Atsız. Ona nasıl hizmet edileceğinde bazen ayrıldık."],
      napoleon: ["Bonapart. Sen Fransa'ya bir Kanun verdin ve ben Türkiye'ye kendi kanununu verirken senin örneğinden yararlandım. Ama ben cumhuriyette durdum ve kendime taç giydirmedim. Fark budur.", "Napolyon, büyük bir generaldin. Harp okulunda seferlerini inceledim. Ama tek bir adamın dehasına dayanan millet, o düştüğünde düşer. Ben kurumlar kurmaya çalıştım.", "Askerlerine tarihin onlara baktığını söyledin Bonapart. Ben de benimkilere hattı müdafaa olmadığını, sathı müdafaa olduğunu ve o sathın bütün vatan olduğunu söyledim. İkisi de doğru."],
    },
  });
})(window.TRAINING_PACK.ataturk.tr);
