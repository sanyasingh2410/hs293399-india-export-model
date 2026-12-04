const DATA = window.MARKET_DATA || null;
const markets = [
{name:"USA",imports:1384.143,growth:-4,uv:40726.858,indiaExports:137.812,share:9.956, scores:{size:5,growth:2,uv:3,headroom:2}},
{name:"China",imports:1134.825,growth:-4,uv:33107.477,indiaExports:59.356,share:5.230,scores:{size:4,growth:2,uv:2,headroom:3}},
{name:"Brazil",imports:1056.924,growth:0,uv:18321.066,indiaExports:44.751,share:4.233,scores:{size:3,growth:3,uv:1,headroom:4}},
{name:"Switzerland",imports:1034.490,growth:4,uv:174922.218,indiaExports:234.911,share:22.712,scores:{size:2,growth:4,uv:4,headroom:1}},
{name:"Ireland",imports:811.847,growth:5,uv:1006006.196,indiaExports:30.685,share:3.779,scores:{size:1,growth:5,uv:5,headroom:5}}
];
const $=id=>document.getElementById(id);
const fmt=(n,d=0)=>Number(n).toLocaleString("en-US",{maximumFractionDigits:d,minimumFractionDigits:d});
const money=n=> (n<0?"-$":"$")+fmt(Math.abs(n)/1e6,2)+"m";
function weights(){let a={size:+$("wSize").value,growth:+$("wGrowth").value,uv:+$("wUv").value,headroom:+$("wShare").value};let sum=Object.values(a).reduce((x,y)=>x+y,0)||1;Object.keys(a).forEach(k=>a[k]/=sum);return a}
function renderMarkets(){
 const w=weights(); $("wSizeText").textContent=Math.round(w.size*100)+"%";$("wGrowthText").textContent=Math.round(w.growth*100)+"%";$("wUvText").textContent=Math.round(w.uv*100)+"%";$("wShareText").textContent=Math.round(w.headroom*100)+"%";
 const ranked=markets.map(m=>({...m,score:m.scores.size*w.size+m.scores.growth*w.growth+m.scores.uv*w.uv+m.scores.headroom*w.headroom})).sort((a,b)=>b.score-a.score);
 $("marketTable").querySelector("tbody").innerHTML=ranked.map((m,i)=>`<tr><td>${i+1}. ${m.name}</td><td>${fmt(m.imports,1)}</td><td>${m.growth}%</td><td>${fmt(m.uv)}</td><td>${fmt(m.indiaExports,1)}</td><td>${m.share.toFixed(2)}%</td><td class="score-cell">${m.score.toFixed(2)}</td></tr>`).join("");
 $("winnerName").textContent=ranked[0].name;$("winnerScore").textContent=ranked[0].score.toFixed(2);$("sumMarket").textContent=ranked[0].name;
 $("winnerReason").textContent=ranked[0].name==="Ireland"?"Leads under the base weights; USA is the size-led alternative.":"Ranking changes with the selected weights; validate tariff and regulatory fit before commitment.";
 return ranked[0];
}
function recalc(){
 const selected=renderMarkets();
 const weekly=Math.max(0,+$("weeklyKg").value||0), weeks=Math.max(0,+$("weeks").value||0);
 const price=Math.max(0,+$("price").value||0),cost=Math.max(0,+$("unitCost").value||0),fixed=Math.max(0,+$("fixedCost").value||0);
 const share=Math.max(0,+$("targetShare").value||0)/100;
 const cap=weekly*weeks, marketValue=selected.imports*1e6, topRevenue=marketValue*share, topVol=price>0?topRevenue/price:0;
 const volume=Math.min(cap,topVol), revenue=volume*price, vc=volume*cost, profit=revenue-vc-fixed;
 const cm=price-cost, be=cm>0?fixed/cm:Infinity, beRev=Number.isFinite(be)?be*price:Infinity;
 const stressA=volume*(price*.9-cost)-fixed;
 const stressB=volume*.75*(price-cost*1.1)-fixed;
 const worst=Math.min(stressA,stressB);
 $("capacityVal").textContent=fmt(cap)+" kg";$("topdownVal").textContent=fmt(topVol)+" kg";$("plannedVal").textContent=fmt(volume)+" kg";
 $("sumVolume").textContent=fmt(volume)+" kg";$("sumRevenue").textContent=money(revenue);$("sumProfit").textContent=money(profit);
 $("sumBE").textContent=Number.isFinite(be)?fmt(be)+" kg":"Not defined";$("sumWorst").textContent=money(worst);
 $("stressA").textContent=`Price falls 10% to $${fmt(price*.9,2)}/kg; operating profit = ${money(stressA)}.`;
 $("stressB").textContent=`Volume falls 25% and variable cost rises 10% to $${fmt(cost*1.1,2)}/kg; operating profit = ${money(stressB)}.`;
}
["wSize","wGrowth","wUv","wShare","weeklyKg","weeks","price","unitCost","fixedCost","targetShare"].forEach(id=>$(id).addEventListener("input",recalc));
recalc();
