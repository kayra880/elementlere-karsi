"use strict";
// =====================================================================
//   DİLLER: metinler Türkçe yazılır, ekrana basılırken çevrilir.
//   İngilizce tamdır; öbür dillerde menüler ve temel metinler çevrilidir,
//   eksik kalan metin İngilizce görünür. Sesli konuşma yalnızca Türkçedir.
// =====================================================================
const DILLER = { tr: "Türkçe", en: "English", de: "Deutsch", fr: "Français", es: "Español", pt: "Português", it: "Italiano", nl: "Nederlands", pl: "Polski", ru: "Русский", uk: "Українська", ar: "العربية", fa: "فارسی", hi: "हिन्दी", bn: "বাংলা", id: "Bahasa Indonesia", vi: "Tiếng Việt", zh: "中文", ja: "日本語", ko: "한국어" };

const EN_METIN = `Düşük|Low
Orta|Medium
Yüksek|High
Ateş|Fire
Alev Lordu Pyra|Flame Lord Pyra
Küllerin arasından doğdum. Sen de küle döneceksin.|I was born from the ashes. You will return to them.
Su|Water
Derinlerin Anası Mara|Mara, Mother of the Deep
Okyanus unutmaz. Boğulan her çığlık bende saklı.|The ocean never forgets. I keep every drowned scream.
Toprak|Earth
Dağ Devi Gorm|Gorm the Mountain Giant
Bin yıl uyudum. Beni uyandıran pişman olur.|I slept a thousand years. Whoever wakes me regrets it.
Hava|Air
Kasırga Kraliçesi Vayu|Vayu, Hurricane Queen
Nefesin bana ait. İstediğim an geri alırım.|Your breath is mine. I take it back whenever I like.
Buz|Ice
Ayaz Kralı Frost|Frost King
Zaman bile bende donar. Sıra kalbinde.|Even time freezes in me. Your heart is next.
Yıldırım|Lightning
Yıldırım Efendisi Volt|Volt, Master of Lightning
Gözünü kırptığında çoktan vurulmuş olacaksın.|Blink, and you have already been hit.
Gök Gürültüsü Tanrısı|God of Thunder
Olimpos'un Kralı|King of Olympus
Denizlerin Efendisi|Master of the Seas
Yeraltının Hükümdarı|Ruler of the Underworld
Savaş Tanrısı|God of War
Bilgelik Tanrıçası|Goddess of Wisdom
Güneş ve Sanat Tanrısı|God of Sun and Art
Her Şeyin Babası|The Allfather
Hile Tanrısı|God of Trickery
Ölülerin Rehberi|Guide of the Dead
Güneş Tanrısı|God of the Sun
Fırtına Tanrısı|God of Storms
Yıkım ve Dönüşüm|Destruction and Renewal
Yeraltı Hanı|Khan of the Underworld
Gök Tanrı|The Sky God
Bugün ilk nöbetim. Lütfen çabuk pes et!|It's my first shift today. Please give up quickly!
Ustam bana hiç su içmeyi öğretmemişti...|My master never taught me to drink water...
Bu köprüden kül olmadan geçen olmadı.|Nobody has crossed this bridge without turning to ash.
Köprü senin. Korkuluklar sıcak, dikkat et.|The bridge is yours. Mind the railings, they're hot.
Üç gündür dumanını takip ediyorum.|I've been following your smoke for three days.
Avcıydım... av oldum. Ne tuhaf bir gün.|I was the hunter... now I'm the prey. What a strange day.
Zırhım lavda dövüldü. Sen neyle dövüldün?|My armor was forged in lava. What were you forged in?
Zırhım çatladı ama gururum hâlâ sıcak.|My armor cracked, but my pride is still warm.
Dört adamımı geçtin. Ben beşinci değilim, SONUNCUYUM.|You passed four of my men. I'm not the fifth, I'm the LAST.
O zaman mangalı yakalım.|Then let's light the barbecue.
Ateşim sönüyor... Kıvılcımımı sen taşı, çocuk.|My fire is fading... Carry my spark, child.
Yüzme biliyor musun? Bilmiyorsan kötü oldu.|Can you swim? If not, that's a pity.
Blup... Ben de aslında yüzme bilmiyordum.|Blub... Actually, I couldn't swim either.
Gelgit benden izin alır, sen almadın.|Even the tide asks my permission. You didn't.
Dalga geri çekildi. Ben de çekiliyorum.|The wave pulled back. So will I.
Oklarım ıslak ama keskin.|My arrows are wet, but sharp.
Son okum denize düştü. Balıklar güler artık.|My last arrow fell in the sea. The fish will laugh.
Mercan kapıyı üç yüz yıldır ben tutuyorum.|I've held the coral gate for three hundred years.
Üç yüz yıl... Nihayet oturabileceğim.|Three hundred years... I can finally sit down.
Senin çığlığını da rafa kaldıracağım.|I'll put your scream on the shelf too.
Rafta yer açma, kalmayacağım.|Don't make room, I'm not staying.
Fırtına dindi... Denizi ilk kez bu kadar sessiz duyuyorum.|The storm is over... I've never heard the sea so quiet.
Çamur atmayı seviyorum. Hazır mısın?|I love throwing mud. Ready?
Yüzüm çamura battı. En azından tanıdık.|My face is in the mud. At least it's familiar.
Bu taşların hepsine isim verdim. Ezme!|I named every one of these stones. Don't step on them!
Osman'a iyi bak... O gri olan taş.|Take care of Osman... He's the grey stone.
Ayak sesin iki kilometre öteden belliydi.|I heard your steps from two kilometres away.
Bir daha parmak ucunda gel, ayıp oluyor.|Tiptoe next time, it's only polite.
Kalkanım bir dağdan kesildi.|My shield was cut from a mountain.
Dağdan kesilen kalkan... dağa geri dönüyor.|A shield cut from a mountain... returns to the mountain.
Kahvaltıdan önce kavga etmeyi hiç sevmem.|I hate fighting before breakfast.
Alarmı beş dakika erteleyelim mi?|Shall we snooze the alarm for five minutes?
Tekrar uyuyacağım... Bu kez bin yıl daha. Ses yapma.|Back to sleep... another thousand years. Keep it down.
Uçurtmamı gördün mü? Yok mu? O zaman dövüşelim.|Have you seen my kite? No? Then let's fight.
Uçurtmam... işte orada. Teşekkürler.|My kite... there it is. Thank you.
Rüzgâr adını fısıldadı. Beğenmedim.|The wind whispered your name. I didn't like it.
Rüzgâr şimdi adını bağırıyor. Tamam, güzelmiş.|Now the wind is shouting your name. Fine, it's nice.
Okumu fırtınaya bırakırım, o seni bulur.|I give my arrow to the storm, and it finds you.
Rüzgâr yön değiştirdi. Hiç hesaplamamıştım.|The wind changed. I never planned for that.
Bulutların kapısı kapalı. Ziyaret saati bitti.|The gate of clouds is closed. Visiting hours are over.
Kapı açık kaldı. Cereyan yapacak...|The gate is open. There'll be a draught...
Bir kanat çırpışımla köyler taşınır.|One beat of my wings moves whole villages.
Taşınma işine girsen zengin olurdun.|You'd get rich in the moving business.
Kanatlarım yoruldu. Gökyüzü artık sana emanet.|My wings are tired. The sky is in your care now.
B-b-ben üşümüyorum, sen t-t-titriyorsun!|I-I-I'm not cold, y-y-you're shivering!
İtiraf ediyorum... çok üşüyordum.|I confess... I was freezing.
Buzun altında kimler var, bilmek istemezsin.|You don't want to know who's under the ice.
Buz çatladı. İçerisi düşündüğümden aydınlıkmış.|The ice cracked. It's brighter inside than I thought.
Kar izini örter. Kimse seni bulamaz.|Snow covers your tracks. Nobody will find you.
Kendi izimi kaybettim... Kış ne kadar uzunmuş.|I lost my own trail... What a long winter.
Buzdan duvarım hiç erimedi.|My wall of ice has never melted.
Eriyorum. Garip, hoşuma gitti.|I'm melting. Strange, I like it.
Tacım kırağıdan, sabrım buzuldan.|My crown is frost, my patience is a glacier.
Bir battaniye ister misin?|Would you like a blanket?
Battaniye teklifin... hâlâ geçerli mi?|That blanket... is the offer still open?
Saçım hep böyle, sorma!|My hair is always like this, don't ask!
Pilim bitti. Gerçekten.|My battery is dead. Really.
Bu telin üstünden geçen çarpılır.|Cross this wire and you'll get a shock.
Sigortam attı. Ustayı çağırın.|I blew a fuse. Call an electrician.
Şimşekten kaçılmaz, sadece sayılır: bir, iki...|You can't run from lightning, only count: one, two...
...üç. Sen benden önce saydın.|...three. You counted faster than me.
Fırtınanın kapısını ben tutarım. Zil de çalışmıyor.|I guard the storm's gate. The bell doesn't work either.
Buyur geç. Zil artık çalışıyor, duyuyor musun?|Go on in. The bell works now, can you hear it?
Beş efendi düştü. Hepsinin gücü bende toplandı!|Five masters fell. All their power is mine!
Fişini çekmeye geldim.|I came to pull your plug.
Işıklar sönüyor... Yukarıda biri seni izliyor. Dikkat et.|The lights go out... Someone above is watching you. Be careful.
Mjölnir bugün keyifli. Senin için kötü haber.|Mjölnir is in a good mood today. Bad news for you.
Seni bir yerden tanıyorum.|I know you from somewhere.
Dostluk başka, arena başka!|Friendship is one thing, the arena another!
HA! Asgard'da bu gece senin şerefine içilecek!|HA! Tonight Asgard drinks in your honor!
Olimpos'a merdivenle çıkan ilk kişisin.|You're the first to climb Olympus by the stairs.
Asansör bozuktu.|The lift was broken.
Aşağıyı yıldırımla ineceksin!|You'll go down by lightning!
Tahtımı ısıtmayı bırak da sakalımı topla, oğlum.|Stop warming my throne and pick up my beard, kid.
Üç dişli mızrağım, bir de sabrım var. Sabrım bitti.|I have a trident and patience. The patience ran out.
Mızrağı da bitirelim.|Let's run out of trident too.
Yedi deniz üstüne gelsin!|May the seven seas fall upon you!
Denizler sana yol verecek. Sadece... çöp atma.|The seas will let you pass. Just... don't litter.
Herkes sonunda bana gelir. Sen erken geldin.|Everyone comes to me in the end. You're early.
Randevum yoktu, haklısın.|True, I had no appointment.
Kerberos, misafirimiz var!|Cerberus, we have a guest!
İlk kez biri kapımdan geri dönüyor. Köpeğim seni sevdi.|Nobody ever left my gate before. My dog likes you.
SAVAŞ! Sonunda biri kapıyı tekmeyle açtı!|WAR! Finally someone kicked the door open!
Kapı açıktı aslında.|The door was open, actually.
Fark etmez! SALDIR!|Doesn't matter! ATTACK!
Bin savaş kazandım. En güzeli kaybettiğim buymuş.|I won a thousand wars. The best one was the one I lost.
Yedi hamle sonra yenileceksin. Hesapladım.|You'll lose in seven moves. I calculated it.
Sekizinci hamleyi de hesapladın mı?|Did you calculate the eighth move?
...Bu soru planda yoktu.|...That question wasn't in the plan.
Hesap hatası bende. Bugün öğretmen sensin.|The mistake is mine. Today you are the teacher.
Önce bir şarkı, sonra bir güneş patlaması.|First a song, then a solar flare.
Şarkıyı geçebilir miyiz?|Can we skip the song?
Sanata saygısızlık! Güneş çarpsın!|No respect for art! May the sun strike you!
Lirimin teli koptu... Yine de güzel bir final oldu.|My lyre lost a string... Still, a lovely finale.
Bir gözümü bilgelik için verdim. Seni o gözle gördüm.|I gave an eye for wisdom. With that eye I saw you.
Peki sonunu da gördün mü?|Did you see the ending too?
Gördüm. Yine de dövüşeceğim.|I did. I will fight anyway.
Kuzgunlarım bunu dokuz dünyaya anlatacak. Ben zaten biliyordum.|My ravens will tell nine worlds. I already knew.
Ben aslında burada değilim. Ya da öyleyim.|I'm not really here. Or am I?
Hangisi gerçek?|Which one is real?
Vurduğun olmayan!|The one you didn't hit!
Yenilmiş gibi yapıyorum... Tamam, yapmıyorum. Acıdı.|I'm pretending to lose... Fine, I'm not. That hurt.
Kalbini tüyle tartacağım.|I will weigh your heart against a feather.
Kahvaltıyı fazla kaçırdım, sayılır mı?|I had a big breakfast, does that count?
Terazi şaka anlamaz, ölümlü.|The scales don't get jokes, mortal.
Terazi dengede. Kalbin tüyden hafif çıktı. Geç.|The scales are even. Your heart is lighter. Pass.
Ben doğmazsam sabah olmaz!|If I don't rise, there is no morning!
O zaman öğleye kadar bitirelim.|Then let's finish by noon.
Gözüm üstünde. İkisi birden.|My eye is on you. Both of them.
Gün batıyor... Merak etme, yarın yine doğarım.|The sun sets... Don't worry, I'll rise again tomorrow.
Sekiz başlı ejderi kestim. Sen tek başlısın.|I slew the eight-headed dragon. You have one head.
Tek ama dolu.|One, but it's full.
Fırtına, kılıcım ol!|Storm, be my sword!
Kılıcımı kınına soktum. Rüzgâr sana boyun eğdi.|I sheathed my sword. The wind bows to you.
Dans başlayınca evren susar.|When the dance begins, the universe falls silent.
Ben pek dans bilmem.|I'm not much of a dancer.
O zaman son figürünü öğreneceksin.|Then you'll learn your final step.
Her yıkım bir başlangıçtır. Bu dansı sen yönettin.|Every end is a beginning. You led this dance.
Dokuz kat yerin altından geldim, güneş gözümü alıyor.|I came from nine floors below, the sun is blinding.
Perdeyi çekelim mi?|Shall I close the curtain?
Karanlığı ben getirdim, sağ ol.|Thanks, I brought my own darkness.
Dokuz kat aşağı ineceğim... Merdivenler yine beni bekler.|Nine floors down again... The stairs await me.
Gök benim otağım, yıldızlar çadırımın çivisi.|The sky is my tent, the stars are its nails.
Misafir kabul ediyor musun?|Do you take guests?
Önce yiğitliğini göster, sonra kımız içeriz.|Show your courage first, then we drink kumis.
Kut artık sende. Gök, adını yıldızlarla yazacak.|The blessing is yours. The sky will write your name in stars.
Seni ben yazdım. Sonunu da ben yazacağım.|I wrote you. I will write your ending too.
Kalemi bırakma vakti geldi.|It's time to put down the pen.
Son sayfaya hoş geldin.|Welcome to the last page.
Kalemim düştü... Al onu. Bundan sonrasını sen yaz.|I dropped my pen... Take it. You write the rest.
Altımız birden... ve yine de yetmedi. Elementler sana selam duruyor.|All six of us... and still not enough. The elements salute you.
Eğil|Crouch
Ctrl  (ya da C)|Ctrl  (or C)
Boyun yarıya iner, yüksek mermiler üstünden geçer.|You become half as tall, high shots fly over you.
Kayma|Slide
koşarken Ctrl|Ctrl while running
Yerde hızla kayarsın, mermilerin altından geç.|Slide fast along the ground, under the shots.
Ters Takla|Backflip
havada Boşluk|Space in the air
İkinci zıplama: havada ters takla atarsın.|Second jump: a backflip in mid-air.
Duvar Zıplaması|Wall Jump
duvarda Boşluk|Space on a wall
Kenardaki duvardan takla atarak geri fırlarsın.|Flip back off the side wall.
Duvarda Kayma|Wall Slide
duvara doğru yürü|walk into the wall
Düşerken duvara tutunup yavaşça inersin.|Hold the wall and slide down slowly.
Süper Zıplama|Super Jump
Ctrl basılı + Boşluk|hold Ctrl + Space
Biraz çök, sonra çok daha yükseğe sıçra.|Crouch a little, then leap much higher.
Geri Takla|Back Handspring
Ctrl + geri yön + Boşluk|Ctrl + back + Space
Geriye takla: kısa süre hiçbir şey değmez.|Flip backwards: untouchable for a moment.
Yuvarlanma|Roll
Yerde yuvarlanır, mermilerin içinden geçersin.|Roll on the ground, right through shots.
Kozmik Bitiriş|Cosmic Finish
Dev patlama. En güçlü kombo!|Huge explosion. The strongest combo!
Ejder Kükremesi|Dragon Roar
Önüne ateş yelpazesi püskürtür.|Breathes a fan of fire ahead.
Işık Yumruğu|Light Punch
Her şeyi delip geçen ışık dalgası.|A wave of light that pierces everything.
Kasırga Tekmesi|Hurricane Kick
Dönerek ilerler, dört kez vurur.|Spins forward, hits four times.
Yıldız Yağmuru|Star Rain
Hedefi kovalayan beş yıldız.|Five stars that chase the target.
Üçlü Yumruk|Triple Punch
Üçüncü yumruk düşmanı iter.|The third punch pushes the enemy.
Dönen Tekme|Spinning Kick
Etrafına vurur, yakın mermileri siler.|Hits all around, clears nearby shots.
Aparkat|Uppercut
Aşağıdan yukarı; seni de havaya kaldırır.|From below; lifts you up too.
Yer Sarsan|Ground Shaker
Yeri titretir, iki yana şok dalgası.|Shakes the ground, shockwaves both ways.
Yumruk Fırtınası|Punch Storm
Göz açtırmayan altı hızlı yumruk.|Six relentless fast punches.
Hava Üçlüsü|Air Trio
Havada asılı kalıp üç kez vurur.|Hangs in the air and hits three times.
Hava Değirmeni|Air Mill
Havada dönerek çevreye vurur.|Spins in the air hitting all around.
Yükselen Yumruk|Rising Punch
Ctrl basılı|Ctrl held
Çömeldiğin yerden göğe yumruk.|From a crouch, a punch to the sky.
Süpürme|Sweep
Yerdeki kutuları ve alçak mermileri süpürür.|Sweeps crates and low shots.
Kayan Kesik|Sliding Slash
Kayarken enerji kesiği.|An energy slash while sliding.
Kayan Çelme|Sliding Trip
Vurur ve seni takla ile havaya atar.|Hits and flips you into the air.
Omuz Darbesi|Shoulder Charge
yuvarlanırken|while rolling
Yuvarlanmadan güçlü omuz.|A strong shoulder out of a roll.
Şimşek Yumruk|Lightning Punch
Shift ardından|after Shift
Sıyrılırken çakan yumruk.|A flashing punch from a dodge.
Gölge Geçişi|Shadow Step
Bossun arkasına ışınlanıp tekmeler.|Teleports behind the boss and kicks.
Takla Yıldızları|Flip Stars
takla atarken|during a flip
Taklanın içinden üç yıldız.|Three stars out of the flip.
Salto Tekmesi|Somersault Kick
Taklanın hızıyla topuk darbesi.|A heel strike with the flip's speed.
Duvar Dalgası|Wall Wave
duvar zıplaması ardından|after a wall jump
Duvardan sekip dev dalga atar.|Bounces off the wall with a giant wave.
Duvar Roketi|Wall Rocket
İmlece doğru roket gibi uçar.|Flies at the cursor like a rocket.
Göktaşı Dalışı|Meteor Dive
havada S basılı|hold S in the air
Yere çakılır, patlama yapar.|Slams the ground and explodes.
havada|in the air
kayarken|while sliding
Yaratıcı Kayra|Creator Kayra
Her Şeyi Yazan|Writer of Everything
Saçın güzelmiş. Yazık olacak.|Nice hair. What a shame.
Kahvemi yarım bıraktırdın.|You interrupted my coffee.
Yine mi bir kahraman?|Another hero?
Bugün hiç havamda değilim.|I'm not in the mood today.
O kostümü nereden aldın?|Where did you buy that costume?
Annen burada olduğunu biliyor mu?|Does your mother know you're here?
Seni rüyamda görmüştüm.|I saw you in a dream.
Kaçmak için son şansın.|Your last chance to run.
Ben ısınmadım bile.|I haven't even warmed up.
Sessizlik... sonra fırtına.|Silence... then the storm.
Geçen kahraman da öyle demişti.|That's what the last hero said.
Tuşlara hızlı bas, lazım olacak.|Press those keys fast, you'll need it.
Bu sahne benim!|This stage is mine!
Hmm. Daha uzun sanıyordum.|Hmm. I expected someone taller.
Kuralları ben koyarım.|I make the rules.
Öğle arasıydı ama neyse.|It was my lunch break, but fine.
Cesaretine bir puan.|One point for courage.
Gözlerini kırpma.|Don't blink.
Müziği duyuyor musun? Güzel, değil mi?|Hear the music? Nice, isn't it?
Dostlarım senden bahsetti.|My friends told me about you.
Kaybedersen ağlamak yok.|No crying if you lose.
Hazır ol. Ya da olma.|Be ready. Or don't.
Bu iş uzayacak gibi.|This may take a while.
Yıldız Büyücüsü|Star Mage
Yıldızlar bugün benden yana.|The stars are on my side today.
Gece Bekçisi|Night Watcher
Gece uyumaz. Ben de.|The night doesn't sleep. Neither do I.
Kızıl Şimşek|Red Lightning
Sen göz kırpana kadar biter.|It'll be over before you blink.
Demir Muhafız|Iron Guard
Buradan kimse geçemez.|Nobody gets past here.
Gök Kanat|Sky Wing
Yukarıdan her şey küçük görünür.|Everything looks small from above.
Orman Okçusu|Forest Archer
Okum hedefini bilir.|My arrow knows its target.
Buz Prensi|Ice Prince
Sakin ol. Ya da donarsın.|Stay cool. Or freeze.
Lav Savaşçısı|Lava Warrior
Ortalık biraz ısınacak!|Things are about to heat up!
Mor Kahin|Purple Oracle
Sonunu çoktan gördüm.|I have already seen your end.
Altın Şövalye|Golden Knight
Onurum için!|For my honor!
Siber Ninja|Cyber Ninja
Hedef kilitlendi.|Target locked.
Deniz Muhafızı|Sea Guardian
Dalgalar arkamda.|The waves are behind me.
Kedi Çevik|Swift Cat
Dokuz canım var, ya senin?|I have nine lives, and you?
Güneş Kızı|Sun Girl
Gölgeler çekilsin!|Shadows, begone!
Kuantum|Quantum
Aynı anda her yerdeyim.|I'm everywhere at once.
Kaya Dev|Rock Giant
Kaya yerinden oynamaz.|A rock does not move.
Pembe Kasırga|Pink Hurricane
Tutunacak bir şey bul!|Find something to hold on to!
Uzay Kaşifi|Space Explorer
Yeni bir dünya, eski dertler.|A new world, old troubles.
Ejder Ruhu|Dragon Spirit
İçimdeki ejder uyandı.|The dragon inside me has awakened.
Kozmik Kral|Cosmic King
Evren benim tahtım.|The universe is my throne.
İlahi Savaşçı|Divine Warrior
Işık benimle yürüyor.|The light walks with me.
Tanrıların Tanrısı|God of Gods
Diz çökme sırası sizde.|Your turn to kneel.
Kayra'nın Mirası|Kayra's Legacy
Bu hikayeyi artık ben yazıyorum.|I write this story now.
Kadim Savaşçı|Ancient Warrior
Bir daha kimse karanlıkta kalmayacak.|No one will be left in the dark again.
Yıldız Şifası|Star Healing
canını yeniler|restores health
Gece Kalkanı|Night Shield
5 sn dokunulmazlık|5 s invulnerable
Şimşek Temizliği|Lightning Sweep
tüm mermileri siler|clears all shots
Demir Yumruk|Iron Fist
tüm düşmanlara ağır darbe|heavy blow to all enemies
Fırtına Kanadı|Storm Wing
düşmanları 4 sn sersemletir|stuns enemies for 4 s
Gölge Adımı|Shadow Dash
imlece ışınlanır|teleports to the cursor
Buz Öfkesi|Ice Rage
6 sn 2 kat hasar|double damage for 6 s
Lav Coşkusu|Lava Fever
6 sn çok güçlü, hızlı ateş|6 s of strong rapid fire
Kahin Yelpazesi|Oracle Fan
imlece 24 mermilik yelpaze|a fan of 24 shots
Kutsal Güdüm|Holy Guidance
hedef bulan mermiler|homing shots
Ok Yağmuru|Arrow Rain
imlecin üstüne ok yağar|arrows rain on the cursor
Ağır Zaman|Heavy Time
mermiler 6 sn yavaşlar|slows shots for 6 s
Dokuz Can|Nine Lives
6 sn vurdukça iyileşir|heal by hitting for 6 s
Güneş Aynası|Sun Mirror
mermileri geri yollar|reflects shots
Kuantum Halkası|Quantum Ring
her yöne 36 mermi|36 shots in all directions
Taş Kardeşler|Stone Brothers
8 sn iki yardımcı|two helpers for 8 s
Kasırga Küresi|Hurricane Orb
imlece dev delici küre|giant piercing orb
Zaman Donması|Time Freeze
mermiler 4 sn durur|stops shots for 4 s
Ejder Deliği|Dragon Hole
imleçte kara delik|black hole at the cursor
Kozmik Hüküm|Cosmic Verdict
hasar + şifa + temizlik|damage + healing + sweep
İlahi Işık|Divine Light
şifa + temizlik + ağır darbe|healing + sweep + heavy blow
Panteon|Pantheon
tüm tanrıların gücü|power of all the gods
Yaradılış|Creation
her şeyi siler|erases everything
Kardeşlik Çağrısı|Call of Kinship
kurtardığın savaşçılar yardıma koşar|the warriors you saved come to help
Ateş Topu|Fireball
İmlece uçar ve patlar.|Flies to the cursor and explodes.
Buz Mızrağı|Ice Spear
İmleç yönüne delip geçen 3 mızrak.|3 piercing spears.
Kasırga|Hurricane
Hortum farenin peşinden gider.|A tornado follows your mouse.
Gök Gürültüsü|Thunder
İmlece art arda yıldırım düşer.|Repeated lightning at the cursor.
Meteor Yağmuru|Meteor Shower
İmlecin olduğu yere meteor yağar.|Meteors rain on the cursor.
Zehir Sisi|Poison Mist
Fareni izleyen zehirli bulut.|A toxic cloud that follows the mouse.
Kara Delik|Black Hole
Mermileri yutar, düşmanı ezer.|Swallows shots, crushes enemies.
Kristal Kalkan Patlaması|Crystal Shield Burst
İmleçte kristal patlar, sana kalkan verir.|Crystals burst and give you a shield.
Ejder Nefesi|Dragon Breath
Fareyle yönlendirdiğin alev.|Flames you steer with the mouse.
Işık Kılıcı|Sword of Light
İmlece 3 ışık kesiği.|3 slashes of light.
Deprem|Earthquake
İmlece doğru kayalar fışkırır.|Rocks burst toward the cursor.
Hayalet Okları|Ghost Arrows
Fareye kıvrılan hayalet oklar.|Ghost arrows that curve to the mouse.
Plazma Halkası|Plasma Ring
İmleçten büyüyen plazma halkası.|A growing plasma ring.
Ay Kesiği|Moon Slash
İmlece dev hilal.|A giant crescent.
Güneş Patlaması|Solar Flare
İmleçte güneş toplanıp patlar.|A sun gathers and explodes.
Zaman Kırığı|Time Fracture
Mermileri dondurur, zamanı kırar.|Freezes shots, breaks time.
Yıldız Zinciri|Star Chain
İmleçten düşmanlara sıçrar.|Leaps between enemies.
Boşluk Çivisi|Void Spike
Çiviler her yandan imlece saplanır.|Spikes strike from all sides.
Anka Kuşu|Phoenix
Anka, fareni takip ederek yakar.|A phoenix follows the mouse and burns.
Galaksi Girdabı|Galaxy Vortex
İmleçte dönen galaksi.|A spinning galaxy.
Kıyamet Işını|Doomsday Beam
Fareyle gezdirdiğin ışın.|A beam you move with the mouse.
Büyük Patlama|Big Bang
İmleçte dev patlama.|A giant explosion.
Yıldırım Kafesi|Lightning Cage
İmleçte elektrik kafesi.|A cage of electricity.
Kan Ayı|Blood Moon
Kızıl ay imlecin üstüne düşer.|A red moon falls on the cursor.
Elmas Fırtınası|Diamond Storm
İmlece elmas yağmuru.|A hail of diamonds.
Ruh Patlaması|Soul Burst
İmleçten ruhlar fışkırır.|Souls burst out.
Neon Kırbaç|Neon Whip
Fareyle savurduğun kırbaç.|A whip you swing with the mouse.
Volkan Öfkesi|Volcano's Fury
İmlecin altından volkan patlar.|A volcano erupts under the cursor.
Kutup Işığı|Aurora
Fareni izleyen ışık perdesi.|A curtain of light follows the mouse.
Atom Çekirdeği|Atomic Core
İmlece gidip nükleer patlar.|Flies out and goes nuclear.
Gölge Klonları|Shadow Clones
Klonların imlece ateş açar.|Your clones open fire.
Titan Yumruğu|Titan Fist
Dev yumruk imlece iner.|A giant fist comes down.
Süper Nova|Supernova
İmleçte yıldız patlaması.|A star explodes.
Kader Zinciri|Chain of Fate
Altın zincirler düşmanı bağlar.|Golden chains bind enemies.
Sonsuzluk Mührü|Seal of Infinity
Fareni izleyen mühür.|A seal that follows the mouse.
Evren Kesiği|Universe Slash
İmlece doğru ekranı ikiye böler.|Cuts the world in two.
Yaratılış Işığı|Light of Creation
Gökten inen sütun fareni izler.|A pillar from the sky follows you.
Yokluk|Nothingness
İmleçteki her şey silinir.|Everything there is erased.
Zamanın Sonu|End of Time
Saat durur, zaman çöker.|The clock stops, time collapses.
Fareyle yönettiğin son ışın.|The final beam, steered by you.
Yaratıcının Nefesi|Breath of the Creator
Kayra'nın gücü, imlece akar.|Kayra's power flows to the cursor.
Cadının Laneti|The Witch's Curse
GİZLİ: cadının kendi büyüsü, bu kez senin elinde.|SECRET: the witch's own spell, now in your hands.
# bölüm geç|clear # chapters
# düşman yen|defeat # enemies
# büyük boss yen|defeat # big bosses
# kez öl|die # times
# ulti kullan|use # ultimates
# Extrem'i bitir|beat Extreme
# Tanrı modunu yen|beat God Mode
# iyi sonu aç|unlock the good ending
# cadıyı yen|defeat the witch
Kolay|Easy
Zor|Hard
Kalk, savaşçı! Hikayen burada bitmiyor.|Rise, warrior! Your story doesn't end here.
Ben Thor, gök gürültüsünün efendisiyim.|I am Thor, master of thunder.
Sana bir şans daha veriyorum.|I give you one more chance.
Bu bölüm boyunca vuruşların 5 KAT güçlü!|Your hits are 5 TIMES stronger this chapter!
Can|Health
Bomba!|Bomb!
YETENEKLER HAZIR|ABILITIES READY
2 KAT HASAR|DOUBLE DAMAGE
HIZLANDIN|SPEED UP
+# TECRÜBE|+# XP
YAZGI|FATE
# VURUŞ!|# HITS!
VURUŞ|HITS
ÖFKELENDİ!|ENRAGED!
Kayra hikayeyi sildi. Her şey baştan... o kahraman bir daha dönmeyecek.|Kayra erased the story. All begins again... that hero will never return.
Merhaba. Ben Yaratıcı Kayra. Seni bekliyordum.|Hello. I am Creator Kayra. I was expecting you.
Otuz savaş, altı element... Her adımını izledim.|Thirty battles, six elements... I watched every step.
Onları ben yarattım. Seni de.|I created them. And you.
Şimdi sana iki seçenek sunacağım.|Now I offer you two choices.
Ya YOK EDİCİLİK gücünü alırsın...|Either you take the power of DESTRUCTION...
...ya da yok olursun, her şey biter ve oyun baştan başlar.|...or you vanish, everything ends and the game restarts.
İLAHİ SAVAŞÇI açıldı!|DIVINE WARRIOR unlocked!
TANRILARIN TANRISI açıldı!|GOD OF GODS unlocked!
Herkes özgür. İYİ SON! Kayra'nın Mirası, yeni yetenek ve YARATICI MODU açıldı.|Everyone is free. GOOD ENDING! Kayra's Legacy, a new ability and CREATOR MODE unlocked.
Sv #|Lv #
Seviye #|Level #
CAN  #|HP  #
ALTI ELEMENT EFENDİSİ|SIX ELEMENT MASTERS
Bölüm #|Chapter #
BÖLÜM #|CHAPTER #
TANRI #/#|GOD #/#
EXTREM|EXTREME
SON SAVAŞ|FINAL BATTLE
YARATICI|CREATOR
THOR'UN GÜCÜ: #x HASAR|POWER OF THOR: #x DAMAGE
boş|empty
HAZIR|READY
# sn|# s
ULTİ|ULTIMATE
Ulti|Ultimate
Kutuları kır: can, güç ya da BOMBA!|Break crates: health, power or a BOMB!
yürü|walk
zıpla|jump
zıpla (basılı tut: uç)|jump (hold: fly)
platformdan in|drop from platform
eğil|crouch
sıyrıl|dodge
yumruk|punch
tekme|kick
ateş|fire
güç|power
Sağ tık: yürü (yukarısına tıkla: zıpla)|Right click: walk (click above: jump)
Sol tık: ateş|Left click: fire
Tekerlek: yetenek seç|Wheel: pick ability
Orta tık: kullan|Middle click: use
Altı efendinin hepsi burada. Kaçacak yerin yok!|All six masters are here. Nowhere to run!
Kahraman|Hero
DÜŞMAN|ENEMY
BÜYÜK BOSS|BIG BOSS
TANRI|GOD
SON|THE END
EFENDİLER|THE MASTERS
Hepsi birden!|All at once!
Sen|You
Tık / Enter: ilerle      ESC / Boşluk: sahneyi geç|Click / Enter: next      ESC / Space: skip scene
ilerle|next
Z / ENTER / TIK|Z / ENTER / CLICK
Artık hepsinin ruhu bende.|Now all their souls are mine.
Kimse kalmayacak.|No one will remain.
Sen. Evet, ekranın başındaki.|You. Yes, you at the screen.
Beni buraya kadar sen getirdin.|You brought me here.
Artık oynanacak bir şey kalmadı.|There is nothing left to play.
Hoşça kal.|Goodbye.
+# CAN|+# HP
Zafer!|Victory!
İLERİ|FORWARD
Kapıya yürü|Walk to the gate
Bölüm # kapısına yürü|Walk to the gate of Chapter #
4. yuva yalnızca ULTİ içindir|Slot 4 is for ULTIMATES only
ULTİ sadece 4. yuvaya girer|ULTIMATES go in slot 4 only
YETENEKLERİNİ SEÇ|CHOOSE YOUR ABILITIES
NORMAL YETENEKLER  (1|NORMAL ABILITIES  (1
ULTİ YETENEKLER  (4)|ULTIMATE ABILITIES  (4)
iyi son|good ending
İyi son|Good ending
GİZLİ|SECRET
Sürükleyip yuvaya bırak (ya da tıkla)|Drag to a slot (or click)
Sağ tık: yuvayı boşalt|Right click: clear slot
YUVA|SLOT
SAVAŞ KLİBİ|BATTLE CLIP
ULTİ YETENEK|ULTIMATE ABILITY
NORMAL YETENEK|NORMAL ABILITY
Hasar|Damage
Bekleme|Cooldown
Tüm yetenekler farenin gösterdiği yere gider.|All abilities go where you aim.
Bu yetenek henüz kilitli|This ability is still locked
Savaş!|Fight!
KAYDET|SAVE
Geri|Back
Ana Menü|Main Menu
ELEMENTLERE KARŞI|AGAINST THE ELEMENTS
Devam et|Continue
Yeni hikâye başlat|Start a new story
Oyna|Play
Karakterler|Characters
Yetenekler|Abilities
Grafik|Graphics
Ayarlar|Settings
Kontroller|Controls
Nasıl Oynanır|How to Play
İstatistikler|Statistics
Çıkış|Exit
Kontrol: Klavye + Fare|Input: Keyboard + Mouse
Kontrol: Sadece Fare|Input: Mouse only
Kontrol: Klavye + Fare + Oyun kolu|Input: Keyboard + Mouse + Gamepad
Kontrol: Sadece Fare + Oyun kolu|Input: Mouse only + Gamepad
F#: tam ekran|F#: full screen
KOMBOLAR ve HAREKETLER|COMBOS and MOVES
Hareketler|Moves
Yerde|Ground
Havada|Air
Özel durumlar|Special
KLAVYE + FARE  /  OYUN KOLU|KEYBOARD + MOUSE  /  GAMEPAD
zıpla (kanatlılar: basılı tut, uç)|jump (winged heroes: hold to fly)
nişan al, ateş et|aim and fire
yetenek kullan (sonuncusu ulti)|use abilities (last one is the ultimate)
karakter gücü|character power
eğil, kay  /  sıyrıl|crouch, slide  /  dodge
yumruk / tekme (kombolara bak!)|punch / kick (see combos!)
yumruk/tekme|punch/kick
SADECE FARE|MOUSE ONLY
Sağ tık|Right click
oraya yürü (basılı tut: takip)|walk there (hold: follow)
Yukarıya sağ tık|Right click above
zıpla (kanatlılar uçar)|jump (winged heroes fly)
Sol tık basılı|Hold left click
imlece ateş et|fire at the cursor
Tekerlek|Wheel
yetenek / güç seç|pick ability / power
Orta tık|Middle click
orta tık|middle click
seçileni kullan|use the selected one
Alttaki kutu|Box below
tıkla: onu seç|click: select it
Üstteki düğme|Button above
BOŞLUK|SPACE
nişan|aim
SOL: ateş|LEFT: fire
SAĞ: yürü|RIGHT: walk
TEKERLEK: seç|WHEEL: pick
ORTA TIK: kullan|MIDDLE: use
Klavyeye hiç gerek yok|No keyboard needed
SEÇİLİ|SELECTED
Seçmek için tıkla|Click to select
TUŞ ATAMA ve OYUN KOLU|KEY BINDINGS and GAMEPAD
Tuş atama|Key bindings
3. şahıs|Third person
1. şahıs|First person
Klavye / fare|Keyboard / mouse
Oyun kolu|Gamepad
OYUN KOLU  (bağlı)|GAMEPAD  (connected)
Kolda bir düğmeye bas|Press a gamepad button
Esc: vazgeç|Esc: cancel
Delete: boşalt|Delete: clear
Oyun kolu bağlı değil: kolu tak ve bir düğmesine bas|No gamepad: plug one in and press a button
Yeni tuşa ya da fare düğmesine bas|Press the new key or mouse button
Varsayılana dön|Reset to default
Kol titreşimi: Açık|Vibration: On
Kol titreşimi: Kapalı|Vibration: Off
Aynı tuşu seçersen yer değiştirirler.|Choosing a used key swaps them.
Müzik sesi|Music volume
Efekt sesi|Effects volume
Konuşma sesi|Voice volume
Açık|On
Kapalı|Off
Tam ekran (F11)|Full screen (F11)
Ekran sarsıntısı|Screen shake
Hasar sayıları|Damage numbers
Giriş sahneleri|Cutscenes
Hitbox göster|Show hitboxes
1. şahıs fare hızı|First-person mouse speed
Emin misin? Evet, sil|Are you sure? Yes, erase
İlerlemeyi sıfırla|Reset progress
Kaydı dosyaya indir|Export save file
Kayıt indirildi: karsi_kayit.json|Save exported: karsi_kayit.json
Dosyadan kayıt yükle|Import save file
Bu dosya bir oyun kaydı değil.|This file is not a save.
Kayıt yüklendi.|Save loaded.
Amaç|Goal
Altı elementin efendilerini yen, tanrılara meydan oku, Yaratıcı Kayra'ya ulaş.|Defeat the masters of six elements, challenge the gods, reach Creator Kayra.
Zıpla|Jump
Boşluk ile zıpla, platformlara çık, S ile in. Kanatlı karakterler Boşluk basılıyken uçar.|Space to jump on platforms, S to drop. Winged heroes fly while Space is held.
Ctrl eğil ve kay, Shift sıyrıl, havada ya da duvarda Boşluk: ters takla. Hasar alınca koruma YOK!|Ctrl crouch and slide, Shift dodge, Space in air or on wall: flip. NO protection after damage!
Kombolar|Combos
Yetenek|Ability
3 normal + 1 ulti seç. Hepsi nişan aldığın yere gider.|Pick 3 normal + 1 ultimate. All go where you aim.
Güç|Power
Her karakterin kendine özel bir gücü vardır.|Every character has a unique power.
Uyarılar|Warnings
Kırmızı çizgi, daire ya da şerit: kaç! Alçak lazerin üstünden zıpla, yükseğinde yerde kal.|Red line, circle or strip: move! Jump low lasers, stay down for high ones.
Bosslar|Bosses
Canı yarıya inen boss ÖFKELENİR ve hızlanır.|At half health a boss becomes ENRAGED and faster.
Kutular|Crates
Ateş edip kır: can, 2 kat hasar, hız, hazır yetenek ya da BOMBA çıkar (bosslara da vurur).|Shoot them: health, double damage, speed, ready abilities or a BOMB (hits bosses too).
İlerleme|Progress
Boss yere yıkılınca yol açılır: ileri yürü, ışıklı kapıdan geç, yeni bölüm başlar.|When the boss falls the way opens: walk through the bright gate to the next chapter.
Seviye|Level
Kazandıkça karakterin seviye atlar: daha çok can ve hasar.|Your character levels up as you win: more health and damage.
Kolay mod|Easy mode
Kolay zorlukta bir kereliğine gökyüzünden yardım gelebilir...|On Easy, help may come from the sky, once...
Geçilen bölüm|Chapters cleared
Yenilen düşman|Enemies defeated
Yenilen büyük boss|Big bosses defeated
Kullanılan ulti|Ultimates used
Ölüm sayısı|Deaths
Açık karakter|Characters unlocked
Sıradaki tanrı|Next god
En yüksek seviye|Highest level
Açıldı|Unlocked
Henüz değil|Not yet
Seçimini yap.|Make your choice.
1) YOK EDİCİLİK GÜCÜNÜ AL|1) TAKE THE POWER OF DESTRUCTION
2) REDDET VE SAVAŞ|2) REFUSE AND FIGHT
DURAKLATILDI|PAUSED
DEVAM|RESUME
Yeniden Başla|Restart
Karakter / yetenek değiştir|Change character / abilities
MOD SEÇ|CHOOSE MODE
HİKAYE|STORY
30 bölüm, 6 element|30 chapters, 6 elements
6 efendi aynı anda|6 masters at once
Tanrı modu|God mode
15 tanrı arka arkaya|15 gods in a row
rakibini ve haritanı seç|choose rival and map
Yaratıcı modu|Creator mode
her şey açık|everything unlocked
Zorluk|Difficulty
Bakış açısı ve zorluk bu hikâye bitene kadar değiştirilemez.|View and difficulty are locked until this story ends.
düşman canı %#|enemy health #%
hasarı %#|damage #%
saldırı hızı %#|attack speed #%
hikâye bitene kadar kilitli|locked until the story ends
Kilitli: önceki bölümü geç|Locked: clear the previous chapter
KARAKTERİNİ SEÇ|CHOOSE YOUR CHARACTER
YASAK|BANNED
Hız %#|Speed #%
Atış gücü #|Fire power #
Zırh %#|Armor #%
HARİTA VE RAKİP|MAP AND RIVAL
RAKİP|RIVAL
KARAKTER SEÇ|CHOOSE CHARACTER
ZAFER|VICTORY
SİLİNDİN|ERASED
SONRAKİ BÖLÜM|NEXT CHAPTER
Bölümler|Chapters
KAYBETTİN|DEFEATED
Element seni yuttu... ama hikaye bitmedi.|The element swallowed you... but the story isn't over.
TEKRAR DENE|TRY AGAIN
Zayıf bilgisayarlar: en hızlı|Weak computers: fastest
Dengeli görüntü ve hız|Balanced look and speed
Önerilen: bütün efektler açık|Recommended: all effects on
En keskin: güçlü ekran kartı ister|Sharpest: needs a strong GPU
Çözünürlük|Resolution
Detay|Detail
Efekt|Effects
Seç|Select
EFEKTLER|EFFECTS
Parıltı (bloom)|Glow (bloom)
Güneş ve ay ışınları|Sun and moon rays
Su ve buz yansıması|Water and ice reflections
Isı ve patlama bükülmesi|Heat and blast distortion
FPS göster|Show FPS
PENCERE|WINDOW
Tam ekran|Full screen
Oyun kasarsa çözünürlük kendiliğinden düşer.|Resolution drops by itself if the game stutters.
Sola yürü|Walk left
Sağa yürü|Walk right
Platformdan in / dalış|Drop / dive
Zıpla / uç|Jump / fly
Eğil / kay|Crouch / slide
Sıyrıl / yuvarlan|Dodge / roll
Yumruk|Punch
Tekme|Kick
Ateş et|Fire
1. yetenek|Ability 1
2. yetenek|Ability 2
3. yetenek|Ability 3
Karakter gücü|Character power
Duraklat|Pause
Boşluk|Space
Sol tık|Left click
Geri silme|Backspace
İleri|Forward
Sola|Left
Sağa|Right
Zıpla (havada: çift zıpla)|Jump (in air: double jump)
Sıyrıl|Dodge
Rün çiz (basılı tut)|Draw rune (hold)
Yumruk / karşıla|Punch / parry
Volkan|Volcano
Ada|Island
Kanyon|Canyon
Orman|Forest
Buzul|Glacier
Fırtına Tepesi|Storm Peak
Müze|Museum
Kütüphane|Library
Opera Sahnesi|Opera Stage
Eski Gar|Old Station
Şato Salonu|Castle Hall
Dökümhane|Foundry
Büyük Sera|Great Greenhouse
Gece Limanı|Night Harbor
Uzay İstasyonu|Space Station
Gece Pazarı|Night Market
Cadının Mağarası|Witch's Cave
Yaratıcının Boşluğu|Creator's Void
RÜNLER HAZIR|RUNES READY
KARŞILADIN!|PARRIED!
SON NEFES!|LAST BREATH!
KIL PAYI!|CLOSE CALL!
HENÜZ HAZIR DEĞİL|NOT READY YET
KUSURSUZ!|PERFECT!
YANIYOR|BURNING
YAVAŞ|SLOWED
DONDU|FROZEN
ZEHİR|POISON
KALKAN|SHIELD
KAPIDAN GEÇ|ENTER THE GATE
Kapı arkanda: dön ve ilerle|The gate is behind you: turn around
basılı tut, okları fareyle çiz, bırak: büyü atılır|hold, draw the arrows with the mouse, release: cast
Fareyi yakalamak için tıkla|Click to capture the mouse
BIRAK: AT!|RELEASE TO CAST!
Rünü çiz|Draw the rune
ZIPLA!|JUMP!
EĞİL!|CROUCH!
BAKIŞ AÇISI|POINT OF VIEW
Seçtiğin bakış açısı ve zorluk, hikâye bitene kadar değişmez.|The view and difficulty you choose stay until the story ends.
Yandan görünüş: platformlar, kombolar ve taklalar|Side view: platforms, combos and flips
Kendi gözlerinden: rün büyüleri, eller ve cadının sırrı|Through your own eyes: rune magic, hands and the witch's secret
Cadı Morgana|Morgana the Witch
Kayıp Yolların Cadısı|Witch of the Lost Roads
Uyandın demek! Zehrim seni öldürmeliydi...|So you woke up! My poison should have killed you...
Hayır! Kafeslerim... hepsi açılıyor!|No! My cages... they are all opening!
Yaşlı Kadın|Old Woman
Yolunu Kaybetmiş|Lost
TIK: ilerle   ESC: geç|CLICK: next   ESC: skip
Her şey bir kalemle başladı. Yaratıcı Kayra altı element yazdı: ateş, su, toprak, rüzgâr, buz ve şimşek.|It all began with a pen. Creator Kayra wrote six elements: fire, water, earth, wind, ice and lightning.
Ama elementlerin efendileri güçlerine yenik düştü. Dünyayı altı parçaya böldüler.|But the masters of the elements fell to their own power. They split the world in six.
Savaşçılar yola çıktı. Birçoğu geri dönmedi... Kimse nereye kaybolduklarını bilmiyor.|Warriors set out. Many never returned... No one knows where they vanished.
Pyra'nın ülkesinde hava bile yanıyor. Her adımda küller savruluyor.|In Pyra's land even the air burns. Ashes rise with every step.
Ateş söndü, dalgalar yükseldi. Suyun kraliçesi derinlerden seni izliyor.|The fire died, the waves rose. The queen of water watches from the deep.
Yer titriyor. Taşların arasında Gorm'un nefesi duyuluyor.|The ground trembles. Gorm's breath echoes between the stones.
Rüzgâr adını fısıldıyor. Gökyüzünün efendisi seni bekliyor.|The wind whispers your name. The ruler of the sky awaits.
Nefesin donuyor. Buzun kalbinde kadim bir şey uyanıyor.|Your breath freezes. Something ancient wakes in the heart of the ice.
Son element: şimşek. Fırtınanın ardında Yaratıcı'nın kapısı var.|The last element: lightning. Beyond the storm lies the Creator's gate.
YENİ BÖLGE|NEW REGION
5 düşman, 1 efendi|5 enemies, 1 master
Küçük bir kıvılcım gelmiş. Onu ben söndürürüm.|A little spark has come. I will put it out.
Dalgalarımın altında herkes sessizleşir.|Everyone falls silent beneath my waves.
Dağlar yürümez sanırdın. Yanılmışsın.|You thought mountains don't walk. You were wrong.
Beni yakalayamazsın. Kimse rüzgârı tutamaz.|You can't catch me. No one holds the wind.
Donmak acıtmaz. Yalnızca... durursun.|Freezing doesn't hurt. You just... stop.
Gök gürlemeden önce kaçmalıydın.|You should have run before the thunder.
Gorm'un kapısına bir adım kala, karanlığın içinde bir ses duyuldu...|One step from Gorm's gate, a voice came from the dark...
Evladım... Evladım, kim var orada? Gözlerim iyi görmüyor.|My child... Who's there, my child? My eyes are weak.
Yolumu kaybettim. Saatlerdir aynı taşların etrafında dönüp duruyorum.|I've lost my way. I've been circling the same stones for hours.
Burası tehlikeli bir yer. Burada ne arıyorsunuz?|This is a dangerous place. What are you doing here?
Şifalı ot topluyordum. Evim şu ilerideki mağaranın hemen yanında.|I was gathering herbs. My home is right beside that cave.
Bana yardım eder misin? Yaşlı bir kadını burada yalnız bırakmazsın, değil mi?|Will you help me? You wouldn't leave an old woman alone here, would you?
Yaşlı kadına yardım edecek misin?|Will you help the old woman?
1) YARDIM ET|1) HELP HER
Onu evine götür|Take her home
2) YARDIM ETME|2) DON'T HELP
Yoluna devam et|Go on your way
Üzgünüm. Zamanım yok, Gorm beni bekliyor.|I'm sorry. I have no time, Gorm is waiting for me.
Öyle mi? Anlıyorum. Yoluna git o zaman, evladım.|Is that so? I see. Go your way then, my child.
Ama bunu unutmam. En zayıf anında... yine karşılaşacağız.|But I won't forget. At your weakest moment... we will meet again.
İşte geldik. Biraz karanlık, kusura bakma. Kazanda çorbam kaynıyor.|Here we are. A bit dark, forgive me. My soup is boiling in the cauldron.
Bu iyiliğini karşılıksız bırakamam. Al, iç bunu. Dağ otlarından yaptım.|I can't leave your kindness unpaid. Here, drink this. I made it from mountain herbs.
Teşekkür ederim. Tadı... biraz tuhaf.|Thank you. It tastes... a little strange.
Başım... dönüyor. Ne koydun... bunun içine?|My head... is spinning. What did you... put in this?
İyi kalpliler ne kadar kolay kanıyor! Uyu... Diğer savaşçıların yanında yerin hazır.|Kind hearts are so easy to fool! Sleep... Your place beside the other warriors is ready.
Neredeyim? Bu savaşçılar... Hepsi baygın!|Where am I? These warriors... they're all unconscious!
Olsun. Bu mağaradan şimdiye kadar kimse çıkmadı. Sen de çıkamayacaksın!|No matter. Nobody has ever left this cave. Neither will you!
MAĞARANIN SAHİBİ|MISTRESS OF THE CAVE
Uyanın! Cadı gitti. Artık özgürsünüz.|Wake up! The witch is gone. You are free.
Aylardır buradaydık... Seni gönderen her kimse, ona borçluyuz.|We've been here for months... Whoever sent you, we owe them.
O yaşlı kadına hepimiz inandık. Ama yalnız sen ayakta kaldın.|We all believed that old woman. Only you were left standing.
Bu bizim gücümüz ve cadıdan aldığımız büyü. İkisi de artık senin!|This is our strength, and the spell we took from the witch. Both are yours now!
GİZLİ ÖDÜL AÇILDI|SECRET REWARD UNLOCKED
Gizli yetenek: Yetenekler ekranından kuşan|Secret ability: equip it in Abilities
Demek... yazdığım kahraman beni geçti. Bitir artık.|So... the hero I wrote has surpassed me. Finish it.
Beni o taşların arasında yalnız bırakmıştın. Hatırladın mı, evladım?|You left me alone among those stones. Remember, my child?
Şimdi yorgunsun, yaralısın. Tam da beklediğim an!|Now you are tired and wounded. The very moment I waited for!
İNTİKAM|REVENGE
Bu kez hiç acımayacak|This time, no mercy
Yenildim... Ama mağaramdaki savaşçıları artık kimse bulamayacak!|I am beaten... But no one will ever find the warriors in my cave!
O gün ona yardım etseydim... belki onları kurtarabilirdim.|If I had helped her that day... maybe I could have saved them.
Her seçimin bir bedeli var. Şimdi yarım kalan işimizi bitirelim.|Every choice has a price. Now let us finish what we started.
Yazdığım en iyi hikâye sensin. Kalemi sana bırakıyorum.|You are the best story I ever wrote. I leave the pen to you.
Yaratıcı ışığa karıştı. Altı element ilk kez aynı gökyüzünde buluştu.|The Creator faded into light. For the first time six elements shared one sky.
Mağaradan kurtardığın savaşçılar yanındaydı. Artık kimse yalnız yürümeyecekti.|The warriors you saved stood beside you. No one would walk alone again.
Herkes özgürdü. Ama mağaradaki savaşçılardan bir daha haber alınamadı...|Everyone was free. But the warriors in the cave were never heard from again...
Savaşçılar kurtuldu! Şimdi Gorm'un sırası.|The warriors are saved! Now it's Gorm's turn.
Sesli konuşma yalnızca Türkçedir.|Spoken dialogue is available in Turkish only.
DİL|LANGUAGE
sığmaz|too big
cadıyı yen|defeat the witch
duraklat|pause
Ekran kartın|Your GPU
Şu an|Now
Sol çubuk ↑|Left stick ↑
Sol çubuk ↓|Left stick ↓
Sol çubuk ←|Left stick ←
Sol çubuk →|Left stick →
Yön ↑|Arrow ↑
Yön ↓|Arrow ↓
Yön ←|Arrow ←
Yön →|Arrow →
Sırayla bas, kombo olur (Kontroller > Kombolar)|Press in sequence for combos (Controls > Combos)`;

