//tennary q 1-5 first
const prompt= require ('prompt-sync')();
//q1

let tempurture= parseInt(prompt("What is the tempurture in F "));
let result = tempurture>90 ? "It is Warmer than usual" : "It is a normal temp";
console.log(result );

//q2

let discounteligibilty= parseInt(prompt("What is the price? "));
let result2 = discounteligibilty>=100 ? "10% discount" : "No discount";
console.log(result2);

//q3

let ticketprice= parseInt(prompt("How old are you? "));
let result3 = ticketprice>=12 ? "Ticket is $15" : "Your ticket is $8";
console.log(result3);

//q4
let dotw=prompt("Enter the first intial of the day of the week: ");
let result4 = dotw==="m" || dotw==="t" || dotw==="w" || dotw==="f" ? "It is a weekday" : "Its the weekend";
console.log(result4);

//q5

let agecategory= parseInt(prompt("How old are you? "));
let result5 = agecategory<12 ? "child" : agecategory<20? "Teen" : agecategory<60 ? "Adult": "senior";
console.log(result5);




//If else questions 1-10

//q1

let tempclassification= parseint(prompt("What is the tempurture in celcius: "))
if(tempclassification>30){
    console.log("Hot")
    }
    else if (tempclassification>20){
    console.log("Warm")
    }
    else if (tempclassification>10){
    console.log("cool")
    }
    else{
    console.log("cold")
    }

//q2
let score = parseInt(prompt("Enter your day of the week #: "))
    if(score=1){
    console.log("Sunday")
    }
    else{
    if(score= 2){
    console.log("Monday")
    }
    else{
    if(score=3){
    console.log("Tuesday")
    }
    else{
    if(score=4){
    console.log("Wednesday")
    }
    else{
    if(score=5){
    console.log("Thursday")
    }
    else{
    if(score=6){
    console.log("Friday")
    }
    else{
    if(score=7){
    console.log("Saturday")
}
}
}
}                  
}
}
}


//q3
let agegroup = parseInt(prompt("Enter your age to classify: "))
if(agegroup>=30){
    if(agegroup>=60){
    console.log("Senior")
    }
    else{
    if(agegroup>= 20){
    console.log("Adult")
    }
    else{
    if(agegroup>=13){
    console.log("Teenager")
    }
    else{  
    console.log("Child")
    }
    }
    }
    }


//q4
let BMI = parseInt(prompt("Enter your BMI: "))
if(BMI>=30){
    console.log("Obese")
    }
    else{
    if(BMI>= 25){
    console.log("Overweight")
    }
    else{
    if(BMI>=18.5){
    console.log("Normal weight")
    }
    else{  
    console.log(" Underweight")
    }
    }
    }


//q5
let lightcolor = prompt("color of the light: ")
    if(lightcolor=="green"){
        console.log("Go")
    }
    else{
    if(lightcolor=="yellow" ){
    console.log("Slow Down")
    }
    else{
    if(lightcolor=="red"){
    console.log("Stop")
    }
    else{  
    console.log("Invailid")
    }
    }
    }




//q6
    let monthnumber = parseInt(prompt("Enter the month #: "))
    if(monthnumber==12 || monthnumber==1 || monthnumber==2 ){
        console.log("Winter")
    }
    else{
    if(monthnumber==3 || monthnumber==4 || monthnumber==5 ){
    console.log("Spring")
    }
    else{
    if(monthnumber==6 || monthnumber==7 || monthnumber==8 ){
    console.log("summer")
    }
    else{  
    console.log("fall")
    }
    }
    }


//q7
    let watertemp = parseInt(prompt("Enter your water temp: "))
    if(watertemp >= 100){
        console.log("Steam")
    }
    else{
    if(watertemp >= 0){
    console.log("Water")
    }
    else{
    console.log("Ice")
    }
    }


//q8
    let annualincome = parseInt(prompt("Enter your anual income-no commas: "))
    if(annualincome >= 100000){
    console.log("40%")
    }
    else{
    if(annualincome >= 60001){
    console.log("30%")
    }
    else{
    if(annualincome >= 30001){
    console.log("20%")
    }
    else{
    if(annualincome>=10001) {  
    console.log("10%")
    }
    else{
    console.log("None")
    }
    }
    }
    }


//q9
let systolic = parseInt(prompt("Enter your Systolic: "))
let diastolic = parseInt(prompt("Enter your Diastolic: "))
if(systolic > 180 || diastolic>120){
    console.log("Hypertensive Crisis")
}
else{
    if(systolic > 140 || diastolic > 90){
    console.log("High BP Stage 2")
    }
    else{
    if(systolic > 130 || diastolic > 80){
    console.log("High BP Stage 1")
    }
    else{
    if(systolic > 120 && diastolic < 80){
    console.log("Elevated")
    }
    else{
    if(systolic < 120 && diastolic < 80){
    console.log("Normal")
    }
    }
    }
    }
    }


//q10

let creditscore = parseInt(prompt("Your credit score: "))
if(creditscore >= 800 && score<=850){
    console.log("Exeptional")
}
else{
    if(creditscore >= 740){
    console.log("Very Good")
    }
    else{
    if(creditscore >= 670){
    console.log("Good")
    }
    else{
    if(creditscore >= 580){
    console.log("Fair")
    }
    else{
    if(creditscore>=300) {  
    console.log("Poor")
    }
    else{
    console.log("Invalid")
    }
    }
    }
    }
    }
