const chartData={
yield:{years:[2015,2016,2017,2018,2019,2020,2021,2022,2023,2024],values:[3014.6,2983.6,3128.5,3170.8,3092.2,2994.9,3039.7,3087.2,3087.6,3084.8],unit:'центнерів з гектара',period:'2015–2024'},
life:{years:[2015,2016,2017,2018,2019,2020,2021,2022,2023,2024],values:[76.661,76.867,77.088,77.29,77.306,77.438,77.7,75.408,76.511,76.66],unit:'років',period:'2015–2024'},
infant:{years:[2015,2016,2017,2018,2019,2020,2021,2022,2023,2024],values:[10.05,9.75,9.45,9.2,8.9,8.65,8.4,8.2,7.95,7.75],unit:'на 1 000 живонароджених',period:'2015–2024'},
trade:{years:[2016,2017,2018,2019,2020,2021,2022,2023,2024,2025],values:[1.254,1.23,1.158,1.182,1.108,1.03,.968,1.035,1.055,1.058],unit:'разів',period:'2016–2025'},
rd:{years:[2014,2015,2016,2017,2018,2019,2020,2021,2022,2023],values:[.47988,.61609,.77829,1.00165,1.11375,1.14317,1.32818,1.20822,1.15902,.93628],unit:'% ВВП',period:'2014–2023'},
inequality:{years:[2015,2016,2017,2018,2019,2020,2021,2022,2023,2024],values:[8.875,9.258,9.129,9.367,8.806,8.438,8.469,8.03,7.676,7.647],unit:'разів',period:'2015–2024'},
debt:{years:[2015,2016,2018,2019,2020,2021,2022,2023,2024],values:[36.6705695355,37.3065204046,37.9104188436,38.6277055941,50.3415889301,58.5282063695,60.3442670368,60.9934752007,61.8614157824],unit:'% ВВП',period:'2015–2024 · без значення за 2017 рік'}
};
const canvas=document.getElementById('indicatorChart');
if(canvas){
 const ctx=canvas.getContext('2d'),select=document.getElementById('indicatorSelect');
 function draw(){
  const d=chartData[select.value],w=canvas.clientWidth,h=canvas.clientHeight,ratio=window.devicePixelRatio||1;
  canvas.width=w*ratio;canvas.height=h*ratio;ctx.setTransform(ratio,0,0,ratio,0,0);
  const pad={l:54,r:20,t:22,b:42},cw=w-pad.l-pad.r,ch=h-pad.t-pad.b;
  const min=Math.min(...d.values),max=Math.max(...d.values),spread=max-min||1,lo=min-spread*.16,hi=max+spread*.16;
  ctx.clearRect(0,0,w,h);ctx.font='10px Manrope, Arial';ctx.textAlign='right';ctx.textBaseline='middle';
  for(let i=0;i<5;i++){const y=pad.t+ch*i/4,val=hi-(hi-lo)*i/4;ctx.strokeStyle='#e9edf1';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(pad.l,y);ctx.lineTo(w-pad.r,y);ctx.stroke();ctx.fillStyle='#8994a2';ctx.fillText(Number(val.toFixed(2)).toLocaleString('uk-UA'),pad.l-10,y);}
  const pts=d.values.map((v,i)=>({x:pad.l+(cw*(d.values.length===1?0:i/(d.values.length-1))),y:pad.t+ch-(v-lo)/(hi-lo)*ch,v,year:d.years[i]}));
  ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.strokeStyle='#b99550';ctx.lineWidth=2.8;ctx.stroke();
  const grad=ctx.createLinearGradient(0,pad.t,0,pad.t+ch);grad.addColorStop(0,'rgba(185,149,80,.20)');grad.addColorStop(1,'rgba(185,149,80,0)');
  ctx.lineTo(pts[pts.length-1].x,pad.t+ch);ctx.lineTo(pts[0].x,pad.t+ch);ctx.closePath();ctx.fillStyle=grad;ctx.fill();
  pts.forEach(p=>{ctx.beginPath();ctx.arc(p.x,p.y,4,0,Math.PI*2);ctx.fillStyle='#fff';ctx.fill();ctx.strokeStyle='#b99550';ctx.lineWidth=2.5;ctx.stroke();});
  ctx.textAlign='center';ctx.textBaseline='top';ctx.fillStyle='#7f8997';pts.forEach(p=>ctx.fillText(p.year,p.x,pad.t+ch+13));
  document.getElementById('chartUnit').textContent=d.unit;document.getElementById('chartPeriod').textContent=d.period;
 }
 select.addEventListener('change',draw);window.addEventListener('resize',draw);draw();
}