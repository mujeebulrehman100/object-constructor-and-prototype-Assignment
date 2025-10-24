                             //    PART(01)======>>>OBJECT
// QNO :1
var car = {
brand:"Toyota",
modle:"corolla",
year:"2022"
}
console.log("CAR'S BRAND===>"+""+car.brand);
console.log("CAR'S MODLE===>"+""+car.modle);
console.log("CAR'S YEAR===>"+""+car.year);


// QNO : 2
car.color="red"
console.log(car);
delete car.year
console.log(car);


// QNO :3
var person={
    name:"mujeeb",
    class:"2nd year",
    age:"19"
}
person.age
console.log(person);
// OR 
person['age']
console.log(person);

// QNO : 4
var student={
    name:"mujeeb",
    class:"2nd year",
    age:"19",
    marks:"80%",
    showMarks:function(){
        console.log("Student's marks",this.marks);
        
    }

}
student.showMarks()


// QNO :5
var Student={
     name:"mujeeb",
     age:"19",
     marks:{
        English:98,
        computer:80,
        math:90,
        science:95,

     }

}
console.log(Student.name);
console.log(Student.age);
console.log(Student.marks.English);
console.log(Student.marks.computer);
console.log(Student.marks.math);
console.log(Student.marks.science);

// QNO :6

var book={
    name:"english",
    class:"10"

}

for (var key in book){
console.log(key,book[key]);
    
}

// QNO :7
var phone={
   brand:"samsungs",
   model:"glaxy",
   

}


console.log('camera' in phone);
// Q :8

var book={
    name:"english",
    class:"10"

}
count=0;
for (var key in book){
    count++;

    
}
console.log("number of property  ", count);

// QNO :9
var book={
    name:"english",
    class:"10"

}
var arr=[];
for(var key in book){
    
arr.push(key);
    
}
console.log(arr);


// QNO :10

var book={
    name:"english",
    class:"10"

}
var newbook={};
for (var key in book){
    newbook[key] =  book[key];

    
}
console.log(newbook);

                                    //   PART(02)========>CONSTRUCTOR
// QNO :1
    function Person(name,age){
        this.name=name;
        this.age=age;

    }

// QNO :2
    function Person(name,age){
        this.name=name;
        this.age=age;

    }
    var p1=new Person("mujeeb",19);
    var p2=new Person("atta",29);
    var p3=new Person("afzal",39);

console.log(p1);
console.log(p2);
console.log(p3);


// QNO:3
 function Person(name,age){
        this.name=name;
        this.age=age;
        this.sayhi =function(){
            console.log("hi, " + this.name);
            
        }

    }

 // QNO:4
    // var p1=new Person("mujeeb",19);

    // p1.sayhi()
// QNO:5
 function Person(name,age){
        this.name=name;
        this.age=age||19;

    }

// qno:6
var p1=new Person("ali",20);
p1.city ="karachi";
console.log(p1.city);

// QNO :7
function Engine(type){
    this.type = type;
}
function Car (brand,type){
    this.brand = brand;
    this.engine =new Engine(type);
}

// QNO :8
function Person(name,age){
    this.name,
    this.age
}
var p1= new Person("Ali",20);
console.log(p1 instanceof Person);

// QNO  :9

function Person(){
    return {
        name:"coustom"};
    
    }
var p1 = new Person();
console.log(p1);



// QNO10
// function Student(name, marks) {
//   this.name = name;
//   this.marks = marks;
// }

// var students = [
//   new Student("Ali", 90),
//   new Student("Sara", 85),
//   new Student("Ahmed", 88)
// ];

// console.log(students);


// Part 3: Prototypes
// Assignment 1: Add greet method using prototype

 console.log("hi");
 function Person(name,age){
    this.name,
    this.age
}
Person.prototype.greet = function() {
console.log("Hello! ");
};


// Assignment 2: Show shared prototype method

 
console.log(p1.greet === p2.greet); // true


// Assignment 3: Add shared property species

 
Person.prototype.species = "Human";
console.log(p1.species); // Human


// Assignment 4: Override prototype method for one object

 
p1.greet = function() {
console.log("Hi there!");
};
p1.greet(); // Hi there!


// Assignment 5: Use in to check prototype property

 
console.log('greet' in p1); // true


// Assignment 6: Add multiple methods to prototype

 
Person.prototype.eat = function() { console.log("Eating..."); };
Person.prototype.sleep = function() { console.log("Sleeping..."); };


// Assignment 7: Add a method that uses this keyword

 
function Car(brand, year) {
this.brand = brand;
this.year = year;
}

Car.prototype.getInfo = function() {
return this.brand + " " + this.year;
};


// Assignment 8: Show that prototype methods are shared

 
var c1 = new Car("Toyota", 2020);
var c2 = new Car("Honda", 2021);
console.log(c1.getInfo === c2.getInfo); // true


// Assignment 9: Add constructor property reference

 
console.log(p1.constructor === Person); // true


// Assignment 10: Simulate inheritance by copying prototype methods manually

 
function Animal() {}
Animal.prototype.speak = function() { console.log("Animal sound"); };

function Dog() {}
for (var key in Animal.prototype) {
Dog.prototype[key] = Animal.prototype[key];
}

var d = new Dog();
d.speak(); 