const events=[
{id:1,title:"Football Match",category:"Sports",date:"2026-06-10",location:"Netaji Stadium",desc:"Neighborhood football tournament.",img:"https://picsum.photos/id/1058/400/250",fee:"₹150",seats:12},
{id:2,title:"Baking Seminar",category:"Education",date:"2026-06-14",location:"Community Hall",desc:"Dessert decoration workshop.",img:"https://picsum.photos/id/488/400/250",fee:"Free",seats:4},
{id:3,title:"Music Night",category:"Music",date:"2026-06-18",location:"Lake Side",desc:"Acoustic live concert.",img:"https://picsum.photos/id/453/400/250",fee:"₹200",seats:0},
{id:4,title:"Yoga Camp",category:"Health",date:"2026-06-22",location:"Health Clinic",desc:"Medical checkup and yoga.",img:"https://picsum.photos/id/840/400/250",fee:"Free",seats:25},
{id:5,title:"Tree Planting",category:"Environment",date:"2026-06-28",location:"Riverside",desc:"Community plantation drive.",img:"https://picsum.photos/id/306/400/250",fee:"Free",seats:40},
{id:6,title:"Craft Showcase",category:"Cultural",date:"2026-07-02",location:"Municipal Hall",desc:"Art and craft exhibition.",img:"https://picsum.photos/id/225/400/250",fee:"₹100",seats:18}
];

const menu=document.getElementById("menuToggle"),
links=document.getElementById("navLinks"),
container=document.getElementById("eventsContainer"),
search=document.getElementById("searchBox"),
filter=document.getElementById("categoryFilter"),
form=document.getElementById("registrationForm"),
eventSelect=document.getElementById("regEvent"),
fee=document.getElementById("feeDisplay"),
msg=document.getElementById("regMessage"),
counter=document.getElementById("charCounter"),
output=document.getElementById("formOutput"),
geoBtn=document.getElementById("findNearbyBtn"),
geoOut=document.getElementById("geoOutput"),
back=document.getElementById("backToTop");

window.onload=()=>{
render(events);
animateCounters();
loadSaved();
reveal();
};

menu.onclick=()=>links.classList.toggle("active");

document.querySelectorAll(".nav-links a").forEach(a=>{
a.onclick=()=>links.classList.remove("active");
});

function render(data){
container.innerHTML="";
if(!data.length){
container.innerHTML="<p>No events found.</p>";
return;
}
data.forEach(e=>{
container.innerHTML+=`
<div class="event-card">
<img src="${e.img}">
<div class="event-details">
<span class="event-tag">${e.category}</span>
<h3>${e.title}</h3>
<p class="event-meta">${e.date} | ${e.location}</p>
<p>${e.desc}</p>
<div class="event-info-line">${e.fee} | ${e.seats?e.seats+" seats":"Sold Out"}</div>
${e.seats?`<a href="#register" class="btn btn-primary btn-block" onclick="selectCategory('${e.category}')">Register</a>`:`<button class="btn btn-block" disabled>Full</button>`}
</div></div>`;
});
}

function filterEvents(){
let txt=search.value.toLowerCase(),
cat=filter.value;

render(events.filter(e=>
(e.title.toLowerCase().includes(txt)||e.desc.toLowerCase().includes(txt))
&&(cat==="all"||e.category===cat)
));
}

search.onkeyup=filterEvents;
filter.onchange=filterEvents;

function selectCategory(cat){
eventSelect.value=cat;
eventSelect.onchange();
}

function animateCounters(){
document.querySelectorAll(".counter-val").forEach(c=>{
let target=+c.dataset.target,val=0;
let timer=setInterval(()=>{
val+=Math.ceil(target/30);
if(val>=target){
c.innerText=target+"+";
clearInterval(timer);
}else c.innerText=val;
},40);
});
}

const video=document.getElementById("promoVideo"),
videoMsg=document.getElementById("videoMessage");

if(video) video.oncanplay=()=>videoMsg.innerText="✓ Video Ready";

eventSelect.onchange=()=>{
const fees={
Sports:"₹150",
Music:"₹200",
Cultural:"₹100"
};
fee.innerText=`Registration Fee: ${fees[eventSelect.value]||"Free"}`;
localStorage.setItem("cat",eventSelect.value);
};

msg.oninput=()=>{
counter.innerText=`${msg.value.length}/250`;
sessionStorage.setItem("draft",msg.value);
};

function phoneValid(){
let phone=document.getElementById("regPhone").value.trim();
let err=document.getElementById("phoneError");
let ok=/^\d{10}$/.test(phone);
err.innerText=ok?"":"Enter 10 digit phone number";
return ok;
}

document.getElementById("regPhone").onblur=phoneValid;

function loadSaved(){
if(localStorage.getItem("cat")){
eventSelect.value=localStorage.getItem("cat");
eventSelect.onchange();
}
if(sessionStorage.getItem("draft")){
msg.value=sessionStorage.getItem("draft");
msg.oninput();
}
}

document.getElementById("clearPrefBtn").onclick=()=>{
localStorage.clear();
sessionStorage.clear();
form.reset();
fee.innerText="Select event category";
counter.innerText="0/250";
output.innerHTML="";
};

form.onsubmit=e=>{
e.preventDefault();

let name=regName.value.trim(),
email=regEmail.value.trim(),
date=regDate.value,
event=eventSelect.value;

nameError.innerText=name?"":"Required";
emailError.innerText=email.includes("@")?"":"Invalid Email";
dateError.innerText=date?"":"Required";
eventError.innerText=event?"":"Required";

if(name&&email.includes("@")&&date&&event&&phoneValid()){
output.style.color="green";
output.innerText=`Booking Successful for ${name}`;
form.reset();
}else{
output.style.color="red";
output.innerText="Please correct the errors";
}
};

window.onbeforeunload=()=>{
if(regName.value) return "Unsaved changes";
};

geoBtn.onclick=()=>{
if(!navigator.geolocation){
geoOut.innerText="Geolocation not supported";
return;
}
geoOut.innerText="Locating...";
navigator.geolocation.getCurrentPosition(
p=>geoOut.innerHTML=`Lat: ${p.coords.latitude.toFixed(2)} | Lon: ${p.coords.longitude.toFixed(2)}`,
()=>geoOut.innerText="Permission denied"
);
};

const modal=document.getElementById("imageModal"),
modalImg=document.getElementById("modalTargetImg"),
caption=document.getElementById("modalCaption");

document.querySelectorAll(".gal-img").forEach(img=>{
img.ondblclick=()=>{
modal.style.display="block";
modalImg.src=img.src;
caption.innerText=img.alt;
};
});

closeModal.onclick=()=>modal.style.display="none";

window.addEventListener("click",e=>{
if(e.target===modal) modal.style.display="none";
});

function reveal(){
document.querySelectorAll(".reveal").forEach(el=>{
if(el.getBoundingClientRect().top<window.innerHeight-50)
el.classList.add("visible");
});
}

window.onscroll=()=>{
reveal();
back.style.display=window.scrollY>250?"block":"none";
};

back.onclick=()=>{
window.scrollTo({top:0,behavior:"smooth"});
};