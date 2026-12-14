// The Assembly of the Coast: game content. Edit text here; the game logic is in game.js.
export const NATIONS=[
 {k:'larenne',n:'Larenne',t:'The Artisans'},{k:'ostrenne',n:'Ostrenne',t:'The Custodians'},
 {k:'isendra',n:'Isendra',t:'The Explorers'},{k:'meridon',n:'Meridon',t:'The Traders'},
 {k:'voskira',n:'Voskira',t:'The Strategists'},{k:'korvane',n:'Korvane',t:'The Builders'},
 {k:'amarel',n:'Amarel',t:'The Healers'},{k:'vantaro',n:'Vantaro',t:'The Visionaries'}];
export const STATS=['Research','Prestige','Alliances','Infrastructure','Prosperity','Wellbeing'];
export const SHORT=['Res','Pres','All','Infra','Pros','Well'];
// Week 13 (last session before Christmas). Starting stats: Week 12 results plus Ostrenne's +15 Council correction.
export const BASE={larenne:[61,103,69,59,64,72],isendra:[87,72,77,65,56,60],ostrenne:[60,77,75,70,44,90],meridon:[45,82,106,65,46,70],voskira:[56,70,81,81,62,52],korvane:[61,56,82,81,54,64],amarel:[60,71,72,65,28,98],vantaro:[61,70,76,51,61,70]}; // Week 13 final: Week 12 game + Ostrenne +15 + action plans (Geraldine, 14 Dec)

