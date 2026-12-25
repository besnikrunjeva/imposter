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
Çifteli | Vegël muzikore popullore me dy tela. | Në dasmë i ranë çiftelisë deri vonë.
Xhubletë | Veshje e lashtë grash nga veriu, në formë kambane. | Xhubleta ruhet si pasuri kulturore.
Fustanellë | Fund i bardhë me shumë pala, pjesë e veshjes popullore të burrave. | Valltarët dolën me fustanella të bardha.
Besë | Fjala e dhënë, që mbahet me çdo kusht. | Ai dha besën dhe nuk e theu kurrë.
Kanun | Ligjet e vjetra zakonore të malësisë. | Në kanun, mysafiri është i shenjtë.
Eklips | Kur Hëna zë Diellin, ose kur Hëna hyn në hijen e Tokës. | Gjatë eklipsit u errësua në mes të ditës.
Ortek | Masë e madhe bore që shkëputet dhe rrëzohet nga mali. | Orteku bllokoi rrugën e fshatit.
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
Afrodiziak | Ushqim ose pije që besohet se ndez dëshirën. | Thonë se gocat e detit janë afrodiziak.
Ghosting | Kur dikush papritur nuk të shkruan më, pa asnjë shpjegim. | Dolëm tri herë, pastaj më bëri ghosting.
Red flag | Shenjë paralajmëruese se dikush nuk është për ty. | Nëse ta kontrollon telefonin, është red flag.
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
`) },
];
