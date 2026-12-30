/* Every country and the sky: code|main airport|story */
const LAND=Object.fromEntries(`
IN|Delhi, Indira Gandhi (DEL)|The third-largest home market in the world, with some 1,900 aircraft on order. The first official air mail on Earth flew here in 1911, and in 2025 the MiG-21 left after 62 years. Navi Mumbai and Noida have opened second airports for the two great cities.
PK|Karachi, Jinnah (KHI)|Karachi was once the crossroads between Europe and the East. PIA, sold at the end of 2025, helped Emirates to its feet.
BD|Dhaka, Hazrat Shahjalal (DAC)|Air travel lives from millions of workers in the Gulf. A new terminal at Dhaka should double its room.
LK|Colombo, Bandaranaike (CMB)|Half the national fleet burned in one night of 2001. The second airport, Mattala, was called the emptiest in the world and stores rice.
NP|Kathmandu, Tribhuvan (KTM)|Mountains, clouds and short strips make it one of the hardest places to fly. Lukla's runway is 527 metres long and climbs uphill to a wall.
BT|Paro (PBH)|A valley among peaks of 5,500 metres. Only a small number of pilots may land, by day and by eye.
MV|Malé, Velana (MLE)|The largest seaplane fleet in the world, with barefoot pilots, on twelve hundred islands.
AF|Kabul (KBL)|In August 2021 the world watched people run beside a C-17. Kam Air and Ariana still fly.
CN|Beijing Capital (PEK), Shanghai Pudong (PVG), Guangzhou (CAN)|The second-largest market, and on its way to first. It has built an airport a month in some years, and wants its own airliners too.
TW|Taipei Taoyuan (TPE)|Two strong airlines, a fashionable third, and home of chips that fly as freight.
JP|Tokyo Haneda (HND)|Haneda is the third-busiest airport in the world. Jumbos with 500 seats once flew here for half an hour at a time.
KR|Seoul Incheon (ICN)|Seoul to Jeju is the busiest air route on Earth, with a take-off every few minutes. At the end of 2026 two old rivals become one.
KP|Pyongyang, Sunan (FNJ)|Soviet jets kept bright, and very few passengers.
MN|Ulaanbaatar, Chinggis Khaan (UBN)|Horsemen, wide steppe, and MIAT, which rents a handful of Boeings.
KZ|Almaty (ALA)|The ninth-largest country needs wings. Air Astana is the best run in the region.
UZ|Tashkent (TAS)|Il-76 freighters were built here until the 2010s.
KG|Bishkek, Manas (FRU)|All its airlines are banned from Europe, though some fly well.
TJ|Dushanbe (DYU)|Somon Air links the Pamirs with Russia, where a million Tajiks work.
TM|Ashgabat (ASB)|A white airport in the shape of a falcon, and nearly nobody in it.
ID|Jakarta, Soekarno-Hatta (CGK)|Seventeen thousand islands: here a plane is a bus. IPTN once built its own N-250, until the crisis of 1998.
PH|Manila, Ninoy Aquino (MNL)|The oldest airline name in Asia, and an airport that everybody has waited in.
VN|Ho Chi Minh City, Tan Son Nhat (SGN)|Growth of a tiger. The huge new Long Thanh airport is opening near Saigon.
TH|Bangkok, Suvarnabhumi (BKK)|A hub of holidays, with Thai Airways back from bankruptcy.
MY|Kuala Lumpur (KUL)|Home of AirAsia, and of a wound called MH370.
SG|Changi (SIN)|An airport with a waterfall, a butterfly garden and a cinema. A country without home flights whose airline is one of the greatest.
MM|Yangon (RGN)|Old airlines, war, and a second-hand fleet.
KH|Phnom Penh, Techo (KTI)|A vast new airport opened in 2025 for a small national airline.
LA|Vientiane, Wattay (VTE)|Chinese-built C909 jets arrived in 2025. In the 1960s the most secret airline in the world, Air America, flew here.
BN|Bandar Seri Begawan (BWN)|The Sultan has flown his own 747, with a gold washbasin.
TL|Dili (DIL)|One runway beside the sea and flights to Bali and Darwin.
TR|Istanbul (IST)|Half the world lies within five hours. The first woman to fly a fighter, Sabiha Gökçen, was Turkish. Its own fighter, KAAN, flew in 2024.
IR|Tehran, Imam Khomeini (IKA)|Sanctions made it a living museum: the last passenger 727s and 707s flew here. War closed its sky in 2026.
IQ|Baghdad (BGW)|Abbas ibn Firnas has a statue at Baghdad airport. Iraqi Airways grows again.
SY|Damascus (DAM)|Flights to the world came back in 2025, after fourteen years of war.
LB|Beirut, Rafic Hariri (BEY)|A runway in the sea, and an airline that lands between air strikes.
JO|Amman, Queen Alia (AMM)|A flying king started it.
IL|Tel Aviv, Ben Gurion (TLV)|IAI turns old 777s into freighters. No airport on Earth looks at passengers more closely.
PS|None working|Gaza's airport opened in 1998 with a plane from Morocco, and was destroyed by 2002.
SA|Jeddah (JED), Riyadh (RUH)|The Hajj is the largest yearly movement of people by air. Riyadh Air is the newest national airline of size.
AE|Dubai (DXB)|A country of eleven million with two giant airlines. In 2026 war closed the sky for weeks. The next airport, at Al Maktoum, is meant for 260 million.
QA|Doha, Hamad (DOH)|In 2017 its neighbours closed the sky. It bought more planes.
KW|Kuwait (KWI)|Jazeera Airways was the first private airline of the Gulf.
BH|Bahrain (BAH)|The first Concorde with paying passengers landed here on 21 January 1976.
OM|Muscat (MCT)|A fine airline getting smaller on purpose.
YE|Aden (ADE)|Yemenia is one of the oldest in Arabia. Israeli bombs destroyed most of its jets at Sanaa in 2025.
AM|Yerevan, Zvartnots (EVN)|Artem Mikoyan, the Mi in MiG, was born in an Armenian village.
AZ|Baku, Heydar Aliyev (GYD)|A carpet-shaped tail and a freight airline, Silk Way, with jumbos.
GE|Tbilisi (TBS)|The Su-25 was built here in Soviet days.
CY|Larnaca (LCA)|The old airport of Nicosia has stood empty in the UN zone since 1974, with a jet rotting on it.
GB|London Heathrow (LHR)|George Cayley, Whittle, the Comet, the Spitfire, half of Concorde. Heathrow is Europe's busiest airport, and still has only two runways.
IE|Dublin (DUB)|A small island that owns, on paper, more than half of all rented airliners, and is home to Ryanair. Shannon invented duty-free.
FR|Paris Charles de Gaulle (CDG)|Balloons, Blériot, the Caravelle, Airbus. Toulouse is the capital of airliners.
DE|Frankfurt (FRA)|Lilienthal, Zeppelin, Junkers, the first jet. Hamburg builds more A320s than any place on Earth.
NL|Amsterdam Schiphol (AMS)|The oldest airline, the lost Fokker, and an airport four metres below the sea.
BE|Brussels (BRU)|Sabena left a hole. Liège is a city of night freight.
LU|Luxembourg (LUX)|A tiny state with one of the largest freight airlines.
CH|Zürich (ZRH)|Swissair's fall still hurts. Pilatus builds aircraft beneath the Alps.
LI|None|No airport and no airline. A heliport at Balzers looks after both.
AT|Vienna (VIE)|Niki Lauda founded three airlines between car races.
IT|Rome Fiumicino (FCO)|Leonardo dreamed here. Alitalia died in 2021 and ITA rose the next morning.
SM|None|A small flying club has its own strip and its own code, T7, which many private jets borrow.
VA|None|One heliport in the garden. The Pope flies with Italy's airline and returns with one of the host country.
MT|Malta, Luqa (MLA)|Three biplanes called Faith, Hope and Charity guarded it in 1940. Air Malta became KM Malta in 2024.
ES|Madrid-Barajas (MAD)|Tourism on wings: more than 90 million visitors a year. Seville builds the A400M.
AD|None|High in the Pyrenees, it borrows a small airport in Spain.
MC|None|Seven minutes by helicopter to Nice.
PT|Lisbon (LIS)|Two Portuguese naval officers crossed the South Atlantic in 1922 with a new kind of sextant. TAP is for sale.
SE|Stockholm Arlanda (ARN)|It builds fighters that land on roads.
NO|Oslo Gardermoen (OSL)|Per head Norwegians fly more inside their country than almost anyone, and they want to do it on batteries.
DK|Copenhagen Kastrup (CPH)|Jacob Ellehammer hopped 42 metres in September 1906, before Santos-Dumont.
FI|Helsinki (HEL)|The longest detour since Russia closed: four more hours to Tokyo.
IS|Keflavík (KEF)|Half the traffic is people who only change planes. Control over 5.4 million square kilometres of ocean sits here.
EE|Tallinn (TLL)|Cosy: the airport has books to borrow and take on board.
LV|Riga (RIX)|airBaltic is a tenth of everything the state worries about. A court in New York holds its future.
LT|Vilnius (VNO)|Avia Solutions rents more aircraft with crews than anyone in the world.
PL|Warsaw Chopin (WAW)|Its pilots of 303 Squadron were among the best in the Battle of Britain. A giant new airport is planned between Warsaw and Łódź.
CZ|Prague, Václav Havel (PRG)|Aero trained the pilots of the East with the L-39. Czech Airlines, from 1923, stopped flying under its own code in 2024.
SK|Bratislava (BTS)|Štefan Banič built a parachute like an umbrella in 1913. In November 2026 AirExplore stopped.
HU|Budapest, Ferenc Liszt (BUD)|Malév gone, Wizz grown.
RO|Bucharest Otopeni (OTP)|Henri Coandă claimed the first jet in 1910, and Traian Vuia rolled and flew in Paris in March 1906. In 2026 two of its airlines stopped.
BG|Sofia (SOF)|First to drop a bomb made for aircraft, in 1912.
GR|Athens (ATH)|Icarus fell here. Three hundred islands keep small planes busy.
RS|Belgrade, Nikola Tesla (BEG)|Half of Yugoslavia's fine airline is still inside Air Serbia.
HR|Zagreb, Franjo Tuđman (ZAG)|Slavoljub Penkala flew in 1910; he also invented a pen.
SI|Ljubljana, Jože Pučnik (LJU)|No airline of its own, and the first certified electric aircraft.
BA|Sarajevo (SJJ)|The tunnel under its runway kept a city alive from 1993 to 1995. The airlift lasted longer than Berlin's.
ME|Podgorica (TGD)|Air Montenegro has a handful of Embraers. Tivat's approach goes between mountains and sea.
MK|Skopje (SKP)|Lives from Wizz Air.
AL|Tirana, Mother Teresa (TIA)|The fastest-growing airport in Europe after the pandemic.
XK|Pristina, Adem Jashari (PRN)|No airline of its own, a large diaspora, and full planes at Christmas and in August.
RU|Moscow Sheremetyevo (SVO)|Eleven time zones. Tupolev, Ilyushin, Sukhoi, MiG, Mil. Since 2022 cut off from Boeing and Airbus, it keeps some 700 western jets alive with parts from others.
UA|Kyiv Boryspil (KBP)|Home of the largest aircraft ever built. No airliner has flown here since 24 February 2022.
BY|Minsk (MSQ)|In 2021 it forced down a Ryanair jet to arrest one passenger, and Europe shut its sky to it.
MD|Chișinău (RMO)|War next door closes its sky for hours at a time.
EG|Cairo (CAI)|First airline of Africa and the Arab world. A wooden bird from a tomb at Saqqara makes people dream.
LY|Tripoli, Mitiga (MJI)|The first bomb from an aircraft fell here in 1911. Its main airport burned in 2014.
TN|Tunis-Carthage (TUN)|Makes parts for Airbus. Its airline is ill.
DZ|Algiers, Houari Boumediene (ALG)|A country so large that the desert is crossed by jet.
MA|Casablanca, Mohammed V (CMN)|Every Boeing and Airbus has Moroccan parts. A plan for 200 jets by 2037.
SD|Port Sudan (PZU)|Khartoum's airport was a battlefield from April 2023, with airliners burning on it.
MR|Nouakchott (NKC)|Stop of the mail pilots; Saint-Exupéry wrote of its nomads.
ML|Bamako (BKO)|The first African flight of the A400M in war ended here in 2013.
BF|Ouagadougou (OUA)|Air Burkina, small and stubborn.
NE|Niamey (NIM)|A tree in the Ténéré and a memorial to flight UTA 772 made of black stones in the shape of a DC-10 lie in its desert.
SN|Dakar, Blaise Diagne (DSS)|From here Jean Mermoz flew the mail to Brazil in 1930.
GM|Banjul (BJL)|Its long runway was made ready for the Space Shuttle in trouble.
GW|Bissau (OXB)|Lisbon is the only long line out.
GN|Conakry (CKY)|Two boys, Yaguine and Fodé, froze in a wheel well in 1999 with a letter to Europe's leaders.
SL|Freetown (FNA)|You reach the airport by boat.
LR|Monrovia, Roberts (ROB)|Built by Pan Am for the war, once a stop to Johannesburg.
CI|Abidjan, Félix Houphouët-Boigny (ABJ)|Seat of the lost Air Afrique. Air Côte d'Ivoire has its first A330neo.
GH|Accra, Kotoka (ACC)|Aircraft are part of its story of freedom: Nkrumah wanted a black star in the sky.
TG|Lomé (LFW)|Small country, busy hub: ASKY, with Ethiopian's help.
BJ|Cotonou (COO)|An overloaded 727 hit a hut at the end of the runway on Christmas Day 2003.
NG|Lagos, Murtala Muhammed (LOS)|Two hundred million people and tickets sold in naira that airlines cannot take home. Air Peace broke the price to London.
CM|Douala (DLA)|Camair-Co has been reborn several times.
TD|N'Djamena (NDJ)|A desert crossroads of armies and aid.
CF|Bangui (BGF)|Diamonds and rebels, and few scheduled flights.
GQ|Malabo (SSG)|Rich in oil, with a Boeing for the president.
GA|Libreville (LBV)|Its new government bought back an airline in 2024.
CG|Brazzaville (BZV)|Across the river from Kinshasa: the two closest capitals, and the flight lasts five minutes.
CD|Kinshasa, N'djili (FIH)|Few roads and many old aircraft. All its airlines are banned from Europe. A new one, Air Congo, flies with Ethiopian.
AO|Luanda, António Agostinho Neto (NBJ)|A vast new airport, and the black antelope on the tail.
SS|Juba (JUB)|The youngest country began with a runway and tents of aid.
ET|Addis Ababa, Bole (ADD)|The most successful airline in Africa belongs to the state and is left in peace to work.
ER|Asmara (ASM)|A Fiat building there looks like an aircraft about to take off, all in concrete, from 1938.
DJ|Djibouti (JIB)|Five armies share its runway.
SO|Mogadishu, Aden Adde (MGQ)|A Turkish airline came back in 2012, first of the large ones.
KE|Nairobi, Jomo Kenyatta (NBO)|Roses fly out by night. Karen Blixen and Beryl Markham flew here. Wilson Airport is among the busiest for small planes in Africa.
UG|Entebbe (EBB)|Four Hercules landed here on 4 July 1976 and freed 102 hostages.
TZ|Dar es Salaam (DAR)|From Kilimanjaro to Zanzibar, small planes full of cameras.
RW|Kigali (KGL)|Drones have carried blood to hospitals since 2016, the first network of its kind.
BI|Bujumbura (BJM)|By the lake, without an airline for years.
ZM|Lusaka, Kenneth Kaunda (LUN)|Livingstone is the door to the Falls, seen best from a microlight.
MW|Lilongwe (LLW)|Malawian, half owned by Ethiopian.
MZ|Maputo (MPM)|Its president Samora Machel died in a Tu-134 in 1986, and the cause is disputed still.
ZW|Harare, Robert Mugabe (HRE)|One tired 767 carried the flag for years.
BW|Gaborone, Seretse Khama (GBE)|Maun is a taxi rank of Cessnas for the Okavango.
NA|Windhoek, Hosea Kutako (WDH)|Glider pilots come from the world over for its hot air, and set records over the Kalahari.
ZA|Johannesburg, O. R. Tambo (JNB)|The busiest airport of Africa, and the grave of many airlines.
LS|Maseru (MSU)|Matekane's strip ends at a 600 metre cliff. You fall, and then you fly.
SZ|Manzini, King Mswati III (SHO)|One airline with two small Embraers.
MG|Antananarivo, Ivato (TNR)|Roads fail in the rain, so towns wait for a Twin Otter.
MU|Port Louis, Ramgoolam (MRU)|A red-tailed bird in the ocean.
SC|Mahé (SEZ)|An airport opened by the Queen in 1972 changed the islands for ever.
KM|Moroni (HAH)|A hijacked Ethiopian 767 came down beside its beach in 1996, before the eyes of honeymooners.
CV|Sal, Amílcar Cabral (SID)|In the years of apartheid South African jets could rest only here.
ST|São Tomé (TMS)|Old Constellations of the Biafra airlift stand there; one is a restaurant.
US|Atlanta (ATL), Dallas (DFW), Denver (DEN), Chicago (ORD)|Where it began. Some 45,000 flights a day, and Boeing, Lockheed, Cessna and the largest airlines there are. In 2026 it lost Spirit in a night.
CA|Toronto Pearson (YYZ)|Bush pilots, the Avro Arrow that a government cut to pieces in 1959, and the CSeries that became the A220. Gander took in 38 jets on 11 September 2001.
MX|Mexico City, Benito Juárez (MEX)|Mexicana, from 1921, was one of the oldest airlines in the world. The city has an army-run second airport that few want to use.
GT|Guatemala City, La Aurora (GUA)|A short runway between ravines.
BZ|Belize City, Goldson (BZE)|Tropic Air's Caravans hop to the cays.
SV|San Salvador, Romero (SAL)|TACA, from 1931, became half of Avianca.
HN|Comayagua, Palmerola (XPL)|Pilots dreaded the old one, Toncontín, among hills in the middle of the capital.
NI|Managua, Sandino (MGA)|Planes full of migrants for America landed here in 2023.
CR|San José, Juan Santamaría (SJO)|Runs to the forest and the beach by small plane. Its own Franklin Chang built engines for space.
PA|Panama City, Tocumen (PTY)|The hub of the Americas.
CU|Havana, José Martí (HAV)|Soviet jets and Miami, 45 minutes and a world away.
DO|Punta Cana (PUJ)|One of the first private international airports, thatched with palm leaves. Its own Arajet flies cheaply.
HT|Port-au-Prince, Toussaint Louverture (PAP)|Gangs shot at airliners in November 2024, and American airlines stayed away.
JM|Kingston, Norman Manley (KIN)|Air Jamaica served champagne, and lost a billion dollars.
BS|Nassau, Lynden Pindling (NAS)|Chalk's flying boats linked it with Miami for 86 years.
BB|Bridgetown, Grantley Adams (BGI)|Concorde came every winter. One of them lives here in a hall.
TT|Port of Spain, Piarco (POS)|BWIA, from 1940, was the best in the Caribbean.
LC|Vieux Fort, Hewanorra (UVF)|An American bomber field that became a door for honeymooners.
GD|St George's, Maurice Bishop (GND)|A runway built by Cubans was a reason for the American invasion of 1983.
VC|Argyle (SVD)|A river and a hill were moved for its new runway.
AG|St John's, V. C. Bird (ANU)|Home of LIAT, which joked with its letters: Leave Island Any Time.
DM|Marigot, Douglas-Charles (DOM)|A narrow valley, and a new airport for large jets in work.
KN|Basseterre, Bradshaw (SKB)|Seven miles of sea to Nevis.
BR|São Paulo Guarulhos (GRU)|Santos-Dumont's country, and the only one in the south with a great airliner maker. After New York no city has more helicopters than São Paulo.
AR|Buenos Aires, Ezeiza (EZE)|In 1947 Kurt Tank flew his Pulqui II jet for Perón. In 2026 flybondi stopped.
CL|Santiago, Arturo Merino Benítez (SCL)|LAN grew into the largest airline of the continent.
CO|Bogotá, El Dorado (BOG)|Mountains made it a pioneer: planes came before roads.
VE|Caracas, Maiquetía (CCS)|Concorde and jumbos once stood in line. Few foreign airlines were left before the American strikes of January 2026.
EC|Quito, Mariscal Sucre (UIO)|The old airport lay among houses at 2,800 metres.
PE|Lima, Jorge Chávez (LIM)|Named for the first man to fly the Alps, who died as he landed in 1910. A new terminal opened in 2025.
BO|Santa Cruz, Viru Viru (VVI)|El Alto near La Paz is the highest great airport, 4,061 metres; tyres must bear faster landings.
PY|Asunción, Silvio Pettirossi (ASU)|Named after an acrobat of the air. South American football lives next door.
UY|Montevideo, Carrasco (MVD)|A fine airport and hardly an airline. The survivors of the Andes in 1972 were from here.
GY|Georgetown, Cheddi Jagan (GEO)|Oil brought the jets. It bought two Dorniers made in India.
SR|Paramaribo, Zanderij (PBM)|Jungle strips, and a proud small airline to Amsterdam.
AU|Sydney, Kingsford Smith (SYD)|Doctors have flown to patients since 1928. Qantas has never lost a jet with passengers.
NZ|Auckland (AKL)|Richard Pearse, a farmer, may have hopped before the Wrights. Jean Batten flew alone from England in 1936, in eleven days.
PG|Port Moresby, Jacksons (POM)|There are more than 400 strips, some on ridges and shaped like a ski jump.
FJ|Nadi (NAN)|The tail wears bark-cloth patterns.
SB|Honiara, Henderson Field (HIR)|Men died in thousands for this runway in 1942.
VU|Port Vila, Bauerfield (VLI)|Air Vanuatu failed in 2024 and has half come back.
WS|Apia, Faleolo (APW)|One airline tried to weigh its passengers and charge by the kilo.
TO|Nukuʻalofa, Fuaʻamotu (TBU)|Its king loved an old DC-3.
KI|Tarawa, Bonriki (TRW)|Christmas Island has a runway for bombers and birds.
FM|Pohnpei (PNI)|The island hopper of United stops five times between Honolulu and Guam.
MH|Majuro, Amata Kabua (MAJ)|A road, a runway and a lagoon, all a few steps apart.
PW|Koror, Roman Tmetuchl (ROR)|Warplanes lie in clear water, and divers visit.
NR|Nauru (INU)|A republic of eleven thousand people with its own jets. The runway crosses the road.
TV|Funafuti (FUN)|When no plane is due, children play football on the runway.
`.trim().split('\n').map(l=>{const i=l.indexOf('|'),j=l.indexOf('|',i+1);return[l.slice(0,i),{a:l.slice(i+1,j),t:l.slice(j+1)}];}));
