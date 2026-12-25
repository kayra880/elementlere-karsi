"use strict";
// =====================================================================
//   DİLLER: metinler Türkçe yazılır, ekrana basılırken çevrilir.
//   Bütün diyaloglar, hikâye ve menüler 20 dildedir; karakter unvanı, yetenek
//   açıklaması gibi çevrilmemiş metinler İngilizce görünür. Sesli konuşma yalnızca Türkçedir.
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
hızlı düş|fall fast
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
Boşluk ile zıpla. Havadaki zeminler katıdır: yanından zıplayıp üstüne çık. Kanatlılar Boşluk basılıyken uçar.|Space to jump. Floating platforms are solid: jump up from the side. Winged heroes fly while Space is held.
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
Hızlı düş / dalış|Fall fast / dive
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
Sırayla bas, kombo olur (Kontroller > Kombolar)|Press in sequence for combos (Controls > Combos)
Fare|Mouse
Sağ çubuk|Right stick
Sol çubuk|Left stick
Bossa dön|Turn to boss
Kol bakış hızı|Pad look speed
Nişan yardımı|Aim assist
Dikey ters|Invert Y
basılı tut, okları sağ çubukla ya da yön tuşlarıyla çiz, bırak: büyü atılır|hold, draw the arrows with the right stick or D-pad, release: the spell is cast`;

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

// diyaloglar: her dilin satırları SOZ_ANAHTAR ile aynı sıradadır
const SOZ_ANAHTAR = `Küllerin arasından doğdum. Sen de küle döneceksin.
Okyanus unutmaz. Boğulan her çığlık bende saklı.
Bin yıl uyudum. Beni uyandıran pişman olur.
Nefesin bana ait. İstediğim an geri alırım.
Zaman bile bende donar. Sıra kalbinde.
Gözünü kırptığında çoktan vurulmuş olacaksın.
Bugün ilk nöbetim. Lütfen çabuk pes et!
Ustam bana hiç su içmeyi öğretmemişti...
Bu köprüden kül olmadan geçen olmadı.
Köprü senin. Korkuluklar sıcak, dikkat et.
Üç gündür dumanını takip ediyorum.
Avcıydım... av oldum. Ne tuhaf bir gün.
Zırhım lavda dövüldü. Sen neyle dövüldün?
Zırhım çatladı ama gururum hâlâ sıcak.
Dört adamımı geçtin. Ben beşinci değilim, SONUNCUYUM.
O zaman mangalı yakalım.
Ateşim sönüyor... Kıvılcımımı sen taşı, çocuk.
Yüzme biliyor musun? Bilmiyorsan kötü oldu.
Blup... Ben de aslında yüzme bilmiyordum.
Gelgit benden izin alır, sen almadın.
Dalga geri çekildi. Ben de çekiliyorum.
Oklarım ıslak ama keskin.
Son okum denize düştü. Balıklar güler artık.
Mercan kapıyı üç yüz yıldır ben tutuyorum.
Üç yüz yıl... Nihayet oturabileceğim.
Senin çığlığını da rafa kaldıracağım.
Rafta yer açma, kalmayacağım.
Fırtına dindi... Denizi ilk kez bu kadar sessiz duyuyorum.
Çamur atmayı seviyorum. Hazır mısın?
Yüzüm çamura battı. En azından tanıdık.
Bu taşların hepsine isim verdim. Ezme!
Osman'a iyi bak... O gri olan taş.
Ayak sesin iki kilometre öteden belliydi.
Bir daha parmak ucunda gel, ayıp oluyor.
Kalkanım bir dağdan kesildi.
Dağdan kesilen kalkan... dağa geri dönüyor.
Kahvaltıdan önce kavga etmeyi hiç sevmem.
Alarmı beş dakika erteleyelim mi?
Tekrar uyuyacağım... Bu kez bin yıl daha. Ses yapma.
Uçurtmamı gördün mü? Yok mu? O zaman dövüşelim.
Uçurtmam... işte orada. Teşekkürler.
Rüzgâr adını fısıldadı. Beğenmedim.
Rüzgâr şimdi adını bağırıyor. Tamam, güzelmiş.
Okumu fırtınaya bırakırım, o seni bulur.
Rüzgâr yön değiştirdi. Hiç hesaplamamıştım.
Bulutların kapısı kapalı. Ziyaret saati bitti.
Kapı açık kaldı. Cereyan yapacak...
Bir kanat çırpışımla köyler taşınır.
Taşınma işine girsen zengin olurdun.
Kanatlarım yoruldu. Gökyüzü artık sana emanet.
B-b-ben üşümüyorum, sen t-t-titriyorsun!
İtiraf ediyorum... çok üşüyordum.
Buzun altında kimler var, bilmek istemezsin.
Buz çatladı. İçerisi düşündüğümden aydınlıkmış.
Kar izini örter. Kimse seni bulamaz.
Kendi izimi kaybettim... Kış ne kadar uzunmuş.
Buzdan duvarım hiç erimedi.
Eriyorum. Garip, hoşuma gitti.
Tacım kırağıdan, sabrım buzuldan.
Bir battaniye ister misin?
Battaniye teklifin... hâlâ geçerli mi?
Saçım hep böyle, sorma!
Pilim bitti. Gerçekten.
Bu telin üstünden geçen çarpılır.
Sigortam attı. Ustayı çağırın.
Şimşekten kaçılmaz, sadece sayılır: bir, iki...
...üç. Sen benden önce saydın.
Fırtınanın kapısını ben tutarım. Zil de çalışmıyor.
Buyur geç. Zil artık çalışıyor, duyuyor musun?
Beş efendi düştü. Hepsinin gücü bende toplandı!
Fişini çekmeye geldim.
Işıklar sönüyor... Yukarıda biri seni izliyor. Dikkat et.
Mjölnir bugün keyifli. Senin için kötü haber.
Seni bir yerden tanıyorum.
Dostluk başka, arena başka!
HA! Asgard'da bu gece senin şerefine içilecek!
Olimpos'a merdivenle çıkan ilk kişisin.
Asansör bozuktu.
Aşağıyı yıldırımla ineceksin!
Tahtımı ısıtmayı bırak da sakalımı topla, oğlum.
Üç dişli mızrağım, bir de sabrım var. Sabrım bitti.
Mızrağı da bitirelim.
Yedi deniz üstüne gelsin!
Denizler sana yol verecek. Sadece... çöp atma.
Herkes sonunda bana gelir. Sen erken geldin.
Randevum yoktu, haklısın.
Kerberos, misafirimiz var!
İlk kez biri kapımdan geri dönüyor. Köpeğim seni sevdi.
SAVAŞ! Sonunda biri kapıyı tekmeyle açtı!
Kapı açıktı aslında.
Fark etmez! SALDIR!
Bin savaş kazandım. En güzeli kaybettiğim buymuş.
Yedi hamle sonra yenileceksin. Hesapladım.
Sekizinci hamleyi de hesapladın mı?
...Bu soru planda yoktu.
Hesap hatası bende. Bugün öğretmen sensin.
Önce bir şarkı, sonra bir güneş patlaması.
Şarkıyı geçebilir miyiz?
Sanata saygısızlık! Güneş çarpsın!
Lirimin teli koptu... Yine de güzel bir final oldu.
Bir gözümü bilgelik için verdim. Seni o gözle gördüm.
Peki sonunu da gördün mü?
Gördüm. Yine de dövüşeceğim.
Kuzgunlarım bunu dokuz dünyaya anlatacak. Ben zaten biliyordum.
Ben aslında burada değilim. Ya da öyleyim.
Hangisi gerçek?
Vurduğun olmayan!
Yenilmiş gibi yapıyorum... Tamam, yapmıyorum. Acıdı.
Kalbini tüyle tartacağım.
Kahvaltıyı fazla kaçırdım, sayılır mı?
Terazi şaka anlamaz, ölümlü.
Terazi dengede. Kalbin tüyden hafif çıktı. Geç.
Ben doğmazsam sabah olmaz!
O zaman öğleye kadar bitirelim.
Gözüm üstünde. İkisi birden.
Gün batıyor... Merak etme, yarın yine doğarım.
Sekiz başlı ejderi kestim. Sen tek başlısın.
Tek ama dolu.
Fırtına, kılıcım ol!
Kılıcımı kınına soktum. Rüzgâr sana boyun eğdi.
Dans başlayınca evren susar.
Ben pek dans bilmem.
O zaman son figürünü öğreneceksin.
Her yıkım bir başlangıçtır. Bu dansı sen yönettin.
Dokuz kat yerin altından geldim, güneş gözümü alıyor.
Perdeyi çekelim mi?
Karanlığı ben getirdim, sağ ol.
Dokuz kat aşağı ineceğim... Merdivenler yine beni bekler.
Gök benim otağım, yıldızlar çadırımın çivisi.
Misafir kabul ediyor musun?
Önce yiğitliğini göster, sonra kımız içeriz.
Kut artık sende. Gök, adını yıldızlarla yazacak.
Seni ben yazdım. Sonunu da ben yazacağım.
Kalemi bırakma vakti geldi.
Son sayfaya hoş geldin.
Kalemim düştü... Al onu. Bundan sonrasını sen yaz.
Altımız birden... ve yine de yetmedi. Elementler sana selam duruyor.
Saçın güzelmiş. Yazık olacak.
Kahvemi yarım bıraktırdın.
Yine mi bir kahraman?
Bugün hiç havamda değilim.
O kostümü nereden aldın?
Annen burada olduğunu biliyor mu?
Seni rüyamda görmüştüm.
Kaçmak için son şansın.
Ben ısınmadım bile.
Sessizlik... sonra fırtına.
Geçen kahraman da öyle demişti.
Tuşlara hızlı bas, lazım olacak.
Bu sahne benim!
Hmm. Daha uzun sanıyordum.
Kuralları ben koyarım.
Öğle arasıydı ama neyse.
Cesaretine bir puan.
Gözlerini kırpma.
Müziği duyuyor musun? Güzel, değil mi?
Dostlarım senden bahsetti.
Kaybedersen ağlamak yok.
Hazır ol. Ya da olma.
Bu iş uzayacak gibi.
Yıldızlar bugün benden yana.
Gece uyumaz. Ben de.
Sen göz kırpana kadar biter.
Buradan kimse geçemez.
Yukarıdan her şey küçük görünür.
Okum hedefini bilir.
Sakin ol. Ya da donarsın.
Ortalık biraz ısınacak!
Sonunu çoktan gördüm.
Onurum için!
Hedef kilitlendi.
Dalgalar arkamda.
Dokuz canım var, ya senin?
Gölgeler çekilsin!
Aynı anda her yerdeyim.
Kaya yerinden oynamaz.
Tutunacak bir şey bul!
Yeni bir dünya, eski dertler.
İçimdeki ejder uyandı.
Evren benim tahtım.
Işık benimle yürüyor.
Diz çökme sırası sizde.
Bu hikayeyi artık ben yazıyorum.
Bir daha kimse karanlıkta kalmayacak.
Kalk, savaşçı! Hikayen burada bitmiyor.
Ben Thor, gök gürültüsünün efendisiyim.
Sana bir şans daha veriyorum.
Bu bölüm boyunca vuruşların 5 KAT güçlü!
Kayra hikayeyi sildi. Her şey baştan... o kahraman bir daha dönmeyecek.
Merhaba. Ben Yaratıcı Kayra. Seni bekliyordum.
Otuz savaş, altı element... Her adımını izledim.
Onları ben yarattım. Seni de.
Şimdi sana iki seçenek sunacağım.
Ya YOK EDİCİLİK gücünü alırsın...
...ya da yok olursun, her şey biter ve oyun baştan başlar.
Altı efendinin hepsi burada. Kaçacak yerin yok!
Artık hepsinin ruhu bende.
Kimse kalmayacak.
Sen. Evet, ekranın başındaki.
Beni buraya kadar sen getirdin.
Artık oynanacak bir şey kalmadı.
Hoşça kal.
Seçimini yap.
1) YOK EDİCİLİK GÜCÜNÜ AL
2) REDDET VE SAVAŞ
Element seni yuttu... ama hikaye bitmedi.
Uyandın demek! Zehrim seni öldürmeliydi...
Hayır! Kafeslerim... hepsi açılıyor!
Her şey bir kalemle başladı. Yaratıcı Kayra altı element yazdı: ateş, su, toprak, rüzgâr, buz ve şimşek.
Ama elementlerin efendileri güçlerine yenik düştü. Dünyayı altı parçaya böldüler.
Savaşçılar yola çıktı. Birçoğu geri dönmedi... Kimse nereye kaybolduklarını bilmiyor.
Pyra'nın ülkesinde hava bile yanıyor. Her adımda küller savruluyor.
Ateş söndü, dalgalar yükseldi. Suyun kraliçesi derinlerden seni izliyor.
Yer titriyor. Taşların arasında Gorm'un nefesi duyuluyor.
Rüzgâr adını fısıldıyor. Gökyüzünün efendisi seni bekliyor.
Nefesin donuyor. Buzun kalbinde kadim bir şey uyanıyor.
Son element: şimşek. Fırtınanın ardında Yaratıcı'nın kapısı var.
5 düşman, 1 efendi
Küçük bir kıvılcım gelmiş. Onu ben söndürürüm.
Dalgalarımın altında herkes sessizleşir.
Dağlar yürümez sanırdın. Yanılmışsın.
Beni yakalayamazsın. Kimse rüzgârı tutamaz.
Donmak acıtmaz. Yalnızca... durursun.
Gök gürlemeden önce kaçmalıydın.
Gorm'un kapısına bir adım kala, karanlığın içinde bir ses duyuldu...
Burası tehlikeli bir yer. Burada ne arıyorsunuz?
Şifalı ot topluyordum. Evim şu ilerideki mağaranın hemen yanında.
Onu evine götür
Yoluna devam et
Üzgünüm. Zamanım yok, Gorm beni bekliyor.
Öyle mi? Anlıyorum. Yoluna git o zaman, evladım.
Ama bunu unutmam. En zayıf anında... yine karşılaşacağız.
İşte geldik. Biraz karanlık, kusura bakma. Kazanda çorbam kaynıyor.
Bu iyiliğini karşılıksız bırakamam. Al, iç bunu. Dağ otlarından yaptım.
Teşekkür ederim. Tadı... biraz tuhaf.
Başım... dönüyor. Ne koydun... bunun içine?
İyi kalpliler ne kadar kolay kanıyor! Uyu... Diğer savaşçıların yanında yerin hazır.
Neredeyim? Bu savaşçılar... Hepsi baygın!
Olsun. Bu mağaradan şimdiye kadar kimse çıkmadı. Sen de çıkamayacaksın!
MAĞARANIN SAHİBİ
Uyanın! Cadı gitti. Artık özgürsünüz.
Aylardır buradaydık... Seni gönderen her kimse, ona borçluyuz.
O yaşlı kadına hepimiz inandık. Ama yalnız sen ayakta kaldın.
Bu bizim gücümüz ve cadıdan aldığımız büyü. İkisi de artık senin!
GİZLİ ÖDÜL AÇILDI
Gizli yetenek: Yetenekler ekranından kuşan
Demek... yazdığım kahraman beni geçti. Bitir artık.
Beni o taşların arasında yalnız bırakmıştın. Hatırladın mı, evladım?
Şimdi yorgunsun, yaralısın. Tam da beklediğim an!
İNTİKAM
Bu kez hiç acımayacak
Yenildim... Ama mağaramdaki savaşçıları artık kimse bulamayacak!
O gün ona yardım etseydim... belki onları kurtarabilirdim.
Her seçimin bir bedeli var. Şimdi yarım kalan işimizi bitirelim.
Yazdığım en iyi hikâye sensin. Kalemi sana bırakıyorum.
Yaratıcı ışığa karıştı. Altı element ilk kez aynı gökyüzünde buluştu.
Mağaradan kurtardığın savaşçılar yanındaydı. Artık kimse yalnız yürümeyecekti.
Herkes özgürdü. Ama mağaradaki savaşçılardan bir daha haber alınamadı...
Savaşçılar kurtuldu! Şimdi Gorm'un sırası.
Bossa dön
Kol bakış hızı
Nişan yardımı
Dikey ters
basılı tut, okları sağ çubukla ya da yön tuşlarıyla çiz, bırak: büyü atılır`;
const DIL_SOZ = {
  de: `Ich wurde aus der Asche geboren. Auch du wirst zu Asche werden.
Der Ozean vergisst nie. Jeder ertrunkene Schrei ruht in mir.
Tausend Jahre habe ich geschlafen. Wer mich weckt, bereut es.
Dein Atem gehört mir. Ich hole ihn mir zurück, wann ich will.
Selbst die Zeit gefriert in mir. Dein Herz ist als Nächstes dran.
Ein Wimpernschlag, und du bist schon getroffen.
Heute ist meine erste Schicht. Bitte gib schnell auf!
Mein Meister hat mir nie beigebracht, Wasser zu trinken...
Niemand hat diese Brücke überquert, ohne zu Asche zu werden.
Die Brücke gehört dir. Vorsicht, das Geländer ist heiß.
Seit drei Tagen folge ich deinem Rauch.
Ich war der Jäger... nun bin ich die Beute. Was für ein seltsamer Tag.
Meine Rüstung wurde in Lava geschmiedet. Worin wurdest du geschmiedet?
Meine Rüstung ist gesprungen, aber mein Stolz ist noch warm.
Vier meiner Leute hast du besiegt. Ich bin nicht der Fünfte, ich bin der LETZTE.
Dann werfen wir doch den Grill an.
Mein Feuer erlischt... Trag du meinen Funken weiter, Kind.
Kannst du schwimmen? Wenn nicht, hast du Pech.
Blubb... Eigentlich konnte ich auch nicht schwimmen.
Selbst die Flut fragt mich um Erlaubnis. Du nicht.
Die Welle zieht sich zurück. Ich mich auch.
Meine Pfeile sind nass, aber scharf.
Mein letzter Pfeil fiel ins Meer. Jetzt lachen die Fische.
Seit dreihundert Jahren bewache ich das Korallentor.
Dreihundert Jahre... Endlich kann ich mich setzen.
Auch deinen Schrei stelle ich ins Regal.
Mach keinen Platz im Regal, ich bleibe nicht.
Der Sturm hat sich gelegt... So still habe ich das Meer noch nie gehört.
Ich liebe es, mit Schlamm zu werfen. Bereit?
Mein Gesicht steckt im Schlamm. Wenigstens ist er mir vertraut.
Jeder dieser Steine hat einen Namen von mir. Nicht drauftreten!
Pass gut auf Osman auf... Er ist der graue Stein.
Deine Schritte habe ich zwei Kilometer weit gehört.
Komm nächstes Mal auf Zehenspitzen, das gehört sich so.
Mein Schild wurde aus einem Berg gehauen.
Ein Schild aus dem Berg... kehrt zum Berg zurück.
Vor dem Frühstück kämpfe ich gar nicht gern.
Wollen wir den Wecker fünf Minuten weiterstellen?
Ich schlafe weiter... diesmal noch tausend Jahre. Sei leise.
Hast du meinen Drachen gesehen? Nein? Dann kämpfen wir.
Mein Drachen... da ist er ja. Danke.
Der Wind hat deinen Namen geflüstert. Er gefiel mir nicht.
Jetzt schreit der Wind deinen Namen. Na gut, er ist schön.
Ich überlasse meinen Pfeil dem Sturm, und er findet dich.
Der Wind hat gedreht. Damit hatte ich nicht gerechnet.
Das Wolkentor ist geschlossen. Die Besuchszeit ist vorbei.
Das Tor steht offen. Gleich zieht es...
Ein Schlag meiner Flügel versetzt ganze Dörfer.
Als Umzugsfirma wärst du reich geworden.
Meine Flügel sind müde. Der Himmel ist jetzt in deiner Obhut.
M-m-mir ist nicht kalt, d-d-du zitterst doch!
Ich gestehe... mir war furchtbar kalt.
Du willst nicht wissen, wer unter dem Eis liegt.
Das Eis ist gesprungen. Drinnen ist es heller, als ich dachte.
Der Schnee deckt deine Spuren zu. Niemand wird dich finden.
Ich habe meine eigene Spur verloren... Was für ein langer Winter.
Meine Mauer aus Eis ist nie geschmolzen.
Ich schmelze. Seltsam, es gefällt mir.
Meine Krone ist aus Reif, meine Geduld ein Gletscher.
Möchtest du eine Decke?
Dein Angebot mit der Decke... gilt es noch?
Meine Haare sind immer so, frag nicht!
Meine Batterie ist leer. Wirklich.
Wer über diesen Draht steigt, bekommt einen Schlag.
Meine Sicherung ist durchgebrannt. Ruft den Elektriker.
Vor dem Blitz flieht man nicht, man zählt nur: eins, zwei...
...drei. Du hast schneller gezählt als ich.
Ich bewache das Tor des Sturms. Die Klingel geht auch nicht.
Bitte, geh durch. Die Klingel geht wieder, hörst du sie?
Fünf Meister sind gefallen. Ihre ganze Macht ist nun in mir!
Ich bin hier, um dir den Stecker zu ziehen.
Die Lichter gehen aus... Jemand dort oben beobachtet dich. Sei vorsichtig.
Mjölnir hat heute gute Laune. Schlechte Nachrichten für dich.
Ich kenne dich irgendwoher.
Freundschaft ist das eine, die Arena das andere!
HA! In Asgard trinkt man heute Nacht auf dein Wohl!
Du bist der erste Mensch, der den Olymp über die Treppe erklimmt.
Der Aufzug war kaputt.
Nach unten geht es für dich mit dem Blitz!
Hör auf, meinen Thron zu wärmen, und heb meinen Bart auf, Kind.
Ich habe einen Dreizack und Geduld. Die Geduld ist zu Ende.
Dann machen wir mit dem Dreizack weiter.
Mögen die sieben Meere über dich kommen!
Die Meere lassen dich durch. Nur... wirf keinen Müll hinein.
Am Ende kommt jeder zu mir. Du bist früh dran.
Stimmt, ich hatte keinen Termin.
Kerberos, wir haben Besuch!
Zum ersten Mal kehrt jemand von meinem Tor zurück. Mein Hund mag dich.
KRIEG! Endlich tritt jemand die Tür ein!
Die Tür war eigentlich offen.
Egal! ANGRIFF!
Tausend Kriege habe ich gewonnen. Der schönste war der, den ich verlor.
In sieben Zügen verlierst du. Ich habe es berechnet.
Hast du auch den achten Zug berechnet?
...Diese Frage war nicht eingeplant.
Der Rechenfehler liegt bei mir. Heute lerne ich von dir.
Erst ein Lied, dann eine Sonneneruption.
Können wir das Lied überspringen?
Kein Respekt vor der Kunst! Die Sonne soll dich treffen!
Meiner Leier ist eine Saite gerissen... Trotzdem ein schönes Finale.
Ein Auge gab ich für Weisheit. Mit diesem Auge habe ich dich gesehen.
Und hast du auch das Ende gesehen?
Ja. Ich kämpfe trotzdem.
Meine Raben werden es den neun Welten erzählen. Ich wusste es ja schon.
Eigentlich bin ich gar nicht hier. Oder doch?
Welcher ist echt?
Der, den du nicht getroffen hast!
Ich tue nur so, als hätte ich verloren... Na gut, nein. Das tat weh.
Ich werde dein Herz gegen eine Feder aufwiegen.
Ich habe zu viel gefrühstückt, zählt das?
Die Waage versteht keinen Spaß, sterbliches Wesen.
Die Waage steht still. Dein Herz ist leichter als die Feder. Geh.
Wenn ich nicht aufgehe, wird es nicht Morgen!
Dann lass uns bis Mittag fertig sein.
Mein Auge ruht auf dir. Beide sogar.
Die Sonne geht unter... Keine Sorge, morgen gehe ich wieder auf.
Ich habe den achtköpfigen Drachen erschlagen. Du hast nur einen Kopf.
Einen, aber der ist voll.
Sturm, sei mein Schwert!
Mein Schwert steckt in der Scheide. Der Wind verneigt sich vor dir.
Wenn der Tanz beginnt, schweigt das Universum.
Tanzen kann ich nicht besonders gut.
Dann lernst du jetzt deinen letzten Schritt.
Jede Zerstörung ist ein Anfang. Diesen Tanz hast du geführt.
Ich komme neun Stockwerke tief aus der Erde, die Sonne blendet mich.
Sollen wir den Vorhang zuziehen?
Danke, ich habe die Dunkelheit selbst mitgebracht.
Wieder neun Stockwerke hinab... Die Treppen warten schon auf mich.
Der Himmel ist mein Zelt, die Sterne sind seine Nägel.
Empfängst du Gäste?
Zeig erst deinen Mut, dann trinken wir Kumys.
Der Segen ist nun dein. Der Himmel schreibt deinen Namen mit Sternen.
Ich habe dich geschrieben. Auch dein Ende schreibe ich.
Es ist Zeit, die Feder wegzulegen.
Willkommen auf der letzten Seite.
Meine Feder ist gefallen... Nimm sie. Ab hier schreibst du.
Wir alle sechs zusammen... und es reichte nicht. Die Elemente grüßen dich.
Schöne Haare. Wie schade darum.
Deinetwegen wird mein Kaffee kalt.
Schon wieder so ein Heldenauftritt?
Heute bin ich überhaupt nicht in Stimmung.
Wo hast du denn dieses Kostüm her?
Weiß deine Mutter, dass du hier bist?
Ich habe dich im Traum gesehen.
Deine letzte Chance zu fliehen.
Ich bin noch nicht einmal warm.
Stille... und dann der Sturm.
Das hat der letzte Held auch gesagt.
Drück die Tasten schnell, du wirst es brauchen.
Diese Bühne gehört mir!
Hmm. Ich dachte, du wärst größer.
Die Regeln mache ich.
Ich hatte gerade Mittagspause, aber gut.
Ein Punkt für deinen Mut.
Nicht blinzeln.
Hörst du die Musik? Schön, nicht wahr?
Meine Freunde haben mir von dir erzählt.
Wenn du verlierst, wird nicht geweint.
Sei bereit. Oder auch nicht.
Das könnte länger dauern.
Die Sterne sind heute auf meiner Seite.
Die Nacht schläft nicht. Ich auch nicht.
Es ist vorbei, ehe du blinzelst.
Hier kommt niemand vorbei.
Von oben sieht alles klein aus.
Mein Pfeil kennt sein Ziel.
Bleib kühl. Oder erfriere.
Hier wird es gleich etwas heißer!
Dein Ende habe ich längst gesehen.
Für meine Ehre!
Ziel erfasst.
Die Wellen stehen hinter mir.
Ich habe neun Leben, und du?
Schatten, weicht!
Ich bin überall zugleich.
Ein Fels rührt sich nicht.
Such dir was zum Festhalten!
Eine neue Welt, alte Sorgen.
Der Drache in mir ist erwacht.
Das Universum ist mein Thron.
Das Licht geht mit mir.
Nun seid ihr dran, niederzuknien.
Diese Geschichte schreibe jetzt ich.
Niemand soll je wieder im Dunkeln bleiben.
Steh auf, tapferes Herz! Deine Geschichte endet nicht hier.
Ich bin Thor, Herr des Donners.
Ich gebe dir noch eine Chance.
In diesem Kapitel sind deine Treffer 5-MAL so stark!
Kayra hat die Geschichte gelöscht. Alles beginnt von vorn... jener Held kehrt nie zurück.
Hallo. Ich bin Kayra, der Ursprung von allem. Ich habe dich erwartet.
Dreißig Kämpfe, sechs Elemente... Jeden deiner Schritte habe ich verfolgt.
Ich habe sie erschaffen. Und dich auch.
Nun lasse ich dir zwei Möglichkeiten.
Entweder nimmst du die Macht der ZERSTÖRUNG an...
...oder du verschwindest, alles endet und das Spiel beginnt von vorn.
Alle sechs Meister sind hier. Es gibt kein Entkommen!
Ihre Seelen gehören jetzt alle mir.
Niemand wird übrig bleiben.
Du. Ja, du da vor dem Bildschirm.
Du hast mich bis hierher gebracht.
Es gibt nichts mehr zu spielen.
Leb wohl.
Triff deine Wahl.
1) DIE MACHT DER ZERSTÖRUNG ANNEHMEN
2) ABLEHNEN UND KÄMPFEN
Das Element hat dich verschlungen... aber die Geschichte ist nicht vorbei.
Du bist also wach! Mein Gift hätte dich töten sollen...
Nein! Meine Käfige... sie öffnen sich alle!
Alles begann mit einer Feder. Kayra schrieb sechs Elemente: Feuer, Wasser, Erde, Wind, Eis und Blitz.
Doch die Meister der Elemente erlagen ihrer Macht. Sie zerteilten die Welt in sechs Stücke.
Viele zogen in den Kampf. Die meisten kehrten nie zurück... Niemand weiß, wohin sie verschwanden.
In Pyras Land brennt selbst die Luft. Bei jedem Schritt wirbelt Asche auf.
Das Feuer erlosch, die Wellen stiegen. Die Königin des Wassers beobachtet dich aus der Tiefe.
Die Erde bebt. Zwischen den Steinen hört man Gorms Atem.
Der Wind flüstert deinen Namen. Die Macht des Himmels erwartet dich.
Dein Atem gefriert. Im Herzen des Eises erwacht etwas Uraltes.
Das letzte Element: der Blitz. Hinter dem Sturm liegt das Tor zu Kayra.
5 Gegner, 1 Meister
Ein kleiner Funke ist da. Den lösche ich.
Unter meinen Wellen verstummt jeder.
Du dachtest, Berge laufen nicht. Falsch gedacht.
Du kriegst mich nicht. Niemand hält den Wind fest.
Erfrieren tut nicht weh. Du bleibst nur... stehen.
Du hättest vor dem Donner fliehen sollen.
Einen Schritt vor Gorms Tor erklang eine Stimme aus der Dunkelheit...
Dieser Ort ist gefährlich. Was machen Sie hier?
Ich habe Heilkräuter gesammelt. Mein Haus steht gleich neben der Höhle dort.
Bring sie nach Hause
Geh deinen Weg weiter
Tut mir leid. Ich habe keine Zeit, Gorm wartet auf mich.
Ach so? Ich verstehe. Dann geh deines Weges, mein Kind.
Aber das vergesse ich nicht. In deinem schwächsten Moment... sehen wir uns wieder.
Da sind wir. Etwas dunkel, verzeih. Im Kessel kocht meine Suppe.
Deine Güte muss belohnt werden. Hier, trink das. Aus Bergkräutern gemacht.
Danke. Es schmeckt... etwas seltsam.
Mir... dreht sich alles. Was haben Sie... da hineingetan?
Gute Herzen sind so leicht zu täuschen! Schlaf... Dein Platz bei den anderen ist bereit.
Wo bin ich? Diese Leute hier... Alle bewusstlos!
Und wenn schon. Aus dieser Höhle kam noch niemand heraus. Auch du nicht!
HERRIN DER HÖHLE
Wacht auf! Die Hexe ist fort. Ihr seid frei.
Wir waren monatelang hier... Wer dich auch geschickt hat, wir stehen in seiner Schuld.
Wir alle haben der alten Frau geglaubt. Nur du bist stehen geblieben.
Das ist unsere Kraft und der Zauber der Hexe. Beides gehört jetzt dir!
GEHEIME BELOHNUNG FREIGESCHALTET
Geheime Fähigkeit: im Fähigkeiten-Menü ausrüsten
So... meine eigene Figur hat mich übertroffen. Bring es zu Ende.
Du hast mich zwischen den Steinen allein gelassen. Weißt du noch, mein Kind?
Jetzt bist du müde und verwundet. Genau auf diesen Moment habe ich gewartet!
RACHE
Diesmal kennt sie keine Gnade
Besiegt... Aber die Gefangenen in meiner Höhle findet nun niemand mehr!
Hätte ich ihr damals geholfen... vielleicht hätte ich sie retten können.
Jede Wahl hat ihren Preis. Nun bringen wir zu Ende, was wir begonnen haben.
Du bist die beste Geschichte, die ich je schrieb. Die Feder überlasse ich dir.
Kayra wurde eins mit dem Licht. Zum ersten Mal trafen sich sechs Elemente unter einem Himmel.
Die Geretteten aus der Höhle standen an deiner Seite. Niemand würde je wieder allein gehen.
Alle waren frei. Doch von den Gefangenen in der Höhle hörte man nie wieder...
Alle sind gerettet! Jetzt ist Gorm dran.
Zum Boss drehen
Blicktempo (Pad)
Zielhilfe
Y umkehren
halten, Pfeile mit rechtem Stick oder Steuerkreuz zeichnen, loslassen: Zauber wird gewirkt`,
  fr: `Je suis née des cendres. Toi aussi, tu redeviendras cendre.
