---
documentclass: extarticle
papersize: a4
fontsize: 9pt
geometry:
  - top=0.9cm
  - bottom=1.0cm
  - left=1.25cm
  - right=1.25cm
mainfont: DejaVu Sans
colorlinks: true
linkcolor: teal
urlcolor: teal
header-includes:
  - \usepackage{xcolor}
  - \usepackage{titlesec}
  - \usepackage{enumitem}
  - \usepackage{fancyhdr}
  - \definecolor{navy}{HTML}{14283D}
  - \definecolor{teal}{HTML}{167D78}
  - \definecolor{ink}{HTML}{263442}
  - \definecolor{muted}{HTML}{586777}
  - \definecolor{rulecolor}{HTML}{D7E0E5}
  - \color{ink}
  - \setlength{\parindent}{0pt}
  - \setlength{\parskip}{0.5pt}
  - \linespread{1.0}
  - \setlength{\emergencystretch}{3em}
  - \titleformat{\section}{\normalsize\bfseries\color{navy}}{}{0pt}{}
  - \titlespacing*{\section}{0pt}{5pt}{2pt}
  - \titleformat{\subsection}{\normalsize\bfseries\color{navy}}{}{0pt}{}
  - \titlespacing*{\subsection}{0pt}{3pt}{0pt}
  - \setlist[itemize]{leftmargin=1.2em,topsep=0pt,itemsep=0pt,parsep=0pt,partopsep=0pt}
  - \pagestyle{fancy}
  - \fancyhf{}
  - \renewcommand{\headrulewidth}{0pt}
  - \renewcommand{\footrulewidth}{0.35pt}
  - \fancyfoot[L]{\fontsize{7}{9}\selectfont\color{muted} DESIRE ROSLIN DZIELE | C++ SOFTWARE ENGINEERING}
  - \fancyfoot[R]{\fontsize{7}{9}\selectfont\color{muted}\thepage}
  - \setlength{\footskip}{17pt}
---

\begin{center}
{\fontsize{20}{23}\selectfont\bfseries\color{navy} DESIRE ROSLIN DZIELE}

\vspace{2pt}
{\fontsize{10}{12}\selectfont\bfseries\color{teal} C++ SOFTWARE ENGINEERING INTERN | SYSTEMS \& PERFORMANCE}

\vspace{3pt}
{\fontsize{9.5}{12}\selectfont Łódź, Poland \;|\; +48 512 420 891}

\vspace{2pt}
{\fontsize{8.8}{11}\selectfont
\href{mailto:roslindesiredziele@gmail.com}{roslindesiredziele@gmail.com}
\quad|\quad
\href{https://github.com/roslindesiredziele-hash}{GitHub}
\quad|\quad
\href{https://www.linkedin.com/in/roslindesiredziele/}{LinkedIn}
\quad|\quad
\href{https://roslindesiredziele-hash.github.io/Portfolio/}{Portfolio}}
\end{center}

## PROFILE

Computer Science B.Sc. student at the University of Łódź, seeking a Summer 2027 internship in C++ and systems software. Experienced through academic and personal projects in C++17 data structures, memory and resource management, algorithm benchmarking, and automated testing. Applied RAII, the Rule of Five, deep-copy and move semantics, and developed reproducible testing workflows using Catch2, CMake, CTest, and GitHub Actions. Interested in Linux systems, debugging, performance engineering, embedded software, and reliable software development.

## TECHNICAL SKILLS

\begin{tabular}{@{}p{3.35cm}p{14.1cm}@{}}
\textcolor{muted}{Programming} &
C++17, Python, TypeScript, JavaScript, SQL \\[3pt]
\textcolor{muted}{C++ \& computer science} &
Object-Oriented Programming, Data Structures, Algorithms, Complexity Analysis, RAII, Rule of Five, Move Semantics, Custom Iterators, Memory and Resource Ownership \\[3pt]
\textcolor{muted}{Build \& testing} &
CMake, CTest, Catch2, Git, GitHub Actions, Continuous Integration, Automated Testing \\[3pt]
\textcolor{muted}{Other technologies} &
Linux, GDB, Angular, Express.js, SQLite, REST APIs, Vitest, Supertest, Matplotlib
\end{tabular}

## SELECTED SOFTWARE ENGINEERING PROJECTS

### Custom Linear Containers

\textcolor{teal}{\textbf{C++17 | CMake | Catch2 | CTest | GitHub Actions}}

- Implemented a dynamic contiguous-array container with automatic capacity growth and amortized O(1) append operations, alongside a singly linked list supporting O(1) append and prepend.
- Applied the Rule of Five, deep-copy and move semantics, and implemented custom iterators, searching, reversal, rotation, and range erasure.
- Developed 59 automated test cases with 160 assertions.
- Integrated reproducible builds and automated testing using CMake, CTest, and GitHub Actions.

\textcolor{muted}{\small Repository:} [Custom-Linear-Containers](https://github.com/roslindesiredziele-hash/Custom-Linear-Containers)

### Sorting Benchmark Suite

\textcolor{teal}{\textbf{C++17 | Algorithms | CMake | Python | Matplotlib}}

- Implemented and compared Bubble Sort, Insertion Sort, Merge Sort, QuickSort, Heap Sort, and Shell Sort against `std::sort`.
- Evaluated performance across random, sorted, reversed, nearly sorted, and duplicate-heavy datasets.
- Developed reproducible benchmarks using fixed random seeds, warm-up runs, and rotated execution order.
- Exported results to CSV and analyzed runtime scaling using median execution times and interquartile ranges. Integrated correctness tests and automated builds.

\textcolor{muted}{\small Repository:} [sorting-benchmark-suite](https://github.com/roslindesiredziele-hash/sorting-benchmark-suite)

### Tree Museum

\textcolor{teal}{\textbf{C++17 | Data Structures | Algorithms | Benchmarking}}

- Implemented Binary Search Trees, AVL trees, and ternary trees to study their structures and behavior.
- Applied memory ownership and Rule of Five principles. Implemented AVL rotations and tested structural invariants.
- Benchmarked insertion, deletion, and tree-height behavior, comparing custom implementations with `std::set`.
- Used reproducible benchmark configurations and automated testing.

\textcolor{muted}{\small Repository:} [Tree-Museum](https://github.com/roslindesiredziele-hash/Tree-Museum)

### Person Management System

\textcolor{teal}{\textbf{TypeScript | Angular | Express.js | SQLite | Vitest | Supertest}}

- Developed a full-stack CRUD application with an Angular frontend, Express.js REST API, and SQLite database.
- Implemented record creation, searching, pagination, editing, and deletion.
- Organized backend functionality into maintainable API components.
- Developed automated API and integration tests using Vitest and Supertest, with an in-memory SQLite database for isolated backend testing.

\textcolor{muted}{\small Repository:} [person-management-system](https://github.com/roslindesiredziele-hash/person-management-system)

## EDUCATION

**University of Łódź | Łódź, Poland**

\textcolor{muted}{Bachelor of Science in Computer Science (Informatics) | Expected graduation: 2028}

Full-time undergraduate programme taught in English.

**Relevant coursework:** Data Structures and Algorithms; Object-Oriented Programming; Operating Systems; Computer Networks; Databases; Software Architecture and Engineering; Operations Research and Optimization.

\vspace{2pt}

**Université de Lorraine | Nancy, France**

\textcolor{muted}{Erasmus+ Exchange | L2 Informatique | Exchange period ending June 2027.}

## LANGUAGES

**French:** Native \quad \textbf{English:} IELTS Academic, Overall Band 7.0 (June 2025)
