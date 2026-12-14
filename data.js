// The Assembly of the Coast: game content. Edit text here; the game logic is in game.js.
export const NATIONS=[
 {k:'larenne',n:'Larenne',t:'The Artisans'},{k:'ostrenne',n:'Ostrenne',t:'The Custodians'},
 {k:'isendra',n:'Isendra',t:'The Explorers'},{k:'meridon',n:'Meridon',t:'The Traders'},
 {k:'voskira',n:'Voskira',t:'The Strategists'},{k:'korvane',n:'Korvane',t:'The Builders'},
 {k:'amarel',n:'Amarel',t:'The Healers'},{k:'vantaro',n:'Vantaro',t:'The Visionaries'}];
export const STATS=['Research','Prestige','Alliances','Infrastructure','Prosperity','Wellbeing'];
export const SHORT=['Res','Pres','All','Infra','Pros','Well'];
// Week 12. Starting stats: the Assembly of the Coast results, 1 December, with the Council's corrections. The main screen can change them before play.
export const BASE={larenne:[61,103,69,59,64,72],ostrenne:[60,76,75,70,44,89],isendra:[87,72,76,65,56,60],meridon:[45,82,105,65,46,69],voskira:[56,70,81,81,62,52],korvane:[61,56,82,81,54,64],amarel:[60,71,72,65,28,97],vantaro:[61,70,76,51,62,69]};

