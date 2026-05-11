const questions = [

{ question:"کیبورد چیست؟", answers:["برای نوشتن","برای خوردن","برای خواب"], correct:0 },
{ question:"موس چیست؟", answers:["برای کلیک","برای آشپزی","برای نقاشی روی کاغذ"], correct:0 },
{ question:"کامپیوتر چیست؟", answers:["دستگاه هوشمند","غذا","کتاب"], correct:0 },
{ question:"مانیتور چیست؟", answers:["صفحه نمایش","صندلی","دروازه"], correct:0 },
{ question:"CPU چیست؟", answers:["مغز کامپیوتر","کاغذ","موس"], correct:0 },
{ question:"ورد چیست؟", answers:["نوشتن متن","بازی","عکس"], correct:0 },
{ question:"اینترنت چیست؟", answers:["شبکه جهانی","غذا","ماشین"], correct:0 },
{ question:"فایل چیست؟", answers:["معلومات ذخیره شده","آب","صدا"], correct:0 },
{ question:"پرینتر چیست؟", answers:["چاپ کننده","تلویزیون","بازی"], correct:0 },
{ question:"لپ‌تاپ چیست؟", answers:["کامپیوتر قابل حمل","کفش","کتاب"], correct:0 }

];

let currentQuestion = 0;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const messageEl = document.getElementById("message");

const layer1 = document.getElementById("layer1");
const layer2 = document.getElementById("layer2");
const layer3 = document.getElementById("layer3");
const candle = document.getElementById("candle");

function showQuestion(){

    const q = questions[currentQuestion];

    questionEl.innerText = q.question;
    answersEl.innerHTML = "";

    q.answers.forEach(function(answer,index){

        const btn = document.createElement("button");
        btn.innerText = answer;

        btn.onclick = function(){
            checkAnswer(index);
        };

        answersEl.appendChild(btn);

    });

}

function wrongAnswer(){

    document.querySelector(".question-box").style.display = "none";

    messageEl.innerHTML = "😢 شما موفق به کامل کردن کیک نشدید! دوباره تلاش کنید.";

    layer1.style.display = "none";
    layer2.style.display = "none";
    layer3.style.display = "none";
    candle.style.display = "none";

}

function checkAnswer(index){

    const q = questions[currentQuestion];

    if(index !== q.correct){
        wrongAnswer();
        return;
    }

    // اگر درست بود کیک مرحله‌ای ساخته شود
    if(currentQuestion === 0) layer1.style.display = "block";
    if(currentQuestion === 3) layer2.style.display = "block";
    if(currentQuestion === 6) layer3.style.display = "block";
    if(currentQuestion === 9) candle.style.display = "block";

    currentQuestion++;

    if(currentQuestion < questions.length){

        setTimeout(showQuestion,500);

    }else{

        finishGame();

    }

}

function finishGame(){

    document.querySelector(".question-box").style.display = "none";

    messageEl.innerHTML = "🎉 آفرین! شما موفق شدید کیک کامل و خوشمزه بپزید 🍰";

}

showQuestion();