const students = [
  {
    id: 1,
    name: "Rahul Patil",
    email: "rahul@gmail.com",
    course: "MERN Stack",
    marks: 85,
    city: "Pune",
    isActive: true,
  },
  {
    id: 2,
    name: "Priya Sharma",
    email: "priya@gmail.com",
    course: "Java",
    marks: 92,
    city: "Mumbai",
    isActive: true,
  },
  {
    id: 3,
    name: "Amit Deshmukh",
    email: "amit@gmail.com",
    course: "Python",
    marks: 68,
    city: "Pune",
    isActive: false,
  },
  {
    id: 4,
    name: "Sneha Joshi",
    email: "sneha@gmail.com",
    course: "MERN Stack",
    marks: 75,
    city: "Nashik",
    isActive: true,
  },
  {
    id: 5,
    name: "Rohan Shinde",
    email: "rohan@gmail.com",
    course: "Java",
    marks: 55,
    city: "Mumbai",
    isActive: true,
  },
  {
    id: 6,
    name: "Neha Pawar",
    email: "neha@gmail.com",
    course: "Python",
    marks: 88,
    city: "Pune",
    isActive: true,
  },
];

// 1. Display all student records
console.log("1. All student records:");
console.table(students);

// 2. Display name, email, and course using map()
console.log("2. Student names, emails, and courses:");
const studentDetails = students.map(({ name, email, course }) => ({
  name,
  email,
  course,
}));
console.table(studentDetails);

// 3. Display students enrolled in MERN Stack using filter()
console.log("3. MERN Stack students:");
const mernStudents = students.filter(
  (student) => student.course === "MERN Stack"
);
console.table(mernStudents);

// 4. Display students with more than 75 marks using filter()
console.log("4. Students scoring more than 75 marks:");
const highScorers = students.filter((student) => student.marks > 75);
console.table(highScorers);

// 5. Find the student whose ID is 3 using find()
console.log("5. Student with ID 3:");
const studentWithId3 = students.find((student) => student.id === 3);
console.log(studentWithId3);

// 6. Sort students by marks in descending order using sort()
console.log("6. Students sorted by marks, highest to lowest:");
const sortedStudents = [...students].sort((a, b) => b.marks - a.marks);
console.table(sortedStudents);

// 7. Display student names in uppercase using map()
console.log("7. Student names in uppercase:");
const uppercaseNames = students.map((student) => student.name.toUpperCase());
console.log(uppercaseNames);