export const WEEK='Week 12';
export const ROUNDS=[
{name:'The Dry Season',kind:'Drought',
 news:"Eleven weeks without rain. Reservoirs across the coast stand at a third. Voskira's plateau springs are failing, Korvane's factories need water to run, Amarel's farms have turned brown and Meridon's port city has running water two hours a day. Only Isendra's mountain reservoirs are still full.",
 motion:"The Aurelian Water Accord: every reservoir on the coast is shared through the Aurelian Union for the next nine months, and water is rationed by need, not by border.",
 pass:"Every signer: Alliances +1, Wellbeing +1. If Isendra signs: Isendra Prestige +2.",
 fail:"Amarel and Meridon: Wellbeing −2. Korvane and Voskira: Prosperity −2. Isendra: Alliances −1.",
 twist:"A heatwave: 41 degrees for five days. Water use doubles overnight, and hospitals are filling up.",
 b:{larenne:"Your kilns need water to cool and your craftspeople need it to work clay. The Exchange's summer fair opens in three weeks.",ostrenne:"Your hospitals are the best on the coast and they run on water. Your solar farms keep the pumps turning, for now.",isendra:"Your mountain reservoirs are full: the only full ones on the coast. Every nation in the room knows it.",meridon:"Your port city has taps for two hours a day. Ships still need fresh water to sail, and your trade runs on ships.",voskira:"Your plateau springs are failing. Solar farms do not need water, but your people do.",korvane:"Your factories cool their machines with river water, and the river is a trickle. 6,000 of your workers may soon have nothing to do.",amarel:"Your farms are brown and your wells are low. You have the coast's best doctors, and you will need them in the heat.",vantaro:"Your treasury could pay for water from abroad. Your citizens are already asking why the fountains are dry."}},
{name:'The Great Stoppage',kind:'Coast-wide strike',
 news:"The Mint Crash cut real wages by a third. This morning dockers in Meridon, drivers in Korvane and nurses in Amarel walked out together, and the strike is spreading along the coast road. Shelves are emptying. The new unions want one thing: wages that keep up with prices.",
 motion:"The Coastal Fair Wage Pact: every nation raises its minimum wage in line with prices, paid for through the Aurelian Union, and no nation undercuts another's wages to steal its trade.",
 pass:"Every signer: Wellbeing +2, Prosperity −1. If Larenne signs: Larenne Prestige +1.",
 fail:"Every nation: Wellbeing −1. Meridon: Prosperity −2, the port is shut. Amarel: Wellbeing −1 more, the nurses stay out.",
 twist:"The strikers have occupied the Old Mint. They will leave when the Assembly announces a deal, and not before.",
 b:{larenne:"Your craft unions are the oldest on the coast and they have not walked out, yet. Everyone is watching what you pay them.",ostrenne:"Your nurses have stayed at work. Your 4G network is carrying every union's messages up and down the coast.",isendra:"Your hub staff and bus drivers want what the dockers want. Your research budget is the obvious place to find the money.",meridon:"Your dockers started this. Your port is shut and every hour costs your traders money.",voskira:"Your teachers already won their 8% rise. Other nations' workers are asking why they cannot have the same.",korvane:"Your drivers are out and your crews are idle. Some employers want to hire strikers from other nations at half the wage.",amarel:"Your nurses walked out. Your hospitals are running on students and volunteers.",vantaro:"You can afford any wage. Paying it would set the price for the whole coast."}},
{name:'The Stranger’s Offer',kind:'A buyer from beyond the coast',
 news:"A consortium from beyond the coast, the Halvard Group, has arrived with a chequebook. It offers to buy Meridon's port, Ostrenne's 4G network and Voskira's solar farms, and to lease Larenne's Exchange for 99 years. It pays in hard currency, at prices nobody on the coast could match, and it wants an answer in 72 hours.",
 motion:"The Union Shield: no nation sells or leases its critical infrastructure to outsiders without the Aurelian Union's consent, and the Union always gets first refusal at a fair price.",
 pass:"Every signer: Alliances +2, Prestige +1. Korvane, chair of the Union: Prestige +1.",
 fail:"Meridon, Ostrenne and Voskira: Prosperity +2, Prestige −2. Every other nation: Alliances −1.",
 twist:"The Halvard Group doubles its offer for any nation that signs before the answer window closes, and it is quietly asking each Cabinet whether its neighbours have signed yet.",
 b:{larenne:"Halvard wants a 99-year lease on the Exchange. The money would pay every maker for a decade. The Exchange would never be yours again.",ostrenne:"Halvard will pay three times what your 4G network cost. Nobody on the coast ever signed up to use it.",isendra:"Halvard has not made you an offer. It has offered your best researchers jobs abroad at double the salary.",meridon:"Halvard wants your port: the heart of your trade and of your Alliances. The price would clear every debt you have.",voskira:"Halvard wants your solar farms. Vantaro is still your first customer, and you still have no price agreed.",korvane:"You chair the Aurelian Union. If the Shield passes, you enforce it. If it fails, the Union looks toothless.",amarel:"Halvard has offered to build Amarel a new port, if Amarel lets Halvard run it.",vantaro:"You have the biggest treasury on the coast. You could outbid Halvard for anything on the list."}}
];
// What each facilitator practises this week: one technique per crisis.
export const TECHNIQUES=[
 {name:'Round Robin',how:'Every minister speaks once, in turn, before anyone speaks twice. The facilitator speaks last.'},
 {name:'Devil’s Advocate',how:'The facilitator names one minister to argue against whatever the Cabinet starts to favour. Swap the role at minute 10.'},
 {name:'Fist to Five',how:'Before you decide, every minister shows 0 to 5 fingers. Anyone showing 2 or fewer is heard before the vote.'}
];
// Each crisis: who watches the facilitator, and what they rate.
export const OBSERVE=['Everyone was heard','We kept to time','The technique was used properly'];
export const MOTION_FX=[
 {pass:b=>[...b.flatMap(k=>[[k,'all',1,'shared its water'],[k,'well',1,'water rationed by need']]),...(b.includes('isendra')?[['isendra','pres',2,'its reservoirs kept the coast alive']]:[])],
  fail:()=>[['amarel','well',-2,'the wells ran dry'],['meridon','well',-2,'taps two hours a day'],['korvane','pros',-2,'factories stopped'],['voskira','pros',-2,'the springs failed'],['isendra','all',-1,'kept its water to itself']]},
 {pass:b=>[...b.flatMap(k=>[[k,'well',2,'wages that keep up'],[k,'pros',-1,'a bigger wage bill']]),...(b.includes('larenne')?[['larenne','pres',1,'its unions led the way']]:[])],
  fail:()=>[...NATIONS.map(n=>[n.k,'well',-1,'the strike goes on']),['meridon','pros',-2,'the port stays shut'],['amarel','well',-1,'the nurses stay out']]},
 {pass:b=>[...b.flatMap(k=>[[k,'all',2,'raised the Union Shield'],[k,'pres',1,'the coast stays its own']]),['korvane','pres',1,'chaired the Union that held']],
  fail:()=>[...['meridon','ostrenne','voskira'].flatMap(k=>[[k,'pros',2,'sold to Halvard'],[k,'pres',-2,'the coast was sold off']]),...NATIONS.map(n=>n.k).filter(k=>!['meridon','ostrenne','voskira'].includes(k)).map(k=>[k,'all',-1,'the Union looked toothless'])]}
];
// How the last verdict shapes the next crisis
export const CARRY=[
 {pass:"Because the Water Accord passed, water is moving to wherever it is needed most, and the coast is still on speaking terms.",fail:"Because the Water Accord failed, every nation kept its own water. Tempers are short, and so are wages."},
 {pass:"Because the Fair Wage Pact passed, the ports are open again and the coast is working. Halvard has noticed how much it is worth.",fail:"Because the Fair Wage Pact failed, the strike is in its third week. Halvard has noticed how much the coast needs cash."}
];
// Question 2 (every nation): the first move. Question 4: each nation's own dilemma.
// Effects: "stat:change" pairs. Stats: res pres all infra pros well.
export const MOVES=[
 [["Ration water at home, hospitals first","well:1 pros:-1"],["Buy water from abroad, whatever it costs","pros:-2 well:2"],["Pipe water to our neighbours","all:2 well:-1"],["Wait for rain","pres:-2"]],
 [["Meet the unions today","well:1 pres:1 pros:-1"],["Raise wages now, before anyone else","well:2 pros:-2"],["Hire workers from other nations to break the strike","pros:2 all:-2 pres:-1"],["Wait for the strike to burn out","pres:-2"]],
 [["Ask the Union to decide together","all:2"],["Open private talks with Halvard","pros:2 all:-2"],["Make Halvard a counter-offer: rent, don't sell","pros:1 pres:1"],["Refuse to meet Halvard","pres:1 pros:-1"]]
];
export const DILEMMA=[
 {larenne:["The summer fair needs water your city cannot spare.",[["Cancel the fair","well:1 pres:-1"],["Hold it, and truck in water","pres:2 pros:-2"],["Move it to Isendra","all:1 pres:1 pros:-1"]]],
  ostrenne:["Your hospitals use more water than any town on the coast.",[["Keep them at full strength","well:2 pros:-1"],["Close the wards that can wait","pros:1 well:-1"],["Take patients from Amarel too","all:2 pres:1 well:-1"]]],
  isendra:["Your reservoirs are the only full ones on the coast.",[["Share them free","all:3 pres:1 well:-1"],["Sell the water","pros:3 all:-1"],["Keep them for Isendra","well:1 all:-2"]]],
  meridon:["Ships need fresh water to sail.",[["Ships first: trade keeps us alive","pros:2 well:-1"],["People first: hold the ships","well:1 pros:-2"],["Buy water from Isendra","all:1 pros:-1"]]],
  voskira:["Your springs are failing, and your solar farms could run water pumps.",[["Pump for Voskira only","well:1"],["Pump for the whole plateau, neighbours included","all:2 pros:-1"],["Sell the power to whoever pays most","pros:2 all:-1"]]],
  korvane:["Your factories need river water to keep running.",[["Keep the factories running","pros:2 well:-1"],["Shut them and send the water to homes","well:2 pros:-2"],["Run half shifts","pros:1"]]],
  amarel:["Your farms are dying and your doctors are needed everywhere.",[["Save the farms","pros:1 well:-1"],["Send doctors to the heat clinics","well:2 pros:-1"],["Ask Isendra for water, in return for doctors","all:2"]]],
  vantaro:["Your fountains are dry and your treasury is full.",[["Buy water from abroad for everyone","all:2 pros:-2"],["Buy it for Vantaro only","well:2 pros:-1 all:-1"],["Build a desalination plant","infra:2 pros:-2"]]]},
 {larenne:["Your craft unions have not walked out, yet.",[["Pay them more before they ask","well:1 pres:1 pros:-1"],["Hold wages and hope","pros:1 well:-1"],["Let the unions set their own wages","pres:2 pros:-2"]]],
  ostrenne:["Your network carries every union's messages.",[["Keep it open to everyone","pres:2 all:1"],["Charge the unions for it","pros:2 pres:-1"],["Switch it off until the strike ends","pres:-2 pros:1"]]],
  isendra:["The money for higher wages would come from research.",[["Cut research and pay the wages","well:2 res:-2"],["Protect research and pay less","res:1 well:-1"],["Ask the Union to share the bill","all:1 well:1 pros:-1"]]],
  meridon:["Your dockers started the strike.",[["Give the dockers what they ask","well:2 pros:-1"],["Reopen the port with foreign crews","pros:2 all:-2"],["Wait them out","pros:-2 pres:-1"]]],
  voskira:["Your teachers already won their rise.",[["Hold them up as the model for the coast","pres:2 all:1"],["Keep quiet about it","pros:1"],["Freeze their rise to calm the others","well:-2 pros:1"]]],
  korvane:["Employers want to hire strikers from abroad at half the wage.",[["Forbid it","well:1 all:1 pros:-1"],["Allow it","pros:2 all:-2"],["Allow it at the full wage","all:1 pros:-1"]]],
  amarel:["Your hospitals are running on students and volunteers.",[["Give the nurses their rise","well:2 pros:-2"],["Bring in nurses from Ostrenne","all:1 pros:-1"],["Keep going with volunteers","well:-2 pros:1"]]],
  vantaro:["Any wage you pay sets the price for the coast.",[["Pay generously","well:2 pres:1 pros:-2"],["Pay the coast average","well:1"],["Pay as little as we can","pros:2 pres:-2"]]]},
 {larenne:["Halvard wants a 99-year lease on the Exchange.",[["Refuse: the Exchange is ours","pres:2 pros:-1"],["Sign the lease","pros:3 pres:-3"],["Offer the Union a stake instead","all:2"]]],
  ostrenne:["Halvard will pay three times what your 4G network cost.",[["Sell it to Halvard","pros:3 all:-2"],["Sell it to the Union instead","all:2 pros:1"],["Keep it and charge the coast to use it","pros:2 all:-1"]]],
  isendra:["Halvard is offering your best researchers jobs abroad.",[["Match the salaries","res:2 pros:-2"],["Let them go","pros:1 res:-2"],["Offer them a joint Union lab","res:1 all:2 pros:-1"]]],
  meridon:["Halvard wants your port.",[["Refuse outright","pres:2 pros:-1"],["Sell, and clear every debt","pros:3 all:-3"],["Rent Halvard one quay only","pros:1 all:1"]]],
  voskira:["Halvard wants your solar farms.",[["Refuse and sell to Vantaro instead","all:2 pros:1"],["Sell to Halvard","pros:3 all:-2"],["Sell half, keep half","pros:1"]]],
  korvane:["You chair the Aurelian Union.",[["Enforce the Shield, whatever it costs","pres:2 all:1 pros:-1"],["Let each nation decide for itself","all:-1 pros:1"],["Negotiate with Halvard on the Union's behalf","pres:1 all:2 pros:-1"]]],
  amarel:["Halvard will build you a new port, if it can run it.",[["Accept the port","infra:3 pres:-2"],["Refuse","pres:1 infra:-1"],["Ask the Union to build it instead","all:2 infra:1 pros:-1"]]],
  vantaro:["You could outbid Halvard for anything on the list.",[["Buy the port and the network for the coast","all:3 pres:2 pros:-3"],["Buy only what helps Vantaro","infra:2 pros:-2"],["Keep the treasury out of it","pros:1 pres:-1"]]]}
];
// The Grand Bazaar: between crises 2 and 3, envoys walk to other tables and haggle in person.
// Each nation has ONE crate to sell and needs TWO goods. A good it gets adds +4 to that stat.
export const GOODS={
 power:{n:'Solar power',s:'infra',from:'voskira'},ships:{n:'Cargo ships',s:'pros',from:'meridon'},
 crews:{n:'Construction crews',s:'infra',from:'korvane'},science:{n:'Research teams',s:'res',from:'isendra'},
 doctors:{n:'Medical teams',s:'well',from:'amarel'},network:{n:'4G coverage',s:'res',from:'ostrenne'},
 craft:{n:'Master craftspeople',s:'pres',from:'larenne'},credit:{n:'Emergency credit',s:'pros',from:'vantaro'}};
