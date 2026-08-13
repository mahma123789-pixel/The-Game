// ==========================
// Elements
// ==========================

const box = document.getElementById("mysteryBox");
const key = document.getElementById("hiddenKey");
const message = document.getElementById("message");
const finalScreen = document.getElementById("finalScreen");


// ==========================
// Click On Box
// ==========================

box.addEventListener("click", function(){

    // إضاءة الصندوق
    box.classList.add("box-active");


    // بعد إضاءة الصندوق
    setTimeout(function(){

        // إظهار المفتاح
        key.classList.add("key-show");

        // إظهار الرسالة
        message.classList.add("message-show");

    }, 1200);

});


// ==========================
// Click On Key
// ==========================

key.addEventListener("click", function(){

    // منع الضغط أكثر من مرة
    key.style.pointerEvents = "none";


    // تشغيل أنيميشن المفتاح
    key.classList.add("key-click");


    // بعد اختفاء المفتاح
    setTimeout(function(){

        // إظهار الشاشة النهائية
        finalScreen.classList.add("show");

    }, 900);

});