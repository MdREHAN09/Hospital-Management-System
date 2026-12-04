# Hospital Management System

A web-based Hospital Management System built with **Java Spring Boot,
Spring Data JPA, MySQL, HTML, CSS, JavaScript, and Bootstrap 5**. It
provides a responsive interface for managing patient records and viewing
reports.

## Live Demo

**Deployed Application:**
<https://hospital-management-system-production-1.up.railway.app/>

## Features

-   Dashboard for patient-management summaries
-   Add patients with name, age, gender, admission date, ailment, and
    assigned doctor
-   Automatic patient ID generation by the database
-   Update patient details
-   Delete patient records
-   View patient records
-   Patient reports
-   Form validation for required fields and admission dates
-   Responsive Bootstrap-based interface

## Technologies Used

  Layer             Technology
  ----------------- -----------------------------------------
  Frontend          HTML5, CSS3, JavaScript, Bootstrap 5
  Backend           Java 17+, Spring Boot 3.5.6, Spring Web
  Persistence       Spring Data JPA, Hibernate
  Database          MySQL
  Build Tool        Apache Maven
  Server            Embedded Apache Tomcat
  Deployment        Railway
  Version Control   Git and GitHub

## Project Structure

HospitalManagementSystem/
├── src/
│   └── main/
│       ├── java/com/example/hospital/
│       │   ├── HospitalApplication.java
│       │   ├── controller/
│       │   ├── service/
│       │   ├── repository/
│       │   ├── model/
│       │   └── dto/
│       └── resources/
│           ├── static/
│           │   ├── index.html
│           │   ├── css/
│           │   └── js/
│           └── application.properties
├── database/
├── screenshots/
├── pom.xml
├── .gitignore
└── README.md


## Patient Details

  Field             Description
  ----------------- -------------------------------------
  Patient ID        Automatically generated database ID
  Patient Name      Patient's name
  Age               Patient's age
  Gender            Male, Female, or Other
  Admission Date    Date of admission
  Ailment           Patient's reported ailment
  Assigned Doctor   Doctor assigned to the patient

## Validation Rules

-   Patient name is required and accepts letters, spaces, hyphens, and
    apostrophes.
-   Age is required.
-   Gender is required.
-   Admission date is required and must be today or an earlier date.
-   Ailment is required.
-   Assigned doctor is required.

## Database Setup

### 1. Install MySQL

Install MySQL Server and MySQL Workbench, or use another
MySQL-compatible client.

### 2. Create the database

CREATE DATABASE hospital_db;


The application uses a patients table. Spring Data JPA/Hibernate can
create or update the table when the configured schema-generation setting
is enabled.

### 3. Configure the database connection

Configure src/main/resources/application.properties using environment
variables. Example:

spring.datasource.url=${DB_URL:jdbc:mysql://localhost:3306/hospital_db}
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD}
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
server.port=${PORT:8080}


Set DB_URL, DB_USERNAME, and DB_PASSWORD to match your local MySQL
configuration. On Railway, configure these variables in the service's
**Variables** tab and use Railway variable references for the MySQL
service.

  Variable        Purpose
  --------------- ---------------------------------------
  DB_URL        JDBC connection URL
  DB_USERNAME   MySQL username
  DB_PASSWORD   MySQL password
  PORT          Port supplied by the hosting platform

**Security:** Never commit database passwords, private URLs, API keys,
or other secrets to this repository.

## How to Run Locally

### Prerequisites

-   JDK 17 or later
-   Apache Maven 3.9 or later
-   MySQL Server
-   Git

### 1. Clone the repository

git clone https://github.com/MdREHAN09/Hospital-Management-System.git
cd Hospital-Management-System


### 2. Create the database

CREATE DATABASE hospital_db;


### 3. Configure environment variables

Set DB_URL, DB_USERNAME, and DB_PASSWORD for your local MySQL
database. Keep credentials out of source control.

### 4. Build the project

mvn clean package -DskipTests


### 5. Run the application

java -jar target/hospital-management-system-0.0.1-SNAPSHOT.jar


### 6. Open the application

Visit http://localhost:8080.

## API Endpoints

The patient API base path observed in the deployed application is
/api/v1/patients.

  Method   Endpoint             Purpose
  -------- -------------------- -------------------------
  POST     /api/v1/patients   Create a patient record

