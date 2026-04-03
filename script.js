/* ================= CONTROL ================= */
const video = document.getElementById("bgVideo");
const clickText = document.getElementById("clickText");
const soundBox = document.getElementById("soundBox"); 
const infoCard = document.getElementById("infoCard");

video.volume = 1;

/* ================= CONTROL ================= */
clickText.addEventListener("click", () => {
    // 1. ซ่อนตัวหนังสือทันที
    clickText.classList.add("hide");
    
    // 2. เริ่มเล่นวิดีโอ (แต่ยังเบลออยู่)
    video.play();

    // 3. รอจังหวะ (0.3 วินาที) แล้วให้ Card กับ วิดีโอที่ชัดขึ้นมาพร้อมกัน
    setTimeout(() => {
        // วิดีโอเริ่มหายเบลอ (จาก blur 10px ไป 0)
        video.classList.add("playing"); 
        
        // Card ปรากฏขึ้นมา และจะ "เบลอพื้นหลังวิดีโอ" เฉพาะส่วนที่มันทับอยู่ทันที
        infoCard.classList.add("show");
        soundBox.classList.add("show");
    }, 300); 
});