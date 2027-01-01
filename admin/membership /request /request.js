var search = document.getElementById("search");
var container=document.getElementById("data-body")
var email
search.addEventListener("keydown", function (event){
  if(event.key === "Enter"){
     email = search.value.trim().toLowerCase(); // email hamesha lower
    
    if(email === "") return;

    db.collection("Users").doc(email).get()
    .then((doc) => {
      if (doc.exists) {
        console.log("Mil gaya:", doc.data());
        container.innerHTML="<div class='card'><h1>"+doc.data().Name+"</h1><br><p>membership:"+doc.data(). membership+"</p><p>Valid till:"+doc.data().validity+"</p><br><div><input type='button' value='platinum' onclick='addPlatinum()' class='membership-card platinum'><input type='button' value='gold' onclick='addGold()'class='membership-card gold'><input type='button' value='silver' onclick='addSilver()' class='membership-card  silver'></div><p><input type='date' id='date'></p></div>"
        const dateInput = document.getElementById('date');

let d = new Date();
d.setDate(1); // taaki 31 Jan -> 3 March wala scene na ho
d.setMonth(d.getMonth() + 8);

// Aaj ki date wapas set karne ke liye
// Agar aaj 30 hai aur agle mahine me 30 hai toh 30 hi aayega
let today = new Date();
let lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
d.setDate(Math.min(today.getDate(), lastDay));

let yyyy = d.getFullYear();
let mm = String(d.getMonth() + 1).padStart(2, '0');
let dd = String(d.getDate()).padStart(2, '0');

dateInput.value = `${yyyy}-${mm}-${dd}`;
      } else {
        console.log("Is email ka user nahi hai");
      }
    })
    .catch((error) => {
      console.error("Error:", error);
    });
  }
});

function addPlatinum() {
  var data={
    membership:"platinum",
    validity:document.getElementById('date').value,
    discount: 20
  }
  console.log(data)
  db.collection("Users").doc(email).update(data).then(()=>{
    alert(data.membership+" Membership added!")
  }).catch((error)=>{
    alert("Error adding Membership"+ error.message)
  })
}
function addGold() {
  var data={
    membership:"gold",
    validity:document.getElementById('date').value,
    discount: 15
  }
  console.log(data)
  db.collection("Users").doc(email).update(data).then(()=>{
    alert(data.membership+" Membership added!")
  }).catch((error)=>{
    alert("Error adding Membership"+ error.message)
  })
}
function addSilver() {
  var data = {
    membership: "silver",
    validity: document.getElementById('date').value,
    discount: 10
  }
  console.log(data)
  db.collection("Users").doc(email).update(data).then(() => {
    alert(data.membership+" Membership added!")
  }).catch((error) => {
    alert("Error adding Membership" + error.message)
  })
}