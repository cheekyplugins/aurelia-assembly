// The Assembly of the Coast: game content. Edit text here; the game logic is in game.js.
export const NATIONS=[
 {k:'larenne',n:'Larenne',t:'The Artisans'},{k:'ostrenne',n:'Ostrenne',t:'The Custodians'},
 {k:'isendra',n:'Isendra',t:'The Explorers'},{k:'meridon',n:'Meridon',t:'The Traders'},
 {k:'voskira',n:'Voskira',t:'The Strategists'},{k:'korvane',n:'Korvane',t:'The Builders'},
 {k:'amarel',n:'Amarel',t:'The Healers'},{k:'vantaro',n:'Vantaro',t:'The Visionaries'}];
export const STATS=['Research','Prestige','Alliances','Infrastructure','Prosperity','Wellbeing'];
export const SHORT=['Res','Pres','All','Infra','Pros','Well'];
// Starting stats: the Assembly of the Coast results, 1 December. The main screen can change them before play.
export const BASE={larenne:[61,93,62,61,66,62],ostrenne:[60,65,66,70,31,83],isendra:[82,65,67,65,60,54],meridon:[41,66,96,65,58,62],voskira:[58,61,68,77,63,47],korvane:[61,50,71,81,57,61],amarel:[58,64,62,64,32,88],vantaro:[61,65,67,47,72,62]};

export const ROUNDS=[
{name:'The Long Dark',kind:'Energy collapse',
 news:"Midwinter. Vantaro's grid collapses under the cold, and the shared lines drag Larenne and Korvane into brownouts with it. Meridon's batteries hold four days. Voskira has power to spare on its plateau, and no line to carry it south.",
 motion:"The Coastal Grid Compact: every nation connects to one shared grid within nine months, paying in proportion to its yearly allocation. Power is traded at a price the Assembly sets.",
 pass:"Every signer: Alliances +1. If Vantaro and Voskira both sign: Vantaro Infrastructure +3, Voskira Prosperity +2.",
 fail:"Vantaro Infrastructure −2 and Wellbeing −2. Larenne and Korvane Infrastructure −1.",
 twist:"A fuel tanker has sunk outside Ostrenne's port. Generator diesel now costs three times as much, everywhere on the coast.",
 b:{larenne:"Your kilns and workshops stop when the power does, two weeks before the Craft Exchange's Phase 2 launch.",ostrenne:"Your port holds the coast's fuel tankers, and your 4G network keeps everyone talking, as long as it stays powered.",isendra:"Your new hubs have solar roofs: the only lit community centres on the coast. People are walking in from the dark.",meridon:"Your battery carries you for four days, or a neighbour for one. Your interconnector with Voskira is still unsigned.",voskira:"You hold power you cannot use at night, and a neighbour who will pay anything. Set the price, or set the example?",korvane:"Your factories stop when the lights do, and 6,000 of your workers are in Isendra.",amarel:"Your wind masts say the wind is good. You have no turbines yet. Students are revising by candlelight.",vantaro:"Your hospitals run on generators with 72 hours of fuel. You have the biggest treasury on the coast and the weakest grid."}},
{name:'The Surge',kind:'Climate disaster',
 news:"A storm surge breaks over the southern coast. Amarel's old port and Isendra's harbour districts are under water, sea defences built by the empire have failed, and 40,000 people need a dry bed in their own country tonight.",
 motion:"The Aurelian Rebuilding Fund: every nation pays 1% of its yearly allocation into a shared fund that rebuilds flooded ports and sea defences, worst hit first.",
 pass:"Amarel and Isendra: Wellbeing +3, Infrastructure +1. Every payer: Alliances +1, Prosperity −1.",
 fail:"Amarel and Isendra: Wellbeing −3. Every other nation: Prestige −1.",
 twist:"A second surge is forecast in 72 hours. Whatever you were planning, you now have half the time to do it.",
 b:{larenne:"Your workshops are inland and dry. You have craftspeople who can rebuild, and an Exchange that needs customers who can still pay.",ostrenne:"Your hospitals are the best on the coast, and your port is the nearest dry harbour to the flood.",isendra:"15,000 of your citizens have lost their homes. Your 700 newest flats are dry, and Korvane workers live in them.",meridon:"Your traders' ships could carry supplies south today. Your own port families still have nowhere to live.",voskira:"Your renovated homes stood up to the storm, and your builders know how to repair houses at speed.",korvane:"Every nation wants your construction crews, and some of your own workers are in the flood zone.",amarel:"Your old port is under water and the heritage dig is a lake. 25,000 of your citizens need dry beds this week.",vantaro:"You are untouched, and every nation in the room is looking at your treasury."}},
{name:'The Silent Week',kind:'Digital blackout',
 news:"A faulty software update spreads across the coast's networks overnight. Payments stop. Ostrenne's 4G network goes dark, Larenne's Exchange cannot settle a single sale, and Meridon's ships sit in port with no paperwork. Nobody did it on purpose. Nobody can fix it alone.",
 motion:"The Coastal Digital Charter: one shared emergency response team, backup systems in every nation, and no nation's networks relying on a single supplier.",
 pass:"Every signer: Infrastructure +1, Alliances +1. If Ostrenne leads the team: Ostrenne Prestige +2.",
 fail:"Larenne and Meridon: Prosperity −2. Ostrenne: Prestige −2.",
 twist:"The fault has been traced to one supplier, and every one of your own ministries bought from it. Your fix has to start at home.",
 b:{larenne:"The Exchange cannot settle a sale and makers are not being paid. Your new unions want to know who covers their wages.",ostrenne:"Your 4G network is dark, and the whole coast relied on it. Your reputation for steady hands is on the line.",isendra:"Your researchers think they can trace the fault, if other nations will share their system logs.",meridon:"Ships sit in port without paperwork. Every day costs your traders money and your partners' patience.",voskira:"Your solar farms run on software too. The power you hoped to sell has just gone blind.",korvane:"Your new broadcast studio is the only station still on air. What will you broadcast, and for whom?",amarel:"Student finance payments have stopped and your hospitals are back on paper records.",vantaro:"You have the money to buy a fix. Nobody is selling one."}},
{name:'The Mint Crash',kind:'Currency crash · final round',
 news:"The Old Mint, which still strikes the coast's shared currency, admits it has been printing more Aurelian dollars than it can back. Overnight the A$ loses a third of its value against the outside world. Imports cost more, savings are worth less, and every treasury on the coast has just shrunk.",
 motion:"The Aurelian Union: the eight nations take joint control of the Old Mint through a shared central bank, with one seat each and one voice to the outside world.",
 pass:"Every signer: Alliances +3, Prosperity +2. Korvane: Prestige +2 (the Union was its idea).",
 fail:"Every nation: Prosperity −2. Vantaro, holding the most, Prosperity −3.",
 twist:"A rumour runs along the coast: one nation is quietly moving its treasury out of A$. The Council will not say which. Every delegate will be asked: is it you?",
 b:{larenne:"Your craft sells abroad in A$, so the crash makes your goods cheap for foreign buyers. Good news, for now.",ostrenne:"Low risk was always your rule. Your treasury is one of the smallest on the coast, and it has just shrunk by a third.",isendra:"Your scientists import their equipment. Every order now costs half as much again.",meridon:"You trade with everyone. A coast without a currency it trusts is a coast that cannot trade.",voskira:"You could sell power to the outside world and be paid in a currency that held its value.",korvane:"The Aurelian Union was your idea. This is the moment it either happens or dies.",amarel:"Your student grants are paid in A$ and are now worth a third less. The students have noticed.",vantaro:"Your treasury is the biggest on the coast, so you have lost the most. Some of your ministers want to move it out of A$."}}
];

