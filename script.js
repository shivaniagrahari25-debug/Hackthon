function login() {
    let name = document.getElementById("name").value;
    if (name === "") {
        alert("please enter your name");
        return;
    }
    localStorage.setItem("student", name);
    window.location.href = "dashboard.html";
}
window.onload = function () {
    let name = localStorage.getItem("student");
    if (name) {
        let welcome = document.getElementById("welcome");
        if (welcome) {
            welcome.innerText = "welcome " + name;
        }
        showAttendance();

    }
};
function markAttendance () {
    let data = JSON.parse(localStorage.getItem("attendance")) || [];
    let now = new Date();
    let today = now.toDateString();
    let alreadyMarked = data.some(item => item.name === localStorage.getItem("student") && new  Date(item.time).toDateString() === today
);
if (alreadyMarked) {
    alert("Attendance already marked today");
    return;
}
let record = {
    name: localStorage.getItem("student"),
    time: now.toLocaleString()
};
data.push(record);

  localStorage.setItem("attendance", JSON.stringify(data));

  showAttendance();
}


function showAttendance() {
  let list = document.getElementById("list");

  if (!list) return;

  list.innerHTML = "";

  let data = JSON.parse(localStorage.getItem("attendance")) || [];
  data.forEach((item, index) => {
    let li = document.createElement("li");
    li.innerText = item.name + " - " + item.time;
    let btn = document.createElement("button");
    btn.innerText = "Delete";
    btn.onclick = function () {
        deleteAttendance(index);

    };
    li.appendChild(btn);
    list.appendChild(li);
  });``
}
function deleteAttendance(index){
let data = JSON.parse(localStorage.getItem("attendance")) || [];
data.splice(index, 1);
localStorage.setItem("attendance", JSON.stringify(data));
showAttendance();
}


