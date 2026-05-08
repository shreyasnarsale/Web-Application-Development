# Salesforce Custom Application Implementation Guide

This document provides the technical procedure for building the **Student Management System** on Salesforce Cloud.

## 1. Object Creation Procedure
To create custom objects:
1. Navigate to **Setup** > **Object Manager**.
2. Click **Create** > **Custom Object**.
3. Define Labels (e.g., `Student`, `Course`).
4. Set "Data Sharing" to "Read/Write".
5. Enable "Allow Reports" and "Allow Search".
6. Save the object.

## 2. Field Configuration
For each object, add custom fields:
1. In Object Manager, select your object (e.g., `Student`).
2. Go to **Fields & Relationships** > **New**.
3. Select the Data Type (Text, Number, Date, Picklist).
4. Enter Field Label and Length.
5. Set Field-Level Security (Visible to all profiles).
6. Add to Page Layout.

## 3. Creating Relationships
To link `Enrollment` to `Student` and `Course`:
1. In `Enrollment` Object, go to **Fields & Relationships** > **New**.
2. Select **Master-Detail Relationship**.
3. Related To: `Student`.
4. Repeat for `Course`.

## 4. Validation Rules Logic
| Rule Name | Object | Error Condition Formula |
|-----------|--------|-------------------------|
| Valid_Age | Student| `Age__c < 18` |
| Req_Email | Student| `ISBLANK(Email__c)` |
| Valid_Credits| Course | `Credits__c < 1 || Credits__c > 5` |

## 5. Reports and Dashboards Setup
1. **Report Type**: Use "Enrollments with Students" if available, or create a custom report type.
2. **Filters**: Set "Show Me" to "All Enrollments" and "Date" to "All Time".
3. **Visualization**: Use a **Pie Chart** for "Department-wise Courses" and a **Column Chart** for "Student Grades".

## 6. Security (Profiles & Permissions)
1. Go to **Setup** > **Profiles**.
2. Clone the `Standard User` profile as `Student App User`.
3. Under **Custom Object Permissions**, grant CRUD (Create, Read, Edit, Delete) access for Student, Course, and Enrollment objects.
4. Assign this profile to your test users.

## 7. Deployment Module
Since this is a Cloud-native application, deployment involves:
1. Moving metadata using **Change Sets** (between Sandboxes and Production).
2. Or using **Salesforce CLI** with VS Code to push source code to the org.
3. For this mini-project, "Deployment" is considered successful once the app is active and accessible in the **App Launcher**.
