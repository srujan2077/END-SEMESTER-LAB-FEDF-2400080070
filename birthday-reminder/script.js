const students = [
  { name: "Daemon", dob: "2004-11-28" },
  { name: "Srujan",   "dob": "2003-05-10" },
  { name: "Max", dob: "2002-11-28" }
];

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.innerText = msg;
  toast.classList.add("show");

  setTimeout(() => toast.classList.remove("show"), 3000);
}

function checkBirthday() {
  const today = new Date();
  const tm = today.getMonth() + 1;
  const td = today.getDate();

  students.forEach(s => {
    const d = new Date(s.dob);
    if ((d.getMonth() + 1) === tm && d.getDate() === td) {
     
      showToast(`🎉 Today is ${s.name}'s Birthday!`);
    }
  });
}

checkBirthday();
