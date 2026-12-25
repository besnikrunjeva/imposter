// One word per line. For harder words: word | meaning | example.
const list = text => text.trim().split('\n').map(line => {
  const [w, m, e] = line.split('|').map(s => s.trim());
  return m ? { w, m, e } : { w };
});

export const PACKS = [
  { id: 'ushqim', name: 'Food', group: 'Family', on: true, words: list(`
Byrek
Tavë kosi
Flija
Qofte
Qebapa
Sarma
Speca të mbushur
Suxhuk
Djathë
Kos
Mjaltë
Reçel
Ajvar
Pilaf
Supë
Pica
Doner
Hamburger
Patate të skuqura
Makarona
Vezë
Peshk
Mish pule
Bakllava
Trileçe
Akullore
Çokollatë
Nutella
Palaçinka
Petulla
Shalqi
Banane
Mollë
Luleshtrydhe
Rrush
Limon
Kafe turke
Makiato
Coca-Cola
Çips
Sallatë
Sushi
Kokoshka
Turshi
Bukë
Qumësht
Gjalpë
Sheqer
Kripë
Piper
Vaj
Miell
Oriz
Domate
Kastravec
Qepë
Hudhër
Patate
Karotë
Spec djegës
Misër
Fasule
Portokall
Dardhë
Pjeshkë
Qershi
Pjepër
Ananas
Kivi
Avokado
Arra
Kikirikë
Biskota
Tortë
Krofne
Kroasan
Sanduiç
Tost
Hot dog
Lazanja
Shpageta
Biftek
Sallam
Majonezë
Keçap
Çaj
Lëng portokalli
Ujë mineral
Red Bull
Llokum
Çamçakëz
Omletë
Pastërma | Mish i kripur dhe i tharë, që ruhet për shumë kohë. | Gjyshi e priste pastërmanë hollë-hollë.
`) },
  { id: 'kafshe', name: 'Animals', group: 'Family', on: true, words: list(`
Qen
Mace
Lopë
Kalë
Gomar
Dele
Dhi
Derr
Pulë
Gjel
Rosë
Lepur
Breshkë
Iriq
Ujk
Dhelpër
Ari
Shqiponjë
Pëllumb
Lejlek
Gjarpër
Bretkosë
Luan
Tigër
Elefant
Gjirafë
Majmun
Krokodil
Delfin
Peshkaqen
Balenë
Oktapod
Bletë
Flutur
Merimangë
Milingonë
Mushkonjë
Zebër
Papagall
Pinguin
Panda
Kangur
Dinosaur
Mi
Deve
Qengj
Viç
Dem
Patë
Zog
Sorrë
Kanarinë
Flamingo
Struc
Pallua
Lakuriq nate
Ketër
Hamster
Derr i egër
Ari polar
Koala
Gorillë
Leopard
Gepard
Hienë
Rinoqeront
Hipopotam
Dre
Fokë
Kandil deti
Yll deti
Gaforre
Karkalec deti
Kërmill
Krimb
Mizë
Kacabu
Akrep
Karkalec
Pleshtë
Hardhucë
Kobër
Piton
Anakondë
Piranjë
Somon
Troftë
Mushkë
Husky
Pitbull
Qen sharri
Kameleon | Zvarranik që ndërron ngjyrën e lëkurës. | Kameleoni u bë i gjelbër mbi gjethe.
`) },
  { id: 'shtepi', name: 'Home', group: 'Family', on: true, words: list(`
Karrige
Tavolinë
Krevat
Jastëk
Batanije
Tepih
Perde
Pasqyrë
Dollap
Llambë
Qiri
Orë muri
Çelës
Derë
Dritare
Shkallë
Ballkon
Oxhak
Frigorifer
Lavatriçe
Furrë
Tigan
Tenxhere
Lugë
Thikë
Pirun
Gotë
Fshesë
Sapun
Peshqir
Furçë dhëmbësh
Televizor
Telekomandë
Karikues
Çadër
Divan
Bodrum
Dush
Tualet
Kondicioner
Laptop
Wi-Fi
Ashensor
Kuzhinë
Banjë
Dhomë gjumi
Garazh
Oborr
Çati
Mur
Dysheme
Kopsht
Pishinë
Letër higjienike
Pastë dhëmbësh
Shampo
Krehër
Tharëse flokësh
Enëlarëse
Mikrovalë
Blender
Toster
Filxhan
Pjatë
Shishe
Fshesë elektrike
Hekur për rroba
Varëse rrobash
Kosh plehrash
Prizë
Bateri
Çekiç
Kaçavidë
Gozhdë
Gërshërë
Gjilpërë
Libër
Laps
Lodër
Vazo
Zile
Telefon
Tablet
PlayStation
Kompjuter
Printer
Kamerë sigurie
Jorgan
Çarçaf
Dyshek
Xhezve | Enë e vogël me bisht, ku bëhet kafeja turke. | Vëre xhezven në zjarr, erdhën mysafirët.
Sofër | Tryezë e ulët dhe e rrumbullakët, ku hahet ulur përtokë. | E gjithë familja u mblodh rreth sofrës.
Djep | Shtrat i vogël për foshnja, që tundet. | Nëna tundte djepin dhe këndonte.
`) },
  { id: 'vende', name: 'Places', group: 'Family', on: true, words: list(`
Tiranë
Prishtinë
Shkup
Shkodër
Durrës
Vlorë
Sarandë
Berat
Gjirokastër
Prizren
Pejë
Gjakovë
Ferizaj
Gjilan
Mitrovicë
Korçë
Ulqin
Theth
Valbonë
Ksamil
Brezovicë
Liqeni i Ohrit
Syri i Kaltër
Stamboll
Romë
Paris
Londër
New York
Dubai
Egjipt
Zvicër
Gjermani
Plazh
Aeroport
Spital
Shkollë
Burg
Bibliotekë
Kinema
Stadium
Xhami
Kishë
Kafene
Pompë benzine
Hotel
Muze
Podujevë
Vushtrri
Suharekë
Rahovec
Tetovë
Strugë
Elbasan
Fier
Pogradec
Kukës
Krujë
Dhërmi
Himarë
Velipojë
Shëngjin
Bjeshkët e Nemuna
Gërmia
Sheshi Skënderbej
Newborn
Itali
Turqi
Greqi
Francë
Spanjë
Angli
Amerikë
Kinë
Japoni
Brazil
Austri
Vjenë
Berlin
Milano
Las Vegas
Hollivud
Kulla Eiffel
Restorant
Supermarket
Farmaci
Bankë
Postë
Park
Kopsht zoologjik
Stacion treni
Stacion autobusi
Autostradë
Tunel
Urë
Varreza
IKEA
Kullë | Shtëpi e lartë prej guri me dritare të vogla, si në veri. | Burrat u mblodhën në kullën e vjetër.
`) },
  { id: 'profesione', name: 'Jobs', group: 'Family', on: true, words: list(`
Mjek
Infermier
Dentist
Mësues
Polic
Zjarrfikës
Avokat
Gjykatës
Kuzhinier
Kamerier
Furrtar
Kasap
Berber
Taksist
Shofer autobusi
Pilot
Detar
Peshkatar
Fermer
Çoban
Hidraulik
Elektricist
Murator
Mekanik
Arkitekt
Gazetar
Fotograf
Aktor
Këngëtar
Piktor
Shkrimtar
Programues
Postier
Rrobaqepës
Veteriner
Farmacist
Astronaut
Ushtar
Spiun
President
Magjistar
Influencer
Modele
Drejtor
Sekretare
Kontabilist
Bankier
Shitës
Kasier
Pastrues
Bodyguard
Detektiv
Gjeneral
Kapiten anijeje
Stjuardesë
Saldator
Bojaxhi
Kopshtar
Gjahtar
Minator
Profesor
Student
Edukatore
Psikolog
Trajner fitnesi
Floktar
Make-up artist
Dizajner
YouTuber
Gamer
Balerinë
Klloun
Komedian
Muzikant
Hoxhë
Prift
Papë
Mbret
Mbretëreshë
Kryeministër
Ministër
Ambasador
Shkencëtar
Inxhinier
Hajdut
Haker
Pirat
Agjent imobiliar
Recepsionist
Kurier
Vullnetar
Noter | Person që vërteton me ligj dokumente dhe kontrata. | Shtëpinë e blemë dhe firmosëm te noteri.
Kirurg | Mjek që bën operacione. | Kirurgu e operoi në zemër.
`) },
  { id: 'sport', name: 'Sport', group: 'Family', on: true, words: list(`
Futboll
Basketboll
Volejboll
Tenis
Not
Boks
Mundje
Karate
Xhudo
UFC
Çiklizëm
Ski
Vrapim
Maratonë
Shah
Domino
Bilardo
Bouling
Golf
Ping-pong
Gjimnastikë
Peshkim
Formula 1
Penallti
Karton i kuq
VAR
Arbitër
Portier
Trajner
Medalje
Kupa e Botës
Champions League
Olimpiadë
Palestër
Joga
Parashutë
Hendboll
Tifoz
Kapiten
Messi
Ronaldo
Majlinda Kelmendi
Barcelona
Real Madrid
Manchester United
Juventus
Bayern
Neymar
Mbappé
Haaland
Maradona
Zidane
Ibrahimović
Granit Xhaka
Xherdan Shaqiri
Vedat Muriqi
Armando Broja
Distria Krasniqi
Michael Jordan
LeBron James
NBA
Mike Tyson
Muhamed Ali
Usain Bolt
Federer
Gol
Autogol
Dribling
Korner
Kupë
Fanellë
Top
Bilbil
Push-up
Pesha
Surf
Snowboard
Skateboard
Patina
Biçikletë
Bungee jumping
Hokej
Bejsboll
Rugby
Badminton
Kikboks
Sumo
Kalërim
Garë makinash
FIFA
Bast sportiv
Ofsajd | Kur sulmuesi është më afër portës se mbrojtësit, në çastin që i jepet topi. | Goli u anulua sepse ishte ofsajd.
Doping | Përdorimi i lëndëve të ndaluara për të fituar në sport. | E përjashtuan nga gara për doping.
Alpinizëm | Ngjitja në male të larta me pajisje të posaçme. | Alpinizmi kërkon forcë dhe durim.
`) },
  { id: 'natyre', name: 'Nature & traditions', group: 'Family', on: true, words: list(`
Diell
Hënë
Yll
Shi
Borë
Breshër
Rrufe
Ylber
Mjegull
Erë
Mal
Det
Lumë
Liqen
Ujëvarë
Pyll
Shpellë
Vullkan
Tërmet
Shkretëtirë
Ishull
Valle
Plis
Dasmë
Nuse
Dhëndër
Kanagjegj
Bajram
Ramazan
Iftar
Krishtlindje
Viti i Ri
Flamur
Skënderbeu
Pavarësia
Nënë Tereza
Re
Stuhi
Tornado
Vapë
Akull
Dimër
Pranverë
Vjeshtë
Lindja e diellit
Perëndimi i diellit
Rërë
Valë
Oqean
Kodër
Shkëmb
Fushë
Gjethe
Trëndafil
Luledielli
Pemë
Kaktus
Kërpudhë
Zjarr
Tym
Pluhur
Planet
Galaktikë
Meteor
Jashtëtokësor
Tupan
Mysafir
Kurban
Synet
Ditëlindje
Varrim
Babadimri
Pashkë
Halloween
Dita e Flamurit
Diasporë
Shqiponja me duar
Vallja e Rugovës
Fall në filxhan
Syri i keq
Bakshish
Xhiro në qytet
Çifteli | Vegël muzikore popullore me dy tela. | Në dasmë i ranë çiftelisë deri vonë.
Xhubletë | Veshje e lashtë grash nga veriu, në formë kambane. | Xhubleta ruhet si pasuri kulturore.
Fustanellë | Fund i bardhë me shumë pala, pjesë e veshjes popullore të burrave. | Valltarët dolën me fustanella të bardha.
Besë | Fjala e dhënë, që mbahet me çdo kusht. | Ai dha besën dhe nuk e theu kurrë.
Kanun | Ligjet e vjetra zakonore të malësisë. | Në kanun, mysafiri është i shenjtë.
Eklips | Kur Hëna zë Diellin, ose kur Hëna hyn në hijen e Tokës. | Gjatë eklipsit u errësua në mes të ditës.
Ortek | Masë e madhe bore që shkëputet dhe rrëzohet nga mali. | Orteku bllokoi rrugën e fshatit.
Odë | Dhoma ku burrat prisnin mysafirët dhe bisedonin. | Gjyshi tregonte histori në odë.
Pajë | Gjërat që nusja merr me vete kur martohet. | Nëna ia përgatiti pajën me vite.
`) },
  { id: 'nata', name: 'Nightlife & love', group: 'Friends', on: false, words: list(`
Takimi i parë
Puthje
Ish-partner
Xhelozi
Tradhti
Fejesë
Unazë
Divorc
Vjehrrë
Flirt
Tinder
Mesazh i fshirë
Bllokim në Instagram
Selfie
Diskotekë
Bartender
DJ
Birrë
Raki
Tekila
Verë e kuqe
Koktej
Karaoke
Nargjile
Cigare
Vape
Taksi pas mesnate
Beqar
Parfum
Taka të larta
Festë beqarie
Muaji i mjaltit
Shën Valentini
Zemër e thyer
Thashetheme
Tatuazh
Security
Hangover
Afterparty
Dashuri me shikim të parë
Lidhje në distancë
Crush
Like
Story
DM
Screenshot
Seen
Unfollow
Profil fals
Dashnore
Buqetë me lule
Përqafim
Propozim
Martesë
Byzylyk
Darkë romantike
Viski
Vodka
Xhin
Shampanjë
Aperol Spritz
Mojito
Jägermeister
I dehur
Festë shtëpie
Festë në plazh
Sunny Hill Festival
Radhë te dera
Listë VIP
Separe
Faturë
Kërcim
Minifund
Buzëkuq
Fjalëkalim
Grindje
Pajtim
Sekret
Gënjeshtër
Truth or Dare
Vjehërr
Kunatë
Ish-i i shoqes
Afrodiziak | Ushqim ose pije që besohet se ndez dëshirën. | Thonë se gocat e detit janë afrodiziak.
Ghosting | Kur dikush papritur nuk të shkruan më, pa asnjë shpjegim. | Dolëm tri herë, pastaj më bëri ghosting.
Red flag | Shenjë paralajmëruese se dikush nuk është për ty. | Nëse ta kontrollon telefonin, është red flag.
Friend zone | Kur ti do dashuri, por tjetri të sheh vetëm si shok ose shoqe. | I bleu lule çdo javë, por mbeti në friend zone.
Situationship | Më shumë se miqësi, por askush nuk e quan lidhje. | Gjashtë muaj bashkë dhe ende situationship.
Catfish | Dikush që në internet hiqet si person tjetër. | Fotot ishin të një modeleje: ishte catfish.
`) },
  { id: 'filma', name: 'Movies & music', group: 'Friends', on: false, words: list(`
Titanik
Harry Potter
Batman
Spider-Man
Joker
Barbie
Avatar
Shrek
Frozen
James Bond
Fast and Furious
Tom dhe Xherri
Mister Bin
Squid Game
La Casa de Papel
Game of Thrones
Netflix
Big Brother
YouTube
TikTok
Spotify
Dua Lipa
Rita Ora
Bebe Rexha
Era Istrefi
Noizy
Capital T
Eurovision
Rep
Kitarë
Piano
Violinë
Daulle
Mikrofon
Koncert
Kufje
Regjisor
Film horror
Telenovelë
Komedi
Film vizatimor
Oskar
Avengers
Superman
Iron Man
Hulk
Star Wars
Matrix
The Godfather
Scarface
Rocky
Terminator
Jurassic Park
King Kong
Home Alone
Lion King
Toy Story
Minions
SpongeBob
Mickey Mouse
Pokémon
Peaky Blinders
Breaking Bad
Friends
Prison Break
Wednesday
Kurtlar Vadisi
Stupcat
Michael Jackson
Eminem
Drake
Rihanna
Beyoncé
Shakira
Taylor Swift
Justin Bieber
Adele
Ed Sheeran
Ledri Vula
Dhurata Dora
Elvana Gjata
Adelina Ismajli
Sabri Fejzullahu
Dafina Zeqiri
Mozzik
MC Kresha
Yll Limani
Trailer
Autograf
Instagram
Snapchat
Saksofon
Skenar | Teksti i filmit, me bisedat dhe veprimet e personazheve. | Aktorët e mësuan skenarin përmendësh.
Kaskador | Person që bën skenat e rrezikshme në vend të aktorit. | Nga ballkoni u hodh kaskadori, jo aktori.
Refren | Pjesa e këngës që përsëritet. | Refrenin e dinte e gjithë salla.
`) },
  { id: 'rralla', name: 'Hard words', group: 'Challenge', on: true, words: list(`
Nostalgji | Malli për diçka të bukur që ka kaluar. | Kur dëgjoj këtë këngë, më kap nostalgjia.
Hipokrizi | Kur dikush thotë një gjë, por bën të kundërtën. | Flet për ndershmëri dhe gënjen: kjo është hipokrizi.
Ironi | Kur thua të kundërtën e asaj që mendon, me shaka ose tallje. | “Sa herët erdhe!” i tha me ironi, kur u vonua dy orë.
Sarkazëm | Tallje e hidhur dhe therëse. | Përgjigjja e saj ishte plot sarkazëm.
Empati | Aftësia për të kuptuar dhe ndier atë që ndien tjetri. | Mjekja foli me shumë empati.
Paradoks | Diçka që duket e pamundur ose kundër vetes, por mund të jetë e vërtetë. | Sa më shumë mëson, aq më pak di: ky është një paradoks.
Utopi | Botë e përsosur që ekziston vetëm në ëndërr. | Një vend pa asnjë problem është utopi.
Anarki | Gjendje pa rregull dhe pa pushtet. | Kur doli mësuesja, në klasë u bë anarki.
Burokraci | Shumë letra, vula dhe rregulla për një punë të thjeshtë. | Për një vërtetim prita tri javë nga burokracia.
Propagandë | Përhapje mesazhesh për t'i bërë njerëzit të mendojnë si do ti. | Gazeta ishte mbushur me propagandë.
Manipulim | Kur dikë e shtyn me dredhi të bëjë atë që do ti. | Loti i tij ishte thjesht manipulim.
Kompromis | Marrëveshje ku secila palë lëshon pak. | Bëmë një kompromis: sot film, nesër futboll.
Dilemë | Zgjedhje e vështirë mes dy mundësive. | Ishte në dilemë: të rrinte apo të ikte.
Intuitë | Kur e ndien diçka pa e menduar gjatë. | Intuita më tha të mos hyja në atë rrugë.
Karizmë | Forca për t'i tërhequr dhe për t'i bindur njerëzit. | Ai nuk flet shumë, por ka karizmë.
Melankoli | Trishtim i qetë që zgjat, shpesh pa një arsye të qartë. | Shiu i vjeshtës më sjell melankoli.
Eufori | Gëzim shumë i madh, gati i çmendur. | Pas golit, stadiumi ra në eufori.
Apati | Kur nuk të intereson më asgjë. | Pas humbjes ra në apati dhe nuk dilte më.
Narcisizëm | Dashuri e tepruar për veten. | Pesëdhjetë foto të vetes në ditë janë narcisizëm.
Altruizëm | Kur ndihmon të tjerët pa pritur asgjë në këmbim. | Nga altruizmi ia dha veshkën vëllait.
Skepticizëm | Prirja për të dyshuar derisa të shohësh prova. | Premtimet e tij i dëgjuam me skepticizëm.
Fanatizëm | Besim i verbër që nuk pranon asnjë mendim tjetër. | Fanatizmi e prishi miqësinë e tyre.
Perfeksionizëm | Kur nuk je kurrë i kënaqur nëse diçka s'është pa asnjë gabim. | Nga perfeksionizmi e rishkroi letrën dhjetë herë.
Metaforë | Kur një gjë e quan me emrin e një tjetre, sepse i ngjan. | “Ti je dielli im” është metaforë.
Eufemizëm | Fjalë e butë në vend të një fjale të ashpër. | “Ndërroi jetë” është eufemizëm për “vdiq”.
Satirë | Humor që tall gabimet e njerëzve ose të politikës. | Emisioni bënte satirë me politikanët.
Plagjiaturë | Kur kopjon punën e dikujt dhe e paraqet si tënden. | Studentin e ndëshkuan për plagjiaturë.
Monopol | Kur vetëm një shitës e ka gjithë tregun. | Pa konkurrencë, kompania kishte monopol.
Inflacion | Kur çmimet rriten dhe paraja vlen më pak. | Nga inflacioni, buka kushton sa dyfishi.
Filantrop | Njeri i pasur që jep para për të ndihmuar të tjerët. | Një filantrop pagoi shkollën e re.
Hierarki | Renditje sipas pushtetit: kush është mbi kë. | Në ushtri hierarkia është e qartë.
Nepotizëm | Kur njerëzit me pushtet punësojnë të afërmit e tyre. | Drejtori mori në punë tre kushërinj: nepotizëm i pastër.
Ultimatum | Kërkesa e fundit, me kërcënim nëse nuk plotësohet. | I dha një ultimatum: ose unë, ose cigaret.
Sabotim | Prishje me qëllim e një pune. | Makina nuk u prish vetë, ishte sabotim.
Alibi | Prova se ishe diku tjetër kur ndodhi krimi. | Kishte alibi: ishte në dasmë me dyqind veta.
Amnezi | Humbje e kujtesës. | Pas aksidentit pati amnezi dhe s'njihte njeri.
Iluzion | Diçka që duket e vërtetë, por nuk është. | Magjistari krijoi iluzionin se fluturonte.
Halucinacion | Kur sheh ose dëgjon diçka që nuk ekziston. | Nga temperatura e lartë kishte halucinacione.
Labirint | Vend me shumë rrugica, ku humbet lehtë. | Pazari i vjetër është si një labirint.
Enigmë | Diçka e fshehtë që është vështirë ta zgjidhësh. | Zhdukja e tij mbetet enigmë.
Fobi | Frikë shumë e fortë nga diçka e caktuar. | Nuk hipën në avion, ka fobi.
Placebo | Ilaç pa asnjë lëndë shëruese, që ndihmon sepse beson tek ai. | Hapja ishte placebo, por dhimbja i kaloi.
Karma | Besimi se e mira dhe e keqja që bën të kthehen. | E mashtroi shokun, pastaj e mashtruan atë: karma.
Tabu | Temë për të cilën njerëzit nuk guxojnë të flasin. | Në familjen tonë paraja ishte temë tabu.
Stereotip | Mendim i gatshëm dhe i thjeshtuar për një grup njerëzish. | “Të gjithë gjermanët janë të saktë” është stereotip.
Ego | Mendimi i tepërt se sa i rëndësishëm je. | Nuk kërkoi falje, nuk ia lejoi egoja.
Kaos | Rrëmujë e madhe, ku asgjë nuk ka rend. | Kur iku drita, në festë u bë kaos.
Paranojë | Frikë pa arsye se të tjerët duan të të bëjnë keq. | Kontrollon derën dhjetë herë, nga paranoja.
Obsesion | Kur nuk e heq dot nga mendja një gjë ose një person. | Futbolli për të është obsesion.
Traumë | Plagë në shpirt ose në trup nga një ngjarje e rëndë. | Aksidenti i la një traumë të madhe.
Adrenalinë | Lënda që trupi lëshon në rrezik dhe të bën më të fortë. | Kur u hodh me parashutë, e mbushi adrenalina.
Instinkt | Diçka që e bën pa menduar dhe pa e mësuar. | Nëna e mbrojti fëmijën me instinkt.
Refleks | Lëvizje e shpejtë e trupit, pa e menduar. | Portieri e ndali topin me një refleks të mirë.
Impuls | Dëshirë e çastit që të shtyn të veprosh pa menduar. | E bleu veturën nga një impuls.
Bojkot | Kur refuzon të blesh ose të marrësh pjesë, në shenjë proteste. | Studentët bënë bojkot të mësimit.
Embargo | Ndalim i tregtisë me një shtet. | Nga embargoja nuk hynte asnjë mall.
Korrupsion | Kur dikush me pushtet merr para për të bërë padrejtësi. | Ministri u arrestua për korrupsion.
Skandal | Ngjarje e turpshme që e merr vesh gjithë bota. | Fotot u bënë skandal brenda natës.
Demagogji | Premtime të bukura e të rreme për të fituar popullin. | Fjalimi para zgjedhjeve ishte demagogji.
Diktaturë | Kur një njeri i vetëm sundon dhe askush s'guxon të flasë. | Në diktaturë, fjala e lirë dënohej.
Referendum | Votim ku populli vendos vetë me po ose jo. | Pavarësinë e vendosën me referendum.
Koalicion | Kur disa parti bashkohen për të qeverisur. | Asnjëra s'fitoi vetë, prandaj bënë koalicion.
Veto | E drejta për ta ndaluar një vendim me një “jo” të vetme. | Mami vuri veto: nuk ka qen në shtëpi.
Amnisti | Falje e dënimit nga shteti. | Me amnisti dolën nga burgu qindra veta.
Azil | Mbrojtje që një shtet i jep dikujt që ikën nga vendi i vet. | Familja kërkoi azil në Gjermani.
Integritet | Kur mbetesh i ndershëm edhe kur askush nuk të sheh. | Ktheu portofolin me para: ka integritet.
Reputacion | Çfarë mendojnë njerëzit për ty. | Një gënjeshtër ia prishi reputacionin.
Privilegj | E drejtë e veçantë që nuk e kanë të gjithë. | Të kesh kohë të lirë është privilegj.
Diskriminim | Kur dikë e trajtojnë më keq për shkak se kush është. | S'e morën në punë nga mosha: diskriminim.
Tolerancë | Kur i pranon të tjerët, edhe kur janë ndryshe nga ti. | Fqinjët jetojnë me tolerancë.
Solidaritet | Kur njerëzit bashkohen për të ndihmuar njëri-tjetrin. | Pas tërmetit u pa solidaritet i madh.
Konsensus | Kur të gjithë bien dakord. | Për pushimet nuk arritëm konsensus.
Kontrast | Dallim i fortë mes dy gjërave. | E zeza dhe e bardha bëjnë kontrast.
Simetri | Kur dy anët janë krejt njësoj. | Krahët e fluturës kanë simetri.
Absurd | Diçka pa asnjë logjikë. | Të paguash për ajër është absurde.
Banal | Shumë i zakonshëm dhe pa vlerë. | Filmi kishte një fund banal.
Autentik | I vërtetë, jo kopje. | Kjo është pica autentike nga Napoli.
Abstrakt | Diçka që nuk e prek ose nuk e sheh qartë, vetëm e mendon. | Pikturë abstrakte: askush s'e di çfarë është.
Hipotezë | Supozim që duhet provuar. | Kjo është vetëm një hipotezë, jo provë.
Improvizim | Kur bën diçka në çast, pa u përgatitur. | E harroi fjalimin dhe bëri improvizim.
Kamuflazh | Mënyrë për t'u fshehur duke u bërë si vendi përreth. | Ushtari nuk dukej nga kamuflazhi.
Mirazh | Pamje e rreme në nxehtësi, si ujë në shkretëtirë. | Menduan se panë liqen, por ishte mirazh.
Fenomen | Diçka e rrallë ose e veçantë që i habit njerëzit. | Ky lojtar është fenomen.
Algoritëm | Hapat që ndjek kompjuteri për të vendosur diçka. | Algoritmi i TikTok-ut e di çfarë më pëlqen.
Karantinë | Mbyllje e të sëmurëve që të mos përhapet sëmundja. | Në vitin 2020 ishim të gjithë në karantinë.
Imunitet | Mbrojtja e trupit nga sëmundjet. | Limoni e forcon imunitetin, thotë gjyshja.
Epidemi | Kur një sëmundje përhapet shpejt te shumë njerëz. | Shkollat u mbyllën nga epidemia e gripit.
Hipotekë | Kur e lë shtëpinë si garanci për një kredi. | Banka mori shtëpinë që ishte në hipotekë.
Falimentim | Kur një firmë mbetet pa para dhe mbyllet. | Dyqani shkoi në falimentim.
Retorikë | Arti i të folurit bukur për t'i bindur njerëzit. | Avokati fitoi me retorikë, jo me prova.
Konspiracion | Plan i fshehtë i disa njerëzve kundër dikujt. | Ai beson se çdo gjë është konspiracion.
Déjà vu | Ndjenja se këtë çast e ke jetuar më parë. | Hyra në atë shtëpi dhe pata déjà vu.
Spontan | Që ndodh vetë, pa plan. | Udhëtimi ishte krejt spontan.
Introvert | Njeri i mbyllur që mbushet me energji kur rri vetëm. | Është introvert, festat e lodhin.
`) },
];
