-- SCHEMA
CREATE TABLE departments (
  department_id SERIAL PRIMARY KEY,
  department_name VARCHAR(100)
);

CREATE TABLE employees (
  employee_id SERIAL PRIMARY KEY,
  employee_name VARCHAR(100),
  department_id INT REFERENCES departments(department_id)
);

CREATE TABLE spendings (
  spending_id SERIAL PRIMARY KEY,
  employee_id INT REFERENCES employees(employee_id),
  spending_date DATE,
  value DECIMAL(12,2)
);

CREATE TABLE users (
  user_id SERIAL PRIMARY KEY,
  username VARCHAR(50),
  password VARCHAR(100),
  role VARCHAR(10)
);


-- INJECT DATA
INSERT INTO departments (department_name)
VALUES
('Finance'),
('IT'),
('HR');

INSERT INTO employees (employee_name, department_id)
VALUES
('Andi', 1),
('Budi', 2),
('Sari', 3);

INSERT INTO spendings (employee_id, spending_date, value)
VALUES
(1, '2020-01-10', 100000),
(2, '2021-02-12', 200000),
(3, '2022-03-15', 150000);

INSERT INTO users (username, password, role)
VALUES
('admin', 'admin123', 'admin'),
('user', 'user123', 'user');