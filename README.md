# Personal Book Tracker System

A full-stack web application to help the users to track the books they've read and currently reading, or plan to read.

# Features

 *Add book details such as title, author, review, and status (Read/Reading/To-Read).

 *Display all books in a clean and organized list or grid view.

 *Update Book Details,Edit the title, author, or status of any existing book.

 *Delete Books,Remove unwanted books from the collection.

# 🛠 Tech Stack

 Frontend - React.js

 Backend - Node.js + Express

 Database - MySQL

 IDE - Visual Studio Code

# Installation & Setup

## 1. Clone the Repository

 -git clone https://github.com/harshith00000/Personal-Book-Tracker-System.git

 -cd Personal Book Tracker System

## 2️.Create MySQL Database and Table

### A. Open MySQL Workbench

 Connect to your local MySQL server.

### B. Run this SQL script:

CREATE DATABASE tracker_db;

use tracker_db;

CREATE TABLE book_tracker(

id VARCHAR(36) PRIMARY KEY,

title VARCHAR(255) NOT NULL,

author VARCHAR(255) NOT NULL,

status ENUM('read','reading','to-read') NOT NULL,

review TEXT

);

## 3️.Backend Setup

-cd backend

-npm install express mysql2 cors dotenv uuid

-npm start

-run on:http://localhost:5000

## 4️.Frontend Setup

-cd../frontend

-npm install axios react-router-dom

-npm start

-run on:http://localhost:3000


## 🔗 API Endpoints

Method	Endpoint	Description

GET	/api/books	Get all books

POST	/api/books	Add new books

PUT	/api/books/:id	Update an books

DELETE	/api/books/:id	Delete an books