L'océan n'oublie jamais. Je garde en moi chaque cri noyé.
J'ai dormi mille ans. Qui me réveille le regrette.
Ton souffle m'appartient. Je le reprends quand je veux.
Même le temps gèle en moi. Ton cœur est le prochain.
Un clignement d'œil, et tu es déjà touché.
C'est mon premier jour de garde. Abandonne vite, s'il te plaît !
Mon maître ne m'a jamais appris à boire de l'eau...
Personne n'a passé ce pont sans finir en cendres.
Le pont est à toi. Attention, la rambarde est chaude.
Je suis ta fumée depuis trois jours.
J'étais le chasseur... me voilà la proie. Quelle drôle de journée.
Mon armure a été forgée dans la lave. Et toi, dans quoi ?
Mon armure est fendue, mais ma fierté est encore chaude.
Tu as battu quatre des miens. Je ne suis pas le cinquième, je suis le DERNIER.
Alors allumons le barbecue.
Mon feu s'éteint... Porte mon étincelle, petit.
Tu sais nager ? Sinon, c'est dommage pour toi.
Bloup... En fait, moi non plus je ne savais pas nager.
Même la marée me demande la permission. Pas toi.
La vague s'est retirée. Je me retire aussi.
Mes flèches sont mouillées, mais pointues.
Ma dernière flèche est tombée à la mer. Les poissons vont rire.
Je garde la porte de corail depuis trois cents ans.
Trois cents ans... Je peux enfin m'asseoir.
Je rangerai ton cri sur l'étagère, lui aussi.
Ne fais pas de place, je ne reste pas.
La tempête s'est calmée... Jamais la mer n'a été aussi silencieuse.
J'adore lancer de la boue. Tu es prêt ?
J'ai la tête dans la boue. Au moins, je connais.
J'ai donné un nom à chacune de ces pierres. Ne marche pas dessus !
Prends soin d'Osman... C'est la pierre grise.
J'entendais tes pas à deux kilomètres.
La prochaine fois, viens sur la pointe des pieds. Un peu de tenue.
Mon bouclier a été taillé dans une montagne.
Un bouclier né de la montagne... retourne à la montagne.
Je déteste me battre avant le petit-déjeuner.
On repousse le réveil de cinq minutes ?
Je me rendors... pour mille ans de plus. Pas de bruit.
Tu as vu mon cerf-volant ? Non ? Alors battons-nous.
Mon cerf-volant... le voilà. Merci.
Le vent a murmuré ton nom. Il ne m'a pas plu.
Maintenant, le vent crie ton nom. Bon, il est joli.
Je confie ma flèche à la tempête, et elle te trouve.
Le vent a tourné. Je n'avais pas prévu ça.
La porte des nuages est fermée. Les visites sont terminées.
La porte est restée ouverte. Il va y avoir un courant d'air...
D'un battement d'ailes, je déplace des villages.
Dans les déménagements, tu ferais fortune.
Mes ailes sont fatiguées. Je te confie le ciel.
J-j-je n'ai pas froid, c'est t-t-toi qui trembles !
J'avoue... j'étais gelé.
Tu ne veux pas savoir qui dort sous la glace.
La glace a craqué. Il fait plus clair dedans que je croyais.
La neige efface tes traces. Personne ne te trouvera.
J'ai perdu ma propre piste... Que l'hiver est long.
Mon mur de glace n'a jamais fondu.
Je fonds. C'est étrange, ça me plaît.
Ma couronne est de givre, ma patience est un glacier.
Tu veux une couverture ?
Ta couverture... l'offre tient toujours ?
Mes cheveux sont toujours comme ça, ne demande pas !
Je n'ai plus de pile. Vraiment.
Qui franchit ce fil prend une décharge.
J'ai sauté un fusible. Appelez l'électricien.
On ne fuit pas l'éclair, on compte : un, deux...
...trois. Tu as compté plus vite que moi.
Je garde la porte de la tempête. La sonnette est en panne, elle aussi.
Passe, je t'en prie. La sonnette remarche, tu l'entends ?
Cinq maîtres sont tombés. Tout leur pouvoir est en moi !
Je suis venu te débrancher.
Les lumières s'éteignent... Quelqu'un là-haut t'observe. Fais attention.
Mjölnir est de bonne humeur aujourd'hui. Mauvaise nouvelle pour toi.
Je te connais de quelque part.
L'amitié est une chose, l'arène en est une autre !
HA ! Ce soir, Asgard boira en ton honneur !
Personne n'avait encore gravi l'Olympe par l'escalier.
L'ascenseur était en panne.
Tu redescendras avec la foudre !
Arrête de chauffer mon trône et ramasse ma barbe, petit.
J'ai un trident et de la patience. La patience est épuisée.
Épuisons le trident aussi.
Que les sept mers s'abattent sur toi !
Les mers te laisseront passer. Mais... ne jette rien dedans.
Tout le monde finit par venir à moi. Tu es en avance.
C'est vrai, je n'avais pas rendez-vous.
Cerbère, nous avons de la visite !
Pour la première fois, quelqu'un repart de ma porte. Mon chien t'aime bien.
LA GUERRE ! Enfin quelqu'un qui enfonce la porte !
En fait, la porte était ouverte.
Peu importe ! À L'ATTAQUE !
J'ai gagné mille guerres. La plus belle est celle que j'ai perdue.
Tu perdras dans sept coups. J'ai calculé.
Et le huitième coup, tu l'as calculé ?
...Cette question n'était pas prévue.
L'erreur de calcul est la mienne. Aujourd'hui, c'est toi qui enseignes.
D'abord une chanson, puis une éruption solaire.
On peut passer la chanson ?
Aucun respect pour l'art ! Que le soleil te frappe !
Une corde de ma lyre a cassé... C'était quand même un beau final.
J'ai donné un œil pour la sagesse. C'est avec lui que je t'ai vu.
Et la fin, tu l'as vue aussi ?
Oui. Je me battrai quand même.
Mes corbeaux le raconteront aux neuf mondes. Moi, je le savais déjà.
En fait, je ne suis pas ici. Ou peut-être que si.
Lequel est le vrai ?
Celui que tu n'as pas touché !
Je fais semblant de perdre... Bon, non. Ça fait mal.
Je pèserai ton cœur contre une plume.
J'ai trop mangé au petit-déjeuner, ça compte ?
La balance ne comprend pas les blagues, mortel.
La balance est à l'équilibre. Ton cœur est plus léger. Passe.
Si je ne me lève pas, il n'y a pas de matin !
Alors finissons avant midi.
J'ai l'œil sur toi. Les deux, même.
Le soleil se couche... Ne t'inquiète pas, je me lève encore demain.
J'ai tué le dragon à huit têtes. Toi, tu n'en as qu'une.
Une seule, mais bien remplie.
Tempête, sois mon épée !
J'ai rengainé mon épée. Le vent s'incline devant toi.
Quand la danse commence, l'univers se tait.
Je ne sais pas trop danser.
Alors tu vas apprendre ton dernier pas.
Toute fin est un début. C'est toi qui as mené cette danse.
Je viens de neuf étages sous terre, le soleil m'éblouit.
On tire le rideau ?
Merci, j'ai apporté ma propre obscurité.
Neuf étages à redescendre... L'escalier m'attend encore.
Le ciel est ma tente, les étoiles en sont les clous.
Tu reçois des invités ?
Montre d'abord ton courage, ensuite nous boirons du koumis.
La grâce est à toi. Le ciel écrira ton nom en étoiles.
C'est moi qui t'ai écrit. J'écrirai aussi ta fin.
Il est temps de poser la plume.
Bienvenue à la dernière page.
Ma plume est tombée... Prends-la. La suite, c'est toi qui l'écris.
Tous les six ensemble... et ça n'a pas suffi. Les éléments te saluent.
Jolis cheveux. Quel dommage.
Tu m'as fait laisser mon café.
Encore un héros ?
Je ne suis pas d'humeur aujourd'hui.
Où as-tu trouvé ce costume ?
Ta mère sait que tu es ici ?
Je t'avais vu en rêve.
C'est ta dernière chance de fuir.
Je ne me suis même pas échauffé.
Le silence... puis la tempête.
Le héros d'avant disait pareil.
Appuie vite sur les touches, tu en auras besoin.
Cette scène est à moi !
Hmm. Je te croyais plus grand.
C'est moi qui fais les règles.
C'était ma pause déjeuner, mais bon.
Un point pour ton courage.
Ne cligne pas des yeux.
Tu entends la musique ? C'est beau, non ?
Mes amis m'ont parlé de toi.
Si tu perds, on ne pleure pas.
Prépare-toi. Ou pas.
Ça risque d'être long.
Aujourd'hui, les étoiles sont avec moi.
La nuit ne dort pas. Moi non plus.
Ce sera fini avant que tu clignes des yeux.
Personne ne passe ici.
Vu d'en haut, tout paraît petit.
Ma flèche connaît sa cible.
Garde ton calme. Ou gèle.
Ça va chauffer un peu ici !
J'ai déjà vu ta fin.
Pour mon honneur !
Cible verrouillée.
Les vagues sont derrière moi.
J'ai neuf vies, et toi ?
Ombres, reculez !
Je suis partout à la fois.
Un roc ne bouge pas.
Trouve quelque chose à quoi t'accrocher !
Un monde nouveau, de vieux soucis.
Le dragon en moi s'est réveillé.
L'univers est mon trône.
La lumière marche avec moi.
À votre tour de vous agenouiller.
C'est moi qui écris cette histoire, maintenant.
Plus personne ne restera dans le noir.
Debout, toi qui combats ! Ton histoire ne s'arrête pas ici.
Je suis Thor, maître du tonnerre.
Je te donne encore une chance.
Pendant ce chapitre, tes coups sont 5 FOIS plus forts !
Kayra a effacé l'histoire. Tout recommence... ce héros ne reviendra jamais.
Bonjour. Je suis Kayra, à l'origine de tout. Je t'attendais.
Trente combats, six éléments... J'ai suivi chacun de tes pas.
C'est moi qui les ai créés. Et toi aussi.
Maintenant, je te laisse deux choix.
Soit tu prends le pouvoir de la DESTRUCTION...
...soit tu disparais, tout s'arrête et le jeu recommence.
Les six maîtres sont tous là. Tu ne peux pas fuir !
Leurs âmes sont toutes à moi désormais.
Il ne restera personne.
Toi. Oui, toi, devant l'écran.
C'est toi qui m'as amené jusqu'ici.
Il n'y a plus rien à jouer.
Adieu.
Fais ton choix.
1) PRENDRE LE POUVOIR DE DESTRUCTION
2) REFUSER ET COMBATTRE
L'élément t'a englouti... mais l'histoire n'est pas finie.
Tu es donc réveillé ! Mon poison aurait dû te tuer...
Non ! Mes cages... elles s'ouvrent toutes !
Tout a commencé par une plume. Kayra écrivit six éléments : feu, eau, terre, vent, glace et foudre.
Mais les maîtres des éléments cédèrent à leur pouvoir. Ils brisèrent le monde en six.
Des combattants prirent la route. Beaucoup ne revinrent pas... Nul ne sait où ils ont disparu.
Au pays de Pyra, l'air même brûle. La cendre vole à chaque pas.
Le feu s'est éteint, les vagues ont grandi. La reine des eaux t'observe depuis les profondeurs.
Le sol tremble. Entre les pierres, on entend le souffle de Gorm.
Le vent murmure ton nom. La puissance du ciel t'attend.
Ton souffle gèle. Au cœur de la glace, quelque chose d'ancien s'éveille.
Dernier élément : la foudre. Derrière la tempête se trouve la porte de Kayra.
5 ennemis, 1 maître
Voilà une petite étincelle. Je vais l'éteindre.
Sous mes vagues, tout le monde se tait.
Tu croyais que les montagnes ne marchent pas. Erreur.
Tu ne m'attraperas pas. Personne ne retient le vent.
Geler ne fait pas mal. Simplement... tu t'arrêtes.
Il fallait fuir avant le tonnerre.
À un pas de la porte de Gorm, une voix s'éleva dans le noir...
Cet endroit est dangereux. Que faites-vous ici ?
Je cueillais des herbes. Ma maison est juste à côté de la grotte, là-bas.
Ramène-la chez elle
Continue ta route
Désolé. Je n'ai pas le temps, Gorm m'attend.
Ah bon ? Je comprends. Alors va ton chemin, mon enfant.
Mais je ne l'oublierai pas. Quand tu seras au plus faible... nous nous reverrons.
Nous y voilà. Il fait un peu sombre, pardon. Ma soupe bout dans le chaudron.
Ta bonté mérite récompense. Tiens, bois ça. C'est fait d'herbes de montagne.
Merci. Le goût est... un peu étrange.
J'ai la tête... qui tourne. Qu'avez-vous mis... là-dedans ?
Les bons cœurs sont si faciles à tromper ! Dors... Ta place auprès des autres est prête.
Où suis-je ? Ces combattants... Tous inconscients !
Peu importe. Personne n'est jamais sorti de cette grotte. Toi non plus !
MAÎTRESSE DE LA GROTTE
Réveillez-vous ! La sorcière est partie. Vous êtes libres.
Nous étions ici depuis des mois... Qui que ce soit qui t'envoie, nous lui devons la vie.
Nous avons tous cru cette vieille femme. Toi seul es resté debout.
Voici notre force, et le sort pris à la sorcière. Les deux sont à toi !
RÉCOMPENSE SECRÈTE DÉBLOQUÉE
Capacité secrète : équipe-la dans l'écran Capacités
Alors... le héros que j'ai écrit m'a dépassé. Finis-en.
Tu m'avais laissée seule parmi ces pierres. Tu te souviens, mon enfant ?
Te voilà fatigué, blessé. C'est exactement le moment que j'attendais !
VENGEANCE
Cette fois, elle sera sans pitié
J'ai perdu... Mais plus personne ne trouvera les prisonniers de ma grotte !
Si je l'avais aidée ce jour-là... j'aurais peut-être pu les sauver.
Chaque choix a un prix. Finissons maintenant ce que nous avons commencé.
Tu es la meilleure histoire que j'aie écrite. Je te laisse la plume.
Kayra s'est fondu dans la lumière. Pour la première fois, six éléments partagèrent un même ciel.
Ceux que tu avais sauvés de la grotte étaient à tes côtés. Plus personne ne marcherait seul.
Tout le monde était libre. Mais des prisonniers de la grotte, on n'eut plus jamais de nouvelles...
Ils sont sauvés ! Au tour de Gorm.
Se tourner vers le boss
Vitesse de vue (manette)
Aide à la visée
Inverser Y
maintiens, trace les flèches au stick droit ou à la croix, relâche : le sort part`,
  es: `Nací de las cenizas. Tú también volverás a ser ceniza.
El océano no olvida. Guardo en mí cada grito ahogado.
Dormí mil años. Quien me despierta se arrepiente.
Tu aliento es mío. Lo recupero cuando quiero.
Hasta el tiempo se congela en mí. Tu corazón es el siguiente.
Un parpadeo y ya te habré alcanzado.
Hoy es mi primera guardia. ¡Ríndete rápido, por favor!
Mi maestro nunca me enseñó a beber agua...
Nadie ha cruzado este puente sin acabar en cenizas.
El puente es tuyo. Cuidado, la barandilla quema.
Llevo tres días siguiendo tu humo.
Yo era el cazador... y ahora soy la presa. Qué día tan raro.
Mi armadura se forjó en lava. ¿Y tú, en qué te forjaste?
Mi armadura se rompió, pero mi orgullo sigue caliente.
Venciste a cuatro de los míos. Yo no soy el quinto, soy el ÚLTIMO.
Entonces encendamos la barbacoa.
Mi fuego se apaga... Lleva tú mi chispa, criatura.
¿Sabes nadar? Si no, qué mala suerte.
Glup... La verdad, yo tampoco sabía nadar.
Hasta la marea me pide permiso. Tú no.
La ola se retiró. Yo también me retiro.
Mis flechas están mojadas, pero afiladas.
Mi última flecha cayó al mar. Ahora los peces se reirán.
Llevo trescientos años guardando la puerta de coral.
Trescientos años... Por fin puedo sentarme.
También pondré tu grito en el estante.
No hagas sitio, no me quedo.
La tormenta amainó... Nunca había oído el mar tan callado.
Me encanta tirar barro. ¿Empezamos?
Tengo la cara en el barro. Al menos me resulta familiar.
Le puse nombre a cada una de estas piedras. ¡No las pises!
Cuida de Osman... Es la piedra gris.
Oí tus pasos a dos kilómetros.
La próxima vez ven de puntillas, por educación.
Mi escudo se talló de una montaña.
El escudo que salió de la montaña... vuelve a la montaña.
Odio pelear antes del desayuno.
¿Retrasamos la alarma cinco minutos?
Vuelvo a dormir... esta vez otros mil años. No hagas ruido.
¿Has visto mi cometa? ¿No? Entonces peleemos.
Mi cometa... ahí está. Gracias.
El viento susurró tu nombre. No me gustó.
Ahora el viento grita tu nombre. Vale, es bonito.
Le entrego mi flecha a la tormenta y ella te encuentra.
El viento cambió. Eso no lo había calculado.
La puerta de las nubes está cerrada. Se acabó la hora de visita.
La puerta quedó abierta. Habrá corriente...
Con un aleteo mío se mudan aldeas enteras.
Con una empresa de mudanzas te harías de oro.
Mis alas están cansadas. Ahora el cielo queda a tu cuidado.
Y-y-yo no tengo frío, ¡t-t-tú estás temblando!
Lo confieso... tenía mucho frío.
No quieres saber quién hay bajo el hielo.
El hielo se rompió. Dentro hay más luz de lo que pensaba.
La nieve cubre tus huellas. Nadie te encontrará.
Perdí mi propio rastro... Qué largo es el invierno.
Mi muro de hielo nunca se ha derretido.
Me derrito. Qué raro, me gusta.
Mi corona es de escarcha; mi paciencia, un glaciar.
¿Quieres una manta?
Lo de la manta... ¿sigue en pie?
Mi pelo siempre está así, ¡no preguntes!
Me quedé sin pila. De verdad.
Quien pase este cable se lleva un calambre.
Se me fundió un fusible. Llamad al electricista.
Del rayo no se huye, solo se cuenta: uno, dos...
...tres. Contaste más rápido que yo.
Yo guardo la puerta de la tormenta. El timbre tampoco funciona.
Pasa, adelante. El timbre ya funciona, ¿lo oyes?
Cinco maestros cayeron. ¡Todo su poder está en mí!
Vengo a desenchufarte.
Las luces se apagan... Alguien te observa desde arriba. Ten cuidado.
Mjölnir está de buen humor hoy. Malas noticias para ti.
Te conozco de algo.
¡Una cosa es la amistad y otra la arena!
¡JA! ¡Esta noche Asgard beberá en tu honor!
Nadie había subido al Olimpo por las escaleras.
El ascensor estaba averiado.
¡Bajarás con un rayo!
Deja de calentar mi trono y recoge mi barba, criatura.
Tengo un tridente y paciencia. La paciencia se acabó.
Pues acabemos también con el tridente.
¡Que los siete mares caigan sobre ti!
Los mares te abrirán paso. Pero... no tires basura.
Al final todos vienen a mí. Llegas pronto.
Es verdad, no tenía cita.
¡Cerbero, tenemos visita!
Es la primera vez que alguien vuelve de mi puerta. A mi perro le gustas.
¡GUERRA! ¡Por fin alguien abre la puerta de una patada!
En realidad, estaba abierta.
¡Da igual! ¡AL ATAQUE!
Gané mil guerras. La más hermosa fue la que perdí.
Perderás en siete jugadas. Lo he calculado.
¿Y calculaste la octava?
...Esa pregunta no estaba en el plan.
El error de cálculo es mío. Hoy la lección la das tú.
Primero una canción, luego una llamarada solar.
¿Podemos saltarnos la canción?
¡Qué falta de respeto al arte! ¡Que te golpee el sol!
Se rompió una cuerda de mi lira... Aun así, fue un bonito final.
Di un ojo por la sabiduría. Con ese ojo te vi.
¿Y viste también el final?
Lo vi. Lucharé de todos modos.
Mis cuervos lo contarán en los nueve mundos. Yo ya lo sabía.
En realidad no estoy aquí. O puede que sí.
¿Cuál es el de verdad?
¡El que no golpeaste!
Estoy fingiendo que pierdo... Vale, no. Eso dolió.
Pesaré tu corazón contra una pluma.
He desayunado demasiado, ¿eso cuenta?
La balanza no entiende de bromas, mortal.
La balanza está en equilibrio. Tu corazón pesa menos. Pasa.
¡Si yo no salgo, no amanece!
Entonces acabemos antes del mediodía.
Te tengo echado el ojo. Los dos.
El sol se pone... Tranquilidad, mañana vuelvo a salir.
Maté al dragón de ocho cabezas. Tú solo tienes una.
Una, pero bien amueblada.
¡Tormenta, sé mi espada!
He envainado mi espada. El viento se inclina ante ti.
Cuando empieza la danza, el universo calla.
A mí bailar no se me da muy bien.
Entonces aprenderás tu último paso.
Toda destrucción es un comienzo. Este baile lo dirigiste tú.
Vengo de nueve pisos bajo tierra, el sol me deslumbra.
¿Corremos la cortina?
Gracias, ya he traído yo la oscuridad.
Otra vez nueve pisos abajo... Las escaleras me esperan.
El cielo es mi tienda y las estrellas, sus clavos.
¿Aceptas visitas?
Primero demuestra tu valor, luego beberemos kumis.
La bendición ya es tuya. El cielo escribirá tu nombre con estrellas.
Yo te escribí. También escribiré tu final.
Es hora de soltar la pluma.
Te doy la bienvenida a la última página.
Se me cayó la pluma... Tómala. A partir de aquí escribes tú.
Los seis juntos... y aun así no bastó. Los elementos te saludan.
Bonito pelo. Qué lástima.
Me has hecho dejar el café a medias.
¿Otra vez un héroe?
Hoy no estoy de humor.
¿De dónde sacaste ese traje?
¿Tu madre sabe que estás aquí?
Te vi en un sueño.
Es tu última oportunidad de huir.
Ni siquiera he calentado.
Silencio... y luego la tormenta.
Eso mismo dijo el héroe anterior.
Pulsa rápido las teclas, te hará falta.
¡Este escenario es mío!
Hmm. Te imaginaba con más altura.
Las reglas las pongo yo.
Era mi hora de comer, pero bueno.
Un punto por tu valor.
No parpadees.
¿Oyes la música? Bonita, ¿verdad?
Mis amigos me hablaron de ti.
Si pierdes, nada de llorar.
Prepárate. O no.
Esto va para largo.
Hoy las estrellas están de mi parte.
La noche no duerme. Yo tampoco.
Acabará antes de que parpadees.
Por aquí no pasa nadie.
Desde arriba todo parece pequeño.
Mi flecha conoce su blanco.
Mantén la calma. O congélate.
¡Esto se va a calentar un poco!
Ya he visto tu final.
¡Por mi honor!
Objetivo fijado.
Las olas me respaldan.
Tengo nueve vidas, ¿y tú?
¡Atrás, sombras!
Estoy en todas partes a la vez.
Una roca no se mueve.
¡Busca algo a lo que agarrarte!
Un mundo nuevo, viejos problemas.
El dragón que llevo dentro ha despertado.
El universo es mi trono.
La luz camina conmigo.
Ahora os toca a vosotros arrodillaros.
Ahora esta historia la escribo yo.
Nadie volverá a quedarse en la oscuridad.
¡Levántate y lucha! Tu historia no acaba aquí.
Soy Thor, señor del trueno.
Te doy una oportunidad más.
¡En este capítulo tus golpes son 5 VECES más fuertes!
Kayra borró la historia. Todo empieza de nuevo... ese héroe no volverá jamás.
Hola. Soy Kayra, el origen de todo. Te estaba esperando.
Treinta batallas, seis elementos... He seguido cada uno de tus pasos.
Yo los creé. Y a ti también.
Ahora te daré dos opciones.
O aceptas el poder de la DESTRUCCIÓN...
...o desapareces, todo termina y el juego vuelve a empezar.
Los seis maestros están aquí. ¡No tienes escapatoria!
Ahora todas sus almas son mías.
No quedará nadie.
Tú. Sí, tú, delante de la pantalla.
Tú me trajiste hasta aquí.
Ya no queda nada que jugar.
Adiós.
Elige.
1) ACEPTA EL PODER DE LA DESTRUCCIÓN
2) RECHÁZALO Y LUCHA
El elemento te engulló... pero la historia no ha terminado.
¡Así que despertaste! Mi veneno debería haberte matado...
¡No! Mis jaulas... ¡se están abriendo todas!
Todo empezó con una pluma. Kayra escribió seis elementos: fuego, agua, tierra, viento, hielo y rayo.
Pero los maestros de los elementos cedieron a su poder. Partieron el mundo en seis.
Muchos guerreros partieron. La mayoría no volvió... Nadie sabe dónde desaparecieron.
En la tierra de Pyra arde hasta el aire. A cada paso vuela la ceniza.
El fuego se apagó, las olas crecieron. La reina del agua te observa desde las profundidades.
La tierra tiembla. Entre las piedras se oye la respiración de Gorm.
El viento susurra tu nombre. El poder del cielo te espera.
Tu aliento se congela. En el corazón del hielo despierta algo antiguo.
El último elemento: el rayo. Tras la tormenta está la puerta de Kayra.
5 enemigos, 1 maestro
Ha llegado una pequeña chispa. Yo la apagaré.
Bajo mis olas todos callan.
Creías que las montañas no caminan. Te equivocaste.
No puedes atraparme. Nadie sujeta el viento.
Congelarse no duele. Solo... te detienes.
Debiste huir antes del trueno.
A un paso de la puerta de Gorm, se oyó una voz en la oscuridad...
Este lugar es peligroso. ¿Qué hace usted aquí?
Recogía hierbas curativas. Mi casa está justo al lado de esa cueva.
Llévala a su casa
Sigue tu camino
Lo siento. No tengo tiempo, Gorm me espera.
¿Ah, sí? Entiendo. Entonces sigue tu camino, criatura.
Pero no lo olvidaré. En tu momento más débil... volveremos a vernos.
Ya llegamos. Está algo oscuro, perdona. Mi sopa hierve en el caldero.
No puedo dejar tu bondad sin recompensa. Toma, bebe esto. Es de hierbas de montaña.
Gracias. Sabe... un poco raro.
La cabeza... me da vueltas. ¿Qué le ha echado... a esto?
¡Qué fácil es engañar a los buenos! Duerme... Tu sitio junto a los demás está listo.
¿Dónde estoy? Estos guerreros... ¡Están todos inconscientes!
Da igual. Nadie ha salido jamás de esta cueva. ¡Tú tampoco saldrás!
DUEÑA DE LA CUEVA
¡Despertad! La bruja se ha ido. Ya sois libres.
Llevábamos meses aquí... Quienquiera que te haya enviado, estamos en deuda.
Todos creímos a esa anciana. Pero solo tú quedaste en pie.
Esta es nuestra fuerza, y el hechizo que le quitamos a la bruja. ¡Ahora son tuyos!
RECOMPENSA SECRETA DESBLOQUEADA
Habilidad secreta: equípala en Habilidades
Así que... el héroe que escribí me ha superado. Acaba ya.
Me dejaste sola entre aquellas piedras. ¿Te acuerdas, criatura?
Ahora tienes cansancio y heridas. ¡Justo el momento que esperaba!
VENGANZA
Esta vez no tendrá piedad
He perdido... ¡Pero ya nadie encontrará a los guerreros de mi cueva!
Si la hubiera ayudado aquel día... quizá habría podido salvarlos.
Toda elección tiene un precio. Ahora terminemos lo que empezamos.
Eres la mejor historia que he escrito. Te dejo la pluma.
Kayra se fundió con la luz. Por primera vez, seis elementos compartieron un mismo cielo.
Los guerreros que salvaste de la cueva estaban a tu lado. Nadie volvería a caminar en soledad.
Todos eran libres. Pero de los guerreros de la cueva nunca más se supo...
¡Los guerreros están a salvo! Ahora le toca a Gorm.
Girar hacia el jefe
Velocidad de cámara (mando)
Ayuda de puntería
Invertir Y
mantén, dibuja las flechas con el stick derecho o la cruceta y suelta: se lanza el hechizo`,
  pt: `Nasci das cinzas. Você também voltará a ser cinza.
O oceano não esquece. Guardo em mim cada grito afogado.
Dormi mil anos. Quem me acorda se arrepende.
Seu fôlego é meu. Eu o tomo de volta quando quiser.
Até o tempo congela em mim. Seu coração é o próximo.
Basta piscar, e você já foi atingido.
Hoje é meu primeiro turno. Desista logo, por favor!
Meu mestre nunca me ensinou a beber água...
Ninguém cruzou esta ponte sem virar cinza.
A ponte é sua. Cuidado, o corrimão está quente.
Sigo a sua fumaça há três dias.
Eu era o caçador... virei a caça. Que dia estranho.
Minha armadura foi forjada na lava. E você, foi forjado em quê?
Minha armadura rachou, mas meu orgulho ainda está quente.
Você passou por quatro dos meus. Não sou o quinto, sou o ÚLTIMO.
Então vamos acender a churrasqueira.
Meu fogo está se apagando... Leve a minha centelha, criança.
Sabe nadar? Se não sabe, azar o seu.
Blup... Na verdade, eu também não sabia nadar.
Até a maré me pede licença. Você não pediu.
A onda recuou. Eu também vou recuar.
Minhas flechas estão molhadas, mas afiadas.
Minha última flecha caiu no mar. Agora os peixes vão rir.
Guardo o portão de coral há trezentos anos.
Trezentos anos... Finalmente posso me sentar.
Vou colocar o seu grito na prateleira também.
Não abra espaço, eu não vou ficar.
A tempestade passou... Nunca ouvi o mar tão silencioso.
Adoro jogar lama. Tudo pronto?
Estou com a cara na lama. Pelo menos é familiar.
Dei nome a cada uma destas pedras. Não pise nelas!
Cuide bem do Osman... É aquela pedra cinza.
Ouvi seus passos a dois quilômetros daqui.
Da próxima vez venha na ponta dos pés, por educação.
Meu escudo foi cortado de uma montanha.
O escudo que veio da montanha... volta para a montanha.
Detesto lutar antes do café da manhã.
Vamos adiar o despertador por cinco minutos?
Vou voltar a dormir... desta vez, mais mil anos. Não faça barulho.
Você viu a minha pipa? Não? Então vamos lutar.
Minha pipa... olha ela ali. Obrigado.
O vento sussurrou o seu nome. Não gostei.
Agora o vento grita o seu nome. Tá bom, é bonito.
Entrego minha flecha à tempestade, e ela encontra você.
O vento mudou de direção. Isso eu não calculei.
O portão das nuvens está fechado. Acabou o horário de visita.
O portão ficou aberto. Vai dar corrente de ar...
Com um bater de asas, eu mudo aldeias de lugar.
Com uma empresa de mudanças você ficaria rico.
Minhas asas se cansaram. Agora o céu está em suas mãos.
E-e-eu não estou com frio, v-v-você é que está tremendo!
Eu confesso... estava morrendo de frio.
Você não vai querer saber quem está debaixo do gelo.
O gelo rachou. Lá dentro é mais claro do que eu pensava.
A neve cobre as suas pegadas. Ninguém vai achar você.
Perdi o meu próprio rastro... Que inverno comprido.
Minha parede de gelo nunca derreteu.
Estou derretendo. Estranho, gostei.
Minha coroa é de geada, minha paciência é uma geleira.
Quer um cobertor?
Aquele cobertor... a oferta ainda vale?
Meu cabelo é sempre assim, nem pergunte!
Minha pilha acabou. De verdade.
Quem passa por este fio leva um choque.
Queimou o meu fusível. Chamem o eletricista.
Do raio não se foge, só se conta: um, dois...
...três. Você contou mais rápido do que eu.
Eu guardo o portão da tempestade. A campainha também não funciona.
Pode passar. A campainha voltou a funcionar, está ouvindo?
Cinco mestres caíram. Todo o poder deles está em mim!
Vim tirar você da tomada.
As luzes se apagam... Alguém lá em cima observa você. Cuidado.
Mjölnir está de bom humor hoje. Má notícia para você.
Eu conheço você de algum lugar.
Amizade é uma coisa, arena é outra!
HA! Hoje à noite, Asgard bebe em sua honra!
Ninguém tinha subido o Olimpo pela escada antes de você.
O elevador estava quebrado.
Você vai descer com um raio!
Pare de esquentar meu trono e recolha a minha barba, criança.
Tenho um tridente e tenho paciência. A paciência acabou.
Então vamos acabar com o tridente também.
Que os sete mares caiam sobre você!
Os mares vão lhe dar passagem. Só... não jogue lixo.
No fim, todos vêm a mim. Você chegou cedo.
É verdade, eu não tinha hora marcada.
Cérbero, temos visita!
É a primeira vez que alguém volta do meu portão. Meu cão gostou de você.
GUERRA! Finalmente alguém arrombou a porta!
Na verdade, a porta estava aberta.
Tanto faz! ATACAR!
Venci mil guerras. A mais bela foi a que perdi.
Você perderá em sete jogadas. Eu calculei.
Calculou a oitava jogada também?
...Essa pergunta não estava no plano.
O erro de cálculo foi meu. Hoje é você quem ensina.
Primeiro uma canção, depois uma explosão solar.
Podemos pular a canção?
Que desrespeito à arte! Que o sol castigue você!
Arrebentou uma corda da minha lira... Ainda assim, foi um belo final.
Dei um olho em troca de sabedoria. Com esse olho eu vi você.
E viu o final também?
Vi. Mesmo assim, vou lutar.
Meus corvos contarão isso aos nove mundos. Eu já sabia.
Na verdade, eu não estou aqui. Ou estou.
Qual é o verdadeiro?
O que você não acertou!
Estou fingindo que perdi... Tá, não estou. Doeu.
Vou pesar o seu coração contra uma pluma.
Exagerei no café da manhã, isso conta?
A balança não entende piadas, mortal.
A balança está em equilíbrio. Seu coração é mais leve. Passe.
Se eu não nascer, não amanhece!
Então vamos terminar até o meio-dia.
Estou de olho em você. Com os dois.
O sol se põe... Não se preocupe, amanhã eu nasço de novo.
Matei o dragão de oito cabeças. Você só tem uma.
Uma, mas bem cheia.
Tempestade, seja a minha espada!
Guardei a minha espada. O vento se curva diante de você.
Quando a dança começa, o universo se cala.
Eu não sou de dançar muito.
Então vai aprender o seu último passo.
Toda destruição é um começo. Quem conduziu esta dança foi você.
Vim de nove andares debaixo da terra, o sol me ofusca.
Fechamos a cortina?
Obrigado, eu trouxe a minha própria escuridão.
Vou descer nove andares... As escadas me esperam de novo.
O céu é a minha tenda, as estrelas são os pregos dela.
Você recebe visitas?
Primeiro mostre a sua coragem, depois bebemos kumis.
A bênção agora é sua. O céu escreverá o seu nome com estrelas.
Eu escrevi você. Também escreverei o seu fim.
É hora de largar a caneta.
Boas-vindas à última página.
Minha caneta caiu... Pegue. Daqui em diante, escreva você.
Nós seis juntos... e mesmo assim não bastou. Os elementos saúdam você.
Belo cabelo. Que pena.
Você me fez largar o café pela metade.
Mais um herói?
Hoje não estou no clima.
Onde você arranjou essa fantasia?
Sua mãe sabe que você está aqui?
Eu vi você em um sonho.
Sua última chance de fugir.
Eu nem me aqueci ainda.
Silêncio... e depois a tempestade.
O último herói disse a mesma coisa.
Aperte as teclas depressa, você vai precisar.
Este palco é meu!
Hmm. Achei que você fosse mais alto.
Quem faz as regras sou eu.
Era a minha hora do almoço, mas tudo bem.
Um ponto pela coragem.
Não pisque.
Está ouvindo a música? Bonita, não é?
Meus amigos me falaram de você.
Se perder, não vale chorar.
Prepare-se. Ou não.
Isto vai demorar um pouco.
Hoje as estrelas estão do meu lado.
A noite não dorme. Eu também não.
Vai acabar antes de você piscar.
Ninguém passa daqui.
De cima, tudo parece pequeno.
Minha flecha conhece o alvo.
Fique frio. Ou congele.
As coisas vão esquentar um pouco!
Eu já vi o seu fim.
Pela minha honra!
Alvo travado.
As ondas estão comigo.
Eu tenho nove vidas, e você?
Sombras, afastem-se!
Estou em todos os lugares ao mesmo tempo.
Uma rocha não sai do lugar.
Ache algo em que se segurar!
Um mundo novo, velhos problemas.
O dragão dentro de mim despertou.
O universo é o meu trono.
A luz caminha comigo.
Agora é a vez de vocês se ajoelharem.
Agora quem escreve esta história sou eu.
Ninguém mais ficará na escuridão.
Levante-se e lute! Sua história não acaba aqui.
Eu sou Thor, senhor do trovão.
Eu lhe dou mais uma chance.
Neste capítulo, seus golpes são 5 VEZES mais fortes!
Kayra apagou a história. Tudo recomeça... aquele herói nunca mais voltará.
Olá. Eu sou Kayra, a origem de tudo. Estava à sua espera.
Trinta batalhas, seis elementos... Acompanhei cada passo seu.
Fui eu que os criei. E você também.
Agora vou lhe dar duas opções.
Ou você aceita o poder da DESTRUIÇÃO...
...ou desaparece, tudo acaba e o jogo recomeça.
Os seis mestres estão todos aqui. Você não tem para onde fugir!
Agora as almas de todos são minhas.
Não restará ninguém.
Você. Sim, você aí na frente da tela.
Foi você que me trouxe até aqui.
Não há mais nada para jogar.
Adeus.
Faça a sua escolha.
1) ACEITE O PODER DA DESTRUIÇÃO
2) RECUSE E LUTE
O elemento engoliu você... mas a história não acabou.
Então você acordou! Meu veneno devia ter matado você...
Não! Minhas jaulas... estão todas se abrindo!
Tudo começou com uma caneta. Kayra escreveu seis elementos: fogo, água, terra, vento, gelo e raio.
Mas os mestres dos elementos cederam ao próprio poder. Partiram o mundo em seis.
Guerreiros partiram em viagem. Muitos não voltaram... Ninguém sabe onde desapareceram.
Na terra de Pyra, até o ar queima. As cinzas voam a cada passo.
O fogo se apagou, as ondas subiram. A rainha das águas observa você das profundezas.
A terra treme. Entre as pedras se ouve a respiração de Gorm.
O vento sussurra o seu nome. O poder do céu espera por você.
Seu fôlego congela. No coração do gelo, algo antigo desperta.
O último elemento: o raio. Atrás da tempestade está o portão de Kayra.
5 inimigos, 1 mestre
Chegou uma pequena faísca. Eu vou apagá-la.
Debaixo das minhas ondas, todos se calam.
Você achava que montanhas não andam. Enganou-se.
Você não me pega. Ninguém segura o vento.
Congelar não dói. Você só... para.
Devia ter fugido antes do trovão.
A um passo do portão de Gorm, ouviu-se uma voz na escuridão...
Este lugar é perigoso. O que a senhora faz aqui?
Eu colhia ervas medicinais. Minha casa fica bem ao lado daquela caverna.
Leve-a para casa
Siga o seu caminho
Sinto muito. Não tenho tempo, Gorm me espera.
É mesmo? Entendo. Então siga o seu caminho, criança.
Mas não vou esquecer. No seu momento mais fraco... nos veremos de novo.
Chegamos. Está meio escuro, desculpe. Minha sopa ferve no caldeirão.
Não posso deixar sua bondade sem recompensa. Tome, beba. Fiz com ervas da montanha.
Obrigado. O gosto é... um pouco estranho.
Minha cabeça... está girando. O que a senhora pôs... aqui dentro?
Como é fácil enganar os bondosos! Durma... Seu lugar junto dos outros está pronto.
Onde estou? Estes guerreiros... Estão todos desmaiados!
Tanto faz. Ninguém jamais saiu desta caverna. Você também não vai sair!
SENHORA DA CAVERNA
Acordem! A bruxa se foi. Vocês estão livres.
Estávamos aqui há meses... Seja quem for que enviou você, temos uma dívida de gratidão.
Todos nós acreditamos naquela velha. Só você ficou de pé.
Esta é a nossa força, e o feitiço que tiramos da bruxa. Agora os dois são seus!
RECOMPENSA SECRETA DESBLOQUEADA
Habilidade secreta: equipe-a na tela Habilidades
Então... o herói que escrevi me superou. Acabe logo com isso.
Você me deixou sozinha entre aquelas pedras. Lembra, criança?
Agora você tem cansaço e feridas. Era este o momento que eu esperava!
VINGANÇA
Desta vez, ela não terá piedade
Perdi... Mas agora ninguém mais achará os guerreiros da minha caverna!
Se eu a tivesse ajudado naquele dia... talvez pudesse tê-los salvado.
Toda escolha tem um preço. Agora vamos terminar o que começamos.
Você é a melhor história que já escrevi. Deixo a caneta com você.
Kayra se misturou à luz. Pela primeira vez, seis elementos dividiram o mesmo céu.
Os guerreiros que você salvou da caverna estavam ao seu lado. Ninguém mais andaria sozinho.
Todos estavam livres. Mas dos guerreiros da caverna nunca mais se teve notícia...
Os guerreiros estão salvos! Agora é a vez de Gorm.
Virar para o chefe
Velocidade da câmera (controle)
Ajuda de mira
Inverter Y
segure, desenhe as setas com o analógico direito ou o direcional e solte: o feitiço é lançado`,
  it: `Sono nata dalle ceneri. Anche tu tornerai cenere.
