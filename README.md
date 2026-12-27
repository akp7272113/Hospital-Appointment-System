# 🏥 Hospital Appointment System

A web-based Hospital Appointment Management System developed using **Java, Spring Boot, MySQL, HTML, CSS, and JavaScript**.

This project provides a simple and responsive interface to manage patient records and perform CRUD (Create, Read, Update, Delete) operations.

## 🚀 Features

- Add/Register New Patients
- View All Patient Records
- Search Patients
- View Patient Details by ID
- Update Patient Information
- Partial Update using PATCH
- Delete Patient Records
- Form Validation
- Duplicate Email Prevention
- Responsive User Interface
- MySQL Database Integration
- RESTful API Development

## 🛠️ Technologies Used

### Backend
- Java
- Spring Boot
- Spring Web
- Spring Data JPA
- Hibernate
- REST APIs
- Maven

### Frontend
- HTML5
- CSS3
- JavaScript

### Database
- MySQL

### Development Tools
- IntelliJ IDEA
- MySQL Workbench
- Postman
- Git & GitHub

## 📂 Project Structure

```text
Hospital-Appointment-System/
│
├── src/
│   └── main/
│       ├── java/
│       │   └── com/hospital/appointment/
│       │       ├── controller/
│       │       ├── entity/
│       │       ├── repository/
│       │       ├── service/
│       │       └── HospitalAppointmentSystemApplication.java
│       │
│       └── resources/
│           ├── static/
│           │   ├── index.html
│           │   ├── style.css
│           │   └── script.js
│           └── application.properties
│
├── pom.xml
└── README.md
```

## 🔗 REST API Endpoints

Base URL:

```text
http://localhost:8080/api/patients
```

| HTTP Method | Endpoint | Description |
|---|---|---|
| POST | `/register` | Register a new patient |
| GET | `/` | Get all patients |
| GET | `/{id}` | Get patient by ID |
| PUT | `/{id}` | Update complete patient details |
| PATCH | `/{id}` | Update selected patient details |
| DELETE | `/{id}` | Delete a patient |

## ⚙️ Installation and Setup

### 1. Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open Project

Open the project in IntelliJ IDEA.

### 3. Create MySQL Database

```sql
CREATE DATABASE hospital_db;
```

### 4. Configure Database

Update `src/main/resources/application.properties`:

```properties
spring.application.name=hospital-appointment-system

spring.datasource.url=jdbc:mysql://localhost:3306/hospital_db
spring.datasource.username=root
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

server.port=8080
```

Set the `DB_PASSWORD` environment variable to your local MySQL password before running the application.

### 5. Run Application

Run the main Spring Boot application class:

```text
HospitalAppointmentSystemApplication.java
```

Or use Maven:

```bash
mvn spring-boot:run
```

### 6. Open Website

```text
http://localhost:8080/
```

## 📸 Screenshots

<img width="1898" height="905" alt="image" src="https://github.com/user-attachments/assets/3a08ec9b-7b41-4e96-9551-fa71406224f3" />
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/b561e041-86b0-4ef2-bc19-ba7407e37343" />



## 🎯 Learning Outcomes

- Understanding Spring Boot application architecture.
- Developing RESTful APIs.
- Performing CRUD operations using Spring Data JPA.
- Connecting Spring Boot with MySQL.
- Integrating HTML, CSS, and JavaScript with backend APIs.
- Handling HTTP methods and API responses.
- Managing projects using Git and GitHub.

## 👨‍💻 Developer

**Abhishek Kumar Pal**

B.Tech – Computer Science Engineering

Interested in Java Development, Spring Boot, Backend Development, and Full Stack Development.

🔗 **LinkedIn:** https://www.linkedin.com/in/abhishek-kumar-pal-649948306/

---

⭐ If you find this project useful, feel free to explore and give it a star!
