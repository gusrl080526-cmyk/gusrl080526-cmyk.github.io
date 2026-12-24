// let string1;



// string1 = "Hello, World!";
// let string2 = 'Hello, World!';
// console.log(string1);
// console.log(string2);


// string1 = '문자열은 큰따옴표(")로 감싸면 됩니다.';
// string2 = "문자열은 작은따옴표(')로 감싸면 됩니다.";
// console.log(string1);
// console.log(string2);


// let string = '문자열' + " 연결 연산자";
// console.log(string);

// string = '문자열은 큰따옴표(")나' + " 작음따옴표(')로 감싸면 됩니다.";
// console.log(string);


// string = '문자열은 큰따옴표(")나 작은따옴표(\')로 감싸면 됩니다.';


// string = `이스케이프 문자를 이용해서
// 줄 바꿈하고 싶어요`;

// string = `문자열은 큰따옴표(")나
//  작은따옴표(')로 감싸면 됩니다.`;
// console.log(string);


// let dan = 3;
// let gugu = 8;
// let string = `${dan} 곱하기 ${gugu}은 ${dan * gugu}입니다.`;
// console.log(string);

// let sum = 0.1 + 0.2;
// console.log(sum);

// let boolean1 = true;
// let boolean2 = false;
// console.log(boolean1); // true
// console.log(boolean2); // false

// boolean1 = 10 < 20;
// boolean2 = 10 > 20;
// console.log(boolean1); // true
// console.log(boolean2); // false

// let empty;
// console.log(empty); // underfined

// let empty = null;
// console.log(empty); // null

// let koreanScore = 80;
// let englishScore = 70;
// let mathScore = 90;
// let scienceScore = 60;

// let studentScore = [80, 70, 90, 60]; // 국어, 영어, 수학, 과학 점수

// let studentScore = [80, 70, 90, 60]; 
// console.log(studentScore[1]);

// let array = ['abc', 10, true, undefined, null, [], {},function(){}];
// let array = [];

// let studentScore = [80, 70, 90, 60];

// let studentScore = {
//     koreanScore:80,
//     englishScore:70,
//     mathScore:90,
//     scienceScore:60
// };
// console.log(studentScore.koreanScore); //80
// console.log(studentScore['englishScore']); //70

// let sum = 10 + 20; // 30
// console.log(sum);
// let sub = 20-10; // 10
// console.log(sub);
// let multi = 10 * 20; // 200
// console.log(multi);
// let div = 10 / 2; // 5
// console.log(div);
// let remain = 10 % 3; // 1
// console.log(remain);
// let expon = 2 ** 3; // 8(2의 3승)
// console.log(expon);
// let q1 = 10 + 10 * 2;
// let q2 = 10 === 10 || 10 !== "10";
// let q3 = !(10 < 20) && 10 < 20;
// console.log(q2)
// console.log(q3)
// console.log(q1)

// switch(key){
//     case value1:
//         //key가 value1일 때 실행할 블록문
//         break;
//     case value2:
//         //key가 value2일 때 실행할 블록문
//         break;
//     default:
//         //아무것도 일치하지 않을 때 실행할 블록문
//         break;
// }




// let food = "melon";
// switch(food){
//     case "melon":
//         console.log("fruit");
//         break;
//     case "apple":
//         console.log("fruit");
//         break;
//     case "banana":
//         console.log("fruit");
//         break;
//     case "carrot":
//         console.log("vegetable");
//         break;
//     default:
//         console.log("It's not fruits and vegetables.");
//         break;
// }

// let food = "melon";
// switch(food){
//     case "melon":
//     case "apple":
//     case "banana":
//         console.log("fruit");
//         break;
//     case "carrot":
//         console.log("vegetable");
//         break;
//     default:
//         console.log("It's not fruits and vegetables.");
//         break;
// }

// let score = 90;
// if(score >= 90){
//     console.log("A++ 학점");
// }

// let score = 90;
// if(score >= 90 && score <= 100){
//     console.log("A++ 학점");
// }

// let score = 90;
// if(score >= 90 && score < 100){
//     console.log("A++ 학점");
// }

// let score = 90;
// switch(score/10){
//     case 9:
//     // case 90:
//     // case 91:
//     // case 92:
//     // case 93:
//     // case 94:
//     // case 95:
//     // case 96:
//     // case 97:
//     // case 98:
//     // case 99:
//         console.log("A++ 학점");
//     break;
// default:
//     break;
// }

// while(조건식){
//     // 조건식이 참이면 실행
// }

// console.log(1);
// console.log(2);
// console.log(3);
// console.log(4);
// console.log(5);

// let num = 1;
// while(num <= 9999){
//     console.log(num);
//     num++;
// }

// let num = 1;
// while(num <= 9999){
//     console.log(num);
//     num++ //코드가 한 번 반복될 때 마다 num 변수를 1씩 증가시킵니다.
// }
// // do{
// //     //블록문
// // }while(조건식);

// do {
//     console.log("무조건");
//     console.log("한 번은 실행");
// }while(false);

// for(let i = 0; i < 5; i++){
//     console.log(i);
// }

// for(let i = 0; i < 2; i++){
//     console.log(`i: ${i}`);
//     for(let k = 0; k < 2; k++){
//         console.log(`k: ${k}`);
//     }
// }

// let arr = ["banana", "apple", "orange"];
// for(let i = 0; i < arr.length; i++){
//     console.log(arr[i]);
// }

// let obj = {name:"철수", age:"20"};
// for(let key in obj){
//     console.log(key +":" + obj[key]);
// }

// let arr = ["arange", "banana", "apple"];
// for(let index in arr){
//     console.log(index + ": " + arr[index]);
// }

// for(let i = 0; i < 10; i++){
//     console.log(i);
//     if(i === 5) break;
// }

// let obj = {name:"철수", age:20};
// for(let key in obj){
//     if(key === "age") break;
//     console.log(obj[key]);
// }

// for(let i = 1; i <= 10; i++){
//     if(i % 2 === 1) continue;
//     console.log(i);
// }

// for(let i = 1; i <= 9; i++){
//     console.log(`3* ${i} = ${3 * i}`);
// }

// function gugudan(){ // 함수 시작
//     for(let i = 1; i <= 9; i++){
//         console.log(`3 * ${i} = ${3 * i}`);
//     }
// }

// function gugudan(){
//     for(let i = 1; i <= 9; i++){
//         console.log(`3 * ${i} = ${3 * i}`);
//     }
// }
// gugudan();

// const gugudan = function gugudan(){
//     for(let i = 1; i <= 9; i++){
//         console.log(`3 * ${i} = ${3 * i}`);
//     }
// }
// gugudan();

// const gugudan = function(){
//     for(let i=1; i<=9; i++){
//         console.log(`3 * ${i} = ${3 * i}`);
//     }
// };
// gugudan();