L'oceano non dimentica. Custodisco ogni grido annegato.
Ho dormito mille anni. Chi mi sveglia se ne pente.
Il tuo respiro è mio. Me lo riprendo quando voglio.
Perfino il tempo gela in me. Ora tocca al tuo cuore.
Un battito di ciglia e ti avrò già colpito.
Oggi è il mio primo turno. Arrenditi in fretta, per favore!
Il mio maestro non mi ha mai insegnato a bere acqua...
Nessuno ha passato questo ponte senza diventare cenere.
Il ponte è tuo. Attento, la ringhiera scotta.
Seguo il tuo fumo da tre giorni.
Ero il cacciatore... ora sono la preda. Che strana giornata.
La mia armatura è stata forgiata nella lava. E tu, in cosa?
La mia armatura si è incrinata, ma l'orgoglio è ancora caldo.
Hai superato quattro dei miei. Io non sono il quinto, sono l'ULTIMO.
Allora accendiamo la griglia.
Il mio fuoco si spegne... Porta tu la mia scintilla.
Sai nuotare? Se no, peggio per te.
Blub... In realtà nemmeno io sapevo nuotare.
Perfino la marea mi chiede il permesso. Tu no.
L'onda si è ritirata. Mi ritiro anch'io.
Le mie frecce sono bagnate, ma affilate.
La mia ultima freccia è caduta in mare. Ora i pesci rideranno.
Da trecento anni sorveglio la porta di corallo.
Trecento anni... Finalmente posso sedermi.
Metterò sullo scaffale anche il tuo grido.
Non fare spazio, non mi fermo.
La tempesta è finita... Non ho mai sentito il mare così silenzioso.
Adoro lanciare fango. Cominciamo?
Ho la faccia nel fango. Almeno è di famiglia.
Ho dato un nome a ognuna di queste pietre. Non calpestarle!
Abbi cura di Osman... È la pietra grigia.
Sentivo i tuoi passi da due chilometri.
La prossima volta vieni in punta di piedi, è buona educazione.
Il mio scudo è stato tagliato da una montagna.
Uno scudo nato dalla montagna... torna alla montagna.
Odio combattere prima di colazione.
Rimandiamo la sveglia di cinque minuti?
Torno a dormire... stavolta altri mille anni. Non fare rumore.
Hai visto il mio aquilone? No? Allora combattiamo.
Il mio aquilone... eccolo lì. Grazie.
Il vento ha sussurrato il tuo nome. Non mi è piaciuto.
Ora il vento urla il tuo nome. E va bene, è bello.
Affido la mia freccia alla tempesta, e lei ti trova.
Il vento è cambiato. Non l'avevo proprio calcolato.
La porta delle nuvole è chiusa. L'orario di visita è finito.
La porta è rimasta aperta. Ci sarà corrente...
Con un battito d'ali sposto interi villaggi.
Con i traslochi faresti fortuna.
Le mie ali sono stanche. Ora il cielo è affidato a te.
I-i-io non ho freddo, sei t-t-tu che tremi!
Lo confesso... avevo un gran freddo.
Non vuoi sapere chi c'è sotto il ghiaccio.
Il ghiaccio si è rotto. Dentro c'è più luce di quanto pensassi.
La neve copre le tue tracce. Nessuno ti troverà.
Ho perso le mie stesse tracce... Com'è lungo l'inverno.
Il mio muro di ghiaccio non si è mai sciolto.
Mi sto sciogliendo. Strano, mi piace.
La mia corona è di brina, la mia pazienza è un ghiacciaio.
Vuoi una coperta?
Quella coperta... l'offerta è ancora valida?
I miei capelli sono sempre così, non chiedere!
Ho la batteria scarica. Davvero.
Chi supera questo filo prende la scossa.
Mi è saltato un fusibile. Chiamate l'elettricista.
Dal fulmine non si scappa, si conta soltanto: uno, due...
...tre. Hai contato più in fretta di me.
Io sorveglio la porta della tempesta. Neanche il campanello funziona.
Passa pure. Il campanello ora funziona, lo senti?
Cinque signori sono caduti. Tutto il loro potere è in me!
Sono qui per staccarti la spina.
Le luci si spengono... Qualcuno lassù ti osserva. Fai attenzione.
Oggi Mjölnir è di buon umore. Brutte notizie per te.
Io ti conosco, da qualche parte.
L'amicizia è una cosa, l'arena è un'altra!
AH! Stanotte ad Asgard si berrà in tuo onore!
Nessuno era mai salito sull'Olimpo dalle scale.
L'ascensore era guasto.
Scenderai insieme al fulmine!
Smettila di scaldarmi il trono e raccogli la mia barba.
Ho un tridente e ho pazienza. La pazienza è finita.
Allora finiamo anche il tridente.
Che i sette mari ti piombino addosso!
I mari ti lasceranno passare. Solo... non buttarci rifiuti.
Alla fine tutti vengono da me. Sei in anticipo.
È vero, non avevo appuntamento.
Cerbero, abbiamo visite!
È la prima volta che qualcuno torna dalla mia porta. Piaci al mio cane.
GUERRA! Finalmente qualcuno sfonda la porta a calci!
Veramente era aperta.
Non importa! ALL'ATTACCO!
Ho vinto mille guerre. La più bella è quella che ho perso.
Perderai in sette mosse. L'ho calcolato.
Hai calcolato anche l'ottava?
...Questa domanda non era nei piani.
L'errore di calcolo è mio. Oggi sei tu a insegnare.
Prima una canzone, poi un'eruzione solare.
Possiamo saltare la canzone?
Che mancanza di rispetto per l'arte! Che il sole ti colpisca!
Si è rotta una corda della mia lira... È stato comunque un bel finale.
Ho dato un occhio per la saggezza. Con quell'occhio ti ho visto.
E hai visto anche il finale?
Sì. Combatterò lo stesso.
I miei corvi lo racconteranno ai nove mondi. Io lo sapevo già.
In realtà io non sono qui. O forse sì.
Qual è quello vero?
Quello che non hai colpito!
Sto fingendo di aver perso... Va bene, no. Ha fatto male.
Peserò il tuo cuore con una piuma.
Ho esagerato a colazione, conta?
La bilancia non capisce gli scherzi, mortale.
La bilancia è in equilibrio. Il tuo cuore è più leggero. Passa.
Se io non sorgo, non viene mattina!
Allora finiamo entro mezzogiorno.
Ti tengo d'occhio. Con tutti e due.
Il sole tramonta... Tranquillità, domani sorgo di nuovo.
Ho ucciso il drago a otto teste. Tu ne hai una sola.
Una, ma piena.
Tempesta, sii la mia spada!
Ho rinfoderato la spada. Il vento si inchina a te.
Quando comincia la danza, l'universo tace.
Io non sono granché a ballare.
Allora imparerai il tuo ultimo passo.
Ogni distruzione è un inizio. Questa danza l'hai guidata tu.
Vengo da nove piani sottoterra, il sole mi acceca.
Tiriamo la tenda?
Grazie, il buio l'ho portato io.
Altri nove piani in giù... Le scale mi aspettano ancora.
Il cielo è la mia tenda, le stelle sono i suoi chiodi.
Accetti ospiti?
Prima mostra il tuo coraggio, poi berremo kumis.
La benedizione ora è tua. Il cielo scriverà il tuo nome con le stelle.
Io ti ho scritto. Scriverò anche la tua fine.
È ora di posare la penna.
Ecco l'ultima pagina. Accomodati.
Mi è caduta la penna... Prendila. D'ora in poi scrivi tu.
Tutti e sei insieme... e non è bastato. Gli elementi ti salutano.
Bei capelli. Che peccato.
Mi hai fatto lasciare il caffè a metà.
Un altro eroe?
Oggi non sono proprio in vena.
Dove hai preso quel costume?
Tua madre sa che sei qui?
Ti avevo visto in sogno.
È la tua ultima occasione per scappare.
Non mi sono neanche scaldato.
Silenzio... e poi la tempesta.
Lo diceva anche l'eroe di prima.
Premi i tasti in fretta, ti servirà.
Questo palco è mio!
Hmm. Credevo avessi qualche centimetro in più.
Le regole le faccio io.
Era la mia pausa pranzo, ma va bene.
Un punto per il coraggio.
Non battere ciglio.
Senti la musica? Bella, vero?
I miei amici mi hanno parlato di te.
Se perdi, niente lacrime.
Preparati. Oppure no.
Mi sa che andrà per le lunghe.
Oggi le stelle sono dalla mia parte.
La notte non dorme. Io nemmeno.
Finirà prima che tu batta ciglio.
Da qui non passa nessuno.
Dall'alto tutto sembra piccolo.
La mia freccia conosce il bersaglio.
Mantieni la calma. O congela.
Qui si scalderà un po' l'aria!
Ho già visto la tua fine.
Per il mio onore!
Bersaglio agganciato.
Le onde sono con me.
Io ho nove vite, e tu?
Ombre, indietro!
Sono ovunque nello stesso momento.
Una roccia non si sposta.
Trova qualcosa a cui aggrapparti!
Un mondo nuovo, vecchi guai.
Il drago dentro di me si è svegliato.
L'universo è il mio trono.
La luce cammina con me.
Ora tocca a voi inginocchiarvi.
Adesso questa storia la scrivo io.
Nessuno resterà mai più nel buio.
Alzati e combatti! La tua storia non finisce qui.
Sono Thor, signore del tuono.
Ti do un'altra possibilità.
In questo capitolo i tuoi colpi sono 5 VOLTE più forti!
Kayra ha cancellato la storia. Tutto ricomincia... quell'eroe non tornerà mai più.
Ciao. Sono Kayra, l'origine di tutto. Ti aspettavo.
Trenta battaglie, sei elementi... Ho seguito ogni tuo passo.
Li ho creati io. E ho creato anche te.
Ora ti offro due scelte.
O accetti il potere della DISTRUZIONE...
...o sparisci, tutto finisce e il gioco ricomincia.
I sei signori sono tutti qui. Non hai scampo!
Ora le loro anime sono tutte mie.
Non resterà nessuno.
Tu. Sì, tu davanti allo schermo.
Sei tu che mi hai portato fin qui.
Non c'è più niente da giocare.
Addio.
Fai la tua scelta.
1) ACCETTA IL POTERE DELLA DISTRUZIONE
2) RIFIUTA E COMBATTI
L'elemento ti ha inghiottito... ma la storia non è finita.
E così ti sei svegliato! Il mio veleno doveva ucciderti...
No! Le mie gabbie... si aprono tutte!
Tutto cominciò con una penna. Kayra scrisse sei elementi: fuoco, acqua, terra, vento, ghiaccio e fulmine.
Ma i signori degli elementi cedettero al loro potere. Divisero il mondo in sei.
Molti guerrieri partirono. Tanti non tornarono... Nessuno sa dove siano spariti.
Nella terra di Pyra brucia perfino l'aria. A ogni passo vola la cenere.
Il fuoco si è spento, le onde si sono alzate. La regina dell'acqua ti osserva dagli abissi.
La terra trema. Tra le pietre si sente il respiro di Gorm.
Il vento sussurra il tuo nome. La potenza del cielo ti aspetta.
Il tuo respiro gela. Nel cuore del ghiaccio si sveglia qualcosa di antico.
L'ultimo elemento: il fulmine. Oltre la tempesta c'è la porta di Kayra.
5 nemici, 1 signore
È arrivata una piccola scintilla. La spengo io.
Sotto le mie onde tutti tacciono.
Credevi che le montagne non camminassero. Ti sbagliavi.
Non puoi prendermi. Nessuno trattiene il vento.
Congelare non fa male. Solo... ti fermi.
Dovevi scappare prima del tuono.
A un passo dalla porta di Gorm, si udì una voce nel buio...
Questo posto è pericoloso. Che cosa ci fa qui, signora?
Raccoglievo erbe curative. Casa mia è proprio accanto a quella grotta.
Accompagnala a casa
Prosegui per la tua strada
Mi dispiace. Non ho tempo, Gorm mi aspetta.
Ah sì? Capisco. Allora va' per la tua strada, creatura.
Ma non lo dimenticherò. Nel tuo momento più debole... ci rivedremo.
Eccoci arrivati. È un po' buio, scusa. Nel calderone bolle la mia zuppa.
Non posso lasciare la tua bontà senza ricompensa. Tieni, bevi. È fatto con erbe di montagna.
Grazie. Ha un sapore... un po' strano.
Mi gira... la testa. Che cosa ha messo... qui dentro?
Quanto è facile ingannare i cuori buoni! Dormi... Il tuo posto accanto agli altri è pronto.
Dove sono? Questi guerrieri... Sono tutti svenuti!
Fa niente. Da questa grotta non è mai uscito nessuno. Non uscirai nemmeno tu!
SIGNORA DELLA GROTTA
Svegliatevi! La strega non c'è più. Siete liberi.
Eravamo qui da mesi... Chiunque ti abbia mandato, siamo in debito.
Tutti abbiamo creduto a quella vecchia. Ma solo tu sei rimasto in piedi.
Questa è la nostra forza, e la magia presa alla strega. Ora sono tue!
RICOMPENSA SEGRETA SBLOCCATA
Abilità segreta: equipaggiala nella schermata Abilità
E così... l'eroe che ho scritto mi ha superato. Finiscila.
Mi avevi lasciata sola tra quelle pietre. Ti ricordi, creatura?
Adesso hai ferite e stanchezza addosso. Proprio il momento che aspettavo!
VENDETTA
Stavolta non avrà nessuna pietà
Ho perso... Ma ora nessuno troverà più i guerrieri nella mia grotta!
Se quel giorno l'avessi aiutata... forse avrei potuto salvarli.
Ogni scelta ha un prezzo. Ora finiamo ciò che abbiamo iniziato.
Sei la storia migliore che abbia mai scritto. Lascio a te la penna.
Kayra svanì nella luce. Per la prima volta sei elementi si incontrarono sotto lo stesso cielo.
I guerrieri che avevi salvato dalla grotta erano al tuo fianco. Nessuno avrebbe più camminato da solo.
Tutti erano liberi. Ma dei guerrieri nella grotta non si seppe più nulla...
I guerrieri sono salvi! Ora tocca a Gorm.
Girati verso il boss
Velocità visuale (pad)
Aiuto alla mira
Inverti Y
tieni premuto, disegna le frecce con lo stick destro o la croce, rilascia: l'incantesimo parte`,
  nl: `Ik ben uit de as geboren. Ook jij zult tot as vergaan.
De oceaan vergeet niet. Elke verdronken schreeuw bewaar ik.
Ik sliep duizend jaar. Wie mij wekt, krijgt spijt.
Jouw adem is van mij. Ik neem hem terug wanneer ik wil.
Zelfs de tijd bevriest in mij. Jouw hart is de volgende.
Knipper met je ogen en je bent al geraakt.
Vandaag is mijn eerste dienst. Geef alsjeblieft snel op!
Mijn meester heeft me nooit geleerd water te drinken...
Niemand stak deze brug over zonder as te worden.
De brug is van jou. Pas op, de leuning is heet.
Ik volg je rook al drie dagen.
Ik was de jager... nu ben ik de prooi. Wat een rare dag.
Mijn harnas is in lava gesmeed. Waarin ben jij gesmeed?
Mijn harnas is gebarsten, maar mijn trots is nog warm.
Je bent vier van mijn mensen voorbij. Ik ben niet de vijfde, ik ben de LAATSTE.
Dan steken we de barbecue maar aan.
Mijn vuur dooft... Draag jij mijn vonk verder, kind.
Kun je zwemmen? Zo niet, dan heb je pech.
Blub... Eigenlijk kon ik ook niet zwemmen.
Zelfs het getij vraagt mij toestemming. Jij niet.
De golf trok zich terug. Ik ook.
Mijn pijlen zijn nat, maar scherp.
Mijn laatste pijl viel in zee. Nu lachen de vissen.
Ik bewaak de koraalpoort al driehonderd jaar.
Driehonderd jaar... Eindelijk kan ik gaan zitten.
Jouw schreeuw zet ik ook op de plank.
Maak maar geen plek, ik blijf niet.
De storm is gaan liggen... Ik heb de zee nog nooit zo stil gehoord.
Ik gooi graag met modder. Klaar?
Mijn gezicht ligt in de modder. Die ken ik tenminste.
Al deze stenen heb ik een naam gegeven. Niet op trappen!
Zorg goed voor Osman... Hij is die grijze steen.
Ik hoorde je voetstappen op twee kilometer afstand.
Kom de volgende keer op je tenen, dat is wel zo netjes.
Mijn schild is uit een berg gehouwen.
Een schild uit de berg... keert terug naar de berg.
Ik vecht niet graag voor het ontbijt.
Zullen we de wekker vijf minuten uitstellen?
Ik ga weer slapen... nu nog eens duizend jaar. Wees stil.
Heb je mijn vlieger gezien? Nee? Dan gaan we vechten.
Mijn vlieger... daar is hij. Dank je.
De wind fluisterde je naam. Ik vond hem niet mooi.
Nu schreeuwt de wind je naam. Goed dan, hij is mooi.
Ik geef mijn pijl aan de storm, en die vindt jou.
De wind is gedraaid. Daar had ik niet op gerekend.
De wolkenpoort is dicht. Het bezoekuur is voorbij.
De poort staat open. Dat gaat tochten...
Met één vleugelslag verplaats ik hele dorpen.
Met een verhuisbedrijf zou je rijk worden.
Mijn vleugels zijn moe. De hemel is nu aan jou toevertrouwd.
I-i-ik heb het niet koud, j-j-jij staat te rillen!
Ik geef het toe... ik had het ijskoud.
Je wilt niet weten wie er onder het ijs liggen.
Het ijs is gebarsten. Binnen is het lichter dan ik dacht.
De sneeuw bedekt je sporen. Niemand zal je vinden.
Ik ben mijn eigen spoor kwijt... Wat duurt de winter lang.
Mijn muur van ijs is nooit gesmolten.
Ik smelt. Gek, ik vind het fijn.
Mijn kroon is van rijp, mijn geduld is een gletsjer.
Wil je een deken?
Die deken... geldt het aanbod nog?
Mijn haar zit altijd zo, vraag er niet naar!
Mijn batterij is leeg. Echt.
Wie over deze draad stapt, krijgt een schok.
Mijn zekering is doorgeslagen. Bel de elektricien.
Voor bliksem vlucht je niet, je telt alleen: een, twee...
...drie. Je telde sneller dan ik.
Ik bewaak de poort van de storm. De bel doet het ook niet.
Ga je gang. De bel doet het weer, hoor je hem?
Vijf meesters zijn gevallen. Al hun kracht zit nu in mij!
Ik kom de stekker eruit trekken.
De lichten gaan uit... Iemand daarboven kijkt naar je. Pas op.
Mjölnir heeft vandaag een goed humeur. Slecht nieuws voor jou.
Ik ken jou ergens van.
Vriendschap is één ding, de arena is iets anders!
HA! Vannacht drinkt Asgard op jouw eer!
Je bent de eerste die de Olympus via de trap beklimt.
De lift was kapot.
Naar beneden ga je per bliksem!
Stop met mijn troon warm houden en raap mijn baard op, kind.
Ik heb een drietand en geduld. Het geduld is op.
Laten we de drietand ook opmaken.
Mogen de zeven zeeën over je heen komen!
De zeeën laten je door. Maar... gooi er geen afval in.
Uiteindelijk komt iedereen bij mij. Je bent vroeg.
Klopt, ik had geen afspraak.
Cerberus, we hebben bezoek!
Voor het eerst keert iemand terug van mijn poort. Mijn hond mag je.
OORLOG! Eindelijk trapt iemand de deur in!
De deur was eigenlijk open.
Maakt niet uit! AANVALLEN!
Duizend oorlogen won ik. De mooiste was die ik verloor.
Over zeven zetten verlies je. Ik heb het berekend.
Heb je de achtste zet ook berekend?
...Die vraag stond niet in het plan.
De rekenfout is van mij. Vandaag geef jij les.
Eerst een lied, dan een zonnevlam.
Kunnen we het lied overslaan?
Geen respect voor de kunst! Moge de zon je treffen!
Er is een snaar van mijn lier gesprongen... Toch een mooie finale.
Ik gaf een oog voor wijsheid. Met dat oog zag ik jou.
En heb je ook het einde gezien?
Ja. Ik vecht toch.
Mijn raven vertellen het aan negen werelden. Ik wist het al.
Eigenlijk ben ik hier niet. Of misschien wel.
Welke is echt?
Die je niet geraakt hebt!
Ik doe alsof ik verloren heb... Goed, niet dus. Dat deed pijn.
Ik weeg je hart af tegen een veer.
Ik heb te veel ontbeten, telt dat?
De weegschaal begrijpt geen grapjes, sterveling.
De weegschaal is in balans. Je hart is lichter dan de veer. Ga.
Als ik niet opkom, wordt het geen ochtend!
Laten we dan voor de middag klaar zijn.
Ik hou je in het oog. Met allebei.
De zon gaat onder... Geen zorgen, morgen kom ik weer op.
Ik versloeg de achtkoppige draak. Jij hebt maar één hoofd.
Eén, maar wel een vol hoofd.
Storm, wees mijn zwaard!
Mijn zwaard zit in de schede. De wind buigt voor jou.
Als de dans begint, zwijgt het heelal.
Ik kan niet zo goed dansen.
Dan leer je nu je laatste pas.
Elke vernietiging is een begin. Jij leidde deze dans.
Ik kom van negen verdiepingen onder de grond, de zon verblindt me.
Zullen we het gordijn dichtdoen?
Dank je, ik heb zelf duisternis meegenomen.
Weer negen verdiepingen omlaag... De trap wacht op me.
De hemel is mijn tent, de sterren zijn de haringen.
Ontvang je gasten?
Toon eerst je moed, daarna drinken we koemis.
De zegen is nu van jou. De hemel schrijft je naam in sterren.
Ik heb jou geschreven. Jouw einde schrijf ik ook.
Het is tijd om de pen neer te leggen.
Welkom op de laatste bladzijde.
Mijn pen is gevallen... Neem hem. Vanaf hier schrijf jij.
Wij zes samen... en het was nog niet genoeg. De elementen groeten je.
Mooi haar. Wat zonde.
Door jou is mijn koffie half op.
Alweer een held?
Ik ben vandaag niet in de stemming.
Waar heb je dat kostuum vandaan?
Weet je moeder dat je hier bent?
Ik had je in een droom gezien.
Je laatste kans om te vluchten.
Ik ben nog niet eens warm.
Stilte... en dan de storm.
Dat zei de vorige held ook.
Druk snel op die toetsen, je zult het nodig hebben.
Dit podium is van mij!
Hmm. Ik had je langer verwacht.
Ik maak de regels.
Het was mijn lunchpauze, maar goed.
Eén punt voor je moed.
Niet knipperen.
Hoor je de muziek? Mooi, hè?
Mijn vrienden hebben me over jou verteld.
Als je verliest, niet huilen.
Wees klaar. Of niet.
Dit gaat wel even duren.
De sterren staan vandaag aan mijn kant.
De nacht slaapt niet. Ik ook niet.
Het is voorbij voor je knippert.
Hier komt niemand langs.
Van bovenaf lijkt alles klein.
Mijn pijl kent zijn doel.
Blijf koel. Of bevries.
Het wordt hier zo een beetje warm!
Ik heb je einde allang gezien.
Voor mijn eer!
Doelwit vergrendeld.
De golven staan achter mij.
Ik heb negen levens, en jij?
Schaduwen, wijk!
Ik ben overal tegelijk.
Een rots wijkt niet.
Zoek iets om je aan vast te houden!
Een nieuwe wereld, oude zorgen.
De draak in mij is ontwaakt.
Het heelal is mijn troon.
Het licht loopt met mij mee.
Nu is het jullie beurt om te knielen.
Vanaf nu schrijf ik dit verhaal.
Niemand blijft ooit nog in het donker.
Sta op en vecht! Je verhaal eindigt hier niet.
Ik ben Thor, meester van de donder.
Ik geef je nog één kans.
In dit hoofdstuk zijn je klappen 5 KEER zo sterk!
Kayra heeft het verhaal gewist. Alles begint opnieuw... die held keert nooit terug.
Hallo. Ik ben Kayra, de oorsprong van alles. Ik verwachtte je.
Dertig gevechten, zes elementen... Ik heb elke stap van je gevolgd.
Ik heb hen geschapen. En jou ook.
Nu geef ik je twee keuzes.
Of je neemt de macht van de VERNIETIGING...
...of je verdwijnt, alles eindigt en het spel begint opnieuw.
Alle zes de meesters zijn hier. Je kunt nergens heen!
Nu zijn al hun zielen van mij.
Er blijft niemand over.
Jij. Ja, jij daar voor het scherm.
Jij hebt me tot hier gebracht.
Er valt niets meer te spelen.
Vaarwel.
Maak je keuze.
1) NEEM DE MACHT VAN DE VERNIETIGING
2) WEIGER EN VECHT
Het element heeft je verzwolgen... maar het verhaal is niet voorbij.
Je bent dus wakker! Mijn gif had je moeten doden...
Nee! Mijn kooien... ze gaan allemaal open!
Alles begon met een pen. Kayra schreef zes elementen: vuur, water, aarde, wind, ijs en bliksem.
Maar de meesters van de elementen bezweken voor hun macht. Ze braken de wereld in zessen.
Krijgers gingen op weg. Velen keerden niet terug... Niemand weet waar ze verdwenen.
In het land van Pyra brandt zelfs de lucht. Bij elke stap stuift de as op.
Het vuur doofde, de golven rezen. De koningin van het water bekijkt je vanuit de diepte.
De grond beeft. Tussen de stenen hoor je de adem van Gorm.
De wind fluistert je naam. De macht van de hemel wacht op je.
Je adem bevriest. In het hart van het ijs ontwaakt iets ouds.
Het laatste element: bliksem. Achter de storm ligt de poort van Kayra.
5 vijanden, 1 meester
Er is een klein vonkje gekomen. Dat doof ik wel.
Onder mijn golven wordt iedereen stil.
Je dacht dat bergen niet lopen. Dat had je mis.
Je krijgt me niet te pakken. Niemand houdt de wind vast.
Bevriezen doet geen pijn. Je staat alleen... stil.
Je had voor de donder moeten vluchten.
Eén stap voor de poort van Gorm klonk er een stem uit het donker...
Het is hier gevaarlijk. Wat doet u hier?
Ik plukte geneeskrachtige kruiden. Mijn huis staat vlak naast die grot.
Breng haar naar huis
Vervolg je weg
Het spijt me. Ik heb geen tijd, Gorm wacht op me.
O ja? Ik begrijp het. Ga dan je weg, mijn kind.
Maar ik vergeet dit niet. Op je zwakste moment... zien we elkaar weer.
We zijn er. Een beetje donker, sorry. In de ketel kookt mijn soep.
Ik moet je voor je goedheid belonen. Hier, drink dit. Van bergkruiden gemaakt.
Dank u. Het smaakt... een beetje vreemd.
Mijn hoofd... draait. Wat hebt u... hierin gedaan?
Goede harten zijn zo makkelijk te bedriegen! Slaap... Je plek naast de anderen is klaar.
Waar ben ik? Deze krijgers... Ze zijn allemaal bewusteloos!
Geeft niet. Niemand kwam ooit uit deze grot. Jij ook niet!
MEESTERES VAN DE GROT
Word wakker! De heks is weg. Jullie zijn vrij.
We zaten hier al maanden... Wie je ook gestuurd heeft, we staan bij hen in het krijt.
We geloofden die oude vrouw allemaal. Alleen jij bleef overeind.
Dit is onze kracht, en de spreuk van de heks. Allebei zijn nu van jou!
GEHEIME BELONING ONTGRENDELD
Geheime vaardigheid: kies hem in het scherm Vaardigheden
Dus... de held die ik schreef heeft mij overtroffen. Maak het af.
Je liet me alleen achter tussen die stenen. Weet je nog, mijn kind?
Nu ben je moe en gewond. Precies het moment waarop ik wachtte!
WRAAK
Deze keer kent ze geen genade
Verslagen... Maar de krijgers in mijn grot vindt nu niemand meer!
Had ik haar die dag geholpen... dan had ik hen misschien kunnen redden.
Elke keuze heeft een prijs. Laten we nu afmaken wat we begonnen.
Jij bent het beste verhaal dat ik ooit schreef. De pen laat ik aan jou.
Kayra ging op in het licht. Voor het eerst deelden zes elementen dezelfde hemel.
De krijgers die je uit de grot redde stonden naast je. Niemand zou nog alleen lopen.
Iedereen was vrij. Maar van de krijgers in de grot werd nooit meer iets gehoord...
De krijgers zijn gered! Nu is Gorm aan de beurt.
Naar de baas draaien
Kijksnelheid (controller)
Richthulp
Y omkeren
houd vast, teken de pijlen met de rechterstick of het D-pad, laat los: de spreuk vliegt`,
  pl: `Narodziłam się z popiołów. Ty też obrócisz się w popiół.
Ocean nie zapomina. Noszę w sobie każdy utopiony krzyk.
Spałem tysiąc lat. Kto mnie budzi, ten żałuje.
Twój oddech należy do mnie. Odbiorę go, kiedy zechcę.
Nawet czas we mnie zamarza. Teraz kolej na twoje serce.
Mrugniesz i już będzie po wszystkim.
To moja pierwsza warta. Proszę, poddaj się szybko!
Mistrz nigdy nie nauczył mnie pić wody...
Nikt nie przeszedł tego mostu, nie obracając się w popiół.
Most jest twój. Uważaj, poręcz jest gorąca.
Od trzech dni idę za twoim dymem.
Byłem łowcą... a jestem zwierzyną. Co za dziwny dzień.
Moją zbroję wykuto w lawie. A z czego wykuto ciebie?
Zbroja pękła, ale moja duma jest wciąż ciepła.
Czterech moich ludzi padło. Nie jestem piąty, jestem OSTATNI.
No to rozpalmy grilla.
Mój ogień gaśnie... Nieś dalej moją iskrę, dziecko.
Umiesz pływać? Jeśli nie, to masz pecha.
Bul... Prawdę mówiąc, też nie umiałem pływać.
Nawet przypływ pyta mnie o zgodę. Ty nie.
Fala się cofnęła. Ja też się cofam.
Moje strzały są mokre, ale ostre.
Ostatnia strzała wpadła do morza. Teraz ryby będą się śmiać.
Od trzystu lat strzegę koralowej bramy.
Trzysta lat... Wreszcie mogę usiąść.
Twój krzyk też odstawię na półkę.
Nie rób miejsca, nie zostaję.
Burza ucichła... Nigdy nie słyszałam tak cichego morza.
Uwielbiam rzucać błotem. Zaczynamy?
Mam twarz w błocie. Przynajmniej to znajome miejsce.
Każdemu z tych kamieni nadałem imię. Nie depcz ich!
Dbaj o Osmana... To ten szary kamień.
Twoje kroki było słychać z dwóch kilometrów.
Następnym razem chodź na palcach, tak wypada.
Moją tarczę wycięto z góry.
Tarcza wycięta z góry... wraca do góry.
Nie znoszę walczyć przed śniadaniem.
Może przestawimy budzik o pięć minut?
Idę spać dalej... tym razem na kolejne tysiąc lat. Cicho bądź.
Widać gdzieś mój latawiec? Nie? To walczmy.
Mój latawiec... jest tam. Dziękuję.
Wiatr wyszeptał twoje imię. Nie spodobało mi się.
Teraz wiatr krzyczy twoje imię. No dobrze, jest ładne.
Oddaję strzałę burzy, a ona cię znajdzie.
Wiatr się zmienił. Tego nie przewidziałem.
Brama chmur jest zamknięta. Koniec odwiedzin.
Brama została otwarta. Będzie przeciąg...
Jednym ruchem skrzydeł przenoszę całe wioski.
Na przeprowadzkach można by się dorobić.
Moje skrzydła są zmęczone. Niebo powierzam teraz tobie.
M-m-mnie nie jest zimno, to t-t-ty drżysz!
Przyznaję... strasznie marzłem.
Nie chcesz wiedzieć, kto leży pod lodem.
Lód pękł. W środku jest jaśniej, niż myślałem.
Śnieg zakrywa ślady. Nikt cię nie znajdzie.
Zgubiłem własny ślad... Jaka długa ta zima.
Mój lodowy mur nigdy się nie stopił.
Topnieję. Dziwne, podoba mi się to.
Moja korona jest ze szronu, a cierpliwość z lodowca.
Chcesz koc?
Ten koc... czy propozycja jest aktualna?
Zawsze mam takie włosy, nie pytaj!
Bateria mi padła. Naprawdę.
Kto przekroczy ten drut, tego porazi prąd.
Wysiadł mi bezpiecznik. Wezwijcie elektryka.
Przed piorunem się nie ucieka, tylko liczy: raz, dwa...
...trzy. Liczysz szybciej ode mnie.
Strzegę bramy burzy. Dzwonek też nie działa.
Proszę, wchodź. Dzwonek już działa, słyszysz?
Pięciu władców padło. Cała ich moc jest we mnie!
Przyszła pora wyciągnąć ci wtyczkę.
Światła gasną... Ktoś z góry cię obserwuje. Uważaj.
Mjölnir ma dziś dobry humor. Zła wiadomość dla ciebie.
Skądś cię znam.
Przyjaźń to jedno, a arena drugie!
HA! Dziś w nocy Asgard wypije za ciebie!
Nikt przed tobą nie wszedł na Olimp po schodach.
Winda się zepsuła.
W dół zjedziesz z piorunem!
Przestań grzać mój tron i pozbieraj moją brodę, dziecko.
Mam trójząb i cierpliwość. Cierpliwość się skończyła.
To skończmy i z trójzębem.
Niech siedem mórz runie na ciebie!
Morza cię przepuszczą. Tylko... nie śmieć.
Na końcu każdy do mnie przychodzi. Jesteś za wcześnie.
Racja, nie było umówionej wizyty.
Cerberze, mamy gościa!
Pierwszy raz ktoś wraca spod mojej bramy. Mój pies cię polubił.
WOJNA! Wreszcie ktoś wyważył drzwi kopniakiem!
Właściwie były otwarte.
Nieważne! DO ATAKU!
Wygrałem tysiąc wojen. Najpiękniejsza była ta, którą przegrałem.
Przegrasz za siedem ruchów. Obliczyłam to.
A ósmy ruch też jest obliczony?
...Tego pytania nie było w planie.
To mój błąd w obliczeniach. Dziś ty uczysz mnie.
Najpierw pieśń, potem rozbłysk słońca.
Możemy pominąć pieśń?
Co za brak szacunku dla sztuki! Niech cię słońce porazi!
Pękła struna mojej liry... Ale i tak był to piękny finał.
Za mądrość oddałem oko. Tym okiem cię ujrzałem.
A zakończenie też?
Też. Mimo to będę walczyć.
Moje kruki opowiedzą o tym dziewięciu światom. Ja już wiedziałem.
Tak naprawdę mnie tu nie ma. A może jestem.
Który jest prawdziwy?
Ten nietrafiony!
Udaję, że przegrałem... Dobra, nie udaję. Bolało.
Zważę twoje serce z piórem.
Śniadanie było za duże, czy to się liczy?
Waga nie zna się na żartach, istoto śmiertelna.
Waga jest w równowadze. Twoje serce jest lżejsze. Idź.
Jeśli nie wzejdę, nie będzie poranka!
To skończmy przed południem.
Mam cię na oku. Na obu.
Słońce zachodzi... Bez obaw, jutro znowu wzejdę.
Zabiłem ośmiogłowego smoka. Ty masz tylko jedną głowę.
Jedną, ale pełną.
Burzo, bądź moim mieczem!
Schowałem miecz. Wiatr kłania się tobie.
Gdy zaczyna się taniec, wszechświat milknie.
Taniec to nie moja mocna strona.
Więc poznasz swój ostatni krok.
Każdy koniec jest początkiem. Ten taniec prowadzisz ty.
Przychodzę z dziewiątego piętra pod ziemią, słońce mnie razi.
Zasłonić zasłonę?
Dzięki, ciemność przyniosłem ze sobą.
Znów dziewięć pięter w dół... Schody już na mnie czekają.
Niebo jest moim namiotem, a gwiazdy jego gwoździami.
Przyjmujesz gości?
Najpierw pokaż odwagę, potem wypijemy kumys.
Błogosławieństwo jest twoje. Niebo zapisze twoje imię gwiazdami.
To ja cię napisałem. Twój koniec też napiszę.
Czas odłożyć pióro.
Witaj na ostatniej stronie.
Upadło mi pióro... Weź je. Resztę napisz już ty.
My wszyscy razem... i to nie wystarczyło. Żywioły salutują tobie.
Ładne włosy. Szkoda ich.
Przez ciebie nie dopiłem kawy.
Znowu jakiś bohater?
Nie jestem dziś w nastroju.
Skąd masz ten kostium?
Czy mama wie, że tu jesteś?
Śniło mi się nasze spotkanie.
To twoja ostatnia szansa na ucieczkę.
To nawet nie była rozgrzewka.
Cisza... a potem burza.
Poprzedni bohater mówił to samo.
Szybko wciskaj klawisze, przyda ci się.
Ta scena jest moja!
Hmm. Myślałem, że będziesz wyżej sięgać.
To ja ustalam zasady.
Miałem przerwę obiadową, ale niech będzie.
Punkt za odwagę.
Nie mrugaj.
Słyszysz muzykę? Ładna, prawda?
Przyjaciele opowiadali mi o tobie.
Jak przegrasz, to bez płaczu.
Przygotuj się. Albo nie.
To chyba trochę potrwa.
Gwiazdy są dziś po mojej stronie.
Noc nie śpi. Ja też nie.
Skończy się, zanim mrugniesz.
Tędy nikt nie przejdzie.
Z góry wszystko wydaje się małe.
Moja strzała zna swój cel.
Zachowaj spokój. Albo zamarznij.
Zaraz zrobi się tu trochę goręcej!
Twój koniec już dawno widziałem.
Za mój honor!
Cel namierzony.
Fale stoją za mną.
Ja mam dziewięć żyć, a ty?
Precz, cienie!
Jestem wszędzie naraz.
Skała nie rusza się z miejsca.
Znajdź coś, czego można się złapać!
Nowy świat, stare kłopoty.
Smok we mnie się obudził.
Wszechświat jest moim tronem.
Światło kroczy ze mną.
Teraz wasza kolej, by uklęknąć.
Teraz to ja piszę tę historię.
Nikt już nie zostanie w ciemności.
Wstań i walcz! Twoja historia nie kończy się tutaj.
Jestem Thor, władca grzmotu.
Daję ci jeszcze jedną szansę.
W tym rozdziale twoje ciosy są 5 RAZY silniejsze!
Kayra wymazał historię. Wszystko od nowa... tamten bohater już nie wróci.
Witaj. Jestem Kayra, początek wszystkiego. Czekałem na ciebie.
Trzydzieści bitew, sześć żywiołów... Śledziłem każdy twój krok.
To ja ich stworzyłem. Ciebie też.
Teraz dam ci dwie możliwości.
Albo przyjmiesz moc ZNISZCZENIA...
...albo znikniesz, wszystko się skończy i gra zacznie się od nowa.
Cała szóstka władców jest tutaj. Nie masz dokąd uciec!
Teraz wszystkie ich dusze są moje.
Nikt nie zostanie.
Ty. Tak, ty przed ekranem.
To dzięki tobie tu dotarłem.
Nie ma już w co grać.
Żegnaj.
Dokonaj wyboru.
1) PRZYJMIJ MOC ZNISZCZENIA
2) ODRZUĆ I WALCZ
Pochłonął cię żywioł... ale historia się nie skończyła.
A więc to przebudzenie! Moja trucizna miała cię zabić...
Nie! Moje klatki... wszystkie się otwierają!
Wszystko zaczęło się od pióra. Kayra napisał sześć żywiołów: ogień, wodę, ziemię, wiatr, lód i piorun.
Lecz władcy żywiołów ulegli własnej mocy. Rozbili świat na sześć części.
Wojownicy wyruszyli w drogę. Wielu nie wróciło... Nikt nie wie, gdzie zniknęli.
W krainie Pyry płonie nawet powietrze. Przy każdym kroku wzbija się popiół.
Ogień zgasł, fale urosły. Królowa wody obserwuje cię z głębin.
Ziemia drży. Między kamieniami słychać oddech Gorma.
Wiatr szepcze twoje imię. Potęga nieba czeka na ciebie.
Twój oddech zamarza. W sercu lodu budzi się coś pradawnego.
Ostatni żywioł: piorun. Za burzą jest brama Kayry.
5 wrogów, 1 władca
Przyleciała mała iskierka. Zaraz ją zgaszę.
Pod moimi falami każdy milknie.
Góry niby nie chodzą? Błąd.
Nie złapiesz mnie. Nikt nie utrzyma wiatru.
Zamarzanie nie boli. Po prostu... stajesz.
Trzeba było uciekać przed grzmotem.
Krok przed bramą Gorma z ciemności dobiegł głos...
To niebezpieczne miejsce. Co pani tu robi?
Zbierałam zioła lecznicze. Mój dom stoi tuż obok tamtej jaskini.
Odprowadź ją do domu
Idź swoją drogą
Przykro mi. Nie mam czasu, Gorm na mnie czeka.
Ach tak? Rozumiem. Idź więc swoją drogą, dziecko.
Ale tego nie zapomnę. W chwili twojej słabości... spotkamy się znowu.
Oto jesteśmy. Trochę tu ciemno, wybacz. W kotle gotuje się zupa.
Taka dobroć zasługuje na nagrodę. Masz, wypij. To z górskich ziół.
Dziękuję. Smakuje... trochę dziwnie.
W głowie... mi się kręci. Co pani... tu wlała?
Jak łatwo oszukać dobre serca! Śpij... Twoje miejsce obok innych wojowników czeka.
Gdzie jestem? Ci wojownicy... Wszyscy są nieprzytomni!
Trudno. Nikt jeszcze nie wyszedł z tej jaskini. Ty też nie wyjdziesz!
PANI JASKINI
Obudźcie się! Wiedźmy już nie ma. Jesteście wolni.
Byliśmy tu od miesięcy... Ktokolwiek cię przysłał, mamy u niego dług.
Wszyscy uwierzyliśmy tej staruszce. Ale tylko tobie udało się ustać.
Oto nasza siła i czar odebrany wiedźmie. Jedno i drugie jest teraz twoje!
ODBLOKOWANO SEKRETNĄ NAGRODĘ
Sekretna umiejętność: wybierz ją na ekranie Umiejętności
A więc... mój własny bohater mnie przerósł. Skończ to.
Zostałam przez ciebie sama wśród kamieni. Pamiętasz, dziecko?
Teraz brak ci sił i krwawisz. Na tę chwilę czekałam!
ZEMSTA
Tym razem nie będzie litości
Przegrałam... Ale wojowników z mojej jaskini nikt już nie znajdzie!
Gdyby wtedy jej pomóc... może dałoby się ich uratować.
Każdy wybór ma swoją cenę. Dokończmy teraz to, co zaczęliśmy.
Jesteś najlepszą historią, jaką napisałem. Zostawiam ci pióro.
Kayra rozpłynął się w świetle. Pierwszy raz sześć żywiołów spotkało się pod jednym niebem.
Wojownicy uratowani z jaskini stali u twego boku. Nikt nie miał już iść sam.
Wszyscy byli wolni. Ale o wojownikach z jaskini słuch zaginął...
Wojownicy uratowani! Teraz kolej na Gorma.
Obróć się do bossa
Szybkość widoku (pad)
Wspomaganie celu
Odwróć Y
przytrzymaj, rysuj strzałki prawą gałką lub krzyżakiem i puść: czar zostanie rzucony`,
  ru: `Я родилась из пепла. И ты обратишься в пепел.
Океан не забывает. Каждый утонувший крик хранится во мне.
Я спал тысячу лет. Кто меня будит, тот жалеет.
Твоё дыхание принадлежит мне. Заберу, когда захочу.
Даже время замерзает во мне. Теперь очередь твоего сердца.
Моргнёшь, и удар уже настигнет тебя.
Это моя первая смена. Пожалуйста, сдавайся поскорее!
Учитель так и не научил меня пить воду...
Никто не прошёл этот мост, не став пеплом.
Мост твой. Осторожно, перила горячие.
Я три дня иду за твоим дымом.
Был охотником... стал добычей. Странный день.
Мою броню ковали в лаве. А в чём ковали тебя?
Броня треснула, но гордость ещё тёплая.
Четверо моих людей пали. Я не пятый, я ПОСЛЕДНИЙ.
Тогда разожжём мангал.
Мой огонь гаснет... Неси мою искру дальше, дитя.
Умеешь плавать? Если нет, тебе не повезло.
Буль... Вообще-то я тоже не умел плавать.
Даже прилив спрашивает у меня разрешения. А ты нет.
Волна отступила. И я отступаю.
Мои стрелы мокрые, но острые.
Последняя стрела упала в море. Теперь рыбы будут смеяться.
Триста лет я храню коралловые врата.
Триста лет... Наконец-то я присяду.
Твой крик я тоже поставлю на полку.
Не освобождай место, я не останусь.
Буря стихла... Никогда не слышала море таким тихим.
Обожаю кидаться грязью. Начнём?
Я лицом в грязи. Хотя бы в знакомой.
Каждому камню здесь я дал имя. Не наступай!
Береги Османа... Это вон тот серый камень.
Твои шаги слышно за два километра.
В следующий раз приходи на цыпочках, так приличнее.
Мой щит высечен из горы.
Щит, высеченный из горы... возвращается к горе.
Терпеть не могу драться до завтрака.
Отложим будильник на пять минут?
Я снова засну... ещё на тысячу лет. Не шуми.
Не попадался мой воздушный змей? Нет? Тогда к бою.
Мой змей... вот же он. Спасибо.
Ветер прошептал твоё имя. Мне не понравилось.
Теперь ветер кричит твоё имя. Ладно, оно красивое.
Я отдаю стрелу буре, и она находит тебя.
Ветер переменился. Этого я не учёл.
Облачные врата закрыты. Часы посещений окончены.
Врата остались открыты. Будет сквозняк...
От одного взмаха моих крыльев переезжают деревни.
На переездах можно было бы разбогатеть.
Мои крылья устали. Теперь небо на твоём попечении.
М-м-мне не холодно, это т-т-ты дрожишь!
Признаюсь... я ужасно мёрз.
Тебе не захочется знать, кто лежит подо льдом.
Лёд треснул. Внутри светлее, чем я думал.
Снег скроет твои следы. Никто тебя не найдёт.
Я потерял собственный след... Какая длинная зима.
Моя ледяная стена ни разу не таяла.
Я таю. Странно, мне нравится.
Моя корона из инея, моё терпение из ледника.
Хочешь одеяло?
То одеяло... предложение ещё в силе?
У меня всегда такие волосы, не спрашивай!
У меня батарейка села. Правда.
Кто переступит этот провод, того ударит током.
Пробки выбило. Вызовите электрика.
От молнии не убегают, только считают: раз, два...
...три. Твой счёт быстрее моего.
Я стерегу врата бури. Звонок тоже не работает.
Проходи. Звонок уже работает, слышишь?
Пять владык пали. Вся их сила теперь во мне!
Пора выдернуть тебя из розетки.
Огни гаснут... Кто-то сверху следит за тобой. Берегись.
Мьёльнир сегодня в духе. Плохая новость для тебя.
Мы где-то уже встречались.
Дружба дружбой, а арена врозь!
ХА! Сегодня в Асгарде выпьют в твою честь!
Никто ещё не поднимался на Олимп по лестнице.
Лифт был сломан.
Вниз отправишься с молнией!
Хватит греть мой трон, подбери лучше мою бороду, дитя.
У меня есть трезубец и терпение. Терпение кончилось.
Тогда покончим и с трезубцем.
Пусть семь морей обрушатся на тебя!
Моря дадут тебе дорогу. Только... не мусори.
В конце все приходят ко мне. Тебе ещё рано.
Верно, я без записи.
Цербер, у нас гости!
Впервые кто-то уходит от моих врат. Моему псу ты по душе.
ВОЙНА! Наконец-то дверь открыли пинком!
Вообще-то она была открыта.
Неважно! В АТАКУ!
Я выиграл тысячу войн. Лучшая из них та, что я проиграл.
Ты проиграешь через семь ходов. Я всё рассчитала.
А восьмой ход тоже?
...Этого вопроса в плане не было.
Ошибка в расчётах моя. Сегодня ты учишь меня.
Сначала песня, потом солнечная вспышка.
Можно пропустить песню?
Никакого уважения к искусству! Да поразит тебя солнце!
У моей лиры лопнула струна... И всё же финал красивый.
За мудрость я отдал глаз. Этим глазом я видел тебя.
А конец тоже?
Видел. Но всё равно сражусь.
Мои вороны расскажут об этом девяти мирам. Я-то уже знал.
На самом деле меня здесь нет. А может, есть.
Который из них настоящий?
Тот, что остался целым!
Я притворяюсь побеждённым... Ладно, нет. Было больно.
Я взвешу твоё сердце и перо.
Завтрак был слишком плотный, это считается?
Весы не понимают шуток, смертная душа.
Весы в равновесии. Твоё сердце легче пера. Проходи.
Если я не взойду, утро не наступит!
Тогда закончим до полудня.
Я не спускаю с тебя глаз. Обоих.
Солнце садится... Не грусти, завтра я снова взойду.
Я убил восьмиглавого дракона. У тебя всего одна голова.
Одна, зато не пустая.
Буря, стань моим мечом!
Мой меч в ножнах. Ветер склоняется перед тобой.
Когда начинается танец, вселенная умолкает.
Танцы не мой конёк.
Тогда разучишь свой последний шаг.
Любое разрушение есть начало. Этот танец вести было тебе.
Я пришёл с девятого подземного этажа, солнце слепит.
Задёрнуть шторы?
Спасибо, тьму я принёс с собой.
Снова девять этажей вниз... Лестница меня заждалась.
Небо мой шатёр, а звёзды его гвозди.
Гостей принимаешь?
Сначала покажи отвагу, потом выпьем кумыса.
Благословение теперь твоё. Небо напишет твоё имя звёздами.
Тебя написал я. И твой конец напишу я.
Пора отложить перо.
Добро пожаловать на последнюю страницу.
Моё перо упало... Возьми его. Дальше пиши ты.
Мы вшестером... и этого не хватило. Стихии салютуют тебе.
Красивые волосы. Даже жаль.
Из-за тебя мой кофе остался недопитым.
Опять какой-то герой?
Я сегодня совсем не в настроении.
Откуда у тебя этот костюм?
Твоя мама знает, что ты здесь?
Ты мне уже снишься.
Последний шанс убежать.
Это была даже не разминка.
Тишина... а потом буря.
Прошлый герой говорил то же самое.
Жми на кнопки быстрее, пригодится.
Эта сцена моя!
Хм. Мне представлялся кто-то повыше.
Правила здесь мои.
У меня был обед, ну да ладно.
Очко за смелость.
Не моргай.
Слышишь музыку? Красиво, правда?
Друзья рассказывали мне о тебе.
Проиграешь, чур не плакать.
Готовься. Или не готовься.
Похоже, это надолго.
Сегодня звёзды на моей стороне.
Ночь не спит. И я тоже.
Всё кончится раньше, чем ты моргнёшь.
Здесь никто не пройдёт.
Сверху всё кажется маленьким.
Моя стрела знает цель.
Остынь. Или замёрзни.
Сейчас тут станет жарковато!
Твой конец мне давно известен.
За мою честь!
Цель захвачена.
Волны за моей спиной.
У меня девять жизней, а у тебя?
Прочь, тени!
Я везде одновременно.
Скала не сдвинется с места.
Ищи, за что держаться!
Новый мир, старые заботы.
Дракон во мне проснулся.
Вселенная мой трон.
Свет идёт со мной.
Теперь ваш черёд преклонить колени.
Теперь эту историю пишу я.
Больше никто не останется во тьме.
Вставай и сражайся! Твоя история здесь не кончается.
Я Тор, повелитель грома.
Даю тебе ещё один шанс.
В этой главе твои удары в 5 РАЗ сильнее!
Кайра стёр историю. Всё сначала... тот герой больше не вернётся.
Здравствуй. Я Кайра, начало всего. Я ждал тебя.
Тридцать битв, шесть стихий... Я следил за каждым твоим шагом.
Их создал я. И тебя тоже.
Теперь я предложу тебе выбор.
Либо ты примешь силу РАЗРУШЕНИЯ...
...либо исчезнешь, всё закончится, и игра начнётся заново.
Все шесть владык здесь. Бежать некуда!
Теперь все их души мои.
Никого не останется.
Ты. Да, ты, перед экраном.
Это ты меня сюда приводишь.
Играть больше не во что.
Прощай.
Сделай выбор.
1) ПРИНЯТЬ СИЛУ РАЗРУШЕНИЯ
2) ОТКАЗАТЬСЯ И СРАЖАТЬСЯ
Стихия поглотила тебя... но история не окончена.
Значит, это пробуждение! Мой яд должен был убить тебя...
Нет! Мои клетки... они все открываются!
Всё началось с пера. Кайра написал шесть стихий: огонь, воду, землю, ветер, лёд и молнию.
Но владыки стихий не устояли перед своей силой. Они раскололи мир на шесть частей.
Воины отправились в путь. Многие не вернулись... Никто не знает, где они пропали.
В землях Пиры горит даже воздух. С каждым шагом взлетает пепел.
Огонь угас, волны поднялись. Королева воды следит за тобой из глубин.
Земля дрожит. Среди камней слышно дыхание Горма.
Ветер шепчет твоё имя. Властители неба ждут тебя.
Дыхание замерзает. В сердце льда просыпается что-то древнее.
Последняя стихия: молния. За бурей стоят врата Кайры.
5 врагов, 1 владыка
Прилетела маленькая искра. Я её потушу.
Под моими волнами все умолкают.
Думаешь, горы не ходят? Ошибка.
Меня не поймать. Никто не удержит ветер.
Замерзать не больно. Просто... останавливаешься.
Надо было бежать до грома.
За шаг до врат Горма из темноты раздался голос...
Здесь опасно. Что вы тут делаете?
Я собирала целебные травы. Мой дом рядом с той пещерой.
Отвести её домой
Идти своей дорогой
Простите. Мне некогда, Горм ждёт меня.
Вот как? Понимаю. Тогда ступай своей дорогой, дитя.
Но я этого не забуду. В миг твоей слабости... мы встретимся снова.
Вот и пришли. Темновато, уж прости. В котле варится мой суп.
Такая доброта заслуживает награды. Вот, выпей. Это из горных трав.
Спасибо. Вкус... немного странный.
Голова... кружится. Что вы... туда положили?
Как легко обмануть добрые сердца! Спи... Место рядом с другими воинами готово.
Где я? Эти воины... Все без сознания!
Пусть. Из этой пещеры ещё никто не выходил. И ты не выйдешь!
ХОЗЯЙКА ПЕЩЕРЫ
Просыпайтесь! Ведьмы больше нет. Вы свободны.
Мы были здесь месяцами... Кто бы тебя ни послал, мы у него в долгу.
Мы все поверили той старухе. Но на ногах держишься только ты.
Это наша сила и чары, отнятые у ведьмы. Теперь всё это твоё!
ОТКРЫТА ТАЙНАЯ НАГРАДА
Тайная способность: выбери её на экране «Способности»
Значит... мой герой превзошёл меня. Заканчивай.
Я осталась одна среди тех камней. Помнишь, дитя?
Теперь ты без сил и в ранах. Этого мига я и ждала!
МЕСТЬ
На этот раз пощады не будет
Я проиграла... Но воинов в моей пещере теперь никто не найдёт!
Если бы в тот день я помог ей... может, их удалось бы спасти.
У каждого выбора есть цена. Теперь закончим начатое.
Ты лучшая история, что я написал. Перо оставляю тебе.
Кайра растворился в свете. Впервые шесть стихий встретились под одним небом.
Спасённые из пещеры воины стояли рядом. Больше никто не шёл один.
Все были свободны. Но о воинах из пещеры больше никто не слышал...
Воины спасены! Теперь очередь Горма.
Повернуться к боссу
Скорость обзора (геймпад)
Помощь прицела
Инверсия Y
удерживай, рисуй стрелки правым стиком или крестовиной, отпусти: заклинание готово`,
  uk: `Я народилася з попелу. І ти обернешся на попіл.
Океан не забуває. Кожен потонулий крик зберігається в мені.
Я спав тисячу років. Хто мене будить, той шкодує.
Твоє дихання належить мені. Заберу, коли захочу.
Навіть час замерзає в мені. Тепер черга твого серця.
Кліпнеш, і удар уже наздожене тебе.
Сьогодні моя перша варта. Будь ласка, здавайся швидше!
Учитель так і не навчив мене пити воду...
Ніхто не пройшов цей міст, не ставши попелом.
Міст твій. Обережно, поручні гарячі.
Я три дні йду за твоїм димом.
Був мисливцем... став здобиччю. Дивний день.
Мій обладунок кували в лаві. А в чому кували тебе?
Обладунок тріснув, але гордість іще тепла.
Четверо моїх людей упали. Я не п'ятий, я ОСТАННІЙ.
Тоді розпалимо мангал.
Мій вогонь гасне... Неси мою іскру далі, дитино.
Вмієш плавати? Якщо ні, тобі не пощастило.
Бульк... Насправді я теж не вмів плавати.
Навіть приплив питає в мене дозволу. А ти ні.
Хвиля відступила. І я відступаю.
Мої стріли мокрі, але гострі.
Остання стріла впала в море. Тепер риби сміятимуться.
Триста років я бережу коралову браму.
Триста років... Нарешті я можу сісти.
Твій крик я теж поставлю на полицю.
Не звільняй місце, я не залишуся.
Буря вщухла... Ніколи не чула море таким тихим.
Обожнюю кидатися болотом. Почнемо?
Я обличчям у болоті. Принаймні у знайомому.
Кожному каменю тут я дав ім'я. Не наступай!
Бережи Османа... Це отой сірий камінь.
Твої кроки чути за два кілометри.
Наступного разу приходь навшпиньки, так чемніше.
Мій щит витесано з гори.
Щит, витесаний з гори... повертається до гори.
Терпіти не можу битися до сніданку.
Відкладемо будильник на п'ять хвилин?
Я знову засну... ще на тисячу років. Не шуми.
Не траплявся мій повітряний змій? Ні? Тоді до бою.
Мій змій... ось же він. Дякую.
Вітер прошепотів твоє ім'я. Мені не сподобалося.
Тепер вітер кричить твоє ім'я. Гаразд, воно гарне.
Я віддаю стрілу бурі, і вона знаходить тебе.
Вітер змінився. Цього я не врахував.
Хмарну браму зачинено. Години відвідин скінчилися.
Брама лишилася відчиненою. Буде протяг...
Від одного помаху моїх крил переїжджають села.
На переїздах можна було б розбагатіти.
Мої крила втомилися. Тепер небо під твоєю опікою.
М-м-мені не холодно, це т-т-ти тремтиш!
Зізнаюся... я страшенно мерз.
Тобі не захочеться знати, хто лежить під кригою.
Крига тріснула. Усередині світліше, ніж я думав.
Сніг сховає твої сліди. Ніхто тебе не знайде.
Я загубив власний слід... Яка довга зима.
Мій крижаний мур жодного разу не танув.
Я тану. Дивно, мені подобається.
Моя корона з інею, моє терпіння з льодовика.
Хочеш ковдру?
Та ковдра... пропозиція ще чинна?
У мене завжди таке волосся, не питай!
У мене батарейка сіла. Справді.
Хто переступить цей дріт, того вдарить струмом.
Вибило запобіжник. Викличте електрика.
Від блискавки не тікають, лише рахують: раз, два...
...три. Твоя лічба швидша за мою.
Я стережу браму бурі. Дзвінок теж не працює.
Проходь. Дзвінок уже працює, чуєш?
П'ять володарів упали. Уся їхня сила тепер у мені!
Час висмикнути тебе з розетки.
Вогні гаснуть... Хтось згори стежить за тобою. Бережися.
Мьольнір сьогодні в гуморі. Погана новина для тебе.
Ми десь уже зустрічалися.
Дружба дружбою, а арена окремо!
ХА! Сьогодні в Асгарді вип'ють на твою честь!
Ніхто ще не підіймався на Олімп сходами.
Ліфт був зламаний.
Униз полетиш із блискавкою!
Годі гріти мій трон, краще підбери мою бороду, дитино.
Я маю тризуб і терпіння. Терпіння скінчилося.
То покінчимо й із тризубом.
Хай сім морів упадуть на тебе!
Моря дадуть тобі дорогу. Тільки... не сміти.
Зрештою всі приходять до мене. Тобі ще рано.
Так, я без запису.
Цербере, у нас гості!
Уперше хтось іде геть від моєї брами. Моєму псові ти до вподоби.
ВІЙНА! Нарешті двері відчинили копняком!
Насправді вони були відчинені.
Байдуже! В АТАКУ!
Я виграв тисячу воєн. Найкраща та, яку я програв.
Ти програєш за сім ходів. Я все розрахувала.
А восьмий хід теж?
...Цього питання в плані не було.
Помилка в розрахунках моя. Сьогодні ти вчиш мене.
Спершу пісня, потім сонячний спалах.
Можна пропустити пісню?
Жодної поваги до мистецтва! Хай тебе вразить сонце!
У моїй лірі луснула струна... І все ж фінал гарний.
За мудрість я віддав око. Тим оком я бачив тебе.
А кінець теж?
Бачив. Але все одно битимуся.
Мої круки розкажуть це дев'ятьом світам. Я ж і так знав.
Насправді мене тут немає. А може, є.
Котрий із них справжній?
Той, що лишився цілим!
Я вдаю, що програв... Гаразд, ні. Боляче було.
Я зважу твоє серце і перо.
Сніданок був заситний, це рахується?
Терези не розуміють жартів, смертна душе.
Терези в рівновазі. Твоє серце легше за перо. Проходь.
Якщо я не зійду, ранок не настане!
Тоді закінчімо до полудня.
Я не зводжу з тебе очей. Обох.
Сонце сідає... Не журися, завтра я знову зійду.
Я вбив восьмиголового дракона. У тебе лише одна голова.
Одна, зате не порожня.
Буре, стань моїм мечем!
Мій меч у піхвах. Вітер схиляється перед тобою.
Коли починається танець, всесвіт замовкає.
Танці не моя сильна сторона.
Тоді вивчиш свій останній крок.
Кожна руйнація є початком. Цей танець веди далі ти.
Я прийшов із дев'ятого підземного поверху, сонце сліпить.
Затулити штори?
Дякую, темряву я приніс із собою.
Знову дев'ять поверхів униз... Сходи вже чекають на мене.
Небо мій намет, а зорі його цвяхи.
Гостей приймаєш?
Спершу покажи відвагу, потім вип'ємо кумису.
Благословення тепер твоє. Небо напише твоє ім'я зорями.
Тебе написав я. І твій кінець напишу я.
Час відкласти перо.
Ласкаво просимо на останню сторінку.
Моє перо впало... Візьми його. Далі пиши ти.
Ми вшістьох... і цього забракло. Стихії салютують тобі.
Гарне волосся. Аж шкода.
Через тебе моя кава лишилася недопита.
Знову якийсь герой?
Я сьогодні зовсім не в гуморі.
Звідки в тебе цей костюм?
Твоя мама знає, що ти тут?
Ти мені вже снишся.
Останній шанс утекти.
Це була навіть не розминка.
Тиша... а тоді буря.
Минулий герой казав те саме.
Тисни на кнопки швидше, знадобиться.
Ця сцена моя!
Хм. Мені уявлявся хтось вищий.
Правила тут мої.
У мене був обід, ну та гаразд.
Бал за сміливість.
Не кліпай.
Чуєш музику? Гарно, правда?
Друзі розповідали мені про тебе.
Програєш, то без сліз.
Готуйся. Або не готуйся.
Схоже, це надовго.
Сьогодні зорі на моєму боці.
Ніч не спить. І я теж.
Усе скінчиться, перш ніж ти кліпнеш.
Тут ніхто не пройде.
Згори все здається малим.
Моя стріла знає ціль.
Охолонь. Або замерзни.
Зараз тут стане трохи гаряче!
Твій кінець мені давно відомий.
За мою честь!
Ціль захоплено.
Хвилі за моєю спиною.
У мене дев'ять життів, а в тебе?
Геть, тіні!
Я всюди водночас.
Скеля не зрушить із місця.
Шукай, за що триматися!
Новий світ, старі клопоти.
Дракон у мені прокинувся.
Всесвіт мій трон.
Світло йде зі мною.
Тепер ваша черга стати на коліна.
Тепер цю історію пишу я.
Більше ніхто не лишиться в темряві.
Вставай і бийся! Твоя історія тут не закінчується.
Я Тор, володар грому.
Даю тобі ще один шанс.
У цьому розділі твої удари у 5 РАЗІВ сильніші!
Кайра стер історію. Усе спочатку... той герой уже не повернеться.
Вітаю. Я Кайра, початок усього. Я чекав на тебе.
Тридцять битв, шість стихій... Я стежив за кожним твоїм кроком.
Їх створив я. І тебе теж.
Тепер я запропоную тобі вибір.
Або ти приймеш силу РУЙНУВАННЯ...
...або зникнеш, усе скінчиться, і гра почнеться знову.
Усі шість володарів тут. Тікати нікуди!
Тепер усі їхні душі мої.
Нікого не залишиться.
Ти. Так, ти, перед екраном.
Це ти привів мене сюди своєю грою.
Грати більше нема в що.
Прощавай.
Зроби вибір.
1) ПРИЙНЯТИ СИЛУ РУЙНУВАННЯ
2) ВІДМОВИТИСЯ І БИТИСЯ
Стихія поглинула тебе... але історія не скінчилася.
Отже, це пробудження! Моя отрута мала тебе вбити...
Ні! Мої клітки... вони всі відчиняються!
Усе почалося з пера. Кайра написав шість стихій: вогонь, воду, землю, вітер, лід і блискавку.
Та володарі стихій не встояли перед своєю силою. Вони розкололи світ на шість частин.
Воїни вирушили в дорогу. Багато хто не повернувся... Ніхто не знає, де вони зникли.
У землях Піри горить навіть повітря. З кожним кроком здіймається попіл.
Вогонь згас, хвилі здійнялися. Королева води стежить за тобою з глибин.
Земля тремтить. Серед каміння чути подих Горма.
Вітер шепоче твоє ім'я. Володарі неба чекають на тебе.
Подих замерзає. У серці криги прокидається щось прадавнє.
Остання стихія: блискавка. За бурею стоїть брама Кайри.
5 ворогів, 1 володар
Прилетіла маленька іскра. Я її загашу.
Під моїми хвилями всі замовкають.
Думаєш, гори не ходять? Помилка.
Мене не спіймати. Ніхто не втримає вітер.
Замерзати не боляче. Просто... зупиняєшся.
Треба було тікати до грому.
За крок до брами Горма з темряви почувся голос...
Тут небезпечно. Що ви тут робите?
Я збирала цілющі трави. Моя хата поруч із тією печерою.
Відвести її додому
Іти своєю дорогою
Вибачте. Мені ніколи, Горм чекає на мене.
Он як? Розумію. То йди своєю дорогою, дитино.
Але я цього не забуду. У мить твоєї слабкості... ми зустрінемося знову.
Ось і прийшли. Темнувато, вже вибач. У казані вариться мій суп.
Така доброта варта нагороди. Ось, випий. Це з гірських трав.
Дякую. Смак... трохи дивний.
Голова... паморочиться. Що ви... туди поклали?
Як легко обдурити добрі серця! Спи... Місце поруч з іншими воїнами готове.
Де я? Ці воїни... Усі непритомні!
Нехай. З цієї печери ще ніхто не виходив. І ти не вийдеш!
ГОСПОДИНЯ ПЕЧЕРИ
Прокидайтеся! Відьми вже немає. Ви вільні.
Ми були тут місяцями... Хто б тебе не послав, ми в боргу перед ним.
Ми всі повірили тій бабусі. Але на ногах тримаєшся тільки ти.
Це наша сила і чари, відібрані у відьми. Тепер усе це твоє!
ВІДКРИТО ТАЄМНУ НАГОРОДУ
Таємна здібність: обери її на екрані «Здібності»
Отже... мій герой перевершив мене. Закінчуй.
Я лишилася сама серед того каміння. Пам'ятаєш, дитино?
Тепер ти без сил і в ранах. Саме цієї миті я й чекала!
ПОМСТА
Цього разу пощади не буде
Я програла... Але воїнів у моїй печері тепер ніхто не знайде!
Якби того дня я допоміг їй... може, їх вдалося б урятувати.
Кожен вибір має ціну. Тепер закінчімо розпочате.
Ти найкраща історія, яку я написав. Перо лишаю тобі.
Кайра розчинився у світлі. Уперше шість стихій зустрілися під одним небом.
Врятовані з печери воїни стояли поруч. Більше ніхто не йшов сам.
Усі були вільні. Але про воїнів із печери більше ніхто не чув...
Воїнів урятовано! Тепер черга Горма.
Повернутися до боса
Швидкість огляду (геймпад)
Допомога прицілу
Інверсія Y
утримуй, малюй стрілки правим стиком або хрестовиною, відпусти: закляття готове`,
  ar: `وُلدتُ من الرماد، وستعود أنت أيضًا رمادًا.
المحيط لا ينسى. كل صرخة غرقت محفوظة عندي.
نمتُ ألف عام. من يوقظني يندم.
أنفاسك لي، أستردها متى شئت.
حتى الزمن يتجمد فيّ. حان دور قلبك.
ما إن ترمش حتى تكون قد أُصبت.
اليوم نوبتي الأولى. استسلم بسرعة من فضلك!
معلمي لم يعلمني شرب الماء قط...
لم يعبر أحد هذا الجسر دون أن يصير رمادًا.
الجسر لك. انتبه، الدرابزين ساخن.
أتبع دخانك منذ ثلاثة أيام.
كنت الصياد... فصرت الفريسة. يا له من يوم غريب.
درعي صُنع في الحمم. وأنت، بماذا صُنعت؟
تصدّع درعي، لكن كبريائي ما زال دافئًا.
تجاوزتَ أربعة من رجالي. لستُ الخامس، أنا الأخير.
إذن لنشعل المشواة.
ناري تنطفئ... احمل شرارتي يا صغيري.
هل تجيد السباحة؟ إن لم تكن كذلك فيا لسوء حظك.
بلوب... في الحقيقة أنا أيضًا لا أجيد السباحة.
حتى المد يستأذنني، أما أنت فلم تفعل.
انسحبت الموجة، وأنا أنسحب أيضًا.
سهامي مبللة لكنها حادة.
سقط سهمي الأخير في البحر. ستضحك الأسماك الآن.
أحرس بوابة المرجان منذ ثلاثمئة عام.
ثلاثمئة عام... أخيرًا أستطيع الجلوس.
سأضع صرختك على الرف أيضًا.
لا تُفسحي مكانًا، لن أبقى.
هدأت العاصفة... لم أسمع البحر بهذا الهدوء من قبل.
أحب رمي الطين. هل أنت مستعد؟
وجهي في الطين. على الأقل هو مألوف.
أعطيت كل حجر هنا اسمًا. لا تدُس عليها!
اعتنِ بعثمان... إنه ذلك الحجر الرمادي.
سمعت خطواتك من بُعد كيلومترين.
في المرة القادمة تعال على أطراف أصابعك، هذا من الأدب.
ترسي نُحت من جبل.
ترس نُحت من الجبل... يعود إلى الجبل.
لا أحب القتال قبل الفطور.
هل نؤجل المنبه خمس دقائق؟
سأعود إلى النوم... ألف عام أخرى. لا تُصدر ضجة.
هل رأيت طائرتي الورقية؟ لا؟ إذن لنتقاتل.
طائرتي الورقية... ها هي هناك. شكرًا.
همست الريح باسمك. لم يعجبني.
الآن تصرخ الريح باسمك. حسنًا، إنه جميل.
أترك سهمي للعاصفة وهي تجدك.
غيّرت الريح اتجاهها. لم أحسب ذلك.
بوابة الغيوم مغلقة. انتهى وقت الزيارة.
بقيت البوابة مفتوحة. سيكون هناك تيار هواء...
بخفقة من جناحيّ تنتقل قرى بأكملها.
لو عملتِ في نقل الأثاث لصرتِ ثرية.
تعبت أجنحتي. السماء الآن أمانة عندك.
أ-أ-أنا لا أشعر بالبرد، أنت من ي-ي-يرتجف!
أعترف... كنت أتجمد من البرد.
لا تريد أن تعرف من يرقد تحت الجليد.
تشقق الجليد. الداخل أكثر إشراقًا مما ظننت.
الثلج يمحو آثارك. لن يجدك أحد.
أضعتُ أثري أنا... ما أطول هذا الشتاء.
جداري الجليدي لم يذب قط.
إنني أذوب. غريب، لقد أعجبني ذلك.
تاجي من الصقيع وصبري من الجليد.
هل تريد بطانية؟
عرض البطانية... هل ما زال قائمًا؟
شعري هكذا دائمًا، لا تسأل!
نفدت بطاريتي. حقًا.
من يعبر هذا السلك يُصعق.
احترق الفيوز. نادوا الكهربائي.
لا مفر من البرق، يمكنك العد فقط: واحد، اثنان...
...ثلاثة. لقد عددتَ أسرع مني.
أنا حارس بوابة العاصفة. والجرس لا يعمل أيضًا.
تفضل بالمرور. الجرس يعمل الآن، هل تسمعه؟
سقط خمسة أسياد، وقوتهم كلها اجتمعت فيّ!
جئت لأفصل عنك الكهرباء.
الأنوار تنطفئ... هناك من يراقبك من الأعلى. احذر.
ميولنير في مزاج جيد اليوم. خبر سيئ لك.
أعرفك من مكان ما.
الصداقة شيء والساحة شيء آخر!
ها! الليلة ستشرب أسغارد على شرفك!
أنت أول من يصعد الأولمب على الدرج.
كان المصعد معطلًا.
ستنزل مع الصاعقة!
كفّ عن تدفئة عرشي واجمع لحيتي يا بني.
لديّ رمح ثلاثي ولديّ صبر. لقد نفد الصبر.
فلننهِ الرمح أيضًا.
فلتنهمر عليك البحار السبعة!
ستفسح لك البحار الطريق. لكن... لا ترمِ القمامة.
الكل يأتي إليّ في النهاية. لقد أتيت مبكرًا.
صحيح، لم يكن لديّ موعد.
سيربيروس، لدينا ضيف!
لأول مرة يعود أحد من بابي. لقد أحبك كلبي.
الحرب! أخيرًا ركل أحدهم الباب ودخل!
في الحقيقة كان الباب مفتوحًا.
لا يهم! هجوم!
ربحتُ ألف حرب. وأجملها هذه التي خسرتها.
ستخسر بعد سبع حركات. لقد حسبتها.
وهل حسبتِ الحركة الثامنة؟
...هذا السؤال لم يكن في الخطة.
خطأ الحساب مني. اليوم أنت المعلم.
أغنية أولًا، ثم انفجار شمسي.
هل يمكننا تخطي الأغنية؟
يا لقلة احترام الفن! فلتضربك الشمس!
انقطع وتر قيثارتي... ومع ذلك كان ختامًا جميلًا.
ضحيت بعين من أجل الحكمة، وبتلك العين رأيتك.
وهل رأيت النهاية أيضًا؟
رأيتها، وسأقاتل رغم ذلك.
ستروي غرباني هذا للعوالم التسعة. أما أنا فكنت أعلم.
في الواقع لستُ هنا. أو ربما أنا هنا.
أيهم الحقيقي؟
الذي لم تضربه!
أتظاهر بالهزيمة... حسنًا، لا أتظاهر. لقد آلمني.
سأزن قلبك بريشة.
أكثرت من الفطور، هل يُحتسب ذلك؟
الميزان لا يفهم المزاح أيها الفاني.
الميزان متعادل. قلبك أخف من الريشة. اعبر.
إن لم أُشرق فلن يأتي الصباح!
إذن لننتهِ قبل الظهر.
عيني عليك. كلتاهما.
الشمس تغرب... لا تقلق، سأشرق غدًا من جديد.
قتلتُ التنين ذا الرؤوس الثمانية. وأنت برأس واحد.
واحد لكنه مملوء.
أيتها العاصفة، كوني سيفي!
أعدت سيفي إلى غمده. الريح تنحني لك.
حين يبدأ الرقص يصمت الكون.
لستُ بارعًا في الرقص.
إذن ستتعلم خطوتك الأخيرة.
كل دمار بداية. أنت من قاد هذه الرقصة.
أتيت من تسعة طوابق تحت الأرض، والشمس تبهر عينيّ.
هل نسدل الستارة؟
شكرًا، لقد أحضرت الظلام معي.
سأنزل تسعة طوابق... الدرج ينتظرني مجددًا.
السماء خيمتي والنجوم أوتادها.
هل تستقبل الضيوف؟
أظهر شجاعتك أولًا ثم نشرب القُمِز.
البركة لك الآن. ستكتب السماء اسمك بالنجوم.
أنا من كتبك، وأنا من سيكتب نهايتك.
حان وقت ترك القلم.
مرحبًا بك في الصفحة الأخيرة.
سقط قلمي... خذه. ما بعد هذا اكتبه أنت.
نحن الستة معًا... ولم يكفِ ذلك. العناصر تحييك.
شعرك جميل. يا للأسف.
جعلتني أترك قهوتي في منتصفها.
بطل آخر؟
لست في مزاج جيد اليوم.
من أين اشتريت هذا الزي؟
هل تعلم أمك أنك هنا؟
لقد رأيتك في حلمي.
فرصتك الأخيرة للهرب.
لم أقم حتى بالإحماء.
صمت... ثم عاصفة.
البطل السابق قال ذلك أيضًا.
اضغط الأزرار بسرعة، ستحتاج إلى ذلك.
هذا المسرح لي!
همم. ظننتك أطول.
أنا من يضع القواعد.
كان وقت الغداء، لكن لا بأس.
نقطة لشجاعتك.
لا ترمش.
هل تسمع الموسيقى؟ جميلة، أليس كذلك؟
حدثني أصدقائي عنك.
إن خسرت فلا بكاء.
استعد. أو لا تستعد.
يبدو أن هذا سيطول.
النجوم اليوم إلى جانبي.
الليل لا ينام، ولا أنا.
سينتهي الأمر قبل أن ترمش.
لن يمر أحد من هنا.
من الأعلى يبدو كل شيء صغيرًا.
سهمي يعرف هدفه.
ابقَ هادئًا، أو تجمّد.
ستسخن الأجواء قليلًا!
لقد رأيت نهايتك منذ زمن.
من أجل شرفي!
تم تحديد الهدف.
الأمواج من خلفي.
لديّ تسع أرواح، وأنت؟
ابتعدي أيتها الظلال!
أنا في كل مكان في اللحظة نفسها.
الصخرة لا تتزحزح.
ابحث عن شيء تتمسك به!
عالم جديد وهموم قديمة.
استيقظ التنين الذي بداخلي.
الكون عرشي.
النور يسير معي.
حان دوركم لتركعوا.
أنا من يكتب هذه القصة الآن.
لن يبقى أحد في الظلام بعد اليوم.
انهض أيها المحارب! قصتك لا تنتهي هنا.
أنا ثور، سيد الرعد.
أمنحك فرصة أخرى.
ضرباتك في هذا الفصل أقوى بخمس مرات!
محا كايرا القصة. كل شيء من البداية... ذلك البطل لن يعود أبدًا.
مرحبًا. أنا الخالق كايرا. كنت أنتظرك.
ثلاثون معركة وستة عناصر... راقبتُ كل خطوة لك.
أنا من خلقهم، وخلقك أيضًا.
سأعرض عليك الآن خيارين.
إما أن تأخذ قوة الدمار...
...أو تتلاشى وينتهي كل شيء وتبدأ اللعبة من جديد.
الأسياد الستة جميعهم هنا. لا مهرب لك!
أرواحهم جميعًا لي الآن.
لن يبقى أحد.
أنت. نعم، أنت الجالس أمام الشاشة.
أنت من أوصلني إلى هنا.
لم يبقَ شيء للّعب.
وداعًا.
حدد اختيارك.
1) خذ قوة الدمار
2) ارفض وقاتل
ابتلعك العنصر... لكن القصة لم تنتهِ.
إذن استيقظت! كان يجب أن يقتلك سمّي...
لا! أقفاصي... كلها تنفتح!
بدأ كل شيء بقلم. كتب الخالق كايرا ستة عناصر: النار والماء والأرض والريح والجليد والبرق.
لكن أسياد العناصر استسلموا لقوتهم، فقسموا العالم إلى ستة أجزاء.
انطلق المحاربون، ولم يعد كثير منهم... لا أحد يعلم أين اختفوا.
في أرض بيرا حتى الهواء يحترق. الرماد يتطاير مع كل خطوة.
انطفأت النار وعلت الأمواج. ملكة الماء تراقبك من الأعماق.
الأرض ترتجف. تُسمع أنفاس غورم بين الصخور.
الريح تهمس باسمك. سيدة السماء تنتظرك.
أنفاسك تتجمد. شيء عتيق يستيقظ في قلب الجليد.
العنصر الأخير: البرق. خلف العاصفة بوابة الخالق.
5 أعداء وسيد واحد
جاءت شرارة صغيرة. سأطفئها أنا.
تحت أمواجي يصمت الجميع.
ظننتَ أن الجبال لا تمشي. لقد أخطأت.
لا يمكنك الإمساك بي. لا أحد يمسك الريح.
التجمد لا يؤلم. فقط... تتوقف.
كان عليك الهرب قبل أن ترعد السماء.
على بُعد خطوة من بوابة غورم، سُمع صوت في الظلام...
هذا مكان خطير. ماذا تفعلين هنا؟
كنت أجمع الأعشاب الطبية. بيتي بجانب ذلك الكهف تمامًا.
أوصلها إلى بيتها
تابع طريقك
آسف. لا وقت لديّ، غورم ينتظرني.
حقًا؟ فهمت. امضِ في طريقك إذن يا بني.
لكنني لن أنسى هذا. في أضعف لحظاتك... سنلتقي مجددًا.
ها قد وصلنا. المكان مظلم قليلًا، اعذرني. حسائي يغلي في القدر.
لا يمكنني ترك معروفك بلا مقابل. خذ، اشرب هذا. صنعته من أعشاب الجبل.
شكرًا لكِ. طعمه... غريب قليلًا.
رأسي... يدور. ماذا وضعتِ... في هذا؟
ما أسهل خداع الطيبين! نم... مكانك بجانب بقية المحاربين جاهز.
أين أنا؟ هؤلاء المحاربون... كلهم فاقدو الوعي!
لا بأس. لم يخرج أحد من هذا الكهف قط، ولن تخرج أنت أيضًا!
سيدة الكهف
استيقظوا! رحلت الساحرة. أنتم أحرار الآن.
كنا هنا منذ أشهر... أيًّا كان من أرسلك، فنحن مدينون له.
كلنا صدّقنا تلك العجوز. لكنك وحدك بقيت واقفًا.
هذه قوتنا، وهذا السحر الذي أخذناه من الساحرة. كلاهما لك الآن!
فُتحت المكافأة السرية
قدرة سرية: جهّزها من شاشة القدرات
إذن... البطل الذي كتبته تفوّق عليّ. أنهِ الأمر.
تركتني وحدي بين تلك الصخور. هل تذكر يا بني؟
أنت الآن متعب وجريح. هذه هي اللحظة التي انتظرتها!
انتقام
لن ترحم هذه المرة
هُزمت... لكن لن يجد أحد المحاربين في كهفي بعد الآن!
لو ساعدتها ذلك اليوم... ربما كنت أنقذتهم.
لكل اختيار ثمن. فلننهِ الآن ما بدأناه.
أنت أفضل قصة كتبتها. أترك لك القلم.
امتزج الخالق بالنور. ولأول مرة التقت العناصر الستة تحت سماء واحدة.
وقف بجانبك المحاربون الذين أنقذتهم من الكهف. لن يسير أحد وحيدًا بعد الآن.
أصبح الجميع أحرارًا. لكن لم يسمع أحد عن محاربي الكهف ثانية...
نجا المحاربون! الآن دور غورم.
استدر نحو الزعيم
سرعة النظر بالذراع
مساعدة التصويب
عكس عمودي
اضغط باستمرار وارسم الأسهم بالعصا اليمنى أو أزرار الاتجاه ثم اترك: ينطلق السحر`,
  fa: `من از میان خاکستر زاده شدم. تو هم خاکستر خواهی شد.
اقیانوس فراموش نمی‌کند. هر فریاد غرق‌شده‌ای نزد من است.
هزار سال خوابیدم. هر که بیدارم کند پشیمان می‌شود.
نفست مال من است. هر وقت بخواهم پسش می‌گیرم.
حتی زمان هم در من یخ می‌زند. نوبت قلب توست.
تا پلک بزنی، ضربه را خورده‌ای.
امروز اولین نگهبانی من است. لطفاً زود تسلیم شو!
استادم هیچ‌وقت آب خوردن یادم نداده بود...
هیچ‌کس بدون خاکستر شدن از این پل نگذشته.
پل مال تو. مراقب باش، نرده‌ها داغ‌اند.
سه روز است که دنبال دود تو هستم.
شکارچی بودم... شکار شدم. چه روز عجیبی.
زره من در گدازه ساخته شد. تو در چه ساخته شدی؟
زرهم ترک خورد، ولی غرورم هنوز گرم است.
از چهار نفر من گذشتی. من پنجمی نیستم، آخری هستم.
پس منقل را روشن کنیم.
آتشم خاموش می‌شود... جرقه‌ام را تو ببر، فرزندم.
شنا بلدی؟ اگر نه، بد شد برایت.
قلپ... راستش من هم شنا بلد نبودم.
جزر و مد هم از من اجازه می‌گیرد، تو نگرفتی.
موج عقب نشست. من هم عقب می‌نشینم.
تیرهایم خیس‌اند اما تیز.
آخرین تیرم به دریا افتاد. حالا ماهی‌ها می‌خندند.
سیصد سال است که دروازه مرجان را نگه می‌دارم.
سیصد سال... بالاخره می‌توانم بنشینم.
فریاد تو را هم روی قفسه می‌گذارم.
جا باز نکن، نمی‌مانم.
طوفان خوابید... هرگز دریا را این‌قدر ساکت نشنیده بودم.
گل پرت کردن را دوست دارم. آماده‌ای؟
صورتم در گل فرو رفت. دست‌کم آشناست.
روی همه این سنگ‌ها اسم گذاشته‌ام. لگدشان نکن!
مراقب عثمان باش... همان سنگ خاکستری.
صدای پایت از دو کیلومتری می‌آمد.
دفعه بعد نوک پا بیا، زشت است.
سپرم از یک کوه تراشیده شده.
سپری که از کوه تراشیده شد... به کوه برمی‌گردد.
از دعوا پیش از صبحانه هیچ خوشم نمی‌آید.
زنگ ساعت را پنج دقیقه عقب بیندازیم؟
دوباره می‌خوابم... این بار هزار سال دیگر. سروصدا نکن.
بادبادکم را ندیدی؟ نه؟ پس بجنگیم.
بادبادکم... آنجاست. ممنون.
باد نامت را زمزمه کرد. خوشم نیامد.
حالا باد نامت را فریاد می‌زند. خب، قشنگ است.
تیرم را به طوفان می‌سپارم، خودش پیدایت می‌کند.
باد جهتش را عوض کرد. این را حساب نکرده بودم.
دروازه ابرها بسته است. وقت ملاقات تمام شد.
دروازه باز ماند. کوران می‌شود...
با یک بال زدن من روستاها جابه‌جا می‌شوند.
اگر باربری راه می‌انداختی پولدار می‌شدی.
بال‌هایم خسته شدند. حالا آسمان به تو سپرده شده.
م-م-من سردم نیست، تو د-د-داری می‌لرزی!
اعتراف می‌کنم... خیلی سردم بود.
نمی‌خواهی بدانی زیر یخ چه کسانی هستند.
یخ ترک خورد. داخلش روشن‌تر از آن است که فکر می‌کردم.
برف ردت را می‌پوشاند. کسی پیدایت نمی‌کند.
رد خودم را گم کردم... زمستان چقدر طولانی است.
دیوار یخی من هرگز آب نشده.
دارم آب می‌شوم. عجیب است، خوشم آمد.
تاجم از شبنم یخ‌زده است و صبرم از یخچال.
پتو می‌خواهی؟
پیشنهاد پتو... هنوز سر جایش هست؟
موهایم همیشه همین‌طور است، نپرس!
باتری‌ام تمام شد. جدی می‌گویم.
هر که از این سیم بگذرد برق می‌گیردش.
فیوزم پرید. برق‌کار خبر کنید.
از صاعقه نمی‌شود فرار کرد، فقط می‌شمارند: یک، دو...
...سه. تو زودتر از من شمردی.
من نگهبان دروازه طوفانم. زنگ هم کار نمی‌کند.
بفرما رد شو. زنگ حالا کار می‌کند، می‌شنوی؟
پنج سرور افتادند. نیروی همه‌شان در من جمع شد!
آمده‌ام از برق بکشمت.
چراغ‌ها خاموش می‌شوند... کسی از بالا تماشایت می‌کند. مراقب باش.
میولنیر امروز سرحال است. خبر بدی برای تو.
تو را از جایی می‌شناسم.
رفاقت جدا، میدان جدا!
ها! امشب آسگارد به افتخار تو می‌نوشد!
تو اولین کسی هستی که با پله به المپ آمدی.
آسانسور خراب بود.
با صاعقه پایین می‌روی!
گرم کردن تختم را بس کن و ریشم را جمع کن، پسرم.
یک نیزه سه‌شاخه دارم و صبر. صبرم تمام شد.
پس نیزه را هم تمام کنیم.
هفت دریا بر سرت بریزد!
دریاها راهت می‌دهند. فقط... زباله نریز.
همه آخرش پیش من می‌آیند. تو زود آمدی.
درست است، وقت قبلی نداشتم.
سربروس، مهمان داریم!
اولین بار است کسی از دروازه من برمی‌گردد. سگم از تو خوشش آمد.
جنگ! بالاخره یکی در را با لگد باز کرد!
راستش در باز بود.
فرقی ندارد! حمله!
هزار جنگ را بردم. زیباترینشان همین بود که باختم.
هفت حرکت دیگر می‌بازی. حساب کرده‌ام.
حرکت هشتم را هم حساب کردی؟
...این سؤال در نقشه نبود.
خطای محاسبه از من بود. امروز معلم تویی.
اول یک ترانه، بعد یک انفجار خورشیدی.
می‌شود از ترانه بگذریم؟
بی‌احترامی به هنر! خورشید بزندت!
سیم چنگم پاره شد... با این حال پایان زیبایی بود.
یک چشمم را برای خرد دادم. تو را با همان چشم دیدم.
پس پایانش را هم دیدی؟
دیدم. با این حال می‌جنگم.
کلاغ‌هایم این را برای نُه جهان تعریف می‌کنند. من که می‌دانستم.
من در واقع اینجا نیستم. یا شاید هستم.
کدام واقعی است؟
آن که نزدی!
دارم وانمود می‌کنم باختم... خب، نه. درد داشت.
قلبت را با پر وزن خواهم کرد.
در صبحانه زیاده‌روی کردم، حساب است؟
ترازو شوخی سرش نمی‌شود، فانی.
ترازو برابر است. قلبت از پر سبک‌تر بود. بگذر.
اگر من طلوع نکنم صبح نمی‌شود!
پس تا ظهر تمامش کنیم.
چشمم به توست. هر دو تایش.
خورشید غروب می‌کند... نگران نباش، فردا باز طلوع می‌کنم.
اژدهای هشت‌سر را کشتم. تو یک سر داری.
یکی، ولی پر.
ای طوفان، شمشیرم باش!
شمشیرم را غلاف کردم. باد به تو تعظیم کرد.
وقتی رقص شروع شود، کیهان ساکت می‌شود.
من رقص چندان بلد نیستم.
پس آخرین گامت را یاد می‌گیری.
هر ویرانی یک آغاز است. این رقص را تو رهبری کردی.
از نُه طبقه زیر زمین آمده‌ام، خورشید چشمم را می‌زند.
پرده را بکشیم؟
ممنون، تاریکی را خودم آورده‌ام.
نُه طبقه پایین می‌روم... پله‌ها باز منتظرم‌اند.
آسمان خیمه من است و ستاره‌ها میخ‌هایش.
مهمان می‌پذیری؟
اول دلاوری‌ات را نشان بده، بعد قمیز می‌نوشیم.
برکت حالا با توست. آسمان نامت را با ستاره‌ها می‌نویسد.
من تو را نوشتم. پایانت را هم من می‌نویسم.
وقت زمین گذاشتن قلم رسیده.
به آخرین صفحه خوش آمدی.
قلمم افتاد... برش دار. از اینجا به بعد را تو بنویس.
هر شش نفر با هم... و باز هم کافی نبود. عناصر به تو سلام می‌دهند.
موهایت قشنگ است. حیف می‌شود.
نگذاشتی قهوه‌ام را تمام کنم.
باز هم یک قهرمان؟
امروز اصلاً حوصله ندارم.
آن لباس را از کجا خریدی؟
مادرت می‌داند اینجایی؟
تو را در خواب دیده بودم.
آخرین فرصتت برای فرار.
من هنوز گرم هم نشده‌ام.
سکوت... و بعد طوفان.
قهرمان قبلی هم همین را گفت.
دکمه‌ها را تند بزن، لازمت می‌شود.
این صحنه مال من است!
هوم. فکر می‌کردم قدت بلندتر باشد.
قانون‌ها را من می‌گذارم.
وقت ناهارم بود، ولی باشد.
یک امتیاز برای شجاعتت.
پلک نزن.
موسیقی را می‌شنوی؟ قشنگ است، نه؟
دوستانم از تو گفته‌اند.
اگر باختی گریه نداریم.
آماده باش. یا نباش.
انگار این کار طول می‌کشد.
امروز ستاره‌ها طرف من‌اند.
شب نمی‌خوابد. من هم نه.
تا پلک بزنی تمام می‌شود.
هیچ‌کس از اینجا رد نمی‌شود.
از بالا همه چیز کوچک به نظر می‌رسد.
تیرم هدفش را می‌شناسد.
آرام باش. وگرنه یخ می‌زنی.
اوضاع کمی داغ می‌شود!
پایانت را خیلی وقت پیش دیده‌ام.
برای شرفم!
هدف قفل شد.
موج‌ها پشت من‌اند.
من نُه جان دارم، تو چه؟
سایه‌ها، کنار بروید!
من هم‌زمان همه جا هستم.
صخره از جایش تکان نمی‌خورد.
چیزی برای چسبیدن پیدا کن!
دنیایی تازه، دردسرهای قدیمی.
اژدهای درونم بیدار شد.
کیهان تخت من است.
نور همراه من راه می‌رود.
نوبت شماست که زانو بزنید.
حالا این داستان را من می‌نویسم.
دیگر کسی در تاریکی نمی‌ماند.
برخیز، جنگجو! داستانت اینجا تمام نمی‌شود.
من ثور هستم، سرور تندر.
یک فرصت دیگر به تو می‌دهم.
ضربه‌هایت در این بخش 5 برابر قوی‌تر است!
کایرا داستان را پاک کرد. همه چیز از اول... آن قهرمان دیگر برنمی‌گردد.
سلام. من کایرای آفریننده‌ام. منتظرت بودم.
سی نبرد، شش عنصر... هر قدمت را تماشا کردم.
آن‌ها را من آفریدم. تو را هم.
حالا دو گزینه پیش رویت می‌گذارم.
یا نیروی نابودی را می‌گیری...
...یا نابود می‌شوی، همه چیز تمام می‌شود و بازی از نو آغاز می‌شود.
هر شش سرور اینجا هستند. راه فراری نداری!
حالا روح همه‌شان مال من است.
هیچ‌کس باقی نمی‌ماند.
تو. بله، تو که جلوی صفحه‌ای.
تو مرا تا اینجا آوردی.
دیگر چیزی برای بازی نمانده.
خداحافظ.
انتخابت را بکن.
1) نیروی نابودی را بگیر
2) نپذیر و بجنگ
عنصر تو را بلعید... اما داستان تمام نشده.
پس بیدار شدی! زهرم باید تو را می‌کشت...
نه! قفس‌هایم... همه دارند باز می‌شوند!
همه چیز با یک قلم آغاز شد. کایرای آفریننده شش عنصر نوشت: آتش، آب، خاک، باد، یخ و صاعقه.
اما سروران عناصر مغلوب نیروی خود شدند و جهان را شش پاره کردند.
جنگجویان به راه افتادند. بسیاری بازنگشتند... کسی نمی‌داند کجا گم شدند.
در سرزمین پیرا حتی هوا می‌سوزد. با هر قدم خاکستر به هوا می‌رود.
آتش خاموش شد و موج‌ها بالا آمدند. ملکه آب از ژرفا تماشایت می‌کند.
زمین می‌لرزد. از میان سنگ‌ها صدای نفس گورم می‌آید.
باد نامت را زمزمه می‌کند. فرمانروای آسمان منتظر توست.
نفست یخ می‌زند. در قلب یخ چیزی کهن بیدار می‌شود.
آخرین عنصر: صاعقه. پشت طوفان دروازه آفریننده است.
5 دشمن، 1 سرور
جرقه کوچکی آمده. خودم خاموشش می‌کنم.
زیر موج‌های من همه ساکت می‌شوند.
فکر می‌کردی کوه‌ها راه نمی‌روند. اشتباه می‌کردی.
نمی‌توانی مرا بگیری. کسی باد را نگه نمی‌دارد.
یخ زدن درد ندارد. فقط... می‌ایستی.
باید پیش از غرش آسمان فرار می‌کردی.
یک قدم مانده به دروازه گورم، صدایی در تاریکی شنیده شد...
اینجا جای خطرناکی است. اینجا چه می‌کنید؟
گیاه دارویی جمع می‌کردم. خانه‌ام درست کنار آن غار جلوتر است.
او را به خانه‌اش ببر
به راهت ادامه بده
متأسفم. وقت ندارم، گورم منتظر من است.
این‌طور؟ می‌فهمم. پس به راهت برو، فرزندم.
اما این را فراموش نمی‌کنم. در ضعیف‌ترین لحظه‌ات... باز هم را می‌بینیم.
رسیدیم. کمی تاریک است، ببخش. سوپم در دیگ می‌جوشد.
نمی‌توانم خوبی‌ات را بی‌جواب بگذارم. بگیر، این را بنوش. از گیاهان کوهی است.
ممنونم. مزه‌اش... کمی عجیب است.
سرم... گیج می‌رود. چه چیزی... در این ریختید؟
خوش‌قلب‌ها چه راحت گول می‌خورند! بخواب... جایت کنار جنگجویان دیگر آماده است.
کجا هستم؟ این جنگجویان... همه بیهوش‌اند!
باشد. تا حالا هیچ‌کس از این غار بیرون نرفته. تو هم نمی‌روی!
صاحب غار
بیدار شوید! جادوگر رفت. دیگر آزادید.
ماه‌ها اینجا بودیم... هر که تو را فرستاده، مدیونش هستیم.
همه ما حرف آن پیرزن را باور کردیم. اما فقط تو سرپا ماندی.
این نیروی ماست، و جادویی که از جادوگر گرفتیم. هر دو حالا مال توست!
جایزه مخفی باز شد
توانایی مخفی: از صفحه توانایی‌ها انتخابش کن
پس... قهرمانی که نوشتم از من پیشی گرفت. تمامش کن.
مرا میان آن سنگ‌ها تنها گذاشته بودی. یادت هست، فرزندم؟
حالا خسته‌ای و زخمی. درست همان لحظه‌ای که منتظرش بودم!
انتقام
این بار هیچ رحمی نمی‌کند
شکست خوردم... اما دیگر کسی جنگجویان غارم را پیدا نمی‌کند!
اگر آن روز کمکش می‌کردم... شاید می‌توانستم نجاتشان بدهم.
هر انتخابی بهایی دارد. حالا کار نیمه‌تماممان را تمام کنیم.
تو بهترین داستانی هستی که نوشته‌ام. قلم را به تو می‌سپارم.
آفریننده به نور پیوست. شش عنصر برای نخستین بار زیر یک آسمان گرد آمدند.
جنگجویانی که از غار نجات دادی کنارت بودند. دیگر کسی تنها راه نمی‌رفت.
همه آزاد بودند. اما از جنگجویان غار دیگر خبری نشد...
جنگجویان نجات یافتند! حالا نوبت گورم است.
چرخش به سمت باس
سرعت نگاه دسته
کمک نشانه‌گیری
عمودی برعکس
نگه دار، فلش‌ها را با اهرم راست یا دکمه‌های جهت بکش و رها کن: جادو پرتاب می‌شود`,
  hi: `मैं राख से जन्मी हूँ। तुम भी राख में मिलोगे।
सागर कुछ नहीं भूलता। हर डूबी चीख मुझमें बसी है।
मैं हज़ार साल सोया। जो मुझे जगाता है, पछताता है।
तुम्हारी साँस मेरी है। जब चाहूँ वापस ले लूँ।
मुझमें समय भी जम जाता है। अब तुम्हारे दिल की बारी है।
पलक झपकते ही वार लग चुका होगा।
आज मेरी पहली पहरेदारी है। कृपया जल्दी हार मान लो!
गुरु ने मुझे कभी पानी पीना नहीं सिखाया...
राख बने बिना कोई इस पुल से नहीं गुज़रा।
पुल तुम्हारा है। सँभलना, रेलिंग गरम है।
तीन दिन से तुम्हारे धुएँ का पीछा कर रहा हूँ।
मैं शिकारी था... शिकार बन गया। कैसा अजीब दिन है।
मेरा कवच लावा में ढला है। तुम किसमें ढले हो?
कवच टूट गया, पर मेरा गर्व अब भी गरम है।
तुमने मेरे चार आदमी हराए। मैं पाँचवाँ नहीं, आख़िरी हूँ।
तो चलो, अँगीठी जलाएँ।
मेरी आग बुझ रही है... मेरी चिंगारी तुम सँभालो, बच्चे।
तैरना आता है? नहीं तो बुरा हुआ।
गुड़ुप... सच कहूँ तो मुझे भी तैरना नहीं आता था।
ज्वार भी मुझसे इजाज़त लेता है, तुमने नहीं ली।
लहर पीछे हट गई। मैं भी हटता हूँ।
मेरे तीर गीले हैं, पर नुकीले।
आख़िरी तीर समुद्र में गिर गया। अब मछलियाँ हँसेंगी।
तीन सौ साल से मूँगे के द्वार पर पहरा दे रहा हूँ।
तीन सौ साल... आख़िरकार बैठ सकूँगा।
तुम्हारी चीख भी मैं ताक पर रख दूँगी।
जगह मत बनाओ, मैं रुकने वाला नहीं।
तूफ़ान थम गया... समुद्र को इतना शांत पहले कभी नहीं सुना।
मुझे कीचड़ फेंकना पसंद है। तैयार हो?
मुँह कीचड़ में धँस गया। कम से कम जाना-पहचाना है।
इन सारे पत्थरों के नाम मैंने रखे हैं। इन पर पैर मत रखो!
उस्मान का ख़याल रखना... वही भूरा पत्थर।
तुम्हारे क़दम दो किलोमीटर दूर से सुनाई दे रहे थे।
अगली बार दबे पाँव आना, यही तमीज़ है।
मेरी ढाल पहाड़ से काटी गई है।
पहाड़ से कटी ढाल... पहाड़ को लौट रही है।
नाश्ते से पहले लड़ना मुझे ज़रा भी पसंद नहीं।
अलार्म पाँच मिनट आगे कर दें?
फिर सोने जा रहा हूँ... इस बार और हज़ार साल। शोर मत करना।
मेरी पतंग देखी? नहीं? तो फिर लड़ते हैं।
मेरी पतंग... वह रही। शुक्रिया।
हवा ने तुम्हारा नाम फुसफुसाया। मुझे पसंद नहीं आया।
अब हवा तुम्हारा नाम चिल्ला रही है। ठीक है, अच्छा है।
मैं तीर तूफ़ान को सौंपता हूँ, वह तुम्हें ढूँढ लेता है।
हवा का रुख़ बदल गया। यह तो सोचा ही नहीं था।
बादलों का द्वार बंद है। मिलने का समय ख़त्म।
द्वार खुला रह गया। हवा के झोंके आएँगे...
मेरे पंख एक बार फड़कें तो गाँव खिसक जाते हैं।
सामान ढोने का धंधा करतीं तो अमीर हो जातीं।
मेरे पंख थक गए। अब आसमान तुम्हारे हवाले।
म-म-मुझे ठंड नहीं लग रही, तुम क-क-काँप रहे हो!
मानता हूँ... मुझे बहुत ठंड लग रही थी।
बर्फ़ के नीचे कौन-कौन है, यह जानना नहीं चाहोगे।
बर्फ़ चटक गई। अंदर मेरी सोच से ज़्यादा उजाला है।
बर्फ़ तुम्हारे निशान ढक देगी। कोई तुम्हें नहीं ढूँढ पाएगा।
मैं अपना ही रास्ता भूल गया... सर्दी कितनी लंबी है।
मेरी बर्फ़ की दीवार कभी नहीं पिघली।
मैं पिघल रहा हूँ। अजीब है, अच्छा लगा।
मेरा ताज पाले का है और सब्र हिमनद का।
कंबल चाहिए?
कंबल वाली बात... अब भी पक्की है?
मेरे बाल हमेशा ऐसे ही रहते हैं, मत पूछो!
मेरी बैटरी ख़त्म। सच में।
जो यह तार लाँघेगा, उसे झटका लगेगा।
मेरा फ़्यूज़ उड़ गया। बिजली वाले को बुलाओ।
बिजली से भागा नहीं जाता, बस गिना जाता है: एक, दो...
...तीन। तुमने मुझसे पहले गिन लिया।
तूफ़ान के द्वार का पहरेदार मैं हूँ। घंटी भी ख़राब है।
आओ, निकलो। घंटी अब बज रही है, सुन रहे हो?
पाँच स्वामी गिर गए। उन सबकी ताक़त मुझमें समा गई!
मैं तुम्हारा प्लग निकालने आया हूँ।
बत्तियाँ बुझ रही हैं... ऊपर कोई तुम्हें देख रहा है। सावधान।
म्योल्निर आज मज़े में है। तुम्हारे लिए बुरी ख़बर।
मैं तुम्हें कहीं से जानता हूँ।
दोस्ती अपनी जगह, अखाड़ा अपनी जगह!
हा! आज रात असगार्ड तुम्हारे नाम का जाम उठाएगा!
सीढ़ियों से ओलंपस चढ़ने वाले तुम पहले हो।
लिफ़्ट ख़राब थी।
नीचे तुम बिजली के साथ जाओगे!
मेरा सिंहासन गरम करना छोड़ो और मेरी दाढ़ी समेटो, बेटा।
मेरे पास एक त्रिशूल है और सब्र। सब्र ख़त्म हो गया।
तो त्रिशूल भी ख़त्म कर देते हैं।
सातों समुद्र तुम पर टूट पड़ें!
समुद्र तुम्हें रास्ता देंगे। बस... कचरा मत फेंकना।
आख़िर में सब मेरे पास आते हैं। तुम जल्दी आ गए।
सही कहा, मेरा समय तय नहीं था।
सर्बेरस, मेहमान आए हैं!
पहली बार कोई मेरे द्वार से लौट रहा है। मेरे कुत्ते को तुम पसंद आए।
युद्ध! आख़िर किसी ने लात मारकर दरवाज़ा खोला!
दरवाज़ा तो खुला ही था।
फ़र्क़ नहीं पड़ता! हमला!
मैंने हज़ार युद्ध जीते। सबसे सुंदर वही था जो हारा।
सात चाल बाद तुम हारोगे। मैंने हिसाब लगा लिया है।
आठवीं चाल का हिसाब भी लगाया?
...यह सवाल योजना में नहीं था।
हिसाब की ग़लती मेरी है। आज गुरु तुम हो।
पहले एक गीत, फिर सूर्य का विस्फोट।
क्या गीत छोड़ सकते हैं?
कला का अपमान! सूरज की मार पड़े तुम पर!
मेरी वीणा का तार टूट गया... फिर भी अंत सुंदर था।
ज्ञान के लिए मैंने एक आँख दी। उसी आँख से तुम्हें देखा।
तो अंत भी देखा क्या?
देखा। फिर भी लड़ूँगा।
मेरे कौवे नौ लोकों में यह सुनाएँगे। मुझे तो पहले से पता था।
असल में मैं यहाँ हूँ ही नहीं। या शायद हूँ।
असली कौन सा है?
वही जिसे तुमने नहीं मारा!
हारने का नाटक कर रहा हूँ... ठीक है, नहीं कर रहा। दर्द हुआ।
मैं तुम्हारे दिल को पंख से तौलूँगा।
नाश्ता ज़्यादा हो गया, क्या वह भी गिना जाएगा?
तराज़ू मज़ाक नहीं समझता, नश्वर।
तराज़ू बराबर है। तुम्हारा दिल पंख से हल्का निकला। जाओ।
मैं न उगूँ तो सुबह नहीं होती!
तो दोपहर तक निपटा लेते हैं।
मेरी नज़र तुम पर है। दोनों आँखों की।
सूरज डूब रहा है... चिंता मत करो, कल फिर उगूँगा।
मैंने आठ सिर वाला अजगर मारा है। तुम्हारा तो एक ही सिर है।
एक है, पर भरा हुआ।
तूफ़ान, मेरी तलवार बनो!
मैंने तलवार म्यान में रख दी। हवा तुम्हारे आगे झुक गई।
नृत्य शुरू हो तो ब्रह्मांड चुप हो जाता है।
मुझे नाचना ख़ास नहीं आता।
तो अब अपना आख़िरी क़दम सीखोगे।
हर विनाश एक शुरुआत है। यह नृत्य तुमने चलाया।
ज़मीन के नौ तल नीचे से आया हूँ, सूरज आँखों में चुभ रहा है।
परदा खींच दें?
शुक्रिया, अँधेरा मैं साथ लाया हूँ।
फिर नौ तल नीचे जाना है... सीढ़ियाँ मेरी राह देख रही हैं।
आसमान मेरा तंबू है और तारे उसकी कीलें।
मेहमान बुलाते हो?
पहले वीरता दिखाओ, फिर कुमिस पिएँगे।
आशीर्वाद अब तुम्हारा है। आसमान तुम्हारा नाम तारों से लिखेगा।
तुम्हें मैंने लिखा है। तुम्हारा अंत भी मैं लिखूँगा।
क़लम रखने का समय आ गया।
आख़िरी पन्ने पर स्वागत है।
मेरी क़लम गिर गई... इसे लो। आगे की कहानी तुम लिखो।
हम छहों एक साथ... फिर भी कम पड़ गए। तत्व तुम्हें सलाम करते हैं।
बाल अच्छे हैं। अफ़सोस होगा।
तुम्हारी वजह से कॉफ़ी अधूरी रह गई।
फिर एक और नायक?
आज मेरा मन बिल्कुल नहीं है।
यह पोशाक कहाँ से ली?
तुम्हारी माँ को पता है कि तुम यहाँ हो?
मैंने तुम्हें सपने में देखा था।
भागने का आख़िरी मौक़ा।
मैंने तो अभी कसरत भी शुरू नहीं की।
सन्नाटा... फिर तूफ़ान।
पिछले नायक ने भी यही कहा था।
बटन जल्दी दबाओ, काम आएगा।
यह मंच मेरा है!
हम्म। मुझे लगा था तुम ज़्यादा लंबे होगे।
नियम मैं बनाता हूँ।
मेरे खाने का समय था, पर चलो।
हिम्मत के लिए एक अंक।
पलक मत झपकाना।
संगीत सुन रहे हो? अच्छा है, है न?
मेरे दोस्तों ने तुम्हारे बारे में बताया था।
हारे तो रोना नहीं।
तैयार रहो। या मत रहो।
लगता है यह लंबा चलेगा।
आज तारे मेरे साथ हैं।
रात नहीं सोती। मैं भी नहीं।
तुम्हारी पलक झपकने से पहले ख़त्म।
यहाँ से कोई नहीं गुज़र सकता।
ऊपर से सब कुछ छोटा दिखता है।
मेरा तीर अपना निशाना जानता है।
शांत रहो। वरना जम जाओ।
अब यहाँ थोड़ी गरमी बढ़ेगी!
तुम्हारा अंत मैं कब का देख चुका।
मेरे सम्मान के लिए!
निशाना तय।
लहरें मेरे पीछे हैं।
मेरी नौ ज़िंदगियाँ हैं, और तुम्हारी?
परछाइयो, हटो!
मैं एक साथ हर जगह हूँ।
चट्टान अपनी जगह से नहीं हिलती।
पकड़ने के लिए कुछ ढूँढ लो!
नई दुनिया, पुरानी परेशानियाँ।
मेरे भीतर का अजगर जाग गया।
ब्रह्मांड मेरा सिंहासन है।
रोशनी मेरे साथ चलती है।
अब घुटने टेकने की बारी तुम्हारी है।
अब यह कहानी मैं लिख रहा हूँ।
अब कोई अँधेरे में नहीं रहेगा।
उठो, योद्धा! तुम्हारी कहानी यहाँ ख़त्म नहीं होती।
मैं थॉर हूँ, गर्जना का स्वामी।
तुम्हें एक और मौक़ा देता हूँ।
इस अध्याय में तुम्हारे वार 5 गुना ताक़तवर हैं!
कायरा ने कहानी मिटा दी। सब कुछ शुरू से... वह नायक अब कभी नहीं लौटेगा।
नमस्ते। मैं रचयिता कायरा हूँ। तुम्हारा इंतज़ार था।
तीस लड़ाइयाँ, छह तत्व... तुम्हारा हर क़दम मैंने देखा।
उन्हें मैंने रचा। तुम्हें भी।
अब तुम्हारे सामने दो विकल्प रखता हूँ।
या तो विनाश की शक्ति ले लो...
...या मिट जाओ, सब ख़त्म हो और खेल फिर से शुरू हो।
छहों स्वामी यहाँ हैं। भागने की कोई जगह नहीं!
अब उन सबकी आत्माएँ मेरी हैं।
कोई नहीं बचेगा।
तुम। हाँ, तुम, स्क्रीन के सामने वाले।
मुझे यहाँ तक तुम ही लाए हो।
अब खेलने को कुछ नहीं बचा।
अलविदा।
अपना चुनाव करो।
1) विनाश की शक्ति लो
2) मना करो और लड़ो
तत्व ने तुम्हें निगल लिया... पर कहानी ख़त्म नहीं हुई।
तो तुम जाग गए! मेरे ज़हर से तुम्हें मर जाना चाहिए था...
नहीं! मेरे पिंजरे... सब खुल रहे हैं!
सब कुछ एक क़लम से शुरू हुआ। रचयिता कायरा ने छह तत्व लिखे: आग, पानी, धरती, हवा, बर्फ़ और बिजली।
पर तत्वों के स्वामी अपनी ही ताक़त से हार गए। उन्होंने दुनिया के छह टुकड़े कर दिए।
योद्धा निकल पड़े। बहुत से लौटे नहीं... कोई नहीं जानता वे कहाँ खो गए।
पाइरा के देश में हवा भी जलती है। हर क़दम पर राख उड़ती है।
आग बुझी, लहरें उठीं। जल की रानी गहराई से तुम्हें देख रही है।
धरती काँप रही है। पत्थरों के बीच गोर्म की साँसें सुनाई देती हैं।
हवा तुम्हारा नाम फुसफुसा रही है। आसमान की रानी तुम्हारी राह देख रही है।
तुम्हारी साँस जम रही है। बर्फ़ के दिल में कुछ प्राचीन जाग रहा है।
आख़िरी तत्व: बिजली। तूफ़ान के पीछे रचयिता का द्वार है।
5 दुश्मन, 1 स्वामी
एक छोटी सी चिंगारी आई है। उसे मैं बुझाऊँगी।
मेरी लहरों के नीचे सब चुप हो जाते हैं।
सोचा था पहाड़ चलते नहीं। ग़लत सोचा।
मुझे पकड़ नहीं सकते। हवा को कोई नहीं थाम सकता।
जमने में दर्द नहीं होता। बस... रुक जाते हो।
गर्जना से पहले भाग जाना था।
गोर्म के द्वार से एक क़दम पहले अँधेरे में एक आवाज़ सुनाई दी...
यह ख़तरनाक जगह है। आप यहाँ क्या कर रही हैं?
जड़ी-बूटियाँ बटोर रही थी। मेरा घर उस गुफ़ा के ठीक पास है।
उसे घर पहुँचाओ
अपने रास्ते चलो
माफ़ कीजिए। मेरे पास समय नहीं, गोर्म मेरी राह देख रहा है।
ऐसा है? समझ गई। तो अपने रास्ते जाओ, बच्चे।
पर मैं यह नहीं भूलूँगी। तुम्हारे सबसे कमज़ोर पल में... फिर मिलेंगे।
लो, पहुँच गए। थोड़ा अँधेरा है, माफ़ करना। देग में मेरा सूप उबल रहा है।
यह भलाई बिना बदले के नहीं छोड़ सकती। लो, पियो। पहाड़ी बूटियों से बनाया है।
शुक्रिया। स्वाद... थोड़ा अजीब है।
मेरा सिर... घूम रहा है। इसमें... क्या मिलाया है?
भले लोग कितनी आसानी से ठगे जाते हैं! सो जाओ... बाक़ी योद्धाओं के पास तुम्हारी जगह तैयार है।
मैं कहाँ हूँ? ये योद्धा... सब बेहोश हैं!
कोई बात नहीं। इस गुफ़ा से आज तक कोई नहीं निकला। तुम भी नहीं निकलोगे!
गुफ़ा की मालकिन
जागो! चुड़ैल चली गई। अब तुम आज़ाद हो।
हम महीनों से यहाँ थे... जिसने भी तुम्हें भेजा, हम उसके क़र्ज़दार हैं।
हम सबने उस बुढ़िया पर भरोसा किया। पर खड़े सिर्फ़ तुम रहे।
यह हमारी ताक़त है, और चुड़ैल से लिया जादू। दोनों अब तुम्हारे हैं!
गुप्त इनाम खुल गया
गुप्त क्षमता: क्षमता स्क्रीन से लगाओ
तो... मेरा लिखा नायक मुझसे आगे निकल गया। अब ख़त्म करो।
तुमने मुझे उन पत्थरों के बीच अकेला छोड़ा था। याद है, बच्चे?
अब तुम थके और घायल हो। इसी पल का मुझे इंतज़ार था!
बदला
इस बार कोई दया नहीं
मैं हार गई... पर मेरी गुफ़ा के योद्धाओं को अब कोई नहीं ढूँढ पाएगा!
उस दिन उसकी मदद की होती... तो शायद उन्हें बचा पाता।
हर चुनाव की क़ीमत होती है। अब अधूरा काम पूरा करते हैं।
तुम मेरी लिखी सबसे अच्छी कहानी हो। क़लम तुम्हें सौंपता हूँ।
रचयिता रोशनी में मिल गया। पहली बार छह तत्व एक ही आसमान के नीचे मिले।
गुफ़ा से बचाए योद्धा तुम्हारे साथ थे। अब कोई अकेला नहीं चलेगा।
सब आज़ाद थे। पर गुफ़ा के योद्धाओं की फिर कभी ख़बर नहीं मिली...
योद्धा बच गए! अब गोर्म की बारी है।
बॉस की ओर मुड़ो
कंट्रोलर देखने की गति
निशाना सहायता
ऊपर-नीचे उल्टा
दबाए रखो, दाईं स्टिक या दिशा बटनों से तीर बनाओ, छोड़ो: जादू चलेगा`,
  bn: `আমি ছাই থেকে জন্মেছি। তুমিও ছাই হয়ে যাবে।
সমুদ্র কিছু ভোলে না। প্রতিটি ডুবে যাওয়া চিৎকার আমার মধ্যে আছে।
হাজার বছর ঘুমিয়েছি। যে আমাকে জাগায় সে পস্তায়।
তোমার শ্বাস আমার। যখন খুশি ফিরিয়ে নেব।
আমার মধ্যে সময়ও জমে যায়। এবার তোমার হৃদয়ের পালা।
পলক ফেলার আগেই আঘাত লেগে যাবে।
আজ আমার প্রথম পাহারা। দয়া করে তাড়াতাড়ি হার মানো!
গুরু আমাকে কখনো পানি খেতে শেখাননি...
ছাই না হয়ে কেউ এই সেতু পার হয়নি।
সেতু তোমার। সাবধান, রেলিং গরম।
তিন দিন ধরে তোমার ধোঁয়ার পিছু নিচ্ছি।
ছিলাম শিকারি... হলাম শিকার। কী অদ্ভুত দিন।
আমার বর্ম লাভায় গড়া। তুমি কীসে গড়া?
বর্ম ফেটেছে, কিন্তু আমার গর্ব এখনো গরম।
আমার চারজনকে হারিয়েছ। আমি পঞ্চম নই, আমিই শেষ।
তাহলে চুলাটা জ্বালাই।
আমার আগুন নিভছে... আমার স্ফুলিঙ্গ তুমি বয়ে নাও, বাছা।
সাঁতার জানো? না জানলে কপাল খারাপ।
বুদবুদ... আসলে আমিও সাঁতার জানতাম না।
জোয়ারও আমার অনুমতি নেয়, তুমি নাওনি।
ঢেউ সরে গেল। আমিও সরে যাচ্ছি।
আমার তীর ভেজা, তবে ধারালো।
শেষ তীরটা সমুদ্রে পড়ে গেল। এবার মাছেরা হাসবে।
তিনশো বছর ধরে প্রবালের দরজা পাহারা দিচ্ছি।
তিনশো বছর... অবশেষে বসতে পারব।
তোমার চিৎকারও আমি তাকে তুলে রাখব।
জায়গা কোরো না, আমি থাকছি না।
ঝড় থেমেছে... সমুদ্রকে এত শান্ত আগে শুনিনি।
কাদা ছুড়তে ভালোবাসি। তৈরি?
মুখ কাদায় ডুবে গেল। অন্তত চেনা কাদা।
এই সব পাথরের নাম আমি দিয়েছি। মাড়িও না!
ওসমানের খেয়াল রেখো... ওই ধূসর পাথরটা।
তোমার পায়ের শব্দ দুই কিলোমিটার দূর থেকে শোনা যাচ্ছিল।
পরের বার পা টিপে এসো, এটাই ভদ্রতা।
আমার ঢাল পাহাড় কেটে বানানো।
পাহাড় কাটা ঢাল... পাহাড়ে ফিরে যাচ্ছে।
নাশতার আগে লড়াই আমার একদম পছন্দ নয়।
অ্যালার্মটা পাঁচ মিনিট পিছিয়ে দেব?
আবার ঘুমাতে যাচ্ছি... এবার আরও হাজার বছর। শব্দ কোরো না।
আমার ঘুড়িটা দেখেছ? না? তাহলে লড়াই করি।
আমার ঘুড়ি... ওই তো। ধন্যবাদ।
বাতাস তোমার নাম ফিসফিস করল। ভালো লাগেনি।
এখন বাতাস তোমার নাম চিৎকার করছে। আচ্ছা, সুন্দর নাম।
আমি তীর ঝড়ের হাতে দিই, সে তোমাকে খুঁজে নেয়।
বাতাস দিক বদলাল। এটা তো হিসাবে ছিল না।
মেঘের দরজা বন্ধ। দেখা করার সময় শেষ।
দরজা খোলা রয়ে গেল। হাওয়া ঢুকবে...
আমার এক ডানার ঝাপটায় গ্রাম সরে যায়।
বাড়ি বদলের ব্যবসা করলে বড়লোক হয়ে যেতে।
আমার ডানা ক্লান্ত। আকাশ এখন তোমার জিম্মায়।
আ-আ-আমার শীত করছে না, তুমিই ক-ক-কাঁপছ!
স্বীকার করছি... খুব শীত করছিল।
বরফের নিচে কারা আছে, তা জানতে চাইবে না।
বরফ ফাটল। ভেতরটা যা ভেবেছিলাম তার চেয়ে আলোময়।
তুষার তোমার পায়ের ছাপ ঢেকে দেবে। কেউ খুঁজে পাবে না।
নিজের পথই হারিয়ে ফেলেছি... শীত কত লম্বা।
আমার বরফের দেয়াল কখনো গলেনি।
আমি গলছি। আশ্চর্য, ভালোই লাগছে।
আমার মুকুট তুহিনের, ধৈর্য হিমবাহের।
কম্বল লাগবে?
কম্বলের কথাটা... এখনো বহাল আছে?
আমার চুল সব সময় এমনই, জিজ্ঞেস কোরো না!
আমার ব্যাটারি শেষ। সত্যি।
এই তার যে পেরোবে, সে শক খাবে।
আমার ফিউজ উড়ে গেছে। মিস্ত্রি ডাকো।
বজ্র থেকে পালানো যায় না, শুধু গোনা যায়: এক, দুই...
...তিন। তুমি আমার আগে গুনে ফেললে।
ঝড়ের দরজার পাহারাদার আমি। ঘণ্টাও নষ্ট।
এসো, পার হও। ঘণ্টা এখন বাজছে, শুনছ?
পাঁচ প্রভু পড়ে গেছে। সবার শক্তি এখন আমার মধ্যে!
তোমার প্লাগ খুলতে এসেছি।
আলো নিভছে... ওপর থেকে কেউ তোমাকে দেখছে। সাবধান।
মিয়লনির আজ খোশমেজাজে। তোমার জন্য খারাপ খবর।
তোমাকে কোথাও দেখেছি।
বন্ধুত্ব আলাদা, লড়াইয়ের মাঠ আলাদা!
হা! আজ রাতে অ্যাসগার্ড তোমার সম্মানে পান করবে!
সিঁড়ি বেয়ে অলিম্পাসে ওঠা প্রথম জন তুমি।
লিফট নষ্ট ছিল।
নামবে বজ্রের সঙ্গে!
আমার সিংহাসন গরম করা বাদ দিয়ে আমার দাড়ি তোলো, বাছা।
আমার ত্রিশূল আছে, আর আছে ধৈর্য। ধৈর্য ফুরিয়েছে।
তাহলে ত্রিশূলটাও শেষ করি।
সাত সাগর তোমার ওপর ভেঙে পড়ুক!
সাগর তোমাকে পথ দেবে। শুধু... ময়লা ফেলো না।
শেষে সবাই আমার কাছে আসে। তুমি আগে এসেছ।
ঠিক, আমার সময় নেওয়া ছিল না।
সারবেরাস, অতিথি এসেছে!
এই প্রথম কেউ আমার দরজা থেকে ফিরছে। আমার কুকুর তোমাকে পছন্দ করেছে।
যুদ্ধ! অবশেষে কেউ লাথি মেরে দরজা খুলল!
দরজা আসলে খোলাই ছিল।
তাতে কী! আক্রমণ!
হাজার যুদ্ধ জিতেছি। সবচেয়ে সুন্দরটা এই হেরে যাওয়াটা।
সাত চাল পরে তুমি হারবে। হিসাব করেছি।
অষ্টম চালও হিসাব করেছ?
...এই প্রশ্ন পরিকল্পনায় ছিল না।
হিসাবের ভুল আমার। আজ তুমিই শিক্ষক।
আগে একটা গান, তারপর সূর্যের বিস্ফোরণ।
গানটা বাদ দেওয়া যায়?
শিল্পের অপমান! সূর্যের আঘাত লাগুক তোমার!
আমার বীণার তার ছিঁড়ল... তবু শেষটা সুন্দর হলো।
জ্ঞানের জন্য এক চোখ দিয়েছি। সেই চোখেই তোমাকে দেখেছি।
তাহলে শেষটাও দেখেছ?
দেখেছি। তবু লড়ব।
আমার কাকেরা নয় জগতে এ কথা বলবে। আমি তো আগেই জানতাম।
আমি আসলে এখানে নেই। কিংবা আছি।
আসল কোনটা?
যেটাকে তুমি মারোনি!
হারার ভান করছি... আচ্ছা, করছি না। ব্যথা লেগেছে।
তোমার হৃদয় পালকের সঙ্গে ওজন করব।
নাশতা বেশি খেয়েছি, সেটাও ধরবে?
দাঁড়িপাল্লা ঠাট্টা বোঝে না, মরণশীল।
পাল্লা সমান। তোমার হৃদয় পালকের চেয়ে হালকা। যাও।
আমি না উঠলে সকাল হয় না!
তাহলে দুপুরের আগেই শেষ করি।
আমার চোখ তোমার ওপর। দুটোই।
সূর্য ডুবছে... চিন্তা কোরো না, কাল আবার উঠব।
আট মাথার ড্রাগন মেরেছি। তোমার মাথা একটা।
একটা, তবে ভরা।
ঝড়, আমার তলোয়ার হও!
তলোয়ার খাপে ভরলাম। বাতাস তোমার কাছে মাথা নোয়াল।
নাচ শুরু হলে মহাবিশ্ব চুপ হয়ে যায়।
আমি তেমন নাচতে জানি না।
তাহলে শেষ পা ফেলাটা শিখবে।
প্রতিটি ধ্বংসই একটা শুরু। এই নাচ তুমিই চালিয়েছ।
মাটির নয় তলা নিচ থেকে এসেছি, সূর্যে চোখ ধাঁধাচ্ছে।
পর্দা টেনে দেব?
ধন্যবাদ, অন্ধকার আমি সঙ্গে এনেছি।
আবার নয় তলা নামব... সিঁড়ি আমার অপেক্ষায়।
আকাশ আমার তাঁবু, তারা তার পেরেক।
অতিথি নাও?
আগে বীরত্ব দেখাও, তারপর কুমিস খাব।
আশীর্বাদ এখন তোমার। আকাশ তারায় তোমার নাম লিখবে।
তোমাকে আমি লিখেছি। তোমার শেষও আমি লিখব।
কলম নামানোর সময় হয়েছে।
শেষ পাতায় স্বাগতম।
আমার কলম পড়ে গেল... তুলে নাও। এরপর তুমি লেখো।
আমরা ছয়জন একসঙ্গে... তবু যথেষ্ট হলো না। উপাদানেরা তোমাকে সালাম জানায়।
চুলটা সুন্দর। দুঃখ লাগবে।
তোমার জন্য কফিটা শেষ হলো না।
আবার এক নায়ক?
আজ আমার একদম মেজাজ নেই।
পোশাকটা কোথা থেকে কিনলে?
তোমার মা জানে তুমি এখানে?
তোমাকে স্বপ্নে দেখেছিলাম।
পালানোর শেষ সুযোগ।
আমি তো এখনো গা গরমই করিনি।
নীরবতা... তারপর ঝড়।
আগের নায়কও তাই বলেছিল।
বোতাম দ্রুত চাপো, কাজে লাগবে।
এই মঞ্চ আমার!
হুম। ভেবেছিলাম আরও লম্বা হবে।
নিয়ম আমি বানাই।
দুপুরের বিরতি ছিল, যাক গে।
সাহসের জন্য এক নম্বর।
পলক ফেলো না।
গান শুনছ? সুন্দর, তাই না?
বন্ধুরা তোমার কথা বলেছে।
হারলে কান্না চলবে না।
তৈরি হও। কিংবা হয়ো না।
মনে হচ্ছে এটা লম্বা চলবে।
আজ তারারা আমার পক্ষে।
রাত ঘুমায় না। আমিও না।
তুমি পলক ফেলার আগেই শেষ।
এখান দিয়ে কেউ যেতে পারবে না।
ওপর থেকে সবই ছোট দেখায়।
আমার তীর লক্ষ্য চেনে।
শান্ত থাকো। নইলে জমে যাও।
এবার একটু গরম হবে!
তোমার শেষ আমি আগেই দেখেছি।
আমার সম্মানের জন্য!
লক্ষ্য স্থির।
ঢেউ আমার পেছনে আছে।
আমার নয়টা প্রাণ, তোমার?
ছায়ারা, সরে যাও!
আমি একসঙ্গে সবখানে।
পাথর নিজের জায়গা ছাড়ে না।
ধরার মতো কিছু খোঁজো!
নতুন জগৎ, পুরোনো ঝামেলা।
আমার ভেতরের ড্রাগন জেগেছে।
মহাবিশ্ব আমার সিংহাসন।
আলো আমার সঙ্গে হাঁটে।
এবার তোমাদের হাঁটু গাড়ার পালা।
এখন এই গল্প আমি লিখছি।
আর কেউ অন্ধকারে থাকবে না।
ওঠো, যোদ্ধা! তোমার গল্প এখানে শেষ নয়।
আমি থর, বজ্রের প্রভু।
তোমাকে আরেকটা সুযোগ দিচ্ছি।
এই অধ্যায়ে তোমার আঘাত 5 গুণ শক্তিশালী!
কায়রা গল্পটা মুছে দিল। সব আবার শুরু থেকে... সেই নায়ক আর ফিরবে না।
নমস্কার। আমি স্রষ্টা কায়রা। তোমার অপেক্ষায় ছিলাম।
তিরিশ লড়াই, ছয় উপাদান... তোমার প্রতিটি পা দেখেছি।
ওদের আমি সৃষ্টি করেছি। তোমাকেও।
এখন তোমাকে দুটি পথ দেব।
হয় ধ্বংসের শক্তি নেবে...
...নয়তো মিলিয়ে যাবে, সব শেষ হবে আর খেলা আবার শুরু হবে।
ছয় প্রভুই এখানে। পালানোর জায়গা নেই!
এখন ওদের সবার আত্মা আমার।
কেউ থাকবে না।
তুমি। হ্যাঁ, পর্দার সামনের তুমি।
তুমিই আমাকে এত দূর এনেছ।
খেলার মতো আর কিছু নেই।
বিদায়।
তোমার পথ বেছে নাও।
1) ধ্বংসের শক্তি নাও
2) ফিরিয়ে দাও ও লড়ো
উপাদান তোমাকে গিলে ফেলল... কিন্তু গল্প শেষ হয়নি।
জেগে উঠেছ তাহলে! আমার বিষে তোমার মরার কথা ছিল...
না! আমার খাঁচাগুলো... সব খুলে যাচ্ছে!
সব শুরু হয়েছিল একটা কলম দিয়ে। স্রষ্টা কায়রা ছয় উপাদান লিখল: আগুন, জল, মাটি, বাতাস, বরফ আর বজ্র।
কিন্তু উপাদানের প্রভুরা নিজেদের শক্তির কাছে হার মানল। পৃথিবীকে ছয় টুকরো করল।
যোদ্ধারা পথে নামল। অনেকে ফেরেনি... কোথায় হারাল কেউ জানে না।
পাইরার দেশে বাতাসও জ্বলে। প্রতি পায়ে ছাই ওড়ে।
আগুন নিভল, ঢেউ উঠল। জলের রানি গভীর থেকে তোমাকে দেখছে।
মাটি কাঁপছে। পাথরের ফাঁকে গর্মের শ্বাস শোনা যায়।
বাতাস তোমার নাম ফিসফিস করছে। আকাশের রানি তোমার অপেক্ষায়।
তোমার শ্বাস জমছে। বরফের বুকে প্রাচীন কিছু জাগছে।
শেষ উপাদান: বজ্র। ঝড়ের ওপারে স্রষ্টার দরজা।
5 শত্রু, 1 প্রভু
ছোট্ট একটা স্ফুলিঙ্গ এসেছে। আমিই নিভিয়ে দেব।
আমার ঢেউয়ের নিচে সবাই চুপ হয়ে যায়।
ভেবেছিলে পাহাড় হাঁটে না। ভুল ভেবেছিলে।
আমাকে ধরতে পারবে না। বাতাসকে কেউ ধরে না।
জমে যেতে ব্যথা লাগে না। শুধু... থেমে যাও।
মেঘ ডাকার আগেই পালানো উচিত ছিল।
গর্মের দরজার এক পা আগে অন্ধকারে একটা গলা শোনা গেল...
এ জায়গা বিপজ্জনক। আপনি এখানে কী করছেন?
ভেষজ তুলছিলাম। আমার বাড়ি ওই গুহার ঠিক পাশে।
ওঁকে বাড়ি পৌঁছে দাও
নিজের পথে চলো
দুঃখিত। আমার সময় নেই, গর্ম আমার অপেক্ষায়।
তাই নাকি? বুঝলাম। তাহলে নিজের পথে যাও, বাছা।
কিন্তু এটা ভুলব না। তোমার সবচেয়ে দুর্বল মুহূর্তে... আবার দেখা হবে।
এই তো এসে গেছি। একটু অন্ধকার, কিছু মনে কোরো না। হাঁড়িতে স্যুপ ফুটছে।
এই উপকার এমনি যেতে দিতে পারি না। নাও, খাও। পাহাড়ি ভেষজে বানানো।
ধন্যবাদ। স্বাদটা... একটু অদ্ভুত।
মাথা... ঘুরছে। এতে কী... মিশিয়েছেন?
ভালো মানুষ কত সহজে ঠকে! ঘুমাও... অন্য যোদ্ধাদের পাশে তোমার জায়গা তৈরি।
আমি কোথায়? এই যোদ্ধারা... সবাই অজ্ঞান!
হোক। এই গুহা থেকে আজও কেউ বেরোয়নি। তুমিও পারবে না!
গুহার মালকিন
জাগো! ডাইনি চলে গেছে। এখন তোমরা মুক্ত।
মাসের পর মাস এখানে ছিলাম... তোমাকে যে-ই পাঠাক, আমরা তার কাছে ঋণী।
ওই বুড়িকে আমরা সবাই বিশ্বাস করেছিলাম। কিন্তু দাঁড়িয়ে রইলে শুধু তুমি।
এই আমাদের শক্তি, আর ডাইনির কাছ থেকে নেওয়া জাদু। দুটোই এখন তোমার!
গোপন পুরস্কার খুলেছে
গোপন ক্ষমতা: ক্ষমতা পর্দা থেকে সাজাও
তাহলে... আমার লেখা নায়ক আমাকে ছাড়িয়ে গেল। এবার শেষ করো।
আমাকে ওই পাথরের মাঝে একা ফেলে গিয়েছিলে। মনে আছে, বাছা?
এখন তুমি ক্লান্ত, আহত। ঠিক এই মুহূর্তের অপেক্ষায় ছিলাম!
প্রতিশোধ
এবার কোনো দয়া নেই
হেরে গেলাম... কিন্তু আমার গুহার যোদ্ধাদের আর কেউ খুঁজে পাবে না!
সেদিন ওকে সাহায্য করলে... হয়তো ওদের বাঁচাতে পারতাম।
প্রতিটি সিদ্ধান্তের দাম আছে। এবার অসমাপ্ত কাজ শেষ করি।
তুমি আমার লেখা সেরা গল্প। কলমটা তোমাকে দিয়ে গেলাম।
স্রষ্টা আলোয় মিলিয়ে গেল। ছয় উপাদান প্রথমবার এক আকাশের নিচে মিলল।
গুহা থেকে বাঁচানো যোদ্ধারা তোমার পাশে ছিল। আর কেউ একা হাঁটবে না।
সবাই মুক্ত ছিল। কিন্তু গুহার যোদ্ধাদের আর কোনো খবর মেলেনি...
যোদ্ধারা বেঁচে গেছে! এবার গর্মের পালা।
বসের দিকে ঘোরো
কন্ট্রোলারে দেখার গতি
নিশানা সহায়তা
ওপর-নিচ উল্টো
চেপে ধরো, ডান স্টিক বা দিকের বোতামে তীর আঁকো, ছাড়ো: জাদু ছুটবে`,
  id: `Aku lahir dari abu. Kau pun akan kembali menjadi abu.
Samudra tidak pernah lupa. Setiap jeritan yang tenggelam kusimpan.
Aku tidur seribu tahun. Yang membangunkanku akan menyesal.
Napasmu milikku. Kuambil kembali kapan pun aku mau.
Bahkan waktu membeku di dalamku. Kini giliran hatimu.
Begitu kau berkedip, kau sudah terkena.
Ini jaga pertamaku. Tolong cepat menyerah!
Guruku tak pernah mengajariku minum air...
Tak ada yang melewati jembatan ini tanpa menjadi abu.
Jembatan ini milikmu. Hati-hati, pagarnya panas.
Sudah tiga hari aku mengikuti asapmu.
Tadinya aku pemburu... kini jadi buruan. Hari yang aneh.
Zirahku ditempa dalam lava. Kau ditempa dengan apa?
Zirahku retak, tapi harga diriku masih hangat.
Kau melewati empat anak buahku. Aku bukan yang kelima, aku yang TERAKHIR.
Kalau begitu, mari nyalakan panggangan.
Apiku padam... Bawalah percikanku, Nak.
Bisa berenang? Kalau tidak, sayang sekali.
Blup... Sebenarnya aku juga tak bisa berenang.
Pasang surut pun minta izin padaku. Kau tidak.
Ombaknya surut. Aku juga mundur.
Panahku basah, tapi tajam.
Panah terakhirku jatuh ke laut. Ikan-ikan akan tertawa.
Tiga ratus tahun aku menjaga gerbang karang.
Tiga ratus tahun... Akhirnya aku bisa duduk.
Jeritanmu juga akan kutaruh di rak.
Tak usah siapkan tempat, aku tak akan tinggal.
Badai reda... Belum pernah kudengar laut sesunyi ini.
Aku suka melempar lumpur. Siap?
Wajahku terbenam lumpur. Setidaknya sudah akrab.
Semua batu ini kuberi nama. Jangan diinjak!
Jaga Osman baik-baik... Dia batu yang abu-abu itu.
Langkahmu terdengar dari dua kilometer.
Lain kali berjinjitlah, biar sopan.
Perisaiku dipahat dari gunung.
Perisai dari gunung... kembali ke gunung.
Aku benci berkelahi sebelum sarapan.
Bagaimana kalau alarmnya ditunda lima menit?
Aku tidur lagi... kali ini seribu tahun lagi. Jangan berisik.
Lihat layang-layangku? Tidak? Kalau begitu, ayo bertarung.
Layang-layangku... itu dia. Terima kasih.
Angin membisikkan namamu. Aku tak suka.
Kini angin meneriakkan namamu. Baiklah, namanya bagus.
Kuserahkan panahku pada badai, dan ia menemukanmu.
Angin berubah arah. Itu tak kuperhitungkan.
Gerbang awan ditutup. Jam kunjungan sudah habis.
Gerbangnya terbuka. Nanti masuk angin...
Sekali kepak sayapku, desa-desa berpindah.
Kalau buka jasa pindahan, kau pasti kaya.
Sayapku lelah. Kini langit kutitipkan padamu.
A-a-aku tidak kedinginan, k-k-kau yang gemetar!
Kuakui... aku sangat kedinginan.
Kau tak akan mau tahu siapa saja di bawah es.
Esnya retak. Di dalam lebih terang dari dugaanku.
Salju menutup jejakmu. Tak ada yang akan menemukanmu.
Aku kehilangan jejakku sendiri... Panjang sekali musim dingin ini.
Dinding esku tak pernah mencair.
Aku mencair. Aneh, aku suka.
Mahkotaku dari embun beku, kesabaranku dari gletser.
Mau selimut?
Tawaran selimut itu... masih berlaku?
Rambutku memang selalu begini, jangan tanya!
Bateraiku habis. Sungguh.
Siapa pun yang melewati kabel ini akan tersengat.
Sekringku putus. Panggil tukang listrik.
Petir tak bisa dihindari, hanya bisa dihitung: satu, dua...
...tiga. Hitunganmu lebih cepat dariku.
Akulah penjaga gerbang badai. Belnya juga rusak.
Silakan lewat. Belnya sudah berfungsi, dengar?
Lima penguasa tumbang. Semua kekuatan mereka kini ada padaku!
Aku datang untuk mencabut stekermu.
Lampu padam... Seseorang di atas mengawasimu. Hati-hati.
Mjölnir sedang gembira hari ini. Kabar buruk bagimu.
Aku mengenalmu dari suatu tempat.
Persahabatan lain, arena lain!
HA! Malam ini Asgard minum untuk menghormatimu!
Kau orang pertama yang naik ke Olimpus lewat tangga.
Liftnya rusak.
Kau akan turun bersama petir!
Berhenti menghangatkan takhtaku dan punguti janggutku, Nak.
Aku punya trisula dan kesabaran. Kesabaranku habis.
Mari kita habiskan trisulanya juga.
Semoga tujuh samudra menimpamu!
Laut akan memberimu jalan. Hanya saja... jangan buang sampah.
Pada akhirnya semua datang kepadaku. Kau datang terlalu cepat.
Benar, aku belum buat janji.
Kerberos, kita kedatangan tamu!
Baru kali ini ada yang kembali dari gerbangku. Anjingku menyukaimu.
PERANG! Akhirnya ada yang mendobrak pintu!
Sebenarnya pintunya terbuka.
Masa bodoh! SERANG!
Seribu perang kumenangkan. Yang terindah justru yang berakhir dengan kekalahanku.
Kau akan kalah dalam tujuh langkah. Sudah kuhitung.
Langkah kedelapan juga kau hitung?
...Pertanyaan itu tak ada dalam rencana.
Akulah yang salah hitung. Hari ini kaulah gurunya.
Lagu dulu, lalu ledakan matahari.
Bisakah lagunya dilewati?
Tak menghargai seni! Semoga matahari menghantammu!
Senar liraku putus... Tetap saja penutup yang indah.
Kuberikan satu mata demi kebijaksanaan. Dengan mata itu kulihat kau.
Akhirnya juga kau lihat?
Kulihat. Tetap saja aku akan bertarung.
Gagak-gagakku akan menceritakannya ke sembilan dunia. Aku sudah tahu.
Sebenarnya aku tak ada di sini. Atau mungkin ada.
Mana yang asli?
Yang tidak kau pukul!
Aku pura-pura kalah... Baiklah, tidak. Sakit.
Akan kutimbang hatimu dengan sehelai bulu.
Sarapanku kebanyakan, apa itu dihitung?
Timbangan tak mengerti lelucon, makhluk fana.
Timbangannya seimbang. Hatimu lebih ringan dari bulu. Lewatlah.
Kalau aku tak terbit, pagi tak akan datang!
Kalau begitu, kita selesaikan sebelum siang.
Mataku mengawasimu. Dua-duanya.
Matahari terbenam... Tenang, besok aku terbit lagi.
Aku membunuh naga berkepala delapan. Kepalamu cuma satu.
Satu, tapi berisi.
Badai, jadilah pedangku!
Pedangku sudah kusarungkan. Angin tunduk padamu.
Saat tarian dimulai, semesta pun diam.
Aku tak pandai menari.
Kalau begitu, kau akan belajar langkah terakhirmu.
Setiap kehancuran adalah awal. Tarian ini kau yang pimpin.
Aku datang dari sembilan lantai di bawah tanah, mataharinya silau.
Mau kita tutup tirainya?
Terima kasih, kegelapannya kubawa sendiri.
Turun sembilan lantai lagi... Tangganya sudah menungguku.
Langit adalah tendaku, bintang-bintang pasaknya.
Apa kau menerima tamu?
Tunjukkan dulu keberanianmu, lalu kita minum kumis.
Berkah itu kini milikmu. Langit akan menulis namamu dengan bintang.
Akulah yang menulismu. Akhirmu juga akan kutulis.
Sudah waktunya meletakkan pena.
Selamat datang di halaman terakhir.
Penaku jatuh... Ambillah. Selanjutnya kau yang menulis.
Kami berenam sekaligus... dan tetap tak cukup. Para elemen memberi hormat padamu.
Rambutmu bagus. Sayang sekali.
Gara-gara kau kopiku tak habis.
Pahlawan lagi?
Hari ini aku sedang tak bersemangat.
Dari mana kau dapat kostum itu?
Ibumu tahu kau ada di sini?
Aku pernah melihatmu dalam mimpi.
Kesempatan terakhirmu untuk kabur.
Aku bahkan belum pemanasan.
Sunyi... lalu badai.
Pahlawan yang dulu juga bilang begitu.
Tekan tombolnya cepat-cepat, kau akan perlu.
Panggung ini milikku!
Hmm. Kukira kau lebih tinggi.
Aku yang membuat aturan.
Tadinya jam makan siang, tapi ya sudahlah.
Satu poin untuk keberanianmu.
Jangan berkedip.
Dengar musiknya? Bagus, kan?
Teman-temanku bercerita tentangmu.
Kalau kalah, jangan menangis.
Bersiaplah. Atau tidak usah.
Sepertinya ini bakal lama.
Hari ini bintang-bintang memihakku.
Malam tak pernah tidur. Aku juga.
Selesai sebelum kau berkedip.
Tak ada yang bisa lewat sini.
Dari atas semuanya tampak kecil.
Panahku tahu sasarannya.
Tetap tenang. Atau membeku.
Suasana akan sedikit memanas!
Akhirmu sudah lama kulihat.
Demi kehormatanku!
Sasaran terkunci.
Ombak ada di belakangku.
Nyawaku sembilan, kau berapa?
Enyahlah, bayangan!
Aku ada di mana-mana sekaligus.
Batu karang tak akan bergeser.
Cari sesuatu untuk berpegangan!
Dunia baru, masalah lama.
Naga di dalam diriku telah bangun.
Semesta adalah takhtaku.
Cahaya berjalan bersamaku.
Kini giliran kalian berlutut.
Sekarang akulah yang menulis kisah ini.
Tak akan ada lagi yang tertinggal dalam gelap.
Bangkitlah, pejuang! Kisahmu tidak berakhir di sini.
Aku Thor, penguasa guntur.
Kuberi kau satu kesempatan lagi.
Selama bab ini pukulanmu 5 KALI lebih kuat!
Kayra menghapus kisahnya. Semua dari awal... pahlawan itu tak akan pernah kembali.
Halo. Aku Sang Pencipta Kayra. Aku menunggumu.
Tiga puluh pertempuran, enam elemen... Kusaksikan setiap langkahmu.
Akulah yang menciptakan mereka. Kau juga.
Sekarang kutawarkan dua pilihan.
Kau ambil kekuatan KEHANCURAN...
...atau kau lenyap, semua berakhir dan permainan dimulai dari awal.
Keenam penguasa ada di sini. Kau tak bisa lari!
Kini jiwa mereka semua milikku.
Tak akan ada yang tersisa.
Kau. Ya, kau yang di depan layar.
Kaulah yang membawaku sampai ke sini.
Tak ada lagi yang bisa dimainkan.
Selamat tinggal.
Tentukan pilihanmu.
1) AMBIL KEKUATAN KEHANCURAN
2) TOLAK DAN BERTARUNG
Elemen itu menelanmu... tapi kisahnya belum berakhir.
Rupanya kau bangun! Racunku seharusnya membunuhmu...
Tidak! Kurungan-kurunganku... semuanya terbuka!
Semua berawal dari sebuah pena. Sang Pencipta Kayra menulis enam elemen: api, air, tanah, angin, es, dan petir.
Namun para penguasa elemen takluk pada kekuatan mereka sendiri. Mereka membelah dunia menjadi enam.
Para pejuang pun berangkat. Banyak yang tak kembali... Tak ada yang tahu di mana mereka hilang.
Di negeri Pyra, udara pun terbakar. Abu beterbangan di setiap langkah.
Api padam, ombak meninggi. Ratu air mengawasimu dari kedalaman.
Tanah bergetar. Napas Gorm terdengar di antara bebatuan.
Angin membisikkan namamu. Penguasa langit menunggumu.
Napasmu membeku. Di jantung es, sesuatu yang purba terbangun.
Elemen terakhir: petir. Di balik badai ada gerbang Sang Pencipta.
5 musuh, 1 penguasa
Ada percikan kecil datang. Akan kupadamkan.
Di bawah ombakku semua jadi diam.
Kau kira gunung tak bisa berjalan. Kau salah.
Kau tak bisa menangkapku. Tak ada yang bisa menggenggam angin.
Membeku itu tidak sakit. Kau hanya... berhenti.
Seharusnya kau lari sebelum guntur berbunyi.
Selangkah dari gerbang Gorm, terdengar suara di dalam gelap...
Tempat ini berbahaya. Sedang apa Anda di sini?
Aku mengumpulkan tanaman obat. Rumahku tepat di sebelah gua itu.
Antar dia pulang
Lanjutkan perjalananmu
Maaf. Aku tak punya waktu, Gorm menungguku.
Begitu? Aku mengerti. Kalau begitu, pergilah, Nak.
Tapi ini tak akan kulupakan. Di saat terlemahmu... kita akan bertemu lagi.
Kita sampai. Agak gelap, maaf ya. Supku sedang mendidih di kuali.
Kebaikanmu harus kubalas. Ini, minumlah. Kubuat dari tanaman gunung.
Terima kasih. Rasanya... agak aneh.
Kepalaku... pusing. Apa yang Anda masukkan... ke dalamnya?
Betapa mudahnya menipu orang baik! Tidurlah... Tempatmu di sebelah pejuang lain sudah siap.
Di mana aku? Para pejuang ini... Semuanya pingsan!
Biarlah. Belum pernah ada yang keluar dari gua ini. Kau juga tak akan bisa!
PENGUASA GUA
Bangun! Penyihir itu sudah pergi. Kalian bebas sekarang.
Kami berbulan-bulan di sini... Siapa pun yang mengirimmu, kami berutang padanya.
Kami semua percaya pada wanita tua itu. Tapi hanya kau yang tetap berdiri.
Ini kekuatan kami, dan sihir yang kami ambil dari si penyihir. Keduanya kini milikmu!
HADIAH RAHASIA TERBUKA
Kemampuan rahasia: pasang di layar Kemampuan
Jadi... pahlawan yang kutulis telah melampauiku. Akhiri saja.
Kau meninggalkanku sendirian di antara batu-batu itu. Ingat, Nak?
Kini kau lelah dan terluka. Inilah saat yang kutunggu!
BALAS DENDAM
Kali ini tak ada ampun
Aku kalah... Tapi kini tak akan ada yang menemukan para pejuang di guaku!
Andai hari itu kutolong dia... mungkin mereka bisa kuselamatkan.
Setiap pilihan ada harganya. Sekarang mari kita selesaikan urusan kita.
Kaulah kisah terbaik yang pernah kutulis. Pena ini kutinggalkan untukmu.
Sang Pencipta melebur ke dalam cahaya. Untuk pertama kalinya enam elemen bertemu di bawah satu langit.
Para pejuang yang kau selamatkan dari gua ada di sisimu. Tak ada lagi yang akan berjalan sendirian.
Semua orang bebas. Tapi para pejuang di gua tak pernah terdengar lagi kabarnya...
Para pejuang selamat! Sekarang giliran Gorm.
Berbalik ke bos
Kecepatan pandang gamepad
Bantuan bidik
Balik vertikal
tahan, gambar panah dengan stik kanan atau tombol arah, lepaskan: sihir dilempar`,
  vi: `Ta sinh ra từ tro tàn. Ngươi cũng sẽ hóa thành tro.
Đại dương không quên. Mọi tiếng thét chìm sâu đều nằm trong ta.
Ta đã ngủ nghìn năm. Kẻ đánh thức ta sẽ hối hận.
Hơi thở của ngươi là của ta. Ta lấy lại lúc nào cũng được.
Ngay cả thời gian cũng đóng băng trong ta. Đến lượt trái tim ngươi.
Chớp mắt một cái là ngươi đã trúng đòn rồi.
Hôm nay là ca gác đầu tiên của tôi. Làm ơn đầu hàng nhanh lên!
Sư phụ chưa từng dạy tôi uống nước...
Chưa ai qua cây cầu này mà không hóa thành tro.
Cây cầu là của ngươi. Cẩn thận, lan can nóng đấy.
Ta theo làn khói của ngươi ba ngày rồi.
Ta là thợ săn... giờ lại thành con mồi. Một ngày thật lạ.
Giáp của ta rèn trong dung nham. Còn ngươi rèn bằng gì?
Giáp ta đã nứt, nhưng lòng kiêu hãnh vẫn còn ấm.
Ngươi đã vượt qua bốn người của ta. Ta không phải kẻ thứ năm, ta là kẻ CUỐI CÙNG.
Vậy thì nhóm bếp nướng thôi.
Lửa ta đang tắt... Hãy mang theo tia lửa của ta, nhóc.
Biết bơi không? Không biết thì gay rồi.
Ọc... Thật ra ta cũng đâu biết bơi.
Thủy triều còn phải xin phép ta, còn ngươi thì không.
Con sóng đã rút. Ta cũng rút lui.
Tên của ta ướt nhưng sắc.
Mũi tên cuối cùng rơi xuống biển rồi. Lũ cá sẽ cười cho xem.
Ba trăm năm nay ta canh giữ cổng san hô.
Ba trăm năm... Cuối cùng cũng được ngồi xuống.
Tiếng thét của ngươi ta cũng sẽ đặt lên kệ.
Khỏi dọn chỗ, ta không ở lại đâu.
Bão đã tan... Ta chưa từng nghe biển lặng đến thế.
Ta thích ném bùn. Sẵn sàng chưa?
Mặt ta cắm xuống bùn. Ít ra cũng quen thuộc.
Hòn đá nào ở đây ta cũng đặt tên. Đừng giẫm lên!
Chăm sóc Osman nhé... Là hòn đá xám kia.
Cách hai cây số đã nghe tiếng chân ngươi.
Lần sau đi nhón chân nhé, cho lịch sự.
Khiên của ta được đẽo từ một ngọn núi.
Chiếc khiên đẽo từ núi... nay trở về với núi.
Ta ghét đánh nhau trước bữa sáng.
Hoãn chuông báo thức năm phút nhé?
Ta ngủ tiếp đây... lần này thêm nghìn năm nữa. Đừng làm ồn.
Thấy con diều của ta không? Không à? Vậy thì đánh thôi.
Con diều của ta... kia rồi. Cảm ơn.
Gió thì thầm tên ngươi. Ta không thích.
Giờ gió đang gào tên ngươi. Thôi được, tên hay đấy.
Ta trao mũi tên cho cơn bão, nó sẽ tìm ra ngươi.
Gió đổi hướng. Ta đâu có tính đến chuyện đó.
Cổng mây đã đóng. Hết giờ thăm rồi.
Cổng còn mở. Gió sẽ lùa mất...
Ta vỗ cánh một cái là cả làng dời chỗ.
Làm nghề chuyển nhà thì ngươi giàu to.
Đôi cánh ta đã mỏi. Giờ bầu trời giao lại cho ngươi.
T-t-ta không lạnh, ngươi mới đang r-r-run!
Ta thú nhận... ta lạnh lắm.
Ngươi không muốn biết ai nằm dưới lớp băng đâu.
Băng nứt rồi. Bên trong sáng hơn ta tưởng.
Tuyết sẽ phủ dấu chân ngươi. Không ai tìm được ngươi.
Ta lạc mất dấu của chính mình... Mùa đông dài thật.
Bức tường băng của ta chưa từng tan.
Ta đang tan. Lạ thật, ta lại thấy thích.
Vương miện ta bằng sương giá, kiên nhẫn ta bằng sông băng.
Muốn một cái chăn không?
Cái chăn đó... lời mời còn hiệu lực chứ?
Tóc ta lúc nào cũng thế, đừng hỏi!
Ta hết pin rồi. Thật đấy.
Ai bước qua dây này sẽ bị giật.
Ta đứt cầu chì rồi. Gọi thợ điện đi.
Không ai chạy thoát tia sét, chỉ đếm được thôi: một, hai...
...ba. Ngươi đếm nhanh hơn ta.
Ta gác cổng bão. Chuông cửa cũng hỏng luôn.
Mời qua. Chuông kêu lại rồi, nghe thấy không?
Năm chúa tể đã ngã. Sức mạnh của tất cả giờ nằm trong ta!
Ta đến để rút phích cắm của ngươi.
Đèn đang tắt... Có kẻ ở trên cao đang nhìn ngươi. Cẩn thận.
Hôm nay Mjölnir đang vui. Tin xấu cho ngươi đấy.
Ta biết ngươi ở đâu rồi thì phải.
Tình bạn là một chuyện, đấu trường là chuyện khác!
HA! Đêm nay Asgard sẽ nâng cốc mừng ngươi!
Ngươi là người đầu tiên leo thang bộ lên Olympus.
Thang máy hỏng mà.
Ngươi sẽ xuống cùng tia sét!
Đừng sưởi ngai của ta nữa, nhặt râu ta lên đi, nhóc.
Ta có cây đinh ba và lòng kiên nhẫn. Kiên nhẫn hết rồi.
Vậy dùng cho hết cây đinh ba luôn.
Bảy đại dương hãy đổ xuống đầu ngươi!
Biển cả sẽ nhường đường cho ngươi. Chỉ cần... đừng xả rác.
Cuối cùng ai cũng đến với ta. Ngươi đến sớm đấy.
Đúng vậy, ta không hẹn trước.
Cerberus, có khách này!
Lần đầu có người quay về từ cổng của ta. Chó ta thích ngươi đấy.
CHIẾN TRANH! Cuối cùng cũng có người đá tung cửa!
Thật ra cửa đang mở mà.
Kệ chứ! TẤN CÔNG!
Ta thắng nghìn trận chiến. Trận đẹp nhất lại là trận ta thua.
Bảy nước nữa ngươi sẽ thua. Ta tính rồi.
Nước thứ tám cũng tính rồi chứ?
...Câu hỏi này không có trong kế hoạch.
Lỗi tính toán là của ta. Hôm nay ngươi là thầy.
Trước tiên một bài hát, rồi một vụ nổ mặt trời.
Bỏ qua bài hát được không?
Thật bất kính với nghệ thuật! Mặt trời hãy đánh ngươi!
Đàn lia của ta đứt dây... Dù vậy vẫn là cái kết đẹp.
Ta đổi một mắt lấy trí tuệ. Bằng con mắt đó ta đã thấy ngươi.
Vậy có thấy cả kết cục không?
Thấy. Nhưng ta vẫn sẽ chiến đấu.
Lũ quạ của ta sẽ kể chuyện này khắp chín thế giới. Ta thì biết trước rồi.
Thật ra ta không ở đây. Hoặc là có.
Đâu mới là thật?
Kẻ mà ngươi không đánh trúng!
Ta đang giả vờ thua... Thôi được, không phải. Đau đấy.
Ta sẽ cân trái tim ngươi với một chiếc lông vũ.
Ta ăn sáng hơi nhiều, có tính không?
Cái cân không hiểu chuyện đùa, kẻ phàm trần.
Cân thăng bằng. Tim ngươi nhẹ hơn lông vũ. Đi đi.
Ta không mọc thì trời không sáng!
Vậy ta xong trước buổi trưa nhé.
Mắt ta đang dõi theo ngươi. Cả hai con.
Mặt trời lặn rồi... Đừng lo, mai ta lại mọc.
Ta đã chém rồng tám đầu. Ngươi chỉ có một đầu.
Một, nhưng không rỗng.
Hỡi bão tố, hãy làm gươm của ta!
Ta đã tra gươm vào vỏ. Gió cúi mình trước ngươi.
Khi điệu múa bắt đầu, vũ trụ lặng im.
Ta nhảy không giỏi lắm.
Vậy ngươi sẽ học bước nhảy cuối cùng.
Mọi sự hủy diệt đều là khởi đầu. Điệu múa này do ngươi dẫn dắt.
Ta lên từ chín tầng dưới lòng đất, nắng chói quá.
Kéo rèm lại nhé?
Cảm ơn, ta tự mang bóng tối theo rồi.
Lại xuống chín tầng... Cầu thang vẫn đang đợi ta.
Bầu trời là lều của ta, các vì sao là đinh lều.
Có tiếp khách không?
Hãy cho thấy lòng dũng cảm trước, rồi ta cùng uống kumis.
Phúc lành giờ thuộc về ngươi. Trời sẽ viết tên ngươi bằng sao.
Ta đã viết ra ngươi. Kết cục của ngươi cũng do ta viết.
Đến lúc đặt bút xuống rồi.
Chào mừng đến trang cuối cùng.
Bút của ta rơi rồi... Cầm lấy đi. Phần sau do ngươi viết.
Cả sáu chúng ta cùng lúc... mà vẫn chưa đủ. Các nguyên tố nghiêng mình chào ngươi.
Tóc đẹp đấy. Tiếc thật.
Vì ngươi mà ta bỏ dở cà phê.
Lại một anh hùng nữa à?
Hôm nay ta chẳng có hứng.
Mua bộ đồ đó ở đâu vậy?
Mẹ ngươi có biết ngươi ở đây không?
Ta từng thấy ngươi trong mơ.
Cơ hội cuối để chạy trốn.
Ta còn chưa khởi động nữa.
Im lặng... rồi bão tố.
Anh hùng lần trước cũng nói thế.
Bấm phím nhanh lên, sẽ cần đấy.
Sân khấu này là của ta!
Hừm. Ta tưởng ngươi cao hơn.
Luật là do ta đặt.
Đang giờ nghỉ trưa, nhưng thôi cũng được.
Một điểm cho lòng can đảm.
Đừng chớp mắt.
Nghe nhạc không? Hay nhỉ?
Bạn ta có kể về ngươi.
Thua thì không được khóc.
Sẵn sàng đi. Hoặc thôi.
Chắc chuyện này sẽ lâu đây.
Hôm nay các vì sao đứng về phía ta.
Đêm không ngủ. Ta cũng vậy.
Xong trước khi ngươi kịp chớp mắt.
Không ai qua được đây.
Từ trên cao, mọi thứ đều nhỏ bé.
Mũi tên của ta biết rõ mục tiêu.
Bình tĩnh. Hoặc đóng băng.
Sắp nóng lên một chút rồi đây!
Ta đã thấy kết cục của ngươi từ lâu.
Vì danh dự của ta!
Đã khóa mục tiêu.
Sóng biển ở sau lưng ta.
Ta có chín mạng, còn ngươi?
Bóng tối, lui đi!
Ta ở khắp mọi nơi cùng lúc.
Đá tảng không hề lay chuyển.
Tìm gì mà bám cho chắc đi!
Thế giới mới, rắc rối cũ.
Con rồng trong ta đã thức giấc.
Vũ trụ là ngai vàng của ta.
Ánh sáng đi cùng ta.
Đến lượt các ngươi quỳ xuống.
Giờ ta là người viết câu chuyện này.
Sẽ không còn ai phải ở lại trong bóng tối.
Đứng dậy, chiến binh! Câu chuyện của ngươi chưa kết thúc ở đây.
Ta là Thor, chúa tể sấm sét.
Ta cho ngươi thêm một cơ hội.
Trong chương này đòn đánh của ngươi mạnh gấp 5 LẦN!
Kayra đã xóa câu chuyện. Tất cả bắt đầu lại... người hùng ấy sẽ không bao giờ trở về.
Xin chào. Ta là Đấng Sáng Tạo Kayra. Ta đã đợi ngươi.
Ba mươi trận chiến, sáu nguyên tố... Ta dõi theo từng bước của ngươi.
Ta đã tạo ra họ. Và cả ngươi.
Giờ ta cho ngươi hai lựa chọn.
Hoặc ngươi nhận lấy sức mạnh HỦY DIỆT...
...hoặc ngươi biến mất, tất cả kết thúc và trò chơi bắt đầu lại.
Cả sáu chúa tể đều ở đây. Ngươi không còn đường chạy!
Giờ linh hồn của tất cả đều thuộc về ta.
Sẽ không còn ai cả.
Ngươi. Phải, chính ngươi trước màn hình.
Chính ngươi đã đưa ta đến đây.
Chẳng còn gì để chơi nữa.
Vĩnh biệt.
Hãy lựa chọn.
1) NHẬN SỨC MẠNH HỦY DIỆT
2) TỪ CHỐI VÀ CHIẾN ĐẤU
Nguyên tố đã nuốt chửng ngươi... nhưng câu chuyện chưa kết thúc.
Vậy là ngươi tỉnh rồi! Đáng lẽ chất độc của ta phải giết ngươi...
Không! Những cái lồng của ta... đang mở hết ra!
Mọi chuyện bắt đầu từ một cây bút. Đấng Sáng Tạo Kayra viết nên sáu nguyên tố: lửa, nước, đất, gió, băng và sét.
Nhưng các chúa tể nguyên tố đã gục ngã trước sức mạnh của chính mình. Họ chia thế giới làm sáu mảnh.
Các chiến binh lên đường. Nhiều người không trở về... Không ai biết họ mất tích ở đâu.
Ở xứ sở của Pyra, đến không khí cũng cháy. Mỗi bước chân là tro bụi tung bay.
Lửa tắt, sóng dâng. Nữ hoàng nước đang dõi theo ngươi từ vực sâu.
Mặt đất rung chuyển. Giữa những tảng đá vang lên hơi thở của Gorm.
Gió thì thầm tên ngươi. Chúa tể bầu trời đang đợi ngươi.
Hơi thở ngươi đóng băng. Trong lòng băng, một thứ cổ xưa đang thức giấc.
Nguyên tố cuối cùng: sét. Phía sau cơn bão là cánh cổng của Đấng Sáng Tạo.
5 kẻ địch, 1 chúa tể
Một tia lửa nhỏ vừa tới. Để ta dập tắt nó.
Dưới sóng của ta, ai cũng lặng im.
Ngươi tưởng núi không biết đi. Ngươi nhầm rồi.
Ngươi không bắt được ta đâu. Không ai giữ nổi gió.
Đóng băng không đau. Chỉ là... ngươi dừng lại.
Đáng lẽ ngươi nên chạy trước khi sấm vang.
Chỉ còn một bước tới cổng của Gorm, trong bóng tối vang lên một giọng nói...
Nơi này nguy hiểm lắm. Bà làm gì ở đây vậy?
Ta đang hái thảo dược. Nhà ta ở ngay cạnh cái hang đằng kia.
Đưa bà ấy về nhà
Tiếp tục lên đường
Xin lỗi. Tôi không có thời gian, Gorm đang đợi tôi.
Vậy sao? Ta hiểu rồi. Thế thì cứ đi đường của con đi.
Nhưng ta sẽ không quên đâu. Vào lúc ngươi yếu nhất... ta sẽ gặp lại nhau.
Đến nơi rồi. Hơi tối một chút, thông cảm nhé. Nồi súp của ta đang sôi trong vạc.
Ta không thể để lòng tốt của con không được đền đáp. Này, uống đi. Ta nấu từ lá núi đấy.
Cảm ơn bà. Vị của nó... hơi lạ.
Đầu tôi... quay cuồng. Bà đã bỏ gì... vào đây vậy?
Người tốt bụng dễ lừa làm sao! Ngủ đi... Chỗ của ngươi bên các chiến binh khác đã sẵn sàng.
Ta đang ở đâu? Những chiến binh này... Tất cả đều bất tỉnh!
Không sao. Chưa ai ra khỏi được cái hang này. Ngươi cũng vậy thôi!
BÀ CHỦ HANG ĐỘNG
Tỉnh dậy đi! Mụ phù thủy đi rồi. Các bạn tự do rồi.
Chúng tôi ở đây đã mấy tháng... Dù ai đã cử bạn đến, chúng tôi nợ người đó.
Tất cả chúng tôi đều tin bà già ấy. Nhưng chỉ mình bạn còn đứng vững.
Đây là sức mạnh của chúng tôi, và phép thuật lấy từ mụ phù thủy. Giờ cả hai là của bạn!
ĐÃ MỞ PHẦN THƯỞNG BÍ MẬT
Kỹ năng bí mật: trang bị ở màn hình Kỹ năng
Vậy là... người hùng ta viết ra đã vượt qua ta. Kết thúc đi.
Ngươi đã bỏ ta một mình giữa những tảng đá ấy. Nhớ không, con?
Giờ ngươi đã mệt và bị thương. Đúng khoảnh khắc ta chờ đợi!
BÁO THÙ
Lần này sẽ không nương tay
Ta thua rồi... Nhưng giờ sẽ không ai tìm thấy các chiến binh trong hang của ta nữa!
Giá như hôm đó ta giúp bà ấy... có lẽ ta đã cứu được họ.
Lựa chọn nào cũng có cái giá. Giờ hãy kết thúc việc còn dang dở.
Ngươi là câu chuyện hay nhất ta từng viết. Ta để lại cây bút cho ngươi.
Đấng Sáng Tạo tan vào ánh sáng. Lần đầu tiên sáu nguyên tố hội tụ dưới cùng một bầu trời.
Những chiến binh ngươi cứu khỏi hang đứng bên ngươi. Sẽ không còn ai phải bước đi một mình.
Mọi người đều tự do. Nhưng không ai còn nghe tin gì về các chiến binh trong hang...
Các chiến binh đã được cứu! Giờ đến lượt Gorm.
Quay về phía trùm
Tốc độ nhìn của tay cầm
Hỗ trợ ngắm
Đảo trục dọc
giữ, vẽ mũi tên bằng cần phải hoặc nút hướng, thả ra: phép được tung`,
  zh: `我从灰烬中诞生。你也将化为灰烬。
大海从不遗忘。每一声溺亡的惨叫都藏在我心里。
我沉睡了一千年。唤醒我的人都会后悔。
你的呼吸属于我。我想什么时候收回都行。
连时间都会在我体内冻结。接下来是你的心。
你一眨眼，就已经中招了。
今天是我第一次站岗。拜托你快点投降！
师父从没教过我喝水……
没有人能过这座桥而不化为灰烬。
桥归你了。小心，栏杆很烫。
我跟着你的烟走了三天。
我本是猎人……却成了猎物。真是奇怪的一天。
我的铠甲在熔岩中锻造。你又是用什么锻造的？
铠甲裂了，但我的骄傲依然温热。
你打败了我四个手下。我不是第五个，我是最后一个。
那我们就点起烤架吧。
我的火要熄了……孩子，带上我的火花吧。
会游泳吗？不会的话就糟了。
咕噜……其实我也不会游泳。
连潮汐都要经过我允许，你却没有。
浪退了。我也该退了。
我的箭是湿的，但很锋利。
最后一支箭掉进海里了。鱼儿们要笑了。
我守护珊瑚之门已经三百年了。
三百年……终于可以坐下了。
你的惨叫，我也会摆上架子。
别腾地方了，我不会留下的。
风暴平息了……我第一次听见海这么安静。
我最喜欢扔泥巴。准备好了吗？
脸栽进泥里了。至少是熟悉的泥。
这些石头我都取了名字。别踩！
好好照顾奥斯曼……就是那块灰色的石头。
两公里外就听见你的脚步声了。
下次踮着脚来，这样才有礼貌。
我的盾牌是从山上凿下来的。
从山上凿下的盾……回到山里去了。
我最讨厌早饭前打架。
要不把闹钟推迟五分钟？
我要继续睡了……这次再睡一千年。别出声。
看见我的风筝了吗？没有？那就打吧。
我的风筝……在那儿呢。谢谢。
风低声说出了你的名字。我不喜欢。
现在风在大喊你的名字。好吧，挺好听的。
我把箭交给风暴，它自会找到你。
风向变了。这我可没算到。
云之门已关闭。探访时间结束了。
门还开着。会有穿堂风的……
我一扇翅膀，整个村子都会搬家。
你要是开搬家公司，肯定发财。
我的翅膀累了。天空就托付给你了。
我、我、我不冷，发、发抖的是你！
我承认……我快冻死了。
你不会想知道冰下面都有谁。
冰裂了。里面比我想的更明亮。
雪会盖住你的脚印。没人能找到你。
我把自己的踪迹弄丢了……冬天可真长。
我的冰墙从未融化过。
我在融化。奇怪，感觉还不错。
我的王冠是寒霜，我的耐心是冰川。
要不要来条毯子？
你说的毯子……还算数吗？
我的头发一直这样，别问！
我没电了。真的。
谁跨过这根电线，谁就会触电。
我的保险丝烧了。快叫电工。
闪电是躲不掉的，只能数数：一，二……
……三。你数得比我快。
我看守风暴之门。门铃也坏了。
请过吧。门铃修好了，听见了吗？
五位领主都倒下了。他们的力量全在我身上！
我是来拔你插头的。
灯光熄灭了……上面有人在看着你。小心。
妙尔尼尔今天心情不错。对你可是坏消息。
我好像在哪儿见过你。
交情归交情，擂台归擂台！
哈！今晚阿斯加德为你举杯！
你是第一个走楼梯登上奥林匹斯的人。
电梯坏了嘛。
你会跟着雷电一起下去！
孩子，别再给我暖王座了，把我的胡子捡起来。
我有一把三叉戟，还有耐心。耐心已经用完了。
那把三叉戟也用完吧。
让七大洋淹没你吧！
大海会为你让路。只是……别乱扔垃圾。
人人最终都会来找我。你来早了。
确实，我没有预约。
刻耳柏洛斯，来客人了！
第一次有人从我的门口回去。我的狗喜欢你。
战争！终于有人踹门进来了！
其实门是开着的。
无所谓！进攻！
我赢过一千场战争。最美的却是输掉的这一场。
七步之后你就会输。我算过了。
第八步也算了吗？
……计划里没有这个问题。
是我算错了。今天你是老师。
先来一首歌，再来一场太阳爆发。
可以跳过这首歌吗？
不尊重艺术！让太阳惩罚你！
我的里拉琴断了一根弦……不过仍是个美丽的结尾。
我用一只眼换来智慧。我就是用那只眼看见了你。
那你也看到结局了吗？
看到了。但我依然要战斗。
我的渡鸦会把此事传遍九界。我早就知道了。
其实我不在这里。也可能在。
哪个才是真的？
你没打中的那个！
我在假装输了……好吧，没有。真疼。
我要用羽毛来称量你的心。
我早饭吃多了，这也算吗？
天平听不懂玩笑，凡人。
天平平衡了。你的心比羽毛还轻。过去吧。
我不升起，就没有早晨！
那我们中午之前结束吧。
我的眼睛盯着你呢。两只都是。
太阳落山了……别担心，明天我还会升起。
我斩过八头大蛇。你只有一个头。
只有一个，但里面有货。
风暴，化作我的剑！
我已收剑入鞘。风向你低头了。
舞蹈一开始，宇宙便安静下来。
我不太会跳舞。
那你就来学最后一个舞步吧。
每次毁灭都是开始。这支舞由你引领。
我从地下九层上来，太阳晃得我睁不开眼。
要拉上窗帘吗？
谢谢，黑暗我自己带来了。
又要下九层了……楼梯还在等着我。
天空是我的营帐，星星是帐篷的钉子。
你接待客人吗？
先展示你的勇气，再一起喝马奶酒。
天命如今归你了。天空会用星星写下你的名字。
你是我写出来的。你的结局也由我来写。
是时候放下笔了。
欢迎来到最后一页。
我的笔掉了……拿去吧。后面由你来写。
我们六个一起上……还是不够。元素向你致敬。
头发不错。真可惜。
你害我咖啡只喝了一半。
又来一个英雄？
我今天完全没心情。
你那身衣服在哪儿买的？
你妈妈知道你在这儿吗？
我在梦里见过你。
这是你逃跑的最后机会。
我还没热身呢。
先是寂静……然后是风暴。
上一个英雄也是这么说的。
按键快一点，你会用得上的。
这个舞台是我的！
嗯。我还以为你会更高一些。
规矩由我来定。
本来是午休时间，算了。
勇气可嘉，加一分。
别眨眼。
听见音乐了吗？好听吧？
我的朋友们跟我提起过你。
输了可不许哭。
准备好。或者不用。
看来这要花点时间。
今天星星站在我这边。
夜晚不睡觉。我也不睡。
在你眨眼之前就会结束。
谁也别想从这里过去。
从高处看，一切都很渺小。
我的箭认得目标。
冷静点。不然就冻住。
这里要热起来了！
我早已看到你的结局。
为了我的荣誉！
目标已锁定。
海浪在我身后。
我有九条命，你呢？
暗影，退散！
我同时无处不在。
磐石不动如山。
找个东西抓紧吧！
新的世界，老的烦恼。
我体内的龙苏醒了。
宇宙就是我的王座。
光明与我同行。
轮到你们下跪了。
现在这个故事由我来写。
再也不会有人留在黑暗中。
站起来，战士！你的故事不会在这里结束。
我是托尔，雷霆之主。
我再给你一次机会。
本章你的攻击力提升到5倍！
凯拉抹去了故事。一切重新开始……那位英雄再也不会回来。
你好。我是创造者凯拉。我一直在等你。
三十场战斗，六种元素……你的每一步我都看着。
是我创造了他们。也创造了你。
现在我给你两个选择。
要么获得毁灭的力量……
……要么消失，一切结束，游戏从头开始。
六位领主全都在这里。你无路可逃！
现在他们的灵魂都归我了。
一个都不会留下。
你。对，屏幕前的你。
是你把我带到这里的。
再也没有什么可玩的了。
再见。
做出你的选择。
1）接受毁灭的力量
2）拒绝并战斗
元素吞噬了你……但故事还没有结束。
你居然醒了！我的毒药本该要了你的命……
不！我的笼子……全都打开了！
一切始于一支笔。创造者凯拉写下六种元素：火、水、土、风、冰和雷电。
但元素领主们败给了自己的力量。他们把世界分成了六块。
战士们踏上旅途。许多人没有回来……没人知道他们消失在哪里。
在派拉的国度，连空气都在燃烧。每走一步都扬起灰烬。
火熄灭了，浪涌起来了。水之女王正从深处注视着你。
大地在颤抖。岩石间传来戈姆的呼吸声。
风在低语你的名字。天空的主宰正在等你。
你的呼吸正在结冰。冰的深处，某种古老之物正在苏醒。
最后的元素：雷电。风暴之后就是创造者之门。
5个敌人，1位领主
来了一颗小火花。我来把它熄灭。
在我的浪涛之下，人人都会安静。
你以为山不会走路。你错了。
你抓不住我。没有人能握住风。
冻僵并不疼。你只是……停下来了。
你该在打雷之前逃跑的。
离戈姆的大门只差一步时，黑暗中传来一个声音……
这里很危险。您在这里做什么？
我在采草药。我家就在前面那个山洞旁边。
送她回家
继续赶路
抱歉。我没有时间，戈姆在等我。
是吗？我明白了。那你走你的路吧，孩子。
但我不会忘记的。在你最虚弱的时候……我们会再见面。
我们到了。有点暗，别见怪。锅里正煮着我的汤。
我不能白受你的好意。来，喝了它。是用山里的草药熬的。
谢谢。味道……有点奇怪。
我的头……好晕。你在里面……放了什么？
好心人真是太好骗了！睡吧……其他战士身边已经给你留好了位置。
我在哪儿？这些战士……全都昏过去了！
无所谓。从没有人走出过这个山洞。你也别想出去！
山洞的女主人
醒醒！女巫走了。你们自由了。
我们在这里被困了好几个月……不管是谁派你来的，我们都欠他一份情。
我们都相信了那个老妇人。但只有你站到了最后。
这是我们的力量，还有从女巫那里得来的魔法。现在都是你的了！
秘密奖励已解锁
秘密技能：在技能界面装备
原来……我写的英雄超越了我。了结吧。
你把我一个人丢在那些石头中间。还记得吗，孩子？
现在你又累又伤。这正是我等待的时刻！
复仇
这次绝不留情
我输了……但再也没人能找到我山洞里的战士了！
如果那天我帮了她……也许就能救下他们。
每个选择都有代价。现在，了结我们未完的事吧。
你是我写过的最好的故事。这支笔留给你了。
创造者融入了光芒。六种元素第一次在同一片天空下相聚。
你从山洞救出的战士们站在你身边。从此再没有人独自前行。
所有人都自由了。但山洞里的战士们，从此再无音讯……
战士们得救了！现在轮到戈姆了。
转向首领
手柄视角速度
瞄准辅助
上下反转
按住，用右摇杆或方向键画出箭头，松开即可施法`,
  ja: `私は灰の中から生まれた。おまえも灰に還るのだ。
海は忘れない。沈んだ悲鳴はすべて私の中にある。
千年眠っていた。起こした者は後悔する。
おまえの息は私のもの。いつでも取り返せる。
時さえも我が内で凍る。次はおまえの心臓だ。
まばたきした時には、もう撃たれている。
今日が初めての見張りなんです。早く降参してください！
師匠は水の飲み方を教えてくれなかった……
灰にならずにこの橋を渡った者はいない。
橋はおまえのものだ。手すりが熱いから気をつけろ。
三日間、おまえの煙を追っていた。
狩人だったのに……獲物になった。妙な日だ。
私の鎧は溶岩で鍛えられた。おまえは何で鍛えられた？
鎧は割れたが、誇りはまだ熱い。
四人の部下を倒したな。私は五人目ではない、最後の一人だ。
じゃあバーベキューの火をつけよう。
我が炎が消える……この火花を受け継げ、若き者よ。
泳げるか？泳げないなら残念だったな。
ぶくぶく……実は私も泳げなかった。
潮でさえ私の許しを得る。おまえは得ていない。
波が引いた。私も引くとしよう。
私の矢は濡れているが、鋭いぞ。
最後の矢が海に落ちた。魚に笑われるな。
三百年、珊瑚の門を守ってきた。
三百年……やっと座れる。
おまえの悲鳴も棚に並べてあげる。
場所は空けなくていい。長居はしない。
嵐がやんだ……海がこんなに静かなのは初めて。
泥を投げるのが大好きだ。準備はいいか？
顔が泥に埋まった。まあ、慣れた味だ。
ここの石には全部名前をつけたんだ。踏むなよ！
オスマンを頼む……あの灰色の石だ。
二キロ先から足音が聞こえていたぞ。
次は忍び足で来い。それが礼儀だ。
私の盾は山から切り出したものだ。
山から切り出した盾が……山へ還っていく。
朝飯前の戦いは大嫌いだ。
目覚ましを五分遅らせようか？
また眠る……今度もあと千年。静かにな。
僕の凧を見なかった？ない？じゃあ戦おう。
僕の凧……あそこだ。ありがとう。
風がおまえの名をささやいた。気に入らないな。
今度は風がおまえの名を叫んでいる。まあ、いい名だ。
矢を嵐に預ければ、おまえを見つけてくれる。
風向きが変わった。計算外だったな。
雲の門は閉まっている。面会時間は終わりだ。
門が開けっ放しだ。すきま風が入るぞ……
ひと羽ばたきで村ごと動かせるの。
引っ越し屋をやれば大金持ちだな。
翼が疲れたわ。空はもうあなたに任せる。
さ、さ、寒くなんかない、ふ、震えてるのはそっちだ！
白状するよ……すごく寒かった。
氷の下に誰がいるか、知らないほうがいい。
氷が割れた。中は思ったより明るいんだな。
雪が足跡を隠す。誰もおまえを見つけられない。
自分の足跡を見失った……長い冬だ。
私の氷の壁は一度も溶けたことがない。
溶けていく。不思議だ、悪くない。
王冠は霜、忍耐は氷河だ。
毛布はいる？
さっきの毛布……まだもらえるか？
髪はいつもこうなんだ、聞くな！
電池切れだ。本当に。
この電線を越えた者は感電する。
ヒューズが飛んだ。電気屋を呼んでくれ。
稲妻からは逃げられない。数えるだけだ。一、二……
……三。私より早く数えたな。
嵐の門は私が守る。呼び鈴も壊れている。
さあ通れ。呼び鈴は直ったぞ、聞こえるか？
五人の主が倒れた。その力はすべて私の中にある！
おまえのコンセントを抜きに来た。
灯りが消えていく……上で誰かがおまえを見ている。気をつけろ。
ミョルニルは今日ごきげんだ。おまえには悪い知らせだな。
どこかで会ったことがあるな。
友情は友情、闘技場は闘技場だ！
ハッ！今夜アスガルドはおまえに乾杯する！
階段でオリンポスに登ってきたのはおまえが初めてだ。
エレベーターが壊れていたんだ。
下りは雷と一緒だぞ！
玉座を温めるのはやめて、私のひげを拾ってくれ、若いの。
三叉の槍と忍耐がある。忍耐はもう尽きた。
じゃあ槍のほうも尽きさせよう。
七つの海よ、こやつに降りそそげ！
海はおまえに道を譲る。ただ……ゴミは捨てるな。
誰もが最後は私のもとへ来る。おまえは早すぎた。
確かに、予約はしていない。
ケルベロス、お客様だ！
私の門から引き返す者は初めてだ。犬がおまえを気に入った。
戦争だ！やっと誰かが扉を蹴破ったな！
実は開いてたんだけど。
どうでもいい！突撃！
千の戦に勝った。だが一番美しいのは負けたこの戦だ。
七手先であなたは負ける。計算済みよ。
八手目も計算したか？
……その質問は計画になかった。
計算違いは私のほう。今日の先生はあなたね。
まず一曲、それから太陽フレアだ。
歌は飛ばしてもいい？
芸術への冒涜だ！太陽に打たれよ！
竪琴の弦が切れた……それでも美しい幕切れだ。
知恵のために片目を捧げた。その目でおまえを見た。
じゃあ結末も見えた？
見えた。それでも戦う。
我がカラスが九つの世界に語り伝える。私は知っていたがな。
実は僕はここにいない。いや、いるのかも。
どれが本物だ？
君が外したやつさ！
負けたふりだよ……わかった、違う。痛かった。
おまえの心臓を羽根と量る。
朝食を食べすぎたけど、それも入る？
天秤に冗談は通じぬ、定命の者よ。
天秤は釣り合った。おまえの心臓は羽根より軽い。通れ。
私が昇らねば朝は来ない！
じゃあ昼までに終わらせよう。
目を離さないぞ。両方ともな。
日が沈む……心配するな、明日また昇る。
私は八つ頭の大蛇を斬った。おまえの頭は一つだ。
一つだけど、中身は詰まってる。
嵐よ、我が剣となれ！
剣を鞘に納めた。風はおまえにひれ伏した。
踊りが始まれば、宇宙は黙る。
踊りはあまり得意じゃない。
ならば最後のステップを教えよう。
破壊はすべて始まりだ。この踊りを導いたのはおまえだ。
地下九階から来た。太陽がまぶしい。
カーテンを閉めようか？
ありがとう、闇なら自分で持ってきた。
また九階下りるのか……階段が待っている。
空は我が天幕、星はその杭だ。
客は迎えてくれるのか？
まず勇気を見せよ。それから馬乳酒を飲もう。
天の加護はおまえに移った。空が星でおまえの名を書く。
おまえを書いたのは私だ。結末も私が書く。
ペンを置く時が来た。
最後のページへようこそ。
ペンが落ちた……拾ってくれ。この先はおまえが書け。
六人がかりで……それでも足りなかった。元素たちがおまえに敬礼している。
いい髪だな。もったいない。
コーヒーが途中だったんだぞ。
また英雄か？
今日はまったく気分じゃない。
その衣装、どこで手に入れた？
ここにいること、お母さんは知ってるのか？
おまえを夢で見た。
逃げるなら今が最後だ。
まだ準備運動もしていないぞ。
静寂……そして嵐。
前の英雄も同じことを言っていた。
ボタンを速く押せ、必要になるぞ。
この舞台は私のものだ！
ふむ。もっと背が高いと思っていた。
ルールは私が決める。
昼休みだったんだが、まあいい。
勇気に一点。
まばたきするな。
音楽が聞こえるか？いい曲だろう？
仲間からおまえの話は聞いている。
負けても泣くなよ。
覚悟しろ。しなくてもいいが。
これは長引きそうだ。
今日は星が味方だ。
夜は眠らない。私もだ。
まばたきする前に終わる。
ここは誰も通さない。
上から見れば何もかも小さい。
私の矢は的を知っている。
冷静でいろ。さもなくば凍れ。
少し熱くなるぞ！
おまえの結末はもう見えた。
我が名誉のために！
ターゲットをロック。
波が後ろについている。
命は九つある。そっちは？
影よ、去れ！
同時にどこにでもいる。
岩は動じない。
何かにつかまって！
新しい世界、昔ながらの悩み。
内なる竜が目覚めた。
宇宙が我が玉座だ。
光が共に歩む。
今度はおまえたちがひざまずく番だ。
この物語はもう私が書いている。
もう誰も闇に残さない。
立て、戦士よ！おまえの物語はここで終わらない。
私はトール、雷鳴の主だ。
もう一度だけ機会をやろう。
この章の間、おまえの攻撃は5倍だ！
カイラは物語を消した。すべて最初から……あの英雄はもう戻らない。
やあ。私は創造者カイラ。待っていたよ。
三十の戦い、六つの元素……すべての歩みを見ていた。
彼らを創ったのは私だ。おまえもだ。
さて、二つの選択肢をやろう。
破壊の力を手に入れるか……
……それとも消え去り、すべてが終わり、ゲームは最初からになるか。
六人の主がそろっている。逃げ場はないぞ！
もう全員の魂は私のものだ。
誰も残らない。
おまえだ。そう、画面の前のおまえ。
私をここまで連れてきたのはおまえだ。
もう遊ぶものは何もない。
さようなら。
選ぶがいい。
1) 破壊の力を受け取る
2) 断って戦う
元素に飲み込まれた……だが物語はまだ終わらない。
目を覚ましたのね！私の毒で死ぬはずだったのに……
いや！私の檻が……全部開いていく！
すべては一本のペンから始まった。創造者カイラは六つの元素を書いた。火、水、土、風、氷、そして雷。
だが元素の主たちは己の力に溺れ、世界を六つに分けてしまった。
戦士たちが旅立った。多くは戻らなかった……どこへ消えたのか誰も知らない。
パイラの国では空気さえ燃えている。一歩ごとに灰が舞う。
炎は消え、波が高まった。水の女王が深みからおまえを見ている。
大地が震える。石の間からゴルムの息づかいが聞こえる。
風がおまえの名をささやく。空の主が待っている。
息が凍る。氷の奥で太古の何かが目覚めようとしている。
最後の元素、雷。嵐の向こうに創造者の門がある。
敵5体、主1体
小さな火花が来たわね。私が消してあげる。
私の波の下では、誰もが静かになる。
山は歩かないと思っていたか。間違いだ。
私は捕まらない。風は誰にもつかめないわ。
凍るのは痛くない。ただ……止まるだけだ。
雷が鳴る前に逃げるべきだったな。
ゴルムの門まであと一歩。闇の中から声が聞こえた……
ここは危険です。何をしているんですか？
薬草を摘んでいたの。家はあの洞窟のすぐそばよ。
家まで送る
先へ進む
すみません。時間がないんです。ゴルムが待っている。
そうかい。わかったよ。なら、自分の道をお行き。
でも忘れないよ。おまえが一番弱った時に……また会おう。
着いたよ。少し暗いけど、ごめんなさいね。大釜でスープが煮えているの。
親切にはお礼をしなくちゃ。ほら、お飲み。山の薬草で作ったのよ。
ありがとう。味が……少し変だ。
頭が……くらくらする。これに……何を入れた？
優しい者ほど簡単にだまされる！おやすみ……ほかの戦士の隣に場所を用意してあるよ。
ここはどこだ？この戦士たち……みんな気を失っている！
まあいいわ。この洞窟から出た者は一人もいない。おまえも出られないよ！
洞窟の女主人
起きて！魔女はもういない。みんな自由だ。
何か月もここにいた……君をよこしたのが誰であれ、恩に着るよ。
みんなあの老婆を信じた。でも立っていたのは君だけだ。
これは私たちの力、そして魔女から奪った魔法だ。どちらも君のものだ！
秘密の報酬を解放
秘密のアビリティ：アビリティ画面で装備しよう
そうか……私の書いた英雄が私を超えたか。終わらせてくれ。
あの石の間に私を置き去りにしたね。覚えているかい？
今のおまえは疲れて傷だらけ。待っていたのはこの瞬間さ！
復讐
今度は容赦しない
負けた……でも洞窟の戦士たちは、もう誰にも見つけられない！
あの日、彼女を助けていたら……彼らを救えたかもしれない。
選択には必ず代価がある。さあ、やり残したことを終わらせよう。
おまえは私が書いた最高の物語だ。ペンはおまえに託そう。
創造者は光に溶けた。六つの元素が初めて同じ空の下で出会った。
洞窟から救った戦士たちがそばにいた。もう誰も独りで歩くことはない。
みんな自由になった。だが洞窟の戦士たちの消息は二度と聞かれなかった……
戦士たちは助かった！次はゴルムの番だ。
ボスの方を向く
パッドの視点速度
照準アシスト
上下反転
押したまま右スティックか方向ボタンで矢印を描き、離すと魔法を放つ`,
  ko: `나는 재 속에서 태어났다. 너도 재로 돌아갈 것이다.
바다는 잊지 않는다. 가라앉은 비명은 모두 내 안에 있다.
천 년을 잤다. 나를 깨운 자는 후회한다.
네 숨은 내 것이다. 언제든 되찾아 가지.
시간조차 내 안에서 얼어붙는다. 다음은 네 심장이다.
눈을 깜빡이면 이미 맞은 뒤일 거다.
오늘이 첫 근무예요. 제발 빨리 항복해 주세요!
스승님은 물 마시는 법을 가르쳐 주지 않으셨어...
재가 되지 않고 이 다리를 건넌 자는 없다.
다리는 네 것이다. 난간이 뜨거우니 조심해.
사흘 동안 네 연기를 쫓아왔다.
나는 사냥꾼이었는데... 사냥감이 됐군. 이상한 날이야.
내 갑옷은 용암에서 벼려졌다. 너는 무엇으로 벼려졌지?
갑옷은 깨졌지만 내 자존심은 아직 뜨겁다.
내 부하 넷을 이겼군. 나는 다섯 번째가 아니라 마지막이다.
그럼 바비큐 불이나 피우자.
내 불이 꺼져 간다... 내 불씨를 가져가거라, 아이야.
수영할 줄 아나? 모르면 안됐군.
꼬르륵... 사실 나도 수영을 못 했어.
밀물도 내 허락을 받는다. 너는 받지 않았지.
파도가 물러갔다. 나도 물러가지.
내 화살은 젖었지만 날카롭다.
마지막 화살이 바다에 빠졌어. 이제 물고기들이 웃겠군.
삼백 년째 산호 문을 지키고 있다.
삼백 년... 드디어 앉을 수 있겠어.
네 비명도 선반에 올려 두마.
자리 비울 필요 없어. 난 안 머물 거니까.
폭풍이 그쳤다... 바다가 이렇게 고요한 건 처음이야.
나는 진흙 던지기를 좋아해. 준비됐어?
얼굴이 진흙에 박혔어. 그래도 익숙한 진흙이야.
이 돌들에 전부 이름을 지어 줬어. 밟지 마!
오스만을 잘 부탁해... 저 회색 돌이야.
2킬로미터 밖에서부터 네 발소리가 들렸다.
다음에는 발끝으로 와. 그게 예의야.
내 방패는 산에서 깎아 낸 것이다.
산에서 깎은 방패가... 산으로 돌아가는구나.
아침 먹기 전에 싸우는 건 질색이야.
알람을 5분만 미룰까?
다시 자야겠다... 이번에도 천 년 더. 조용히 해.
내 연 봤어? 못 봤어? 그럼 싸우자.
내 연... 저기 있네. 고마워.
바람이 네 이름을 속삭였다. 마음에 안 들더군.
이제 바람이 네 이름을 외치는군. 그래, 좋은 이름이야.
화살을 폭풍에 맡기면 폭풍이 너를 찾아낸다.
바람의 방향이 바뀌었어. 그건 계산에 없었는데.
구름의 문은 닫혔다. 면회 시간은 끝났어.
문이 열려 있네. 외풍이 들겠어...
내 날갯짓 한 번이면 마을이 통째로 옮겨진다.
이삿짐센터를 했으면 부자가 됐겠네.
날개가 지쳤다. 이제 하늘은 네게 맡기마.
나, 나, 나는 안 추워. 떠, 떠는 건 너야!
고백할게... 정말 추웠어.
얼음 밑에 누가 있는지 알고 싶지 않을 거다.
얼음이 깨졌다. 안쪽은 생각보다 밝군.
눈이 네 발자국을 덮는다. 아무도 너를 찾지 못해.
내 발자국을 잃어버렸어... 참 긴 겨울이군.
내 얼음벽은 한 번도 녹은 적이 없다.
녹고 있어. 이상하게 기분이 좋네.
내 왕관은 서리, 내 인내심은 빙하다.
담요 줄까?
그 담요... 아직 유효한가?
내 머리는 원래 이래, 묻지 마!
배터리가 다 됐어. 진짜로.
이 전선을 넘는 자는 감전된다.
퓨즈가 나갔어. 전기 기사를 불러 줘.
번개는 피할 수 없다. 셀 수만 있지. 하나, 둘...
...셋. 네가 나보다 빨리 셌군.
폭풍의 문은 내가 지킨다. 초인종도 고장 났어.
어서 지나가. 이제 초인종이 울리는데, 들려?
다섯 군주가 쓰러졌다. 그들의 힘이 모두 내 안에 모였다!
네 플러그를 뽑으러 왔다.
불빛이 꺼져 간다... 위에서 누군가 널 보고 있어. 조심해라.
오늘은 묠니르의 기분이 좋군. 너에게는 나쁜 소식이지.
어디선가 본 얼굴인데.
우정은 우정, 결투장은 결투장이다!
하! 오늘 밤 아스가르드는 너를 위해 잔을 들 것이다!
계단으로 올림포스에 올라온 건 네가 처음이다.
엘리베이터가 고장 났더라고.
내려갈 땐 번개와 함께다!
내 왕좌는 그만 데우고 내 수염이나 주워라, 아이야.
내게는 삼지창과 인내심이 있다. 인내심은 바닥났지.
그럼 삼지창도 바닥내자.
일곱 바다가 너를 덮치리라!
바다가 네게 길을 내줄 것이다. 다만... 쓰레기는 버리지 마라.
모두 결국 내게 온다. 너는 일찍 왔군.
맞아, 예약은 안 했어.
케르베로스, 손님이 왔다!
내 문에서 돌아가는 자는 처음이다. 내 개가 널 좋아하는군.
전쟁이다! 드디어 누가 문을 걷어차고 들어왔군!
사실 문은 열려 있었는데.
상관없다! 돌격!
천 번의 전쟁에서 이겼다. 가장 아름다운 건 진 이 전쟁이군.
일곱 수 뒤에 너는 진다. 계산해 두었지.
여덟 번째 수도 계산했어?
...그 질문은 계획에 없었다.
계산 실수는 내 쪽이야. 오늘은 네가 스승이다.
먼저 노래 한 곡, 그다음은 태양 폭발이다.
노래는 건너뛰어도 될까?
예술에 대한 모독이다! 태양의 벌을 받아라!
내 리라의 줄이 끊어졌다... 그래도 아름다운 피날레였어.
지혜를 위해 한쪽 눈을 바쳤다. 그 눈으로 너를 보았지.
그럼 결말도 봤어?
보았다. 그래도 싸우겠다.
내 까마귀들이 아홉 세계에 전할 것이다. 나는 이미 알고 있었지만.
사실 나는 여기 없어. 아니, 있을지도.
어느 쪽이 진짜야?
네가 못 맞힌 쪽!
진 척하는 거야... 그래, 아니야. 아팠어.
네 심장을 깃털과 함께 저울에 달겠다.
아침을 너무 많이 먹었는데, 그것도 포함돼?
저울은 농담을 모른다, 필멸자여.
저울이 평형을 이루었다. 네 심장이 깃털보다 가볍군. 지나가라.
내가 뜨지 않으면 아침은 없다!
그럼 점심 전에 끝내자.
널 지켜보고 있다. 두 눈 다.
해가 진다... 걱정 마라, 내일 다시 뜬다.
나는 머리 여덟 달린 뱀을 베었다. 네 머리는 하나뿐이지.
하나지만 꽉 찼어.
폭풍이여, 내 검이 되어라!
검을 칼집에 넣었다. 바람이 네게 고개를 숙였다.
춤이 시작되면 우주는 침묵한다.
나는 춤을 잘 못 춰.
그럼 마지막 동작을 배우게 될 것이다.
모든 파괴는 시작이다. 이 춤은 네가 이끌었다.
지하 아홉 층에서 올라왔더니 햇빛에 눈이 부시군.
커튼을 칠까?
고맙지만 어둠은 내가 가져왔다.
다시 아홉 층을 내려가야지... 계단이 또 나를 기다린다.
하늘은 내 천막, 별은 그 말뚝이다.
손님도 받아?
먼저 용맹을 보여라. 그다음에 마유주를 마시자.
축복은 이제 네 것이다. 하늘이 별로 네 이름을 쓸 것이다.
너를 쓴 건 나다. 네 결말도 내가 쓴다.
펜을 내려놓을 때가 왔어.
마지막 페이지에 온 걸 환영한다.
펜이 떨어졌군... 가져가라. 이제부터는 네가 써라.
우리 여섯이 함께였는데도... 부족했군. 원소들이 네게 경의를 표한다.
머리 멋지네. 아까워서 어쩌나.
너 때문에 커피를 마시다 말았잖아.
또 영웅이야?
오늘은 영 기분이 아니야.
그 옷은 어디서 샀어?
네가 여기 있는 걸 어머니도 아셔?
꿈에서 널 봤어.
도망칠 마지막 기회다.
난 아직 몸도 안 풀었어.
고요... 그리고 폭풍.
지난번 영웅도 그렇게 말했지.
버튼을 빨리 눌러. 필요할 거야.
이 무대는 내 거야!
흠. 더 클 줄 알았는데.
규칙은 내가 정한다.
점심시간이었는데, 뭐 됐어.
용기에 1점 주지.
눈 깜빡이지 마.
음악 들려? 좋지 않아?
친구들이 네 얘기를 하더군.
져도 울기 없기다.
준비해. 안 해도 되고.
이거 오래 걸리겠는데.
오늘은 별들이 내 편이야.
밤은 잠들지 않아. 나도 그래.
네가 눈 깜빡하기 전에 끝난다.
아무도 여길 지나갈 수 없다.
위에서 보면 모든 게 작아 보이지.
내 화살은 목표를 안다.
침착해. 아니면 얼어붙든가.
이제 좀 뜨거워질 거야!
네 결말은 이미 봤다.
내 명예를 위하여!
목표 고정.
파도가 내 뒤에 있다.
난 목숨이 아홉 개야. 너는?
그림자여, 물러가라!
나는 동시에 어디에나 있어.
바위는 꿈쩍하지 않는다.
뭐라도 꽉 붙잡아!
새로운 세계, 오래된 고민.
내 안의 용이 깨어났다.
우주가 내 왕좌다.
빛이 나와 함께 걷는다.
이제 너희가 무릎 꿇을 차례다.
이제 이 이야기는 내가 쓴다.
이제 아무도 어둠 속에 남지 않을 것이다.
일어나라, 전사여! 네 이야기는 여기서 끝나지 않는다.
나는 토르, 천둥의 주인이다.
한 번 더 기회를 주마.
이번 챕터 동안 네 공격은 5배 강하다!
카이라가 이야기를 지웠다. 모든 것이 처음부터... 그 영웅은 다시 돌아오지 않는다.
안녕. 나는 창조자 카이라. 너를 기다리고 있었다.
서른 번의 전투, 여섯 원소... 네 모든 걸음을 지켜봤다.
그들을 만든 건 나다. 너도 마찬가지고.
이제 두 가지 선택지를 주겠다.
파괴의 힘을 받아들이든가...
...아니면 사라져서 모든 게 끝나고 게임이 처음부터 시작되든가.
여섯 군주가 모두 여기 있다. 도망칠 곳은 없다!
이제 모두의 영혼이 내 것이다.
아무도 남지 않을 것이다.
너. 그래, 화면 앞의 너.
나를 여기까지 데려온 건 너다.
이제 플레이할 것이 남아 있지 않다.
잘 가라.
선택해라.
1) 파괴의 힘을 받는다
2) 거절하고 싸운다
원소가 너를 삼켰다... 하지만 이야기는 끝나지 않았다.
깨어났구나! 내 독이 널 죽였어야 했는데...
안 돼! 내 우리들이... 전부 열리고 있어!
모든 것은 펜 하나에서 시작되었다. 창조자 카이라는 여섯 원소를 썼다. 불, 물, 땅, 바람, 얼음, 그리고 번개.
하지만 원소의 군주들은 자신의 힘에 굴복했다. 그들은 세계를 여섯 조각으로 나누었다.
전사들이 길을 떠났다. 많은 이가 돌아오지 않았다... 어디로 사라졌는지 아무도 모른다.
파이라의 땅에서는 공기마저 불탄다. 걸음마다 재가 흩날린다.
불이 꺼지고 파도가 일었다. 물의 여왕이 깊은 곳에서 너를 지켜본다.
땅이 흔들린다. 바위 사이로 고름의 숨소리가 들린다.
바람이 네 이름을 속삭인다. 하늘의 주인이 너를 기다린다.
숨이 얼어붙는다. 얼음의 심장에서 태고의 무언가가 깨어난다.
마지막 원소, 번개. 폭풍 너머에 창조자의 문이 있다.
적 5명, 군주 1명
작은 불꽃이 왔구나. 내가 꺼 주마.
내 파도 아래에서는 모두 조용해진다.
산은 걷지 않는다고 생각했겠지. 틀렸다.
넌 나를 못 잡아. 바람은 누구도 붙잡을 수 없어.
어는 건 아프지 않다. 그저... 멈출 뿐.
천둥이 치기 전에 도망쳤어야지.
고름의 문을 한 걸음 앞두고, 어둠 속에서 목소리가 들렸다...
여긴 위험한 곳이에요. 여기서 뭘 하고 계세요?
약초를 캐고 있었단다. 우리 집은 저 앞 동굴 바로 옆이야.
집까지 데려다준다
가던 길을 간다
죄송해요. 시간이 없어요. 고름이 기다리고 있어요.
그러니? 알겠다. 그럼 네 갈 길을 가거라, 얘야.
하지만 잊지 않으마. 네가 가장 약해진 순간에... 다시 만나자.
다 왔다. 좀 어두워도 이해해 다오. 가마솥에 수프가 끓고 있단다.
네 친절을 그냥 넘길 수 없지. 자, 마시렴. 산에서 난 약초로 만들었어.
고맙습니다. 맛이... 좀 이상하네요.
머리가... 어지러워. 여기에... 뭘 넣은 거죠?
착한 녀석들은 어찌나 잘 속는지! 자거라... 다른 전사들 옆에 네 자리가 준비돼 있다.
여기가 어디지? 이 전사들... 모두 기절했어!
상관없어. 이 동굴에서 나간 자는 아무도 없다. 너도 못 나가!
동굴의 여주인
일어나요! 마녀는 사라졌어요. 이제 자유예요.
우린 몇 달이나 여기 있었어... 널 보낸 게 누구든, 그에게 빚을 졌군.
우리 모두 그 노파를 믿었지. 하지만 끝까지 서 있던 건 너뿐이야.
이건 우리의 힘, 그리고 마녀에게서 얻은 마법이야. 이제 둘 다 네 것이다!
비밀 보상 해제
비밀 능력: 능력 화면에서 장착하세요
그렇군... 내가 쓴 영웅이 나를 넘어섰구나. 이제 끝내라.
그 바위들 사이에 나를 혼자 두고 갔지. 기억나니, 얘야?
지금 너는 지치고 다쳤다. 바로 내가 기다리던 순간이야!
복수
이번에는 자비가 없다
내가 졌다... 하지만 이제 내 동굴의 전사들은 아무도 찾지 못해!
그날 그녀를 도왔더라면... 그들을 구할 수 있었을지도 몰라.
모든 선택에는 대가가 있다. 이제 못다 한 일을 끝내자.
너는 내가 쓴 최고의 이야기다. 펜은 네게 맡기마.
창조자는 빛 속으로 사라졌다. 여섯 원소가 처음으로 한 하늘 아래 모였다.
동굴에서 구한 전사들이 네 곁에 있었다. 이제 아무도 혼자 걷지 않을 것이다.
모두가 자유로웠다. 하지만 동굴의 전사들 소식은 다시는 들려오지 않았다...
전사들을 구했다! 이제 고름의 차례다.
보스 쪽으로 돌기
패드 시점 속도
조준 보조
상하 반전
누른 채 오른쪽 스틱이나 방향 버튼으로 화살표를 그리고 놓으면 마법 발사`,
};

