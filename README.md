Hospital Management System
A web-based Hospital Management System developed using Java, Spring
Boot, Spring Data JPA, MySQL, HTML, CSS, JavaScript, and Bootstrap 5
to manage hospital patient records efficiently. The system supports
patient registration, record management, and report viewing through a
responsive web interface.
Features
View dashboard summaries for patient management.
Add new patient records.
Automatically generate a unique patient ID through the database.
View all registered patients.
Update existing patient information.
Delete patient records.
View patient-related reports.
Validate required patient details before saving.
Prevent admission dates later than the current date.
Use a responsive interface built with Bootstrap 5.
Technologies Used
Java 17
Spring Boot 3.5.6
Spring Web
Spring Data JPA
Hibernate
MySQL
HTML5
CSS3
JavaScript
Bootstrap 5
Apache Maven
Git and GitHub
Railway
Project Structure
``` text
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
```
Patient Details
The system manages the following patient information:
Patient ID
Patient Name
Age
Gender
Admission Date
Ailment
Assigned Doctor
Validation Rules
Patient name is required and accepts letters, spaces, hyphens, and
apostrophes.
Age is required.
Gender is required.
Admission date is required and must be today or an earlier date.
Ailment is required.
Assigned doctor is required.
Database Setup
Install MySQL Server and MySQL Workbench.
Create a database named `hospital\_db`.
Configure the MySQL connection in
`src/main/resources/application.properties`.
Set the database password using the `DB\_PASSWORD` environment
variable.
Configure the database URL and username using `DB\_URL` and
`DB\_USERNAME`.
Create the database using:
``` sql
CREATE DATABASE hospital\_db;
```
Example `application.properties` configuration:
``` properties
spring.datasource.url=${DB\_URL:jdbc:mysql://localhost:3306/hospital\_db}
spring.datasource.username=${DB\_USERNAME:root}
spring.datasource.password=${DB\_PASSWORD}
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
server.port=${PORT:8080}
```
Spring Data JPA/Hibernate creates or updates the `patients` table when
schema generation is enabled.
Important: Do not hardcode or upload database passwords, API keys,
or other sensitive credentials to GitHub. On Railway, configure the
database variables in the application service and connect them to the
MySQL service using Railway variable references.
How to Run
Clone the repository:
    `bash git clone https://github.com/MdREHAN09/Hospital-Management-System.git`
Open the project folder:
    `bash cd Hospital-Management-System`
Create the MySQL database:
    `sql CREATE DATABASE hospital\_db;`
Configure `DB\_URL`, `DB\_USERNAME`, and `DB\_PASSWORD` for your MySQL
database.
Open the project in Eclipse IDE or another Java IDE.
Build the project:
    `bash mvn clean package -DskipTests`
Run the Spring Boot application:
    `bash java -jar target/hospital-management-system-0.0.1-SNAPSHOT.jar`
Open the application in your browser:
    `text http://localhost:8080`
API Endpoints
Base URL path: `/api/v1/patients`
Method   Endpoint             Description
---
POST     `/api/v1/patients`   Create a new patient record
The application interface also provides modules for viewing, updating,
deleting, and reporting patient records. Refer to the controller source
code for the exact routes of those operations.
Live Demo
Deployed Website:
https://hospital-management-system-production-1.up.railway.app/
Screenshots
Dashboard
`<img width="100%" alt="Hospital Management System Dashboard" src="https://github.com/user-attachments/assets/ad1d6170-c716-4b25-a380-c74173997eff" />`{=html}
Add Patient
`<img width="100%" alt="Add Patient" src="https://github.com/user-attachments/assets/d1dd6dd4-03a5-4bf8-ac56-c9e46aaab9cb" />`{=html}
Update Patient
`<img width="100%" alt="Update Patient" src="https://github.com/user-attachments/assets/683dd2af-c3c0-4031-b127-7638fac0bf2b" />`{=html}
Delete Patient
`<img width="100%" alt="Delete Patient" src="https://github.com/user-attachments/assets/e6515e9c-ca9b-4557-8a27-47ac264fdb8a" />`{=html}
View Patients
`<img width="100%" alt="View Patients" src="https://github.com/user-attachments/assets/f8514023-3e1c-46a9-b6f5-263c8725a4ec" />`{=html}
Patient Reports
`<img width="100%" alt="Patient Reports" src="https://github.com/user-attachments/assets/cabbb205-16ea-4a41-bc8d-ed8ed05bb764" />`{=html}
Author
Name: Mohammed Rehan  
Department: Computer Science and Engineering (CSE)  
College: Alva's Institute of Engineering & Technology  
USN / Roll Number: 4AL24CS127
---
For issues or suggestions, please open an issue in the GitHub
repository.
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
