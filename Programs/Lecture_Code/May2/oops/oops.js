class Student{
    
    constructor(){
        this.id = 101;
        this.name = "Ramesh";
        this.marks = 90;

        console.log("cons called");
    }
}
const s1 = new Student();
console.log(s1.id, s1.name, s1.marks);

const s2 = new Student();
console.log(s2.id, s2.name, s2.marks);
