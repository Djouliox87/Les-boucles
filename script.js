for (let i = 0; i < 10 ; i++) {
    
    console.log(i+1)
    
}

for (let i = 0; i < 20; i++) {
    if (i%2 === 0) {
        console.log(i);
    }
    
};

const fruits = ["Pomme","Kiwi","Kiwi","Fraise"]
for (let i = 0; i < fruits.length; i++) {
    console.log(`${i +1} ${fruits[i]}`);
}
const prices =[3, 12, 7, 25, 9]
let totalPrice = 0;

for (const price of prices) {
     totalPrice += price;
    console.log(`Total : ${totalPrice}`);
}

let countdown = 5;
while( countdown>0){
    console.log(countdown);
    countdown--;
}
console.log("Décollage !")