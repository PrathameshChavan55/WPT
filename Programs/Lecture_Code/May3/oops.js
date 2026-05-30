// class Student {
//     constructor(name, age, marks) {
//         this.name = name;
//         this.age = age;
//         this.marks = marks;
//     }
//      displayData() {
//         console.log(`Name: ${this.name}`);
//         console.log(`Age: ${this.age}`);
//         console.log(`Marks: ${this.marks}`);
//     }
// }
// const s1 = new Student("Alice", 20, 85);
// s1.displayData();
// const s2 = new Student("Bob", 22, 90);
// s2.displayData();


//inheritance

// class Person {
//     constructor(){
//         this.name = "Arun";
//         this.age = 23;
//     }
// }

// class Student extends Person{
//     constructor(){
//         super();
//         this.roll = 100;
//         this.marks =98;
//     }
// }

// const s1 = new Student();
// console.log(s1.age, s1.name, s1.roll, s1.marks);



//another inheritance example

class Animal{
    speak(){
        console.log("Animal is speaking");
    }
}

class Dog extends Animal{
    speak(){
        console.log("Bhaw Bhaw.....");
        
    }
}

const dog = new Dog();
dog.speak();