// #
// const gugudan = function naming(){
//     for(let i = 1; i <= 9; i++){
//     }
// };
// naming();

// const gugudan = () => {
//     for(let i = 1; i <= 9; i++){
//         console.log(`3 * ${i} = ${3 * i}`);
//     }
// };
// gugudan();

// function gugudan5(){
//     for(let i=1; i<=9; i++){
//         console.log(`5 * ${i} = ${5 * i}`);
//     }
// }
// function gugudan8(){
//     for(let i=1; i<=9; i++){
//         console.log(`8 * ${i} = {8 * i}`);
//     }
// }
 
// function gugudan(dan){
//     for(let i = 1; i <= 9; i++){
//         console.log(`${dan} * ${i} = ${dan * i}`);
//     }
// }
// gugudan(3);
// gugudan(5);
// gugudan(8);

// function sum(a = 10, b = 10){
//     console.log(a, b);
// }
// sum();
// #
// function sum(sum1, sum2){
//     let result = num1 + num2;
//     console.log("inner:" + result);
// }
// sum(10, 20);

// function sum(num1, num2){
//     let result = num1 + num2;
// }
// sum(10, 20);
// console.log("out: " + result);

// function sum(num1,num2){
//     let result = num1 + num2;
//     return result;
// }
// const result = sum(10, 20);
// console.log("out: "+ result);

// function sum(num1, num2){
//     return num1 + num2;
// }
// const result = sum(10, 20);
// console.log("out: "+ result);

// function sum(num1, num2){
//      if(typeof num1 !== "number" || typeof num2 !== "number"){
//         return;
//     }
//     return num1 + num2;
// }
// let result = sum("a", "b");
// console.log("out: " + result);

// const person = {
//     name:"Hong Gildong"
// };

// const person = {
//     name:["Hong", "Gildong"],
//     age:20,
//     isAdult:true
// };

// const person = {
//     name:{
//         firstName:"Gildong",
//         lastName:"Hong"
//     },
//     age:20,
//     isAdult:true,
//     printInfo:function(){
//         console.log('printInfo');
//     }
// };

// const person = {
//     "phone number":"010-000-0000"
// };

// const person = {
//     name:"Hong Gildong",
//     age:20
// };
// console.log(person["name"]);
// console.log(person["age"]);

// #
// const person = {
//     name:"Hong Gildong"
// };
// console.log(person[name]);

// const person = {
//     name:{
//         firstName:"gildong",
//         lastName:"Hong"
//     },
//     likes:{"apple", "samsung"},
//     printHello:function(){
//         return "hello";
//     }
// };

// console.log(person["name"]); // { firstName:'Gildong', lastName:'Hong'}

// console.log(person["name"]["firstName"]);

// console.log(person["likes"]); // [ 'apple' , 'samsung']

// console.log(person["likes"][0]); // apple
// console.log(person["likes"][1]); // samsung

// console.log(person["printHello"]); // [Function: printHello]

// console.log(person["printHello"]()); //hello

// const person = {
//     name:{
//         firstName:"Gildong",
//         lastName:"Hong"
//     },
//     age:20,
//     likes:["apple", "samsung"],
//     printHello:function(){
//         return "hello";
//     }
// };
// console.log(person.name.lastName);
// console.log(person.age);
// console.log(person.likes[0]);
// console.log(person.printHello());

// const person = {
//     name:"Hong Gildong"
// };
// person.name = "Kim";
// console.log(person.name);

// const person = {};
// console. log(person);
// person.name = "Hong Gildong";
// console.log(person);

// const person = {};
// person.name = {
//     firstName:"GilDong",
//     lastName:"Hong"
// };
// person.likes = ["apple", "samsung"];
// person.printHello = function(){
//     return  "hello";
// }

// const person = {
//     name:"Hong Gildong"
// };
// delete person["name"];
// console.log(person);

// let num = 10;
// let copyNum = num;

// let num = 10
// let copyNum = num;
// num = 20;
// console.log(num);
// console.log(copyNum);

// const person = {
//     name:"Hong Gildong"
// };

// const person = {
//     name:"Hong Gildong"
// };
// person = {
//     name:"Sucoding"
// };

// const person = {
//     name:"Hong Gildong"
// };
// person,name = "Hong";

// const person = {
//     name:"Hong Gildong"
// };
// const copyPerson = person;
// person.name = "Hong";
// console.log(person.name);
// console.log(copyPerson.name);

// const student0bj = {
//     name:"John",
//     age:20,
// };
// student0bj.gender = "female";
// delete student0bj.age;
// console.log(student0bj)

// const pw = "124";
// if(pw.length < 4){
//     console.log("비밀번호는 최소 4자리 이상 입력해 주세요.");
// }

// const email = "test!naver.com";
// if(email.includes("@") === false){
//     console.log("올바른 이메일 형식이 아닙니다.");
// }

// const email = "test!naver.com";
// if(email.index0f("@") === -1){
//     console.log("올바른 이메일 형식이 아닙니다.");
// }

// const arr = [10, 20, 30];
// for(let i = 0; i < arr.length; i++){
//     console.log(arr[i]);
// }

// const arr = [10, 20, 30, 40];
// arr.push(50);
// console.log(arr);
// arr.pop();
// console.log(arr);
// arr.unshift(0);
// console.log(arr);
// arr.shift();
// console.log(arr);

// const arr = [10, 20, 30, 40];
// arr.forEach(function(v){
//     console.log(v);
// });
// console.log(arr);
        
// function sum(radius, pi) {
//     let result = radius * radius * pi;
//     console.log(result);
// }
// sum(5, 3.14);







// let arr2 = [30, 20, 2];
// //let arr2 = ["3", "30", "9", "29" ,"3"];
// function num(arr){
//     let max = arr[0];


//     for(let n = 1;n < arr.length;n+=1){
//          if(max < arr[n])
//         {
//             max = arr[n];
//         }
//     }
//     return max;
// }
// const max2 = num(arr2)
// console.log (max2);





    // if(max < arr[n])
    // {
    //     max = arr[n];
    // }
    // n+=1;

    // if(max < arr[n])
    // {
    //     max = arr[n]
    // }
    // n+=1;

    // if(max < arr[n])
    // {
    //     max = arr[n]
    // }
    // n+=1;



    // for(let i = 0; i < arr.length; i++){
    //     console.log (arr[max])
    // }


// function sum(m,kg ) {
//     let result = kg/ (m * m);
//     console.log(result);
//     if(result >= 26){
//         return "비만";
//     }
//     else if(result >= 24 ){
//         return "과체중";
//     }
//     else if(result >= 18.5 ){
//         return "정상"
//     }    
//     else {
//         return "저체중"
//     }
    
// }
// res = sum(1.78,65);
// console.log(res);

// const person = {
//     name:["Hong", "Gildong"],
//     age:20,
//     isAdult:true
// };
// console.log(person)

