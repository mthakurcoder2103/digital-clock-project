function updateClock(){

    let now = new Date();

    let h = String(now.getHours()).padStart(2,'0');
    let m = String(now.getMinutes()).padStart(2,'0');
    let s = String(now.getSeconds()).padStart(2,'0');

    document.getElementById("time").innerHTML =
    `<span class="hours">${h}</span> :
     <span class="minutes">${m}</span> :
     <span class="seconds">${s}</span>`;
}

setInterval(updateClock,1000);
updateClock();