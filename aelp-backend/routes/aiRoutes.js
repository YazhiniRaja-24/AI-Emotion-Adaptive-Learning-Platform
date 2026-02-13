// import express from "express";
// const router = express.Router();

// function generateResponse(question, category, topic) {
//   question = question.toLowerCase();

//   // OOPS
//   if (category === "OOPS") {
//     if (question.includes("polymorphism"))
//       return "Polymorphism allows objects to take multiple forms. The same function behaves differently depending on the object.";
//     if (question.includes("encapsulation"))
//       return "Encapsulation binds data and methods together and restricts direct access using access modifiers.";
//     if (question.includes("abstraction"))
//       return "Abstraction hides implementation details and only shows essential features to the user.";
//     if (question.includes("inheritance"))
//       return "Inheritance allows a class to reuse properties and methods from another class.";
//   }

//   // DBMS
//   if (category === "DBMS") {
//     if (question.includes("normalization"))
//       return "Normalization organizes database tables to reduce redundancy and improve integrity.";
//     if (question.includes("primary key"))
//       return "Primary key uniquely identifies each record in a table.";
//     if (question.includes("join"))
//       return "Join combines rows from multiple tables based on related columns.";
//   }

//   // DSA
//   if (category === "DSA") {
//     if (question.includes("stack"))
//       return "Stack follows LIFO principle where last inserted element is removed first.";
//     if (question.includes("queue"))
//       return "Queue follows FIFO principle where first inserted element is removed first.";
//     if (question.includes("binary search"))
//       return "Binary search divides sorted array repeatedly to find element in O(log n).";
//   }

//   // OS
//   if (category === "OS") {
//     if (question.includes("process"))
//       return "A process is a program in execution with its own memory space.";
//     if (question.includes("thread"))
//       return "Thread is a lightweight unit of execution inside a process sharing memory.";
//     if (question.includes("deadlock"))
//       return "Deadlock occurs when processes wait indefinitely for resources held by each other.";
//   }

//   return `Based on ${topic}, this concept relates to ${category}. Please review the video once and try again with a specific term.`;
// }

// router.post("/ask", (req, res) => {
//   const { question, category, topic } = req.body;
//   const answer = generateResponse(question, category, topic);
//   res.json({ answer });
// });

// export default router;

import express from "express";
const router = express.Router();

/* ---------- SIMPLE KNOWLEDGE ENGINE ---------- */
function generateResponse(question, category, topic) {

  if (!question) return "Please ask a valid question 🙂";

  question = question.toLowerCase().trim();
  category = category?.toUpperCase();

  /* ---------- OOPS ---------- */
  if (category === "OOPS") {
    if (question.includes("polymorphism"))
      return "Polymorphism means one interface with multiple behaviors. For example, a method like draw() behaves differently for Circle and Rectangle objects.";

    if (question.includes("encapsulation"))
      return "Encapsulation protects data by wrapping variables and methods together inside a class and controlling access using private and public modifiers.";

    if (question.includes("abstraction"))
      return "Abstraction hides internal implementation and only shows required functionality to the user. Example: you drive a car without knowing engine internals.";

    if (question.includes("inheritance"))
      return "Inheritance allows a child class to reuse properties and methods from a parent class, improving code reusability.";
  }

  /* ---------- DBMS ---------- */
  if (category === "DBMS") {
    if (question.includes("normalization"))
      return "Normalization is the process of organizing database tables to remove redundancy and dependency. It improves data consistency.";

    if (question.includes("primary key"))
      return "Primary key uniquely identifies each record in a table and cannot contain duplicate or null values.";

    if (question.includes("foreign key"))
      return "Foreign key links one table to another table and maintains referential integrity.";

    if (question.includes("join"))
      return "JOIN combines rows from multiple tables using a related column like ID.";
  }

  /* ---------- DSA ---------- */
  if (category === "DSA") {
    if (question.includes("stack"))
      return "Stack works on LIFO principle — Last In First Out. Example: undo operation in editors.";

    if (question.includes("queue"))
      return "Queue works on FIFO principle — First In First Out. Example: printer queue.";

    if (question.includes("binary search"))
      return "Binary search repeatedly divides a sorted array in half to find an element efficiently in O(log n) time.";

    if (question.includes("linked list"))
      return "Linked list stores elements as nodes connected by pointers, allowing dynamic memory allocation.";
  }

  /* ---------- OS ---------- */
  if (category === "OS") {
    if (question.includes("process"))
      return "A process is a program currently in execution with its own memory and resources.";

    if (question.includes("thread"))
      return "A thread is a lightweight execution unit inside a process sharing the same memory.";

    if (question.includes("deadlock"))
      return "Deadlock occurs when processes wait forever for each other's resources forming a circular wait.";

    if (question.includes("scheduling"))
      return "CPU scheduling decides which process gets CPU time to maximize efficiency and responsiveness.";
  }

  /* ---------- SMART FALLBACK ---------- */
  return `This question is related to "${topic}" in ${category}. 
Try asking using a specific keyword like definition, example, difference, working or advantage so I can explain better 🙂`;
}

/* ---------- ROUTE ---------- */
router.post("/ask", (req, res) => {
  try {
    const { question, category, topic } = req.body || {};

    if (!question || !category)
      return res.json({ answer: "Please type a question related to the topic." });

    const answer = generateResponse(question, category, topic);

    res.json({ answer });

  } catch (err) {
    console.error("AI Error:", err);
    res.status(500).json({ answer: "AI is thinking... try again 😅" });
  }
});

export default router;