// const person = {
//     name:{
//         firstName:"Gildong",
//         lastName:"Hong"
//     },
//     age:20,
//     isAdult:true,
//     printInfo:function(){
//         console.log('printInfo');
//     }
// };
// console.log(person)

// const person = {
// "phone number":"010-000-0000"
// };
// console.log(person)

// const person = {
//     name:"Hong Gildong",
//     age:20
// };
// console.log(person["name"]);
// console.log(person["age"]);

// const person = {
//     name:{
//         firstName:"Gildong",
//         lastName:"Hong"
//     },
//     likes:["apple","samsung"],
//     printHello:function(){
//         return " hello";
//     }
// };
// console.log(person["name"]["firstName"]);
// console.log(person["likes"]);

// console.log(person["likes"][0]);
// console.log(person["likes"][1]);

// console.log(person["printHello"]);

// console.log(person["printHello"]());

// console.log(person["printHello"]());

// const person = {
//     name:{
//         firstName:"Gildong",
//         lastName:"Hong"
//     },
//     age:20,
//     likes:["apple", "samsung"],
//     printHello:function(){
//         return "hello";
//     }
// };
// console.log(person.name.lastName);
// console.log(person.age);
// console.log(person.likes[0]);
// console.log(person.printHello());

// const person = {
//     name:{
//         firstName:"Gildong",
//         lastName:"Hong"
//     },
//     age:20,
//     likes:["apple", "samsung"],
//     printHello:function(){
//         return "hello";
//     }
// };
// console.log(person.name.lastName);
// console.log(person.age);
// console.log(person.likes[0]);
// console.log(person.printHello());
// #
// const person = {
//     name:"Hong Gildong"
// };
// console.log(person."name");

// const person = {
//     "phone number":"010-000-0000"
// };
// console.log(person["phone number"]);

// const person = {
//     "phone number":"010-000-0000"
// };
// console.log(person["phone number"]);

// const person = {
//     name:"Hong Gildong"
// };
// person.name = "kim";
// person["name"] = "kim";
// console.log(person.name);

// const person = {
//     name:"Hong Gildong"
// };
// person.name = "Kim";
// person["name"] = "Kim";
// console.log(person.name);

// const person = {};
// console.log(person);
// person.name = "Hong Gildong";
// console.log(person);

// const person = {};
// console.log(person);
// person.name = "Hong Gildong";
// console.log(person);

// const person = {};
// console.log(person);
// person.name = "Hong Gildong";
// console.log(person);

// const person = {};
// person.name = {
//     firstName:"GilDong",
//     lastName:"Hong"
// };
// person.likes = ["apple", "samsung"];
// person.printHello = function(){
//     return "hello";
// }
// console.log(person);

// const person = {};
// person.name = {
//     firstName:"GilDong",
//     lastName:"Hong"
// };
// person.likes = ["apple", "samsung"];
// person.printHello = function(){
//     return "hello";
// }
// console.log(person);

// const person = {
//     name:"Hong Gildong"
// };
// delete person.name;
// delete person["name"]
// console.log(person);

// const person = {
//     name:"Hong Gildong"
// };
// delete person.name;
// console.log(person);

// let num = 10;
// let copyNum = num;
// num = 20;
// console.log(num);
// console.log(copyNum);

// let num = 10;
// let copyNum = num;
// num = 20;
// console.log(num);
// console.log(copyNum);

// const person ={
//     name:"Hong Gildong"
// };
// console.log(person);

// const person = {
//     name:"Hong Gildong"
// };
// console.log(person);
// #
// const person = {
//     name:"Hong Gildong"
// };
// person = {
//     name:"Sucoding"
// // };
// const person = {
//     name:"Hong Gildong"
// };
// person.name = "Hong";
// console.log(person);

// const person = {
//     name:"Hong Gildong"
// };
// const copyPerson = person;
// person.name = "Hong";
// console.log(person.name);
// console.log(copyPerson.name);

// const pw = "124";
// if(pw.length  < 4){
//     console.log("비밀번호는 최소 4자리 이상 입력해 주세요.");
// }

// const email = "test!naver.com";
// if(email.includes("@") === false){
//     console.log("올바른 이메일 형식이 아닙니다.");
// }


// const pw = "124";
// if(pw.length < 4){
//     console.log("비밀번호는 최소 4자리 이상 입력해 주세요.");
// }

// const email = "test!naver.com";
// if(email.includes("@") === false){
//     console.log("올바른 이메일 형식이 아닙니다.");
// }

// const email = "test!naver.com";
// if(email.indexOf("@") === -1){
//     console.log("올바른 이메일 형식이 아닙니다.");
// }

// const email = "test!naver.com";
// if(email.indexOf("@") === -1){
//     console.log("올바른 이메일 형식이 아닙니다.");
// }

// const arr = [10, 20, 30];
// for(let i = 0; i < arr.length; i++){
//     console.log(arr[i]);
// }

// const arr = [10, 20, 30];
// for(let i = 0; i < arr.length; i++){
//     console.log(arr[i]);
// }

// const arr = [10, 20, 30, 40];
// arr.push(50);
// console.log(arr);
// arr.pop();
// console.log(arr);
// arr.unshift(0);
// console.log(arr);
// arr.shift();
// console.log(arr);

// const arr = [10, 20, 30, 40];
// arr.push(50);
// console.log(arr);
// arr.pop();
// console.log(arr);
// arr.unshift(0);
// console.log(arr);
// arr.shift();
// console.log(arr);

// const arr = [10, 20, 30, 40];
// arr.forEach(function(v){
//     console.log(v);
// });
// console.log(arr);

// const arr = [10, 20, 30, 40];
// arr.forEach(function(v){
//     console.log(v);
// });
// console.log(arr);


// const date = new Date();

// const date1 = new Date(2022, 11, 25);
// const date2 = new Date(2022, 11, 25, 18, 30, 50);
// console.log(date);
// console.log(date1);
// console.log(date2);

// const date1 = new Date("2022-12-25");
// const date2 = new Date("2022/12/25/18:30:50");
// console.log(date1);
// console.log(date2);

// const date = new Date(2022, 11, 25, 18, 30, 50);
// const dateFormat = `${date.getFullYear()}-${date.getMonth()+1}-${date.getDate()}
// ${date.getHours()}:$`

// const date = new Date();

// const date1 = new Date(2022, 11, 25);
// const date2 = new Date(2022, 11, 25, 18, 30, 50);
// console.log(date);
// console.log(date1);
// console.log(date2);

// const date1 = new Date("2022-12-25");
// const date2 = new Date("2022/12/25/18:30:50");
// console.log(date1);
// console.log(date2);

// const date = new Date(2022, 11, 25, 18, 30, 50);
// const dateFormat = `${date.getFullYear()}-${date.getMonth()+1}-${date.getDate()}
// ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`;
// console.log(dateFormat);