// öbür dillerin çevirdiği temel metinler; aşağıdaki satırlar bu sırayladır
const DIL_ANAHTAR = "Oyna|Devam et|DEVAM|Karakterler|Yetenekler|Grafik|Ayarlar|Kontroller|Nasıl Oynanır|İstatistikler|Çıkış|Geri|Ana Menü|MOD SEÇ|HİKAYE|Tanrı modu|Yaratıcı modu|Zorluk|Kolay|Normal|Zor|BAKIŞ AÇISI|1. şahıs|3. şahıs|Bölümler|Bölüm #|KARAKTERİNİ SEÇ|YETENEKLERİNİ SEÇ|HARİTA VE RAKİP|KARAKTER SEÇ|Savaş!|TEKRAR DENE|KAYBETTİN|Zafer!|DURAKLATILDI|Yeniden Başla|Müzik sesi|Efekt sesi|Konuşma sesi|Açık|Kapalı|Tam ekran (F11)|Hasar sayıları|Giriş sahneleri|Tuş atama|Klavye / fare|Oyun kolu|Düşük|Orta|Yüksek|Ateş|Su|Toprak|Hava|Buz|Yıldırım|Can|HAZIR|İleri|Sola|Sağa|Zıpla|Eğil / kay|Sıyrıl|Ateş et|Yumruk|Tekme|Karakter gücü|Rünü çiz|BIRAK: AT!|KAPIDAN GEÇ|ZIPLA!|EĞİL!|1) YARDIM ET|2) YARDIM ETME|Yaşlı kadına yardım edecek misin?|Evladım... Evladım, kim var orada? Gözlerim iyi görmüyor.|Yolumu kaybettim. Saatlerdir aynı taşların etrafında dönüp duruyorum.|Bana yardım eder misin? Yaşlı bir kadını burada yalnız bırakmazsın, değil mi?|Seçtiğin bakış açısı ve zorluk, hikâye bitene kadar değişmez.|Yeni hikâye başlat|İlerlemeyi sıfırla|Kaydı dosyaya indir|Dosyadan kayıt yükle|Seviye #|Müze|Kütüphane|Volkan|Orman|Sesli konuşma yalnızca Türkçedir.|DİL|Cadı Morgana|Yaşlı Kadın|Boşluk|ÖFKELENDİ!".split("|");
const DIL_METIN = {
  de: "Spielen|Fortsetzen|WEITER|Charaktere|Fähigkeiten|Grafik|Einstellungen|Steuerung|Spielanleitung|Statistiken|Beenden|Zurück|Hauptmenü|MODUS WÄHLEN|GESCHICHTE|Göttermodus|Schöpfermodus|Schwierigkeit|Leicht|Normal|Schwer|PERSPEKTIVE|Ego-Perspektive|Verfolgerperspektive|Kapitel|Kapitel #|WÄHLE DEINEN CHARAKTER|WÄHLE DEINE FÄHIGKEITEN|KARTE UND GEGNER|CHARAKTER WÄHLEN|Kampf!|NOCHMAL VERSUCHEN|BESIEGT|Sieg!|PAUSIERT|Neu starten|Musiklautstärke|Effektlautstärke|Sprachlautstärke|An|Aus|Vollbild (F11)|Schadenszahlen|Zwischensequenzen|Tastenbelegung|Tastatur / Maus|Gamepad|Niedrig|Mittel|Hoch|Feuer|Wasser|Erde|Luft|Eis|Blitz|Leben|BEREIT|Vorwärts|Links|Rechts|Springen|Ducken / rutschen|Ausweichen|Schießen|Schlag|Tritt|Charakterkraft|Zeichne die Rune|LOSLASSEN!|GEH DURCH DAS TOR|SPRING!|DUCK DICH!|1) HELFEN|2) NICHT HELFEN|Willst du der alten Frau helfen?|Mein Kind... Wer ist da? Meine Augen sehen schlecht.|Ich habe mich verlaufen. Seit Stunden gehe ich um dieselben Steine.|Hilfst du mir? Du lässt eine alte Frau hier doch nicht allein, oder?|Perspektive und Schwierigkeit bleiben bis zum Ende der Geschichte.|Neue Geschichte beginnen|Fortschritt zurücksetzen|Spielstand exportieren|Spielstand importieren|Stufe #|Museum|Bibliothek|Vulkan|Wald|Sprachausgabe gibt es nur auf Türkisch.|SPRACHE|Hexe Morgana|Alte Frau|Leertaste|WÜTEND!",
  fr: "Jouer|Continuer|REPRENDRE|Personnages|Capacités|Graphismes|Paramètres|Commandes|Comment jouer|Statistiques|Quitter|Retour|Menu principal|CHOISIR LE MODE|HISTOIRE|Mode dieux|Mode créateur|Difficulté|Facile|Normal|Difficile|POINT DE VUE|Première personne|Troisième personne|Chapitres|Chapitre #|CHOISIS TON PERSONNAGE|CHOISIS TES CAPACITÉS|CARTE ET RIVAL|CHOISIR UN PERSONNAGE|Combat !|RÉESSAYER|VAINCU|Victoire !|EN PAUSE|Recommencer|Volume musique|Volume effets|Volume des voix|Activé|Désactivé|Plein écran (F11)|Chiffres de dégâts|Cinématiques|Touches|Clavier / souris|Manette|Bas|Moyen|Élevé|Feu|Eau|Terre|Air|Glace|Foudre|Vie|PRÊT|Avancer|Gauche|Droite|Sauter|S'accroupir / glisser|Esquiver|Tirer|Coup de poing|Coup de pied|Pouvoir du personnage|Trace la rune|RELÂCHE !|FRANCHIS LE PORTAIL|SAUTE !|BAISSE-TOI !|1) AIDER|2) NE PAS AIDER|Vas-tu aider la vieille femme ?|Mon enfant... Qui est là ? Mes yeux voient mal.|Je me suis perdue. Je tourne autour des mêmes pierres depuis des heures.|Veux-tu m'aider ? Tu ne laisserais pas une vieille femme seule ici, n'est-ce pas ?|La vue et la difficulté restent fixes jusqu'à la fin de l'histoire.|Nouvelle histoire|Réinitialiser la progression|Exporter la sauvegarde|Importer une sauvegarde|Niveau #|Musée|Bibliothèque|Volcan|Forêt|Les dialogues parlés sont uniquement en turc.|LANGUE|Sorcière Morgana|Vieille femme|Espace|ENRAGÉ !",
  es: "Jugar|Continuar|SEGUIR|Personajes|Habilidades|Gráficos|Ajustes|Controles|Cómo jugar|Estadísticas|Salir|Atrás|Menú principal|ELIGE MODO|HISTORIA|Modo dioses|Modo creador|Dificultad|Fácil|Normal|Difícil|PUNTO DE VISTA|Primera persona|Tercera persona|Capítulos|Capítulo #|ELIGE TU PERSONAJE|ELIGE TUS HABILIDADES|MAPA Y RIVAL|ELEGIR PERSONAJE|¡Lucha!|REINTENTAR|DERROTA|¡Victoria!|EN PAUSA|Reiniciar|Volumen de música|Volumen de efectos|Volumen de voz|Sí|No|Pantalla completa (F11)|Números de daño|Escenas|Teclas|Teclado / ratón|Mando|Bajo|Medio|Alto|Fuego|Agua|Tierra|Aire|Hielo|Rayo|Vida|LISTO|Adelante|Izquierda|Derecha|Saltar|Agacharse / deslizar|Esquivar|Disparar|Puñetazo|Patada|Poder del personaje|Dibuja la runa|¡SUELTA!|CRUZA EL PORTAL|¡SALTA!|¡AGÁCHATE!|1) AYUDAR|2) NO AYUDAR|¿Ayudarás a la anciana?|Hijo mío... ¿Quién anda ahí? Mis ojos ya no ven bien.|Me he perdido. Llevo horas dando vueltas a las mismas piedras.|¿Me ayudas? No dejarías sola aquí a una anciana, ¿verdad?|La vista y la dificultad no cambian hasta acabar la historia.|Nueva historia|Borrar progreso|Exportar partida|Importar partida|Nivel #|Museo|Biblioteca|Volcán|Bosque|Los diálogos hablados solo están en turco.|IDIOMA|Bruja Morgana|Anciana|Espacio|¡ENFURECIDO!",
  pt: "Jogar|Continuar|RETOMAR|Personagens|Habilidades|Gráficos|Configurações|Controles|Como jogar|Estatísticas|Sair|Voltar|Menu principal|ESCOLHA O MODO|HISTÓRIA|Modo deuses|Modo criador|Dificuldade|Fácil|Normal|Difícil|PONTO DE VISTA|Primeira pessoa|Terceira pessoa|Capítulos|Capítulo #|ESCOLHA SEU PERSONAGEM|ESCOLHA SUAS HABILIDADES|MAPA E RIVAL|ESCOLHER PERSONAGEM|Lute!|TENTAR DE NOVO|DERROTA|Vitória!|PAUSADO|Reiniciar|Volume da música|Volume dos efeitos|Volume da voz|Ligado|Desligado|Tela cheia (F11)|Números de dano|Cenas|Teclas|Teclado / mouse|Controle|Baixo|Médio|Alto|Fogo|Água|Terra|Ar|Gelo|Raio|Vida|PRONTO|Frente|Esquerda|Direita|Pular|Agachar / deslizar|Esquivar|Atirar|Soco|Chute|Poder do personagem|Desenhe a runa|SOLTE!|ATRAVESSE O PORTAL|PULE!|ABAIXE!|1) AJUDAR|2) NÃO AJUDAR|Você vai ajudar a velha senhora?|Meu filho... Quem está aí? Meus olhos já não enxergam bem.|Eu me perdi. Há horas ando em volta das mesmas pedras.|Pode me ajudar? Você não deixaria uma velha sozinha aqui, deixaria?|A visão e a dificuldade ficam fixas até o fim da história.|Nova história|Apagar progresso|Exportar jogo salvo|Importar jogo salvo|Nível #|Museu|Biblioteca|Vulcão|Floresta|Os diálogos falados são apenas em turco.|IDIOMA|Bruxa Morgana|Velha senhora|Espaço|ENFURECIDO!",
  it: "Gioca|Continua|RIPRENDI|Personaggi|Abilità|Grafica|Impostazioni|Comandi|Come si gioca|Statistiche|Esci|Indietro|Menu principale|SCEGLI MODALITÀ|STORIA|Modalità dei|Modalità creatore|Difficoltà|Facile|Normale|Difficile|PUNTO DI VISTA|Prima persona|Terza persona|Capitoli|Capitolo #|SCEGLI IL PERSONAGGIO|SCEGLI LE ABILITÀ|MAPPA E RIVALE|SCEGLI PERSONAGGIO|Combatti!|RIPROVA|SCONFITTA|Vittoria!|IN PAUSA|Ricomincia|Volume musica|Volume effetti|Volume voci|Attivo|Disattivo|Schermo intero (F11)|Numeri dei danni|Filmati|Tasti|Tastiera / mouse|Gamepad|Basso|Medio|Alto|Fuoco|Acqua|Terra|Aria|Ghiaccio|Fulmine|Vita|PRONTO|Avanti|Sinistra|Destra|Salta|Accovacciati / scivola|Schiva|Spara|Pugno|Calcio|Potere del personaggio|Disegna la runa|RILASCIA!|ATTRAVERSA IL PORTALE|SALTA!|ABBASSATI!|1) AIUTA|2) NON AIUTARE|Aiuterai la vecchia signora?|Figlio mio... Chi è là? I miei occhi non vedono bene.|Mi sono persa. Giro intorno alle stesse pietre da ore.|Mi aiuti? Non lasceresti sola una vecchia, vero?|Visuale e difficoltà restano fisse fino alla fine della storia.|Nuova storia|Azzera i progressi|Esporta salvataggio|Importa salvataggio|Livello #|Museo|Biblioteca|Vulcano|Foresta|I dialoghi parlati sono solo in turco.|LINGUA|Strega Morgana|Vecchia signora|Spazio|INFURIATO!",
  nl: "Spelen|Doorgaan|HERVATTEN|Personages|Vaardigheden|Graphics|Instellingen|Besturing|Speluitleg|Statistieken|Afsluiten|Terug|Hoofdmenu|KIES MODUS|VERHAAL|Godenmodus|Scheppermodus|Moeilijkheid|Makkelijk|Normaal|Moeilijk|PERSPECTIEF|Eerste persoon|Derde persoon|Hoofdstukken|Hoofdstuk #|KIES JE PERSONAGE|KIES JE VAARDIGHEDEN|KAART EN RIVAAL|KIES PERSONAGE|Vecht!|PROBEER OPNIEUW|VERSLAGEN|Overwinning!|GEPAUZEERD|Opnieuw beginnen|Muziekvolume|Effectvolume|Stemvolume|Aan|Uit|Volledig scherm (F11)|Schadegetallen|Tussenscènes|Toetsen|Toetsenbord / muis|Gamepad|Laag|Gemiddeld|Hoog|Vuur|Water|Aarde|Lucht|IJs|Bliksem|Leven|KLAAR|Vooruit|Links|Rechts|Springen|Bukken / glijden|Ontwijken|Schieten|Stoot|Trap|Personagekracht|Teken de rune|LAAT LOS!|GA DOOR DE POORT|SPRING!|BUK!|1) HELPEN|2) NIET HELPEN|Help je de oude vrouw?|Mijn kind... Wie is daar? Mijn ogen zijn slecht.|Ik ben verdwaald. Ik loop al uren om dezelfde stenen.|Wil je me helpen? Je laat een oude vrouw hier toch niet alleen?|Perspectief en moeilijkheid liggen vast tot het verhaal eindigt.|Nieuw verhaal|Voortgang wissen|Opslag exporteren|Opslag importeren|Niveau #|Museum|Bibliotheek|Vulkaan|Bos|Gesproken dialoog is er alleen in het Turks.|TAAL|Heks Morgana|Oude vrouw|Spatie|WOEDEND!",
  pl: "Graj|Kontynuuj|WZNÓW|Postacie|Umiejętności|Grafika|Ustawienia|Sterowanie|Jak grać|Statystyki|Wyjście|Wstecz|Menu główne|WYBIERZ TRYB|HISTORIA|Tryb bogów|Tryb twórcy|Trudność|Łatwy|Normalny|Trudny|PUNKT WIDZENIA|Pierwsza osoba|Trzecia osoba|Rozdziały|Rozdział #|WYBIERZ POSTAĆ|WYBIERZ UMIEJĘTNOŚCI|MAPA I RYWAL|WYBÓR POSTACI|Walcz!|SPRÓBUJ PONOWNIE|PORAŻKA|Zwycięstwo!|PAUZA|Zacznij od nowa|Głośność muzyki|Głośność efektów|Głośność głosu|Wł.|Wył.|Pełny ekran (F11)|Liczby obrażeń|Przerywniki|Klawisze|Klawiatura / mysz|Kontroler|Niska|Średnia|Wysoka|Ogień|Woda|Ziemia|Powietrze|Lód|Błyskawica|Życie|GOTOWE|Naprzód|W lewo|W prawo|Skok|Kucnij / ślizg|Unik|Strzał|Cios|Kopnięcie|Moc postaci|Narysuj runę|PUŚĆ!|PRZEJDŹ PRZEZ BRAMĘ|SKACZ!|KUCNIJ!|1) POMÓŻ|2) NIE POMAGAJ|Pomożesz staruszce?|Dziecko... Kto tam jest? Moje oczy słabo widzą.|Zgubiłam drogę. Od godzin krążę wokół tych samych kamieni.|Pomożesz mi? Nie zostawisz tu starej kobiety samej, prawda?|Widok i trudność są stałe do końca historii.|Nowa historia|Wyzeruj postęp|Eksportuj zapis|Importuj zapis|Poziom #|Muzeum|Biblioteka|Wulkan|Las|Dialogi mówione są tylko po turecku.|JĘZYK|Wiedźma Morgana|Staruszka|Spacja|ROZWŚCIECZONY!",
  ru: "Играть|Продолжить|ДАЛЬШЕ|Персонажи|Способности|Графика|Настройки|Управление|Как играть|Статистика|Выход|Назад|Главное меню|ВЫБЕРИ РЕЖИМ|ИСТОРИЯ|Режим богов|Режим творца|Сложность|Легко|Нормально|Сложно|ВИД|От первого лица|От третьего лица|Главы|Глава #|ВЫБЕРИ ПЕРСОНАЖА|ВЫБЕРИ СПОСОБНОСТИ|КАРТА И СОПЕРНИК|ВЫБОР ПЕРСОНАЖА|В бой!|ЕЩЁ РАЗ|ПОРАЖЕНИЕ|Победа!|ПАУЗА|Начать заново|Громкость музыки|Громкость эффектов|Громкость речи|Вкл.|Выкл.|Полный экран (F11)|Числа урона|Сцены|Клавиши|Клавиатура / мышь|Геймпад|Низкая|Средняя|Высокая|Огонь|Вода|Земля|Воздух|Лёд|Молния|Жизнь|ГОТОВО|Вперёд|Влево|Вправо|Прыжок|Присесть / скользить|Уклонение|Огонь!|Удар рукой|Удар ногой|Сила персонажа|Начерти руну|ОТПУСТИ!|ВОЙДИ В ПОРТАЛ|ПРЫГАЙ!|ПРИГНИСЬ!|1) ПОМОЧЬ|2) НЕ ПОМОГАТЬ|Поможешь старушке?|Дитя моё... Кто здесь? Мои глаза плохо видят.|Я заблудилась. Уже много часов хожу вокруг одних и тех же камней.|Поможешь мне? Ты ведь не бросишь здесь старую женщину?|Вид и сложность не меняются до конца истории.|Новая история|Сбросить прогресс|Экспорт сохранения|Импорт сохранения|Уровень #|Музей|Библиотека|Вулкан|Лес|Озвучка есть только на турецком.|ЯЗЫК|Ведьма Моргана|Старушка|Пробел|В ЯРОСТИ!",
  uk: "Грати|Продовжити|ДАЛІ|Персонажі|Здібності|Графіка|Налаштування|Керування|Як грати|Статистика|Вихід|Назад|Головне меню|ОБЕРИ РЕЖИМ|ІСТОРІЯ|Режим богів|Режим творця|Складність|Легко|Нормально|Важко|ВИГЛЯД|Від першої особи|Від третьої особи|Розділи|Розділ #|ОБЕРИ ПЕРСОНАЖА|ОБЕРИ ЗДІБНОСТІ|КАРТА І СУПЕРНИК|ВИБІР ПЕРСОНАЖА|До бою!|ЩЕ РАЗ|ПОРАЗКА|Перемога!|ПАУЗА|Почати знову|Гучність музики|Гучність ефектів|Гучність мовлення|Увімк.|Вимк.|Повний екран (F11)|Числа шкоди|Сцени|Клавіші|Клавіатура / миша|Геймпад|Низька|Середня|Висока|Вогонь|Вода|Земля|Повітря|Лід|Блискавка|Життя|ГОТОВО|Вперед|Ліворуч|Праворуч|Стрибок|Присісти / ковзати|Ухилення|Стріляти|Удар рукою|Удар ногою|Сила персонажа|Накресли руну|ВІДПУСТИ!|УВІЙДИ В ПОРТАЛ|СТРИБАЙ!|ПРИГНИСЬ!|1) ДОПОМОГТИ|2) НЕ ДОПОМАГАТИ|Допоможеш бабусі?|Дитино моя... Хто тут? Мої очі погано бачать.|Я заблукала. Вже багато годин ходжу навколо тих самих каменів.|Допоможеш мені? Ти ж не залишиш тут стару жінку саму?|Вигляд і складність не змінюються до кінця історії.|Нова історія|Скинути прогрес|Експорт збереження|Імпорт збереження|Рівень #|Музей|Бібліотека|Вулкан|Ліс|Озвучення є лише турецькою.|МОВА|Відьма Моргана|Бабуся|Пробіл|РОЗЛЮЧЕНИЙ!",
  ar: "العب|متابعة|استئناف|الشخصيات|القدرات|الرسوميات|الإعدادات|التحكم|طريقة اللعب|الإحصائيات|خروج|رجوع|القائمة الرئيسية|اختر النمط|القصة|نمط الآلهة|نمط الخالق|الصعوبة|سهل|عادي|صعب|زاوية الرؤية|منظور الشخص الأول|منظور الشخص الثالث|الفصول|الفصل #|اختر شخصيتك|اختر قدراتك|الخريطة والخصم|اختر الشخصية|قاتل!|حاول مجددًا|هُزمت|النصر!|متوقف مؤقتًا|ابدأ من جديد|صوت الموسيقى|صوت المؤثرات|صوت الكلام|مفعّل|معطّل|ملء الشاشة (F11)|أرقام الضرر|المشاهد|تعيين المفاتيح|لوحة المفاتيح / الفأرة|يد التحكم|منخفض|متوسط|عالٍ|نار|ماء|أرض|هواء|جليد|برق|الصحة|جاهز|للأمام|يسار|يمين|اقفز|انحنِ / انزلق|تفادَ|أطلق|لكمة|ركلة|قوة الشخصية|ارسم الرون|أفلت الآن!|اعبر البوابة|اقفز!|انحنِ!|1) ساعدها|2) لا تساعدها|هل ستساعد المرأة العجوز؟|يا بني... من هناك؟ عيناي لا تريان جيدًا.|لقد ضللت الطريق. أدور حول الأحجار نفسها منذ ساعات.|هل تساعدني؟ لن تترك عجوزًا وحدها هنا، أليس كذلك؟|لا يمكن تغيير المنظور والصعوبة حتى نهاية القصة.|قصة جديدة|مسح التقدم|تصدير الحفظ|استيراد الحفظ|المستوى #|متحف|مكتبة|بركان|غابة|الحوار الصوتي متوفر بالتركية فقط.|اللغة|الساحرة مورغانا|امرأة عجوز|المسافة|غاضب!",
  fa: "بازی|ادامه|ادامه بازی|شخصیت‌ها|توانایی‌ها|گرافیک|تنظیمات|کنترل‌ها|راهنمای بازی|آمار|خروج|بازگشت|منوی اصلی|انتخاب حالت|داستان|حالت خدایان|حالت آفریننده|سختی|آسان|معمولی|سخت|زاویه دید|اول شخص|سوم شخص|فصل‌ها|فصل #|شخصیتت را انتخاب کن|توانایی‌هایت را انتخاب کن|نقشه و حریف|انتخاب شخصیت|نبرد!|دوباره تلاش کن|شکست خوردی|پیروزی!|توقف|شروع دوباره|صدای موسیقی|صدای جلوه‌ها|صدای گفتار|روشن|خاموش|تمام صفحه (F11)|اعداد آسیب|صحنه‌ها|تنظیم کلیدها|صفحه‌کلید / ماوس|دسته بازی|کم|متوسط|زیاد|آتش|آب|خاک|هوا|یخ|آذرخش|جان|آماده|جلو|چپ|راست|پرش|خم شدن / سر خوردن|جاخالی|شلیک|مشت|لگد|قدرت شخصیت|نشان را رسم کن|رها کن!|از دروازه بگذر|بپر!|خم شو!|1) کمک کن|2) کمک نکن|به پیرزن کمک می‌کنی؟|فرزندم... کی آنجاست؟ چشمانم خوب نمی‌بیند.|راهم را گم کرده‌ام. ساعت‌هاست دور همین سنگ‌ها می‌چرخم.|کمکم می‌کنی؟ یک پیرزن را اینجا تنها نمی‌گذاری، مگر نه؟|زاویه دید و سختی تا پایان داستان تغییر نمی‌کند.|داستان جدید|پاک کردن پیشرفت|ذخیره در فایل|بارگذاری از فایل|سطح #|موزه|کتابخانه|آتشفشان|جنگل|گفتار صوتی فقط به ترکی است.|زبان|مورگانای جادوگر|پیرزن|فاصله|خشمگین!",
  hi: "खेलें|जारी रखें|आगे बढ़ें|पात्र|क्षमताएँ|ग्राफ़िक्स|सेटिंग्स|नियंत्रण|कैसे खेलें|आँकड़े|बाहर निकलें|वापस|मुख्य मेनू|मोड चुनें|कहानी|देवता मोड|रचयिता मोड|कठिनाई|आसान|सामान्य|कठिन|दृष्टिकोण|प्रथम पुरुष|तृतीय पुरुष|अध्याय सूची|अध्याय #|अपना पात्र चुनें|अपनी क्षमताएँ चुनें|नक्शा और प्रतिद्वंद्वी|पात्र चुनें|लड़ो!|फिर कोशिश करें|हार गए|जीत!|रुका हुआ|फिर से शुरू करें|संगीत ध्वनि|प्रभाव ध्वनि|आवाज़ ध्वनि|चालू|बंद|पूर्ण स्क्रीन (F11)|क्षति संख्या|दृश्य|कुंजी सेटिंग|कीबोर्ड / माउस|गेमपैड|निम्न|मध्यम|उच्च|आग|पानी|पृथ्वी|हवा|बर्फ़|बिजली|जीवन|तैयार|आगे|बाएँ|दाएँ|कूदें|झुकें / फिसलें|बचें|गोली चलाएँ|मुक्का|लात|पात्र की शक्ति|रून बनाएँ|छोड़ें!|द्वार से गुज़रें|कूदो!|झुको!|1) मदद करें|2) मदद न करें|क्या आप बूढ़ी औरत की मदद करेंगे?|बेटा... वहाँ कौन है? मेरी आँखें ठीक से नहीं देखतीं।|मैं रास्ता भूल गई हूँ। घंटों से इन्हीं पत्थरों के चक्कर काट रही हूँ।|मेरी मदद करोगे? एक बूढ़ी औरत को यहाँ अकेला तो नहीं छोड़ोगे?|दृष्टिकोण और कठिनाई कहानी के अंत तक नहीं बदलेंगे।|नई कहानी|प्रगति मिटाएँ|सेव निर्यात करें|सेव आयात करें|स्तर #|संग्रहालय|पुस्तकालय|ज्वालामुखी|जंगल|बोले गए संवाद केवल तुर्की में हैं।|भाषा|चुड़ैल मोर्गाना|बूढ़ी औरत|स्पेस|क्रोधित!",
  bn: "খেলুন|চালিয়ে যান|আবার চালু|চরিত্র|ক্ষমতা|গ্রাফিক্স|সেটিংস|নিয়ন্ত্রণ|কীভাবে খেলবেন|পরিসংখ্যান|প্রস্থান|পিছনে|প্রধান মেনু|মোড বাছুন|গল্প|দেবতা মোড|স্রষ্টা মোড|কঠিনতা|সহজ|সাধারণ|কঠিন|দৃষ্টিকোণ|প্রথম ব্যক্তি|তৃতীয় ব্যক্তি|অধ্যায়সমূহ|অধ্যায় #|আপনার চরিত্র বাছুন|আপনার ক্ষমতা বাছুন|মানচিত্র ও প্রতিদ্বন্দ্বী|চরিত্র বাছুন|লড়াই!|আবার চেষ্টা করুন|পরাজিত|বিজয়!|বিরতি|নতুন করে শুরু|সঙ্গীতের শব্দ|প্রভাবের শব্দ|কথার শব্দ|চালু|বন্ধ|পূর্ণ পর্দা (F11)|ক্ষতির সংখ্যা|দৃশ্য|কী সেটিং|কীবোর্ড / মাউস|গেমপ্যাড|নিম্ন|মাঝারি|উচ্চ|আগুন|জল|মাটি|বায়ু|বরফ|বজ্র|জীবন|প্রস্তুত|সামনে|বামে|ডানে|লাফ|নিচু হন / পিছলে যান|এড়ান|গুলি করুন|ঘুষি|লাথি|চরিত্রের শক্তি|রুন আঁকুন|ছাড়ুন!|দরজা পার হন|লাফ দিন!|নিচু হন!|1) সাহায্য করুন|2) সাহায্য করবেন না|বৃদ্ধাকে সাহায্য করবেন?|বাছা... ওখানে কে? আমার চোখ ভালো দেখে না।|আমি পথ হারিয়েছি। ঘণ্টার পর ঘণ্টা একই পাথরের চারপাশে ঘুরছি।|আমাকে সাহায্য করবে? এক বৃদ্ধাকে এখানে একা ফেলে যাবে না তো?|দৃষ্টিকোণ ও কঠিনতা গল্প শেষ না হওয়া পর্যন্ত বদলাবে না।|নতুন গল্প|অগ্রগতি মুছুন|সেভ রপ্তানি|সেভ আমদানি|স্তর #|জাদুঘর|গ্রন্থাগার|আগ্নেয়গিরি|বন|কণ্ঠ সংলাপ শুধু তুর্কি ভাষায়।|ভাষা|ডাইনি মরগানা|বৃদ্ধা|স্পেস|ক্রুদ্ধ!",
  id: "Main|Lanjutkan|LANJUT|Karakter|Kemampuan|Grafis|Pengaturan|Kontrol|Cara Bermain|Statistik|Keluar|Kembali|Menu Utama|PILIH MODE|CERITA|Mode dewa|Mode pencipta|Kesulitan|Mudah|Normal|Sulit|SUDUT PANDANG|Orang pertama|Orang ketiga|Daftar bab|Bab #|PILIH KARAKTERMU|PILIH KEMAMPUANMU|PETA DAN LAWAN|PILIH KARAKTER|Bertarung!|COBA LAGI|KALAH|Menang!|DIJEDA|Mulai ulang|Volume musik|Volume efek|Volume suara|Nyala|Mati|Layar penuh (F11)|Angka kerusakan|Adegan|Atur tombol|Keyboard / mouse|Gamepad|Rendah|Sedang|Tinggi|Api|Air|Tanah|Udara|Es|Petir|Nyawa|SIAP|Maju|Kiri|Kanan|Lompat|Jongkok / meluncur|Menghindar|Tembak|Pukulan|Tendangan|Kekuatan karakter|Gambar runenya|LEPASKAN!|MASUKI GERBANG|LOMPAT!|JONGKOK!|1) TOLONG|2) JANGAN TOLONG|Maukah kamu menolong nenek itu?|Nak... Siapa di sana? Mataku sudah rabun.|Aku tersesat. Sudah berjam-jam aku berputar di batu yang sama.|Maukah kau menolongku? Kau tak akan meninggalkan nenek tua sendirian, kan?|Sudut pandang dan kesulitan tetap sampai cerita selesai.|Cerita baru|Hapus kemajuan|Ekspor simpanan|Impor simpanan|Level #|Museum|Perpustakaan|Gunung api|Hutan|Dialog suara hanya dalam bahasa Turki.|BAHASA|Penyihir Morgana|Nenek tua|Spasi|MURKA!",
  vi: "Chơi|Tiếp tục|CHƠI TIẾP|Nhân vật|Kỹ năng|Đồ họa|Cài đặt|Điều khiển|Cách chơi|Thống kê|Thoát|Quay lại|Menu chính|CHỌN CHẾ ĐỘ|CỐT TRUYỆN|Chế độ thần|Chế độ sáng tạo|Độ khó|Dễ|Thường|Khó|GÓC NHÌN|Góc nhìn thứ nhất|Góc nhìn thứ ba|Các chương|Chương #|CHỌN NHÂN VẬT CỦA BẠN|CHỌN KỸ NĂNG CỦA BẠN|BẢN ĐỒ VÀ ĐỐI THỦ|CHỌN NHÂN VẬT|Chiến đấu!|THỬ LẠI|THẤT BẠI|Chiến thắng!|TẠM DỪNG|Bắt đầu lại|Âm lượng nhạc|Âm lượng hiệu ứng|Âm lượng giọng nói|Bật|Tắt|Toàn màn hình (F11)|Số sát thương|Cảnh phim|Gán phím|Bàn phím / chuột|Tay cầm|Thấp|Trung bình|Cao|Lửa|Nước|Đất|Gió|Băng|Sét|Máu|SẴN SÀNG|Tiến|Trái|Phải|Nhảy|Cúi / trượt|Né|Bắn|Đấm|Đá|Sức mạnh nhân vật|Vẽ cổ ngữ|THẢ RA!|BƯỚC QUA CỔNG|NHẢY!|CÚI XUỐNG!|1) GIÚP ĐỠ|2) KHÔNG GIÚP|Bạn sẽ giúp bà lão chứ?|Con ơi... Ai ở đó vậy? Mắt ta không còn nhìn rõ.|Ta lạc đường rồi. Hàng giờ nay ta cứ đi quanh mấy tảng đá này.|Con giúp ta nhé? Con không bỏ một bà già ở đây một mình chứ?|Góc nhìn và độ khó không đổi cho đến hết truyện.|Truyện mới|Xóa tiến trình|Xuất bản lưu|Nhập bản lưu|Cấp #|Bảo tàng|Thư viện|Núi lửa|Rừng|Lời thoại có tiếng chỉ bằng tiếng Thổ Nhĩ Kỳ.|NGÔN NGỮ|Phù thủy Morgana|Bà lão|Phím cách|NỔI GIẬN!",
  zh: "开始游戏|继续|继续游戏|角色|技能|画面|设置|操作|玩法说明|统计|退出|返回|主菜单|选择模式|故事|众神模式|创造者模式|难度|简单|普通|困难|视角|第一人称|第三人称|章节|第 # 章|选择你的角色|选择你的技能|地图与对手|选择角色|战斗！|再试一次|战败|胜利！|已暂停|重新开始|音乐音量|音效音量|语音音量|开|关|全屏 (F11)|伤害数字|过场动画|按键设置|键盘 / 鼠标|手柄|低|中|高|火|水|土|风|冰|雷电|生命|就绪|前进|向左|向右|跳跃|下蹲 / 滑行|闪避|射击|拳击|踢腿|角色之力|画出符文|松开！|穿过传送门|跳！|蹲下！|1) 帮助她|2) 不帮助|你愿意帮助这位老妇人吗？|孩子……是谁在那里？我的眼睛看不清了。|我迷路了。几个小时来一直绕着这些石头打转。|你能帮帮我吗？你不会把一个老太婆丢在这里吧？|故事结束前，视角和难度无法更改。|新的故事|重置进度|导出存档|导入存档|等级 #|博物馆|图书馆|火山|森林|语音对白仅有土耳其语。|语言|女巫莫甘娜|老妇人|空格|狂怒！",
  ja: "プレイ|つづける|再開|キャラクター|アビリティ|グラフィック|設定|操作|遊び方|統計|終了|戻る|メインメニュー|モード選択|ストーリー|神々モード|創造者モード|難易度|やさしい|ふつう|むずかしい|視点|一人称|三人称|チャプター|第#章|キャラクターを選ぼう|アビリティを選ぼう|マップと相手|キャラクター選択|戦え！|もう一度|敗北|勝利！|一時停止|最初から|音楽の音量|効果音の音量|音声の音量|オン|オフ|全画面 (F11)|ダメージ表示|ムービー|キー設定|キーボード / マウス|ゲームパッド|低|中|高|火|水|土|風|氷|雷|体力|準備完了|前進|左|右|ジャンプ|しゃがむ / 滑る|回避|撃つ|パンチ|キック|キャラの力|ルーンを描け|離して放て！|門をくぐれ|跳べ！|しゃがめ！|1) 助ける|2) 助けない|おばあさんを助けますか？|坊や……そこに誰かいるのかい？目がよく見えなくてね。|道に迷ってしまったよ。何時間も同じ岩のまわりを回っている。|助けてくれるかい？年寄りをひとりで置いていかないだろう？|視点と難易度は物語が終わるまで変えられません。|新しい物語|進行をリセット|セーブを書き出す|セーブを読み込む|レベル #|博物館|図書館|火山|森|音声つきの会話はトルコ語のみです。|言語|魔女モルガナ|おばあさん|スペース|激怒！",
  ko: "플레이|이어하기|계속|캐릭터|능력|그래픽|설정|조작|게임 방법|통계|종료|뒤로|메인 메뉴|모드 선택|스토리|신 모드|창조자 모드|난이도|쉬움|보통|어려움|시점|1인칭|3인칭|챕터 목록|챕터 #|캐릭터를 선택하세요|능력을 선택하세요|맵과 상대|캐릭터 선택|전투!|다시 도전|패배|승리!|일시 정지|다시 시작|음악 음량|효과음 음량|음성 음량|켜짐|꺼짐|전체 화면 (F11)|피해 숫자|컷신|키 설정|키보드 / 마우스|게임패드|낮음|중간|높음|불|물|땅|바람|얼음|번개|체력|준비|앞으로|왼쪽|오른쪽|점프|앉기 / 미끄러지기|회피|발사|주먹|발차기|캐릭터의 힘|룬을 그려라|놓아서 발사!|문을 통과하라|뛰어!|숙여!|1) 돕는다|2) 돕지 않는다|할머니를 도와드릴까요?|얘야... 거기 누구니? 눈이 잘 보이지 않는구나.|길을 잃었단다. 몇 시간째 같은 돌 주위를 맴돌고 있어.|나를 도와주겠니? 늙은이를 여기 혼자 두지는 않겠지?|시점과 난이도는 이야기가 끝날 때까지 바꿀 수 없습니다.|새 이야기|진행 초기화|저장 내보내기|저장 불러오기|레벨 #|박물관|도서관|화산|숲|음성 대화는 터키어로만 제공됩니다.|언어|마녀 모르가나|할머니|스페이스|격노!",
};

