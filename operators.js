//section1
//1.
console.log("9" > "100");  //string comparsion     
console.log(9 > "100");   //number and string comparsion     
console.log("5" == 5 && "5" === 5); //loose equailty and strict equlity
console.log(null == 0);        //null comparsion
console.log(undefined == null); //undefined and null comparsion

//2.option c is answer
//a+=b adds 
//a=+b assings poitive b to a

//3.
let a = 5;
console.log(a == "5");// output is true

//section2

//1.
console.log(0 && "hello");//and operator 
console.log("world" || 0);//or operator
console.log(null || undefined && "JS");//or operator
console.log(" " && 55 && [] && "done");//and operator

//2.
console.log(true && false);//output is false

//section3

//1.
let x=10//let x = 10; 
console.log(x+=5);//x = x + 5; 
console.log(x-=3);//x = x - 3;
console.log(x*=2);//x = x * 2;


//2.
let p = 7; 
let q = 12; 
let r = 5;    

p = p & r;   
q = q | r;                                  
r = r ^ p;                                  

console.log(p, q, r);// final value 5 13 0

//3.
let h = 4, b = "6", c = 2;
console.log(h + b * c);// output is 16

//4.
let e = 4, f = "6", g = 2;
console.log((e+ f) * g);// output is 92
 
//5.
let A = 4, B = "6", C = 2;
console.log(A++ + --C + B);// output is 56