// const date = new Date(2022, 11, 25, 18, 30, 50);
// const dateFormat = `${date.getFullYear()}-${date.getMonth()+1}-${date.getDate()}`
// console.log(dateFormat);

// const date = new Date().getTime();

// const date1 = new Date('2022-12-23');
// const date2 = new Date('2022-12-25');
// const dateDiff = date2.getTime() - date1.getTime();
// const interval = dateDiff / (24 * 60 * 60 *1000);
// console.log(`두 날짜의 차이는 ${interval}일입니다.`);

// const date1 = new Date(`2022-12-23`);
// const date2 = new Date(`2022-12-28`);
// const dateDiff = date2.getTime() - date1.getTime();
// const interval = dateDiff / (24 * 60 * 60 * 1000);
// console.log(`두 날짜의 차이는 ${interval}일입니다.`)

// const floatNum = 10.52;
// Math.floor(floatNum);
// Math.ceil(floatNum);
// Math.round(floatNum);

// const floatNum = 10.52;
// Math.floor(floatNum);
// Math.ceil(floatNum);
// Math.round(floatNum);

// const random = Math.random();
// console.log(random);

// const random = Math.random();
// console.log(random);

// function getMaxRandom(max){
//     return Math.floor(Math.random)() * (max+11);
// }
// const maxRandom = getMaxRandom((20)
// console.log(maxRandom);

// function getMaxRandom(max){
//     return Math.floor(Math.random() * (max + 1));
// }
// const maxRandom = getMaxRandom(20);
// console.log(maxRandom);

// function getMaxRandom(max){
//     return Math.floor(Math.random() * (max + 1));
// }
// const maxRandom = getMaxRandom(20);
// console.log(maxRandom);

// function getMinMaxRandom(min, max){
//     return Math.floor(Math.random() * (max - min)) + 1 + min;
// }
// const maxRandom = getMinMaxRandom(10, 20);
// console.log(maxRandom);

// function getMinMaxRandom(min, max){
//     return Math.floor(Math.random() * (max - min)) + 1 + min;
// }
// const maxRandom = getMinMaxRandom(10, 20);
// console.log(maxRandom);


// const arr = [10, 120, 30, 50, 20]
// for(let i = 0; i < arr.length; i++){
//     console.log(arr[i]);
// }
// arr.shift();
// console.log(arr);
// arr.pop();
// console.log(arr);
// arr.pop();
// console.log(arr);
// arr.pop();
// console.log(arr);

<body>
    <button onclick="printInfo()">window 객체 속성</button>
    <script>
        function printInfo(){
            console.log(`웹 브라우저의 너비: ${window.innerWidth}`);
            console.log(`웹 브라우저의 높이: ${window.innerHeight}`);
            console.log(`웹 브라우저 창의 너비: ${window.outerWidth}`);
            console.log(`웹 브라우저 창의 높이: ${window.outerHeight}`);
            console.log(`웹 브라우저 창 위쪽 면과 모니터 사이의 간격: ${window.screenTop}/${window.screenY}`);
            console.log
        }
    </script>
</body>


<!-- <body>
    <button onclick="printInfo()">window 객체 속성</button>
    <script>
        function printInfo(){
            console.log(`웹 브라우저의 너비: ${window.innerWidth}`);
            console.log(`웹 브라우저의 높이: ${window.innerHeight}`);
            console.log(`웹 브라우저 창의 너비: ${window.outerWidth}`);
            console.log(`웹 브라우저 창의 높이: ${window.outerHeight}`);
            console.log(`웹 브라우저 창 위쪽 면과 모니터 사이의 간격: ${window.screenTop}/${window.screenY}`);
            console.log(`웹 브라우저 창 왼쪽 면과 모니터 사이의 간격: ${window.screenLeft}/${window.screenX}`);
            console.log(`웹 브라우저 창의 스크롤 가로 위치: ${window.scrollX}`);
            console.log(`웹 브라우저 창의 스크롤 세로 위치: ${window.scrollY}`);
        }
    </script>
</body> -->
<!-- 
 <body>
    <button onclick="popup()">팝업</button>
    <script>
        function popup(){
            window.open('popup.html', '팝업', 'width=200, height=100');
        }
        
    </script>
</body>

<body>
    <button onclick="window.close()">팝업 닫기</button>
</body> -->

<!-- window.scrollTo(100, 200);
window.scrollBy(100, 200); -->

<!-- window.scrollTo({left:100, top:200});
window.scrollBy({left:100, top:200}); -->

<!-- window.scrollTo({top:4000, behavior:'smooth'});
window.scrollBy({top:600, behavior:'smooth'}); -->

<!-- <body>
    <button onclick="popup()">팝업</button>
    <script>
        function popup(){
            window.open('popup.html','팝업', 'width=500, height=300');
        }
    </script>
</body> -->

<!-- <body>
    <button onclick="popup()">팝업</button>
    <script>
        function popup(){
            window.open('popup.html','팝업', 'width=500, height=300');
        }
    </script>
</body> -->

<!-- <body>
    <button onclick="popup()">팝업</button>
    <script>
        function popup(){
            window.open('popup.html','팝업', 'width=500, height=300');
        }
    </script>
</body> -->

<!-- <!DOCTYPE html>
<html>
    <head>
        <meta charset="UTF-8">
        <title>Document Object Model</title>
    </head>
    <body>
        <h1>header</h1>
        <a href="#">link</a>
    </body>
</html> -->

<!-- <!DOCTYPE html>
<html>
    <head>
        <meta charset="UTF-8">
        <title>Document 0bject Model</title>
    </head>
    <body>
        <h1>header</h1>
        <a href="#">link</a>
    </body>
</html> -->

<!-- document.firstChild;
document.firstElementChild; -->

<body>
    <h1 id="title">title</h1>
    <p class="text">text-1</p>
    <p class="text">text-2</p>
    <script>
        const el = document.getElementById("title");
        console.log(el);
    </script>
</body>

<!-- document.firstChild;
document.firstElementChild; -->

<!-- <body>
    <h1 id="title">title</h1>
    <p class="text">text-1</p>
    <p class="text">text-2</p>
    <script>
        const el = document.getElementById("title");
        console.log(el);
        const classEl = document.getElementsByClassName("text");
        console.log(classEl);
    
    const tagEls = document.getElementsByTagName("p");
    console.log(tagEls);
    </script>
</body> -->


<!-- <body>
    <h1 id="title">title</h1>
    <p class="text">text-1</p>
    <p class="text">text-2</p>
    <script>
        // const el = document.getElementById("title");
        // console.log(el);
        // const classEl = document.getElementsByClassName("text");
        // console.log(classEl);
        // const tagEls = document.getElementsByTagName("p");
        // console.log(tagEls);

        const classEl = document.getElementsByClassName("text");
        console.log(classEl[0]);
        console.log(classEl[1]);
        const tagEls = document.getElementsByTagName("p");
        console.log(tagEls[0]);
        console.log(tagEls[1]);
    </script>
