create DATABASE mern_web_db;
Use mern_web_db;

create TABLE departments (
    department_id INT PRIMARY KEY AUTO_INCREMENT,
    department_name VARCHAR(50) UNIQUE NOT NULL,
    location VARCHAR(50) NOT NULL);

CREATE TABLE users (
    user_id INT PRIMARY KEY AUTO_INCREMENT,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(50) UNIQUE NOT NULL,
    phone VARCHAR(15) UNIQUE,
    city VARCHAR(50) NOT NULL,
    role ENUM('ADMIN','STAFF') DEFAULT 'STAFF',
    is_active BOOLEAN DEFAULT TRUE,
    department_id INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (department_id)
    REFERENCES departments(department_id)
);

-- Q2. Insert the following records into both tables using multiple-row INSERT statements.
INSERT INTO departments(department_id, department_name, location) VALUES
(1, 'IT', 'Pune'),
(2, 'HR', 'Mumbai'),
(3, 'Finance', 'Nashik'),
(4, 'Marketing', 'Nagpur'),
(5, 'Sales', 'Kolhapur');

INSERT INTO users(first_name, last_name, email, phone, city, role, is_active, department_id) VALUES
('Rahul', 'Patil', 'rahul@example.com', '9000000001', 'Pune', 'ADMIN', TRUE, 1),
('Priya', 'Sharma', 'priya@example.com', '9000000002', 'Mumbai', 'STAFF', TRUE, 2),
('Amit', 'Deshmukh', 'amit@example.com', '9000000003', 'Pune', 'STAFF', TRUE, 1),
('Sneha', 'Joshi', 'sneha@example.com', '9000000004', 'Nashik', 'STAFF', TRUE, 3),
('Rohan', 'Shinde', 'rohan@example.com', '9000000005', 'Mumbai', 'ADMIN', TRUE, 2),
('Neha', 'Pawar', 'neha@example.com', '9000000006', 'Pune', 'STAFF', TRUE, 1),
('Akash', 'Kadam', 'akash@example.com', '9000000007', 'Nagpur', 'STAFF', TRUE, 4),
('Pooja', 'Jadhav', 'pooja@example.com', '9000000008', 'Kolhapur', 'STAFF', TRUE, 5),
('Aditya', 'More', 'aditya@example.com', '9000000009', 'Pune', 'STAFF', TRUE, 1),
('Sakshi', 'Kulkarni', 'sakshi@example.com', '9000000010', 'Mumbai', 'ADMIN', TRUE, 2);

-- Q3. Display all records from both the users and departments tables.
SELECT * 
FROM users
JOIN departments
ON users.department_id = departments.department_id; 

 -- Q4. Display only the first name, last name, email and phone number of all users.
SELECT first_name, last_name, email, phone
FROM users;

-- Q5. Display all users belonging to Pune.
SELECT * 
FROM users
WHERE city = "Pune";

--  Q6. Display all active STAFF members belonging to Pune.
SELECT * 
FROM users
WHERE city = "Pune" AND role = "STAFF" AND is_active = TRUE;

-- Q7. Display all users belonging to either Mumbai or Nashik.
SELECT * 
FROM users
WHERE city = "Mumbai" OR city = "Nashik";

-- Q8. Display all users in ascending order of their first name.
SELECT *
FROM users
ORDER BY first_name;

-- Q9. Display the five most recently added users based on their ID.
SELECT * 
FROM users
ORDER BY id DESC
LIMIT 5;

-- Q10. Display the first name, last name and department name of all users along with their respective departments.
SELECT u.first_name, u.last_name, d.department_name
FROM users u
JOIN departments d
ON u.department_id = d.department_id;

--  Q11. Display the first name, last name and email of all users working in the IT department.
SELECT u.first_name, u.last_name, u.email
FROM users u
JOIN departments d
ON u.department_id = d.department_id
WHERE d.department_name = "IT";

-- Q12. Display the first name, last name and department location of all users working in departments located in Mumbai.
SELECT u.first_name, u.last_name, d.location
FROM users u
JOIN departments d
ON u.department_id = d.department_id
WHERE d.location = "Mumbai";

-- Q13. Display the first name, last name and department name of all users having the ADMIN role along with their respective departments
SELECT u.first_name, u.last_name, d.department_name, u.role
FROM users u
JOIN departments d
ON u.department_id = d.department_id
WHERE role = "ADMIN";

-- Q14. Display the first name, last name, user city and department name of all users belonging to Pune.
SELECT u.first_name, u.last_name, u.city, d.department_name 
FROM users u 
JOIN departments d
ON u.department_id = d.department_id
WHERE u.city = "Pune";

-- Q15. Display all users along with their department names, sorted alphabetically by department name.
SELECT u.*, d.department_name
FROM users u 
JOIN departments d
ON u.department_id = d.department_id
ORDER BY d.department_name;