const questions = [
{question:"کیبورد چیست؟",answers:["نوشتن","غذا","ماشین"],correct:0},
{question:"موس چیست؟",answers:["کلیک","آشپزی","خواب"],correct:0},
{question:"CPU چیست؟",answers:["مغز کامپیوتر","کفش","کتاب"],correct:0},
{question:"مانیتور چیست؟",answers:["صفحه نمایش","درخت","آب"],correct:0},
{question:"ورد چیست؟",answers:["نوشتن متن","بازی","غذا"],correct:0},
{question:"اینترنت چیست؟",answers:["شبکه جهانی","سنگ","چوب"],correct:0},
{question:"پرینتر چیست؟",answers:["چاپ","ماشین","کاغذ"],correct:0},
{question:"فایل چیست؟",answers:["اطلاعات ذخیره","آب","کفش"],correct:0},
{question:"لپ‌تاپ چیست؟",answers:["کامپیوتر قابل حمل","درخت","خانه"],correct:0},
{question:"اسپیکر چیست؟",answers:["صدا","نور","آب"],correct:0}
];

let current=0;
let score=10;

const q=document.getElementById("question");
const a=document.getElementById("answers");
const msg=document.getElementById("message");
const stars=document.getElementById("stars");

const l1=document.getElementById("layer1");
const l2=document.getElementById("layer2");
const l3=document.getElementById("layer3");
const c=document.getElementById("candle");

const best=document.getElementById("bestScore");
best.innerText=localStorage.getItem("best")||0;

/* شروع */
function startGame(){
    document.getElementById("startScreen").style.display="none";
    show();
}

/* ریست */
function restartGame(){
    location.reload();
}

/* صدا */
function beep(){
    let ctx=new AudioContext();
    let o=ctx.createOscillator();
    o.connect(ctx.destination);
    o.frequency.value=600;
    o.start();
    setTimeout(()=>o.stop(),120);
}

/* ستاره */
function updateStars(){
    stars.innerHTML="⭐".repeat(score);
}

/* سوال */
function show(){
    let x=questions[current];
    q.innerText=x.question;
    a.innerHTML="";

    x.answers.forEach((t,i)=>{
        let b=document.createElement("button");
        b.innerText=t;
        b.onclick=()=>check(i);
        a.appendChild(b);
    });
}

/* باخت */
function lose(){
    msg.innerHTML="😢 شما موفق نشدید کیک را کامل کنید!";
    a.innerHTML="";
}

/* برد */
function win(){
    msg.innerHTML="🎉 کیک کامل شد!";
    a.innerHTML="";

    let bestScore=localStorage.getItem("best")||0;
    if(score>bestScore){
        localStorage.setItem("best",score);
    }
}

/* چک */
function check(i){
    if(i!==questions[current].correct){
        lose();
        return;
    }

    beep();
    score--;
    updateStars();

    if(current===0)l1.style.display="block";
    if(current===3)l2.style.display="block";
    if(current===6)l3.style.display="block";
    if(current===9)c.style.display="block";

    current++;

    if(current<questions.length){
        setTimeout(show,400);
    }else{
        win();
    }
}