</body> -->

<!-- <body>
    <h1 id="title">title</h1>
    <p class="text">text-1</p>
    <p class="text">text-2</p>
    <script>
        const el = document.getElementById("title");
        console.log(el);
        const classEl = document.getElementsByClassName("text");
        console.log(classEl);
        const tagEls = document.getElementsByTagName("p");
        console.log(tagEls);

        </script>
</body> -->
<!-- 
<body>
    <div class="box-1">
        <p class="text">text-1</p>
        <p class="text">text-2</p>
    </div>
    <div class="box-2">
    <p class="text">text-3</p>
    <p class="text">text-4</p>
    </div>
    <script> -->
        // const el = document.querySelector(".box-1");

        // const el = document.getElementsByClassName("box-1")[0].children;
        // console.log(el);

//         const el = document.querySelectorAll(".box-1 .text");
//         console.log(el);
<!-- //     </script>
// </body> -->

         <!-- <body>
    <h1 id="title">title</h1>
    <p class="text">text-1</p>
    <p class="text">text-2</p>
    <script>
        const el = document.getElementById("title");
        console.log(el);
        const classEl = document.getElementsByClassName("text");
        console.log(classEl);
        const tagEls = document.getElementsByTagName("p");
        console.log(tagEls);

        </script>
</body> -->
<!-- 
<body>
    <div class="box-1">
        <p class="text">text-1</p>
        <p class="text">text-2</p>
    </div>
    <div class="box-2">
    <p class="text">text-3</p>
    <p class="text">text-4</p>
    </div>
    <script> -->
        // const el = document.querySelector(".box-1");

        // const el = document.getElementsByClassName("box-1")[0].children;
        // console.log(el);

//         const el = document.querySelectorAll(".box-1 .text");
//         console.log(el);
<!-- //     </script>
// </body> -->

<!-- <body>
    <div class="box-1">
        <p class="text">text-1</p>
        <p class="text">text-2</p>
    </div>
    <div class="box-2">
        <p class="text">text-3</p>
        <p class="text">text-4</p>
    </div>
</body>
<script>
    const el = document.querySelectorAll(".box-1 .text");
    console.log(el);
</script> -->

<!-- <body>
    <div class="box1">
        <p id="text">Select Text</p>
    </div>
</body>
<script>
    const el = document.querySelectorAll("div")[0].firstElementChild
    console.log(el);
</script> -->

<!-- 
<p id="title">Hello, <span style="display:none;">Javascript!</span></p>

document.getElementById("title").textContent;
document.getElementById("title").innerText;
document.getElementById("title").innerHTML; -->

<!-- <p id="textContent"></p>
<p id="innerText"></p>
<p id="innerHTML"></p>
<script>
    document.querySelector("#textContent").textContent = `<strong>textContent</strong> 속성`;
    document.querySelector("#innerText").innerText = `<strong>innerText</strong>속성`;
    document.querySelector("#innerHTML").innerHTML = `<strong>innerHTML</strong>속성`;
</script> -->

<!-- <p id="text">text</p>
<script>
    const pEl = document.querySelector("p");
    pEl.style.color = "red";
</script> -->

<p id="text">text</p>
<script>
    const pEl = document.querySelector("p")
</script>

<!-- <p id="text"calss="red-color fz20">text</p>
<script>
    const pEl = document.querySelector("#text");
    pEl.classList.remove("red-color", "fz20");
</script> -->
<!-- 
<p id="text">text</p>
<script>
    const pEl = document.querySelector("#text");
    setInterval(function(){
        pEl.classList.toggle("red-color");
    }, 1000);
</script> -->

<!-- <button data-cnt="10">가방 구매</button>
<button data-cnt="0">신발 구매</button> -->
<!-- <script>
    const buttonEls = document.querySelectorAll("button");
    buttonEls.forEach((el) => {
        console.log(el.dataset);
    })
</script> -->

<!-- <script>
    const buttonEls = document.querySelectAll("button");
    buttonEls.forEach((el) => {
        console.log(el.dataset.cnt);
    })
</script> -->

<!-- <script>
    const buttonEls = document.querySelectorAll("button");
    buttonEls.forEach((el) => {
        el.dataset.cnt = 50;
    })
</script> -->
<!-- 
<a href="https://www.gilbut.co.kr">길벗</a>
<script>
    const aEl = document.querySelector("a");
    const href = aEl.getAttribute("href");
    console.log(href);
</script> -->
<!-- <a href="https://www.gilbut.co.kr">길벗</a>
<script>
    const aEl = document.querySelector("a");
    const href = aEl.getAttribute("href");
    aEl.setAttribute("href", "https://www.sucoding.kr");
    aEl.innerText = "수코딩";
</script> -->

<!-- <style>
    .red-color{
        color:red;
    }
</style>
<a href="https://www.gilbut.co.kr" data-link="길벗">길벗</a>
<script>
    const aEl = document.querySelector("a");
    aEl.setAttribute("data-link", "이지톡");
    aEl.setAttribute("class", "red-color");
</script> -->

<!-- <a href="https://www.gilbut.co.kr" class="red-color">길벗</a>
<script>
    const aEl = document.querySelector("a");
    aEl.removeAttribute("class");
</script> -->

<!-- <a href="#" class=""fz20>link</a>
<script>
    const aEl = document.querySelector("a");
    aEl.classList.add("red-color");
</script> -->

<!-- <!DOCTYPE html>
<html>
<head>
    <title>Create Node</title>
</head>
<body>
    <script></script>
</body>
</html> -->

<!-- <script>
    const aEl = document.createElement("a");
</script> -->

<!-- <script>
    const aEl = document.createElement("a");
    document.body.appendChild(aEl);
</script> -->

<!-- <script>
    const aEl = document.createElement("a");
    document.body.appendChild(aEl);
    const txtEl = document.createTextNode("길벗");
    document.querySelector("a").appendChild(txtEl)
    const hrefAttr = document.createAttribute("href");
    hrefAttr.value = "https://www.gilbut.co.kr";
    document.querySelector("a").setAttributeNode(hrefAttr);
</script> -->
<!-- 
<body>
    <p>text 1</p>
    <a href="https://www.gilbut.co.kr">길벗</a>
    <a href="https://www.sucoding.kr">수코딩</a>
    <script>
        const pEl = document.querySelector("p");
        pEl. parentNode.removeChild(pEl);
    </script>
</body> -->
const deer = {
    number:8,
    feed:["이끼","풀","버섯",]
};
console.log("마리 수: "+deer.number);
console.log("먹이 종류: "+deer.feed[1]);

const santa = {
    numberofgifts:48,
    country:["japan", "germany", "switzerland", "norway"],
};
console.log("배달할 선물 개수: "+santa.numberofgifts);
console.log("배달할 나라: "+santa.country[1]);

