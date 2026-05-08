# Custom Application using Salesforce Cloud: Student Management System

## Project Overview
This project involves the design and development of a **Student Management System** using the **Salesforce Cloud Platform**. The application is built using **Salesforce Lightning Experience** and demonstrates core Salesforce capabilities including Custom Objects, Fields, Relationships, Validation Rules, Reports, and Dashboards.

## Project Requirements Checklist
- [x] Custom Application (Student Success App)
- [x] Custom Objects (Student, Course, Enrollment)
- [x] Custom Fields & Tabs
- [x] CRUD Operations (Create, Read, Update, Delete)
- [x] Validation Rules
- [x] Relationships (Master-Detail / Lookup)
- [x] Reports and Dashboards
- [x] User Security (Profiles & Permissions)

---

## 1. Step-by-Step Salesforce Setup

### Step 1: Sign up for Salesforce Developer Edition
1. Go to [developer.salesforce.com/signup](https://developer.salesforce.com/signup).
2. Fill in your details (Name, Email, Role, Company, etc.).
3. Verify your email and set your password.
4. Log in to your Salesforce Org.

### Step 2: Create a Custom App
1. Go to **Setup** (Gear icon) -> **App Manager**.
2. Click **New Lightning App**.
3. **App Name**: `Student Success App`.
4. **Developer Name**: `Student_Success_App`.
5. Upload a logo (optional) and choose a primary color.
6. Under **Navigation Items**, add `Students`, `Courses`, `Enrollments`, `Reports`, and `Dashboards` (after creating objects).
7. Under **User Profiles**, assign the app to **System Administrator** and other relevant profiles.

---

## 2. Object & Field Configuration

### Object 1: Student (__c)
- **Label**: Student
- **Plural Label**: Students
- **Custom Fields**:
  | Field Label | Data Type | Description |
  |-------------|-----------|-------------|
  | Student Name| Text (Name)| Primary Name Field |
  | Age         | Number(2,0)| Age of the student |
  | Email       | Email     | Contact email |
  | Phone       | Phone     | Contact number |
  | Status      | Picklist  | Active, Inactive, Graduated |
  | Date of Birth| Date     | Student's DOB |

### Object 2: Course (__c)
- **Label**: Course
- **Plural Label**: Courses
- **Custom Fields**:
  | Field Label | Data Type | Description |
  |-------------|-----------|-------------|
  | Course Name | Text (Name)| Name of the course |
  | Credits     | Number(1,0)| Credit points (1-5) |
  | Department  | Picklist  | CS, IT, Mechanical, Civil |

### Object 3: Enrollment (__c)
- **Label**: Enrollment
- **Plural Label**: Enrollments
- **Custom Fields**:
  | Field Label | Data Type | Description |
  |-------------|-----------|-------------|
  | Student     | Master-Detail| Relationship to Student |
  | Course      | Master-Detail| Relationship to Course |
  | Grade       | Picklist  | A, B, C, D, F |
  | Enrollment Date| Date   | Today's Date |

---

## 3. Validation Rules
To ensure data integrity, the following validation rules are implemented:

1.  **Minimum Age Check**:
    - **Object**: Student
    - **Formula**: `Age__c < 18`
    - **Error Message**: "Student must be at least 18 years old."
2.  **Active Status Check**:
    - **Object**: Student
    - **Formula**: `ISBLANK(Email__c)`
    - **Error Message**: "Email is required for record creation."

---

## 4. Reports and Dashboards Setup

### Creating a Report
1. Go to the **Reports** tab -> **New Report**.
2. Select Category: **Other Reports** -> **Enrollments with Students and Courses**.
3. Click **Start Report**.
4. Add Columns: Student Name, Course Name, Grade.
5. Group Rows by: `Course Name`.
6. Click **Save & Run** (Name: `Enrollment by Course`).

### Creating a Dashboard
1. Go to the **Dashboards** tab -> **New Dashboard**.
2. Name: `Student Success Dashboard`.
3. Click **+ Component**.
4. Select the `Enrollment by Course` report.
5. Choose a **Donut Chart** or **Bar Chart** to visualize data.
6. Click **Save** and **Done**.

---

## 5. CRUD Operations (Output Explanation)
Salesforce provides a built-in UI for CRUD operations:
- **Create**: Click "New" button on any object tab.
- **Read**: Click on a record name to view details.
- **Update**: Click "Edit" on a record detail page.
- **Delete**: Select "Delete" from the record action menu.

---

## 6. Viva Questions and Answers

**Q1: What is Salesforce Lightning?**
*A: It is a modern component-based framework for app development from Salesforce, designed to simplify processes for business users.*

**Q2: What is the difference between a Custom Object and a Standard Object?**
*A: Standard Objects are provided by Salesforce (e.g., Account, Contact). Custom Objects are created by the user to store information unique to their business.*

**Q3: What is a Master-Detail relationship?**
*A: It is a strong relationship where the child record is deleted if the parent is deleted, and the parent controls the security of the child.*

**Q4: What are Validation Rules?**
*A: Validation rules verify that the data a user enters in a record meets the standards you specify before the user can save the record.*

**Q5: What is a Salesforce Dashboard?**
*A: A dashboard is a visual representation of data from multiple reports, providing a real-time snapshot of key metrics.*

---

## 7. Conclusion
This project successfully demonstrates the creation of a Custom Application on the Salesforce Cloud. By leveraging the Lightning Platform, we built a scalable Student Management System with automated validation, relational data management, and insightful reporting, showcasing the power of SaaS (Software as a Service) and PaaS (Platform as a Service) in modern cloud computing.

---

## Screenshot Descriptions (For Reference)
1. **App Manager Screen**: Shows the "Student Success App" listed in the lightning app list.
2. **Object Manager**: Shows the list of custom objects (`Student__c`, `Course__c`).
3. **Record Creation Page**: A screenshot of the "New Student" form with fields and validation errors.
4. **Reports Page**: A bar chart showing students enrolled per course.
5. **Dashboard Page**: A complete view of the Student Success Dashboard with multiple charts.
