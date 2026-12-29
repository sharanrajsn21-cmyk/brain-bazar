// ═══════════════════════════════════════════════════════
// QUESTIONS BANK (tagged by grade + subject)
// No duplicates — each question object has a unique id
// ═══════════════════════════════════════════════════════
const QB = [
// ── MATH 8 ──
{id:'m801',s:'math',g:8,d:'easy',q:'If 3x + 6 = 18, what is x?',o:['3','4','5','6'],a:1},
{id:'m802',s:'math',g:8,d:'easy',q:'What is √64?',o:['6','7','8','9'],a:2},
{id:'m803',s:'math',g:8,d:'easy',q:'Area of a rectangle with length 12 and breadth 5?',o:['60','65','70','55'],a:0},
{id:'m804',s:'math',g:8,d:'easy',q:'20% of 150 = ?',o:['25','30','35','40'],a:1},
{id:'m805',s:'math',g:8,d:'easy',q:'What is the LCM of 4 and 6?',o:['12','16','24','8'],a:0},
{id:'m806',s:'math',g:8,d:'easy',q:'Perimeter of a square with side 9 cm?',o:['27','36','45','18'],a:1},
{id:'m807',s:'math',g:8,d:'easy',q:'0.5 × 0.5 = ?',o:['0.25','0.5','1.0','0.025'],a:0},
{id:'m808',s:'math',g:8,d:'easy',q:'Cube of 3 is?',o:['6','9','18','27'],a:3},
// ── MATH 9 ──
{id:'m901',s:'math',g:9,d:'medium',q:'Solve: x² - 9 = 0',o:['x=±3','x=±9','x=3','x=9'],a:0},
{id:'m902',s:'math',g:9,d:'medium',q:'Sum of angles in a triangle = ?',o:['90°','180°','270°','360°'],a:1},
{id:'m903',s:'math',g:9,d:'medium',q:'Distance between (0,0) and (3,4)?',o:['3','4','5','7'],a:2},
{id:'m904',s:'math',g:9,d:'medium',q:'HCF of 48 and 36 = ?',o:['6','8','12','18'],a:2},
{id:'m905',s:'math',g:9,d:'medium',q:'Probability of getting 6 on a die = ?',o:['1/3','1/4','1/5','1/6'],a:3},
{id:'m906',s:'math',g:9,d:'medium',q:'Volume of a cube with side 5 cm?',o:['25','75','100','125'],a:3},
{id:'m907',s:'math',g:9,d:'medium',q:'Linear equation in 2 variables: which is correct?',o:['x²+y=0','xy=5','2x+3y=7','x³=8'],a:2},
{id:'m908',s:'math',g:9,d:'medium',q:'If x/5 = 3, then x = ?',o:['10','12','15','20'],a:2},
// ── MATH 10 ──
{id:'m1001',s:'math',g:10,d:'medium',q:'sin 30° = ?',o:['√3/2','1/2','1/√2','1'],a:1},
{id:'m1002',s:'math',g:10,d:'medium',q:'Roots of x²-5x+6=0?',o:['2,3','1,6','2,4','-2,-3'],a:0},
{id:'m1003',s:'math',g:10,d:'medium',q:'tan 45° = ?',o:['0','1/2','√3','1'],a:3},
{id:'m1004',s:'math',g:10,d:'medium',q:'Volume of cylinder r=7, h=10? (π≈22/7)',o:['1540','1234','980','2200'],a:0},
{id:'m1005',s:'math',g:10,d:'medium',q:'The discriminant of ax²+bx+c=0 is?',o:['b²+4ac','b²-4ac','2b-ac','b+4ac'],a:1},
// ── MATH 11 ──
{id:'m1101',s:'math',g:11,d:'hard',q:'log₁₀(1000) = ?',o:['1','2','3','4'],a:2},
{id:'m1102',s:'math',g:11,d:'hard',q:'Derivative of sin x?',o:['cos x','-cos x','-sin x','tan x'],a:0},
{id:'m1103',s:'math',g:11,d:'hard',q:'4th term of GP: first=2, ratio=3?',o:['18','54','27','162'],a:1},
{id:'m1104',s:'math',g:11,d:'hard',q:'nC2 for n=5?',o:['5','10','15','20'],a:1},
{id:'m1105',s:'math',g:11,d:'hard',q:'Value of e⁰ = ?',o:['0','e','1','∞'],a:2},
// ── MATH 12 ──
{id:'m1201',s:'math',g:12,d:'hard',q:'∫2x dx = ?',o:['x²+C','2+C','2x²+C','x+C'],a:0},
{id:'m1202',s:'math',g:12,d:'hard',q:'Derivative of x⁴ = ?',o:['x³','4x³','3x³','4x⁴'],a:1},
{id:'m1203',s:'math',g:12,d:'hard',q:'∫cos x dx = ?',o:['sin x+C','-sin x+C','cos x+C','tan x+C'],a:0},
{id:'m1204',s:'math',g:12,d:'hard',q:'If f(x)=x³, f\'\'(x) = ?',o:['3x','6x','x²','3x²'],a:1},

// ── SCIENCE 8 ──
{id:'sc801',s:'science',g:8,d:'easy',q:'Which gas do plants absorb during photosynthesis?',o:['O₂','N₂','CO₂','H₂'],a:2},
{id:'sc802',s:'science',g:8,d:'easy',q:'Which organ pumps blood in humans?',o:['Liver','Kidney','Lungs','Heart'],a:3},
{id:'sc803',s:'science',g:8,d:'easy',q:'The Sun is a?',o:['Planet','Comet','Star','Moon'],a:2},
{id:'sc804',s:'science',g:8,d:'easy',q:'Sound travels fastest in?',o:['Air','Water','Vacuum','Solid'],a:3},
{id:'sc805',s:'science',g:8,d:'easy',q:'Closest planet to the Sun?',o:['Venus','Earth','Mercury','Mars'],a:2},
{id:'sc806',s:'science',g:8,d:'easy',q:'Which part of the plant conducts photosynthesis?',o:['Root','Stem','Leaf','Flower'],a:2},
// ── SCIENCE 9 ──
{id:'sc901',s:'science',g:9,d:'medium',q:'F = ma is?',o:['Hooke\'s Law','Newton\'s 2nd Law','Einstein\'s Law','Ohm\'s Law'],a:1},
{id:'sc902',s:'science',g:9,d:'medium',q:'pH of pure water?',o:['0','5','7','14'],a:2},
{id:'sc903',s:'science',g:9,d:'medium',q:'Atomic number of Oxygen?',o:['6','7','8','9'],a:2},
{id:'sc904',s:'science',g:9,d:'medium',q:'g on Earth ≈ ?',o:['8 m/s²','9.8 m/s²','10.8 m/s²','11 m/s²'],a:1},
{id:'sc905',s:'science',g:9,d:'medium',q:'Symbol for Iron?',o:['Ir','In','Fe','Fo'],a:2},
{id:'sc906',s:'science',g:9,d:'medium',q:'Which gas causes the greenhouse effect primarily?',o:['O₂','N₂','CO₂','Ar'],a:2},
{id:'sc907',s:'science',g:9,d:'medium',q:'Process of solid → gas directly?',o:['Melting','Evaporation','Sublimation','Condensation'],a:2},
// ── SCIENCE 10 ──
{id:'sc1001',s:'science',g:10,d:'medium',q:'Speed of light ≈ ?',o:['3×10⁸ m/s','3×10⁶ m/s','3×10⁵ m/s','3×10⁴ m/s'],a:0},
{id:'sc1002',s:'science',g:10,d:'medium',q:'Ohm\'s Law: V = ?',o:['I/R','IR','R/I','I+R'],a:1},
{id:'sc1003',s:'science',g:10,d:'medium',q:'Unit of electric current?',o:['Volt','Watt','Ampere','Ohm'],a:2},
{id:'sc1004',s:'science',g:10,d:'medium',q:'DNA full form?',o:['Deoxyribonucleic Acid','Dioxynuclear Acid','Deoxyribose N Acid','None'],a:0},
// ── SCIENCE 11 ──
{id:'sc1101',s:'science',g:11,d:'hard',q:'1st Law of Thermodynamics: energy is?',o:['Created','Destroyed','Conserved','Doubled'],a:2},
{id:'sc1102',s:'science',g:11,d:'hard',q:'Avogadro\'s number ≈ ?',o:['6.02×10²³','6.02×10²²','3.01×10²³','6.02×10²⁴'],a:0},
{id:'sc1103',s:'science',g:11,d:'hard',q:'Valency of Carbon?',o:['2','3','4','6'],a:2},
// ── SCIENCE 12 ──
{id:'sc1201',s:'science',g:12,d:'hard',q:'Human genome has approximately?',o:['2,000','20,000','200,000','2,000,000'],a:1},
{id:'sc1202',s:'science',g:12,d:'hard',q:'Which particle has no charge?',o:['Electron','Proton','Neutron','Positron'],a:2},

// ── HISTORY 8 ──
{id:'h801',s:'history',g:8,d:'easy',q:'First PM of India?',o:['Mahatma Gandhi','Sardar Patel','Jawaharlal Nehru','B.R. Ambedkar'],a:2},
{id:'h802',s:'history',g:8,d:'easy',q:'India\'s independence year?',o:['1945','1946','1947','1948'],a:2},
{id:'h803',s:'history',g:8,d:'easy',q:'Who wrote the national anthem of India?',o:['Bankim Chandra','Tagore','Sarojini Naidu','Savarkar'],a:1},
{id:'h804',s:'history',g:8,d:'easy',q:'India\'s National Bird?',o:['Sparrow','Peacock','Parrot','Eagle'],a:1},
// ── HISTORY 9 ──
{id:'h901',s:'history',g:9,d:'medium',q:'Battle of Plassey year?',o:['1757','1764','1857','1947'],a:0},
{id:'h902',s:'history',g:9,d:'medium',q:'"Iron Man of India"?',o:['Nehru','Patel','Gandhi','Tilak'],a:1},
{id:'h903',s:'history',g:9,d:'medium',q:'Jallianwala Bagh massacre year?',o:['1915','1917','1919','1921'],a:2},
{id:'h904',s:'history',g:9,d:'medium',q:'Who founded the Maurya Empire?',o:['Ashoka','Bindusara','Chandragupta Maurya','Chandragupta I'],a:2},
{id:'h905',s:'history',g:9,d:'medium',q:'French Revolution began in?',o:['1769','1776','1789','1799'],a:2},
// ── HISTORY 10 ──
{id:'h1001',s:'history',g:10,d:'medium',q:'Quit India Movement launched in?',o:['1940','1942','1944','1946'],a:1},
{id:'h1002',s:'history',g:10,d:'medium',q:'Indian Constitution adopted on?',o:['15 Aug 1947','26 Jan 1950','26 Nov 1949','15 Aug 1950'],a:2},
{id:'h1003',s:'history',g:10,d:'medium',q:'Last Mughal Emperor?',o:['Aurangzeb','Shah Jahan','Bahadur Shah Zafar','Humayun'],a:2},
// ── HISTORY 11-12 ──
{id:'h1101',s:'history',g:11,d:'hard',q:'The Treaty of Versailles ended?',o:['WWI','WWII','Cold War','Korean War'],a:0},
{id:'h1102',s:'history',g:12,d:'hard',q:'UN was founded in?',o:['1944','1945','1946','1947'],a:1},

// ── APTITUDE 8 ──
{id:'ap801',s:'aptitude',g:8,d:'easy',q:'Area of triangle: base=8, height=6?',o:['24','48','14','28'],a:0},
{id:'ap802',s:'aptitude',g:8,d:'easy',q:'Train travels 200km in 4 hrs. Speed?',o:['40','50','60','55'],a:1},
// ── APTITUDE 9 ──
{id:'ap901',s:'aptitude',g:9,d:'medium',q:'A can do work in 10 days, B in 15. Together?',o:['5','6','7','8'],a:1},
{id:'ap902',s:'aptitude',g:9,d:'medium',q:'Shopkeeper buys ₹80, sells ₹100. Profit%?',o:['20%','25%','30%','15%'],a:1},
{id:'ap903',s:'aptitude',g:9,d:'medium',q:'SI on ₹1000 @ 5%/yr for 3 yrs?',o:['₹100','₹150','₹200','₹250'],a:1},
{id:'ap904',s:'aptitude',g:9,d:'medium',q:'40% of x = 60, x = ?',o:['120','140','150','160'],a:2},
{id:'ap905',s:'aptitude',g:9,d:'medium',q:'Clock shows 3:00. Angle between hands?',o:['60°','75°','90°','120°'],a:2},
// ── APTITUDE 10 ──
{id:'ap1001',s:'aptitude',g:10,d:'medium',q:'Two pipes fill tank in 20 & 30 min. Together?',o:['10','12','15','18'],a:1},
{id:'ap1002',s:'aptitude',g:10,d:'medium',q:'6 workers build wall in 8 days. 4 workers?',o:['10','12','14','16'],a:1},
{id:'ap1003',s:'aptitude',g:10,d:'medium',q:'Avg of 5 numbers is 20. One removed, avg=17. Removed?',o:['28','32','30','25'],a:1},
// ── APTITUDE 11 ──
{id:'ap1101',s:'aptitude',g:11,d:'hard',q:'5 books on a shelf: arrangements?',o:['20','60','120','240'],a:2},
{id:'ap1102',s:'aptitude',g:11,d:'hard',q:'In how many ways can 3 be chosen from 7?',o:['21','35','42','28'],a:1},
{id:'ap1103',s:'aptitude',g:12,d:'hard',q:'CP ₹500, SP ₹450. Loss%?',o:['8%','10%','12%','15%'],a:1},

// ── REASONING 8 ──
{id:'r801',s:'reasoning',g:8,d:'easy',q:'Odd one out: Rose, Lotus, Mango, Lily',o:['Rose','Lotus','Mango','Lily'],a:2},
{id:'r802',s:'reasoning',g:8,d:'easy',q:'Which day comes 3 days before Friday?',o:['Mon','Tue','Wed','Sun'],a:1},
{id:'r803',s:'reasoning',g:8,d:'easy',q:'All roses→flowers, flowers→plants. Roses are?',o:['Trees','Plants','Seeds','Fruits'],a:1},
{id:'r804',s:'reasoning',g:8,d:'easy',q:'In row of 10, Ravi is 4th from left. From right?',o:['6th','7th','8th','5th'],a:1},
// ── REASONING 9 ──
{id:'r901',s:'reasoning',g:9,d:'medium',q:'Next: 2, 6, 12, 20, 30, ?',o:['40','42','44','46'],a:1},
{id:'r902',s:'reasoning',g:9,d:'medium',q:'Next: 3, 7, 13, 21, 31, ?',o:['41','43','45','47'],a:1},
{id:'r903',s:'reasoning',g:9,d:'medium',q:'AZ, BY, CX, DW, ?',o:['EV','FU','EU','EW'],a:0},
{id:'r904',s:'reasoning',g:9,d:'medium',q:'Fibonacci: 1,1,2,3,5,8,13,?',o:['18','20','21','24'],a:2},
{id:'r905',s:'reasoning',g:9,d:'medium',q:'A is B\'s sister. B is C\'s brother. C is D\'s father. A is D\'s?',o:['Mother','Aunt','Sister','Grandmother'],a:1},
// ── REASONING 10 ──
{id:'r1001',s:'reasoning',g:10,d:'medium',q:'BDFH : JLNP :: RTVX : ?',o:['ZBDF','ZCEG','YACE','ZBDG'],a:0},
{id:'r1002',s:'reasoning',g:10,d:'medium',q:'If CAT=3120, DOG=?',o:['4156','4157','4158','4159'],a:1},
// ── REASONING 11-12 ──
{id:'r1101',s:'reasoning',g:11,d:'hard',q:'Missing: 2, 4, 8, 16, 32, ?',o:['48','54','64','72'],a:2},
{id:'r1102',s:'reasoning',g:12,d:'hard',q:'If A=1, B=2 ... Z=26 and PAPER=56, then PEN=?',o:['34','35','36','37'],a:1},
];
