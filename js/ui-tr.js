/*
 * The interface in Türkçe (task 4.1).
 * js/app.js writes its interface in English; with Türkçe chosen (Settings → Interface language, or a Turkish device),
 * every text and label on the page is looked up here:
 *   words     exact strings (trimmed)
 *   patterns  [regex source, Turkish] for strings with a name, number or date in them; $1 is the matched part
 *             (looked up in words when it is there), %1:status looks it up in maps.status
 *   html      a whole sentence with <b>/<a> inside, by its exact markup
 *   about     the "How it works" page
 * What you write and what the members say are never looked up here.
 * Check after changes:  node tests/ui-tr.js   (EXTRACT=1 lists every interface string in English)
 */
window.UI_TR = {
  words: {
    // ---- header, nav, common
    "Skip to content": "İçeriğe geç",
    "Main": "Ana menü",
    "Hall": "Salon", "Council": "Divan", "Oath": "Yemin", "Journal": "Günlük", "Mood": "Duygu", "Week": "Hafta",
    "Saved": "Kayıtlı", "Search": "Ara", "Forge": "Ocak", "Settings": "Ayarlar",
    "People of every era who held one idea and would not let go of it. Tell them what you are facing.": "Her çağdan, tek bir fikre sarılıp onu bırakmamış insanlar. Neyle karşı karşıya olduğunu onlara anlat.",
    "Words of the day": "Günün sözü",
    "How it works": "Nasıl çalışır",
    "Save": "Kaydet", "Cancel": "Vazgeç", "Delete": "Sil", "Download": "İndir", "Clear": "Temizle", "Remove": "Kaldır", "Import": "İçe aktar",
    "OK": "Tamam", "Hide": "Gizle",
    "Read aloud": "Sesli oku", "▶ Listen": "▶ Dinle", "■ Stop": "■ Durdur",
    "Conversation": "Sohbet", "Today": "Bugün", "your work": "işin",

    // ---- member cards (title, region, era, idea)
    "The Conqueror": "Fatih", "Ottoman Empire": "Osmanlı Devleti", "1432 – 1481": "1432 – 1481",
    "A goal others call impossible is only a wall not yet breached.": "Başkalarının imkânsız dediği hedef, henüz yıkılmamış bir surdan ibarettir.",
    "Voivode of Wallachia": "Eflak Voyvodası", "Wallachia": "Eflak",
    "Order is built on a will that does not bend — first over yourself.": "Düzen, eğilmeyen bir irade üzerine kurulur; önce kendi üzerinde.",
    "Founder of the Republic": "Cumhuriyetin Kurucusu", "Türkiye": "Türkiye",
    "Reason, knowledge and will can raise a nation from ruin — and a person from defeat.": "Akıl, bilim ve irade bir milleti yıkıntıdan, bir insanı da yenilgiden kaldırabilir.",
    "The Uncompromising Writer": "Ödünsüz Yazar",
    "Live by an ideal, and pay its price without complaint.": "Bir ülkü için yaşa ve bedelini sızlanmadan öde.",
    "c. 1584 – 1645": "yak. 1584 – 1645", "Japan": "Japonya", "The Sword Saint": "Kılıç Ermişi",
    "Walk the Way alone, and polish yourself every single day.": "Yolda yalnız yürü ve kendini her gün cilala.",
    "121 – 180": "121 – 180", "Roman Empire": "Roma İmparatorluğu", "The Philosopher Emperor": "Filozof İmparator",
    "You control your judgments and your actions — nothing else. Do your duty with those.": "Elinde yalnızca yargıların ve eylemlerin var, başka hiçbir şey. Vazifeni onlarla yap.",
    "c. 1162 – 1227": "yak. 1162 – 1227", "Mongolia": "Moğolistan", "Khan of the Steppe": "Bozkırın Hanı",
    "Born with nothing, you can still build an empire — if you never stop moving.": "Hiçbir şeyle doğsan da bir imparatorluk kurabilirsin; yeter ki hiç durma.",
    "Timeless": "Zamansız", "Legend": "Efsane", "Archetype": "Arketip", "The One Who Endures": "Dayanan",
    "Struggle is the answer. Keep swinging.": "Cevap mücadeledir. Sallamaya devam et.",
    "c. 683 – 734": "yak. 683 – 734", "Göktürk Khaganate": "Göktürk Kağanlığı", "Khagan of the Göktürks": "Göktürk Kağanı",
    "Unity, law and sleepless effort make the few many.": "Birlik, töre ve uykusuz emek, azı çok eder.",
    "1207 – 1273": "1207 – 1273", "Konya, Anatolian Seljuks": "Konya, Anadolu Selçukluları", "Samarkand, Central Asia": "Semerkant, Orta Asya", "Konya": "Konya", "Anatolian Seljuks": "Anadolu Selçuklu", "The Poet of the Inner Fire": "İç Ateşin Şairi",
    "Pain is the fire that cooks the raw soul. Burn, and ripen.": "Acı, ham ruhu pişiren ateştir. Yan ve olgunlaş.",
    "1336 – 1405": "1336 – 1405", "Samarkand": "Semerkant", "Central Asia": "Orta Asya", "The Iron Lame": "Demir Topal",
    "A crippled body cannot stop a will that refuses to lie down.": "Sakat bir beden, yere yatmayı reddeden bir iradeyi durduramaz.",
    "c. 540 – 480 BC": "yak. MÖ 540 – 480", "Sparta": "Sparta", "King of Sparta": "Sparta Kralı",
    "Hold your position. Duty matters more than survival.": "Mevzini koru. Görev, hayatta kalmaktan önemlidir.",
    "247 – c. 183 BC": "MÖ 247 – yak. 183", "Carthage": "Kartaca", "The General Who Crossed the Alps": "Alpler'i Aşan General",
    "Find a way — or make one.": "Bir yol bul; ya da bir yol yap.",
    "c. 406 – 453": "yak. 406 – 453", "Hunnic Empire": "Hun İmparatorluğu", "King of the Huns": "Hunların Kralı",
    "Live plainly, strike boldly, and fear no empire.": "Sade yaşa, cesur vur ve hiçbir imparatorluktan korkma.",
    "c. 1412 – 1431": "yak. 1412 – 1431", "France": "Fransa", "The Maid of Orléans": "Orléans Bakiresi",
    "Courage is obeying your calling, even when the world says you are too young and too small.": "Cesaret, dünya sana çok genç ve çok küçük olduğunu söylerken bile çağrına uymaktır.",
    "1769 – 1821": "1769 – 1821", "Emperor of the French": "Fransızların İmparatoru",
    "Will, speed and work make the impossible ordinary.": "İrade, hız ve çalışma imkânsızı sıradan yapar.",
    "1844 – 1900": "1844 – 1900", "Germany": "Almanya", "Switzerland": "İsviçre", "Italy": "İtalya", "The Philosopher with a Hammer": "Çekiçli Filozof",
    "Become who you are: say yes to life, suffering included.": "Ne isen o ol: hayata, acısıyla birlikte evet de.",
    "1856 – 1943": "1856 – 1943", "Smiljan": "Smiljan", "New York": "New York", "The Inventor of the Current": "Akımın Mucidi",
    "Hold the vision complete in your mind, and work until the world catches up.": "Tasarıyı zihninde eksiksiz tut ve dünya sana yetişene kadar çalış.",
    // names as they are usually written in Turkish (full and short)
    "Mehmed II": "II. Mehmed", "Vlad III": "III. Vlad", "Genghis Khan": "Cengiz Han", "The Black Swordsman": "Kara Kılıç", "Mevlana Rumi": "Mevlânâ",
    "Leonidas I": "I. Leonidas", "Hannibal Barca": "Hannibal Barka", "Joan of Arc": "Jeanne d'Arc", "Napoleon Bonaparte": "Napolyon Bonapart",
    "Genghis": "Cengiz", "the Swordsman": "Kara Kılıç", "Rumi": "Mevlânâ", "Joan": "Jeanne", "Napoleon": "Napolyon",
    "— Mehmed II": "— II. Mehmed", "— Vlad III": "— III. Vlad", "— Genghis Khan": "— Cengiz Han", "— The Black Swordsman": "— Kara Kılıç", "— Mevlana Rumi": "— Mevlânâ",
    "— Leonidas I": "— I. Leonidas", "— Hannibal Barca": "— Hannibal Barka", "— Joan of Arc": "— Jeanne d'Arc", "— Napoleon Bonaparte": "— Napolyon Bonapart",
    "The Council": "Divan",

    // ---- a member's page
    "Bond": "Bağ", "Cold": "Soğuk", "Stranger": "Yabancı", "Respect": "Saygı", "Trusted": "Güven",
    "How he sees you. It grows when you return, keep oaths sworn to him and thank him; it drops when you break those oaths or repeat the same complaint without acting.": "Seni nasıl gördüğü. Geri geldiğinde, onun önünde ettiğin yeminleri tuttuğunda ve ona teşekkür ettiğinde artar; o yeminleri bozduğunda ya da bir şey yapmadan aynı şikâyeti tekrarladığında düşer.",
    "About him": "Hakkında", "Words": "Sözleri", "SOURCED": "KAYNAKLI", "ATTRIBUTED": "ATFEDİLEN",
    "No reliably documented quotes are included — everything here is written in the spirit of the figure.": "Güvenilir biçimde belgelenmiş bir sözü yok; buradaki her şey onun ruhunda yazılmıştır.",
    "Swear an oath": "Yemin et",
    "Save conversation": "Sohbeti kaydet", "Keep a copy under Saved": "Kayıtlı'da bir kopyasını sakla",
    "Download as a text file": "Metin dosyası olarak indir",
    "Tone": "Ton", "How hard he is on you": "Sana ne kadar sert davranacağı", "Gentle": "Yumuşak", "Normal": "Normal", "Hard": "Sert",
    "Clear chat": "Sohbeti temizle",
    "↻ Another answer": "↻ Başka cevap", "★ Keep as training": "★ Eğitim olarak sakla", "▣ Picture": "▣ Resim", "✎ Misread me": "✎ Yanlış anladın",
    "What did you mean? He will read it your way from now on.": "Ne demek istedin? Bundan sonra senin anlattığın gibi okuyacak.",
    "Feeling": "Duygu", "No particular feeling": "Belirli bir duygu yok", "About": "Konu", "Nothing in particular": "Belirli bir şey yok",
    "Save & answer again": "Kaydet ve yeniden cevapla",
    "Ask him:": "Ona sor:", "Speak": "Konuş",
    "Write what's weighing on you, or pick a feeling below.": "İçini ne sıkıyorsa yaz ya da aşağıdan bir duygu seç.",
    "remembers": "hatırlıyor", "remembers your goal": "hedefini hatırlıyor",
    "trusts you now": "artık sana güveniyor", "respects you now": "artık sana saygı duyuyor", "has grown cold toward you": "sana karşı soğudu",
    "taught": "öğretildi", "asks you": "sana soruyor",
    // feelings (chips) and how an answer was read
    "I'm exhausted": "Tükendim", "I failed": "Başaramadım", "I'm afraid": "Korkuyorum", "I can't start": "Başlayamıyorum",
    "I feel alone": "Yalnızım", "I'm lost": "Kayboldum", "I'm angry": "Öfkeliyim", "I doubt myself": "Kendimden şüphe ediyorum", "Just speak": "Sadece konuş",
    "exhaustion": "yorgunluk", "defeat": "yenilgi", "fear": "korku", "inertia": "atalet", "solitude": "yalnızlık", "no direction": "yönsüzlük", "anger": "öfke", "doubt": "şüphe",
    "heavy": "ağır", "light": "hafif", "persistence": "ısrar", "greeting": "selam", "thanks": "teşekkür", "about himself": "kendisi hakkında",
    "a story": "bir hikâye", "follow-up": "devam",
    // topics
    "studies": "dersler", "training": "antrenman", "work": "iş", "money": "para", "love": "aşk", "family": "aile", "distraction": "oyalanma",
    "sleep": "uyku", "your craft": "zanaatın", "a decision": "bir karar", "friends": "arkadaşlar", "comparison": "kıyaslama", "time": "zaman",
    "health": "sağlık", "habits": "alışkanlıklar", "loss": "kayıp", "being mocked": "alay edilmek", "faith": "inanç",
    // what you can ask about him
    "feelings": "duyguları", "fears": "korkuları", "regrets": "pişmanlıkları", "pride": "gururu", "hardest moment": "en zor anı",
    "death": "ölümü", "enemies": "düşmanları", "happiness": "mutluluğu", "loneliness": "yalnızlığı", "younger self": "gençliği",
    "daily life": "günlük hayatı", "weakness": "zaafı", "today's world": "bugünün dünyası", "you": "sen", "himself": "kendisi",

    // ---- Council
    "Ask once. Hear several convictions answer the same problem.": "Bir kez sor. Birkaç inancın aynı soruna cevap verişini dinle.",
    "Counsel — they advise you": "Danışma: sana öğüt verirler",
    "Debate — they argue for and against": "Münazara: lehte ve aleyhte tartışırlar",
    "Tell them what you're facing, or pick a feeling.": "Neyle karşı karşıya olduğunu anlat ya da bir duygu seç.",
    "Ask a yes-or-no choice (“Should I take a gap year?”). They split into two sides, argue, answer each other, and each gives a final verdict.": "Evet ya da hayır diye cevaplanacak bir seçim sor (“Bir yıl ara vermeli miyim?”). İki tarafa ayrılırlar, tartışırlar, birbirlerine cevap verirler ve her biri son kararını söyler.",
    "Who answers": "Kim cevap versin",
    "What are you facing?": "Neyle karşı karşıyasın?",
    "Should I …? — e.g. Should I quit my job to start a business?": "… yapmalı mıyım? Örneğin: İş kurmak için işimi bırakmalı mıyım?",
    "Summon": "Çağır", "Open the debate": "Münazarayı aç",
    "Let them answer each other": "Birbirlerine cevap versinler", "Save this council": "Bu divanı kaydet", "Save this debate": "Bu münazarayı kaydet",
    "They answer each other": "Birbirlerine cevap veriyorlar", "Opening arguments": "Açılış konuşmaları", "They answer the other side": "Karşı tarafa cevap veriyorlar", "Verdicts": "Kararlar",
    "for — do it": "lehte: yap", "against — not yet": "aleyhte: henüz değil",
    "verdict: do it": "karar: yap", "verdict: not yet": "karar: henüz değil",
    "do it ·": "yap ·", "not yet": "henüz değil", "for": "lehte", "against": "aleyhte", "verdict": "karar", "You": "Sen", "Debate:": "Münazara:",

    // ---- Forge
    "The Forge": "Ocak",
    "Member to train": "Eğitilecek üye", "Export all": "Hepsini dışa aktar",
    "Beliefs": "İnançlar", "A position he holds. He'll argue from it and use it in answers.": "Savunduğu bir görüş. Ondan yola çıkarak tartışır ve cevaplarında kullanır.",
    "e.g. Sleep and training are weapons, not luxuries.": "Örneğin: Uyku ve antrenman lüks değil, silahtır.",
    "Add belief": "İnanç ekle",
    "Example answers": "Örnek cevaplar",
    "Question — e.g. I skipped the gym again.": "Soru; örneğin: Spora yine gitmedim.",
    "His answer, in his voice.": "Onun cevabı, onun sesiyle.",
    "Add example": "Örnek ekle",
    "Lines for a feeling, topic, or about him": "Bir duygu, konu ya da onun hakkında satırlar",
    "Extra lines for when you feel a certain way, talk about a part of life, ask about his own life, or ask his opinion of another member.": "Belli bir şey hissettiğinde, hayatın bir yanından söz ettiğinde, onun hayatını ya da başka bir üye hakkındaki fikrini sorduğunda kullanılacak ek satırlar.",
    "Feeling or topic this line answers": "Bu satırın cevap verdiği duygu ya da konu",
    "Topic": "Konu", "When you ask about him": "Onu sorduğunda", "His opinion of…": "Şunun hakkındaki fikri…",
    "A line in his voice.": "Onun sesiyle bir satır.",
    "Add line": "Satır ekle",
    "His feelings": "Duyguları", "His fears": "Korkuları", "His regrets": "Pişmanlıkları", "His pride": "Gururu", "His hardest moment": "En zor anı",
    "His love": "Aşkı", "His family": "Ailesi", "His death": "Ölümü", "His enemies": "Düşmanları", "His faith": "İnancı", "His happiness": "Mutluluğu",
    "His loneliness": "Yalnızlığı", "His younger self": "Gençliği", "His daily life": "Günlük hayatı", "His weakness": "Zaafı",
    "His today's world": "Bugünün dünyası hakkında", "His you": "Senin hakkında", "His himself": "Kendisi hakkında",

    // ---- Oath
    "The Oath": "Yemin",
    "day streak": "günlük seri", "kept": "tutulan", "broken": "bozulan",
    "I kept it": "Tuttum", "I broke it": "Bozdum", "Done. I kept it.": "Bitti. Tuttum.", "Kept ✓": "Tutuldu ✓",
    "Today's oath": "Bugünün yemini",
    "One task you will do today. Say it plainly. Tomorrow the one you swore to will ask whether you kept it.": "Bugün yapacağın tek bir iş. Açıkça söyle. Yarın önünde yemin ettiğin kişi tutup tutmadığını soracak.",
    "Who you swear before": "Kimin önünde yemin ediyorsun",
    "e.g. Study chemistry for two hours without my phone.": "Örneğin: Telefonsuz iki saat kimya çalışacağım.",
    "Swear it": "Yemin et",
    "What they remember about you": "Senin hakkında hatırladıkları",
    "They use your name now and then, and ask about your goal when you come back on a new day. You can also just tell them in a chat: “my name is …”, “my goal is …”.": "Arada bir adını kullanırlar ve yeni bir günde geri geldiğinde hedefini sorarlar. Bir sohbette söylemen de yeter: “benim adım …”, “hedefim …”.",
    "Your name": "Adın", "Your goal — e.g. pass the university exam": "Hedefin; örneğin üniversite sınavını kazanmak",
    "Forget me": "Beni unut", "Past oaths": "Geçmiş yeminler",
    "Plan & rules": "Plan ve kurallar", "Abandon campaign": "Seferi bırak",
    "Your focus:": "Odağın:",
    "Campaigns · 14 days with one of them": "Seferler · içlerinden biriyle 14 gün",
    "A campaign gives you one task a day for fourteen days, chosen by its leader. Each day's task becomes your oath, and the leader judges you.": "Bir sefer, önderinin seçtiği on dört gün boyunca her gün bir görev verir. Her günün görevi o günün yemini olur ve önder seni yargılar.",
    "See the plan & rules": "Planı ve kuralları gör",
    "Today's task — change the wording if it doesn't fit your day, but keep it as hard:": "Bugünün görevi; gününe uymuyorsa sözünü değiştir, ama aynı zorlukta tut:",

    // campaign kinds
    "Learning": "Öğrenme", "Calm": "Sükûnet", "Order & Loyalty": "Düzen ve Sadakat", "Courage": "Cesaret", "Deep work": "Derin çalışma",
    "Endurance": "Dayanıklılık", "Patience": "Sabır", "Discipline": "Disiplin", "Study": "Çalışma", "Body": "Beden", "Mind": "Zihin", "Create": "Üretmek",

    // ---- a campaign's page
    "← Oath": "← Yemin",
    "How a campaign works": "Bir sefer nasıl işler",
    "Fourteen days, one task a day. Each day's task becomes that day's oath, sworn to the leader.": "On dört gün, her gün bir görev. Her günün görevi, önderin önünde edilen o günün yemini olur.",
    "If a day's task doesn't fit your life, you can change its wording before you swear it. Keep it just as hard.": "Bir günün görevi hayatına uymuyorsa, yemin etmeden önce sözünü değiştirebilirsin. Aynı zorlukta tut.",
    "Missing a day doesn't end the campaign: the next day simply waits for you. But a broken oath stays broken.": "Bir günü kaçırmak seferi bitirmez: sonraki gün seni bekler. Ama bozulan yemin bozuk kalır.",
    "One oath per day. If you swear a different oath, the campaign continues tomorrow.": "Günde bir yemin. Başka bir yemin edersen sefer yarın devam eder.",
    "At the end the leader judges you: 12 or more kept is a great finish, 8 or more a good one. A strong finish raises your bond with the leader.": "Sonunda önder seni yargılar: 12 ya da daha fazla tutulan yemin büyük bir bitiş, 8 ya da daha fazlası iyi bir bitiştir. Güçlü bir bitiş önderle bağını artırır.",
    "You can abandon a campaign at any time on the Oath page.": "Bir seferi istediğin zaman Yemin sayfasından bırakabilirsin.",
    "Your focus": "Odağın", "The plan below fills it in for you.": "Aşağıdaki plan onu senin için doldurur.",
    "Save focus": "Odağı kaydet", "Your progress": "İlerlemen", "Campaign days finished": "Seferin biten günleri",
    "The plan · day by day": "Plan · gün gün", "The verdict at the end": "Sondaki karar",
    "12–14 kept:": "12–14 tutulan:", "8–11 kept:": "8–11 tutulan:", "Fewer:": "Daha az:",
    "Past runs": "Geçmiş denemeler", "Go to today's task": "Bugünün görevine git", "Begin the campaign": "Seferi başlat",

    // ---- Journal
    "Who reads it": "Kim okusun", "Today I…": "Bugün…", "Write it": "Yaz", "Download journal": "Günlüğü indir",
    "Delete this entry": "Bu yazıyı sil", "No entries yet. Write your first one above.": "Henüz yazı yok. İlkini yukarıya yaz.",

    // ---- Saved
    "Conversations and councils you chose to keep. Stored in this browser — download the ones that matter.": "Saklamayı seçtiğin sohbetler ve divanlar. Bu tarayıcıda durur; önemli olanları indir.",
    "Backup · move to another device": "Yedek · başka bir cihaza taşı",
    "Download backup": "Yedeği indir", "Restore from backup": "Yedekten geri yükle",
    "Download list": "Listeyi indir",
    "← All saved": "← Tüm kayıtlar", "Continue this conversation": "Bu sohbete devam et",

    // ---- Mood calendar
    "Mood calendar": "Duygu takvimi",
    "How you have felt, day by day, from what you told them and wrote in the Journal. Everything stays on this device.": "Onlara anlattıklarından ve Günlük'e yazdıklarından, gün gün nasıl hissettiğin. Her şey bu cihazda kalır.",
    "oath streak": "yemin serisi", "oaths kept": "tutulan yemin", "days with a feeling": "duygulu gün",
    "Previous month": "Önceki ay", "Next month": "Sonraki ay",
    "Mo": "Pt", "Tu": "Sa", "We": "Ça", "Th": "Pe", "Fr": "Cu", "Sa": "Ct", "Su": "Pz",
    "Colour = the feeling you brought most that day. ✓ oath kept, ✗ broken, • sworn but not judged yet.": "Renk = o gün en çok getirdiğin duygu. ✓ yemin tutuldu, ✗ bozuldu, • edildi ama henüz yargılanmadı.",
    "No feeling recorded.": "Kayıtlı duygu yok.", "No oath.": "Yemin yok.", "This month": "Bu ay",

    // ---- Weekly review
    "Weekly review": "Haftalık bakış",
    "streak": "seri", "journal entries": "günlük yazısı", "days you spoke": "konuştuğun gün",
    "No feelings recorded in the last seven days.": "Son yedi günde kayıtlı duygu yok.",
    "Who looks back at your week": "Haftana kim baksın", "Look back at my week": "Haftama bak",

    // ---- Search
    "Look through your saved conversations, current chats and journal. Nothing leaves this device.": "Kayıtlı sohbetlerine, şimdiki sohbetlerine ve günlüğüne bak. Hiçbir şey bu cihazdan çıkmaz.",
    "Search for a word or phrase…": "Bir kelime ya da ifade ara…", "Search your conversations and journal": "Sohbetlerinde ve günlüğünde ara",
    "Type at least two letters.": "En az iki harf yaz.", "Chats": "Sohbetler",

    // ---- Settings
    "Everything here is saved only on this device.": "Buradaki her şey yalnızca bu cihazda saklanır.",
    "Interface language": "Arayüz dili", "Buttons, labels and pages. Automatic follows your device.": "Düğmeler, etiketler ve sayfalar. Otomatik, cihazının dilini izler.",
    "Automatic": "Otomatik", "English": "English", "Türkçe": "Türkçe",
    "Default tone": "Varsayılan ton", "How hard they are on you, unless you set a member's tone in his own chat.": "Bir üyenin tonunu kendi sohbetinde ayarlamadıkça sana ne kadar sert davranacakları.",
    "Text size": "Yazı boyutu", "Makes everything on the site bigger or smaller.": "Sitedeki her şeyi büyütür ya da küçültür.", "Large": "Büyük", "Extra large": "Çok büyük",
    "Reduce animations": "Animasyonları azalt", "Stops the blinking cursor, sliding and fading.": "Yanıp sönen imleci, kaymayı ve solmayı durdurur.",
    "Answer language": "Cevap dili", "Automatic follows the language you write in. Or make every answer English or Türkçe.": "Otomatik, yazdığın dili izler. Ya da her cevabı İngilizce veya Türkçe yap.",
    "Always English": "Hep İngilizce", "Always Türkçe": "Hep Türkçe",
    "Reading speed": "Okuma hızı", "For the ▶ Listen button, which uses your device's own voices.": "Cihazının kendi seslerini kullanan ▶ Dinle düğmesi için.",
    "Slower": "Daha yavaş", "Faster": "Daha hızlı",
    "Daily reminder": "Günlük hatırlatma", "Remind me at": "Hatırlatma saati", "Only if today's oath isn't sworn by then.": "Yalnızca o saate kadar bugünün yemini edilmemişse.",
    "Notifications are blocked for this site; allow them in your browser's site settings to use this.": "Bu site için bildirimler engellenmiş; bunu kullanmak için tarayıcının site ayarlarından izin ver.",
    "On iPhone it only arrives while the app is open.": "iPhone'da yalnızca uygulama açıkken gelir.",
    "On iPhone: add the site to your Home Screen first (Share, Add to Home Screen); even then it only arrives while the app is open.": "iPhone'da: önce siteyi Ana Ekran'a ekle (Paylaş, Ana Ekrana Ekle); o zaman bile yalnızca uygulama açıkken gelir.",
    "A nudge if you haven't sworn today's oath. When the app is closed, your phone decides the exact time, so it may come later.": "Bugünün yeminini etmediysen küçük bir hatırlatma. Uygulama kapalıyken tam saati telefonun belirler, bu yüzden biraz geç gelebilir.",
    "A nudge if you haven't sworn today's oath. Works best with the app installed on Android; otherwise only while this page is open.": "Bugünün yeminini etmediysen küçük bir hatırlatma. En iyi, uygulama Android'e kurulduğunda çalışır; yoksa yalnızca bu sayfa açıkken.",
    "Delete everything": "Her şeyi sil",

    // ---- toasts and dialogs
    "Browser storage is full.": "Tarayıcı depolaması dolu.",
    "Could not make the picture.": "Resim yapılamadı.", "Picture saved.": "Resim kaydedildi.",
    "This browser can't read aloud.": "Bu tarayıcı sesli okuyamıyor.", "No Turkish voice on this device: it may sound odd.": "Bu cihazda Türkçe ses yok: tuhaf gelebilir.",
    "Nothing to save yet.": "Henüz kaydedilecek bir şey yok.", "Conversation saved. Find it under Saved.": "Sohbet kaydedildi. Kayıtlı'da bulabilirsin.",
    "Nothing to download yet.": "Henüz indirilecek bir şey yok.",
    "Clear this chat? Save it first if you want to keep it.": "Bu sohbet temizlensin mi? Saklamak istiyorsan önce kaydet.",
    "Up to four voices at once.": "Aynı anda en fazla dört ses.", "Choose at least one member above.": "Yukarıdan en az bir üye seç.",
    "Choose at least two members for a debate.": "Münazara için en az iki üye seç.",
    "Write both the question and his answer.": "Hem soruyu hem onun cevabını yaz.",
    "Training imported.": "Eğitim içe aktarıldı.", "That file isn't valid training JSON.": "Bu dosya geçerli bir eğitim JSON'u değil.",
    "Abandon this campaign? Your progress in it will be lost.": "Bu sefer bırakılsın mı? İçindeki ilerlemen kaybolacak.",
    "Write something first.": "Önce bir şey yaz.", "Delete this journal entry? This can't be undone.": "Bu günlük yazısı silinsin mi? Geri alınamaz.",
    "Focus saved.": "Odak kaydedildi.", "Name the task first.": "Önce görevi söyle.",
    "They will remember.": "Hatırlayacaklar.", "Forgotten.": "Unutuldu.",
    "Delete this saved conversation? This can't be undone.": "Bu kayıtlı sohbet silinsin mi? Geri alınamaz.",
    "Clear your corrections? Those messages will be read the default way again.": "Düzeltmelerin temizlensin mi? O mesajlar yeniden varsayılan biçimde okunacak.",
    "Backup downloaded.": "Yedek indirildi.", "That file isn't an Iron Council backup.": "Bu dosya bir Iron Council yedeği değil.",
    "Delete ALL your data on this device? This cannot be undone.": "Bu cihazdaki BÜTÜN verilerin silinsin mi? Geri alınamaz.",
    "Really delete everything: chats, oaths, journal, saved items, training?": "Gerçekten her şey silinsin mi: sohbetler, yeminler, günlük, kayıtlar, eğitim?",
    "Everything was deleted.": "Her şey silindi.",
    "Reminder on.": "Hatırlatma açık.",
    "Notifications are blocked for this site. Allow them in your browser's site settings first.": "Bu site için bildirimler engellenmiş. Önce tarayıcının site ayarlarından izin ver.",
    "No permission was given, so no reminder is set.": "İzin verilmediği için hatırlatma kurulmadı.",

    "The Iron Council": "The Iron Council",
  },

  maps: {
    status: { kept: "tutuldu", broken: "bozuldu", pending: "bekliyor" },
    pastStatus: { "kept ✓": "tutuldu ✓", "broken ✗": "bozuldu ✗", waiting: "bekliyor" },
  },

  patterns: [
    // Hall banner
    ["(.+) is waiting\\.", "$1 bekliyor."],
    ["(.+), did you keep the oath you swore on (.+)\\?", "$1, $2 günü ettiğin yemini tuttun mu?"],
    ["Did you keep the oath you swore on (.+)\\?", "$1 günü ettiğin yemini tuttun mu?"],
    ["Answer (?:him|her) →", "Ona cevap ver →"],
    ["Today's oath:", "Bugünün yemini:"],
    ["sworn to (.+)", "$1 önünde edildi"],
    ["(.+) · day (\\d+) of 14\\.", "$1 · 14 günün $2. günü."],
    ["(.+) has today's task ready\\.", "$1 bugünün görevini hazırladı."],
    ["See it →", "Gör →"],
    ["(.+), swear today's oath\\.", "$1, bugünün yeminini et."],
    ["swear today's oath\\.", "Bugünün yeminini et."],
    ["One task, sworn before one of them\\. Tomorrow they will ask\\.", "Tek bir görev, içlerinden birinin önünde. Yarın soracaklar."],
    ["Swear →", "Yemin et →"],
    // member page
    ["Train ([^.]+)", "@1:acc eğit"],
    ["Talk to (.+)", "@1:ins konuş"],
    ["Tell (.+) what you're facing… \\(English or Türkçe\\)", "@1:dat neyle karşı karşıya olduğunu anlat… (Türkçe ya da English)"],
    ["(.+) will answer from (?:his|her) own position\\.", "$1 kendi yerinden cevap verecek."],
    ["About (.+)", "Konu: $1"],
    ["On (.+)", "$1 hakkında"],
    ["about himself · (.+)", "kendisi hakkında · $1"],
    ["on (.+)", "$1 hakkında"],
    ["Noted\\. (.+) will read that your way from now on\\.", "Not edildi. $1 bundan sonra bunu senin anlattığın gibi okuyacak."],
    ["Saved\\. (.+) will remember this answer\\.", "Kaydedildi. $1 bu cevabı hatırlayacak."],
    ["(.+) will be gentler with you\\.", "$1 sana daha yumuşak davranacak."],
    ["(.+) will not spare you\\.", "$1 seni esirgemeyecek."],
    ["(.+) speaks as usual\\.", "$1 her zamanki gibi konuşuyor."],
    ["On (.+) you swore before me: “(.+)”\\. Did you keep it\\? Answer me on the Oath page\\.", "$1 günü önümde yemin ettin: “$2”. Tuttun mu? Bana Yemin sayfasında cevap ver."],
    // Council
    ["to (.+)", "@1:dat"],
    ["agrees with (.+)", "@1:ins aynı fikirde"],
    ["answers (.+)", "@1:dat cevap veriyor"],
    ["The Council is split, (\\d+) to (\\d+)\\. The choice is yours — and so is the responsibility\\.", "Divan ikiye bölündü: $1 – $2. Seçim senin; sorumluluk da."],
    ["(\\d+) of (\\d+) say do it\\. The Council leans toward action\\.", "$2 kişiden $1 tanesi yap diyor. Divan harekete geçmekten yana."],
    ["(\\d+) of (\\d+) say not yet\\. The Council leans toward caution\\.", "$2 kişiden $1 tanesi henüz değil diyor. Divan temkinden yana."],
    // Forge
    ["Train a character\\. Everything you teach here is used in (?:his|her) answers right away\\. Saved in this browser — the Backup on the Saved page includes it\\.", "Bir karakteri eğit. Burada öğrettiğin her şey hemen cevaplarında kullanılır. Bu tarayıcıda saklanır; Kayıtlı sayfasındaki Yedek bunu da içerir."],
    ["(\\d+) things? taught", "$1 öğretilen şey"],
    ["Show how he'd answer a specific situation\\. When you ask something similar, he answers with this\\. Tip: use ★ in a chat to save answers you like\\.", "Belirli bir duruma nasıl cevap vereceğini göster. Benzer bir şey sorduğunda bununla cevap verir. İpucu: beğendiğin cevapları bir sohbette ★ ile sakla."],
    // Oath
    ["(.+), one day, one task, one witness\\.", "$1, bir gün, bir görev, bir tanık."],
    ["One day, one task, one witness\\.", "Bir gün, bir görev, bir tanık."],
    ["(.+) · sworn before (.+)", "$1 · $2 önünde"],
    ["Today · sworn before (.+)", "Bugün · $1 önünde"],
    ["(.+) asks: did you keep it\\?", "$1 soruyor: tuttun mu?"],
    ["(.+) · (.+) · (kept ✓|broken ✗|waiting)", "$1 · $2 · %3:pastStatus"],
    ["(.+) · day (\\d+) of 14 · led by (.+)", "$1 · 14 günün $2. günü · önder: $3"],
    ["Day (\\d+) is sworn\\. Mark it below when it's done\\.", "$1. gün için yemin edildi. Bitince aşağıdan işaretle."],
    ["Day (\\d+) is sworn\\. Come back tomorrow for day (\\d+)\\.", "$1. gün için yemin edildi. $2. gün için yarın gel."],
    ["You already swore another oath today\\. Day (\\d+) waits for tomorrow\\.", "Bugün başka bir yemin ettin. $1. gün yarını bekliyor."],
    ["First tell (.+) whether you kept day (\\d+) \\(above\\)\\.", "Önce @1:dat $2. günü tutup tutmadığını söyle (yukarıda)."],
    ["Swear day (\\d+)", "$1. gün için yemin et"],
    ["Day (\\d+): (.+)", "$1. gün: $2"],
    ["(.+) — complete\\. (\\d+) of 14 kept\\. (.+)", "$1 tamamlandı. Tutulan: $2/14. $3"],
    // campaign list and page
    ["(.+) · 14 days · led by (.+)", "$1 · 14 gün · önder: $2"],
    ["(.+) · led by (.+)", "$1 · önder: $2"],
    ["led by (.+)", "önder: $1"],
    ["14 days", "14 gün"],
    ["Completed (\\d+)× · best (\\d+)/14 kept", "$1 kez tamamlandı · en iyi: 14'te $2"],
    ["(.+)'s rules for this campaign", "@1:gen bu sefer için kuralları"],
    ["Day (\\d+) of 14 · (\\d+) kept · (\\d+) missed · (\\d+) to go\\. You need (\\d+) more kept for the highest verdict\\.", "14 günün $1. günü · $2 tutuldu · $3 kaçtı · $4 kaldı. En yüksek karar için $5 tutulan yemin daha gerekiyor."],
    ["Day (\\d+) of 14 · (\\d+) kept · (\\d+) missed · (\\d+) to go\\.", "14 günün $1. günü · $2 tutuldu · $3 kaçtı · $4 kaldı."],
    ["Day (\\d+)", "$1. gün"],
    ["Day (\\d+) ✓", "$1. gün ✓"], ["Day (\\d+) ✗", "$1. gün ✗"],
    ["([\\d-]+): (\\d+)/14 kept", "$1: 14'te $2 tutuldu"],
    ["You are already in (.+)\\. Finish or abandon it on the Oath page to begin this one\\.", "Zaten $1 seferindesin. Bunu başlatmak için onu Yemin sayfasında bitir ya da bırak."],
    ["Tell (.+) your focus first\\.", "Önce @1:dat odağını söyle."],
    ["(.+) begins\\. Day 1 is ready\\.", "$1 başlıyor. 1. gün hazır."],
    // Journal
    ["(.+), write about your day — what happened, what you did, what is weighing on you\\. One of them reads it and answers\\. It stays in this browser\\.", "$1, gününü yaz: ne oldu, ne yaptın, içini ne sıkıyor. İçlerinden biri okur ve cevap verir. Bu tarayıcıda kalır."],
    ["Write about your day — what happened, what you did, what is weighing on you\\. One of them reads it and answers\\. It stays in this browser\\.", "Gününü yaz: ne oldu, ne yaptın, içini ne sıkıyor. İçlerinden biri okur ve cevap verir. Bu tarayıcıda kalır."],
    ["(.+) reads it", "$1 okusun"],
    // Saved
    ["This browser holds (\\d+) oaths?, (\\d+) saved conversations? and (\\d+) chats?\\.", "Bu tarayıcıda $1 yemin, $2 kayıtlı sohbet ve $3 sohbet var."],
    ["This browser holds (\\d+) oaths?, (\\d+) saved conversations? and (\\d+) chats?\\. Deleting removes all chats, oaths, bonds, moods, journal, saved items, Forge training, Misread-me fixes and these settings from this browser\\. Download a backup first \\(Saved page\\) if you may want them back\\.", "Bu tarayıcıda $1 yemin, $2 kayıtlı sohbet ve $3 sohbet var. Silmek; bütün sohbetleri, yeminleri, bağları, duyguları, günlüğü, kayıtları, Ocak eğitimini, “Yanlış anladın” düzeltmelerini ve bu ayarları bu tarayıcıdan kaldırır. Geri isteyebileceksen önce bir yedek indir (Kayıtlı sayfası)."],
    ["Council · (.+) · (.+) · (\\d+) messages?", "Divan · $1 · $2 · $3 mesaj"],
    ["(.+) · (.+) · (\\d+) messages?", "$1 · $2 · $3 mesaj"],
    ["(.+) · (\\d+) messages?", "$1 · $2 mesaj"],
    ["Conversation with (.+)", "@1:ins sohbet"],
    ["Council with (.+)", "@1:ins divan"],
    ["Misread messages · (\\d+)", "Yanlış okunan mesajlar · $1"],
    ["read as (.+) →", "şöyle okundu: $1 →"],
    ["no feeling", "duygu yok"], ["no topic", "konu yok"],
    ["Replace your current chat with (.+) with this saved one\\? \\(Save the current one first if you want to keep it\\.\\)", "$1 ile şimdiki sohbetin bu kayıtlı sohbetle değiştirilsin mi? (Saklamak istiyorsan önce şimdikini kaydet.)"],
    ["Restored and merged (\\d+) items?\\.", "$1 öğe geri yüklendi ve birleştirildi."],
    // Mood
    ["Oath: “(.+)” — (kept|broken|pending)\\. (\\d+) journal entr(?:y|ies)\\.", "Yemin: “$1” — %2:status. $3 günlük yazısı."],
    ["Oath: “(.+)” — (kept|broken|pending)\\.", "Yemin: “$1” — %2:status."],
    ["No oath\\. (\\d+) journal entr(?:y|ies)\\.", "Yemin yok. $1 günlük yazısı."],
    ["([\\d-]+), mostly (.+), oath (kept|broken|pending)", "$1, çoğunlukla $2, yemin %3:status"],
    ["([\\d-]+), mostly (.+)", "$1, çoğunlukla $2"],
    ["([\\d-]+), oath (kept|broken|pending)", "$1, yemin %2:status"],
    // Weekly
    ["Once a week, one of them looks back at your last seven days \\((.+)\\): what you felt, the oaths you kept, what you wrote\\. All from this device\\.", "Haftada bir, içlerinden biri son yedi gününe bakar ($1): ne hissettin, hangi yeminleri tuttun, ne yazdın. Hepsi bu cihazdan."],
    ["Feelings this week: (.+)", "Bu haftaki duygular: $1"],
    ["(\\d+) oaths? (?:is|are) still unjudged\\.", "$1 yemin hâlâ yargılanmadı."],
    // Search
    ["(Saved|Chats|Journal) · (\\d+)(?: \\(first 20\\))?", "$1 · $2"],
    ["Chat with (.+)", "@1:ins sohbet"],
    ["Journal · (.+)", "Günlük · $1"],
    ["Nothing found for “(.+)”\\.", "“$1” için bir şey bulunamadı."],
    // last: the catch-alls
    ["(.+) ×(\\d+)", "$1 ×$2"],
  ],

  html: {
    "Lines are written in the spirit of each figure unless marked <b>sourced</b>. Nothing you type leaves your browser. <a href=\"#/about\">How it works</a> · <a href=\"#/settings\">Settings</a>":
      "<b>Kaynaklı</b> diye işaretlenmedikçe satırlar her figürün ruhunda yazılmıştır. Yazdığın hiçbir şey tarayıcından çıkmaz. <a href=\"#/about\">Nasıl çalışır</a> · <a href=\"#/settings\">Ayarlar</a>",
    "On the Oath page press <b>Swear day N</b>, do the task, then mark it <b>kept</b> or <b>broken</b> — honestly. Nobody checks but you.":
      "Yemin sayfasında <b>N. gün için yemin et</b>'e bas, görevi yap, sonra dürüstçe <b>tuttum</b> ya da <b>bozdum</b> diye işaretle. Senden başka kimse denetlemez.",
    "Everything lives only in this browser: your name and goal, oaths and streak, campaigns, how each of them sees you, chats, saved conversations and what you taught in the Forge. Download one backup file here, then open the site on your phone, laptop or the online version and restore it there. Restoring <b>merges</b> — nothing on that device is lost.":
      "Her şey yalnızca bu tarayıcıda yaşar: adın ve hedefin, yeminlerin ve serin, seferler, her birinin seni nasıl gördüğü, sohbetler, kayıtlı sohbetler ve Ocak'ta öğrettiklerin. Buradan bir yedek dosyası indir, sonra siteyi telefonunda, dizüstünde ya da çevrimiçi sürümde aç ve orada geri yükle. Geri yükleme <b>birleştirir</b>; o cihazdaki hiçbir şey kaybolmaz.",
    "When a member misreads you, press <b>✎ Misread me</b> under the answer and say what you meant. From then on, that message (and ones worded almost the same) is read your way in this browser. Download the list to send it in, so the engine learns it for everyone.":
      "Bir üye seni yanlış anlarsa, cevabın altındaki <b>✎ Yanlış anladın</b>'a bas ve ne demek istediğini söyle. Bundan sonra o mesaj (ve neredeyse aynı yazılanlar) bu tarayıcıda senin anlattığın gibi okunur. Listeyi indirip gönderirsen, motor bunu herkes için öğrenir.",
    "Nothing saved yet. In any chat or council, press <b>Save conversation</b>.":
      "Henüz kayıtlı bir şey yok. Herhangi bir sohbette ya da divanda <b>Sohbeti kaydet</b>'e bas.",
  },

  // Turkish case endings after a name, by vowel harmony: dat (-a/-e), acc (-ı/-i/-u/-ü), gen (-ın/-in/-un/-ün), ins (-la/-le);
  // after a final vowel a buffer letter comes first (y or n). Names get an apostrophe.
  suffix(name, kind) {
    const w = String(name).trim(), low = w.toLocaleLowerCase("tr"), vowels = "aıoueiöüâîû";
    const last = [...low].reverse().find((ch) => vowels.includes(ch)) || "e", endsV = vowels.includes(low.slice(-1));
    const back = "aıouâû".includes(last), four = "aıâ".includes(last) ? "ı" : "eiî".includes(last) ? "i" : "ouû".includes(last) ? "u" : "ü";
    const end = { dat: (endsV ? "y" : "") + (back ? "a" : "e"), acc: (endsV ? "y" : "") + four, gen: (endsV ? "n" : "") + four + "n", ins: (endsV ? "y" : "") + (back ? "la" : "le") }[kind];
    return end ? w + "'" + end : w;
  },

  // "How it works", in Türkçe
  about(n, srcd, attr) {
    return `
      <h2 class="section-title">Nasıl çalışır</h2>
      <p class="sub">Bu sitenin ne olduğuna ve ne olmadığına dair kısa ve dürüst bir açıklama.</p>
      <div class="panel about"><div class="label">Yapay zekâ yok, sunucu yok</div>
        <p>Burada hiçbir şey bir sohbet robotu değil. Bir dil modeli de, yazdıklarını gören bir sunucu da yok. Bütün site, tarayıcının açtığı bir dosya klasörüdür; bir kez yüklendikten sonra çevrimdışı da çalışır.</p>
        <p>İçlerinden birine yazdığında, tarayıcındaki küçük bir program mesajındaki <b>duyguyu</b> (yorgun, korkmuş, kaybolmuş…), <b>konuyu</b> (sınav, para, aşk…) ve <b>sorunun türünü</b> (korkuyor musun? Napolyon hakkında ne düşünüyorsun?) okur. Sonra o üyenin dosyasında tam bunun için duran satırları seçer ve onları bir cevapta birleştirir. Anlamı değil, öğretildiği kelimeleri ve ifadeleri anlar; bu yüzden seni yanlış anlayabilir: bir cevabın altındaki <b>✎ Yanlış anladın</b>'a bas, o mesajı bundan sonra senin anlattığın gibi okusun.</p></div>
      <div class="panel about"><div class="label">Üyeler nasıl yazıldı</div>
        <p>${n} üyenin her birinin yaklaşık 250 satırlık, elle yazılmış bir dosyası var: her duygu ve konu için cevaplar, nasıl konuştukları, neye inandıkları, birbirleri hakkında ne düşündükleri ve kendileri hakkında ne söyleyecekleri, ayrıca hayatlarından hikâyeler. Satırlar, kişinin hayatı ve düşüncesi hakkında kayıtlı olanlardan yola çıkarak, İngilizce ve Türkçe olarak <b>onun ruhunda</b> yazıldı. Onların gerçek sözleri değildir, gerçek kişinin sana ne söyleyeceğine dair tahminler de değildir. <b>Kara Kılıç</b> uydurulmuş bir arketiptir, gerçek bir kişi değildir. Sitede gerçek insanların fotoğrafı ya da tasviri yoktur; amblemler özgün simgelerdir.</p></div>
      <div class="panel about"><div class="label">Kaynaklı ve atfedilen</div>
        <p>Her üyenin ayrıca birkaç gerçek sözü var; dosyasında <b>Sözleri</b> başlığı altında gösterilir:</p>
        <ul><li><b>kaynaklı</b> (${srcd} söz): bilinen bir metinde, konuşmada ya da kayıtta bulunur ve kaynağı belirtilir.</li>
        <li><b>atfedilen</b> (${attr} söz): yaygın olarak onlara mal edilir, ama çağdaş bir kaynakta doğrulanmamıştır ya da sözün biçimi tartışmalıdır. Bir söz ancak kaynağı denetlendiğinde kaynaklı diye işaretlenir; şüpheli olanlar atfedilene düşürülür.</li></ul>
        <p>Onlardan okuduğun geri kalan her şey figürün ruhunda yazılmıştır; “derler ki” ya da “rivayete göre” diye anlatılan hikâyeler kayıt değil, efsanedir. Denetimleri kaynaklara dair hafızadan, kitaplara erişmeden yaptım; bu yüzden bir tarihçinin gözü yine de faydalı olur.</p></div>
      <div class="panel about"><div class="label">Her şey cihazında kalır</div>
        <p>Sohbetlerin, yeminlerin, günlüğün, duyguların, adın ve hedefin, her üyenin seni nasıl gördüğü ve Ocak'ta öğrettiğin her şey yalnızca bu tarayıcıda (yerel depolamada) saklanır. Hiçbir şey hiçbir yere gönderilmez; hesap, izleyici ya da reklam yoktur. Öbür yüzü: tarayıcı verilerini temizlemek bunları siler. Bir kopya tutmak ya da başka bir cihaza taşımak için <b>Kayıtlı → Yedek</b>'i, silmek için <b>Ayarlar → Her şeyi sil</b>'i kullan.</p></div>
      <div class="panel about"><div class="label">Bir özen sözü</div>
        <p>Bu bir sesler oyunudur, bir uzmanın tavsiyesi değildir. Bir mesaj tehlikede olabileceğini düşündürürse, site bir karakterin cevabı yerine sade bir destek mesajı ve yardım hatlarıyla cevap verir. Krizdeysen lütfen gerçek bir insanla konuş: Türkiye 112, ABD 988, Birleşik Krallık/İrlanda Samaritans 116 123, başka yerlerde findahelpline.com.</p></div>
      <p><a class="btn ghost small" href="#/">← Salon'a dön</a></p>`;
  },
};
