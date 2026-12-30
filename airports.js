/* code|city|country|latitude|longitude */
const AP=Object.fromEntries(`DEL|Delhi|IN|28.57|77.10
BOM|Mumbai|IN|19.09|72.87
BLR|Bengaluru|IN|13.20|77.71
HYD|Hyderabad|IN|17.24|78.43
MAA|Chennai|IN|12.99|80.17
CCU|Kolkata|IN|22.65|88.45
COK|Kochi|IN|10.15|76.40
AMD|Ahmedabad|IN|23.07|72.63
GOI|Goa|IN|15.38|73.83
PNQ|Pune|IN|18.58|73.92
GAU|Guwahati|IN|26.11|91.59
SXR|Srinagar|IN|33.99|74.77
IXZ|Port Blair|IN|11.64|92.73
LHR|London|GB|51.47|-0.45
LGW|London Gatwick|GB|51.15|-0.19
STN|London Stansted|GB|51.89|0.24
LTN|London Luton|GB|51.87|-0.37
MAN|Manchester|GB|53.35|-2.28
EDI|Edinburgh|GB|55.95|-3.37
EXT|Exeter|GB|50.73|-3.41
DUB|Dublin|IE|53.42|-6.27
SNN|Shannon|IE|52.70|-8.92
CDG|Paris|FR|49.01|2.55
ORY|Paris Orly|FR|48.72|2.38
NCE|Nice|FR|43.66|7.22
TLS|Toulouse|FR|43.63|1.37
FRA|Frankfurt|DE|50.03|8.57
MUC|Munich|DE|48.35|11.79
BER|Berlin|DE|52.36|13.50
DUS|Düsseldorf|DE|51.29|6.77
HAM|Hamburg|DE|53.63|9.99
AMS|Amsterdam|NL|52.31|4.76
BRU|Brussels|BE|50.90|4.48
LUX|Luxembourg|LU|49.63|6.21
ZRH|Zürich|CH|47.46|8.55
GVA|Geneva|CH|46.24|6.11
VIE|Vienna|AT|48.11|16.57
MAD|Madrid|ES|40.47|-3.56
BCN|Barcelona|ES|41.30|2.08
PMI|Palma|ES|39.55|2.74
LIS|Lisbon|PT|38.77|-9.13
FCO|Rome|IT|41.80|12.24
MXP|Milan|IT|45.63|8.72
ATH|Athens|GR|37.94|23.94
CPH|Copenhagen|DK|55.62|12.66
ARN|Stockholm|SE|59.65|17.93
OSL|Oslo|NO|60.19|11.10
HEL|Helsinki|FI|60.32|24.96
KEF|Reykjavik|IS|63.99|-22.62
RIX|Riga|LV|56.92|23.97
TLL|Tallinn|EE|59.41|24.83
VNO|Vilnius|LT|54.63|25.29
WAW|Warsaw|PL|52.17|20.97
PRG|Prague|CZ|50.10|14.26
BTS|Bratislava|SK|48.17|17.21
BUD|Budapest|HU|47.44|19.26
OTP|Bucharest|RO|44.57|26.10
SOF|Sofia|BG|42.70|23.41
BEG|Belgrade|RS|44.82|20.31
ZAG|Zagreb|HR|45.74|16.07
LJU|Ljubljana|SI|46.22|14.46
SKP|Skopje|MK|41.96|21.62
TIA|Tirana|AL|41.41|19.72
SJJ|Sarajevo|BA|43.82|18.33
KBP|Kyiv|UA|50.34|30.89
MSQ|Minsk|BY|53.88|28.03
SVO|Moscow|RU|55.97|37.41
DME|Moscow Domodedovo|RU|55.41|37.91
LED|St Petersburg|RU|59.80|30.26
OVB|Novosibirsk|RU|55.01|82.65
VVO|Vladivostok|RU|43.40|132.15
IST|Istanbul|TR|41.26|28.74
SAW|Istanbul Sabiha|TR|40.90|29.31
AYT|Antalya|TR|36.90|30.79
LCA|Larnaca|CY|34.88|33.63
TLV|Tel Aviv|IL|32.01|34.89
AMM|Amman|JO|31.72|35.99
BEY|Beirut|LB|33.82|35.49
CAI|Cairo|EG|30.12|31.41
RUH|Riyadh|SA|24.96|46.70
JED|Jeddah|SA|21.68|39.16
DXB|Dubai|AE|25.25|55.36
AUH|Abu Dhabi|AE|24.43|54.65
SHJ|Sharjah|AE|25.33|55.52
DOH|Doha|QA|25.27|51.61
KWI|Kuwait|KW|29.23|47.97
BAH|Bahrain|BH|26.27|50.63
MCT|Muscat|OM|23.59|58.28
SAH|Sanaa|YE|15.48|44.22
BGW|Baghdad|IQ|33.26|44.23
IKA|Tehran|IR|35.42|51.15
KHI|Karachi|PK|24.91|67.16
LHE|Lahore|PK|31.52|74.40
ISB|Islamabad|PK|33.55|72.83
KBL|Kabul|AF|34.57|69.21
DAC|Dhaka|BD|23.84|90.40
CMB|Colombo|LK|7.18|79.88
MLE|Malé|MV|4.19|73.53
KTM|Kathmandu|NP|27.70|85.36
PBH|Paro|BT|27.40|89.42
TAS|Tashkent|UZ|41.26|69.28
ALA|Almaty|KZ|43.35|77.04
GYD|Baku|AZ|40.47|50.05
TBS|Tbilisi|GE|41.67|44.95
EVN|Yerevan|AM|40.15|44.40
PEK|Beijing|CN|40.08|116.58
PKX|Beijing Daxing|CN|39.51|116.41
PVG|Shanghai|CN|31.14|121.81
CAN|Guangzhou|CN|23.39|113.30
SZX|Shenzhen|CN|22.64|113.81
CTU|Chengdu|CN|30.31|104.44
XIY|Xi'an|CN|34.44|108.75
HAK|Haikou|CN|19.93|110.46
URC|Urumqi|CN|43.91|87.47
HKG|Hong Kong|CN|22.31|113.91
TPE|Taipei|TW|25.08|121.23
ICN|Seoul|KR|37.46|126.44
PUS|Busan|KR|35.18|128.94
FNJ|Pyongyang|KP|39.22|125.67
HND|Tokyo|JP|35.55|139.78
NRT|Tokyo Narita|JP|35.77|140.39
KIX|Osaka|JP|34.43|135.24
CTS|Sapporo|JP|42.78|141.69
OKA|Okinawa|JP|26.20|127.65
ULN|Ulaanbaatar|MN|47.65|106.82
MNL|Manila|PH|14.51|121.02
CEB|Cebu|PH|10.31|123.98
SGN|Ho Chi Minh City|VN|10.82|106.65
HAN|Hanoi|VN|21.22|105.81
BKK|Bangkok|TH|13.69|100.75
DMK|Bangkok Don Mueang|TH|13.91|100.61
HKT|Phuket|TH|8.11|98.32
KUL|Kuala Lumpur|MY|2.75|101.71
SIN|Singapore|SG|1.36|103.99
CGK|Jakarta|ID|-6.13|106.66
DPS|Bali|ID|-8.75|115.17
SUB|Surabaya|ID|-7.38|112.79
RGN|Yangon|MM|16.91|96.13
PNH|Phnom Penh|KH|11.55|104.84
VTE|Vientiane|LA|17.99|102.56
BWN|Bandar Seri Begawan|BN|4.94|114.93
SYD|Sydney|AU|-33.95|151.18
MEL|Melbourne|AU|-37.67|144.84
BNE|Brisbane|AU|-27.38|153.12
PER|Perth|AU|-31.94|115.97
ADL|Adelaide|AU|-34.95|138.53
AKL|Auckland|NZ|-37.01|174.79
CHC|Christchurch|NZ|-43.49|172.53
NAN|Nadi|FJ|-17.76|177.44
POM|Port Moresby|PG|-9.44|147.22
APW|Apia|WS|-13.83|-172.01
PPT|Tahiti|FR|-17.55|-149.61
NOU|Nouméa|FR|-22.01|166.21
JFK|New York|US|40.64|-73.78
EWR|Newark|US|40.69|-74.17
LGA|New York LaGuardia|US|40.78|-73.87
BOS|Boston|US|42.36|-71.01
IAD|Washington|US|38.95|-77.46
PHL|Philadelphia|US|39.87|-75.24
CLT|Charlotte|US|35.21|-80.94
ATL|Atlanta|US|33.64|-84.43
MIA|Miami|US|25.79|-80.29
FLL|Fort Lauderdale|US|26.07|-80.15
MCO|Orlando|US|28.43|-81.31
ORD|Chicago|US|41.98|-87.90
MDW|Chicago Midway|US|41.79|-87.75
DTW|Detroit|US|42.21|-83.35
CLE|Cleveland|US|41.41|-81.85
CVG|Cincinnati|US|39.05|-84.67
SDF|Louisville|US|38.17|-85.74
MEM|Memphis|US|35.04|-89.98
MSP|Minneapolis|US|44.88|-93.22
STL|St Louis|US|38.75|-90.37
MKE|Milwaukee|US|42.95|-87.90
MCI|Kansas City|US|39.30|-94.71
DFW|Dallas|US|32.90|-97.04
DAL|Dallas Love Field|US|32.85|-96.85
IAH|Houston|US|29.98|-95.34
DEN|Denver|US|39.86|-104.67
SLC|Salt Lake City|US|40.79|-111.98
PHX|Phoenix|US|33.43|-112.01
LAS|Las Vegas|US|36.08|-115.15
LAX|Los Angeles|US|33.94|-118.41
SAN|San Diego|US|32.73|-117.19
SFO|San Francisco|US|37.62|-122.38
SEA|Seattle|US|47.45|-122.31
PDX|Portland|US|45.59|-122.60
ANC|Anchorage|US|61.17|-149.98
HNL|Honolulu|US|21.32|-157.92
SJU|San Juan|US|18.44|-66.00
YYZ|Toronto|CA|43.68|-79.63
YUL|Montreal|CA|45.47|-73.74
YVR|Vancouver|CA|49.19|-123.18
YYC|Calgary|CA|51.11|-114.02
YHZ|Halifax|CA|44.88|-63.51
MEX|Mexico City|MX|19.44|-99.07
CUN|Cancún|MX|21.04|-86.87
GDL|Guadalajara|MX|20.52|-103.31
MTY|Monterrey|MX|25.78|-100.11
GUA|Guatemala City|GT|14.58|-90.53
SAL|San Salvador|SV|13.44|-89.06
SJO|San José|CR|9.99|-84.21
PTY|Panama City|PA|9.07|-79.38
HAV|Havana|CU|22.99|-82.41
SDQ|Santo Domingo|DO|18.43|-69.67
KIN|Kingston|JM|17.94|-76.79
NAS|Nassau|BS|25.04|-77.47
POS|Port of Spain|TT|10.60|-61.34
BGI|Bridgetown|BB|13.07|-59.49
PTP|Guadeloupe|FR|16.27|-61.53
BOG|Bogotá|CO|4.70|-74.15
MDE|Medellín|CO|6.16|-75.42
CCS|Caracas|VE|10.60|-66.99
UIO|Quito|EC|-0.13|-78.36
LIM|Lima|PE|-12.02|-77.11
VVI|Santa Cruz|BO|-17.64|-63.14
SCL|Santiago|CL|-33.39|-70.79
EZE|Buenos Aires|AR|-34.82|-58.54
AEP|Buenos Aires Aeroparque|AR|-34.56|-58.42
ASU|Asunción|PY|-25.24|-57.52
MVD|Montevideo|UY|-34.84|-56.03
GRU|São Paulo|BR|-23.43|-46.47
GIG|Rio de Janeiro|BR|-22.81|-43.25
VCP|Campinas|BR|-23.01|-47.13
BSB|Brasília|BR|-15.87|-47.92
POA|Porto Alegre|BR|-29.99|-51.17
REC|Recife|BR|-8.13|-34.92
CMN|Casablanca|MA|33.37|-7.59
ALG|Algiers|DZ|36.69|3.22
TUN|Tunis|TN|36.85|10.23
TIP|Tripoli|LY|32.66|13.16
KRT|Khartoum|SD|15.59|32.55
ADD|Addis Ababa|ET|8.98|38.80
ASM|Asmara|ER|15.29|38.91
NBO|Nairobi|KE|-1.32|36.93
EBB|Entebbe|UG|0.04|32.44
KGL|Kigali|RW|-1.97|30.14
DAR|Dar es Salaam|TZ|-6.88|39.20
SEZ|Mahé|SC|-4.67|55.52
MRU|Mauritius|MU|-20.43|57.68
TNR|Antananarivo|MG|-18.80|47.48
LUN|Lusaka|ZM|-15.33|28.45
HRE|Harare|ZW|-17.93|31.09
MPM|Maputo|MZ|-25.92|32.57
WDH|Windhoek|NA|-22.48|17.47
JNB|Johannesburg|ZA|-26.14|28.25
CPT|Cape Town|ZA|-33.97|18.60
LAD|Luanda|AO|-8.86|13.23
FIH|Kinshasa|CD|-4.39|15.44
DLA|Douala|CM|4.01|9.72
LOS|Lagos|NG|6.58|3.32
ABV|Abuja|NG|9.01|7.26
ACC|Accra|GH|5.61|-0.17
LFW|Lomé|TG|6.17|1.25
ABJ|Abidjan|CI|5.26|-3.93
DSS|Dakar|SN|14.67|-17.07
TPA|Tampa|US|27.98|-82.53
GYE|Guayaquil|EC|-2.16|-79.88
CTG|Cartagena|CO|10.44|-75.51
BWI|Baltimore|US|39.18|-76.67
CNS|Cairns|AU|-16.89|145.76
DUR|Durban|ZA|-29.61|31.12
DIL|Dili|TL|-8.55|125.53
CGP|Chittagong|BD|22.25|91.81
SID|Sal|CV|16.74|-22.95`.split('\n').map(l=>{const[c,n,cc,a,o]=l.split('|');return[c,{c,n,cc,ll:[+a,+o]}];}));
/* busiest airports 2025, millions of passengers. ATL, DXB, HND, LHR: ACI World, final figures. ~ marks a rounded estimate */
const BUSY=[['ATL','106.3'],['DXB','95.2'],['HND','91.7'],['DFW','~86'],['PVG','~85'],['ORD','~85'],['LHR','84.5'],['IST','~84'],['CAN','~83'],['DEN','~82'],['DEL','~79'],['LAX','~75'],['ICN','~74'],['CDG','~72'],['PEK','~70'],['SIN','~70'],['AMS','~69'],['MAD','~68'],['BKK','~63'],['JFK','~63'],['HKG','~61'],['BOM','~55'],['DOH','~54'],['CGK','~54'],['KUL','~61'],['MEX','~45'],['GRU','~47'],['SYD','~42'],['JNB','~20'],['ADD','~13']];