const Dil = {
  tablo: {}, onbellek: new Map(), hangi: "tr", ham: false,
  kur(d) {
    if (this.tablo[d]) return this.tablo[d];
    const t = new Map(), ekle = (a, b) => { t.set(a, b); const A = tr_buyuk(a); if (A !== a && !t.has(A)) t.set(A, b.toUpperCase()); };
    if (d === "en") {
      for (const s of EN_METIN.split("\n")) { const i = s.indexOf("|"); ekle(s.slice(0, i), s.slice(i + 1)); }
      ["Fire", "Water", "Earth", "Air", "Ice", "Lightning"].forEach((e, i) => { const a = ELEMENT[i][0]; ["Çırağı", "Bekçisi", "Avcısı", "Muhafızı"].forEach((r, k) => ekle(`${a} ${r}`, `${e} ${["Apprentice", "Watcher", "Hunter", "Guardian"][k]}`)); ekle(`${a} Elementi`, `Element of ${e}`); ekle(`${a} Elementinin Efendisi`, `Master of ${e}`); ekle(`${a} Diyarı`, `Land of ${e}`); });
    } else {
      DIL_METIN[d]?.split("|").forEach((s, i) => ekle(DIL_ANAHTAR[i], s));
      if (DIL_SOZ[d]) { const A = SOZ_ANAHTAR.split("\n"); DIL_SOZ[d].split("\n").forEach((s, i) => ekle(A[i], s)); }
    }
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
    for (const a of ["  ·  ", " + ", "   ·   ", " · ", "  —  ", "      ", "   ", "  ", ": ", " / ", "! ", " (", ")"]) { const i = m.indexOf(a); if (i > 0 && i + a.length <= m.length && !(a === "! " && m.length > 60)) { const b = m.slice(0, i + (a === "! " ? 1 : 0)), c = m.slice(i + a.length), x = this.ara(b, derin + 1), y = c ? this.ara(c, derin + 1) : ""; if (x !== b || y !== c) return x + (a === "! " ? " " : a) + y; } }
    return m;
  },
  cevir(m) {
    const d = oyun ? oyun.dil : "tr"; if (this.ham || d === "tr" || !m || m.length < 2) return m;
    if (d !== this.hangi) { this.hangi = d; this.onbellek.clear(); }
    let v = this.onbellek.get(m); if (v == null) { if (this.onbellek.size > 3000) this.onbellek.clear(); this.onbellek.set(m, v = this.ara(m)); } return v;
  },
  /** harf harf yazılan konuşma: çevrilmiş cümlenin aynı oranı */
  kes(m, harf) { harf = Math.max(0, harf); const v = this.cevir(m); return v === m ? m.slice(0, Math.trunc(harf)) : v.slice(0, Math.ceil(v.length * Math.min(1, harf / m.length))); },
};
const T_ = m => Dil.cevir(m);
Object.assign(Menuler.prototype, {
  dil_ciz() {
    this.baslik_yaz("DİL", 44); yaz("Dil / Language", 500, 96, [220, 210, 245], 18);
    Object.keys(DILLER).forEach((k, i) => this.buton(DILLER[k], 60 + i % 4 * 224, 128 + Math.floor(i / 4) * 76, 208, 60, () => { this.dil = k; efekt_sesi("tik", this.ses); if (k !== "tr") Konus.sus(); this.sakla(); }, k === this.dil ? [176, 118, 30] : [52, 60, 130], 21));
    yaz("Sesli konuşma yalnızca Türkçedir.", 500, 526, [255, 225, 160], 16);
  },
});
