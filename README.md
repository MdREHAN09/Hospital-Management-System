# 🏥 Hospital Management System

A web-based Hospital Management System developed using **Java Spring Boot, MySQL, HTML, CSS, JavaScript, and Bootstrap 5**. The application helps manage patient records, doctor assignments, admissions, and patient reports through a responsive dashboard.

## 🌐 Live Demo

**Live Application:** https://hospital-management-system-production-1.up.railway.app/

**GitHub Repository:** https://github.com/MdREHAN09/Hospital-Management-System

## 📌 Project Overview

The Hospital Management System is designed to simplify patient record management in hospitals and healthcare institutions.

It provides an easy-to-use interface for adding, updating, deleting, viewing, and managing patient information. It also provides dashboard statistics and reports for better record management.

## ✨ Features

- **Dashboard:** Displays total patients, male patients, female patients, and doctor-wise patient counts.
- **Add Patient:** Register new patients with their personal and admission details.
- **Update Patient:** Modify existing patient information.
- **Delete Patient:** Remove patient records.
- **View Patients:** Display all registered patients.
- **Reports:** Generate patient-related reports.
- **Form Validation:** Validate patient information before submission.
- **Responsive Design:** Supports desktop, tablet, and mobile screens.
- **Database Integration:** Store and manage patient information using MySQL.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Java 17 | Backend programming |
| Spring Boot 3.5.6 | Backend framework |
| Spring Data JPA | Database operations |
| Hibernate | ORM |
| MySQL | Database |
| HTML5 | Web page structure |
| CSS3 | Styling |
| JavaScript | Frontend functionality |
| Bootstrap 5 | Responsive UI |
| Maven | Dependency management |
| Railway | Cloud deployment |
| Git & GitHub | Version control |

## 🏗️ Project Architecture

The application follows a layered architecture.

```text
HospitalManagementSystem/
│
├── database/
│   └── hospitaldb.sql
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/example/hospital/
│       │       ├── HospitalApplication.java
│       │       ├── controller/
│       │       │   └── PatientController.java
│       │       ├── dto/
│       │       │   └── PatientDTO.java
│       │       ├── entity/
│       │       │   └── Patient.java
│       │       ├── exception/
│       │       ├── repository/
│       │       └── service/
│       │
│       └── resources/
│           ├── application.properties
│           └── static/
│               ├── index.html
│               ├── css/
│               │   └── style.css
│               └── js/
│                   └── app.js
│
├── ss/
│   ├── 01-Dashboard.png
│   ├── 02-Add Patient.png
│   ├── 03-Update Patient.png
│   ├── 04-Delete Patient.png
│   ├── 05-View Patients.png
│   └── 06-Reports.png
│
├── pom.xml
└── README.md
```

## 🗄️ Database Details

**Database Name:** `hospital_db`

**Table Name:** `patients`

| Column | Data Type | Description |
|---|---|---|
| patientid | INT | Primary key |
| patient_name | VARCHAR(100) | Patient name |
| age | INT | Patient age |
| gender | VARCHAR(10) | Patient gender |
| admission_date | DATE | Admission date |
| ailment | VARCHAR(255) | Patient ailment |
| assigned_doctor | VARCHAR(100) | Assigned doctor |

The database script is available in:

`database/hospitaldb.sql`

## 🔗 REST API Endpoints

**Base URL:**

```text
/api/v1/patients
```

The following is the intended CRUD endpoint structure. Confirm the exact mappings in `PatientController.java` before using them.

| HTTP Method | Endpoint | Operation |
|---|---|---|
| GET | `/api/v1/patients` | Retrieve all patients |
| GET | `/api/v1/patients/{id}` | Retrieve patient by ID |
| POST | `/api/v1/patients` | Add a new patient |
| PUT | `/api/v1/patients/{id}` | Update patient details |
| DELETE | `/api/v1/patients/{id}` | Delete a patient |

**Example POST Request:**

```http
POST /api/v1/patients
Content-Type: application/json
```

Example request body (adjust field names to match `PatientDTO.java`):

```json
{
  "patientName": "Rahul Kumar",
  "age": 25,
  "gender": "Male",
  "admissionDate": "2026-12-10",
  "ailment": "Fever",
  "assignedDoctor": "Dr. Arjun"
}
```

## ⚙️ Installation and Setup

### Prerequisites

Install the following:

- JDK 17 or later
- Apache Maven 3.6+
- MySQL Server
- MySQL Workbench
- Eclipse IDE, IntelliJ IDEA, or VS Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/MdREHAN09/Hospital-Management-System.git
```

### Step 2: Open the Project

Open the project folder in your preferred Java IDE.

### Step 3: Create the Database

Open MySQL Workbench and execute:

```sql
CREATE DATABASE hospital_db;
```

Import or execute the SQL script:

```text
database/hospitaldb.sql
```

### Step 4: Configure Database Connection

Open:

```text
src/main/resources/application.properties
```

For local development, configure:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/hospital_db?useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD

spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
```

Replace `YOUR_MYSQL_PASSWORD` with your local MySQL password.

### Step 5: Run the Application

Using Maven:

```bash
mvn clean install
mvn spring-boot:run
```

Or run `HospitalApplication.java` from your IDE.

### Step 6: Open the Application

```text
http://localhost:8080
```

## ☁️ Railway Deployment

The application is deployed using Railway with a separate MySQL service.

Configure these environment variables in the Spring Boot service:

| Variable | Value |
|---|---|
| DB_URL | Railway MySQL JDBC connection URL |
| DB_USERNAME | Railway MySQL username |
| DB_PASSWORD | Railway MySQL password |

The database connection should use Railway's internal MySQL host, port, and database variables rather than `localhost`.

Keep database credentials private. Never commit passwords to GitHub.

## 📸 Screenshots

### 1. Dashboard

![Dashboard](https://github.com/user-attachments/assets/ad1d6170-c716-4b25-a380-c74173997eff)

### 2. Add Patient

![Add Patient](https://github.com/user-attachments/assets/d1dd6dd4-03a5-4bf8-ac56-c9e46aaab9cb)

### 3. Update Patient

![Update Patient](https://github.com/user-attachments/assets/683dd2af-c3c0-4031-b127-7638fac0bf2b)

### 4. Delete Patient

![Delete Patient](https://github.com/user-attachments/assets/e6515e9c-ca9b-4557-8a27-47ac264fdb8a)

### 5. View Patients

![View Patients](https://github.com/user-attachments/assets/f8514023-3e1c-46a9-b6f5-263c8725a4ec)

### 6. Reports

![Reports](https://github.com/user-attachments/assets/cabbb205-16ea-4a41-bc8d-ed8ed05bb764)

## 🔒 Validation and Security

- Validate patient information before submission.
- Prevent invalid patient ages.
- Validate admission dates.
- Keep database credentials in environment variables.
- Use appropriate exception handling.
- Avoid exposing sensitive database information.

## 🚀 Future Enhancements

- Admin login and authentication.
- Doctor management module.
- Appointment scheduling.
- Patient billing and payment management.
- Role-based access control.
- PDF report generation.
- Email notifications.

## 👨‍💻 Developer Information

**Name:** Mohammed Rehan

**Department:** Computer Science and Engineering (CSE)

**College:** Alva's Institute of Engineering & Technology

**GitHub:** [MdREHAN09](https://github.com/MdREHAN09)

**Project:** Hospital Management System

## 📜 License

This project is developed for educational purposes. You may use and modify it for learning and academic purposes.

---

⭐ If you find this project useful, consider giving the repository a star on GitHub.

**Thank You!**
