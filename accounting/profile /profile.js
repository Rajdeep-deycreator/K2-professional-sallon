document.addEventListener("DOMContentLoaded", function() {

    var tabBtns = document.querySelectorAll('.tab-btn');
    var tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            var target = btn.dataset.tab;

            tabBtns.forEach(function(b) {
                b.classList.remove('active');
            });

            tabContents.forEach(function(c) {
                c.classList.remove('active');
            });

            btn.classList.add('active');
            document.getElementById(target).classList.add('active');
        });
    });
    retriveService()
    retrivePreviousService()
    retrieveMembership()

});

var profileName= document.getElementById("profileName")
profileName.innerHTML=name
var profileEmail=document.getElementById("profileEmail")
profileEmail.innerHTML= localStorage.getItem("K2Email")

function logout(param) {
    auth.signOut()
    localStorage.removeItem("loginStatus")
    localStorage.removeItem("K2Email")
    window.location.replace("/")
}
function retriveService(){
    var current=document.getElementById("currentBookingsList")
    db.collection("Users").doc(email). collection("active_booking").where("status","==","active").get().then((data)=>{
        current.innerHTML=""
        data.forEach((information)=>{
            var card=document.createElement('div')
            var data=information.data()
            console.log(data)
            var servic= Object.entries(data.servic).map(([name,price])=>`${name}:₹${price}`).join("br")
            card.innerHTML=`<h1><span>${information.id}</span></h1><div id="serviceSummary"<p>Service:<br>${servic}<br></div>Ammount:<span>\t ${data.totalamount}</span></p>`
            card.id="serviceCard"
        
            current.appendChild(card)
        })
    }).catch((error)=>{
        console.log(error.message)
    })
}

function retrivePreviousService(){
    var previous=document.getElementById("previousBookingsList")
    db.collection("Users").doc(email). collection("active_booking").where("status","==","finished").get().then((data)=>{
        previous.innerHTML=""
        data.forEach((information)=>{
            var card=document.createElement('div')
            var data=information.data()
            console.log(data)
            var servic= Object.entries(data.servic).map(([name,price])=>`${name}:₹${price}`).join("br")
            card.innerHTML=`<h1><span>\t ${information.id}</span></h1><div id="serviceSummary"><p>Service:<br>${servic}<br></div>Ammount:<span>${data.totalamount}</span><br><br><a style='color:#ffb066' href='https://www.google.com/maps/search/?api=1&query=K2+Professional+Family+Salon+%26+Academy+Siliguri&query_place_id=1778309569596309'>Leave A review 😊</a></p>`
            card.id="serviceCard"
        
            previous.appendChild(card)
        })
    }).catch((error)=>{
        console.log(error.message)
    })
}
function retrieveMembership () {
    db.collection("Users").doc(email).get().then((data)=>{
        var membership=data.data().membership 
        if (membership != "undefined"){
            var validity=data.data().validity 
            var validitydate= new Date(validity)
            validitydate.setHours(0,0,0,0)
            var today= new Date
            today.setHours(0,0,0,0)
            console.log( "validity "+validitydate+" today "+today)
            if(today<=validitydate){
                var parentCard=document.getElementById("membershipCards")
                parentCard.innerHTML="<div class='membership-card "+membership+"'><h4> Active Membership</h4><h5><ul><li>Current Plan: <span class='tag'>"+membership+"<li> Valit till: "+validity+"<li>status: Active <li> Discount Rate:"+data.data().discount+"% </ul></h5></div>"
            } 
            else{
                console.log("expired")
                var parentCard=document.getElementById("membershipCards")
                parentCard.innerHTML+="<h2>Past Membership</h4><div class='membership-card "+membership+"'><h4> Active Membership</h4><h5><ul><li>Current Plan: <span class='tag'>"+membership+"<li> Valit till: "+validity+"<li>status: Active <li> Discount Rate:"+data.data().discount+"% </ul></h5></div>"
            }
    }
    })
}