// What the joint motion does. b = nations that backed it. Each effect: "nation stat change reason"
export const MOTION_FX=[
 {pass:b=>[...b.map(k=>[k,'all',1,'signed the Grid Compact']),...(b.includes('vantaro')&&b.includes('voskira')?[['vantaro','infra',3,'Voskira power flows in'],['voskira','pros',2,'first power sales']]:[])],
  fail:()=>[['vantaro','infra',-2,'grid still down'],['vantaro','well',-2,'a winter in the dark'],['larenne','infra',-1,'brownouts'],['korvane','infra',-1,'brownouts']]},
 {pass:b=>[['amarel','well',3,'ports rebuilt'],['amarel','infra',1,'new sea wall'],['isendra','well',3,'homes rebuilt'],['isendra','infra',1,'new sea wall'],...b.flatMap(k=>[[k,'all',1,'paid into the Fund'],[k,'pros',-1,'1% of allocation']])],
  fail:b=>[['amarel','well',-3,'no help came'],['isendra','well',-3,'no help came'],...NATIONS.map(n=>n.k).filter(k=>k!=='amarel'&&k!=='isendra').map(k=>[k,'pres',-1,'the coast watched the south drown'])]},
 {pass:b=>[...b.flatMap(k=>[[k,'infra',1,'backup systems'],[k,'all',1,'joint response team']]),...(b.includes('ostrenne')?[['ostrenne','pres',2,'led the response team']]:[])],
  fail:()=>[['larenne','pros',-2,'the Exchange stayed frozen'],['meridon','pros',-2,'ships stuck in port'],['ostrenne','pres',-2,'the network stayed dark']]},
 {pass:b=>[...b.flatMap(k=>[[k,'all',3,'joined the Aurelian Union'],[k,'pros',2,'a currency people trust']]),['korvane','pres',2,'the Union was its idea']],
  fail:()=>[...NATIONS.map(n=>[n.k,'pros',-2,'the A$ keeps falling']),['vantaro','pros',-1,'the biggest treasury lost the most']]}
];
// How the last verdict shapes the next crisis
export const CARRY=[
 {pass:"Because the Grid Compact passed, power can now flow south to the flood zone.",fail:"Because the Grid Compact failed, the flooded south is also in the dark."},
 {pass:"Because the Rebuilding Fund passed, money was moving south, until the payment systems died.",fail:"Because the Rebuilding Fund failed, the south has flood damage, now a blackout, and nothing set aside."},
 {pass:"Because the Digital Charter passed, the response team can trace the Mint's books in hours.",fail:"Because the Digital Charter failed, nobody can check the Mint's books: half the systems are still down."}
];
// Question 2 (every nation): the first move. Question 4: each nation's own dilemma.
// Effects: "stat:change" pairs. Stats: res pres all infra pros well.
export const MOVES=[
 [["Ration power fairly at home","well:-1 pres:1"],["Buy emergency power, whatever it costs","pros:-2 well:2"],["Open schools and hubs as warm shelters","well:2 pros:-1"],["Wait for the Assembly to sort it out","pres:-2"]],
 [["Send crews and supplies south","all:2 pros:-1"],["Shore up our own coast first","infra:1 all:-1"],["Offer loans, not gifts","pros:1 pres:-1"],["Wait and watch","pres:-2"]],
 [["Switch to paper and keep services running","well:1 pros:-1"],["Pay for an emergency fix from abroad","infra:1 pros:-2"],["Share our system logs with every nation","all:1 res:1"],["Blame the supplier in public","pres:-1"]],
 [["Calm the markets: promise no withdrawals","pres:1 pros:-1"],["Move part of our treasury into a foreign currency","pros:2 all:-2"],["Cut public spending","pros:1 well:-2"],["Export as much as we can while the A$ is cheap","pros:2 well:-1"]]
];
export const DILEMMA=[
 {larenne:["The Exchange's Phase 2 launch is in two weeks and your kilns are cold.",[["Postpone the launch","pros:-1 well:1"],["Launch on generators","pros:2 infra:-1"],["Move the launch to Isendra's lit hubs","all:1"]]],
  ostrenne:["Your harbour holds the coast's fuel tankers.",[["Keep the fuel for our own hospitals","well:1 all:-1"],["Sell it to Vantaro at market price","pros:2 all:1"],["Give it free to our neighbours","all:2 pres:1 pros:-2"]]],
  isendra:["People from the dark are walking into your lit hubs.",[["Open the hubs to everyone","pres:2 well:-1"],["Residents only","well:1 pres:-1"],["Charge an entry fee","pros:1 pres:-2"]]],
  meridon:["Your battery: four days for you, or one day for a neighbour.",[["Keep all four days","well:1 all:-1"],["Lend a day to a neighbour","all:2 infra:-1"],["Sign the Voskira interconnector tonight","infra:2 pros:-1"]]],
  voskira:["Vantaro will pay anything for your power.",[["Sell at the market price","pros:2"],["Sell at cost to every neighbour","all:2 pres:1 pros:-1"],["Charge Vantaro triple","pros:3 all:-2 pres:-1"]]],
  korvane:["6,000 of your workers are in Isendra, and your factories are dark.",[["Bring the workers home","well:1 all:-1"],["Leave them and send fuel","all:1 pros:-1"],["Lend your crews to fix Vantaro's grid","pres:2 all:1 pros:-1"]]],
  amarel:["Your wind masts say the wind is good, but you have no turbines.",[["Buy turbines now","infra:2 pros:-2"],["Keep the libraries lit for students","well:1 pros:-1"],["Do nothing yet","well:-1"]]],
  vantaro:["Your hospitals have 72 hours of fuel.",[["Buy Voskira's power at any price","infra:2 pros:-2"],["Build our own power as fast as we can","infra:1 pros:-1"],["Appeal to the Assembly for help","all:1 pres:-1"]]]},
 {larenne:["Your craftspeople can rebuild the south.",[["Send them south","all:2 pros:-1"],["Keep them on the Exchange","pros:1 all:-1"],["Sell rebuilding services at full price","pros:2 pres:-2"]]],
  ostrenne:["Yours is the nearest dry harbour, and the best hospitals on the coast.",[["Open the port and the hospitals to the south","pres:2 well:-1"],["Open the port, keep the hospitals for our citizens","all:1"],["Close both: too risky","well:1 pres:-2"]]],
  isendra:["Your 700 dry flats are full of Korvane workers.",[["Move the workers out, house our own people","well:2 all:-2"],["Share the flats","well:1 all:1 infra:-1"],["Build temporary homes fast","well:1 infra:1 pros:-2"]]],
  meridon:["Your ships could carry supplies south today.",[["Send them free","all:2 pros:-1"],["Charge for transport","pros:2 pres:-1"],["Send the ships, but take nobody in","all:1 well:-1"]]],
  voskira:["Your builders know how to repair houses at speed.",[["Send the builders south","all:2 infra:-1"],["Train the south's builders from here","pres:1 all:1"],["Keep them on our schools pilot","well:1 all:-1"]]],
  korvane:["Every nation wants your construction crews.",[["Hire them to the highest bidder","pros:3 pres:-2"],["Send them to the worst hit first","pres:2 all:1 pros:-1"],["Bring our own workers home first","well:1 all:-1"]]],
  amarel:["Your old port is under water.",[["Rebuild it where it was","infra:2 pros:-2"],["Rebuild it on higher ground","infra:1 well:1 pros:-3"],["House people first, rebuild later","well:2 infra:-1"]]],
  vantaro:["Every nation is looking at your treasury.",[["Fund the rebuild generously","all:3 pres:2 pros:-2"],["Lend the money at interest","pros:2 all:-1"],["Stay out of it","pros:1 pres:-2"]]]},
 {larenne:["Makers are not being paid.",[["Pay their wages from the treasury","well:2 pros:-1"],["Pay them later in Exchange credit","pros:1 well:-1"],["Let the new unions decide","well:1 pres:1 pros:-1"]]],
  ostrenne:["Your 4G network is dark and the coast relied on it.",[["Admit it and ask for help","pres:-1 all:2"],["Fix it alone","infra:2 pros:-2"],["Say nothing until it is fixed","pres:-2 infra:1"]]],
  isendra:["Your researchers can trace the fault.",[["Share the fix free with everyone","res:2 all:2"],["Sell the fix","pros:3 all:-1"],["Fix only our own systems","infra:1 res:1"]]],
  meridon:["Your ships sit in port without paperwork.",[["Clear them on paper: slow but safe","pros:1"],["Let them sail unchecked","pros:2 pres:-2"],["Hold every ship","pros:-2 pres:1"]]],
  voskira:["Your solar farms have gone blind.",[["Shut them down safely","infra:-1 well:1"],["Keep them running blind","pros:1 infra:-2"],["Hand control to Isendra's researchers","all:2 infra:-1"]]],
  korvane:["Your studio is the only station still on air.",[["Broadcast for every nation, free","pres:3 all:1 pros:-1"],["Sell the airtime","pros:2"],["Broadcast only Korvane news","pres:-1 well:1"]]],
  amarel:["Student payments and hospital records are down.",[["Pay students in cash, by hand","well:2 pros:-1"],["Delay payments a month","well:-2 pros:1"],["Hospitals first, students wait","well:1 pres:-1"]]],
  vantaro:["You can pay for a fix nobody is selling.",[["Fund a coast-wide repair team","all:3 pros:-2"],["Offer a prize for the first fix","res:1 pres:1 pros:-1"],["Wait it out","pres:-2"]]]},
 {larenne:["The crash makes your goods cheap abroad.",[["Export as hard as we can","pros:3 all:-1"],["Hold prices for Aurelian buyers","pres:1 all:1"],["Export, but only our usual amount","pros:1"]]],
  ostrenne:["Your small treasury just shrank by a third.",[["Cancel the fibre company","pros:1 infra:-1"],["Borrow from Vantaro","pros:1 all:1 pres:-1"],["Hold steady and risk nothing","well:1 pros:-1"]]],
  isendra:["Your lab equipment now costs half as much again.",[["Pause imports, use what we have","res:-1 pros:1"],["Keep buying","res:2 pros:-2"],["Start building our own equipment","res:1 infra:1 pros:-1"]]],
  meridon:["A coast without a trusted currency cannot trade.",[["Broker the Union yourselves","all:3 pros:-1"],["Trade only in foreign currency","pros:2 all:-2"],["Wait and see","pres:-1"]]],
  voskira:["You could sell power abroad for a currency that held its value.",[["Sell abroad for hard currency","pros:3 all:-2"],["Sell to the coast in A$","all:2 pros:-1"],["Split it half and half","pros:1"]]],
  korvane:["The Aurelian Union was your idea.",[["Chair its founding","pres:3 all:2 pros:-2"],["Back it quietly","all:1"],["Let it die","pres:-2 pros:1"]]],
  amarel:["Your student grants are worth a third less.",[["Top the grants up","well:2 pros:-2"],["Leave them as they are","well:-1"],["Scrap grants and fund jobs instead","pros:2 well:-2"]]],
  vantaro:["Some ministers want to move the treasury out of A$.",[["Move it all out","pros:3 all:-3 pres:-1"],["Keep it in and back the Mint","all:2 pres:2 pros:-2"],["Move half","pros:1 all:-1"]]]}
];