const village = {
    chimney:["5~20개","21~40개","41~60개","80개이상"],
    population:["10~30명","31~60명","61~90명","91명이상"],
}
console.log("굴뚝 개수: "+village.chimney[2]);
console.log("마을 인구수: "+village.population[1]);
const gift = {
    type:["guitar","bicycle","book","watch"],
    wrappingcolor:["red","green","gold","silver"],
};
console.log("선물 종류: "+gift.type[0]);
console.log("포장지 색: "+gift.wrappingcolor[1]);
<!-- <script>
    const img = document.createAttribute('img');
    img.alt = "sample.jpg";
    img.src = "샘플이미지";
    document.body.createTextNode(img);
</script> -->
<!-- <body>
    <form>
        <input type="text">
    </form>
    <form>
        <input ype="text">
    </form>
    <form>
        <input type="text">
    </form>
</body> -->

<!-- <body>
    <form name="frm1">
        <input type="text">
    </form>
    <form name="frm2">
        <input type="text">
    </form>
    <form name="frm3">
        <input type="text">
    </form>
</body> -->
<!-- 
<body>
    <form name="frm1">
        <label for="uname">이름</label>
        <input type="text" id="uname" name="uname">
        <label for="age">나이</label>
        <input type="text" id="age" name="age">
        <label for="gender">성별</label>
        <select id="gender" name="gender">
            <option value="male">male</option>
            <option value="female">female</option>
        </select>
        <button type="submit">전송</button>
    </form>
</body> -->

<!-- <form name="frm">
    <input type="text" name="id">
    <input type="password" name="pw">
</form> -->

<!-- <form name="frm">
    <input type="text" name="id">
    <input type="password" name="pw">
</form>
<script>
    document.frm.id.value = 'jscoding';
    document.frm.pw.value = 'aaaccc';
</script> -->

<!-- <form name="frm">
    <textarea name="desc"></textarea>
</form> -->

<!-- <form name="frm">
    <textarea name="desc"></textarea>
</form>
<script>
    document.frm.desc.value = 'setting!';
</script> -->

<!-- <form>
    <label><input type="checkbox" value="apple">사과</label>
    <label><input type="checkbox" value="banana">바나나</label>
    <label><input type="checkbox" value="orange">오렌지</label>
    <label><input type="checkbox" value="melon">멜론</label>
</form>

const checkboxEls = document.querySelectorAll("[type='checkbox']");
for(let i = 0; i < checkboxEls.length; i++){
    if(checkboxEls[i].checked === true){
    console.log(checkboxEls[i].value);
    }
} -->

<!-- <form>
    <label><input type="checkbox" value="apple">사과</label>
    <label><input type="checkbox" value="banana">바나나</label>
    <label><input type="checkbox" value="orange">오렌지</label>
    <label><input type="checkbox" value="melon">멜론</label>
</form>
<script>
    const checkboxEls = document.querySelectorAll("[type='checkbox']");
    for(let i = 0; i < checkboxEls.length; i++){
        checkboxEls[i].checked = true;
    }
</script> -->

<!-- <form>
    <label><input type="radio" name="fruits" value="apple">사과</label>
    <label><input type="radio" name="fruits" value="banana">바나나</label>
    <label><input type="radio" name="fruits" value="orange">오렌지</label>
    <label><input type="radio" name="fruits" value="melon">멜론</label>
</form> -->
<!-- <form>
    <label><input type="checkbox" value="apple">사과</label>
    <label><input type="checkbox" value="banana">바나나</label>
    <label><input type="checkbox" value="orange">오렌지</label>
    <label><input type="checkbox" value="melon">멜론</label>
</form> -->

<!-- const checkboxEls = document.querySelectorAll("{type='checkbox'}");
for(let i = 0; i < checkboxEls.length; i++){
    if(checkboxEls[i].checked === true){
        console.log(checkboxEls[i].value);
    }
} -->

<!-- <form>
    <label><input type="checkbox" value="appel">사과</label>
    <label><input type="checkbox" value="banana">바나나</label>
    <label><input type="checkbox" value="orange">오렌지</label>
    <label><input type="checkbox" vlaue="melon">멜론</label>
</form>
<script>
    const checkboxEls = document.querySelectorAll("[type='checkbox']");
    for(let i = 0; i < checkboxEls.length; i++){
        checkboxEls[i].checked = true;
    }
</script> -->

<!-- <form>
    <label><input type="radio" name="fruits" value="apple">사과</label>
    <label><input type="radio" name="fruits" value="banana">바나나</label>
    <label><input type="radio" name="fruits" value="orange">오렌지</label>
    <label><input type="radio" name="fruits" value="melon">멜론</label>
</form> -->

<!-- const radioEls = document.querySelectorAll("[type='radio']");
for(let i = 0; i < radioEls.length; i++){
    if(radioEls[i].checked === true){
        console.log(radioEls[i].value);
    }
} -->


<!-- <form>
        <label><input type="radio" name="fruits" value="apple">사과</label>
    <label><input type="radio" name="fruits" value="banana">바나나</label>
    <label><input type="radio" name="fruits" value="orange">오렌지</label>
    <label><input type="radio" name="fruits" value="melon">멜론</label>
</form>
<script>
    const radioEls = document.querySelectorAll("[type='radio']");
    for(let i = 0; i < radioEls.length;i++){
        if(radioEls[i].value === 'banana'){
            radioEls[i].checked = true;
        }
    }
</script> -->
<!-- 
<form>
    <select>
        <option value="apple">사과</option>
        <option value="banana">바나나</option>
        <option value="orange">오렌지</option>
        <option value="melon">멜론</option>
    </select>
</form> -->

<!-- <form>
    <select>
        <option value="apple">사과</option>
        <option value="banana">바나나</option>
        <option value="orange">오렌지</option>
        <option value="melon">멜론</option>
    </select>
</form>
<script>
    const optionEls = document.querySelectorAll("option");
    for(let i = 0; i <optionEls.length; i++){
        if(optionEls[i].value === 'banana'){
        }
    }
</script> -->

<!-- <form name="frm">
    <input type="file" name="upload">
</form> -->
<!-- 
const files = document.frm.upload.files;
files[0].name;
files[0].size;
files[0].type;
filse[0].lastModifiedDate; -->

<form name="frm1">
    <label for="uname">이름</label>
    <input type="text" id="uname" name="uname">
    <label for="age">나이</label>
    <input type="text" id="age"name="age">
    <button type="submit">전송</button>
</form>

const checkboxEls = document.querySelectorAll("[type='checkbox']");
for(let i = 0; i < checkboxEls.length; i++){
    if(checkboxEls[i].checked === true){
    console.log(checkboxEls[i].value);
    }
} -->