export const WEEK='Week 13 · the last Assembly before Christmas';
// Per crisis: Cabinet session length, when the twist lands, the step cards, and the stakes (every point in the crisis is multiplied).
export const SESSION=[
 {cabinet:25,twistAt:12,stakes:1,steps:[[0,8,'Brainstorm','Stand at your flipchart. Every minister writes ideas on sticky notes, one idea per note, no talking for the first three minutes. Then group them.'],[8,18,'Build','Build a quick prototype of your best idea: a poster, a drawing, a paper model. Make it something you could show a citizen.'],[18,25,'Improve','The observer gives one piece of feedback. Change one thing, then settle the four decisions.']]},
 {cabinet:20,twistAt:10,stakes:2,steps:[[0,3,'Diverge','Three minutes of silence: every minister writes down what their ministry would do.'],[3,14,'Devil’s Advocate','The facilitator names one minister to argue against whatever the Cabinet starts to favour. Swap the role at minute 10.'],[14,20,'Decide','Settle the four decisions. Write your statement in one sentence.']]},
 {cabinet:20,twistAt:10,stakes:2,steps:[[0,3,'Diverge','Three minutes of silence: every minister writes down their own ideas.'],[3,14,'Round Robin','Every minister speaks once, in turn, before anyone speaks twice. The facilitator speaks last.'],[14,20,'Fist to Five','Every minister shows 0 to 5 fingers. Anyone showing 2 or fewer is heard before you decide.']]}
];
export const ROUNDS=[
{name:'The Plastic Tide',kind:'Clean coast',
 news:"A winter storm has washed 40,000 tonnes of plastic onto the coast's beaches. Fishing grounds are closed, seabirds are dying on the sand, and a children's petition with 100,000 signatures has been delivered to every government on the coast: clean it up, and stop it coming back.",
 motion:"The Clean Coast Pact: single-use plastic is banned across the coast within nine months, and the Aurelian Union builds one shared recycling plant that every nation pays into.",
 pass:"Every signer: Wellbeing +2, Prestige +1, Prosperity −1. Ostrenne and Amarel, whose beaches were worst hit: Wellbeing +2 more.",
 fail:"Every nation: Wellbeing −2. Meridon and Korvane, whose ports are clogged: Prosperity −2.",
 twist:"The children who wrote the petition are on the evening news, standing on a beach of plastic. Every minister's phone is ringing.",
 b:{larenne:"Your craftspeople could turn plastic into something people want to buy. Your beaches are clean, for now, but your Exchange sells plenty of things wrapped in plastic.",ostrenne:"Your beaches took the worst of it, and your hospitals are treating children cut on the debris.",isendra:"Your research teams know how to break plastic down. They have never had the money to try it at scale.",meridon:"Your port is clogged. Ships cannot dock while the harbour is full of plastic.",voskira:"Your solar farms could power a recycling plant. Nobody has asked you to.",korvane:"Your factories make half the plastic packaging on the coast. Everyone knows it.",amarel:"Your fishing villages have lost their living overnight. Your doctors are treating sick seabirds and sick fishermen.",vantaro:"Your treasury could pay for the whole clean-up. Your citizens want to know why it has not already."}},
{name:'The Exchange Papers',kind:'A scandal in Larenne',
 news:"At dawn the Coastal Courier publishes 400 pages leaked from inside Larenne's Exchange. They show that while Larenne publicly refused the Halvard Group, an Exchange official quietly accepted A$40 million from Halvard for “consultancy”, and that dozens of Larenne Mark certificates were signed off without anyone visiting the workshops. Larenne's ministers say they knew nothing. The coast is not sure whether to believe them.",
 motion:"The Aurelian Integrity Charter: an independent Union inspector may open any member government's books, and any nation caught hiding payments loses its vote in the Union for a year.",
 pass:"Every signer: Alliances +2, Prestige +1. If Larenne signs: Larenne Prestige +2 for leading the clean-up. If Larenne opposes: Larenne Prestige −3, Alliances −2. DOUBLE STAKES.",
 fail:"Every nation: Alliances −1, trust collapses. Larenne: Prestige −2, the scandal is never settled. DOUBLE STAKES.",
 twist:"A second leak: the official's emails were copied to a Larenne minister. Larenne has until the answer window closes to say what it knew.",
 b:{larenne:"This is your scandal. The A$40 million is real. Whether any minister knew is the question every journalist is asking. Whatever you decide, decide it together and say it plainly.",ostrenne:"Larenne's Mark certified the cables in your 4G towers. You are now wondering what else was never inspected.",isendra:"Your scientists work alongside Larenne's at the Institute. Your students are asking whether that is safe to continue.",meridon:"Half the Meridon–Larenne Institute is yours. The Courier wants a comment by noon.",voskira:"You sold Larenne solar power last week. Halvard, the same buyer in the leak, made you an offer too.",korvane:"You chair the Union. Every nation is waiting to see whether the chair will act.",amarel:"Larenne is your closest ally: two pacts in a row. Your workshops share space at its Exchange.",vantaro:"Larenne offered you its Mark. You never received the official invitation. Now you know why the Mark may be worth less than it looked."}},
{name:'The Longest Night',kind:'Midwinter storm · DOUBLE STAKES',
 news:"On the night of the coast's first Midwinter Festival, the worst storm in fifty years hits. Power lines are down on the plateau, the coast road is buried in snow, and the ferries cannot sail. Half the coast is cold and dark, and the festival lights are the only lights still on in Korvane's capital.",
 motion:"The Midwinter Grid: every nation keeps every other nation's lights and heating on through the storm, sharing power, fuel and shelter, and the festival goes ahead for everyone.",
 pass:"Every signer: Wellbeing +3, Alliances +2, Prosperity −1. Korvane, host of the festival: Prestige +2. DOUBLE STAKES.",
 fail:"Every nation: Wellbeing −3. Voskira and Vantaro, cut off on the plateau: Infrastructure −2. DOUBLE STAKES.",
 twist:"The storm takes out the last ferry. Whatever you send to your neighbours now goes by road, through the snow, and someone has to drive it.",
 b:{larenne:"Your craftspeople built the festival's lanterns. After this week, the coast is watching what Larenne does next.",ostrenne:"Your hospitals have generators. Your 4G network is the only way some villages can call for help.",isendra:"Your mountain towns are snowed in. Your hubs have heating and hot food.",meridon:"Your ships cannot sail. Your warehouses are full of fuel nobody can reach.",voskira:"Your solar farms are under snow and your lines are down. Your neighbours were relying on your power.",korvane:"You are hosting the festival. Your capital still has light. Thousands of people are walking toward it.",amarel:"Your doctors are needed in every nation at once. Your own villages are cold.",vantaro:"You have the money to buy anything. Tonight, money cannot clear a road."}}
];
// Shown on the facilitator's card (the technique of the middle step).
export const TECHNIQUES=SESSION.map(s=>({name:s.steps[1][2],how:s.steps[1][3]}));
export const OBSERVE=['Everyone was heard','We kept to time','The technique was used properly'];
const ALL=['larenne','ostrenne','isendra','meridon','voskira','korvane','amarel','vantaro'];
export const MOTION_FX=[
 {pass:b=>[...b.flatMap(k=>[[k,'well',2,'the Clean Coast Pact'],[k,'pres',1,'acted for the children'],[k,'pros',-1,'paid into the recycling plant']]),['ostrenne','well',2,'its beaches cleaned first'],['amarel','well',2,'its fishing grounds reopen']],
  fail:()=>[...ALL.map(k=>[k,'well',-2,'the plastic keeps coming']),['meridon','pros',-2,'the port stays clogged'],['korvane','pros',-2,'the coast blames its factories']]},
 {pass:b=>[['larenne','pres',-4,'the Exchange Papers'],['larenne','all',-2,'the Exchange Papers'],...b.flatMap(k=>[[k,'all',2,'signed the Integrity Charter'],[k,'pres',1,'clean government']]),...(b.includes('larenne')?[['larenne','pres',2,'led its own clean-up']]:[['larenne','pres',-3,'opposed the inspector'],['larenne','all',-2,'looked like it had something to hide']])],
  fail:()=>[['larenne','pres',-4,'the Exchange Papers'],['larenne','all',-2,'the Exchange Papers'],...ALL.map(k=>[k,'all',-1,'trust collapses']),['larenne','pres',-2,'the scandal is never settled']]},
 {pass:b=>[...b.flatMap(k=>[[k,'well',3,'kept the lights on'],[k,'all',2,'the Midwinter Grid'],[k,'pros',-1,'shared its fuel']]),['korvane','pres',2,'hosted a festival for everyone']],
  fail:()=>[...ALL.map(k=>[k,'well',-3,'a cold, dark night']),['voskira','infra',-2,'cut off on the plateau'],['vantaro','infra',-2,'cut off on the plateau']]}
];
export const CARRY=[
 {pass:"Because the Clean Coast Pact passed, the beaches are being cleared and the children got their answer. The coast feels like it can act together.",fail:"Because the Clean Coast Pact failed, the plastic is still on the beaches. The coast is in a bad mood, and then the Courier publishes."},
 {pass:"Because the Integrity Charter passed, the Union's inspector has opened the books. Whatever she finds, the coast trusts itself a little more, just in time for the storm.",fail:"Because the Integrity Charter failed, nobody trusts anybody, and the worst storm in fifty years is on its way."}
];
// Effects: "stat:change" pairs, or "nation.stat:change" to move another nation. Stats: res pres all infra pros well.
export const MOVES=[
 [["Send every minister to the beaches tomorrow","well:2 pres:1 pros:-1"],["Ban plastic at home first","well:1 pres:2 pros:-2"],["Pay another nation to take our plastic","pros:-1 all:-2 well:1"],["Wait for the tide to take it away","pres:-3 well:-1"]],
 [["Call for calm and wait for the facts","pres:1"],["Open our own books before anyone asks","pres:2 all:1 pros:-1"],["Offer Larenne help to clean up","all:2 larenne.all:1"],["Use the scandal to win Larenne's trade","pros:3 all:-2 larenne.pros:-1"]],
 [["Open our shelters to anyone who reaches them","well:2 all:2 pros:-1"],["Keep our fuel for our own people","well:2 all:-3"],["Send convoys through the snow","all:3 pres:1 pros:-2"],["Wait for the storm to pass","well:-3 pres:-2"]]
];
const LARENNE_Q=(p,stand,inq,cut)=>[p,[["Stand by Larenne in public",stand],["Demand a full inquiry before taking sides",inq],["Cut ties with Larenne until it is cleared",cut]]];
export const DILEMMA=[
 {larenne:["Your Exchange sells plenty of things wrapped in plastic.",[["Ban plastic at the Exchange tomorrow","well:2 pres:2 pros:-2"],["Turn the plastic into craft and sell it","pros:2 pres:2 well:-1"],["Change nothing until the Pact is signed","pros:1 pres:-2"]]],
  ostrenne:["Your beaches took the worst of it.",[["Close every beach until it is safe","well:3 pros:-2"],["Pay volunteers to clean them now","well:2 all:1 pros:-2"],["Ask the Union to pay for it","all:1 pros:1 pres:-1"]]],
  isendra:["Your scientists know how to break plastic down.",[["Give the method to the whole coast, free","res:2 all:3 pros:-1"],["Sell it to the Union","pros:3 res:1 all:-1"],["Keep it for Isendra's own beaches","res:2 well:1 all:-2"]]],
  meridon:["Your harbour is full of plastic.",[["Close the port and clear it","well:2 pros:-3"],["Keep ships moving through the mess","pros:2 well:-2 pres:-1"],["Hire Korvane's crews to clear it","all:2 pros:-1 korvane.pros:1"]]],
  voskira:["Your solar farms could power a recycling plant.",[["Offer the power free to the Union","all:3 pres:1 pros:-1"],["Build the plant in Voskira","infra:3 pros:-2"],["Sell the power at full price","pros:3 all:-1"]]],
  korvane:["Your factories make half the coast's plastic packaging.",[["Switch the factories to paper now","well:2 pres:2 pros:-3"],["Pay for the clean-up and keep producing","pros:-2 pres:1"],["Deny it is Korvane's plastic","pros:1 pres:-3 all:-1"]]],
  amarel:["Your fishing villages have lost their living.",[["Pay the fishermen to clean the beaches","well:2 pros:-2"],["Send your doctors to every nation's beaches","all:3 pres:1 pros:-1"],["Ask Vantaro to pay","pros:2 all:-1 vantaro.pros:-1"]]],
  vantaro:["Your treasury could pay for the whole clean-up.",[["Pay for the whole coast","all:4 pres:2 pros:-4"],["Pay for Vantaro's beaches only","well:2 pros:-1"],["Lend the money at interest","pros:3 all:-1"]]]},
 {larenne:["The Courier wants to know what Larenne's ministers knew.",[["Open every book to the Union inspector and sack the official","pres:2 all:2 pros:-2"],["The minister resigns and Larenne pays the A$40 million back to the coast","pres:1 all:3 well:1 pros:-4"],["Deny everything and sue the Courier","pres:-5 all:-3 pros:1"]]],
  ostrenne:LARENNE_Q("Larenne's Mark certified the cables in your towers.","all:1 larenne.all:1","pres:1","pres:1 all:-1 larenne.all:-1"),
  isendra:LARENNE_Q("Your scientists work alongside Larenne's at the Institute.","all:1 larenne.all:1","pres:1 res:1","pres:1 res:-1 larenne.all:-1"),
  meridon:LARENNE_Q("Half the Meridon–Larenne Institute is yours.","all:1 larenne.all:1","pres:1","pres:1 all:-1 larenne.all:-1"),
  voskira:LARENNE_Q("Halvard, the buyer in the leak, made you an offer too.","all:1 larenne.all:1","pres:1","pres:1 all:-1 larenne.all:-1"),
  korvane:LARENNE_Q("You chair the Union, and the coast is waiting for the chair to act.","all:1 larenne.all:1 pres:-1","pres:2","pres:1 all:-1 larenne.all:-1"),
  amarel:LARENNE_Q("Larenne is your closest ally: two pacts in a row.","all:2 larenne.all:1","pres:1","pres:1 all:-2 larenne.all:-1"),
  vantaro:LARENNE_Q("Larenne offered you a Mark that may be worth less than it looked.","all:1 larenne.all:1","pres:1","pres:1 pros:1 larenne.all:-1")},
 {larenne:["The coast is watching what Larenne does next.",[["Send every craftsperson to help in the storm","all:3 pres:2 pros:-2"],["Light the festival lanterns in every capital","well:2 pres:2 pros:-1"],["Look after Larenne first","well:2 all:-2"]]],
  ostrenne:["Your 4G network is the only way some villages can call for help.",[["Open the network free to everyone tonight","all:3 pres:2 pros:-1"],["Charge for emergency calls","pros:3 pres:-3"],["Open it to Union members only","all:1 pros:1"]]],
  isendra:["Your hubs have heating and hot food.",[["Open them to anyone who reaches them","well:2 all:2 pros:-1"],["Isendra's people first","well:2 all:-1"],["Send the hot food out by sledge","all:3 pres:1 pros:-2"]]],
  meridon:["Your warehouses are full of fuel nobody can reach.",[["Hand it out free once the road opens","all:3 well:1 pros:-2"],["Sell it at storm prices","pros:4 all:-2 pres:-1"],["Ask Korvane to help move it","all:2 korvane.all:1"]]],
  voskira:["Your neighbours were relying on your power.",[["Send crews into the snow to fix the lines","infra:3 well:-1 pros:-1"],["Buy power for your neighbours","all:3 pros:-2"],["Look after Voskira's lines first","infra:2 all:-2"]]],
  korvane:["Thousands of people are walking toward your festival lights.",[["Open the festival halls as shelters","well:3 pres:2 pros:-2"],["Keep the festival going: people need joy","pres:3 well:1 pros:-1"],["Close the city to keep Korvane safe","well:1 all:-3 pres:-2"]]],
  amarel:["Your doctors are needed everywhere at once.",[["Send them to wherever it is worst","all:3 pres:2 well:-1"],["Keep them in Amarel","well:2 all:-1"],["Set up one Union field hospital","all:2 well:1 pros:-1"]]],
  vantaro:["Tonight, money cannot clear a road.",[["Pay every snowplough driver on the coast double","all:3 well:1 pros:-3"],["Pay for Vantaro's roads first","infra:2 pros:-1"],["Promise to pay for the damage afterwards","all:1 pres:1 pros:-2"]]]}
];
// The Grand Bazaar: one crate each, two needs each, every crate wanted by exactly two nations.
export const GOODS={
 power:{n:'Solar power',s:'infra',from:'voskira'},ships:{n:'Cargo ships',s:'pros',from:'meridon'},
 crews:{n:'Construction crews',s:'infra',from:'korvane'},science:{n:'Research teams',s:'res',from:'isendra'},
 doctors:{n:'Medical teams',s:'well',from:'amarel'},network:{n:'4G coverage',s:'res',from:'ostrenne'},
 craft:{n:'Master craftspeople',s:'pres',from:'larenne'},credit:{n:'Emergency credit',s:'pros',from:'vantaro'}};
