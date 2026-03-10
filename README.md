# Node.js + Express + Supabase Course Enrollment API

A simple REST API built with Express and Supabase to view courses and enroll students.

## Links
- **GitHub Repository**: [https://github.com/krishna-28131/node-supabase-course-api](https://github.com/krishna-28131/node-supabase-course-api)

## Prerequisites
- Node.js installed
- A Supabase project

## Getting Started

1. **Clone the repository** (if you haven't already):
   ```bash
   git clone <your-repository-url>
   cd node-supabase-course-api
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
   Open `.env` and replace `your_supabase_project_url` and `your_supabase_anon_key` with your actual Supabase credentials.

## Database Setup

Run the following SQL in your Supabase SQL Editor to create the required tables:

```sql
-- Create courses table
CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    instructor TEXT NOT NULL
);

-- Create enrollments table
CREATE TABLE enrollments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    student_name TEXT NOT NULL,
    course_id UUID REFERENCES courses(id) ON DELETE CASCADE
);

-- Note: If you prefer SERIAL over UUID for IDs, you can use:
-- id SERIAL PRIMARY KEY
```

## Running the Server

Start the application using:
```bash
node server.js
```

Or for development (if `nodemon` is installed globally):
```bash
nodemon server.js
```

## API Endpoints

### 1. Get All Courses
- **Method:** `GET`
- **Route:** `/courses`
- **Response:**
  ```json
  [
    {
      "id": "course-uuid",
      "title": "Node.js Basics",
      "instructor": "Arun"
    }
  ]
  ```

### 2. Enroll a Student
- **Method:** `POST`
- **Route:** `/enroll`
- **Body:**
  ```json
  {
    "student_name": "Rahul",
    "course_id": "course-uuid"
  }
  ```
- **Response:**
  ```json
  {
    "message": "Enrollment successful!"
  }
  ```

### 3. Get Enrollments for a Course
- **Method:** `GET`
- **Route:** `/courses/:id/enrollments`
- **Response:**
  ```json
  [
    {
      "student_name": "Rahul",
      "course_id": "course-uuid"
    }
  ]
  ```

## Publishing to GitHub

To push your completed project to GitHub:

```bash
git init
git add .
git commit -m "Initial commit: Course Enrollment API"
git branch -M main
git remote add origin https://github.com/your-username/node-supabase-course-api.git
git push -u origin main
```
