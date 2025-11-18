//! evenements stockés 
let events = JSON.parse(localStorage.getItem("events")) || {}; 

let today = new Date(); 
let currentYear = today.getFullYear(); 
let currentMonth = today.getMonth(); 

//var pour suppression 
let selectedDate = null; 
let selectedTitle = null; 


//! Afficher le calendrier 

