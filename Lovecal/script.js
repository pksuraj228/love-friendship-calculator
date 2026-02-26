const bg = document.getElementById("bg-animation");
let lastResult = {};
let results = JSON.parse(localStorage.getItem("results")) || [];

function switchPage(id){
  document.querySelectorAll(".page").forEach(p=>p.classList.add("d-none"));
  document.getElementById(id).classList.remove("d-none");
}

function openLove(){ switchPage("loveForm"); startFloating("love"); }
function openFriend(){ switchPage("friendForm"); startFloating("friend"); }
function goHome(){ location.reload(); }

function generateScore(a,b){
  let total=0;
  let str=a+b;
  for(let i=0;i<str.length;i++) total+=str.charCodeAt(i);
  return total%101;
}

function calculateLove(){
  let y=yourName.value;
  let p=partnerName.value;
  let yg=document.querySelector('input[name="yourGender"]:checked');
  let pg=document.querySelector('input[name="partnerGender"]:checked');
  if(!y||!p||!yg||!pg){ alert("Fill all fields"); return; }
  if(yg.value===pg.value){ alert("Choose different genders 😉"); return; }
  showResult("Love Result ❤️",generateScore(y,p),"love", y, p);
}

function calculateFriend(){
  let f1=friend1.value;
  let f2=friend2.value;
  if(!f1||!f2){ alert("Fill all fields"); return; }
  showResult("Friendship Result 🤝",generateScore(f1,f2),"friend", f1, f2);
}

function showResult(title,score,type,name1,name2){
  switchPage("resultScreen");
  resultTitle.innerText=title;

  const namesBox = document.getElementById("resultNames");

if(type==="love"){
  namesBox.innerHTML = `<span>${name1}</span> ❤️ <span>${name2}</span>`;
}else{
  namesBox.innerHTML = `<span>${name1}</span> 🤝 <span>${name2}</span>`;
}

  const circle=document.querySelector(".progress-ring-fill");
  const percent=document.getElementById("percent");
  const radius=85;
  const circumference=2*Math.PI*radius;

  circle.style.strokeDasharray=circumference;
  let current=0;

  let interval=setInterval(()=>{
    if(current<=score){
      circle.style.strokeDashoffset=circumference-(current/100)*circumference;
      percent.innerText=current+"%";
      current++;
    }else clearInterval(interval);
  },20);

  const message=getMessage(score,type);
  resultMessage.innerHTML = message;

  lastResult={title,score,message,date:new Date().toLocaleString()};
  displaySaved();
}

function getMessage(score,type){

  const loveMessages = [
    "A gentle spark is glowing between you 💫💖✨<br>With patience and care, this could blossom beautifully 🌸💞",
    "Attraction is quietly growing 💕🔥💫<br>Give this bond space and it may turn magical 💍✨",
    "Chemistry is forming naturally 😉💖🌹<br>There’s emotional potential waiting to unfold ✨💞",
    "Hearts are slowly aligning 💓💫✨<br>A meaningful romantic rhythm is beginning 🌸💖",
    "A strong emotional bond is building 💞🔥💎<br>This connection holds beautiful promise 💫❤️",
    "Romantic energy feels powerful 💖🔥✨<br>You both radiate deep emotional warmth 🌹💞",
    "Affection and understanding run deep 💕💎💫<br>This could grow into something extraordinary ❤️✨",
    "Your souls resonate strongly together 💍💖🔥<br>A deep long-term connection is visible 💞✨",
    "An exceptional romantic alignment 💎💫💖<br>This feels guided by destiny itself ✨❤️",
    "Pure soulmate energy detected ❤️💍✨<br>This is rare, magical, and truly unforgettable 💖💎"
  ];

  const friendMessages = [
    "A friendship spark has begun 🌱🤝✨<br>Every legendary bond starts small 💙💫",
    "Positive vibes surround your bond 🤝✨💙<br>Trust can grow beautifully over time 🌟🌱",
    "Comfort and respect are forming 💙🤝✨<br>This friendship feels steady and genuine 🌟",
    "Joyful energy defines your connection 😄✨💫<br>You both share natural compatibility 🤝🌸",
    "A reliable support system is emerging 💙🤝🌟<br>This bond feels emotionally strong ✨💫",
    "Loyalty and understanding shine bright 🤝💙✨<br>You uplift each other naturally 🌟🔥",
    "Strong mutual respect is evident 💫🤝💙<br>This friendship carries real depth 🌟✨",
    "Deep trust and harmony are present 🔥🤝💫<br>Best-friend potential is clearly visible 💙✨",
    "Exceptional alignment and connection 🏆🤝💙<br>This bond feels long-lasting and powerful 🌟💫",
    "Unbreakable lifelong friendship detected 🤝🏆✨<br>This is legendary-level bonding 💙🔥"
  ];

  const index=Math.min(Math.floor(score/10),9);
  return type==="love"?loveMessages[index]:friendMessages[index];
}