<!-- <form>
    <label><input type="checkbox" value="apple">사과</label>
    <label><input type="checkbox" value="banana">바나나</label>
    <label><input type="checkbox" value="orange">오렌지</label>
    <label><input type="checkbox" value="melon">멜론</label>
</form>
<script>
    const checkboxEls = document.querySelectorAll("[type='checkbox']");
    for(let i = 0; i < checkboxEls.length; i++){
        checkboxEls[i].checked = true;
    }
</script> -->

<!-- <form>
    <label><input type="radio" name="fruits" value="apple">사과</label>
    <label><input type="radio" name="fruits" value="banana">바나나</label>
    <label><input type="radio" name="fruits" value="orange">오렌지</label>
    <label><input type="radio" name="fruits" value="melon">멜론</label>
</form> -->


<!-- 
<form name="frm">
    <input type="file" name="upload">
</form> -->





<!-- <form name="frm1">
    <label for="uname">이름</label>
    <input type="text" id="uname" name="name">
    <label for="age">나이</label>
    <input type="text" id="age" name="age">
    <button type="submit">전송</button>
</form> -->

<!-- <body>
    <form name="frm1">
        <label for="uname">이름</label>
        <input type="text" id="uname" name="uname">
        <label for="age">나이</label>
        <input type="text" id="age" name="age">
        <label for="gender">성별</label>
        <select id="gender" name="gender">
            <option value="male">male</option>
            <option valeu="female">female</option>
        </select>
        <button type="submit">전송</button>
    </form>
</body> -->

<!-- <button onclick="clickEvent()">클릭</button>
<script>
    function clickEvent(){
        alerr("click");
    }
</script> -->

<!-- <form>
    <input type="text" onfocus="focusEvent()" onblur="blurEvent()">
</form>
<script>
    function focusEvent(){
        console.log("focus on");
    }
    function blurEvent(){
        console.log("focus out");
    }
</script> -->

<!-- <button>클릭</button>
<script>
    const btnEl = document.querySelector("button");
    btnEl.onclick = function(){
        alert("click");
    }
</script> -->

<!-- <button>클릭</button>
<script>
    const btnEl = document.querySelector("button");
    btnEl.onclick = () => {
        alert("arrow click");
    }
</script> -->

<!-- <button>클릭</button>
<script>
    const btnEl = document.querySelector("button");
    btnEl.onclick = clickEvent;
    function clickEvent(){
        alert("click");
    }
</script> -->

<!-- <button>클릭</button>
<script>
    const btnEl = document.querySelector("button");
    btnEl.addEventListener("click", function(){
        alert("button click");
    });
</script> -->

<!-- <button>클릭</button>
<script>
    const btnEl = document.querySelector("button");
    const clickEvent = () => {
        alert("button Click");
    }
    btnEl.addEventListener("click",clickEvent);
</script> -->

<!-- 
<button>클릭</button>
<script>
    const btnEl = document.querySelector("button");
    const clickEvent = () => {
        alert("warning!");
    }
    btnEl.addEventListener("click",clickEvent);
</script> -->

<!-- <button>클릭</button>
<script>
    const btnEl = document.querySelector("button");
    const clickEvent = () => {
        alert("warning!");
    }
    btnEl.addEventListener("click",clickEvent);
</script> -->

<!-- <button>클릭</button>
<script>
    const btnEl = document.querySelector("button");
    btnEl.addEventListener("click", function(event){
        console.log(event);
    })
</script> -->
####

################################################


<!doctype html>
<meta charset="utf-8">
<style>
    
