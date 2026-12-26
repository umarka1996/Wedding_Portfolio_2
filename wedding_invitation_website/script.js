// Wedding details confirmed from the earlier invitation discussion.
const wedding = {
  dateTime: "2027-03-21T11:30:00+05:30",
  dateLabel: "Sunday, 21 March 2027",
  timeLabel: "11:30 AM – 12:30 PM",
  venueName: "RK Convention Centre, Trivandrum",
  venueAddress: "R K Convention Centre, Sports School Road, near G V Raja Sports School, Mailom, Aruvikkara, Trivandrum, Kerala 695013",
  mapsUrl: "https://maps.app.goo.gl/DsubPMYyL3UiSdzK9",
  events: [{
    time: "11:30 AM – 12:30 PM",
    title: "Nikah Ceremony",
    description: "Join Umar Kamaal and Shana Fathima as they begin their new chapter."
  }]
};
document.getElementById("date-detail").textContent = wedding.dateLabel;
document.getElementById("time-detail").textContent = wedding.timeLabel;
document.getElementById("venue-detail").textContent = wedding.venueName;
document.getElementById("venue-address").textContent = wedding.venueAddress;
document.getElementById("maps-button").href = wedding.mapsUrl;

const target = new Date(wedding.dateTime).getTime();
function updateCountdown() {
  const distance = target - Date.now();
  const values = distance <= 0 ? [0,0,0,0] : [
    Math.floor(distance/86400000), Math.floor(distance/3600000)%24,
    Math.floor(distance/60000)%60, Math.floor(distance/1000)%60
  ];
  ["days","hours","minutes","seconds"].forEach((id,i) => document.getElementById(id).textContent = values[i]);
}
updateCountdown(); setInterval(updateCountdown,1000);

document.getElementById("event-list").innerHTML = wedding.events.map(e =>
  `<article class="event"><div class="event-time">${e.time}</div><div class="event-marker"></div><div><h3>${e.title}</h3><p>${e.description}</p></div></article>`
).join("");

document.getElementById("calendar-button").addEventListener("click", () => {
  const start = new Date(wedding.dateTime), end = new Date(start.getTime()+60*60*1000);
  const fmt = d => d.toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"");
  const url = new URL("https://calendar.google.com/calendar/render");
  url.searchParams.set("action","TEMPLATE");
  url.searchParams.set("text","Nikah | Umar Kamaal & Shana Fathima");
  url.searchParams.set("dates",`${fmt(start)}/${fmt(end)}`);
  url.searchParams.set("details","We look forward to celebrating with you!");
  url.searchParams.set("location",wedding.venueAddress);
  window.open(url.toString(),"_blank","noopener");
});


// Static-site theme selector. Open with ?admin=1. This is not authentication.
const themeNames={"royal-gold":"Royal Islamic Gold","sage-garden":"Sage Garden","royal-burgundy":"Royal Burgundy","minimal-elegance":"Minimal Elegance","midnight-royal":"Midnight Royal","blush-romance":"Blush Romance"};
const allowedThemes=Object.keys(themeNames);
const themePanel=document.getElementById("admin-theme-panel");
const themeSelect=document.getElementById("theme-select");
const adminMode=new URLSearchParams(window.location.search).get("admin")==="1";
const feedback=document.getElementById("admin-feedback");
function applyTheme(theme){const safe=allowedThemes.includes(theme)?theme:"royal-gold";document.body.dataset.theme=safe;themeSelect.value=safe;}
if(adminMode){document.body.classList.add("admin-mode");themePanel.hidden=false;applyTheme(localStorage.getItem("wedding-admin-theme")||document.body.dataset.theme||"royal-gold");}
else{applyTheme(document.body.dataset.theme||"royal-gold");}
themeSelect.addEventListener("change",()=>{applyTheme(themeSelect.value);feedback.textContent=`Previewing ${themeNames[themeSelect.value]}. Save preview to keep it in this browser.`;});
document.getElementById("admin-close").addEventListener("click",()=>{themePanel.hidden=true;});
document.getElementById("save-theme").addEventListener("click",()=>{localStorage.setItem("wedding-admin-theme",themeSelect.value);applyTheme(themeSelect.value);feedback.textContent=`${themeNames[themeSelect.value]} saved as your admin preview in this browser.`;});
document.getElementById("copy-theme-setting").addEventListener("click",async()=>{const setting=`<body data-theme="${themeSelect.value}">`;try{await navigator.clipboard.writeText(setting);feedback.textContent=`Copied ${setting} — replace the body tag setting in index.html, then redeploy.`;}catch{feedback.textContent=`Set this in index.html and redeploy: ${setting}`;}});