The interface also provides update, delete, view, and reporting modules.
Confirm their exact HTTP routes in the controller source before adding
them to this table.

## Screenshots

Place the latest application screenshots in the screenshots/ folder.
Update these paths if your repository uses different filenames.



## Application Screenshots

### Dashboard
<img width="1917" height="865" alt="01-Dashboard" src="https://github.com/user-attachments/assets/ad1d6170-c716-4b25-a380-c74173997eff" />


### Add Patient
<img width="1917" height="862" alt="02-Add Patient" src="https://github.com/user-attachments/assets/d1dd6dd4-03a5-4bf8-ac56-c9e46aaab9cb" />


### Update Patient
<img width="1917" height="870" alt="03-Update Patient" src="https://github.com/user-attachments/assets/683dd2af-c3c0-4031-b127-7638fac0bf2b" />


### Delete Patient
<img width="1917" height="867" alt="04-Delete Patient" src="https://github.com/user-attachments/assets/e6515e9c-ca9b-4557-8a27-47ac264fdb8a" />


### View Patients
<img width="1915" height="870" alt="05-View Patients" src="https://github.com/user-attachments/assets/f8514023-3e1c-46a9-b6f5-263c8725a4ec" />


### Patient Reports
<img width="1917" height="867" alt="06-Reports" src="https://github.com/user-attachments/assets/cabbb205-16ea-4a41-bc8d-ed8ed05bb764" />




## Deployment

The application is deployed on Railway.

1.  Push the project source code to GitHub.
2.  Create or select a Railway project and deploy the GitHub repository.
3.  Add a MySQL service to the Railway project.
4.  Configure the application's database environment variables using
    Railway variable references.
5.  Ensure the application listens on the platform-provided PORT (with
    8080 as the local fallback).
6.  Deploy and verify the application using the live URL.

**Live URL:**
<https://hospital-management-system-production-1.up.railway.app/>

## Author

**Name:** Mohammed Rehan\
**Department:** Computer Science and Engineering (CSE)\
**College:** Alva's Institute of Engineering & Technology\
**USN / Roll Number:** 4AL24CS127

------------------------------------------------------------------------

If you find an issue or have a suggestion, please open an issue in the
GitHub repository.

i attached the reference of the readme covert the my readme
## Screenshots

Place the latest application screenshots in the `screenshots/` folder.
Update these paths if your repository uses different filenames.



## Application Screenshots

### Dashboard
<img width="1917" height="865" alt="01-Dashboard" src="https://github.com/user-attachments/assets/ad1d6170-c716-4b25-a380-c74173997eff" />


### Add Patient
<img width="1917" height="862" alt="02-Add Patient" src="https://github.com/user-attachments/assets/d1dd6dd4-03a5-4bf8-ac56-c9e46aaab9cb" />


### Update Patient
<img width="1917" height="870" alt="03-Update Patient" src="https://github.com/user-attachments/assets/683dd2af-c3c0-4031-b127-7638fac0bf2b" />


### Delete Patient
<img width="1917" height="867" alt="04-Delete Patient" src="https://github.com/user-attachments/assets/e6515e9c-ca9b-4557-8a27-47ac264fdb8a" />


### View Patients
<img width="1915" height="870" alt="05-View Patients" src="https://github.com/user-attachments/assets/f8514023-3e1c-46a9-b6f5-263c8725a4ec" />


### Patient Reports
<img width="1917" height="867" alt="06-Reports" src="https://github.com/user-attachments/assets/cabbb205-16ea-4a41-bc8d-ed8ed05bb764" />




## Deployment

The application is deployed on Railway.

1.  Push the project source code to GitHub.
2.  Create or select a Railway project and deploy the GitHub repository.
3.  Add a MySQL service to the Railway project.
4.  Configure the application's database environment variables using
    Railway variable references.
5.  Ensure the application listens on the platform-provided `PORT` (with
    `8080` as the local fallback).
6.  Deploy and verify the application using the live URL.

**Live URL:**
<https://hospital-management-system-production-1.up.railway.app/>

## Author

**Name:** Mohammed Rehan\
**Department:** Computer Science and Engineering (CSE)\
**College:** Alva's Institute of Engineering & Technology\
**USN / Roll Number:** 4AL24CS127

------------------------------------------------------------------------

If you find an issue or have a suggestion, please open an issue in the
GitHub repository.
