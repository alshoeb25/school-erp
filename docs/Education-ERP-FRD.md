# Education ERP - Functional Requirements Document (FRD)

## Document Information
- **Project Name**: Excellence Academy - Education ERP System
- **Version**: 1.0
- **Date**: January 10, 2026
- **Prepared By**: Technology Team
- **Status**: Final

---

## Table of Contents
1. [Executive Summary](#1-executive-summary)
2. [System Overview](#2-system-overview)
3. [User Roles & Permissions](#3-user-roles--permissions)
4. [Functional Requirements](#4-functional-requirements)
5. [Technical Architecture](#5-technical-architecture)
6. [Security & Compliance](#6-security--compliance)
7. [Integration Points](#7-integration-points)
8. [Reporting & Analytics](#8-reporting--analytics)
9. [Appendices](#9-appendices)

---

## 1. Executive Summary

### 1.1 Purpose
The Education ERP is a comprehensive, cloud-based platform designed to digitize and streamline all aspects of school operations including Admissions, Academics, Administration, and Library Management.

### 1.2 Scope
The system will serve multiple stakeholder groups (Students, Teachers, Parents, Administrators) across multiple campuses with support for various educational boards (CBSE, ICSE, IGCSE, IB, State Board).

### 1.3 Objectives
- Automate admission process from enquiry to enrollment
- Enable digital classroom management and online learning
- Streamline administrative operations
- Provide real-time visibility to parents on child's progress
- Generate comprehensive analytics and reports
- Ensure data security and compliance

---

## 2. System Overview

### 2.1 System Architecture
```
┌─────────────────────────────────────────────────────────┐
│                    School Website                        │
│              (React.js - Public Portal)                  │
└──────────────────────┬──────────────────────────────────┘
                       │
┌──────────────────────┴──────────────────────────────────┐
│                                                          │
│              Backend API Layer (Node.js)                 │
│         Express.js + MongoDB/PostgreSQL                  │
│                                                          │
└──────────────┬───────────────────────────┬──────────────┘
               │                           │
┌──────────────┴────────────┐  ┌──────────┴──────────────┐
│   ERP Frontend Portal     │  │  Admin Panel (Laravel)   │
│      (React.js)           │  │   PHP + MySQL/MariaDB    │
│  - Student Dashboard      │  │  - Super Admin           │
│  - Teacher Dashboard      │  │  - System Configuration  │
│  - Parent Dashboard       │  │  - Master Data Mgmt      │
└───────────────────────────┘  └─────────────────────────┘
```

### 2.2 Technology Stack

#### Frontend
- **Framework**: React.js 18+
- **UI Library**: Material-UI / Ant Design
- **State Management**: Redux Toolkit / Zustand
- **Routing**: React Router v6
- **Form Handling**: React Hook Form + Yup validation
- **API Client**: Axios
- **Real-time**: Socket.io-client
- **Charts**: Recharts / Chart.js

#### Backend API (Node.js)
- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Database**: MongoDB (NoSQL) / PostgreSQL (SQL)
- **ORM**: Mongoose / Sequelize
- **Authentication**: JWT + Passport.js
- **File Upload**: Multer + AWS S3
- **Email**: Nodemailer + SendGrid
- **SMS**: Twilio
- **Payment**: Razorpay / Stripe
- **Real-time**: Socket.io
- **Documentation**: Swagger/OpenAPI

#### Backend Admin Panel (Laravel)
- **Framework**: Laravel 10+
- **Database**: MySQL 8+ / MariaDB
- **Admin Panel**: Laravel Nova / Filament
- **Authentication**: Laravel Sanctum
- **Queue**: Redis + Laravel Horizon
- **Cache**: Redis
- **Search**: Laravel Scout + Algolia

#### Infrastructure
- **Hosting**: AWS / Azure / GCP
- **CDN**: CloudFlare
- **Storage**: AWS S3 / Azure Blob
- **Monitoring**: New Relic / Datadog
- **CI/CD**: GitHub Actions / Jenkins
- **Containerization**: Docker + Kubernetes

---

## 3. User Roles & Permissions

### 3.1 Role Hierarchy

#### 3.1.1 Super Admin
**Access Level**: Full system access across all schools

**Permissions**:
- Create and manage multiple school instances
- Configure system-wide settings
- Manage all user accounts
- Access all modules and data
- Generate consolidated reports
- Manage billing and subscriptions
- Configure integrations
- Audit logs access

#### 3.1.2 Head of School / Principal
**Access Level**: Full access to assigned school

**Permissions**:
- View all dashboards and reports
- Approve admissions and transfers
- Manage staff (hire, terminate, transfers)
- Approve budgets and expenses
- Configure school-specific settings
- Access all academic data
- Communicate with all stakeholders
- Generate school-level reports

#### 3.1.3 Admin
**Access Level**: Administrative functions

**Permissions**:
- Manage master data (classes, sections, subjects)
- Configure timetables
- Manage fee structures
- Process admissions
- Manage transport and routes
- Manage hostel allocations
- Process salary and payments
- Manage vendor relationships
- Generate administrative reports

#### 3.1.4 Department Head
**Access Level**: Department-specific access

**Permissions**:
- Manage department teachers
- View department performance
- Approve department budgets
- Manage department resources
- Generate department reports
- Coordinate departmental activities

#### 3.1.5 Teacher
**Access Level**: Teaching and student management

**Permissions**:
- Mark attendance (Biometric/RFID/Face ID)
- Upload teaching materials
- Create and assign homework
- Conduct online classes
- Grade assignments and tests
- Generate report cards
- Communicate with students and parents
- View class performance analytics
- Report disciplinary issues

#### 3.1.6 Student
**Access Level**: Learning and personal data

**Permissions**:
- View personal dashboard
- Access study materials
- Submit assignments
- Take online tests and quizzes
- Attend online classes
- View grades and report cards
- View timetable and announcements
- Download certificates
- Request leave
- View library account

#### 3.1.7 Parent/Guardian
**Access Level**: Child's academic and administrative data

**Permissions**:
- View child's dashboard
- Track academic progress
- View attendance and grades
- Pay fees online
- Request parent-teacher meetings
- Apply for leave on behalf of child
- Download report cards
- View timetable and events
- Communicate with teachers
- Track bus location (if transport opted)
- Benchmark child's performance

---

## 4. Functional Requirements

### 4.1 Admission Module

#### 4.1.1 Admission Enquiry Portal (Public Website)

**FR-ADM-001**: The system shall provide an "Admission Enquiry" button on the school website.

**FR-ADM-002**: Upon clicking, the system shall redirect users to the admission application form hosted within the ERP system.

**FR-ADM-003**: The application form shall collect the following information:

**Parent/Guardian Information**:
```
Father's Details:
├── First Name (Required, Alpha)
├── Last Name (Required, Alpha)
├── Occupation (Required, Text)
├── Company/Organization Name (Required, Text)
├── Mobile Number (Required, 10 digits, Unique)
├── Email ID (Required, Email format, Unique)
├── Annual Salary (Required, Numeric)
└── Salary Slip (Required, PDF/JPG, Max 2MB)

Mother's Details:
├── First Name (Required, Alpha)
├── Last Name (Required, Alpha)
├── Occupation (Required, Text)
├── Company/Organization Name (Required, Text)
├── Mobile Number (Required, 10 digits, Unique)
├── Email ID (Required, Email format, Unique)
├── Annual Salary (Required, Numeric)
└── Salary Slip (Required, PDF/JPG, Max 2MB)

Address:
├── Address Line 1 (Required)
├── Address Line 2 (Optional)
├── City (Required)
├── State (Required, Dropdown)
├── PIN Code (Required, 6 digits)
└── Country (Required, Default: India)
```

**Student Information**:
```
Child's Details:
├── First Name (Required, Alpha)
├── Surname (Required, Alpha)
├── Date of Birth (Required, Date picker)
├── Gender (Required, Dropdown: Male/Female/Other)
├── Category (Required, Dropdown)
│   ├── General
│   ├── Reserved
│   ├── Teacher's Ward
│   ├── Scholarship
│   ├── Sponsored
│   ├── Sports Quota
│   └── Military Service
├── Previous School Name (Required for Grades > UKG)
└── Medical Conditions (Optional, Text area)

Documents:
├── Child's Photo (Required, JPG/PNG, Max 500KB)
├── Birth Certificate/ID Proof (Required, PDF, Max 2MB)
└── Previous Year Report Card (Required for Grades > UKG, PDF, Max 2MB)
```

**Academic Preferences**:
```
├── Preferred Board (Required, Dropdown)
│   ├── CBSE
│   ├── ICSE
│   ├── IGCSE
│   ├── IB (International Baccalaureate)
│   └── State Board
├── Preferred Branch/Campus (Required, Dropdown)
├── Academic Year (Required, Dropdown: 2025-26, 2026-27)
├── Class/Grade (Required, Dropdown: Nursery to Grade 12)
└── Hostel Required (Required, Yes/No)
    └── If Yes: Sharing Type (Dropdown)
        ├── Single Sharing
        ├── Twin Sharing
        └── Multi Sharing
```

**Evaluation Preferences**:
```
├── Mode of Evaluation (Required)
│   ├── Online
│   └── Offline
└── Preferred Time Slot (Required, Dropdown)
    ├── 9:00 AM - 10:00 AM
    ├── 10:00 AM - 11:00 AM
    ├── 11:00 AM - 12:00 PM
    ├── 2:00 PM - 3:00 PM
    ├── 3:00 PM - 4:00 PM
    └── 4:00 PM - 5:00 PM
```

**FR-ADM-004**: The system shall validate all mandatory fields and file formats before allowing form submission.

**FR-ADM-005**: The system shall calculate and display the application fee (configurable by admin).

**FR-ADM-006**: The system shall integrate with payment gateway (Razorpay/Stripe) for application fee payment.

**FR-ADM-007**: Upon successful payment, the system shall:
- Generate unique Application ID (Format: EA-2025-NURSERY-0001)
- Display success message with Application ID
- Send confirmation email to parent with:
  - Application ID
  - Payment receipt (PDF)
  - School brochure (PDF link)
  - Next steps information
  - Evaluation date and time

**FR-ADM-008**: The system shall store all uploaded documents in secure cloud storage (AWS S3).

#### 4.1.2 Application Dashboard (Admin)

**FR-ADM-009**: The system shall provide an admission dashboard accessible to admission department staff.

**FR-ADM-010**: The dashboard shall display applications with the following filters:
- Academic Year
- Class/Grade
- Application Status (Pending, Under Review, Selected, Rejected, Waitlist)
- Application Date Range
- Branch/Campus
- Category

**FR-ADM-011**: The default view shall sort applications by:
- Primary: Class/Grade (ascending)
- Secondary: Application Date (ascending)

**FR-ADM-012**: Each application card shall display:
- Application ID
- Student Name
- Parent Contact
- Class Applied
- Application Date
- Evaluation Date/Time
- Current Status
- Quick Actions (View, Schedule, Evaluate)

#### 4.1.3 Evaluation Process

**FR-ADM-013**: The system shall allow admin to configure evaluation rounds (1-4 rounds) per class/grade:
1. Student Interview (Online/Offline)
2. Subject Knowledge Test (Online/Offline)
3. Psychometric Assessment (Online/Offline)
4. Parent-Student Discussion (Offline)

**FR-ADM-014**: For online evaluations, the system shall:
- Generate unique evaluation link
- Send link to parent's email 24 hours before scheduled time
- Allow video conference integration (Zoom/Google Meet)
- Provide online test interface with timer
- Auto-submit upon time completion

**FR-ADM-015**: For offline evaluations, the system shall:
- Send appointment confirmation to parents
- Generate hall ticket/entry pass
- Provide check-in functionality on evaluation day

**FR-ADM-016**: The system shall allow evaluators to score each round with:
- Numeric score (0-100)
- Qualitative feedback (Text area)
- Recommendation (Strong Accept/Accept/Waitlist/Reject)

**FR-ADM-017**: The system shall calculate composite score:
```
Composite Score = (Interview × 30%) + (Subject Test × 40%) + 
                  (Psychometric × 20%) + (Discussion × 10%)
```

**FR-ADM-018**: The system shall rank all applicants by composite score within each class/grade.

#### 4.1.4 Admission Confirmation

**FR-ADM-019**: The system shall allow admin to set:
- Total seats available per class/section
- Minimum cutoff score
- Category-wise reservations

**FR-ADM-020**: The system shall auto-generate merit list based on:
- Composite score
- Category reservations
- Seat availability

**FR-ADM-021**: Upon selection, the system shall:
- Send admission confirmation email to parents
- Include provisional admission letter (PDF)
- Display fee structure with payment deadline (configurable)
- Provide online payment link

**FR-ADM-022**: The fee structure shall include:
- Admission Fee (One-time)
- Tuition Fee (Annual/Quarterly/Monthly)
- Development Fee
- Security Deposit (Refundable)
- Books & Uniform (Estimated)
- Transport Fee (if opted)
- Hostel Fee (if opted)

**FR-ADM-023**: The system shall allow installment payment with:
- Number of installments (configurable)
- Installment amounts
- Due dates for each installment
- Late payment penalty (configurable %)

**FR-ADM-024**: Upon fee payment before deadline, the system shall:
- Generate Student ID (Format: EA-2025-NURSERY-A-001)
- Assign class and section
- Send final admission confirmation with:
  - Student ID
  - Class and Section
  - First day of school
  - Onboarding kit details
  - School policies document
  - Anti-bullying consent form (to be signed and returned)

**FR-ADM-025**: The system shall create student record with:
- Personal information
- Academic details
- Parent information
- Document repository
- Fee payment history
- Status: Enrolled

**FR-ADM-026**: For parents missing payment deadline, the system shall:
- Send reminder emails (3 days, 1 day before deadline)
- On deadline expiry: Send regret email
- Mark seat as available
- Send confirmation to next candidate in merit list

---

### 4.2 Administration Module

#### 4.2.1 Master Data Management

**FR-ADMIN-001**: The system shall allow Super Admin to create and manage multiple school instances with:
- School Name
- School Code
- Address and Contact
- Board Affiliations
- Branch/Campus details
- Logo and Branding
- Academic Calendar

**FR-ADMIN-002**: The system shall provide master data setup for:

**Boards Configuration**:
- Board Name (CBSE, ICSE, IGCSE, IB, State Board)
- Board Code
- Grading System
- Examination Pattern
- Curriculum Structure

**Classes/Grades**:
- Class Name (Nursery, LKG, UKG, Grade 1-12)
- Class Code
- Associated Board
- Mandatory Subjects
- Elective Subjects
- Minimum/Maximum Age criteria

**Sections**:
- Section Name (A, B, C, etc.)
- Class Assignment
- Maximum Capacity
- Assigned Class Teacher
- Room Number

**Subjects**:
- Subject Name
- Subject Code
- Subject Type (Core/Elective)
- Credit Hours
- Practical Component (Yes/No)
- Associated Classes

**FR-ADMIN-003**: Teacher Master Data:
```
Personal Information:
├── Employee ID (Auto-generated)
├── Full Name
├── Date of Birth
├── Gender
├── Contact Number
├── Email ID
├── Address
├── Emergency Contact
└── Blood Group

Professional Information:
├── Qualification
├── Specialization
├── Experience (Years)
├── Date of Joining
├── Department
├── Designation (Teacher/Senior Teacher/HOD/Principal)
├── Employment Type (Permanent/Contract/Part-time)
└── Biometric/RFID ID

Subject Assignment:
├── Primary Subject
├── Secondary Subjects
├── Classes Assigned
└── Maximum Teaching Hours/Week

Documents:
├── Resume
├── Educational Certificates
├── Experience Letters
├── ID Proof
└── Police Verification
```

**FR-ADMIN-004**: Timetable Configuration:
- Day-wise period allocation
- Subject-teacher mapping
- Room allocation
- Break timings
- Special periods (Assembly, Sports, Library)
- Conflict detection (teacher double-booking)

**FR-ADMIN-005**: Transport Management:
```
Route Configuration:
├── Route Name/Number
├── Vehicle Details (Registration, Capacity)
├── Driver Information (Name, License, Contact)
├── Conductor/Attendant Details
├── Stop Locations with Timings
├── GPS Tracking Integration
└── Fee Structure per Stop

Student Assignment:
├── Route allocation
├── Stop assignment
├── Pickup/Drop timings
└── Parent notification settings
```

**FR-ADMIN-006**: Hostel Management:
```
Hostel Configuration:
├── Hostel Name
├── Capacity
├── Room Types (Single/Twin/Multi-sharing)
├── Floor Plan
├── Warden Details
└── Facilities

Room Allocation:
├── Room Number
├── Bed Count
├── Student Assignment
├── Fee Structure
└── Maintenance Status

Mess Management:
├── Menu Planning
├── Dietary Preferences
├── Meal Timings
└── Quality Feedback
```

#### 4.2.2 Fee Management

**FR-ADMIN-007**: Fee Structure Configuration:
- Create fee heads (Tuition, Development, Transport, etc.)
- Set amounts per class/grade
- Configure payment terms (Annual/Quarterly/Monthly)
- Set due dates and late fee penalties
- Configure discounts (Sibling, Early bird, Merit)

**FR-ADMIN-008**: Fee Collection:
- Online payment gateway integration
- Multiple payment modes (Card, UPI, Net Banking, Cheque)
- Generate fee receipts automatically
- Send payment reminders via Email/SMS
- Track pending payments
- Generate defaulter lists

**FR-ADMIN-009**: Fee Reports:
- Collection summary (Daily/Monthly/Yearly)
- Class-wise collection status
- Pending dues report
- Refund transactions
- Discount utilization

#### 4.2.3 Staff Management

**FR-ADMIN-010**: Salary Management:
```
Salary Components:
├── Basic Salary
├── HRA
├── Special Allowance
├── Transport Allowance
├── Medical Allowance
├── Bonus
└── Incentives

Deductions:
├── PF
├── ESI
├── Professional Tax
├── TDS
├── Loan/Advance Recovery
└── Other Deductions

Processing:
├── Monthly payroll generation
├── Salary slip generation (PDF)
├── Bank transfer file creation
├── Tax computation
└── Annual Form 16 generation
```

**FR-ADMIN-011**: Leave Management:
- Leave types (Casual, Sick, Earned, Maternity, Paternity)
- Leave balance tracking
- Leave application and approval workflow
- Leave calendar view
- Substitute teacher assignment

**FR-ADMIN-012**: Attendance Management:
- Integration with Biometric/RFID systems
- Manual attendance entry option
- Late arrival/Early departure tracking
- Leave deduction automation
- Monthly attendance reports

**FR-ADMIN-013**: Claims and Reimbursements:
- Travel reimbursement
- Medical reimbursement
- Other expense claims
- Approval workflow
- Payment processing

#### 4.2.4 Procurement and Vendor Management

**FR-ADMIN-014**: Vendor Master:
- Vendor registration
- Vendor categorization
- Contact details
- Bank account information
- GST details
- Performance rating

**FR-ADMIN-015**: Purchase Order Management:
- Indent creation
- Quotation comparison
- PO generation
- PO approval workflow
- Vendor selection
- Delivery tracking

**FR-ADMIN-016**: Inventory Management:
- Stock register
- Item categorization
- Stock in/out tracking
- Minimum stock alerts
- Stock valuation
- Annual stock taking

**FR-ADMIN-017**: Payment Processing:
- Invoice verification
- Payment scheduling
- Payment approval workflow
- Payment execution
- TDS deduction
- Payment advices

#### 4.2.5 Communication Templates

**FR-ADMIN-018**: The system shall provide configurable templates for:
- Admission confirmation
- Fee reminders
- Examination notifications
- Report card release
- Parent-teacher meeting invites
- Event announcements
- Leave approval/rejection
- Salary slips
- Transfer certificates

---

### 4.3 Academic Module

#### 4.3.1 Teacher Portal

**FR-ACA-001**: Attendance Management:
```
Attendance Methods:
├── Biometric Scanner (Fingerprint/Iris)
├── RFID Card Reader
├── Face Recognition System
├── Manual Entry
└── Mobile App (GPS-based)

Features:
├── Class-wise attendance marking
├── Period-wise attendance (for multiple periods)
├── Bulk marking options (All Present/All Absent)
├── Individual student status override
├── Absentee reason capture
├── SMS/Email notification to parents
└── Attendance reports (Daily/Monthly/Yearly)
```

**FR-ACA-002**: Content Management:
```
Pre-Read Materials:
├── Upload study material before class
├── Schedule weekly lesson plans
├── Attach resources (PDF, Videos, Links)
├── Set access timing
└── Track student downloads

Daily Content Upload:
├── Topics covered today
├── Class notes
├── Presentation slides
├── Video recordings of lectures
├── Practice questions
└── Reference materials
```

**FR-ACA-003**: Homework Management:
```
Assignment Creation:
├── Title and Description
├── Subject and Topic
├── Question paper upload
├── Submission deadline (Date + Time)
├── Maximum marks
├── Submission type (Text/File upload/Both)
└── Weightage in final grade

Auto-notifications:
├── Student dashboard notification
├── Parent email/SMS alert
├── Reminder 24 hours before deadline
└── Overdue notifications
```

**FR-ACA-004**: Assignment Evaluation:
```
Grading Interface:
├── View submitted assignments
├── Download submissions
├── Provide marks
├── Add feedback comments
├── Upload corrected copies
├── Bulk grading options
└── Plagiarism check integration

Grade Publishing:
├── Publish to student dashboard
├── Notify students and parents
├── Statistical analysis (Class average, highest/lowest)
└── Re-evaluation request handling
```

**FR-ACA-005**: Quiz and Test Management:
```
Online Quiz Creation:
├── Quiz title and description
├── Time limit
├── Question bank integration
├── Question types:
│   ├── Multiple Choice (Single/Multiple answer)
│   ├── True/False
│   ├── Fill in the blanks
│   ├── Short Answer
│   └── Long Answer
├── Random question selection
├── Shuffle options
├── Auto-grading (for objective questions)
└── Manual grading (for subjective questions)

Test Conduct:
├── Schedule test date and time
├── Set access window
├── Proctoring options (Camera/Screen recording)
├── Anti-cheating measures
├── Auto-submit on time expiry
└── Immediate result display (for MCQs)
```

**FR-ACA-006**: Offline Test Management:
- Create question papers
- Print/Download papers
- Record marks manually
- Upload scanned answer sheets
- Generate mark lists

**FR-ACA-007**: Report Card Generation:
```
Components:
├── Student details
├── Academic year and term
├── Subject-wise marks:
│   ├── Internal Assessment
│   ├── Mid-term Exam
│   ├── Final Exam
│   ├── Total Marks
│   └── Grade
├── Attendance percentage
├── Co-curricular activities
├── Sports achievements
├── Discipline remarks
├── Teacher's remarks
├── Principal's remarks
└── Promoted to next class (Yes/No)

Features:
├── Bulk generation for entire class
├── Individual customization
├── Digital signatures
├── PDF download
├── Email to parents
└── Print ready format
```

**FR-ACA-008**: Communication:
```
Bulk Notifications:
├── Class-wise announcements
├── Subject-wise notices
├── Event reminders
├── Study tips
└── Motivational messages

Individual Communication:
├── Parent messaging
├── Student private messages
├── Admin communication
└── Message history tracking
```

**FR-ACA-009**: Disciplinary Actions:
```
Incident Reporting:
├── Incident type (Indiscipline/Bullying/Absence/Other)
├── Date and time
├── Detailed description
├── Witness information
├── Severity level
└── Recommended action

Workflow:
├── Report submission
├── HOD/Principal review
├── Parent notification
├── Action taken
├── Follow-up tracking
└── Closure
```

#### 4.3.2 Student Portal

**FR-ACA-010**: Dashboard:
- Today's timetable
- Pending assignments
- Upcoming tests
- Recent announcements
- Attendance summary
- Grade overview

**FR-ACA-011**: Study Materials:
```
Access Features:
├── Subject-wise material organization
├── Chapter/Topic wise content
├── Multiple formats (PDF, Video, PPT)
├── Online viewing
├── Download option (configurable)
├── Bookmark important materials
└── Search functionality
```

**FR-ACA-012**: Assignment Submission:
```
Submission Interface:
├── View assignment details
├── Upload answer files (PDF/DOC/Images)
├── Text editor for typed answers
├── Submission confirmation
├── Resubmission option (before deadline)
├── View submission status
└── Download graded copy with feedback
```

**FR-ACA-013**: Online Tests:
```
Test Taking:
├── Join test at scheduled time
├── Read instructions
├── Answer questions
├── Flag questions for review
├── Timer display
├── Auto-save answers
├── Submit test
└── View results (if enabled by teacher)
```

**FR-ACA-014**: Online Classes:
```
Virtual Classroom:
├── Join live class via link
├── Video conferencing integration
├── Screen sharing view
├── Chat functionality
├── Raise hand feature
├── Participate in polls
└── View recorded sessions
```

**FR-ACA-015**: Performance Tracking:
- Subject-wise marks
- Test scores trend
- Attendance percentage
- Homework completion rate
- Overall ranking (if enabled)
- Strengths and weaknesses analysis

#### 4.3.3 Parent Portal

**FR-ACA-016**: Child's Dashboard:
- Real-time attendance status
- Daily activity feed (uploaded by teachers)
- Today's homework
- Upcoming tests and exams
- Recent grades
- Messages from teachers

**FR-ACA-017**: Academic Progress:
```
Progress Tracking:
├── Subject-wise performance
├── Test scores comparison
├── Attendance percentage
├── Assignment submission rate
├── Overall grades
└── Teacher remarks

Analytics:
├── Performance trend graphs
├── Subject-wise strength areas
├── Improvement areas
├── Class ranking (if enabled)
└── Peer comparison
```

**FR-ACA-018**: Benchmarking:
```
Statistical Comparison:
├── Child's marks vs Class Average (Mean)
├── Child's marks vs Median
├── Child's marks vs Mode
├── Percentile ranking
├── Subject-wise comparison
└── Historical trend
```

**FR-ACA-019**: Appointment Booking:
```
Meeting Request:
├── Select teacher (Subject/Class teacher)
├── Purpose of meeting
├── Preferred date and time slots
├── Mode (In-person/Virtual)
└── Submit request

Workflow:
├── Teacher notification
├── Teacher accepts/proposes alternate time
├── Parent confirmation
├── Meeting scheduled
├── Reminder notifications
└── Post-meeting feedback
```

**FR-ACA-020**: Leave Application:
```
Leave Request:
├── Leave type:
│   ├── Half Day (First Half/Second Half)
│   ├── Full Day
│   └── Date Range (Multiple days)
├── Reason
├── Supporting documents (Medical certificate, etc.)
└── Submit request

Approval Workflow:
├── Class teacher review
├── Approval/Rejection
├── Parent notification
├── Attendance marking
└── Leave record update
```

**FR-ACA-021**: Concerns and Complaints:
```
Issue Reporting:
├── Category (Academic/Behavioral/Infrastructure/Other)
├── Priority (Low/Medium/High)
├── Detailed description
├── Attach evidence (images/documents)
├── Expected resolution
└── Submit complaint

Tracking:
├── Complaint ID generation
├── Status tracking
├── Department assignment
├── Communication log
├── Resolution update
└── Closure and feedback
```

#### 4.3.4 Management Portal

**FR-ACA-022**: Analytics Dashboard:
```
Key Metrics:
├── Overall student performance
├── Subject-wise analysis
├── Section-wise comparison
├── Teacher effectiveness metrics
├── Attendance trends
├── Exam results analysis
└── Year-on-year growth

Visualization:
├── Charts and graphs
├── Heatmaps
├── Comparison tables
├── Trend lines
└── Drill-down capabilities
```

**FR-ACA-023**: Class Comparison:
- Section-wise average marks
- Pass percentage
- Distinction percentage
- Subject-wise performance
- Teacher-wise class results

---

### 4.4 Library Management Module

**FR-LIB-001**: Book Inventory:
```
Book Master:
├── Book ID (Unique, Auto-generated)
├── ISBN
├── Title
├── Author(s)
├── Publisher
├── Edition
├── Publication Year
├── Category (Fiction/Non-fiction/Reference/Textbook)
├── Subject
├── Language
├── Total Copies
├── Available Copies
├── Shelf Location
├── Price
└── Acquisition Date

Features:
├── Add new books
├── Bulk import (CSV/Excel)
├── Update book details
├── Mark as damaged/lost
├── Archive old books
└── Barcode/QR code generation
```

**FR-LIB-002**: Digital Catalog:
- Search books by title/author/ISBN
- Filter by category/subject/language
- View book availability
- Reserve books
- View popular books
- Recommend books based on reading history

**FR-LIB-003**: Issue and Return:
```
Issue Process:
├── Scan student ID card
├── Scan book barcode
├── Verify student eligibility
├── Check book quota (max 2-3 books)
├── Set return due date
├── Print/Email issue receipt
└── Update inventory

Return Process:
├── Scan book barcode
├── Verify student and due date
├── Check book condition
├── Calculate late fee (if applicable)
├── Process payment
├── Update inventory
└── Print/Email return receipt
```

**FR-LIB-004**: Late Fee Management:
```
Configuration:
├── Grace period (e.g., 14 days)
├── Late fee per day (e.g., ₹5)
├── Maximum late fee cap
└── Holiday exclusion

Calculation:
├── Auto-calculate overdue days
├── Compute late fee
├── Notify student and parent
├── Block new issues until payment
└── Payment integration
```

**FR-LIB-005**: Reports:
- Most issued books
- Student-wise borrowing history
- Overdue books list
- Fine collection report
- Category-wise circulation
- Shelf-wise inventory
- Annual acquisition report

**FR-LIB-006**: Digital Library:
- E-book repository
- PDF download (for permitted books)
- Reading time tracking
- Digital access logs

---

### 4.5 Communication Module

**FR-COM-001**: Multi-Channel Notifications:
```
Email Notifications:
├── Transactional emails (Admission, Fee receipt)
├── Notification emails (Announcements, Reminders)
├── Bulk emails (Newsletters, Circulars)
├── Email templates
├── Scheduling
└── Delivery tracking

SMS Notifications:
├── OTP for authentication
├── Fee reminders
├── Attendance alerts
├── Exam notifications
├── Emergency alerts
└── Delivery reports

In-App Notifications:
├── Real-time push notifications
├── Notification center
├── Read/Unread status
├── Action buttons
└── Notification history
```

**FR-COM-002**: Announcement System:
- Create announcements
- Target audience selection (All/Specific role/Specific class)
- Priority marking
- Expiry date setting
- Multi-language support
- Attachment support

**FR-COM-003**: Messaging:
- One-to-one messaging (Teacher-Parent, Teacher-Student)
- Group messaging
- Message templates
- File attachments
- Message history
- Read receipts

**FR-COM-004**: Event Management:
```
Event Creation:
├── Event name and description
├── Event category (Academic/Sports/Cultural)
├── Date and time
├── Venue
├── Target participants
├── Registration required (Yes/No)
├── Fee (if applicable)
└── RSVP tracking

Notifications:
├── Event announcements
├── Registration confirmations
├── Reminders
├── Last minute updates
└── Post-event feedback
```

---

### 4.6 Reports and Dashboards

**FR-RPT-001**: Admission Reports:
- Application statistics
- Conversion funnel
- Source of applications
- Category-wise admissions
- Fee collection vs budget
- Seat utilization

**FR-RPT-002**: Academic Reports:
- Class-wise performance
- Subject-wise analysis
- Student progress reports
- Teacher effectiveness
- Attendance summary
- Examination results

**FR-RPT-003**: Financial Reports:
- Fee collection summary
- Defaulter lists
- Expense reports
- Budget vs actual
- Cash flow statements
- Balance sheet

**FR-RPT-004**: Administrative Reports:
- Staff attendance
- Salary disbursement
- Inventory reports
- Transport utilization
- Hostel occupancy
- Vendor payments

**FR-RPT-005**: Custom Reports:
- Report builder interface
- Custom filters and parameters
- Export formats (PDF, Excel, CSV)
- Scheduled report generation
- Email delivery

---

## 5. Technical Architecture

### 5.1 System Design Principles

**Microservices Architecture**:
```
┌─────────────────────────────────────────────────────────┐
│                    API Gateway (Node.js)                 │
│              Authentication & Rate Limiting              │
└──────────────────────┬──────────────────────────────────┘
                       │
        ┌──────────────┼──────────────┬──────────────┐
        │              │              │              │
   ┌────▼────┐   ┌────▼────┐   ┌─────▼────┐   ┌────▼────┐
   │Admission│   │Academic │   │   Admin  │   │ Library │
   │ Service │   │ Service │   │  Service │   │ Service │
   └────┬────┘   └────┬────┘   └─────┬────┘   └────┬────┘
        │              │              │              │
        └──────────────┴──────────────┴──────────────┘
                       │
              ┌────────▼────────┐
              │ Message Queue   │
              │    (RabbitMQ)   │
              └────────┬────────┘
                       │
        ┌──────────────┼──────────────┬──────────────┐
        │              │              │              │
   ┌────▼────┐   ┌────▼────┐   ┌─────▼────┐   ┌────▼────┐
   │  Email  │   │   SMS   │   │  Push    │   │  File   │
   │ Service │   │ Service │   │  Notif.  │   │ Storage │
   └─────────┘   └─────────┘   └──────────┘   └─────────┘
```

### 5.2 Database Design

**MongoDB Collections (Node.js API)**:
```
├── users
├── students
├── teachers
├── parents
├── applications
├── admissions
├── classes
├── subjects
├── timetables
├── attendance
├── assignments
├── grades
├── library_books
├── library_transactions
├── notifications
├── messages
└── audit_logs
```

**MySQL Tables (Laravel Admin)**:
```
├── schools
├── branches
├── academic_years
├── fee_structures
├── fee_payments
├── salary_components
├── salary_payments
├── vendors
├── purchase_orders
├── inventory
├── transport_routes
├── hostel_rooms
├── employees
└── system_config
```

### 5.3 API Architecture

**RESTful API Endpoints**:
```
Authentication:
├── POST /api/auth/register
├── POST /api/auth/login
├── POST /api/auth/logout
├── POST /api/auth/refresh
└── POST /api/auth/forgot-password

Admission:
├── POST /api/admission/apply
├── GET /api/admission/applications
├── GET /api/admission/application/:id
├── PUT /api/admission/application/:id
├── POST /api/admission/evaluate
└── POST /api/admission/confirm

Academic:
├── GET /api/academic/dashboard
├── POST /api/academic/attendance
├── GET /api/academic/attendance/:id
├── POST /api/academic/assignment
├── GET /api/academic/assignments
├── POST /api/academic/grade
├── GET /api/academic/reportcard/:id
└── POST /api/academic/online-test

Library:
├── GET /api/library/books
├── POST /api/library/issue
├── POST /api/library/return
└── GET /api/library/history/:studentId

Fee:
├── GET /api/fee/structure/:studentId
├── POST /api/fee/payment
└── GET /api/fee/receipt/:id

Communication:
├── POST /api/notification/send
├── GET /api/notification/list
└── POST /api/message/send
```

### 5.4 Security Implementation

**Authentication**:
- JWT-based authentication
- Access token (15 minutes expiry)
- Refresh token (7 days expiry)
- Token rotation on refresh
- Secure HTTP-only cookies

**Authorization**:
- Role-based access control (RBAC)
- Permission-based access
- Resource-level permissions
- API endpoint protection

**Data Security**:
- End-to-end encryption for sensitive data
- Password hashing (bcrypt, 10 rounds)
- File encryption at rest
- HTTPS/TLS 1.3
- SQL injection prevention (Parameterized queries)
- XSS protection
- CSRF protection

**Compliance**:
- GDPR compliance
- Data retention policies
- Right to be forgotten
- Data portability
- Privacy by design

### 5.5 File Upload Strategy

**Storage**:
- Cloud storage: AWS S3 / Azure Blob
- CDN: CloudFlare
- Backup: Daily automated backups

**File Organization**:
```
/school-erp-bucket/
├── admissions/
│   ├── {academic_year}/
│   │   ├── {application_id}/
│   │   │   ├── father_salary_slip.pdf
│   │   │   ├── mother_salary_slip.pdf
│   │   │   ├── child_photo.jpg
│   │   │   ├── birth_certificate.pdf
│   │   │   └── report_card.pdf
├── students/
│   ├── {student_id}/
│   │   ├── documents/
│   │   └── assignments/
├── teachers/
│   ├── {teacher_id}/
│   │   ├── documents/
│   │   └── content/
└── library/
    └── ebooks/
```

**File Validation**:
- MIME type verification
- File size limits
- Virus scanning
- Watermarking (for certificates)

---

## 6. Security & Compliance

### 6.1 Authentication & Authorization

**Multi-Factor Authentication (MFA)**:
- OTP via SMS/Email
- Authenticator app support (Google Authenticator)
- Biometric authentication (Mobile app)

**Session Management**:
- Session timeout (30 minutes inactivity)
- Concurrent session limit
- Session hijacking prevention
- Logout from all devices

### 6.2 Data Protection

**Encryption**:
- Data in transit: TLS 1.3
- Data at rest: AES-256
- Sensitive fields: Database-level encryption
- Backup encryption

**Privacy**:
- Personal data minimization
- Consent management
- Data access logs
- Privacy impact assessment

### 6.3 Audit & Compliance

**Audit Logs**:
```
Log Capture:
├── User authentication events
├── Data modification (Create/Update/Delete)
├── Permission changes
├── Fee payments
├── Grade changes
├── Document access
└── System configuration changes

Log Details:
├── Timestamp
├── User ID and role
├── Action performed
├── IP address
├── Device information
├── Old value vs New value
└── Status (Success/Failed)
```

**Compliance**:
- GDPR compliance
- Data localization (India)
- Regular security audits
- Penetration testing
- Vulnerability assessments

### 6.4 Backup & Disaster Recovery

**Backup Strategy**:
- Database: Daily automated backups
- Files: Real-time sync to backup location
- Retention: 30 days rolling backups
- Long-term: Monthly archives for 7 years

**Disaster Recovery**:
- RTO (Recovery Time Objective): 4 hours
- RPO (Recovery Point Objective): 1 hour
- Failover mechanism
- Regular DR drills

---

## 7. Integration Points

### 7.1 Payment Gateways

**Razorpay Integration**:
- Online fee payment
- Application fee payment
- Subscription management
- Refund processing
- Payment links
- Auto-debit (recurring fees)

**Alternative**: Stripe, PayU, CCAvenue

### 7.2 SMS Gateway

**Twilio Integration**:
- Transactional SMS
- Bulk SMS
- OTP delivery
- Delivery reports
- International SMS

**Alternative**: MSG91, Gupshup, Amazon SNS

### 7.3 Email Service

**SendGrid Integration**:
- Transactional emails
- Marketing emails
- Email templates
- Bounce handling
- Email analytics

**Alternative**: AWS SES, Mailgun, PostMark

### 7.4 Video Conferencing

**Zoom API Integration**:
- Meeting creation
- Join links
- Recording storage
- Participant tracking

**Alternative**: Google Meet API, Microsoft Teams, Jitsi

### 7.5 Cloud Storage

**AWS S3**:
- File storage
- CDN integration
- Bucket policies
- Lifecycle management

**Alternative**: Google Cloud Storage, Azure Blob

### 7.6 Biometric Devices

**Integration Protocol**:
- Device SDK integration
- Real-time data capture
- Student/Staff verification
- Attendance synchronization

**Supported Devices**:
- Fingerprint scanners
- RFID readers
- Face recognition cameras

### 7.7 ERP Extensions

**Accounting Software**:
- Tally integration
- QuickBooks integration
- SAP integration

**HR Software**:
- Employee data sync
- Payroll integration
- Leave management sync

---

## 8. Reporting & Analytics

### 8.1 Standard Reports

**Admission Reports**:
1. Application Statistics Report
2. Conversion Rate Report
3. Source Analysis Report
4. Fee Collection vs Target
5. Seat Utilization Report

**Academic Reports**:
1. Student Performance Report
2. Class-wise Ranking
3. Subject-wise Analysis
4. Teacher Effectiveness Report
5. Attendance Summary
6. Exam Results Analysis

**Financial Reports**:
1. Fee Collection Report
2. Outstanding Dues Report
3. Expense Report
4. Profit & Loss Statement
5. Cash Flow Statement
6. Budget vs Actual

**Administrative Reports**:
1. Staff Attendance Report
2. Salary Disbursement Report
3. Leave Summary Report
4. Transport Utilization
5. Hostel Occupancy
6. Library Circulation

### 8.2 Dashboards

**Super Admin Dashboard**:
- Multi-school overview
- Financial KPIs
- Student enrollment trends
- Revenue analysis
- System health metrics

**Principal Dashboard**:
- School performance snapshot
- Academic KPIs
- Financial summary
- Staff overview
- Upcoming events

**Teacher Dashboard**:
- My classes overview
- Pending tasks (grading, attendance)
- Student performance
- Schedule for the day
- Recent notifications

**Student Dashboard**:
- Today's schedule
- Pending assignments
- Recent grades
- Attendance percentage
- Upcoming tests

**Parent Dashboard**:
- Child's daily summary
- Academic performance
- Attendance status
- Fee payment status
- Upcoming parent-teacher meetings

### 8.3 Analytics

**Predictive Analytics**:
- Student performance prediction
- Dropout risk identification
- Fee payment behavior
- Resource utilization forecasting

**Comparative Analytics**:
- Year-over-year comparison
- Branch-wise comparison
- Board-wise comparison
- Benchmark against industry standards

---

## 9. Appendices

### 9.1 Glossary

| Term | Definition |
|------|------------|
| ERP | Enterprise Resource Planning |
| LMS | Learning Management System |
| RBAC | Role-Based Access Control |
| JWT | JSON Web Token |
| API | Application Programming Interface |
| CRUD | Create, Read, Update, Delete |
| RTO | Recovery Time Objective |
| RPO | Recovery Point Objective |
| MFA | Multi-Factor Authentication |
| CDN | Content Delivery Network |

### 9.2 Assumptions

1. Internet connectivity is available at all times
2. Users have basic computer/smartphone literacy
3. Biometric devices are procured and installed
4. Payment gateway accounts are pre-configured
5. Email/SMS credits are available
6. Cloud infrastructure is provisioned

### 9.3 Constraints

1. System must support 10,000+ concurrent users
2. API response time < 500ms for 95% requests
3. 99.9% uptime SLA
4. Data retention: 7 years minimum
5. Mobile app support: iOS 13+, Android 8+

### 9.4 Future Enhancements

**Phase 2 (6-12 months)**:
- AI-powered chatbot for support
- Automated essay grading
- Plagiarism detection
- Alumni management module
- Mobile apps (iOS/Android)

**Phase 3 (12-18 months)**:
- Learning analytics and insights
- Personalized learning paths
- Gamification features
- Virtual reality labs
- Blockchain-based certificates

### 9.5 Success Metrics

**Operational Efficiency**:
- 80% reduction in admission processing time
- 90% reduction in manual report generation
- 95% fee collection automation

**User Satisfaction**:
- Teacher satisfaction score: > 4.5/5
- Parent satisfaction score: > 4.5/5
- Student engagement: > 80%

**Financial**:
- 30% reduction in administrative costs
- 50% reduction in paper usage
- 25% increase in fee collection efficiency

---

## Document Approval

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Project Manager | | | |
| Technical Lead | | | |
| Principal | | | |
| Super Admin | | | |

---

**Document Version Control**

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | Jan 10, 2026 | Technology Team | Initial version |

---

**End of Document**