export const NEEDS={larenne:['power','ships'],isendra:['doctors','credit'],meridon:['science','network'],korvane:['craft','ships'],
 ostrenne:['credit','science'],vantaro:['power','crews'],voskira:['doctors','network'],amarel:['crews','craft']};
export const MARKET={gain:5,shortage:-3,unsold:-2,maxPrice:5};
// Silly votes: no effect on the game.
export const POLLS=[
 ['Who should play Father Christmas at the Aurelian Union party?',['Mr Parry','Ms Lorijn','The High Council’s cat','A confused goat']],
 ['What goes on top of the Union Christmas tree?',['A golden A$ coin','The Unticked Box','A seagull','The High Council’s seal']],
 ['The official Christmas jumper of the coast features…',['Eight nations holding hands','A pigeon in a tiny crown','The standings table','Reindeer doing a Round Robin']],
 ['The best Christmas film ever made is…',['Home Alone','Elf','Die Hard','The Muppet Christmas Carol']],
 ['The Union’s New Year’s resolution?',['Submit the Round-Up on time','Tick every box','Stop arguing about 4G','Fewer crises, more biscuits']],
 ['What should the High Council get for Christmas?',['A holiday','A calculator','A stapler for the action plans','Eight thank-you letters']]
];
// Christmas crackers: pulled from Teacher controls, shown on every screen. Question, then punchline.
export const JOKES=[
 ['What do you call a cat on the beach at Christmas?','Sandy Claws.'],
 ['How does a sheep say Merry Christmas?','Fleece Navidad.'],
 ['Why was the Christmas tree so bad at knitting?','It kept dropping its needles.'],
 ['What do elves learn at school?','The elf-abet.'],
 ['Why did Santa’s helper go to the doctor?','Low elf-esteem.'],
 ['What do you get if you cross a snowman with a vampire?','Frostbite.'],
 ['What did Adam say the day before Christmas?','It’s Christmas, Eve.'],
 ['Who delivers presents to dogs?','Santa Paws.'],
 ['What do snowmen eat for breakfast?','Frosted flakes.'],
 ['Why does Santa only go down chimneys?','Because it soots him.'],
 ['What’s Larenne’s favourite carol this week?','Silent Night.'],
 ['Why did the joint motion bring a Christmas jumper?','It needed five backers to stay warm.'],
 ['What does the High Council sing at Christmas?','Deck the halls with Round-Ups, ticked please.'],
 ['Why did the Grand Bazaar sell out of tinsel?','Two nations wanted every crate.'],
 ['What do you call Santa when he stops moving?','Santa Pause.'],
 ['Why are Christmas trees so fond of the past?','Because the present’s beneath them.']
];