const Dil = {
  tablo: {}, onbellek: new Map(), hangi: "tr",
  kur(d) {
    if (this.tablo[d]) return this.tablo[d];
    const t = new Map(), ekle = (a, b) => { t.set(a, b); const A = tr_buyuk(a); if (A !== a && !t.has(A)) t.set(A, b.toUpperCase()); };
    if (d === "en") {
      for (const s of EN_METIN.split("\n")) { const i = s.indexOf("|"); ekle(s.slice(0, i), s.slice(i + 1)); }
      ["Fire", "Water", "Earth", "Air", "Ice", "Lightning"].forEach((e, i) => { const a = ELEMENT[i][0]; ["Çırağı", "Bekçisi", "Avcısı", "Muhafızı"].forEach((r, k) => ekle(`${a} ${r}`, `${e} ${["Apprentice", "Watcher", "Hunter", "Guardian"][k]}`)); ekle(`${a} Elementi`, `Element of ${e}`); ekle(`${a} Elementinin Efendisi`, `Master of ${e}`); ekle(`${a} Diyarı`, `Land of ${e}`); });
    } else DIL_METIN[d]?.split("|").forEach((s, i) => ekle(DIL_ANAHTAR[i], s));
    return this.tablo[d] = t;
  },
  bul(m) { return this.kur(this.hangi).get(m) ?? this.kur("en").get(m); },
  ara(m, derin = 0) {
    let v = this.bul(m); if (v != null) return v;
    if (/^\s|\s$/.test(m) && m.trim()) return m.replace(m.trim(), () => this.ara(m.trim(), derin));
    const N = m.match(/\d+(?:[.,]\d+)?/g);
    if (N) { v = this.bul(m.replace(/\d+(?:[.,]\d+)?/g, "#")); if (v != null) { let i = 0; return v.replace(/#/g, () => N[i++] ?? ""); } }
    if (derin > 5) return m;
    if (m.length > 5 && m.endsWith("...")) { v = this.bul(m.slice(0, -3)); if (v != null) return v + "..."; }
    for (const a of ["  ·  ", "   ·   ", " · ", "  —  ", "      ", "   ", "  ", ": ", " / ", "! ", " (", ")"]) { const i = m.indexOf(a); if (i > 0 && i + a.length <= m.length && !(a === "! " && m.length > 60)) { const b = m.slice(0, i + (a === "! " ? 1 : 0)), c = m.slice(i + a.length), x = this.ara(b, derin + 1), y = c ? this.ara(c, derin + 1) : ""; if (x !== b || y !== c) return x + (a === "! " ? " " : a) + y; } }
    return m;
  },
  cevir(m) {
    const d = oyun ? oyun.dil : "tr"; if (d === "tr" || !m || m.length < 2) return m;
    if (d !== this.hangi) { this.hangi = d; this.onbellek.clear(); }
    let v = this.onbellek.get(m); if (v == null) { if (this.onbellek.size > 3000) this.onbellek.clear(); this.onbellek.set(m, v = this.ara(m)); } return v;
  },
  /** harf harf yazılan konuşma: çevrilmiş cümlenin aynı oranı */
  kes(m, harf) { const v = this.cevir(m); return v === m ? m.slice(0, Math.trunc(harf)) : v.slice(0, Math.ceil(v.length * Math.min(1, harf / m.length))); },
};
const T_ = m => Dil.cevir(m);
Object.assign(Menuler.prototype, {
  dil_ciz() {
    this.baslik_yaz("DİL", 44); yaz("Dil / Language", 500, 96, [220, 210, 245], 18);
    Object.keys(DILLER).forEach((k, i) => this.buton(DILLER[k], 60 + i % 4 * 224, 128 + Math.floor(i / 4) * 76, 208, 60, () => { this.dil = k; efekt_sesi("tik", this.ses); if (k !== "tr") Konus.sus(); this.sakla(); }, k === this.dil ? [176, 118, 30] : [52, 60, 130], 21));
    yaz("Sesli konuşma yalnızca Türkçedir.", 500, 526, [255, 225, 160], 16);
  },
});
