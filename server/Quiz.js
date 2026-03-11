
import express from "express";
import sql from "mssql";
import { pool } from "./db.js"; 

// import { pool } from "./index.js";

const router = express.Router();

//  Automatically ensure quizzes exist before inserting questions
async function ensureQuizzesExist() {
  const quizzes = [
    { id: 1, title: "HTML Quiz", timer: 30, description: "Test your knowledge of HTML basics, tags, and structure." },
    { id: 2, title: "C++ Quiz", timer: 30, description: "Challenge your understanding of C++ syntax and OOP concepts." }
  ];

  for (const qz of quizzes) {
    const check = await pool.request()
      .input("id", sql.Int, qz.id)
      .query("SELECT id FROM dbo.quizzes WHERE id = @id");

    if (check.recordset.length === 0) {
      await pool.request()
        .input("id", sql.Int, qz.id)
        .input("title", sql.NVarChar(100), qz.title)
        .input("timer", sql.Int, qz.timer)
        .input("description", sql.NVarChar(250), qz.description)
        .query(`
          SET IDENTITY_INSERT dbo.quizzes ON;
          INSERT INTO dbo.quizzes (id, title, timer, description)
          VALUES (@id, @title, @timer, @description);
          SET IDENTITY_INSERT dbo.quizzes OFF;
        `);
      console.log(`✅ Inserted missing quiz: ${qz.title}`);
    }
  }
}
//  Function to insert questions (avoids duplicates)
async function insertQuestions(questions, quiz_id) {
  if (!pool) throw new Error("SQL Pool not initialized");

  for (const q of questions) {
    const exists = await pool.request()
      .input("quiz_id", sql.Int, quiz_id)
      .input("question_text", sql.NVarChar(255), q.question)
      .query(`SELECT COUNT(*) AS count FROM dbo.questions 
              WHERE quiz_id = @quiz_id AND question_text = @question_text`);

    if (exists.recordset[0].count === 0) {
      await pool.request()
        .input("quiz_id", sql.Int, quiz_id)
        .input("question_text", sql.NVarChar(255), q.question)
        .input("optionA", sql.NVarChar(100), q.options[0])
        .input("optionB", sql.NVarChar(100), q.options[1])
        .input("optionC", sql.NVarChar(100), q.options[2])
        .input("optionD", sql.NVarChar(100), q.options[3])
        .input("correct_option", sql.NVarChar(100), q.options[q.answer])
        .query(`
          INSERT INTO dbo.questions
          (quiz_id, question_text, optionA, optionB, optionC, optionD, correct_option)
          VALUES (@quiz_id, @question_text, @optionA, @optionB, @optionC, @optionD, @correct_option)
        `);
    }
  }
}

//  Sample HTML & C++ questions (trimmed)
const htmlQuestions = [
      {
        question: "What does HTML stand for?",
        options: [
          "HyperText Markup Language",
          "HighText Machine Language",
          "Hyperlinking and Text Management Language",
          "None"
        ],
        answer: 0
      },
      {
        question: "Which tag is used to create a hyperlink in HTML?",
        options: ["<link>", "<a>", "<href>", "<hyper>"],
        answer: 1
      },
      {
        question: "What is the correct HTML element for inserting a line break?",
        options: ["<break>", "<lb>", "<br>", "<line>"],
        answer: 2
      },
      {
    question: "Which attribute is used to add alternative text in an image tag in HTML?",
    options: ["title", "src", "alt", "description"],
    answer: 2
  }, 
  {
    question: "Which HTML tag is used to define the largest heading?",
    options: ["<h6>", "<head>", "<h1>", "<header>"],
    answer: 2
  },
  {
    question: "Which HTML tag is used to create an ordered list?",
    options: ["<ul>", "<ol>", "<list>", "<order>"],
    answer: 1
  },
  {
    question: "Which HTML tag is used to insert an image?",
    options: ["<img>", "<src>", "<picture>", "<image>"],
    answer: 0
  },
  {
    question: "Which HTML tag is used to create a checkbox?",
    options: ["<input type='check'>", "<check>", "<input type='checkbox'>", "<box>"],
    answer: 2
  },
  {
    question: "Which HTML tag is used to create a numbered list?",
    options: ["<ol>", "<ul>", "<list>", "<number>"],
    answer: 0
  },
  {
    question: "Which HTML tag is used to add a row in a table?",
    options: ["<row>", "<td>", "<tr>", "<th>"],
    answer: 2
  },
   {
    question: "Which HTML tag is used for italic text?",
    options: ["<i>", "<em>", "<italic>", "Both <i> and <em>"],
    answer: 3
  },
   {
    question: "Which HTML tag is used to display a numbered list?",
    options: ["<ul>", "<ol>", "<list>", "<li>"],
    answer: 1
  },
  {
    question: "Which HTML tag is used to make text bold?",
    options: ["<i>", "<b>", "<strong>", "Both <b> and <strong>"],
    answer: 3
  },
  {
  "question": "Which HTML tag is used to create a hyperlink?",
  "options": ["<link>", "<a>", "<href>", "<url>"],
  "answer": 1
},
{
  "question": "Which HTML attribute is used to provide an alternate text for an image?",
  "options": ["title", "src", "alt", "href"],
  "answer": 2
}

      // Add up to 30 questions here...
    ];
    //  C++ Questions