body{
    margin: 0;
    height: 100vh;
    display: grid;
    place-items: center;
    background: #101517;
    color: white;
    font-family: sans-serif;
}
.card {
    --check:1.5em;
    --gap: .25em;
    --r: calc(var(--check) / 2 + var(--gap));
    --c: calc(var(--r) * sqrt(2));
    border-shape:       polygon(round var(--r),
    0 var(--c), var(--c) calc(var(--c) * 2),
    calc(var(--c) * 2) var(--c), var(--c)0, 
    100% 0, 100% 100% , 0 100%);
    position:relative;
    padding: 64px 24px 24xp;
    background: #213147;
    border:2px solid #4388ff;
}

    input {
        appearance: none;
        position: absolute;
        top: 10px;
        left: 10px;
        margin: 0;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background: #435166;
        cursor: pointer;
    }
    input:checked { background: #4388ff }
    input:checked::after {
        content:"?";
        display: block;
        color: white;
        font: bold 20px/24px sans-serif;
        text-align: center;
    }
    input:focus-visible { outline: 2px solid white; outline-offset: 3px }

</style>


<label class="class">
    <input type="checkbox" checked>
    작은
</label>
</html>
<!-- <button>클릭</button>
<script>
    const btnEl = document.querySelector("button");
    btnEl.addEventListener("click", function(event){
        console.log(`clientX:${event.clientX}`);
        console.log(`clientY:${event.clientY}`);
        console.log(`pageX:${event.pageX}`);
        console.log(`pageY:${event.pageY}`);
        console.log(`screenX:${event.screenX}`);
        console.log(`screenY:${event.screenY}`);
    })
</script> -->

<!-- <form>
    <input type="text">
</form>
<script>
    const inputEl = document.querySelector("input");
    inputEl.addEventListener("keydown", function(event){
        console.log(`keyCode:${event.keyCode}`);
        console.log(`ctrlKey:${event.ctrlKey}`);
        console.log(`altKey:${event.altKey}`);
        console.log(`shiftKey:${event.shiftKey}`);
    })
</script> -->

<!-- <button>클릭</button>
<script>
    const btnEl = document.querySelector("button");
    btnEl.addEventListener("click", function(event){
        console.log(event);
    })
</script> -->

<!-- <button>클릭</button>
<script>
    const btnEl = document.querySelector("button");
    btnEl.addEventListener("click",function(event){
        console.log(event);
    })
</script> -->

<!-- <button>클릭</button>
<script>
    const btnEl = document.querySelector("button");
    btnEl.addEventListener("click", function(event){
        console.log(`clientX:${event.clientX}`);
        console.log(`clientY:${event.clientY}`);
        console.log(`pageX:${event.pageX}`);
        console.log(`pageY:${event.pageY}`);
        console.log(`screenX:${event.screenX}`);
        console.log(`screenY:${event.screenY}`);
    })
</script> -->

<!-- <button>클릭</button>
<script>
    const btnEl = document.querySelector("button");
    btnEl.addEventListener("click", function(event){
        console.log(`clientX:${event.clientX}`);
        console.log(`clientY:${event.clientY}`);
        console.log(`pageX:${event.pageX}`);
        console.log(`pageY:${event.pageY}`);
        console.log(`screenX:${event.screenX}`);
        console.log(`screenY:${event.screenY}`);
    })
</script> -->

<!-- <form>
    <input type="text">

</form>
<script>
    const inputEl = document.querySelector("input");
    inputEl.addEventListener("keydown",function(event){
        console.log(`keyCode:${event.keyCode}`);
        console.log(`ctrlKey:${event.ctrlKey}`);
        console.log(`altKey:${event.altKey}`);
        console.log(`shiftKey:${evnet.shiftKey}`);
    })
</script> -->

<!-- <form>
    <input type="text">
</form>
<script>
    const inputEl = document.querySelector("input");
    inputEl.addEventListener("keydown", function(evnet){
        console.log(`keyCode:${event.keyCode}`);
        console.log(`ctrlKey:${event.altKey}`);
        console.log(`shiftKey:${evnet.shiftKey}`);
    })
</script> -->

<!-- <a href="https://www.naver.com">네이버 이동</a>
<a href="https://www.daum.net">다음 이동</a>
<script>
    const aEls = document.querySelectorAll("a");
    for(let i = 0; i <aEls.length; i++){
        aEls[i].addEventListener("click",function(e){
            e.preventDefault();
        });
    }
</script> -->

<!-- <p>text-1</p>
<p>text-2</p>
<p>text-3</p>
<script>
    const pEls = document.querySelectorAll("p");
    pEls.forEach((el) => {
        el.addEventListener("click", function(){
            console.log(this);
        });
    })
</script> -->
<!-- 
<p>text-1</p>
<p>text-2</p>
<p>text-3</p>
<script>
    const pEls = document.querySelectorAll("p");
    pEls.forEach((el) => {
        el.addEventListener("click", function(){
            console.log(this);
        });
    })
</script> -->
<!-- 
<script>
    const pEls = document.querySelectorAll("p");
    pEls.forEach((el) => {
        el.addEventListener("click",function(){
            if(this.style.color === "red"){
                this.style.color = "black";
            }else{
                this.style.color = "red";
            }
        });
    })
</script> -->

<!-- <p>text-1</p>
<p>text-2</p>
<p>text-3</p>
<script>
    const pEls = document.querySelectorAll("p");
    pEls.forEach((el) => {
        el.addEventListener("click",function(){
            if(this.style.color === "red"){
                this.style.color = "black";
            }else{
                this.style.color = "red";
            }
        });
    })
</script> -->




<!-- <!doctype html>
<meta charset="utf-8">
<style>
    
body{
    margin: 0;
    height: 100vh;
    display: grid;
    place-items: center;
    background: #101517;
    color: white;
    font-family: sans-serif;
}
.card {
    --check:1.5em;
    --gap: .25em;
    --r: calc(var(--check) / 2 + var(--gap));
    --c: calc(var(--r) * sqrt(2));
    border-shape:       polygon(round var(--r),
    0 var(--c), var(--c) calc(var(--c) * 2),
    calc(var(--c) * 2) var(--c), var(--c)0, 
    100% 0, 100% 100% , 0 100%);
    position:relative;
    padding: 64px 24px 24xp;
    background: #213147;
    border:2px solid #4388ff;
}
input {
    appearance: none;
    position: absolute;
    top: 10px;
    left: 10px;
    margin: 0;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: #435166;
    cursor: pointer;
}
input:checked { 
    background: #4388ff 
}
input:checked::after {
    content:"✔";
    display: block;
    color: white;
    font: bold 20px/24px sans-serif;
    text-align: center;
}
input:focus-visible { 
    outline: 2px solid white; 
    outline-offset: 3px 
}

</style>


<label class="class">
    <input type="checkbox" checked>
    작은
</label>
</html> -->





<form action="#">
    <fieldSet>
        <legend">로그인</legend>
        <button type="button">
            log in with Google
        </button>
    </fieldSet>
    <p>or</p>
    <fieldset>
        <legend>일반 로그인</legend>
        <label for="username">
            <input type="text" id="username" name="username" placeholder="Username">
        </label>
        <label for="password">
            <input type="password" id="password" name="password" placeholder="Password">                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   "
        </label>
        <button type="submit">
            LOGIN
        </button>
    </fieldset>
    <a href="#">Forgot your password</a>
</form>









<!-- <p>text-1</p>
<p>text-2</p>
<p>text-3</p>
<script>
    const pEls = document.querySelectorAll("p");
    pEls.forEach((el) => {
        el.addEventListener("click",function(){
            if(this.style.color === "red"){
                this.style.color = "black";
            }else{
                this.style.color = "red";
            }
        });
    })
</script> -->

<!-- <a href="https://www.gilbut.co.kr">길벗</a>
<script>
    const aEl = document.querySelector("a");
    aEl.addEventListener("click", function(e){
        e.keyCode();
    })
</script> -->

<!-- <form action="#">
    <fieldSet>
        <legend">로그인</legend>
        <button type="button">
            log in with Google
        </button>
    </fieldSet>
    <p>or</p>
    <fieldset>
        <legend>일반 로그인</legend>
        <label for="username">
            <input type="text" id="username" name="username" placeholder="Username">
        </label>
        <label for="password">
            <input type="password" id="password" name="password" placeholder="Password">                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   "
        </label>
        <button type="submit">
            LOGIN
        </button>
    </fieldset>
    <a href="#">Forgot your password</a>
</form> -->

<!-- <!DOCTYPE html>
<html lang="zxx">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Final Project</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/
    font-awesome/6.1.1/css/all.min.css" integrity="sha512-KfkfwYDsLKIlwQp6LF
    nl8zNdLGxu9YAA1QvwINks4PhcElQSvqcyVLLD9aMhXd13uQjoXtEKNosOwaZqXgel0g=="
    crossorigin="anonymous" referrerpolicy="no-referrer">
<link rel="anonymous" referrerpolicy="no-referrer">
</head>
<body>
    <header>
        <div class="container"> 
            <h1>
                <button>SU</button>
            </h1>
            <nav>
                <ul>
                     
                     <li>
                        <button>About</button>
                     </li>
                     <li>
                        <button>Features</button>
                     </li>
                     <li>
                        <button>Portfolio</button>
                     </li>
                        <li>
                        <button>Contact</button>
                     </li>
                </ul>
            </nav>
        </div>
    </header>
</body>
</html>


*{
    margin:0;
    padding:0;
    box-sizing:border-box;
}
a, a:link, a:visited{
    color:inherit;
    text-decoration:none;
}
li{
    list-style:none;
}

.container{/* 1️⃣ */
    width:1140px;
    margin:0 auto;
}
header{ /* 2️⃣ */
    position:absolute;
    color:black;
    top:0;
    z-index:1;
    width:100%;
    padding:1rem;
}

header .container{
    display:flex;
    justify-content:space-between;
    align-items:center;
    width:100%;
}

header nav ul{
    display:flex;
}
header nav ul li{
    padding:10px;
}
header button{
    background:transparent;
    border:0;
    cursor:pointer;
}
header h1 button{
    font-size:2rem;
    font-weight:bold;
}
header nav ul li button{
    font-size:1.2rem;
} -->

