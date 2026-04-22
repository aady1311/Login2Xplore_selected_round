# Student Enrollment Form — JsonPowerDB Micro Project

A simple web-based Student Enrollment Form that stores and manages student data in **JsonPowerDB** using plain HTML, CSS, and JavaScript (jQuery).

---

## Table of Contents

- [Description](#description)
- [Benefits of using JsonPowerDB](#benefits-of-using-jsonpowerdb)
- [Scope of Functionalities](#scope-of-functionalities)
- [Examples of Use](#examples-of-use)
- [Project Status](#project-status)
- [Release History](#release-history)
- [Sources](#sources)

---

## Description

This project is a **Student Enrollment Form** built as part of a micro project assignment. It allows users to enroll new students or update existing student records stored in the `SCHOOL-DB` database (`STUDENT-TABLE` relation) on JsonPowerDB.

**Tech Stack:** HTML · CSS · JavaScript · jQuery · JsonPowerDB REST API

**Input Fields:**
| Field | Type |
|---|---|
| Roll No *(Primary Key)* | Text |
| Full Name | Text |
| Class | Text |
| Birth Date | Date |
| Address | Text |
| Enrollment Date | Date |

**Form Behaviour:**
- On page load, only Roll No is active; all other fields and buttons are disabled.
- Enter a Roll No and press Tab/Enter:
  - **Not found** → enables all fields + [Save] + [Reset] for new entry.
  - **Found** → fills form with existing data, enables [Update] + [Reset] for editing.
- [Reset] clears the form back to the initial state at any time.

---

## Benefits of using JsonPowerDB

- **Simplest & Fastest** — Schema-free, server-side NoSQL database with a REST API. No setup, no SQL, no ORM needed.
- **Multi-mode DB** — Supports Document DB, Key-Value DB, RDBMS, GeoSpatial, and Time Series in one platform.
- **Low Development Cost** — Minimal code required to perform CRUD operations via simple HTTP POST requests.
- **Real-time Data** — Inbuilt support for real-time data processing and analytics.
- **Serverless** — No need to manage or configure a backend server; the API is ready to use.
- **Secure** — Token-based authentication for every API request.
- **Free to use** — Community edition available for learning and development.

---

## Scope of Functionalities

- **Save** a new student record when Roll No does not exist in the database.
- **Retrieve** and display an existing student record when Roll No is found.
- **Update** an existing student record with new values.
- **Reset** the form to its initial state at any point.
- **Validation** — prevents saving/updating if any field is left empty.

---

## Examples of Use

**Saving a new student:**
```
1. Enter Roll No: 101
2. (Not found) → Fill in Full Name, Class, Birth Date, Address, Enrollment Date
3. Click [Save] → Record stored in SCHOOL-DB / STUDENT-TABLE
```

**Updating an existing student:**
```
1. Enter Roll No: 101
2. (Found) → Form auto-fills with existing data
3. Edit any field (e.g., Address)
4. Click [Update] → Record updated in database
```

**API Request format used (PUT):**
```json
{
  "token": "<your-token>",
  "cmd": "PUT",
  "dbName": "SCHOOL-DB",
  "rel": "STUDENT-TABLE",
  "jsonStr": {
    "Roll-No": "101",
    "Full-Name": "Aditya Yadav",
    "Class": "12",
    "Birth-Date": "2005-06-15",
    "Address": "Mumbai",
    "Enrollment-Date": "2024-04-18"
  }
}
```

---

## Project Status

✅ Complete and functional.

- Form save, retrieve, and update working via JsonPowerDB REST API.
- Validation and UI state management implemented.
- Hosted locally via Live Server / Python HTTP server.

---

## Release History

| Version | Date | Description |
|---|---|---|
| v1.0.0 | April 2026 | Initial release — Student Enrollment Form with Save, Update, Reset using JsonPowerDB |

---

## Sources

- [JsonPowerDB Documentation](http://login2explore.com/jpdb/docs.html)
- [JsonPowerDB GitHub](https://github.com/BeAgarwal/JsonPowerDB)
- [Login2Explore](http://login2explore.com)
- [jQuery Docs](https://api.jquery.com/)
- [Mastering Markdown](https://guides.github.com/features/mastering-markdown/)
