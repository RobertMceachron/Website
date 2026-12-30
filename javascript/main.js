function timeGrabber() {
    document.getElementById("clock")
        .innerHTML = time;
}

const grab = new Date();
const time = grab.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit'
});


// Start Button
function showApplicationLauncher() {
    var x = document.getElementById("applicationLauncher");
    if (x.style.display === "none") {
        x.style.display = "block";
    } else {
        x.style.display = "none";
    }
}


// About
function showAbout() {
    var x = document.getElementById("aboutTab");
    var y = document.getElementById("taskbarAppAbout");
    var z = document.getElementById("applicationLauncher")
    if (x.style.display === "none") {
        x.style.display = "block";
        y.style.display = "block";
        z.style.display = "none";

    } else {
        x.style.display = "none";
        y.style.display = "none";
        z.style.display = "none";
    }
}
function minMaxAbout() {
    var x = document.getElementById("aboutTab");
    var y = document.getElementById("taskbarAppAbout");
    var z = document.getElementById("applicationLauncher")
    if (x.style.display === "none") {
        x.style.display = "block";
        y.style.backgroundColor = "#c3c3c3";
    } else {
        x.style.display = "none";
        y.style.backgroundColor = "#959595";
    }
}


// CV
function showCV() {
    var x = document.getElementById("cvTab");
    var y = document.getElementById("taskbarAppCV");
    var z = document.getElementById("applicationLauncher")
    if (x.style.display === "none") {
        x.style.display = "block";
        y.style.display = "block";
        z.style.display = "none";
    } else {
        x.style.display = "none";
        y.style.display = "none";
        z.style.display = "none";
    }
}
function minxMaxCV() {
    var x = document.getElementById("cvTab");
    var y = document.getElementById("taskbarAppCV");
    if (x.style.display === "none") {
        x.style.display = "block";
        y.style.backgroundColor = "#c3c3c3";
        y.style.display = "block";
    } else {
        x.style.display = "none";
        y.style.backgroundColor = "#959595";
        y.style.display = "block";
    }
}


// Code Repository
function showCodeRepo() {
    var x = document.getElementById("codeRepoTab");
    var y = document.getElementById("taskbarAppCodeRepo");
    var z = document.getElementById("applicationLauncher")
    if (x.style.display === "none") {
        x.style.display = "block";
        y.style.display = "block";
        z.style.display = "none";
    } else {
        x.style.display = "none";
        y.style.display = "none";
        z.style.display = "none";
    }
}
function minxMaxCodeRepo() {
    var x = document.getElementById("codeRepoTab");
    var y = document.getElementById("taskbarAppCodeRepo");
    if (x.style.display === "none") {
        x.style.display = "block";
        y.style.backgroundColor = "#c3c3c3";
        y.style.display = "block";
    } else {
        x.style.display = "none";
        y.style.backgroundColor = "#959595";
        y.style.display = "block";
    }
}

// YouTube
function showPopupYoutube() {
    var x = document.getElementById("popupYoutube");
    var z = document.getElementById("applicationLauncher")
    if (x.style.display === "none") {
        x.style.display = "block";
        z.style.display = "none";
    } else {
        x.style.display = "none";
        z.style.display = "none";
    }
}


// Drag Logic
document.querySelectorAll(".tabContainer").forEach(dragElement);
dragElement(document.getElementById("tabContainer"));
function dragElement(elmnt) {
    var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
    if (document.getElementById(elmnt.id + "Header")) {
        // if present, the header is where you move the DIV from:
        document.getElementById(elmnt.id + "Header").onmousedown = dragMouseDown;
    } else {
        elmnt.onmousedown = dragMouseDown;
    }

    function dragMouseDown(e) {
        e = e || window.event;
        e.preventDefault();
        // get the mouse cursor position at startup:
        pos3 = e.clientX;
        pos4 = e.clientY;
        document.onmouseup = closeDragElement;
        // call a function whenever the cursor moves:
        document.onmousemove = elementDrag;
    }

    function elementDrag(e) {
        e = e || window.event;
        e.preventDefault();
        // calculate the new cursor position:
        pos1 = pos3 - e.clientX;
        pos2 = pos4 - e.clientY;
        pos3 = e.clientX;
        pos4 = e.clientY;
        // set the element's new position:
        elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
        elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
    }

    function closeDragElement() {
        // stop moving when mouse button is released:
        document.onmouseup = null;
        document.onmousemove = null;
    }
}
