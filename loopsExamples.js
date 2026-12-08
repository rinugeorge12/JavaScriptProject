/*
Syntax
for(initialize; condition; increment/decrement){
code
}
*/

for(let i=1; i<=10; i++){
    console.log(i);
}

//while loop

let j = 1;
while(j <= 10){
    console.log(j);
    j++;
}

let k = 10;
while(k >= 1){
    console.log(k);
    k--;
}

//do...while loop

let a = 10;
do{
    console.log("Hello JavaScript");
    a++;
}while(a <= 5);

let b = 2;
do{
    console.log("Hello JavaScript");
    b++;
}while(b <= 5);

//break statement

for(let c=1; c<=10; c++){
    if(c === 5){
        break;
    }
    console.log(c);
}

//continue statement

for(let d=1; d<=10; d++){
    if(d === 5){
        continue;
    }
    console.log(d);
}
