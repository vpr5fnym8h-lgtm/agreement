const button = document.getElementById("signButton");

button.addEventListener("click", () => {

    const partnerName = document.getElementById("partnerName");
    const partnerSign = document.getElementById("partnerSign");
    const agree = document.getElementById("agree");

    if (
        partnerName.value.trim() === "" ||
        partnerSign.value.trim() === "" ||
        !agree.checked
    ){
        alert("❤️ Please complete all fields.");
        return;
    }

    document.querySelector(".background").style.display = "none";

    const intro = document.getElementById("intro");
    if(intro){
        intro.style.display = "none";
    }

    document.getElementById("successScreen").style.display = "flex";

});