const cppQuestions =  [
  {
    "question": "Which of the following is the correct syntax to print 'Hello World' in C++?",
    "options": ["print('Hello World')", "cout << 'Hello World';", "Console.Write('Hello World');", "printf('Hello World');"],
    "answer": 1
  },
  {
    "question": "Which of the following is used to take input from the user in C++?",
    "options": ["cin", "cout", "input", "scanf"],
    "answer": 0
  },
  
  {
    "question": "What is the correct file extension for C++ source files?",
    "options": [".cpp", ".cxx", ".cc", "All of the above"],
    "answer": 3
  },
  {
    "question": "Which of the following is the insertion operator in C++?",
    "options": ["<<", ">>", "::", "->"],
    "answer": 0
  },
  // {
  //   "question": "What is the correct HTML element for inserting a line break?",
  //   "options": ["<break>", "<lb>", "<br>", "<line>"],
  //   "answer": 2
  // },
  {
    "question": "Which keyword is used to declare a class in C++?",
    "options": ["class", "struct", "object", "define"],
    "answer": 0
  },
  // {
  //   "question": "Which of the following HTML tags is used to define a table row?",
  //   "options": ["<td>", "<tr>", "<th>", "<row>"],
  //   "answer": 1
  // },
  {
    "question": "Which of the following is the correct syntax for a for loop in C++?",
    "options": ["for(i=0;i<n;i++)", "for(i<n; i++)", "loop(i=0;i<n;i++)", "for i=0 to n"],
    "answer": 0
  },
  
  {
    "question": "Which C++ operator is used to allocate memory dynamically?",
    "options": ["malloc", "new", "alloc", "create"],
    "answer": 1
  },
 
  {
    "question": "Which symbol is used for single-line comments in C++?",
    "options": ["#", "//", "/*", "<!--"],
    "answer": 1
  },
  
  {
    "question": "Which of the following is not a valid data type in C++?",
    "options": ["int", "float", "real", "char"],
    "answer": 2
  },
  
  {
    "question": "Which header file is required for using cout and cin in C++?",
    "options": ["#include <stdio.h>", "#include <iostream>", "#include <conio.h>", "#include <stdlib.h>"],
    "answer": 1
  },
  
  {
    "question": "Which of the following is used to define a constant in C++?",
    "options": ["final", "const", "define", "Both const and #define"],
    "answer": 3
  },
  
  {
    "question": "What is the default return type of main() in C++?",
    "options": ["void", "int", "float", "char"],
    "answer": 1
  },
  
  {
    "question": "Which C++ feature allows defining multiple functions with the same name but different parameters?",
    "options": ["Function Overloading", "Encapsulation", "Polymorphism", "Inheritance"],
    "answer": 0
  },
  
  {
    "question": "Which concept in OOP is achieved using the 'virtual' keyword in C++?",
    "options": ["Encapsulation", "Abstraction", "Polymorphism", "Inheritance"],
    "answer": 2
  },
  
  {
    "question": "Which of the following is used to prevent a header file from being included multiple times?",
    "options": ["#define", "#ifndef", "#pragma once", "Both #ifndef and #pragma once"],
    "answer": 3
  },
 
  // {
  //   "question": "Which of the following is a correct syntax of a function in C++?",
  //   "options": ["function myFunc()", "void myFunc()", "def myFunc()", "func myFunc()"],
  //   "answer": 1
  // },
 
   // Add up to 30 questions here...
    ];


// outes
//  HTML Quiz Questions
router.post("/add-html-questions", async (req, res) => {
  try {
    await ensureQuizzesExist(); //  ensures quizzes table has HTML/C++ quiz rows
    await insertQuestions(htmlQuestions, 1);
    res.json({ message: "✅ HTML questions inserted successfully!" });
  } catch (err) {
    console.error("❌ Error inserting HTML:", err);
    res.status(500).json({ message: "Failed to insert HTML questions." });
  }
});

// ✅ C++ Quiz Questions
router.post("/add-cpp-questions", async (req, res) => {
  try {
    await ensureQuizzesExist(); //  ensures quizzes table has HTML/C++ quiz rows
    await insertQuestions(cppQuestions, 2);
    res.json({ message: "✅ C++ questions inserted successfully!" });
  } catch (err) {
    console.error("❌ Error inserting C++:", err);
    res.status(500).json({ message: "Failed to insert C++ questions." });
  }
});

// Fetch questions by quiz_id
router.get("/questions/:quiz_id", async (req, res) => {
  try {
    const result = await pool.request()
      .input("quiz_id", sql.Int, req.params.quiz_id)
      .query("SELECT * FROM dbo.questions WHERE quiz_id = @quiz_id");
    res.json(result.recordset);
  } catch (err) {
    console.error("❌ Error fetching questions:", err);
    res.status(500).json({ message: "Failed to fetch questions." });
  }
});

export default router;
