# Hospital Management System

A four-layer Spring Boot REST API with MySQL persistence and a Bootstrap 5 + Vanilla JavaScript frontend.

## Requirements
- JDK 17 or later
- Maven 3.6+
- MySQL Server / MySQL Workbench
- Eclipse IDE (or another Java IDE)

## 1. Configure MySQL
Create the database in MySQL Workbench:

```sql
CREATE DATABASE hospital_db;
```

## 2. Configure database credentials
Open `src/main/resources/application.properties` and replace:

```properties
spring.datasource.password=${DB_PASSWORD:YOUR_MYSQL_PASSWORD}
```

with your actual local MySQL password, for example:

```properties
spring.datasource.password=your_actual_password
```

Do not share your database password. You can alternatively set `DB_URL`, `DB_USERNAME`, and `DB_PASSWORD` as environment variables.

## 3. Import into Eclipse
1. Extract the ZIP file.
2. Open Eclipse.
3. Select **File → Import → Existing Maven Projects**.
4. Select the extracted `HospitalManagementSystem` folder.
5. Finish and wait for Maven dependencies to download.
6. Open `HospitalApplication.java`.
7. Right-click → **Run As → Java Application** (or Spring Boot App if Spring Tools is installed).

## 4. Open the application
Visit: http://localhost:8080/

The first successful database connection will allow Hibernate to create/update the `Patients` table automatically (`ddl-auto=update`).

## REST API endpoints

| Method | URL | Purpose |
|---|---|---|
| POST | `/api/v1/patients` | Add patient (201) |
| GET | `/api/v1/patients` | List all patients (200) |
| GET | `/api/v1/patients/{patientId}` | Get one patient (200 / 404) |
| PUT | `/api/v1/patients/{patientId}` | Update patient (200 / 404) |
| DELETE | `/api/v1/patients/{patientId}` | Delete patient (204 / 404) |
| GET | `/api/v1/patients/reports/admissions?start=2026-01-01&end=2026-12-31` | Admission date report |
| GET | `/api/v1/patients/reports/ailment?ailment=Fever` | Search ailment |
| GET | `/api/v1/patients/reports/doctor?doctor=Dr.%20Kumar` | Search by doctor |
| GET | `/api/v1/patients/reports/doctor-counts` | Doctor-wise patient counts |

## Sample POST JSON

```json
{
  "patientName": "Aarav Sharma",
  "age": 35,
  "gender": "Male",
  "admissionDate": "2026-11-28",
  "ailment": "Fever",
  "assignedDoctor": "Dr. Kumar"
}
```

## Validation and rubric alignment
- Frontend uses native required/min/max/maxlength constraints and JavaScript checks for age, date ranges, and future admission dates.
- Backend DTO uses Jakarta Bean Validation (`@NotBlank`, `@Size`, `@Min`, `@Max`, `@Pattern`, `@NotNull`, and `@PastOrPresent`).
- `GlobalExceptionHandler` returns structured JSON for validation failures (400), invalid requests (400), and missing patients (404).
- The controller returns 201 for creation, 200 for successful reads/updates, and 204 for deletion.
- Report query strings are built with `URLSearchParams` to safely encode filter values.

## Architecture
- Presentation: `PatientController`
- Business logic: `PatientService`, `PatientServiceImpl`
- Persistence: `PatientRepository`
- Database mapping: `Patient` entity
- DTO validation and error responses: `PatientDTO`, `GlobalExceptionHandler`
- Frontend: `static/index.html`, `static/css/style.css`, `static/js/app.js`

All patient data is fetched from and saved to MySQL through the REST API. No hardcoded patient array is used as the data store.

## Patient number behavior
- `PatientID` is generated automatically by MySQL/JPA using `IDENTITY` auto-increment.
- The Add Patient form does not let users type a patient number. After saving, the UI displays the generated patient number returned by the API.
- The Update Patient tab first finds the patient by patient number, then loads the existing details for editing.
- The Delete Patient tab first finds and previews the patient by patient number, then asks for confirmation before deleting.


## Doctor and ailment suggestions; today's admission date
- Add Patient and Update Patient forms provide selectable suggestions for common doctor names and ailments. You can also type a different value.
- The Add Patient admission date is automatically pre-filled with the computer's current local date. After adding a patient, the form resets to today's date again.
- The date remains editable if the patient was admitted on a different day.

### Admission date validation
- The Add and Update forms set the maximum selectable admission date to today.
- The browser-side JavaScript rejects future dates with a clear message.
- The backend also enforces `@PastOrPresent`, so future dates are rejected even if a request bypasses the browser.


### Patient-name validation and refreshed interface
- Patient names accept Unicode letters, spaces, hyphens, and apostrophes (for example: Rehan, Mary Jane, Anne-Marie, O'Connor).
- Digits and other symbols are rejected in both Add and Update forms; backend DTO validation enforces the same rule.
- The frontend stylesheet has a refreshed responsive light interface.


### Recent UI and validation update
- Navigation actions are arranged in a left-side vertical sidebar (responsive on mobile).
- Patient names are validated live; numeric-only names and special characters are rejected with a clear message on Add and Update.
- Backend DTO applies the same patient-name rule.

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

