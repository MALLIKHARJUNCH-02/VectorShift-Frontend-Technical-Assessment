
# Frontend Technical Assessment – VectorShift

## 📌 Overview

This project is a visual **node-based pipeline editor** built using **React**, **ReactFlow**, and **FastAPI**.
Users can create pipelines by adding nodes, connecting them, and submitting the pipeline for backend validation.

As part of this assignment, I focused on:

* Improving **UI/UX consistency**
* Creating **reusable node abstractions**
* Enhancing **Text node behavior**
* Integrating **frontend and backend**
* Providing a clean and professional **user experience**

---

## 🖥️ UI / UX Improvements

### 🎨 Visual Styling Changes

I redesigned the UI to make it cleaner, more modern, and more usable:

* **Node Borders**

  * Consistent blue border (`#2563EB`) for all nodes
  * Rounded corners for a modern look
* **Buttons**

  * Primary actions (Submit) use solid blue with white text
  * Node add buttons placed at the top for easy access
* **Typography**

  * Increased font size for better readability
  * Consistent font styling across nodes
* **Spacing & Layout**

  * Improved node spacing to avoid clutter
  * Centered submit button for clear call-to-action
* **Color System**

  * Primary: Blue (`#2563EB`)
  * Secondary: Light blue backgrounds
  * Success/Danger colors reserved for future actions

These changes improve **clarity**, **usability**, and **visual hierarchy**.

---

## 🧩 Node Abstraction (Part 1)

### Problem

Each node (Input, Output, LLM, Text) had duplicated structure and styles.

### Solution

I introduced a reusable **`BaseNode`** component that handles:

* Node container layout
* Title rendering
* Input/output handles
* Shared styling

### Benefits

* Reduced code duplication
* Faster creation of new node types
* Consistent styling across all nodes

---

## ✍️ Text Node Enhancements (Part 3)

### Features Implemented

1. **Auto-resizing Text Area**

   * The text field grows dynamically as the user types
   * Uses `scrollHeight` for smooth resizing
   * No scrollbars, better readability

2. **Dynamic Variable Detection**

   * Detects variables in the format `{{variable}}`
   * Automatically creates input handles on the left side
   * Prevents duplicate handles

### Why This Matters

* Improves visibility of long text
* Matches real-world pipeline editor behavior
* Makes the node more flexible and user-friendly

---

## 🔌 Backend Integration (Part 4)

### Frontend

* On clicking **Submit**, the pipeline’s nodes and edges are sent to the backend
* Displays results in an alert:

  * Number of nodes
  * Number of edges
  * Whether the pipeline is a DAG

### Backend

* Implemented a POST endpoint `/pipelines/parse`
* Added **CORS middleware** to allow browser requests
* Logic includes:

  * Node count
  * Edge count
  * DAG validation using topological sorting

---

## 📁 Files Changed / Added

### Backend

* `backend/main.py`

  * Added POST endpoint
  * Added CORS configuration
  * Implemented DAG check logic

### Frontend

* `frontend/src/nodes/BaseNode.js` – reusable node abstraction
* `frontend/src/nodes/TextNode.js` – auto-resizing text & variable parsing
* `frontend/src/submit.js` – API call logic
* `frontend/src/SubmitButton.jsx` – clean submit button component
* `frontend/src/App.js` – updated imports and layout

---

## ▶️ Running the Project

### 1️⃣ Frontend

```bash
cd frontend
npm install
npm start
```

Runs at:

```
http://localhost:3000
```

---

### 2️⃣ Backend

Make sure Python is installed, then:

```bash
cd backend
py -m pip install fastapi uvicorn
py -m uvicorn main:app --reload
```

Runs at:

```
http://127.0.0.1:8000
```

---

## 🧠 Design & Technical Decisions

* **Named exports** were used consistently to avoid React import issues
* Async logic is handled only inside event handlers
* UI changes prioritize clarity over visual noise
* Backend kept minimal and focused on correctness
* Zustand warning left unchanged since it comes from starter code

---

## ✅ Final Result

* Clean and consistent UI
* Modular and maintainable code
* Fully working frontend-backend integration
* Improved usability and readability
* Assignment requirements fully satisfied

---

## 🚀 Future Improvements

* Dark mode support
* Node animations
* Inline validation messages
* Persisting pipelines to backend storage

---

**Thank you for reviewing this assignment.**
I enjoyed working on improving both the usability and technical structure of the application.

---