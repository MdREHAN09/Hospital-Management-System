CREATE DATABASE IF NOT EXISTS hospitaldb;
USE hospitaldb;

CREATE TABLE IF NOT EXISTS patients (
    patient_id INT PRIMARY KEY AUTO_INCREMENT,
    patient_name VARCHAR(100) NOT NULL,
    age INT NOT NULL,
    gender VARCHAR(10) NOT NULL,
    admission_date DATE NOT NULL,
    ailment VARCHAR(255) NOT NULL,
    assigned_doctor VARCHAR(100) NOT NULL,
    CONSTRAINT chk_patient_age CHECK (age BETWEEN 0 AND 120)
);

-- Optional sample records for testing
INSERT INTO patients (patient_name, age, gender, admission_date, ailment, assigned_doctor)
VALUES
('Aarav Sharma', 32, 'Male', '2026-11-20', 'Fever', 'Dr. Mehta'),
('Priya Rao', 27, 'Female', '2026-11-21', 'Migraine', 'Dr. Ananya'),
('Rahul Kumar', 45, 'Male', '2026-11-22', 'Diabetes', 'Dr. Mehta');
