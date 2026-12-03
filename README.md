# UH Sugar Land Student Center Web App

## Project Overview

The objective of this project was to develop a website for a hypothetical new student center at the University of Houston's Sugar Land campus. 
The website features a homepage, an FAQ page, and a functional booking page for study rooms that utilize a basic express server. 


## Project structure

```text
project-folder/
├── frontend/
│   ├── index.html  (Homepage)
    ├── FAQ.html
    ├── roombooking.html
    ├── reference.html
│   └── script.js
├── backend/
│   └── app.js
├── package.json
└── README.md
```

In VS code, open a terminal in the project root (the folder containing both `frontend` and `backend`) and run:

```bash
npm init -y
npm install express path
node backend/app.js

```
Open http://localhost:8080/index.html in a browser and test the interactive web app.

## Notes:

- This project is dependent upon custom fonts in the "fonts" folder.