function saveResult(){
  results.unshift(lastResult);
  localStorage.setItem("results",JSON.stringify(results));
  displaySaved();
}

function clearResults(){
  localStorage.removeItem("results");
  results=[];
  displaySaved();
}

function downloadResults(){

  const resultCard = document.querySelector("#resultScreen .glass-card");

  // Outer wrapper (gradient background)
  const wrapper = document.createElement("div");
  wrapper.style.padding = "35px";
  wrapper.style.background = "linear-gradient(135deg,#ff9a9e,#a18cd1,#6a5acd)";
  wrapper.style.display = "inline-block";
  wrapper.style.borderRadius = "25px";
  wrapper.style.position = "relative";

  // Clone result card
  const clone = resultCard.cloneNode(true);
  clone.style.boxShadow = "0 20px 50px rgba(0,0,0,0.35)";
  clone.style.borderRadius = "25px";

  // Remove buttons from clone (so image looks clean)
  const buttons = clone.querySelector(".result-actions");
  if(buttons) buttons.remove();

  // Branding Header
  const brand = document.createElement("div");
  brand.style.textAlign = "center";
  brand.style.fontWeight = "700";
  brand.style.fontSize = "20px";
  brand.style.marginBottom = "15px";
  brand.style.color = "Gold";
  brand.innerHTML = "💖 Love & Friendship Calculator 💫";

  // Generated Date
  const date = document.createElement("div");
  date.style.textAlign = "center";
  date.style.fontSize = "12px";
  date.style.marginTop = "15px";
  date.style.opacity = "0.8";
  date.style.color = "white";
  date.innerHTML = "Generated on: " + new Date().toLocaleString();

  // Watermark
  const watermark = document.createElement("div");
  watermark.style.position = "absolute";
  watermark.style.bottom = "10px";
  watermark.style.right = "15px";
  watermark.style.fontSize = "11px";
  watermark.style.opacity = "0.5";
  watermark.style.color = "white";
  watermark.innerHTML = "Made with Love❤️";

  wrapper.appendChild(brand);
  wrapper.appendChild(clone);
  wrapper.appendChild(date);
  wrapper.appendChild(watermark);

  document.body.appendChild(wrapper);

  html2canvas(wrapper,{
    scale:3,
    useCORS:true
  }).then(canvas=>{

    const link=document.createElement("a");
    link.download="love_friendship_result.jpg";
    link.href=canvas.toDataURL("image/jpeg",1.0);
    link.click();

    document.body.removeChild(wrapper);
  });

}

function displaySaved(){
  const container=document.getElementById("savedResults");
  container.innerHTML="";
  results.slice(0,5).forEach(r=>{
    container.innerHTML+=`
      <div class="saved-card">
        <strong>${r.title}</strong><br>
        ${r.score}%<br>
        ${r.message}<br>
        <small>${r.date}</small>
      </div>`;
  });
}

/* Random Pop Art Floating */
/* Layered Bubble Background */

setInterval(()=>{
  const shapes=["💖","✨","💗","🥰","💕","😜","⭐","💘","🤍","😉","😄","🩵","💓"];
  let el=document.createElement("div");
  el.classList.add("floating");

  el.innerHTML=shapes[Math.floor(Math.random()*shapes.length)];

  let size=12+Math.random()*35;
  el.style.fontSize=size+"px";
  el.style.left=Math.random()*100+"vw";
  el.style.animationDuration=(5+Math.random()*8)+"s";
  el.style.opacity=Math.random()*0.6+0.3;

  bg.appendChild(el);
  setTimeout(()=>el.remove(),13000);
},400);