export const NEEDS={larenne:['power','doctors'],isendra:['doctors','network'],meridon:['science','craft'],korvane:['craft','ships'],
 ostrenne:['credit','science'],vantaro:['power','crews'],voskira:['crews','network'],amarel:['ships','credit']};
export const MARKET={gain:4,shortage:-2,unsold:-1,maxPrice:5};
// Silly votes for the break: no effect on the game.
export const POLLS=[
 ['The coast road is being renamed. In whose honour?',['Parry Parkway','Lorijn Lane','The Avenue of Unsubmitted Round-Ups','Keep it as the Coast Road']],
 ['The Aurelian Union needs a national animal.',['A seagull','A confused goat','A pigeon in a tiny crown','The High Council’s cat']],
 ['A statue will be unveiled in honour of…',['The Empty Chair','The Unticked Box','The Green Highlighter','The Australian dollar']],
 ['The Union’s official motto?',['“We’ll submit it by end of day”','“It was in the appendix”','“Five nations or bust”','“Per my last email”']],
 ['The new Assembly building needs one luxury.',['A ball pit','A nap pod for every Cabinet','A coffee fountain','A moat']],
 ['Name the coast’s first national holiday.',['Deadline Day','The Day the Lights Came Back','Larenne Is Not That Great Day','National Biscuit Day']]
];
