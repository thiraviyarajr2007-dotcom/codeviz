# Track 3: SQL & Database Management (Queries to Database Engineering) — Basic Certification Tier (Sections 1–5)

**Track ID:** `sql` | **Sections Covered:** 1–5 (Basic Certification Tier) | **Total Lessons:** 32 | **Estimated Time:** 10–12 hrs | **Sandbox:** SQLite WASM (In-Browser SQL)

| Section | Title | Level & Difficulty | Lessons | Mini-Project |
| :---: | :--- | :--- | :---: | :--- |
| 1 | Database Foundations, Relational Model & Keys | Level 1 — Foundation (Easy) | 6 | Library Catalog Schema Blueprint |
| 2 | DDL & DML — Building and Modifying Tables | Level 1 — Foundation (Easy) | 6 | Student Enrollment Ledger (CRUD Lifecycle) |
| 3 | Core Querying, Filtering & Sorting | Level 2 — Core (Easy–Medium) | 7 | E-Commerce Product Search & Filter Engine |
| 4 | Aggregations, Grouping & Conditional Logic | Level 2 — Core (Medium) | 7 | Sales & Revenue KPI Analytics Report |
| 5 | Combining Tables with Joins & Set Operations | Level 3 — Intermediate (Medium) | 6 | Multi-Table College Course & Enrollment Reporting System |

## Section 1: Database Foundations, Relational Model & Keys

*Basic Certification Tier · Level 1 — Foundation · Easy · \~95 mins*

### SQL-1.1: Introduction to Databases, DBMS vs RDBMS & SQLite Runtime

**Difficulty:** Easy | **Duration:** 14 min | **Objective:** Distinguish a DBMS from an RDBMS and run your first SQL query in the CodeViz SQLite WASM sandbox.

**Why It Matters:** A flat text file is like tossing receipts into a shoebox; a relational database (RDBMS) is like a neatly indexed filing cabinet where every drawer has labeled columns and cross-references. *Real-world use:* Every bank ledger, e-commerce catalog, airline booking engine, and mobile app (via embedded SQLite) relies on relational databases to store and query structured data reliably.

**Core Concept:** A Database Management System (DBMS) manages stored data, while a Relational DBMS (RDBMS) organizes data into related tables of rows and columns enforced by schemas and keys. SQL (Structured Query Language) is the declarative language you use to tell the engine *what* data you want, leaving *how* to fetch it to the query planner. CodeViz runs real SQLite via WebAssembly right in your browser.

**Visual Trace Spec (`sql-execution-flow`):**

* Step 1 — **Parse SQL**: SQLite tokenizes `SELECT 'Welcome to CodeViz SQL' AS greeting;` into an AST.
* Step 2 — **Compile Bytecode**: Query planner compiles the statement into virtual machine opcodes.
* Step 3 — **Return Result Set**: Engine outputs a 1-row, 1-column table with header `greeting`.

**Syntax & Code Example:**

```sql
SELECT 'Welcome to CodeViz SQL!' AS message, sqlite_version() AS engine_version;
```

* Line 1: `SELECT` evaluates expressions and returns a tabular result set; single quotes delimit string literals, `AS` names output columns, and `;` terminates the statement.

**Common Mistake — Using double quotes for string literals instead of single quotes:** In standard SQL, single quotes (`'...'`) denote text values while double quotes (`"..."`) denote identifiers like column or table names.

```sql
-- Avoid:
SELECT "Hello SQL" AS greeting;
-- Use:
SELECT 'Hello SQL' AS greeting;
```

**Quick Check (Active Recall):**

1. In the example query, what does `AS message` do? — (A) Creates a new table named message | (B) Assigns a readable column alias to the output | (C) Filters rows matching 'message' | (D) Deletes the column\
   *Answer:* **B** — `AS` assigns an alias to a column or expression in the result set.
2. Why is SQL described as a declarative language? — (A) It requires manual memory allocation | (B) You specify what result you want rather than step-by-step loops | (C) It only works on text files | (D) It cannot run in a browser\
   *Answer:* **B** — In SQL you declare the target result and constraints; the RDBMS query planner determines the execution plan.

**Graduated Coding Practice:**

* **\[Easy\] First SQL Greeting:** Write a SQL query that returns a single row with two columns: `platform` set to `'CodeViz'` and `track` set to `'SQL'`. *(Input: No tables required. Output: One row with columns `platform` and `track`. Constraints: Use single quotes for string literals.)*
  * Sample 1: Input `(no table)` -> Output `platform=CodeViz | track=SQL`
  * Sample 2: Input `(SQLite WASM)` -> Output `1 row returned: CodeViz, SQL`
  * *Hints:* Use `SELECT 'value' AS col_name`. | Separate multiple columns with a comma.

  ```sql
  
  ```

SELECT 'CodeViz' AS platform, 'SQL' AS track;

````
- **[Medium] Quick Arithmetic & Labeling:** Compute the total seats in a lecture hall with 12 rows and 18 seats per row, returning columns `rows_count`, `seats_per_row`, and `total_seats`. *(Input: Constant expressions. Output: One row: `12 | 18 | 216`. Constraints: Compute `total_seats` with SQL multiplication.)*
- Sample 1: Input `12 rows, 18 seats` -> Output `12 | 18 | 216`
- Sample 2: Input `expression check` -> Output `total_seats = 216`
- *Hints:* SQL evaluates arithmetic directly in `SELECT`. | Use `12 * 18 AS total_seats`.
```sql
SELECT 12 AS rows_count, 18 AS seats_per_row, 12 * 18 AS total_seats;
````

* **\[Hard\] Multi-Row Constant Table with UNION ALL:** Without creating a table, return a 3-row result set with columns `tier_id` and `tier_name` listing `(1, 'Basic')`, `(2, 'Advanced')`, and `(3, 'Mastery')`. *(Input: No tables required. Output: 3 rows with `tier_id` and `tier_name`. Constraints: Use `SELECT` combined with `UNION ALL`.)*
  * Sample 1: Input `(no table)` -> Output `1|Basic / 2|Advanced / 3|Mastery`
  * Sample 2: Input `row count` -> Output `3 rows`
  * *Hints:* Chain three `SELECT` statements with `UNION ALL`. | Put `AS tier_id, ... AS tier_name` on the first `SELECT`.

  ```sql
  
  ```

SELECT 1 AS tier_id, 'Basic' AS tier_name UNION ALL SELECT 2, 'Advanced' UNION ALL SELECT 3, 'Mastery';

````
**Debugging Drill (Spot & Fix the Bug):** Fix the syntax error in this greeting query.
```sql
SELECT 'Hello, DB' AS greeting
FROM;
````

*Fix & Explanation:* A `FROM` clause without a table name is a syntax error; omit `FROM` when selecting constants in SQLite.

### SQL-1.2: Tables, Rows, Columns & Relational Schemas

**Difficulty:** Easy | **Duration:** 15 min | **Objective:** Model a real-world entity as a relational table with typed columns (attributes) and individual rows (tuples).

**Why It Matters:** A table is like a structured spreadsheet tab where the header row defines fixed attributes (columns) and each horizontal line represents one distinct item or person (a row/tuple). *Real-world use:* Designing clean schemas for users, orders, and products prevents duplicate data and makes downstream analytics effortless.

**Core Concept:** In relational theory, a **table** (relation) represents an entity type such as `students` or `books`. Each **column** (attribute) holds one atomic fact of a defined type, and each **row** (tuple/record) represents a single instance. The **schema** is the blueprint describing all tables, columns, types, and relationships in a database.

**Visual Trace Spec (`table-grid`):**

* Step 1 — **Define Schema**: Table `books` created with columns `(book_id, title, author, year)`.
* Step 2 — **Insert Tuples**: Two rows inserted: `(1, 'Clean Code', 'Robert Martin', 2008)` and `(2, 'DDIA', 'Martin Kleppmann', 2017)`.
* Step 3 — **Inspect Table**: `SELECT * FROM books;` renders the 2x4 relational grid.

**Syntax & Code Example:**

```sql
CREATE TABLE books (
    book_id INTEGER,
    title TEXT,
    author TEXT,
    published_year INTEGER
);
INSERT INTO books VALUES (1, 'Clean Code', 'Robert Martin', 2008);
INSERT INTO books VALUES (2, 'DDIA', 'Martin Kleppmann', 2017);
SELECT * FROM books;
```

* Line 1: Defines the `books` table schema with four atomic columns.
* Line 7: Inserts the first row (tuple) into `books`.
* Line 9: Reads all columns and rows back to verify the stored relation.

**Common Mistake — Storing comma-separated lists inside a single column:** Packing multiple values into one cell breaks atomicity (First Normal Form) and makes filtering, counting, and joining painful.

```sql
-- Avoid:
CREATE TABLE students (id INTEGER, name TEXT, courses TEXT);
-- e.g., 'CS101, MATH201, PHY105' in one cell
-- Use:
CREATE TABLE enrollments (student_id INTEGER, course_code TEXT);
```

**Quick Check (Active Recall):**

1. In the `books` table above, what is `(1, 'Clean Code', 'Robert Martin', 2008)` called? — (A) A schema | (B) A column | (C) A row (tuple) | (D) A database engine\
   *Answer:* **C** — Each complete horizontal record representing one book is a row (or tuple).
2. Why should each column store only one atomic value? — (A) SQL cannot store spaces | (B) Atomic columns allow reliable filtering, sorting, and joining | (C) Tables can only have 2 columns | (D) SQLite limits strings to 5 characters\
   *Answer:* **B** — Atomic values keep queries simple, indexable, and consistent.

**Graduated Coding Practice:**

* **\[Easy\] Create a Movies Table:** Create a `movies` table with columns `movie_id INTEGER`, `title TEXT`, and `release_year INTEGER`, insert 2 movies, and select all rows. *(Input: DDL + DML script. Output: 2 rows from `movies`. Constraints: Use exact column names.)*
  * Sample 1: Input `Inception (2010), Interstellar (2014)` -> Output `1|Inception|2010 / 2|Interstellar|2014`
  * Sample 2: Input `Dune (2021), Arrival (2016)` -> Output `1|Dune|2021 / 2|Arrival|2016`
  * *Hints:* Use `CREATE TABLE movies (...)`. | Insert rows with `INSERT INTO movies VALUES (...)`.

  ```sql
  
  ```

CREATE TABLE movies ( movie_id INTEGER, title TEXT, release_year INTEGER ); INSERT INTO movies VALUES (1, 'Inception', 2010); INSERT INTO movies VALUES (2, 'Interstellar', 2014); SELECT \* FROM movies;

````
- **[Medium] Inspect Table Schema with PRAGMA:** Create a `sensors` table with `sensor_id INTEGER`, `location TEXT`, and `reading_c REAL`, then run SQLite's `PRAGMA table_info(sensors);` to inspect its schema metadata. *(Input: DDL + PRAGMA. Output: Metadata rows for the 3 columns. Constraints: Include `REAL` type for `reading_c`.)*
- Sample 1: Input `sensors schema` -> Output `3 metadata rows (sensor_id, location, reading_c)`
- Sample 2: Input `column types` -> Output `INTEGER, TEXT, REAL`
- *Hints:* Use `REAL` for floating-point numbers. | Run `PRAGMA table_info(sensors);`.
```sql
CREATE TABLE sensors (
  sensor_id INTEGER,
  location TEXT,
  reading_c REAL
);
PRAGMA table_info(sensors);
````

* **\[Hard\] Refactor Non-Atomic Tags into Two Tables:** Instead of storing tags as a single comma-separated string, create `articles(article_id INTEGER, title TEXT)` and `article_tags(article_id INTEGER, tag TEXT)`, insert 1 article with 2 atomic tags, and list all rows from `article_tags`. *(Input: Normalized two-table schema. Output: 2 rows in `article_tags`. Constraints: Each row in `article_tags` must hold exactly one tag.)*
  * Sample 1: Input `Article 1 tagged 'sql' and 'design'` -> Output `1|sql / 1|design`
  * Sample 2: Input `Article 2 tagged 'python' and 'data'` -> Output `2|python / 2|data`
  * *Hints:* Create two separate tables. | Insert two rows into `article_tags` sharing the same `article_id`.

  ```sql
  
  ```

CREATE TABLE articles (article_id INTEGER, title TEXT); CREATE TABLE article_tags (article_id INTEGER, tag TEXT); INSERT INTO articles VALUES (1, 'Relational Modeling'); INSERT INTO article_tags VALUES (1, 'sql'), (1, 'design'); SELECT \* FROM article_tags;

````
**Debugging Drill (Spot & Fix the Bug):** Find the trailing comma syntax error in this `CREATE TABLE` statement.
```sql
CREATE TABLE users (
  user_id INTEGER,
  email TEXT,
);
````

*Fix & Explanation:* SQL does not allow a trailing comma after the final column definition inside `CREATE TABLE (...)`.

### SQL-1.3: Keys Explained — Primary, Candidate, Composite & Surrogate Keys

**Difficulty:** Easy | **Duration:** 16 min | **Objective:** Choose and declare Primary Keys, Candidate Keys, and Composite Keys to uniquely identify every row.

**Why It Matters:** Two students might share the exact same name ('Aarav Sharma'), so a university assigns a unique Roll Number as the Primary Key to ensure grades never go to the wrong student. *Real-world use:* Primary keys power fast B-tree lookups, prevent duplicate account creation, and anchor foreign key relationships across microservices.

**Core Concept:** A **Candidate Key** is any minimal column (or set of columns) that uniquely identifies a row (e.g., `student_id` or `email`). You promote one candidate key to be the **Primary Key** (`PRIMARY KEY`), which enforces both uniqueness and `NOT NULL`. A **Surrogate Key** is a synthetic ID (`INTEGER PRIMARY KEY`), whereas a **Composite Key** combines two or more columns (`PRIMARY KEY (student_id, course_id)`) when uniqueness requires the pair.

**Visual Trace Spec (`key-constraint-diagram`):**

* Step 1 — **Primary Key Index**: `student_id INTEGER PRIMARY KEY` guarantees uniqueness and auto-generates IDs.
* Step 2 — **Alternate Candidate Key**: `email TEXT UNIQUE NOT NULL` blocks duplicate emails.
* Step 3 — **Composite Key Check**: `PRIMARY KEY (student_id, course_id)` allows multiple courses per student but blocks enrolling in the same course twice.

**Syntax & Code Example:**

```sql
CREATE TABLE students (
    student_id INTEGER PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL
);
CREATE TABLE enrollments (
    student_id INTEGER NOT NULL,
    course_code TEXT NOT NULL,
    PRIMARY KEY (student_id, course_code)
);
INSERT INTO students VALUES (1, 'asha@uni.edu', 'Asha Rao');
INSERT INTO enrollments VALUES (1, 'CS101'), (1, 'SQL201');
SELECT * FROM enrollments;
```

* Line 2: Surrogate `INTEGER PRIMARY KEY` uniquely identifies each student.
* Line 3: `email` is an alternate candidate key enforced via `NOT NULL UNIQUE`.
* Line 9: Table-level `PRIMARY KEY (student_id, course_code)` enforces a composite key.

**Common Mistake — Declaring two separate `PRIMARY KEY` clauses in one table:** A table can have only ONE primary key; to combine multiple columns, use the table-level `PRIMARY KEY (col1, col2)` syntax.

```sql
-- Avoid:
CREATE TABLE enrollments (
    student_id INTEGER PRIMARY KEY,
    course_code TEXT PRIMARY KEY
);
-- Use:
CREATE TABLE enrollments (
    student_id INTEGER,
    course_code TEXT,
    PRIMARY KEY (student_id, course_code)
);
```

**Quick Check (Active Recall):**

1. In `enrollments` with `PRIMARY KEY (student_id, course_code)`, which insert is allowed after `(1, 'CS101')`? — (A) (1, 'CS101') again | (B) (1, 'MATH101') | (C) (NULL, 'CS101') | (D) None of the above\
   *Answer:* **B** — The pair `(1, 'MATH101')` is distinct from `(1, 'CS101')`, so the composite key permits it.
2. What is a surrogate key? — (A) A system-generated ID with no business meaning | (B) A duplicate column | (C) A foreign key with NULLs | (D) A text comment\
   *Answer:* **A** — Surrogate keys (like auto-incrementing integers or UUIDs) stay stable even if business attributes like email change.

**Graduated Coding Practice:**

* **\[Easy\] Surrogate Key Auto-Generation:** Create `tasks(task_id INTEGER PRIMARY KEY, title TEXT NOT NULL)`, insert two tasks omitting `task_id` so SQLite assigns IDs automatically, and select all rows. *(Input: 2 task titles. Output: Rows with IDs 1 and 2. Constraints: Specify column list `(title)` in `INSERT`.)*
  * Sample 1: Input `'Read Ch1', 'Practice SQL'` -> Output `1|Read Ch1 / 2|Practice SQL`
  * Sample 2: Input `'Backup DB', 'Run Tests'` -> Output `1|Backup DB / 2|Run Tests`
  * *Hints:* Use `INSERT INTO tasks (title) VALUES ('...');`. | Query `SELECT * FROM tasks;`.

  ```sql
  
  ```

CREATE TABLE tasks ( task_id INTEGER PRIMARY KEY, title TEXT NOT NULL ); INSERT INTO tasks (title) VALUES ('Read Ch1'), ('Practice SQL'); SELECT \* FROM tasks;

````
- **[Medium] Composite Key for Room Bookings:** Create `room_bookings(room_no TEXT NOT NULL, booking_date TEXT NOT NULL, booked_by TEXT NOT NULL)` where `(room_no, booking_date)` is the composite primary key. Insert two bookings on different dates for room `'A101'` and query them. *(Input: 2 valid bookings. Output: 2 rows from `room_bookings`. Constraints: Use table-level `PRIMARY KEY (room_no, booking_date)`.)*
- Sample 1: Input `A101 on 2026-05-01 & 2026-05-02` -> Output `A101|2026-05-01|Maya / A101|2026-05-02|Dev`
- Sample 2: Input `B202 on 2026-06-10 & 2026-06-11` -> Output `B202|2026-06-10|Liam / B202|2026-06-11|Zara`
- *Hints:* Place `PRIMARY KEY (room_no, booking_date)` after the column list. | Insert two rows with distinct dates.
```sql
CREATE TABLE room_bookings (
  room_no TEXT NOT NULL,
  booking_date TEXT NOT NULL,
  booked_by TEXT NOT NULL,
  PRIMARY KEY (room_no, booking_date)
);
INSERT INTO room_bookings VALUES ('A101', '2026-05-01', 'Maya'), ('A101', '2026-05-02', 'Dev');
SELECT * FROM room_bookings;
````

* **\[Hard\] Primary Key Plus Multiple Candidate Keys:** Create `employees(emp_id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE, badge_code TEXT NOT NULL UNIQUE, name TEXT NOT NULL)`, insert 2 employees, and select `emp_id, badge_code, name`. *(Input: 2 employee records. Output: 2 rows with surrogate PK and two candidate keys enforced. Constraints: Both `email` and `badge_code` must be `NOT NULL UNIQUE`.)*
  * Sample 1: Input `2 unique employees` -> Output `1|B-101|Neha / 2|B-102|Arjun`
  * Sample 2: Input `distinct badge codes` -> Output `2 rows returned`
  * *Hints:* Mark `email` and `badge_code` as `TEXT NOT NULL UNIQUE`. | Select only the requested 3 columns.

  ```sql
  
  ```

CREATE TABLE employees ( emp_id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE, badge_code TEXT NOT NULL UNIQUE, name TEXT NOT NULL ); INSERT INTO employees VALUES (1, 'neha@corp.com', 'B-101', 'Neha'), (2, 'arjun@corp.com', 'B-102', 'Arjun'); SELECT emp_id, badge_code, name FROM employees;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the invalid dual primary key declaration in this table.
```sql
CREATE TABLE order_items (
  order_id INTEGER PRIMARY KEY,
  product_id INTEGER PRIMARY KEY,
  qty INTEGER
);
````

*Fix & Explanation:* SQL allows only one `PRIMARY KEY` per table; combine both columns in a composite `PRIMARY KEY (order_id, product_id)`.

### SQL-1.4: Foreign Keys & Referential Integrity (ON DELETE / ON UPDATE)

**Difficulty:** Easy–Medium | **Duration:** 17 min | **Objective:** Enforce parent-child table relationships with `FOREIGN KEY`, `PRAGMA foreign_keys = ON`, and cascade rules.

**Why It Matters:** A foreign key is like a library checkout slip that must reference a real cardholder ID; you cannot check out a book to a member who doesn't exist. *Real-world use:* Foreign keys prevent orphaned orders, broken user profiles, and dangling invoices in production databases.

**Core Concept:** A **Foreign Key** links a column in a child table to a Primary Key (or Unique Key) in a parent table, guaranteeing **referential integrity**. In SQLite, you MUST run `PRAGMA foreign_keys = ON;` per connection to enforce them. You can also choose what happens when a parent row is deleted: `ON DELETE RESTRICT` (default, block deletion), `ON DELETE CASCADE` (delete child rows too), or `ON DELETE SET NULL` (keep child rows but clear the reference).

**Visual Trace Spec (`er-relationship-diagram`):**

* Step 1 — **Enable Enforcement**: `PRAGMA foreign_keys = ON;` activates runtime FK checks in SQLite.
* Step 2 — **Link Child to Parent**: `orders.customer_id` references `customers.customer_id` with `ON DELETE CASCADE`.
* Step 3 — **Cascade Delete**: Deleting customer `1` automatically removes customer `1`'s orders, leaving zero orphans.

**Syntax & Code Example:**

```sql
PRAGMA foreign_keys = ON;
CREATE TABLE customers (
    customer_id INTEGER PRIMARY KEY,
    name TEXT NOT NULL
);
CREATE TABLE orders (
    order_id INTEGER PRIMARY KEY,
    customer_id INTEGER NOT NULL,
    amount REAL NOT NULL,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id) ON DELETE CASCADE
);
INSERT INTO customers VALUES (1, 'Kiran'), (2, 'Meera');
INSERT INTO orders VALUES (101, 1, 49.99), (102, 2, 85.00);
DELETE FROM customers WHERE customer_id = 1;
SELECT * FROM orders;
```

* Line 1: Enables SQLite foreign key enforcement for this session.
* Line 10: Declares the FK referencing `customers(customer_id)` with `ON DELETE CASCADE`.
* Line 14: Deleting customer 1 automatically cascades and removes order 101, leaving only order 102.

**Common Mistake — Forgetting `PRAGMA foreign_keys = ON;` in SQLite:** For backward compatibility, SQLite defaults `foreign_keys` to `OFF` on every new connection unless explicitly enabled.

```sql
-- Avoid:
CREATE TABLE orders (id INTEGER PRIMARY KEY, cust_id INTEGER REFERENCES customers(id));
INSERT INTO orders VALUES (1, 999); -- Silently succeeds if PRAGMA is OFF!
-- Use:
PRAGMA foreign_keys = ON;
CREATE TABLE orders (id INTEGER PRIMARY KEY, cust_id INTEGER REFERENCES customers(id));
```

**Quick Check (Active Recall):**

1. In the example above, how many rows remain in `orders` after `DELETE FROM customers WHERE customer_id = 1;`? — (A) 0 rows | (B) 1 row (order 102) | (C) 2 rows | (D) It throws an error\
   *Answer:* **B** — `ON DELETE CASCADE` removes order 101 along with customer 1, leaving order 102.
2. Which `ON DELETE` action keeps child rows intact while clearing their foreign key column to `NULL`? — (A) ON DELETE CASCADE | (B) ON DELETE RESTRICT | (C) ON DELETE SET NULL | (D) ON DELETE DROP\
   *Answer:* **C** — `ON DELETE SET NULL` preserves historical child records while clearing the deleted parent reference.

**Graduated Coding Practice:**

* **\[Easy\] Departments and Employees FK:** Enable foreign keys, create `departments(dept_id INTEGER PRIMARY KEY, dept_name TEXT)` and `staff(staff_id INTEGER PRIMARY KEY, name TEXT, dept_id INTEGER REFERENCES departments(dept_id))`, insert 1 department and 2 staff members, and select all from `staff`. *(Input: Parent and child tables. Output: 2 staff rows linked to dept 1. Constraints: Include `PRAGMA foreign_keys = ON;`.)*
  * Sample 1: Input `Engineering dept + 2 staff` -> Output `1|Riya|1 / 2|Sam|1`
  * Sample 2: Input `Design dept + 2 staff` -> Output `1|Leo|1 / 2|Nia|1`
  * *Hints:* Create `departments` first. | Insert into `departments` before inserting into `staff`.

  ```sql
  
  ```

PRAGMA foreign_keys = ON; CREATE TABLE departments ( dept_id INTEGER PRIMARY KEY, dept_name TEXT NOT NULL ); CREATE TABLE staff ( staff_id INTEGER PRIMARY KEY, name TEXT NOT NULL, dept_id INTEGER NOT NULL, FOREIGN KEY (dept_id) REFERENCES departments(dept_id) ); INSERT INTO departments VALUES (1, 'Engineering'); INSERT INTO staff VALUES (1, 'Riya', 1), (2, 'Sam', 1); SELECT \* FROM staff;

````
- **[Medium] Preserve Audit Logs with ON DELETE SET NULL:** Create `users(user_id INTEGER PRIMARY KEY, username TEXT)` and `audit_logs(log_id INTEGER PRIMARY KEY, user_id INTEGER, action TEXT, FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL)`. Insert user 1 and a log entry, delete user 1, and select all from `audit_logs`. *(Input: 1 user + 1 log, then delete user. Output: Log row remains with `user_id` set to `NULL`. Constraints: `audit_logs.user_id` must allow `NULL`.)*
- Sample 1: Input `Delete user 1` -> Output `10|NULL|LOGIN`
- Sample 2: Input `Delete user 2` -> Output `20|NULL|EXPORT`
- *Hints:* Keep `user_id INTEGER` nullable in `audit_logs`. | Delete from `users` and verify `audit_logs` still has 1 row.
```sql
PRAGMA foreign_keys = ON;
CREATE TABLE users (user_id INTEGER PRIMARY KEY, username TEXT NOT NULL);
CREATE TABLE audit_logs (
  log_id INTEGER PRIMARY KEY,
  user_id INTEGER,
  action TEXT NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE SET NULL
);
INSERT INTO users VALUES (1, 'admin');
INSERT INTO audit_logs VALUES (10, 1, 'LOGIN');
DELETE FROM users WHERE user_id = 1;
SELECT * FROM audit_logs;
````

* **\[Hard\] Cascading Playlist Tracks:** Create `playlists(playlist_id INTEGER PRIMARY KEY, name TEXT)` and `tracks(track_id INTEGER PRIMARY KEY, playlist_id INTEGER NOT NULL, title TEXT, FOREIGN KEY (playlist_id) REFERENCES playlists(playlist_id) ON DELETE CASCADE)`. Insert 2 playlists with 2 tracks each, delete playlist 1, and return remaining tracks. *(Input: 2 playlists, 4 tracks; delete playlist 1. Output: Only the 2 tracks from playlist 2 remain. Constraints: Enable `PRAGMA foreign_keys = ON;`.)*
  * Sample 1: Input `Delete playlist 1` -> Output `3|2|Track C / 4|2|Track D`
  * Sample 2: Input `Remaining count` -> Output `2 tracks`
  * *Hints:* Add `ON DELETE CASCADE` to `tracks`. | Delete playlist 1 and select from `tracks`.

  ```sql
  
  ```

PRAGMA foreign_keys = ON; CREATE TABLE playlists (playlist_id INTEGER PRIMARY KEY, name TEXT NOT NULL); CREATE TABLE tracks ( track_id INTEGER PRIMARY KEY, playlist_id INTEGER NOT NULL, title TEXT NOT NULL, FOREIGN KEY (playlist_id) REFERENCES playlists(playlist_id) ON DELETE CASCADE ); INSERT INTO playlists VALUES (1, 'Focus'), (2, 'Workout'); INSERT INTO tracks VALUES (1, 1, 'Track A'), (2, 1, 'Track B'), (3, 2, 'Track C'), (4, 2, 'Track D'); DELETE FROM playlists WHERE playlist_id = 1; SELECT \* FROM tracks;

````
**Debugging Drill (Spot & Fix the Bug):** Why does inserting the child row fail here? Fix the insertion order.
```sql
PRAGMA foreign_keys = ON;
CREATE TABLE teams (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE players (id INTEGER PRIMARY KEY, team_id INTEGER REFERENCES teams(id));
INSERT INTO players VALUES (1, 10);
INSERT INTO teams VALUES (10, 'Titans');
````

*Fix & Explanation:* With foreign keys enabled, the parent row (`teams.id = 10`) must exist before any child row references it.

### SQL-1.5: SQL Data Types & SQLite Type Affinity

**Difficulty:** Easy | **Duration:** 16 min | **Objective:** Select appropriate SQL data types (`INTEGER`, `REAL`, `TEXT`, `BLOB`, `NUMERIC`) and understand SQLite's dynamic storage classes vs `STRICT` tables.

**Why It Matters:** Traditional databases like PostgreSQL have rigid cubbies that reject a text note placed in a number slot, whereas default SQLite uses flexible labeled bins (type affinity) unless you opt into `STRICT` mode. *Real-world use:* Storing money as integer cents (`INTEGER`) instead of floating-point (`REAL`) prevents rounding errors in financial ledgers, and ISO-8601 `TEXT` dates sort chronologically.

**Core Concept:** SQLite stores every value in one of 5 storage classes: `NULL`, `INTEGER`, `REAL`, `TEXT`, or `BLOB`. Declared column types (`VARCHAR`, `INT`, `BOOLEAN`, `DECIMAL`) map to a **type affinity**. Dates are stored as ISO-8601 `TEXT` (`'2026-12-31'`), Unix epoch `INTEGER`, or Julian `REAL`. In modern SQLite (3.37+), adding `STRICT` at the end of `CREATE TABLE` enforces strict type checking.

**Visual Trace Spec (`type-inspector`):**

* Step 1 — **Store Values**: Row inserted with integer cents `1999`, float `4.5`, and ISO date `'2026-08-15'`.
* Step 2 — **Inspect `typeof()`**: SQLite returns `integer`, `real`, and `text` storage classes.
* Step 3 — **Avoid Float Money**: Integer cents `1999` represents \$19.99 with zero floating-point drift.

**Syntax & Code Example:**

```sql
CREATE TABLE products (
    product_id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    price_cents INTEGER NOT NULL,
    rating REAL,
    launched_on TEXT
);
INSERT INTO products VALUES (1, 'Mechanical Keyboard', 7999, 4.8, '2026-03-15');
SELECT name, typeof(price_cents) AS price_type, typeof(rating) AS rating_type, typeof(launched_on) AS date_type
FROM products;
```

* Line 4: Stores price in integer cents (`7999` = \$79.99) to avoid binary float inaccuracy.
* Line 6: Stores dates as `'YYYY-MM-DD'` text so sorting and range comparisons work naturally.
* Line 9: `typeof()` reveals the exact SQLite storage class for each value.

**Common Mistake — Storing dates as `'DD/MM/YYYY'` strings instead of `'YYYY-MM-DD'`:** Text comparisons compare character-by-character from left to right; only `'YYYY-MM-DD'` (ISO-8601) sorts identically to chronological order.

```sql
-- Avoid:
SELECT '05/12/2026' < '15/01/2026'; -- Returns 1 (WRONG chronologically!)
-- Use:
SELECT '2026-12-05' < '2026-01-15'; -- Returns 0 (Correct!)
```

**Quick Check (Active Recall):**

1. What does `typeof(4.8)` return in SQLite? — (A) float | (B) double | (C) real | (D) numeric\
   *Answer:* **C** — SQLite's five storage classes are `null`, `integer`, `real`, `text`, and `blob`.
2. Why store currency amounts as `INTEGER` cents instead of `REAL`? — (A) INTEGER takes more disk space | (B) Binary floating-point (`REAL`) can introduce rounding errors like 0.30000000000000004 | (C) REAL cannot be summed | (D) SQLite has no REAL type\
   *Answer:* **B** — Integer minor units (cents/paise) guarantee exact arithmetic in ledgers.

**Graduated Coding Practice:**

* **\[Easy\] Inspect Storage Classes:** Write a single `SELECT` query that returns `typeof(42) AS t_int`, `typeof(3.14) AS t_real`, `typeof('SQL') AS t_text`, and `typeof(NULL) AS t_null`. *(Input: Literal expressions. Output: One row: `integer | real | text | null`. Constraints: Use SQLite's `typeof()` function.)*
  * Sample 1: Input `42, 3.14, 'SQL', NULL` -> Output `integer|real|text|null`
  * Sample 2: Input `column count` -> Output `4 columns`
  * *Hints:* Call `typeof(...)` on each literal. | Alias each column as requested.

  ```sql
  
  ```

SELECT typeof(42) AS t_int, typeof(3.14) AS t_real, typeof('SQL') AS t_text, typeof(NULL) AS t_null;

````
- **[Medium] Exact Currency in Cents:** Create `invoices(id INTEGER PRIMARY KEY, item TEXT, price_cents INTEGER, qty INTEGER)`, insert 2 items (`1999` cents x 2, `550` cents x 3), and query `item` and `price_cents * qty AS line_total_cents`. *(Input: 2 invoice items. Output: Exact integer totals `3998` and `1650`. Constraints: Use `INTEGER` for `price_cents` and `qty`.)*
- Sample 1: Input `Book (1999 x 2), Pen (550 x 3)` -> Output `Book|3998 / Pen|1650`
- Sample 2: Input `Mug (1200 x 1), Tea (400 x 2)` -> Output `Mug|1200 / Tea|800`
- *Hints:* Multiply `price_cents * qty`. | Alias the computed column `line_total_cents`.
```sql
CREATE TABLE invoices (
  id INTEGER PRIMARY KEY,
  item TEXT NOT NULL,
  price_cents INTEGER NOT NULL,
  qty INTEGER NOT NULL
);
INSERT INTO invoices VALUES (1, 'Book', 1999, 2), (2, 'Pen', 550, 3);
SELECT item, price_cents * qty AS line_total_cents FROM invoices;
````

* **\[Hard\] ISO-8601 Chronological Event Sorting:** Create `events(event_id INTEGER PRIMARY KEY, name TEXT, event_date TEXT)`, insert 3 events out of chronological order using `'YYYY-MM-DD'`, and query them ordered chronologically by `event_date ASC`. *(Input: 3 ISO-8601 dated events. Output: Events sorted earliest to latest. Constraints: Use `'YYYY-MM-DD'` format.)*
  * Sample 1: Input `2026-11-20, 2026-02-10, 2026-07-04` -> Output `2026-02-10 -> 2026-07-04 -> 2026-11-20`
  * Sample 2: Input `2025-12-31, 2026-01-01, 2025-06-15` -> Output `2025-06-15 -> 2025-12-31 -> 2026-01-01`
  * *Hints:* Store dates as `'2026-02-10'`. | Use `ORDER BY event_date ASC`.

  ```sql
  
  ```

CREATE TABLE events ( event_id INTEGER PRIMARY KEY, name TEXT NOT NULL, event_date TEXT NOT NULL ); INSERT INTO events VALUES (1, 'Demo Day', '2026-11-20'), (2, 'Kickoff', '2026-02-10'), (3, 'Midterm', '2026-07-04'); SELECT event_date, name FROM events ORDER BY event_date ASC;

````
**Debugging Drill (Predict the Output):** What does `SELECT 5 / 2 AS res;` return in SQLite, and how do you get `2.5`?
```sql
SELECT 5 / 2 AS res;
````

*Fix & Explanation:* Integer divided by integer performs integer division (`2`). Using `5.0 / 2` or `CAST(5 AS REAL) / 2` produces `2.5`.

### SQL-1.6: Column & Table Constraints (NOT NULL, UNIQUE, CHECK, DEFAULT)

**Difficulty:** Easy–Medium | **Duration:** 17 min | **Objective:** Protect data quality at the database layer using `NOT NULL`, `UNIQUE`, `CHECK`, and `DEFAULT` constraints.

**Why It Matters:** Database constraints are like bouncers at a venue door: instead of trusting every frontend app to behave, the database itself rejects negative prices, blank emails, or invalid ratings before they ever enter. *Real-world use:* Constraints enforce business invariants (e.g., `balance >= 0`, `status IN ('pending','paid','cancelled')`) regardless of which script, API, or admin tool writes to the database.

**Core Concept:** Four essential constraints keep tables clean: `NOT NULL` forbids missing values; `UNIQUE` forbids duplicates across rows; `CHECK (condition)` enforces arbitrary row-level validation rules; and `DEFAULT value` supplies a fallback value when a column is omitted during `INSERT`. Together they turn your schema into an active contract.

**Visual Trace Spec (`constraint-gatekeeper`):**

* Step 1 — **NOT NULL Gate**: Rejects `name = NULL` immediately.
* Step 2 — **CHECK Gate**: Evaluates `age >= 13` and `role IN ('student', 'instructor')`.
* Step 3 — **DEFAULT Fill**: Omitted `is_active` automatically receives `1`.

**Syntax & Code Example:**

```sql
CREATE TABLE accounts (
    account_id INTEGER PRIMARY KEY,
    username TEXT NOT NULL UNIQUE,
    role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'instructor', 'admin')),
    credits INTEGER NOT NULL DEFAULT 0 CHECK (credits >= 0)
);
INSERT INTO accounts (username) VALUES ('ananya_dev');
INSERT INTO accounts (username, role, credits) VALUES ('prof_kumar', 'instructor', 50);
SELECT * FROM accounts;
```

* Line 3: `NOT NULL UNIQUE` ensures every account has a distinct, non-blank username.
* Line 4: `DEFAULT 'student'` fills omitted roles, while `CHECK` restricts allowed values.
* Line 5: `CHECK (credits >= 0)` blocks negative balances at the storage layer.
* Line 7: Omitting `role` and `credits` triggers their defaults (`'student'` and `0`).

**Common Mistake — Assuming `UNIQUE` also implies `NOT NULL`:** In SQL, `NULL` is unknown, so `NULL != NULL`; therefore `UNIQUE` alone permits multiple `NULL` rows unless paired with `NOT NULL`.

```sql
-- Avoid:
CREATE TABLE members (id INTEGER PRIMARY KEY, email TEXT UNIQUE);
-- Allows multiple NULL emails in SQLite!
-- Use:
CREATE TABLE members (id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE);
```

**Quick Check (Active Recall):**

1. In the `accounts` example, what values do `role` and `credits` receive for `'ananya_dev'`? — (A) NULL and NULL | (B) 'student' and 0 | (C) 'admin' and 50 | (D) Insert fails\
   *Answer:* **B** — Both `role` and `credits` have `DEFAULT` values that apply when omitted from `INSERT`.
2. What happens if you try to insert `credits = -10` into `accounts`? — (A) SQLite converts it to 0 | (B) SQLite rejects the row with a CHECK constraint error | (C) SQLite stores NULL | (D) SQLite drops the table\
   *Answer:* **B** — `CHECK (credits >= 0)` blocks any negative integer from being written.

**Graduated Coding Practice:**

* **\[Easy\] Product Inventory with Defaults:** Create `inventory(sku TEXT PRIMARY KEY, name TEXT NOT NULL, stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0))`. Insert one item omitting `stock` and one item with `stock = 25`, then select all rows. *(Input: 2 inventory rows. Output: Row 1 has stock `0`, Row 2 has stock `25`. Constraints: Include both `DEFAULT 0` and `CHECK (stock >= 0)`.)*
  * Sample 1: Input `SKU-1 (default), SKU-2 (25)` -> Output `SKU-1|Mouse|0 / SKU-2|Monitor|25`
  * Sample 2: Input `SKU-A (default), SKU-B (10)` -> Output `SKU-A|Cable|0 / SKU-B|Hub|10`
  * *Hints:* Use `INSERT INTO inventory (sku, name) VALUES (...)` for the default row. | Use a second `INSERT` with explicit `stock`.

  ```sql
  
  ```

CREATE TABLE inventory ( sku TEXT PRIMARY KEY, name TEXT NOT NULL, stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0) ); INSERT INTO inventory (sku, name) VALUES ('SKU-1', 'Mouse'); INSERT INTO inventory (sku, name, stock) VALUES ('SKU-2', 'Monitor', 25); SELECT \* FROM inventory;

````
- **[Medium] Course Rating Range Guard:** Create `reviews(review_id INTEGER PRIMARY KEY, course TEXT NOT NULL, stars INTEGER NOT NULL CHECK (stars BETWEEN 1 AND 5))`, insert 2 valid reviews, and select all rows. *(Input: 2 reviews with stars 1..5. Output: 2 rows from `reviews`. Constraints: Use `CHECK (stars BETWEEN 1 AND 5)`.)*
- Sample 1: Input `SQL (5), Python (4)` -> Output `1|SQL|5 / 2|Python|4`
- Sample 2: Input `C (3), DSA (5)` -> Output `1|C|3 / 2|DSA|5`
- *Hints:* `BETWEEN 1 AND 5` is inclusive of both 1 and 5. | Insert two valid rows.
```sql
CREATE TABLE reviews (
  review_id INTEGER PRIMARY KEY,
  course TEXT NOT NULL,
  stars INTEGER NOT NULL CHECK (stars BETWEEN 1 AND 5)
);
INSERT INTO reviews VALUES (1, 'SQL', 5), (2, 'Python', 4);
SELECT * FROM reviews;
````

* **\[Hard\] Table-Level Multi-Column CHECK Constraint:** Create `discounts(code TEXT PRIMARY KEY, start_date TEXT NOT NULL, end_date TEXT NOT NULL, percent_off INTEGER NOT NULL CHECK (percent_off BETWEEN 1 AND 90), CHECK (end_date >= start_date))`. Insert 2 valid promo codes and query them. *(Input: 2 valid discount windows. Output: 2 rows from `discounts`. Constraints: Enforce `end_date >= start_date` as a table-level `CHECK`.)*
  * Sample 1: Input `NEW20, SUMMER50` -> Output `NEW20|2026-01-01|2026-01-31|20 / SUMMER50|2026-06-01|2026-06-30|50`
  * Sample 2: Input `Same-day promo` -> Output `FLASH10|2026-05-01|2026-05-01|10`
  * *Hints:* A table-level `CHECK` can compare two columns in the same row. | Use ISO-8601 dates.

  ```sql
  
  ```

CREATE TABLE discounts ( code TEXT PRIMARY KEY, start_date TEXT NOT NULL, end_date TEXT NOT NULL, percent_off INTEGER NOT NULL CHECK (percent_off BETWEEN 1 AND 90), CHECK (end_date >= start_date) ); INSERT INTO discounts VALUES ('NEW20', '2026-01-01', '2026-01-31', 20), ('SUMMER50', '2026-06-01', '2026-06-30', 50); SELECT \* FROM discounts;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the `CHECK` constraint so `status` only allows `'open'` or `'closed'`.
```sql
CREATE TABLE tickets (
  id INTEGER PRIMARY KEY,
  status TEXT CHECK (status = 'open' AND status = 'closed')
);
````

*Fix & Explanation:* A column cannot equal `'open'` AND `'closed'` at the same time; use `IN ('open', 'closed')` or `OR`.

### Section 1 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. Which command activates Foreign Key enforcement for a SQLite connection? — (A) ENABLE FOREIGN KEYS; | (B) PRAGMA foreign_keys = ON; | (C) SET FK = TRUE; | (D) ALTER DB FOREIGN KEYS; *(Ans: **B** — SQLite requires `PRAGMA foreign_keys = ON;` on each connection to enforce FK constraints.)*
2. Which date string format sorts identically in alphabetical and chronological order? — (A) MM/DD/YYYY | (B) DD-MM-YYYY | (C) YYYY-MM-DD | (D) Month D, YYYY *(Ans: **C** — ISO-8601 (`YYYY-MM-DD`) places the most significant unit first so lexicographical sort equals chronological sort.)*
3. When is a Composite Primary Key the right design choice? — (A) When every column is nullable | (B) When uniqueness depends on a combination of two or more columns (e.g., student_id + course_id) | (C) When a table has no rows | (D) When you want duplicate rows *(Ans: **B** — Junction tables like `enrollments(student_id, course_id)` naturally use composite primary keys.)*
4. Which constraint prevents inserting a negative `price_cents` value? — (A) DEFAULT 0 | (B) UNIQUE | (C) CHECK (price_cents >= 0) | (D) FOREIGN KEY *(Ans: **C** — A `CHECK` constraint evaluates a boolean condition on every write and rejects violations.)*
5. What does `ON DELETE SET NULL` do when a parent row is deleted? — (A) Deletes the child rows | (B) Blocks the parent deletion | (C) Keeps child rows and sets their FK column to NULL | (D) Drops the child table *(Ans: **C** — `ON DELETE SET NULL` preserves child records while clearing the deleted parent reference.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* PRIMARY KEY -> Uniquely identifies every row and forbids NULL; FOREIGN KEY -> Links child rows to an existing parent key; CHECK -> Enforces custom boolean rules on column values; ISO-8601 TEXT -> YYYY-MM-DD date format with chronological sorting
* *Lego Code-Block Puzzle:* Arrange the SQL blocks to enable foreign keys, create a parent-child schema, and insert valid data. (Correct block order: `[0, 1, 2, 3, 4]`)

**Mini-Project — Library Catalog Schema Blueprint:** Design and verify a 3-table relational schema (`members`, `books`, `loans`) with keys, constraints, and foreign-key integrity.

* Enable `PRAGMA foreign_keys = ON;`.
* Create `members` with surrogate PK, `NOT NULL UNIQUE` email, and `CHECK` on membership tier.
* Create `books` with ISBN unique constraint, `copies_available INTEGER NOT NULL DEFAULT 1 CHECK (copies_available >= 0)`.
* Create `loans` linking `member_id` and `book_id` via foreign keys and ISO-8601 `loan_date` / `due_date` with `CHECK (due_date >= loan_date)`.

## Section 2: DDL & DML — Building and Modifying Tables

*Basic Certification Tier · Level 1 — Foundation · Easy · \~95 mins*

### SQL-2.1: Creating Tables (CREATE TABLE) & IF NOT EXISTS

**Difficulty:** Easy | **Duration:** 15 min | **Objective:** Write idempotent `CREATE TABLE IF NOT EXISTS` statements and inspect created tables via `sqlite_master`.

**Why It Matters:** Adding `IF NOT EXISTS` to `CREATE TABLE` is like telling a contractor 'build a garage only if one isn't already standing'—so re-running your setup script never crashes. *Real-world use:* Application startup scripts and database migrations run repeatedly across dev, staging, and CI environments where idempotent DDL prevents crashes.

**Core Concept:** DDL (**Data Definition Language**) defines and alters database structure (`CREATE`, `ALTER`, `DROP`). Using `CREATE TABLE IF NOT EXISTS` makes schema scripts **idempotent**—safe to run multiple times without raising a 'table already exists' error. You can also create a table from a query result using `CREATE TABLE new_tbl AS SELECT ...` (CTAS), though CTAS does not copy constraints.

**Visual Trace Spec (`ddl-catalog-trace`):**

* Step 1 — **Check Catalog**: SQLite checks `sqlite_master` for an existing `courses` table.
* Step 2 — **Create Once**: First run creates `courses`; second `CREATE TABLE IF NOT EXISTS` is safely skipped.
* Step 3 — **Verify Catalog**: `SELECT name FROM sqlite_master WHERE type='table';` lists `courses`.

**Syntax & Code Example:**

```sql
CREATE TABLE IF NOT EXISTS courses (
    course_id INTEGER PRIMARY KEY,
    code TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    credits INTEGER NOT NULL DEFAULT 3
);
CREATE TABLE IF NOT EXISTS courses (
    course_id INTEGER PRIMARY KEY,
    code TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    credits INTEGER NOT NULL DEFAULT 3
);
SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'courses';
```

* Line 1: Creates `courses` if it does not already exist.
* Line 7: Re-running the exact same DDL succeeds silently thanks to `IF NOT EXISTS`.
* Line 13: Queries SQLite's internal catalog (`sqlite_master`) to confirm the table exists.

**Common Mistake — Assuming CTAS (`CREATE TABLE ... AS SELECT`) copies primary keys or constraints:** CTAS only copies column names and data values; define the schema explicitly when keys and constraints matter.

```sql
-- Avoid:
CREATE TABLE backup_users AS SELECT * FROM users;
-- backup_users has NO PRIMARY KEY or UNIQUE constraints!
-- Use:
CREATE TABLE backup_users (id INTEGER PRIMARY KEY, email TEXT NOT NULL UNIQUE);
INSERT INTO backup_users SELECT id, email FROM users;
```

**Quick Check (Active Recall):**

1. What happens when `CREATE TABLE IF NOT EXISTS courses (...)` runs a second time? — (A) It deletes existing rows | (B) It raises an error | (C) It does nothing and succeeds cleanly | (D) It creates `courses_2`\
   *Answer:* **C** — `IF NOT EXISTS` skips creation if a table with that name already exists, preserving existing data.
2. Which category of SQL statements does `CREATE TABLE` belong to? — (A) DML | (B) DDL | (C) DCL | (D) TCL\
   *Answer:* **B** — `CREATE`, `ALTER`, and `DROP` are Data Definition Language (DDL) statements.

**Graduated Coding Practice:**

* **\[Easy\] Idempotent Notes Table:** Write an idempotent `CREATE TABLE IF NOT EXISTS notes(note_id INTEGER PRIMARY KEY, body TEXT NOT NULL)`, insert one note, and select all rows. *(Input: 1 note. Output: 1 row from `notes`. Constraints: Use `IF NOT EXISTS`.)*
  * Sample 1: Input `'Learn DDL'` -> Output `1|Learn DDL`
  * Sample 2: Input `'Review SQL'` -> Output `1|Review SQL`
  * *Hints:* Add `IF NOT EXISTS` right after `CREATE TABLE`. | Insert one row and select it.

  ```sql
  
  ```

CREATE TABLE IF NOT EXISTS notes ( note_id INTEGER PRIMARY KEY, body TEXT NOT NULL ); INSERT INTO notes (body) VALUES ('Learn DDL'); SELECT \* FROM notes;

````
- **[Medium] Catalog Audit Query:** Create two tables `alpha(id INTEGER PRIMARY KEY)` and `beta(id INTEGER PRIMARY KEY)`, then query `sqlite_master` to list all user table names in alphabetical order. *(Input: 2 empty tables. Output: `alpha` then `beta`. Constraints: Filter `type = 'table'` and sort by `name ASC`.)*
- Sample 1: Input `alpha, beta` -> Output `alpha / beta`
- Sample 2: Input `sorted catalog` -> Output `2 rows`
- *Hints:* Query `SELECT name FROM sqlite_master WHERE type = 'table' ORDER BY name;`.
```sql
CREATE TABLE IF NOT EXISTS alpha (id INTEGER PRIMARY KEY);
CREATE TABLE IF NOT EXISTS beta (id INTEGER PRIMARY KEY);
SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name ASC;
````

* **\[Hard\] Create Summary Snapshot with CTAS:** Create `raw_sales(id INTEGER PRIMARY KEY, region TEXT, amount INTEGER)`, insert 3 rows, create a snapshot table `high_sales` using `CREATE TABLE high_sales AS SELECT ...` containing only rows with `amount >= 100`, and select all from `high_sales`. *(Input: 3 sales rows. Output: Rows with `amount >= 100`. Constraints: Use CTAS syntax.)*
  * Sample 1: Input `North 150, South 80, East 220` -> Output `1|North|150 / 3|East|220`
  * Sample 2: Input `West 100, North 50, East 300` -> Output `1|West|100 / 3|East|300`
  * *Hints:* `CREATE TABLE high_sales AS SELECT * FROM raw_sales WHERE amount >= 100;`

  ```sql
  
  ```

CREATE TABLE raw_sales (id INTEGER PRIMARY KEY, region TEXT, amount INTEGER); INSERT INTO raw_sales VALUES (1, 'North', 150), (2, 'South', 80), (3, 'East', 220); CREATE TABLE high_sales AS SELECT \* FROM raw_sales WHERE amount >= 100; SELECT \* FROM high_sales;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the misplaced `IF NOT EXISTS` clause.
```sql
CREATE IF NOT EXISTS TABLE logs (id INTEGER PRIMARY KEY);
````

*Fix & Explanation:* `IF NOT EXISTS` must come immediately after `CREATE TABLE`, before the table name.

### SQL-2.2: Modifying Schemas (ALTER TABLE, DROP TABLE, TRUNCATE Patterns)

**Difficulty:** Easy | **Duration:** 15 min | **Objective:** Evolve existing tables with `ALTER TABLE`, remove obsolete tables safely with `DROP TABLE IF EXISTS`, and clear table rows.

**Why It Matters:** `ALTER TABLE` is like adding a new room to an occupied house without knocking it down; `DROP TABLE` demolishes the whole structure; `DELETE FROM` (SQLite's equivalent of `TRUNCATE`) empties the furniture while keeping the walls. *Real-world use:* Products evolve constantly—adding a `phone_number` column, renaming a legacy column, or dropping temporary staging tables during ETL pipelines.

**Core Concept:** SQLite's `ALTER TABLE` supports `ADD COLUMN`, `RENAME TO`, `RENAME COLUMN old TO new`, and `DROP COLUMN` (SQLite 3.35+). When adding a `NOT NULL` column to a populated table, you must supply a `DEFAULT` value so existing rows remain valid. `DROP TABLE IF EXISTS` deletes both data and schema. SQLite does not have a `TRUNCATE TABLE` keyword; instead, `DELETE FROM table_name;` clears all rows cleanly.

**Visual Trace Spec (`schema-evolution-trace`):**

* Step 1 — **Initial Schema**: `users(id, name)` has 1 row `(1, 'Divya')`.
* Step 2 — **ADD COLUMN**: `ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT 'member';` backfills `'member'`.
* Step 3 — **RENAME COLUMN**: `ALTER TABLE users RENAME COLUMN name TO full_name;` updates metadata without data loss.

**Syntax & Code Example:**

```sql
CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
INSERT INTO users VALUES (1, 'Divya');
ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT 'member';
ALTER TABLE users RENAME COLUMN name TO full_name;
SELECT * FROM users;
```

* Line 1: Creates initial 2-column `users` table and inserts one row.
* Line 3: Adds `role` with a `DEFAULT` so existing row 1 gets `'member'`.
* Line 4: Renames column `name` to `full_name` in place.

**Common Mistake — Adding a `NOT NULL` column without a `DEFAULT` to a table that already has rows:** Existing rows need a non-null value for the new column immediately; without `DEFAULT`, SQLite rejects the `ALTER TABLE`.

```sql
-- Avoid:
ALTER TABLE users ADD COLUMN country TEXT NOT NULL;
-- Use:
ALTER TABLE users ADD COLUMN country TEXT NOT NULL DEFAULT 'Unknown';
```

**Quick Check (Active Recall):**

1. How do you clear all rows from `temp_logs` in SQLite while keeping the table schema intact? — (A) DROP TABLE temp_logs; | (B) DELETE FROM temp_logs; | (C) ALTER TABLE temp_logs CLEAR; | (D) REMOVE ALL temp_logs;\
   *Answer:* **B** — SQLite does not support `TRUNCATE TABLE`; `DELETE FROM temp_logs;` clears all rows while keeping the schema.
2. What is required when adding a `NOT NULL` column to an existing table? — (A) A `DEFAULT` value | (B) Dropping all rows first | (C) A second primary key | (D) A `FOREIGN KEY`\
   *Answer:* **A** — SQLite requires a non-null `DEFAULT` value for `ALTER TABLE ... ADD COLUMN ... NOT NULL`.

**Graduated Coding Practice:**

* **\[Easy\] Add a Status Column:** Create `orders(order_id INTEGER PRIMARY KEY, total INTEGER)`, insert `(1, 500)`, add a `status TEXT NOT NULL DEFAULT 'pending'` column using `ALTER TABLE`, and select all rows. *(Input: 1 order row. Output: `1 | 500 | pending`. Constraints: Use `ALTER TABLE ... ADD COLUMN`.)*
  * Sample 1: Input `Order 1 (500)` -> Output `1|500|pending`
  * Sample 2: Input `Order 2 (1200)` -> Output `2|1200|pending`
  * *Hints:* Insert first, then run `ALTER TABLE orders ADD COLUMN ...`.

  ```sql
  
  ```

CREATE TABLE orders (order_id INTEGER PRIMARY KEY, total INTEGER); INSERT INTO orders VALUES (1, 500); ALTER TABLE orders ADD COLUMN status TEXT NOT NULL DEFAULT 'pending'; SELECT \* FROM orders;

````
- **[Medium] Rename Table and Column:** Create `cust(id INTEGER PRIMARY KEY, nm TEXT)`, insert `(1, 'Ravi')`, rename the table to `customers`, rename column `nm` to `full_name`, and select all from `customers`. *(Input: 1 row. Output: Table `customers` with columns `(id, full_name)`. Constraints: Use `ALTER TABLE ... RENAME TO` and `RENAME COLUMN`.)*
- Sample 1: Input `(1, 'Ravi')` -> Output `1|Ravi (from customers.full_name)`
- Sample 2: Input `(2, 'Sita')` -> Output `2|Sita (from customers.full_name)`
- *Hints:* `ALTER TABLE cust RENAME TO customers;` | `ALTER TABLE customers RENAME COLUMN nm TO full_name;`
```sql
CREATE TABLE cust (id INTEGER PRIMARY KEY, nm TEXT);
INSERT INTO cust VALUES (1, 'Ravi');
ALTER TABLE cust RENAME TO customers;
ALTER TABLE customers RENAME COLUMN nm TO full_name;
SELECT id, full_name FROM customers;
````

* **\[Hard\] Safe Staging Table Cleanup:** Create `staging_import(id INTEGER PRIMARY KEY, val TEXT)`, insert 2 rows, clear all rows without dropping the table, insert 1 fresh row `(10, 'clean')`, drop a non-existent table `legacy_tmp` safely with `DROP TABLE IF EXISTS`, and select all from `staging_import`. *(Input: 2 stale rows replaced by 1 fresh row. Output: `10 | clean`. Constraints: Use `DELETE FROM` and `DROP TABLE IF EXISTS`.)*
  * Sample 1: Input `Clear + insert (10, 'clean')` -> Output `10|clean`
  * Sample 2: Input `Row count` -> Output `1 row`
  * *Hints:* Run `DELETE FROM staging_import;`. | Run `DROP TABLE IF EXISTS legacy_tmp;`.

  ```sql
  
  ```

CREATE TABLE staging_import (id INTEGER PRIMARY KEY, val TEXT); INSERT INTO staging_import VALUES (1, 'old1'), (2, 'old2'); DELETE FROM staging_import; INSERT INTO staging_import VALUES (10, 'clean'); DROP TABLE IF EXISTS legacy_tmp; SELECT \* FROM staging_import;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the `DROP TABLE` statement so it doesn't crash if `old_cache` does not exist.
```sql
DROP TABLE old_cache;
````

*Fix & Explanation:* Adding `IF EXISTS` prevents an error when dropping a table that may already be absent.

### SQL-2.3: Inserting Data (INSERT INTO, Multi-Row Inserts & RETURNING)

**Difficulty:** Easy | **Duration:** 16 min | **Objective:** Insert single and bulk rows safely with explicit column lists and retrieve generated IDs with `RETURNING`.

**Why It Matters:** Listing column names explicitly in `INSERT INTO` is like labeling each field on a form—even if the form adds a new box later, your answers still land in the right slots. *Real-world use:* Backend APIs use multi-row `INSERT` for fast batch ingestion and `RETURNING id` to immediately return the newly created record's ID to the client.

**Core Concept:** DML (**Data Manipulation Language**) reads and writes rows (`SELECT`, `INSERT`, `UPDATE`, `DELETE`). Always specify the target column list: `INSERT INTO tbl (col1, col2) VALUES (v1, v2), (v3, v4);`. Multi-row inserts reduce round-trips. Modern SQLite (3.35+) supports `RETURNING *` (or specific columns) to return newly inserted rows—including auto-generated primary keys and defaults—in a single statement.

**Visual Trace Spec (`row-insert-trace`):**

* Step 1 — **Bind Columns**: Explicit `(name, score)` maps values accurately regardless of table column order.
* Step 2 — **Apply Defaults**: Omitted `id` auto-generates `1, 2`; omitted `active` defaults to `1`.
* Step 3 — **RETURNING Output**: `RETURNING id, name` streams back `(1, 'Kavi')` and `(2, 'Meena')` immediately.

**Syntax & Code Example:**

```sql
CREATE TABLE learners (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    score INTEGER NOT NULL DEFAULT 0
);
INSERT INTO learners (name, score)
VALUES ('Kavi', 92), ('Meena', 88)
RETURNING id, name, score;
```

* Line 6: Lists `(name, score)` explicitly, letting `id` auto-generate.
* Line 7: Inserts two rows in a single statement.
* Line 8: `RETURNING` immediately outputs the newly assigned `id` values.

**Common Mistake — Omitting the column list in `INSERT INTO table VALUES (...)`:** Positional inserts break whenever the table schema evolves; explicit column lists are resilient and self-documenting.

```sql
-- Avoid:
INSERT INTO learners VALUES (1, 'Kavi', 92);
-- Breaks if a new column is later added to learners!
-- Use:
INSERT INTO learners (name, score) VALUES ('Kavi', 92);
```

**Quick Check (Active Recall):**

1. What advantage does `RETURNING id` provide after an `INSERT`? — (A) It deletes the row after inserting | (B) It immediately returns the newly generated primary key without a second SELECT query | (C) It sorts the entire table | (D) It disables constraints\
   *Answer:* **B** — `RETURNING` returns inserted column values (including auto-generated IDs) atomically.
2. Why should production code list column names explicitly in `INSERT INTO`? — (A) SQL requires it | (B) It prevents schema changes from breaking inserts and lets defaults work cleanly | (C) It makes strings uppercase | (D) It bypasses NOT NULL\
   *Answer:* **B** — Explicit column lists survive future `ALTER TABLE ADD COLUMN` changes and allow `DEFAULT` values.

**Graduated Coding Practice:**

* **\[Easy\] Batch Insert Cities:** Create `cities(id INTEGER PRIMARY KEY, name TEXT NOT NULL, country TEXT NOT NULL)`, insert 3 cities in ONE multi-row `INSERT` statement using an explicit column list, and select all rows. *(Input: 3 cities. Output: 3 rows with auto-generated IDs 1..3. Constraints: Use a single `INSERT` with 3 tuples.)*
  * Sample 1: Input `Chennai, Tokyo, Paris` -> Output `1|Chennai|India / 2|Tokyo|Japan / 3|Paris|France`
  * Sample 2: Input `Coimbatore, Seoul, Lima` -> Output `1|Coimbatore|India / 2|Seoul|South Korea / 3|Lima|Peru`
  * *Hints:* `INSERT INTO cities (name, country) VALUES (...), (...), (...);`

  ```sql
  
  ```

CREATE TABLE cities ( id INTEGER PRIMARY KEY, name TEXT NOT NULL, country TEXT NOT NULL ); INSERT INTO cities (name, country) VALUES ('Chennai', 'India'), ('Tokyo', 'Japan'), ('Paris', 'France'); SELECT \* FROM cities;

````
- **[Medium] Insert and Return Generated ID:** Create `tickets(ticket_id INTEGER PRIMARY KEY, subject TEXT NOT NULL, priority TEXT DEFAULT 'normal')`, insert a ticket with subject `'Login Bug'` omitting `priority`, and use `RETURNING *` to output the inserted row. *(Input: 1 ticket. Output: `1 | Login Bug | normal`. Constraints: Do not run a separate `SELECT`; use `RETURNING *`.)*
- Sample 1: Input `'Login Bug'` -> Output `1|Login Bug|normal`
- Sample 2: Input `'Slow Query'` -> Output `1|Slow Query|normal`
- *Hints:* Append `RETURNING *` before the semicolon.
```sql
CREATE TABLE tickets (
  ticket_id INTEGER PRIMARY KEY,
  subject TEXT NOT NULL,
  priority TEXT NOT NULL DEFAULT 'normal'
);
INSERT INTO tickets (subject) VALUES ('Login Bug') RETURNING *;
````

* **\[Hard\] INSERT INTO ... SELECT Migration:** Create `applicants(id INTEGER PRIMARY KEY, name TEXT, passed INTEGER)` and `admitted(id INTEGER PRIMARY KEY, name TEXT)`. Seed 3 applicants (2 passed=1, 1 passed=0), copy only passed applicants into `admitted` using `INSERT INTO admitted (name) SELECT name FROM applicants WHERE passed = 1;`, and select all from `admitted`. *(Input: 3 applicants. Output: 2 admitted rows. Constraints: Use `INSERT INTO ... SELECT`.)*
  * Sample 1: Input `Asha(1), Vikram(0), Priya(1)` -> Output `1|Asha / 2|Priya`
  * Sample 2: Input `Leo(1), Max(1), Mia(0)` -> Output `1|Leo / 2|Max`
  * *Hints:* `INSERT INTO admitted (name) SELECT name FROM applicants WHERE passed = 1;`

  ```sql
  
  ```

CREATE TABLE applicants (id INTEGER PRIMARY KEY, name TEXT, passed INTEGER); CREATE TABLE admitted (id INTEGER PRIMARY KEY, name TEXT); INSERT INTO applicants (name, passed) VALUES ('Asha', 1), ('Vikram', 0), ('Priya', 1); INSERT INTO admitted (name) SELECT name FROM applicants WHERE passed = 1; SELECT \* FROM admitted;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the column-count mismatch in this `INSERT` statement.
```sql
CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, price INTEGER);
INSERT INTO items (name, price) VALUES (1, 'Pen', 20);
````

*Fix & Explanation:* The column list specifies 2 columns (`name, price`), so `VALUES` must supply 2 matching values.

### SQL-2.4: Updating Records Safely (UPDATE with WHERE Guardrails)

**Difficulty:** Easy | **Duration:** 15 min | **Objective:** Modify specific rows with `UPDATE ... SET ... WHERE` while preventing accidental full-table overwrites.

**Why It Matters:** Running `UPDATE` without a `WHERE` clause is like using 'Find & Replace All' with an empty search box—it overwrites every single record in the table instantly. *Real-world use:* Updating a customer's shipping address, applying a 10% discount to a specific category, or marking an invoice as `'paid'`.

**Core Concept:** `UPDATE table_name SET col1 = val1, col2 = expr WHERE condition;` modifies only rows matching the `WHERE` predicate. Best practice: **always preview your target rows with `SELECT * FROM tbl WHERE condition;` first**, then run the `UPDATE` with the exact same `WHERE` clause (and optionally `RETURNING` to verify what changed).

**Visual Trace Spec (`row-mutation-trace`):**

* Step 1 — **Filter Rows**: `WHERE category = 'Books'` matches rows 1 and 3 only.
* Step 2 — **Evaluate SET**: `price_cents = price_cents - 200` adjusts matched rows; row 2 ('Electronics') is untouched.
* Step 3 — **Verify**: `SELECT` confirms only book prices changed.

**Syntax & Code Example:**

```sql
CREATE TABLE catalog (id INTEGER PRIMARY KEY, item TEXT, category TEXT, price_cents INTEGER);
INSERT INTO catalog VALUES (1, 'SQL Guide', 'Books', 2500), (2, 'USB Hub', 'Tech', 3000), (3, 'C Handbook', 'Books', 2800);
UPDATE catalog
SET price_cents = price_cents - 200
WHERE category = 'Books';
SELECT * FROM catalog;
```

* Line 3: Targets `catalog` for modification.
* Line 4: Subtracts 200 cents from each matched row's current price.
* Line 5: `WHERE category = 'Books'` protects the `'Tech'` row from being altered.

**Common Mistake — Forgetting the `WHERE` clause on `UPDATE`:** Without `WHERE`, SQL interprets the command as 'update all rows in the table'.

```sql
-- Avoid:
UPDATE accounts SET status = 'suspended';
-- Suspends EVERY user in the database!
-- Use:
UPDATE accounts SET status = 'suspended' WHERE account_id = 42;
```

**Quick Check (Active Recall):**

1. In the `catalog` example, what is the final `price_cents` of `'USB Hub'`? — (A) 2800 | (B) 3000 | (C) 200 | (D) NULL\
   *Answer:* **B** — `'USB Hub'` has category `'Tech'`, so the `WHERE category = 'Books'` filter leaves it untouched at `3000`.
2. What is the safest habit before executing an `UPDATE` in production? — (A) Run `DROP TABLE` first | (B) Preview affected rows using `SELECT` with the exact same `WHERE` clause | (C) Omit `WHERE` to be faster | (D) Disable primary keys\
   *Answer:* **B** — Running `SELECT` with the same `WHERE` confirms the exact row count and identities before mutating data.

**Graduated Coding Practice:**

* **\[Easy\] Update a Single Student's Grade:** Create `grades(student_id INTEGER PRIMARY KEY, name TEXT, score INTEGER)`, insert `(1, 'Asha', 78)` and `(2, 'Dev', 84)`, update Asha's score to `85` using `WHERE student_id = 1`, and select all rows. *(Input: 2 students. Output: Asha=85, Dev=84. Constraints: Filter by `student_id`.)*
  * Sample 1: Input `Update id=1 to 85` -> Output `1|Asha|85 / 2|Dev|84`
  * Sample 2: Input `Dev unchanged` -> Output `Dev stays 84`
  * *Hints:* `UPDATE grades SET score = 85 WHERE student_id = 1;`

  ```sql
  
  ```

CREATE TABLE grades (student_id INTEGER PRIMARY KEY, name TEXT, score INTEGER); INSERT INTO grades VALUES (1, 'Asha', 78), (2, 'Dev', 84); UPDATE grades SET score = 85 WHERE student_id = 1; SELECT \* FROM grades;

````
- **[Medium] Multi-Column Update on Stock Restock:** Create `warehouse(sku TEXT PRIMARY KEY, qty INTEGER, status TEXT)`, insert `('W1', 0, 'out_of_stock')` and `('W2', 15, 'in_stock')`. Update `'W1'` to add `50` to `qty` and set `status = 'in_stock'` in one `UPDATE` statement, then select all rows. *(Input: 2 SKUs. Output: `W1 | 50 | in_stock` and `W2 | 15 | in_stock`. Constraints: Update both `qty` and `status` in a single `SET` clause.)*
- Sample 1: Input `Restock W1 by +50` -> Output `W1|50|in_stock / W2|15|in_stock`
- Sample 2: Input `W2 untouched` -> Output `W2 stays 15`
- *Hints:* `SET qty = qty + 50, status = 'in_stock'`.
```sql
CREATE TABLE warehouse (sku TEXT PRIMARY KEY, qty INTEGER, status TEXT);
INSERT INTO warehouse VALUES ('W1', 0, 'out_of_stock'), ('W2', 15, 'in_stock');
UPDATE warehouse SET qty = qty + 50, status = 'in_stock' WHERE sku = 'W1';
SELECT * FROM warehouse;
````

* **\[Hard\] Conditional Salary Adjustment with RETURNING:** Create `salaries(emp_id INTEGER PRIMARY KEY, dept TEXT, salary INTEGER)`, insert `(1, 'Eng', 100000)`, `(2, 'Sales', 80000)`, `(3, 'Eng', 90000)`. Give a 10% raise (`salary * 110 / 100`) only to `'Eng'` employees earning under `95000`, and use `RETURNING *` to output the modified row(s). *(Input: 3 employees. Output: `3 | Eng | 99000`. Constraints: Use compound `WHERE` and `RETURNING *`.)*
  * Sample 1: Input `Eng < 95000` -> Output `3|Eng|99000`
  * Sample 2: Input `Rows modified` -> Output `1 row`
  * *Hints:* `WHERE dept = 'Eng' AND salary < 95000`. | Append `RETURNING *`.

  ```sql
  
  ```

CREATE TABLE salaries (emp_id INTEGER PRIMARY KEY, dept TEXT, salary INTEGER); INSERT INTO salaries VALUES (1, 'Eng', 100000), (2, 'Sales', 80000), (3, 'Eng', 90000); UPDATE salaries SET salary = salary \* 110 / 100 WHERE dept = 'Eng' AND salary < 95000 RETURNING \*;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the `SET` clause separator error in this `UPDATE` statement.
```sql
UPDATE users SET active = 0 AND role = 'guest' WHERE id = 5;
````

*Fix & Explanation:* Multiple column assignments in `SET` must be separated by commas (`,`); using `AND` evaluates a boolean expression instead.

### SQL-2.5: Deleting Records Safely (DELETE vs Soft Deletes)

**Difficulty:** Easy–Medium | **Duration:** 16 min | **Objective:** Remove rows safely with `DELETE FROM ... WHERE` and design audit-friendly soft deletes using `deleted_at`.

**Why It Matters:** A hard `DELETE` shreds a paper document forever; a **soft delete** moves it to an archive folder by stamping a `deleted_at` date, letting you recover mistakes or pass compliance audits. *Real-world use:* E-commerce orders, medical records, and financial accounts rarely hard-delete rows—they use soft deletes (`deleted_at IS NULL` for active rows) to preserve history.

**Core Concept:** `DELETE FROM table_name WHERE condition;` permanently removes matching rows (and without `WHERE`, deletes every row in the table). In production systems where audit trails or undo matter, engineers add a nullable `deleted_at TEXT` column: 'deleting' a record runs `UPDATE tbl SET deleted_at = '2026-12-31' WHERE id = ...`, and active queries filter `WHERE deleted_at IS NULL`.

**Visual Trace Spec (`soft-vs-hard-delete`):**

* Step 1 — **Active Rows**: `posts` has 3 rows, all with `deleted_at = NULL`.
* Step 2 — **Soft Delete Row 2**: `UPDATE posts SET deleted_at = '2026-12-31' WHERE id = 2;` keeps row 2 on disk.
* Step 3 — **Query Active View**: `SELECT * FROM posts WHERE deleted_at IS NULL;` returns only rows 1 and 3.

**Syntax & Code Example:**

```sql
CREATE TABLE posts (
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    deleted_at TEXT
);
INSERT INTO posts (id, title) VALUES (1, 'SQL Basics'), (2, 'Draft Typo'), (3, 'Joins Deep Dive');
UPDATE posts SET deleted_at = '2026-12-31' WHERE id = 2;
SELECT id, title FROM posts WHERE deleted_at IS NULL;
```

* Line 4: Nullable `deleted_at` defaults to `NULL` for active rows.
* Line 7: Soft-deletes post 2 by recording a deletion date instead of destroying it.
* Line 8: Active-only query filters `WHERE deleted_at IS NULL`.

**Common Mistake — Writing `WHERE deleted_at = NULL` instead of `IS NULL`:** In SQL, `= NULL` evaluates to UNKNOWN (never TRUE); always use `IS NULL` or `IS NOT NULL`.

```sql
-- Avoid:
SELECT * FROM posts WHERE deleted_at = NULL; -- Always returns 0 rows!
-- Use:
SELECT * FROM posts WHERE deleted_at IS NULL;
```

**Quick Check (Active Recall):**

1. In the `posts` example, how many rows are still physically stored in `posts`? — (A) 1 row | (B) 2 rows | (C) 3 rows | (D) 0 rows\
   *Answer:* **C** — Soft delete updates `deleted_at` rather than physically removing row 2, so all 3 rows remain on disk.
2. When is a hard `DELETE` appropriate? — (A) For temporary session tokens or GDPR right-to-be-forgotten erasures | (B) For every financial invoice | (C) When you want an Undo button | (D) When you forget the WHERE clause\
   *Answer:* **A** — Ephemeral data (caches, expired sessions) and legal erasure requests require true hard deletes.

**Graduated Coding Practice:**

* **\[Easy\] Purge Expired Sessions:** Create `sessions(id INTEGER PRIMARY KEY, user_id INTEGER, expired INTEGER)`, insert 3 sessions (two with `expired = 1`, one with `expired = 0`), hard-delete all expired sessions, and select remaining rows. *(Input: 3 sessions. Output: Only the active (`expired = 0`) session remains. Constraints: Use `DELETE FROM sessions WHERE expired = 1;`.)*
  * Sample 1: Input `2 expired, 1 active` -> Output `2|102|0`
  * Sample 2: Input `Remaining count` -> Output `1 row`
  * *Hints:* `DELETE FROM sessions WHERE expired = 1;`

  ```sql
  
  ```

CREATE TABLE sessions (id INTEGER PRIMARY KEY, user_id INTEGER, expired INTEGER); INSERT INTO sessions VALUES (1, 101, 1), (2, 102, 0), (3, 103, 1); DELETE FROM sessions WHERE expired = 1; SELECT \* FROM sessions;

````
- **[Medium] Soft-Delete and Restore a Product:** Create `items(id INTEGER PRIMARY KEY, name TEXT, deleted_at TEXT)`, insert `(1, 'Lamp', NULL)` and `(2, 'Desk', NULL)`. Soft-delete `'Lamp'` with `'2026-10-01'`, then restore it by setting `deleted_at = NULL`, and select all active items. *(Input: 2 items. Output: Both `'Lamp'` and `'Desk'` are active. Constraints: Use `UPDATE` for both soft-delete and restore.)*
- Sample 1: Input `Soft-delete then restore Lamp` -> Output `1|Lamp / 2|Desk`
- Sample 2: Input `Active count` -> Output `2 rows`
- *Hints:* Set `deleted_at = '2026-10-01'`, then `SET deleted_at = NULL`.
```sql
CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, deleted_at TEXT);
INSERT INTO items VALUES (1, 'Lamp', NULL), (2, 'Desk', NULL);
UPDATE items SET deleted_at = '2026-10-01' WHERE id = 1;
UPDATE items SET deleted_at = NULL WHERE id = 1;
SELECT id, name FROM items WHERE deleted_at IS NULL;
````

* **\[Hard\] Delete with RETURNING Audit Output:** Create `coupons(code TEXT PRIMARY KEY, uses_left INTEGER)`, insert `('SAVE10', 0)`, `('VIP20', 5)`, `('OLD5', 0)`. Delete all depleted coupons (`uses_left = 0`) and return the deleted `code` values using `RETURNING code`. *(Input: 3 coupons. Output: `SAVE10` and `OLD5`. Constraints: Use `DELETE ... RETURNING code`.)*
  * Sample 1: Input `Delete uses_left = 0` -> Output `SAVE10 / OLD5`
  * Sample 2: Input `Deleted count` -> Output `2 rows`
  * *Hints:* `DELETE FROM coupons WHERE uses_left = 0 RETURNING code;`

  ```sql
  
  ```

CREATE TABLE coupons (code TEXT PRIMARY KEY, uses_left INTEGER); INSERT INTO coupons VALUES ('SAVE10', 0), ('VIP20', 5), ('OLD5', 0); DELETE FROM coupons WHERE uses_left = 0 RETURNING code;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the invalid `DELETE` syntax (there is no `*` in `DELETE`).
```sql
DELETE * FROM logs WHERE level = 'DEBUG';
````

*Fix & Explanation:* Standard SQL uses `DELETE FROM table_name WHERE ...` without a `*`.

### SQL-2.6: Upserts & Conflict Handling (INSERT OR IGNORE, ON CONFLICT DO UPDATE)

**Difficulty:** Easy–Medium | **Duration:** 18 min | **Objective:** Handle duplicate keys gracefully using `INSERT OR IGNORE` and PostgreSQL-compatible `ON CONFLICT ... DO UPDATE` upserts.

**Why It Matters:** An upsert is like updating a contact card on your phone: if the email is new, add a new contact; if that email already exists, just update their phone number instead of throwing an error. *Real-world use:* Data sync pipelines, shopping cart item counters, and user preference tables rely on upserts to stay idempotent under retries.

**Core Concept:** When an `INSERT` collides with a `PRIMARY KEY` or `UNIQUE` constraint, standard `INSERT` fails. SQLite gives you two clean patterns: (1) `INSERT OR IGNORE` (or `ON CONFLICT DO NOTHING`) skips duplicates silently; (2) **Upsert** (`INSERT INTO ... ON CONFLICT(key_col) DO UPDATE SET col = excluded.col`) updates the existing row using the special `excluded` pseudo-table holding the incoming values.

**Visual Trace Spec (`upsert-conflict-trace`):**

* Step 1 — **Attempt Insert**: Incoming row `('dark_mode', 'on')` collides with existing PK `'dark_mode'`.
* Step 2 — **Route to ON CONFLICT**: Engine diverts collision to `DO UPDATE SET val = excluded.val`.
* Step 3 — **Atomic Result**: `'dark_mode'` updates cleanly from `'off'` to `'on'` with zero errors.

**Syntax & Code Example:**

```sql
CREATE TABLE settings (
    key TEXT PRIMARY KEY,
    val TEXT NOT NULL
);
INSERT INTO settings (key, val) VALUES ('theme', 'light'), ('lang', 'en');
INSERT INTO settings (key, val) VALUES ('theme', 'dark')
ON CONFLICT(key) DO UPDATE SET val = excluded.val;
SELECT * FROM settings ORDER BY key;
```

* Line 5: Inserts initial `'theme'` and `'lang'` settings.
* Line 6: Attempts to insert `'theme'` again, triggering a primary key conflict.
* Line 7: `ON CONFLICT(key) DO UPDATE` overwrites `val` with `excluded.val` (`'dark'`).

**Common Mistake — Using `INSERT OR REPLACE` when foreign keys or extra columns exist:** `INSERT OR REPLACE` physically deletes the old row before inserting a new one; `ON CONFLICT DO UPDATE` updates in place safely.

```sql
-- Avoid:
INSERT OR REPLACE INTO users (id, email) VALUES (1, 'new@x.com');
-- Deletes and re-inserts row 1, resetting omitted columns and triggering ON DELETE CASCADE!
-- Use:
INSERT INTO users (id, email) VALUES (1, 'new@x.com')
ON CONFLICT(id) DO UPDATE SET email = excluded.email;
```

**Quick Check (Active Recall):**

1. Inside `ON CONFLICT(key) DO UPDATE SET val = excluded.val`, what does `excluded.val` refer to? — (A) The old value already in the table | (B) The new incoming value from the INSERT statement | (C) NULL | (D) The primary key\
   *Answer:* **B** — `excluded` represents the proposed row that conflicted with the existing row.
2. Why is `ON CONFLICT DO UPDATE` safer than `INSERT OR REPLACE`? — (A) It updates the row in place without deleting it or wiping omitted columns | (B) It works without any unique index | (C) It drops the table first | (D) It disables foreign keys\
   *Answer:* **A** — `ON CONFLICT DO UPDATE` avoids accidental cascading deletes and preserves untouched columns.

**Graduated Coding Practice:**

* **\[Easy\] Deduplicated Tag Ingestion:** Create `tags(name TEXT PRIMARY KEY)`, insert `'sql'` and `'python'`, then run `INSERT OR IGNORE INTO tags VALUES ('sql'), ('data');` and select all tags ordered alphabetically. *(Input: Duplicate `'sql'` plus new `'data'`. Output: `data`, `python`, `sql`. Constraints: Use `INSERT OR IGNORE`.)*
  * Sample 1: Input `sql, python + ignore(sql, data)` -> Output `data / python / sql`
  * Sample 2: Input `Count` -> Output `3 unique tags`
  * *Hints:* `INSERT OR IGNORE INTO tags (name) VALUES ('sql'), ('data');`

  ```sql
  
  ```

CREATE TABLE tags (name TEXT PRIMARY KEY); INSERT INTO tags (name) VALUES ('sql'), ('python'); INSERT OR IGNORE INTO tags (name) VALUES ('sql'), ('data'); SELECT name FROM tags ORDER BY name;

````
- **[Medium] Shopping Cart Quantity Upsert:** Create `cart(sku TEXT PRIMARY KEY, qty INTEGER NOT NULL)`. Insert `('BOOK-1', 2)`. Upsert `('BOOK-1', 3)` so that on conflict, `qty` becomes `cart.qty + excluded.qty` (total `5`), and select all rows. *(Input: Add 3 more of BOOK-1. Output: `BOOK-1 | 5`. Constraints: Use `ON CONFLICT(sku) DO UPDATE SET qty = cart.qty + excluded.qty`.)*
- Sample 1: Input `2 + 3` -> Output `BOOK-1|5`
- Sample 2: Input `New SKU added` -> Output `Inserts cleanly`
- *Hints:* `ON CONFLICT(sku) DO UPDATE SET qty = cart.qty + excluded.qty;`
```sql
CREATE TABLE cart (sku TEXT PRIMARY KEY, qty INTEGER NOT NULL);
INSERT INTO cart (sku, qty) VALUES ('BOOK-1', 2);
INSERT INTO cart (sku, qty) VALUES ('BOOK-1', 3)
ON CONFLICT(sku) DO UPDATE SET qty = cart.qty + excluded.qty;
SELECT * FROM cart;
````

* **\[Hard\] High-Score Leaderboard Upsert:** Create `scores(player TEXT PRIMARY KEY, best_score INTEGER NOT NULL)`. Insert `('Asha', 120)` and `('Dev', 95)`. Upsert `('Asha', 100)` and `('Dev', 140)` using `MAX(scores.best_score, excluded.best_score)` so scores only ever go up, then select ordered by `player`. *(Input: Lower score for Asha, higher score for Dev. Output: `Asha | 120` and `Dev | 140`. Constraints: Use `ON CONFLICT(player) DO UPDATE` with `MAX(...)`.)*
  * Sample 1: Input `Asha(100), Dev(140)` -> Output `Asha|120 / Dev|140`
  * Sample 2: Input `Never regresses` -> Output `Asha stays 120`
  * *Hints:* `SET best_score = MAX(scores.best_score, excluded.best_score)`.

  ```sql
  
  ```

CREATE TABLE scores (player TEXT PRIMARY KEY, best_score INTEGER NOT NULL); INSERT INTO scores VALUES ('Asha', 120), ('Dev', 95); INSERT INTO scores VALUES ('Asha', 100), ('Dev', 140) ON CONFLICT(player) DO UPDATE SET best_score = MAX(scores.best_score, excluded.best_score); SELECT \* FROM scores ORDER BY player;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the `ON CONFLICT` clause so it references the incoming value instead of overwriting `val` with itself.
```sql
INSERT INTO settings (key, val) VALUES ('theme', 'dark')
ON CONFLICT(key) DO UPDATE SET val = settings.val;
````

*Fix & Explanation:* `settings.val` is the old value; use `excluded.val` to apply the incoming value.

### Section 2 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. Which DDL pattern prevents an error when re-running a table creation script? — (A) CREATE TABLE SAFE | (B) CREATE TABLE IF NOT EXISTS | (C) CREATE OR IGNORE TABLE | (D) ALTER TABLE CREATE *(Ans: **B** — `CREATE TABLE IF NOT EXISTS` makes schema creation idempotent.)*
2. What happens if you run `UPDATE users SET active = 0;` without a `WHERE` clause? — (A) SQLite raises a syntax error | (B) Only row 1 is updated | (C) Every row in `users` is set to `active = 0` | (D) Nothing changes *(Ans: **C** — Omitting `WHERE` applies the `UPDATE` to all rows in the table.)*
3. In a soft-delete schema with `deleted_at TEXT`, how do you query active rows? — (A) WHERE deleted_at = NULL | (B) WHERE deleted_at IS NULL | (C) WHERE deleted_at == '' | (D) WHERE NOT deleted_at *(Ans: **B** — Only `IS NULL` accurately tests for `NULL` in SQL.)*
4. Inside `ON CONFLICT(id) DO UPDATE`, which pseudo-table holds the incoming conflicting row? — (A) incoming | (B) new_row | (C) excluded | (D) conflict *(Ans: **C** — SQLite and PostgreSQL expose the proposed values through the `excluded` qualifier.)*
5. What does `RETURNING id` do at the end of an `INSERT` statement? — (A) Rolls back the insert | (B) Returns the newly inserted `id` directly from the statement | (C) Drops the column | (D) Updates the id to 0 *(Ans: **B** — `RETURNING` emits the inserted or modified columns immediately in one round-trip.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* CREATE TABLE IF NOT EXISTS -> Idempotent table creation; ALTER TABLE ADD COLUMN -> Evolves schema by appending a new column; ON CONFLICT DO UPDATE -> Atomic in-place upsert on duplicate key; Soft Delete -> Marks `deleted_at` timestamp instead of hard-deleting
* *Lego Code-Block Puzzle:* Order the statements to build a `notes` table, add a `pinned` column, insert a note, and update it safely. (Correct block order: `[0, 1, 2, 3, 4]`)

**Mini-Project — Student Enrollment Ledger (CRUD Lifecycle):** Build a complete Create, Read, Update, Upsert, and Soft-Delete lifecycle for a student roster.

* Create `roster` idempotently with `student_id`, `email UNIQUE`, `track`, `credits`, and nullable `deleted_at`.
* Batch-insert 5 students using explicit column lists and `RETURNING student_id, email`.
* Evolve the schema with `ALTER TABLE` to add `status TEXT NOT NULL DEFAULT 'active'`.
* Use `ON CONFLICT(email) DO UPDATE` to update an existing student's credits and soft-delete one withdrawn student.

## Section 3: Core Querying, Filtering & Sorting

*Basic Certification Tier · Level 2 — Core · Easy–Medium · \~115 mins*

### SQL-3.1: SELECT, Column Aliases (AS) & Computed Expressions

**Difficulty:** Easy | **Duration:** 15 min | **Objective:** Project specific columns, compute derived expressions, and format clean output headers with `AS`.

**Why It Matters:** Writing `SELECT name, price * 1.18 AS price_with_tax` is like picking only the columns you need from a catalog and adding a live calculator column on the fly. *Real-world use:* Production APIs avoid `SELECT *` to cut network bandwidth, prevent breaking when new columns are added, and compute totals or full names directly in SQL.

**Core Concept:** The `SELECT` clause controls **projection**—which columns or computed expressions appear in the output. Naming columns explicitly is faster and safer than `SELECT *`. You can run arithmetic (`+`, `-`, `*`, `/`) or string concatenation (`||`) and label the result with `AS alias_name`.

**Visual Trace Spec (`projection-trace`):**

* Step 1 — **Read Table**: Scan `items(id, name, unit_price, qty)`.
* Step 2 — **Evaluate Expression**: For each row, compute `unit_price * qty`.
* Step 3 — **Project Columns**: Emit only `name` and `subtotal`.

**Syntax & Code Example:**

```sql
CREATE TABLE items (id INTEGER PRIMARY KEY, name TEXT, unit_price INTEGER, qty INTEGER);
INSERT INTO items VALUES (1, 'Notebook', 120, 3), (2, 'Pen', 25, 10);
SELECT name, unit_price * qty AS subtotal
FROM items;
```

* Line 3: Projects `name` and computes `unit_price * qty` aliased as `subtotal`.
* Line 4: Reads rows from `items` without exposing `id`.

**Common Mistake — Using `+` instead of `||` to concatenate strings in SQLite:** In SQLite and standard SQL, `+` is strictly numeric addition (casting non-numeric strings to `0`); `||` is the string concatenation operator.

```sql
-- Avoid:
SELECT first_name + ' ' + last_name AS full_name FROM users; -- Returns 0!
-- Use:
SELECT first_name || ' ' || last_name AS full_name FROM users;
```

**Quick Check (Active Recall):**

1. In the `items` example, what is the `subtotal` for `'Notebook'`? — (A) 120 | (B) 3 | (C) 360 | (D) 123\
   *Answer:* **C** — `120 * 3` evaluates to `360`.
2. Which operator concatenates two strings in SQLite? — (A) + | (B) & | (C) || | (D) .\
   *Answer:* **C** — Standard SQL and SQLite use `||` for string concatenation.

**Graduated Coding Practice:**

* **\[Easy\] Full Name Projection:** Create `people(id INTEGER PRIMARY KEY, first_name TEXT, last_name TEXT)`, insert `('Ada', 'Lovelace')` and `('Alan', 'Turing')`, and return one column `full_name` using `||`. *(Input: 2 rows. Output: `Ada Lovelace` and `Alan Turing`. Constraints: Use `|| ' ' ||`.)*
  * Sample 1: Input `Ada + Lovelace` -> Output `Ada Lovelace`
  * Sample 2: Input `Alan + Turing` -> Output `Alan Turing`
  * *Hints:* `SELECT first_name || ' ' || last_name AS full_name FROM people;`

  ```sql
  
  ```

CREATE TABLE people (id INTEGER PRIMARY KEY, first_name TEXT, last_name TEXT); INSERT INTO people (first_name, last_name) VALUES ('Ada', 'Lovelace'), ('Alan', 'Turing'); SELECT first_name || ' ' || last_name AS full_name FROM people;

````
- **[Medium] Discounted Sale Price:** Create `products(name TEXT, price REAL, discount_pct REAL)`, insert `('Headphones', 100.0, 20.0)` and `('Mouse', 50.0, 10.0)`, and return `name` and `price * (1.0 - discount_pct / 100.0) AS sale_price`. *(Input: 2 products. Output: `Headphones | 80.0` and `Mouse | 45.0`. Constraints: Compute `sale_price` in SQL.)*
- Sample 1: Input `100.0 with 20% off` -> Output `80.0`
- Sample 2: Input `50.0 with 10% off` -> Output `45.0`
- *Hints:* Multiply `price` by `(1.0 - discount_pct / 100.0)`.
```sql
CREATE TABLE products (name TEXT, price REAL, discount_pct REAL);
INSERT INTO products VALUES ('Headphones', 100.0, 20.0), ('Mouse', 50.0, 10.0);
SELECT name, price * (1.0 - discount_pct / 100.0) AS sale_price FROM products;
````

* **\[Hard\] Profit Margin Report:** Create `skus(name TEXT, cost REAL, sell REAL)`, insert `('Keyboard', 40.0, 80.0)` and `('Webcam', 30.0, 50.0)`. Return `name`, `sell - cost AS profit`, and `ROUND((sell - cost) * 100.0 / sell, 1) AS margin_pct`. *(Input: 2 SKUs. Output: Keyboard: profit 40.0, margin 50.0; Webcam: profit 20.0, margin 40.0. Constraints: Round margin to 1 decimal place.)*
  * Sample 1: Input `40 -> 80` -> Output `Keyboard|40.0|50.0`
  * Sample 2: Input `30 -> 50` -> Output `Webcam|20.0|40.0`
  * *Hints:* Use `ROUND((sell - cost) * 100.0 / sell, 1)`.

  ```sql
  
  ```

CREATE TABLE skus (name TEXT, cost REAL, sell REAL); INSERT INTO skus VALUES ('Keyboard', 40.0, 80.0), ('Webcam', 30.0, 50.0); SELECT name, sell - cost AS profit, ROUND((sell - cost) \* 100.0 / sell, 1) AS margin_pct FROM skus;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the string concatenation bug that outputs `0` instead of `'CodeViz Pro'`.
```sql
SELECT 'CodeViz' + ' ' + 'Pro' AS label;
````

*Fix & Explanation:* Use `||` for string concatenation in SQLite; `+` coerces strings to numbers (`0 + 0 + 0 = 0`).

### SQL-3.2: Filtering Rows with WHERE & Comparison Operators

**Difficulty:** Easy | **Duration:** 15 min | **Objective:** Filter rows accurately using `WHERE` and standard comparison operators (`=`, `!=`/`<>`, `<`, `<=`, `>`, `>=`).

**Why It Matters:** `WHERE` is like a coffee filter—every row in the table passes through it, and only rows that evaluate to `TRUE` drip into your result set. *Real-world use:* Fetching orders placed after a cutoff date, finding products under budget, or isolating failed background jobs.

**Core Concept:** The `WHERE` clause evaluates a boolean predicate for each row **before** `SELECT` projects columns. Standard operators are `=` (equality—single `=`, not `==`), `<>` or `!=` (not equal), `<`, `<=`, `>`, and `>=`. String comparisons in SQLite are case-sensitive by default (`'SQL' != 'sql'`).

**Visual Trace Spec (`row-filter-trace`):**

* Step 1 — **Scan Rows**: Examines 4 rows in `scores`.
* Step 2 — **Evaluate WHERE**: `score >= 80` keeps rows with 92 and 80; discards 65 and 79.
* Step 3 — **Project Result**: Outputs only the 2 passing students.

**Syntax & Code Example:**

```sql
CREATE TABLE scores (student TEXT, score INTEGER);
INSERT INTO scores VALUES ('Asha', 92), ('Dev', 65), ('Meera', 80), ('Ravi', 79);
SELECT student, score
FROM scores
WHERE score >= 80;
```

* Line 4: Reads rows from `scores`.
* Line 5: Keeps rows where `score >= 80` (inclusive of 80).

**Common Mistake — Referencing a `SELECT` alias inside `WHERE` (or assuming `WHERE` runs after `SELECT`):** Because `WHERE` executes logically before `SELECT`, portable SQL repeats the expression in `WHERE` (or uses a CTE/subquery).

```sql
-- Avoid:
SELECT price * qty AS total FROM items WHERE total > 500; -- Fails in standard SQL!
-- Use:
SELECT price * qty AS total FROM items WHERE price * qty > 500;
```

**Quick Check (Active Recall):**

1. In the `scores` example, why is `'Meera'` (`80`) included? — (A) Because `>=` is inclusive of 80 | (B) Because `WHERE` ignores 80 | (C) Because strings come first | (D) Because `scores` has 4 rows\
   *Answer:* **A** — `>=` matches values greater than OR equal to `80`.
2. Which clause executes first logically: `SELECT` or `WHERE`? — (A) `SELECT` | (B) `WHERE` | (C) They never run together | (D) `ORDER BY`\
   *Answer:* **B** — SQL filters rows in `WHERE` before projecting output columns in `SELECT`.

**Graduated Coding Practice:**

* **\[Easy\] Budget Laptop Filter:** Create `laptops(model TEXT, price INTEGER)`, insert `('Air', 950)`, `('Pro', 1600)`, `('Lite', 600)`, and return models with `price <= 1000`. *(Input: 3 laptops. Output: `Air` and `Lite`. Constraints: Use `WHERE price <= 1000`.)*
  * Sample 1: Input `950, 1600, 600` -> Output `Air / Lite`
  * Sample 2: Input `Boundary 1000` -> Output `Included`
  * *Hints:* `SELECT model FROM laptops WHERE price <= 1000;`

  ```sql
  
  ```

CREATE TABLE laptops (model TEXT, price INTEGER); INSERT INTO laptops VALUES ('Air', 950), ('Pro', 1600), ('Lite', 600); SELECT model FROM laptops WHERE price <= 1000;

````
- **[Medium] Exclude Cancelled Orders:** Create `orders(id INTEGER, status TEXT, total INTEGER)`, insert `(1, 'paid', 100)`, `(2, 'cancelled', 50)`, `(3, 'shipped', 200)`, and return `id, total` for all orders whose status is NOT `'cancelled'`. *(Input: 3 orders. Output: Orders 1 and 3. Constraints: Use `<>` or `!=`.)*
- Sample 1: Input `paid, cancelled, shipped` -> Output `1|100 / 3|200`
- Sample 2: Input `Count` -> Output `2 rows`
- *Hints:* `WHERE status <> 'cancelled'`.
```sql
CREATE TABLE orders (id INTEGER, status TEXT, total INTEGER);
INSERT INTO orders VALUES (1, 'paid', 100), (2, 'cancelled', 50), (3, 'shipped', 200);
SELECT id, total FROM orders WHERE status <> 'cancelled';
````

* **\[Hard\] Filter on Computed Line Total:** Create `sales(item TEXT, price INTEGER, qty INTEGER)`, insert `('Desk', 200, 2)`, `('Pen', 5, 10)`, `('Chair', 150, 4)`. Return `item` and `price * qty AS total` only where `price * qty >= 400`. *(Input: 3 sales. Output: `Desk | 400` and `Chair | 600`. Constraints: Use `price * qty >= 400` in `WHERE`.)*
  * Sample 1: Input `400, 50, 600` -> Output `Desk|400 / Chair|600`
  * Sample 2: Input `Boundary 400` -> Output `Desk is included`
  * *Hints:* `WHERE price * qty >= 400`.

  ```sql
  
  ```

CREATE TABLE sales (item TEXT, price INTEGER, qty INTEGER); INSERT INTO sales VALUES ('Desk', 200, 2), ('Pen', 5, 10), ('Chair', 150, 4); SELECT item, price \* qty AS total FROM sales WHERE price \* qty >= 400;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the invalid assignment-style comparison operator for strict standard SQL.
```sql
SELECT * FROM users WHERE role === 'admin';
````

*Fix & Explanation:* SQL uses a single `=` for equality comparison, not `===`.

### SQL-3.3: Boolean Logic (AND, OR, NOT) & Operator Precedence

**Difficulty:** Easy–Medium | **Duration:** 16 min | **Objective:** Combine multiple conditions with `AND`, `OR`, `NOT`, and explicit parentheses to avoid precedence bugs.

**Why It Matters:** Just like multiplication binds tighter than addition (`2 + 3 * 4`), `AND` binds tighter than `OR` in SQL—so forgetting parentheses around an `OR` group silently changes who matches your filter. *Real-world use:* Access-control queries (`is_active = 1 AND (role = 'admin' OR role = 'editor')`) can suffer serious security leaks if parentheses are omitted.

**Core Concept:** SQL boolean precedence is `NOT` (highest) -> `AND` -> `OR` (lowest). Writing `WHERE active = 1 AND role = 'admin' OR role = 'editor'` actually means `(active = 1 AND role = 'admin') OR (role = 'editor')`, which accidentally lets **inactive** editors through! Always wrap `OR` groups in parentheses.

**Visual Trace Spec (`boolean-tree-trace`):**

* Step 1 — **Inner OR Group**: `(dept = 'Eng' OR dept = 'Data')` evaluates first because of parentheses.
* Step 2 — **Outer AND**: Combines with `active = 1` so inactive staff are always excluded.
* Step 3 — **Output**: Only active Eng/Data employees pass.

**Syntax & Code Example:**

```sql
CREATE TABLE staff (name TEXT, dept TEXT, active INTEGER);
INSERT INTO staff VALUES ('Asha', 'Eng', 1), ('Dev', 'Data', 0), ('Kiran', 'Data', 1), ('Sam', 'Sales', 1);
SELECT name, dept
FROM staff
WHERE active = 1 AND (dept = 'Eng' OR dept = 'Data');
```

* Line 5: Parentheses force `OR` to evaluate before `AND`, excluding inactive `Dev`.

**Common Mistake — Omitting parentheses when mixing `AND` and `OR`:** `AND` has higher precedence than `OR`, so `A AND B OR C` parses as `(A AND B) OR C`.

```sql
-- Avoid:
SELECT * FROM staff WHERE active = 1 AND dept = 'Eng' OR dept = 'Data';
-- Accidentally includes inactive Data staff!
-- Use:
SELECT * FROM staff WHERE active = 1 AND (dept = 'Eng' OR dept = 'Data');
```

**Quick Check (Active Recall):**

1. In the `staff` example, if you removed the parentheses around `(dept = 'Eng' OR dept = 'Data')`, which extra row would wrongly appear? — (A) Asha | (B) Dev | (C) Kiran | (D) Sam\
   *Answer:* **B** — `Dev` has `dept = 'Data'` and `active = 0`; without parentheses, `OR dept = 'Data'` matches Dev anyway.
2. Which boolean operator has the highest precedence in SQL? — (A) OR | (B) AND | (C) NOT | (D) All are equal\
   *Answer:* **C** — SQL evaluates `NOT` first, then `AND`, then `OR`.

**Graduated Coding Practice:**

* **\[Easy\] In-Stock Affordable Books:** Create `books(title TEXT, price INTEGER, in_stock INTEGER)`, insert `('SQL', 30, 1)`, `('C', 25, 0)`, `('Python', 45, 1)`, `('DSA', 20, 1)`, and select titles where `in_stock = 1 AND price <= 30`. *(Input: 4 books. Output: `SQL` and `DSA`. Constraints: Use `AND`.)*
  * Sample 1: Input `4 books` -> Output `SQL / DSA`
  * Sample 2: Input `Out-of-stock C excluded` -> Output `2 rows`
  * *Hints:* `WHERE in_stock = 1 AND price <= 30`.

  ```sql
  
  ```

CREATE TABLE books (title TEXT, price INTEGER, in_stock INTEGER); INSERT INTO books VALUES ('SQL', 30, 1), ('C', 25, 0), ('Python', 45, 1), ('DSA', 20, 1); SELECT title FROM books WHERE in_stock = 1 AND price <= 30;

````
- **[Medium] Secure Admin/Moderator Gate:** Create `users(name TEXT, role TEXT, verified INTEGER)`, insert `('A', 'admin', 1)`, `('B', 'mod', 0)`, `('C', 'mod', 1)`, `('D', 'user', 1)`. Select names of users who are `verified = 1` AND have role `'admin'` OR `'mod'`. *(Input: 4 users. Output: `A` and `C`. Constraints: Use parentheses around the `OR` clause.)*
- Sample 1: Input `4 users` -> Output `A / C`
- Sample 2: Input `Unverified mod B excluded` -> Output `2 rows`
- *Hints:* `WHERE verified = 1 AND (role = 'admin' OR role = 'mod')`.
```sql
CREATE TABLE users (name TEXT, role TEXT, verified INTEGER);
INSERT INTO users VALUES ('A', 'admin', 1), ('B', 'mod', 0), ('C', 'mod', 1), ('D', 'user', 1);
SELECT name FROM users WHERE verified = 1 AND (role = 'admin' OR role = 'mod');
````

* **\[Hard\] De Morgan's Exclusion Filter:** Create `alerts(id INTEGER, severity TEXT, muted INTEGER)`, insert `(1, 'low', 0)`, `(2, 'high', 1)`, `(3, 'high', 0)`, `(4, 'critical', 0)`. Select `id` for alerts that are NOT muted AND NOT `'low'` severity. *(Input: 4 alerts. Output: `3` and `4`. Constraints: Use `NOT` cleanly.)*
  * Sample 1: Input `4 alerts` -> Output `3 / 4`
  * Sample 2: Input `Count` -> Output `2 rows`
  * *Hints:* `WHERE NOT (muted = 1 OR severity = 'low')` or `WHERE muted = 0 AND severity <> 'low'`.

  ```sql
  
  ```

CREATE TABLE alerts (id INTEGER, severity TEXT, muted INTEGER); INSERT INTO alerts VALUES (1, 'low', 0), (2, 'high', 1), (3, 'high', 0), (4, 'critical', 0); SELECT id FROM alerts WHERE NOT (muted = 1 OR severity = 'low');

````
**Debugging Drill (Spot & Fix the Bug):** Fix the precedence bug so inactive `'vip'` customers are NOT included.
```sql
SELECT * FROM customers WHERE active = 1 AND tier = 'gold' OR tier = 'vip';
````

*Fix & Explanation:* Parentheses ensure `active = 1` applies to both `'gold'` and `'vip'`.

### SQL-3.4: Range & Set Membership (BETWEEN, IN, NOT IN)

**Difficulty:** Easy–Medium | **Duration:** 16 min | **Objective:** Write concise, readable range and list filters using `BETWEEN`, `IN`, and `NOT IN` while avoiding the `NOT IN (NULL)` trap.

**Why It Matters:** Instead of writing `city = 'Chennai' OR city = 'Madurai' OR city = 'Coimbatore'`, `IN (...)` hands SQL a clean checklist of accepted values. *Real-world use:* Filtering orders within a calendar quarter (`BETWEEN`) or matching products belonging to selected categories (`IN`).

**Core Concept:** `x BETWEEN a AND b` is shorthand for `x >= a AND x <= b` (**inclusive** of both endpoints!). `x IN (v1, v2, v3)` tests set membership cleanly. Warning: **`NOT IN` with a `NULL` inside the list always returns 0 rows** because `x != NULL` evaluates to UNKNOWN for every row.

**Visual Trace Spec (`set-range-filter`):**

* Step 1 — **BETWEEN Check**: `price BETWEEN 50 AND 100` matches `50`, `75`, and `100` (both ends included).
* Step 2 — **IN Membership**: `status IN ('paid', 'shipped')` matches rows in the 2-element set.
* Step 3 — **Result**: Returns rows satisfying both filters.

**Syntax & Code Example:**

```sql
CREATE TABLE orders (id INTEGER, status TEXT, total INTEGER);
INSERT INTO orders VALUES (1, 'paid', 50), (2, 'pending', 75), (3, 'shipped', 100), (4, 'paid', 150);
SELECT id, status, total
FROM orders
WHERE status IN ('paid', 'shipped')
  AND total BETWEEN 50 AND 100;
```

* Line 5: Matches rows whose `status` is either `'paid'` or `'shipped'`.
* Line 6: Matches `total` from `50` through `100` inclusive (both orders 1 and 3 match).

**Common Mistake — Passing `NULL` into `NOT IN (...)`:** `status NOT IN ('cancelled', NULL)` expands to `status <> 'cancelled' AND status <> NULL`, which is never TRUE.

```sql
-- Avoid:
SELECT * FROM orders WHERE status NOT IN ('cancelled', NULL); -- Returns 0 rows!
-- Use:
SELECT * FROM orders WHERE status NOT IN ('cancelled');
```

**Quick Check (Active Recall):**

1. Is `score BETWEEN 70 AND 90` inclusive of 70 and 90? — (A) Only 70 | (B) Only 90 | (C) Yes, inclusive of both 70 and 90 | (D) Neither\
   *Answer:* **C** — `BETWEEN a AND b` always includes both endpoints `a` and `b`.
2. What does `WHERE id NOT IN (1, 2, NULL)` return? — (A) All rows except 1 and 2 | (B) 0 rows | (C) Only NULL rows | (D) A syntax error\
   *Answer:* **B** — Comparing any value against `NULL` yields UNKNOWN, making the entire `NOT IN` condition fail for every row.

**Graduated Coding Practice:**

* **\[Easy\] Select Target Cities with IN:** Create `branches(id INTEGER, city TEXT)`, insert `(1, 'Chennai')`, `(2, 'Delhi')`, `(3, 'Coimbatore')`, `(4, 'Mumbai')`, and return `id, city` for branches in `'Chennai'` or `'Coimbatore'` using `IN`. *(Input: 4 branches. Output: Branches 1 and 3. Constraints: Use `IN (...)`.)*
  * Sample 1: Input `4 cities` -> Output `1|Chennai / 3|Coimbatore`
  * Sample 2: Input `Count` -> Output `2 rows`
  * *Hints:* `WHERE city IN ('Chennai', 'Coimbatore')`.

  ```sql
  
  ```

CREATE TABLE branches (id INTEGER, city TEXT); INSERT INTO branches VALUES (1, 'Chennai'), (2, 'Delhi'), (3, 'Coimbatore'), (4, 'Mumbai'); SELECT id, city FROM branches WHERE city IN ('Chennai', 'Coimbatore');

````
- **[Medium] Q1 ISO Date Range:** Create `sales(id INTEGER, sale_date TEXT, amount INTEGER)`, insert `(1, '2026-01-01', 100)`, `(2, '2026-03-31', 200)`, `(3, '2026-04-01', 300)`. Return `id, amount` for Q1 2026 (`'2026-01-01'` to `'2026-03-31'`) using `BETWEEN`. *(Input: 3 sales. Output: Sales 1 and 2. Constraints: Use `BETWEEN '2026-01-01' AND '2026-03-31'`.)*
- Sample 1: Input `Jan 1, Mar 31, Apr 1` -> Output `1|100 / 2|200`
- Sample 2: Input `Endpoints included` -> Output `2 rows`
- *Hints:* ISO-8601 strings work seamlessly with `BETWEEN`.
```sql
CREATE TABLE sales (id INTEGER, sale_date TEXT, amount INTEGER);
INSERT INTO sales VALUES (1, '2026-01-01', 100), (2, '2026-03-31', 200), (3, '2026-04-01', 300);
SELECT id, amount FROM sales WHERE sale_date BETWEEN '2026-01-01' AND '2026-03-31';
````

* **\[Hard\] Combine NOT IN and BETWEEN:** Create `products(name TEXT, category TEXT, price INTEGER)`, insert `('A', 'Toy', 25)`, `('B', 'Book', 30)`, `('C', 'Game', 40)`, `('D', 'Book', 80)`. Select `name` where `category NOT IN ('Toy')` AND `price BETWEEN 20 AND 50`. *(Input: 4 products. Output: `B` and `C`. Constraints: Use both `NOT IN` and `BETWEEN`.)*
  * Sample 1: Input `4 products` -> Output `B / C`
  * Sample 2: Input `Toy and 80 excluded` -> Output `2 rows`
  * *Hints:* `WHERE category NOT IN ('Toy') AND price BETWEEN 20 AND 50`.

  ```sql
  
  ```

CREATE TABLE products (name TEXT, category TEXT, price INTEGER); INSERT INTO products VALUES ('A', 'Toy', 25), ('B', 'Book', 30), ('C', 'Game', 40), ('D', 'Book', 80); SELECT name FROM products WHERE category NOT IN ('Toy') AND price BETWEEN 20 AND 50;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the reversed `BETWEEN` bounds that currently return 0 rows.
```sql
SELECT * FROM scores WHERE score BETWEEN 100 AND 80;
````

*Fix & Explanation:* `BETWEEN low AND high` requires the smaller value first; `BETWEEN 100 AND 80` means `>= 100 AND <= 80`, which is impossible.

### SQL-3.5: Pattern Matching (LIKE, Wildcards % / \_, GLOB)

**Difficulty:** Easy–Medium | **Duration:** 16 min | **Objective:** Search text patterns with `LIKE` (`%` and `_` wildcards), escape literal wildcards, and use case-sensitive `GLOB`.

**Why It Matters:** `LIKE` is your database's search bar: `%` stands for 'any number of characters' (like `*` in file search) and `_` stands for 'exactly one character'. *Real-world use:* Autocomplete search boxes, filtering company email domains (`%@acme.com`), and validating SKU prefixes (`SKU-____`).

**Core Concept:** `LIKE` matches text patterns using `%` (zero or more characters) and `_` (exactly one character). In SQLite, `LIKE` is **case-insensitive for ASCII characters** (`'sql' LIKE 'SQL'` is TRUE). If you need **case-sensitive** Unix-style pattern matching (`*` and `?`), SQLite provides `GLOB`. To search for a literal `%` or `_`, add `ESCAPE '\'`.

**Visual Trace Spec (`pattern-match-trace`):**

* Step 1 — **Prefix Match**: `'SQL%'` matches `'SQL Basics'` and `'sql-101'` (case-insensitive).
* Step 2 — **Fixed Width**: `'CS___'` matches `'CS101'` (5 chars) but rejects `'CS10'` (4 chars).
* Step 3 — **Case-Sensitive GLOB**: `GLOB 'SQL*'` matches `'SQL Basics'` and rejects `'sql-101'`.

**Syntax & Code Example:**

```sql
CREATE TABLE emails (addr TEXT);
INSERT INTO emails VALUES ('asha@uni.edu'), ('dev@corp.com'), ('kiran@UNI.EDU');
SELECT addr FROM emails WHERE addr LIKE '%@uni.edu';
```

* Line 3: `LIKE '%@uni.edu'` matches both `'asha@uni.edu'` and `'kiran@UNI.EDU'` because ASCII `LIKE` is case-insensitive in SQLite.

**Common Mistake — Forgetting that leading `%` (`LIKE '%term%'`) prevents standard B-tree index usage:** A B-tree index is sorted from the start of the string; a leading `%` forces the engine to inspect every row.

```sql
-- Avoid:
SELECT * FROM users WHERE email LIKE '%@gmail.com'; -- Full table scan on huge tables
-- Use:
SELECT * FROM users WHERE email LIKE 'asha%'; -- Prefix match can use an index (with NOCASE)
```

**Quick Check (Active Recall):**

1. Which pattern matches any 4-character string starting with `'A'`? — (A) 'A%' | (B) 'A__\_' | (C) 'A___\_' | (D) '%A'\
   *Answer:* **B** — `'A'` followed by three `_` wildcards matches exactly 4 characters.
2. How does `GLOB` differ from `LIKE` in SQLite? — (A) GLOB is case-sensitive and uses `*` and `?` | (B) GLOB only works on integers | (C) GLOB ignores wildcards | (D) They are identical\
   *Answer:* **A** — `GLOB` uses Unix shell wildcards (`*`, `?`) and is strictly case-sensitive.

**Graduated Coding Practice:**

* **\[Easy\] Find .edu Emails:** Create `contacts(email TEXT)`, insert `'a@mit.edu'`, `'b@gmail.com'`, `'c@iit.edu'`, and return emails ending in `'.edu'` using `LIKE`. *(Input: 3 emails. Output: `a@mit.edu` and `c@iit.edu`. Constraints: Use `LIKE '%.edu'`.)*
  * Sample 1: Input `3 emails` -> Output `a@mit.edu / c@iit.edu`
  * Sample 2: Input `Count` -> Output `2 rows`
  * *Hints:* `WHERE email LIKE '%.edu'`.

  ```sql
  
  ```

CREATE TABLE contacts (email TEXT); INSERT INTO contacts VALUES ('a@mit.edu'), ('b@gmail.com'), ('c@iit.edu'); SELECT email FROM contacts WHERE email LIKE '%.edu';

````
- **[Medium] Fixed-Length Course Codes:** Create `courses(code TEXT)`, insert `'CS101'`, `'CS10'`, `'CS202'`, `'MATH101'`. Return codes starting with `'CS'` followed by exactly 3 characters using `LIKE`. *(Input: 4 codes. Output: `CS101` and `CS202`. Constraints: Use `_` wildcards.)*
- Sample 1: Input `4 codes` -> Output `CS101 / CS202`
- Sample 2: Input `CS10 excluded` -> Output `2 rows`
- *Hints:* `WHERE code LIKE 'CS___'`.
```sql
CREATE TABLE courses (code TEXT);
INSERT INTO courses VALUES ('CS101'), ('CS10'), ('CS202'), ('MATH101');
SELECT code FROM courses WHERE code LIKE 'CS___';
````

* **\[Hard\] Escape Literal Percent Sign:** Create `promos(label TEXT)`, insert `'20% Off'`, `'200 Bonus'`, `'50% Off'`. Return labels containing a literal `%` character using `LIKE '%\%%' ESCAPE '\'`. *(Input: 3 labels. Output: `20% Off` and `50% Off`. Constraints: Must exclude `'200 Bonus'`.)*
  * Sample 1: Input `3 labels` -> Output `20% Off / 50% Off`
  * Sample 2: Input `200 Bonus excluded` -> Output `2 rows`
  * *Hints:* Use `LIKE '%\%%' ESCAPE '\'`.

  ```sql
  
  ```

CREATE TABLE promos (label TEXT); INSERT INTO promos VALUES ('20% Off'), ('200 Bonus'), ('50% Off'); SELECT label FROM promos WHERE label LIKE '%%%' ESCAPE '';

````
**Debugging Drill (Spot & Fix the Bug):** Fix the operator so the wildcard `%` is actually interpreted as a pattern.
```sql
SELECT * FROM books WHERE title = 'SQL%';
````

*Fix & Explanation:* `=` looks for the literal string `'SQL%'`; use `LIKE` to enable `%` and `_` wildcards.

### SQL-3.6: NULL Semantics & Three-Valued Logic (IS NULL, COALESCE, IFNULL)

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Handle missing data accurately using three-valued logic, `IS NULL`, `IS NOT NULL`, and `COALESCE`.

**Why It Matters:** `NULL` is not zero and not an empty string—it is a blank sticky note that says 'we don't know yet.' Asking if two unknown sticky notes are equal gives 'unknown', not 'yes'! *Real-world use:* Optional phone numbers, unshipped order dates, and fallback display names (`COALESCE(nickname, first_name, 'Guest')`) appear in almost every real database.

**Core Concept:** SQL uses **Three-Valued Logic (3VL)**: `TRUE`, `FALSE`, and `UNKNOWN`. Any arithmetic or comparison with `NULL` (`NULL = NULL`, `10 + NULL`, `x != NULL`) produces `NULL` (`UNKNOWN`). `WHERE` only keeps `TRUE` rows, dropping both `FALSE` and `UNKNOWN`. Use `IS NULL` / `IS NOT NULL` to test for missing values, and `COALESCE(a, b, fallback)` (standard SQL) or `IFNULL(a, fallback)` to substitute defaults.

**Visual Trace Spec (`null-3vl-trace`):**

* Step 1 — **Inspect Row**: Row `(2, 'Dev', NULL)` has `nickname = NULL`.
* Step 2 — **Apply COALESCE**: `COALESCE(nickname, first_name, 'Guest')` skips `NULL` and picks `'Dev'`.
* Step 3 — **Arithmetic Guard**: `price + COALESCE(shipping, 0)` avoids turning the entire sum into `NULL`.

**Syntax & Code Example:**

```sql
CREATE TABLE profiles (id INTEGER, first_name TEXT, nickname TEXT, bonus INTEGER);
INSERT INTO profiles VALUES (1, 'Asha', 'Ash', 500), (2, 'Dev', NULL, NULL);
SELECT first_name,
       COALESCE(nickname, first_name) AS display_name,
       1000 + COALESCE(bonus, 0) AS total_pay
FROM profiles;
```

* Line 4: Falls back to `first_name` whenever `nickname` is `NULL`.
* Line 5: Replaces `NULL` bonus with `0` before adding `1000`, preventing a `NULL` total.

**Common Mistake — Adding a nullable column directly without `COALESCE`:** `NULL` propagates through arithmetic (`1000 + NULL` = `NULL`); wrap nullable numeric columns in `COALESCE(col, 0)`.

```sql
-- Avoid:
SELECT base_pay + bonus AS total FROM profiles;
-- If bonus is NULL, total becomes NULL instead of base_pay!
-- Use:
SELECT base_pay + COALESCE(bonus, 0) AS total FROM profiles;
```

**Quick Check (Active Recall):**

1. What does `SELECT 100 + NULL;` evaluate to? — (A) 100 | (B) 0 | (C) NULL | (D) An error\
   *Answer:* **C** — Any arithmetic with `NULL` yields `NULL`.
2. What does `COALESCE(NULL, NULL, 'Guest', 'Admin')` return? — (A) NULL | (B) 'Guest' | (C) 'Admin' | (D) 0\
   *Answer:* **B** — `COALESCE` returns the very first non-NULL value from left to right.

**Graduated Coding Practice:**

* **\[Easy\] Find Unshipped Orders:** Create `shipments(id INTEGER, shipped_on TEXT)`, insert `(1, '2026-05-01')`, `(2, NULL)`, `(3, NULL)`, and select `id` for all unshipped orders. *(Input: 3 shipments. Output: `2` and `3`. Constraints: Use `IS NULL`.)*
  * Sample 1: Input `3 shipments` -> Output `2 / 3`
  * Sample 2: Input `Count` -> Output `2 rows`
  * *Hints:* `WHERE shipped_on IS NULL`.

  ```sql
  
  ```

CREATE TABLE shipments (id INTEGER, shipped_on TEXT); INSERT INTO shipments VALUES (1, '2026-05-01'), (2, NULL), (3, NULL); SELECT id FROM shipments WHERE shipped_on IS NULL;

````
- **[Medium] Fallback Contact Method:** Create `leads(name TEXT, phone TEXT, email TEXT)`, insert `('Asha', '999-111', 'a@x.com')`, `('Dev', NULL, 'd@x.com')`, `('Sam', NULL, NULL)`. Return `name` and `COALESCE(phone, email, 'No Contact') AS contact`. *(Input: 3 leads. Output: `Asha|999-111`, `Dev|d@x.com`, `Sam|No Contact`. Constraints: Use 3-argument `COALESCE`.)*
- Sample 1: Input `3 leads` -> Output `Asha|999-111 / Dev|d@x.com / Sam|No Contact`
- Sample 2: Input `Fallback order` -> Output `phone -> email -> literal`
- *Hints:* `COALESCE(phone, email, 'No Contact')`.
```sql
CREATE TABLE leads (name TEXT, phone TEXT, email TEXT);
INSERT INTO leads VALUES ('Asha', '999-111', 'a@x.com'), ('Dev', NULL, 'd@x.com'), ('Sam', NULL, NULL);
SELECT name, COALESCE(phone, email, 'No Contact') AS contact FROM leads;
````

* **\[Hard\] Safe Invoice Total with Nullable Tax and Discount:** Create `bills(id INTEGER, subtotal INTEGER, tax INTEGER, discount INTEGER)`, insert `(1, 100, 10, NULL)` and `(2, 200, NULL, 25)`. Return `id` and `subtotal + COALESCE(tax, 0) - COALESCE(discount, 0) AS final_total`. *(Input: 2 bills with NULLs. Output: `1 | 110` and `2 | 175`. Constraints: Handle both nullable columns safely.)*
  * Sample 1: Input `100+10-0, 200+0-25` -> Output `1|110 / 2|175`
  * Sample 2: Input `Zero NULL outputs` -> Output `Both integers`
  * *Hints:* Wrap both `tax` and `discount` in `COALESCE(..., 0)`.

  ```sql
  
  ```

CREATE TABLE bills (id INTEGER, subtotal INTEGER, tax INTEGER, discount INTEGER); INSERT INTO bills VALUES (1, 100, 10, NULL), (2, 200, NULL, 25); SELECT id, subtotal + COALESCE(tax, 0) - COALESCE(discount, 0) AS final_total FROM bills;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the query so it actually returns users who have NOT verified their email.
```sql
SELECT id FROM users WHERE verified_at = NULL;
````

*Fix & Explanation:* Use `IS NULL` to match `NULL` values; `= NULL` always evaluates to UNKNOWN.

### SQL-3.7: Deduplication, Sorting & Pagination (DISTINCT, ORDER BY, LIMIT / OFFSET)

**Difficulty:** Easy–Medium | **Duration:** 19 min | **Objective:** Eliminate duplicate rows with `DISTINCT`, sort deterministically with multi-column `ORDER BY`, and paginate with `LIMIT` / `OFFSET`.

**Why It Matters:** `ORDER BY` arranges search results from highest rated to lowest, and `LIMIT 10 OFFSET 20` flips directly to Page 3 of those results. *Real-world use:* Leaderboards, e-commerce pagination, 'Top 5 Best Sellers' widgets, and dropdown menus populated with `SELECT DISTINCT category`.

**Core Concept:** Without `ORDER BY`, SQL makes **no guarantee** about row order. Use `ORDER BY col1 DESC, col2 ASC`—always add a unique tie-breaker (like `id ASC`) when paginating so rows never jump between pages! `SELECT DISTINCT` removes duplicate output rows across all selected columns. `LIMIT n OFFSET k` skips `k` rows and returns at most `n` rows.

**Visual Trace Spec (`sort-paginate-trace`):**

* Step 1 — **Sort**: `ORDER BY score DESC, id ASC` ranks top scores with deterministic tie-breaking.
* Step 2 — **Offset**: `OFFSET 2` skips the first 2 rows (Page 1).
* Step 3 — **Limit**: `LIMIT 2` emits rows 3 and 4 (Page 2).

**Syntax & Code Example:**

```sql
CREATE TABLE players (id INTEGER PRIMARY KEY, name TEXT, score INTEGER);
INSERT INTO players VALUES (1, 'Asha', 95), (2, 'Dev', 95), (3, 'Kiran', 88), (4, 'Meera', 82);
SELECT id, name, score
FROM players
ORDER BY score DESC, id ASC
LIMIT 2 OFFSET 1;
```

* Line 5: Sorts highest score first, breaking the 95-point tie deterministically by `id ASC`.
* Line 6: Skips 1 row (`Asha`) and returns the next 2 rows (`Dev`, `Kiran`).

**Common Mistake — Using `LIMIT` / `OFFSET` without `ORDER BY`:** Tables are unordered sets; pagination is only meaningful on a deterministically sorted result.

```sql
-- Avoid:
SELECT * FROM products LIMIT 10 OFFSET 10;
-- Arbitrary order; rows can repeat or vanish across pages!
-- Use:
SELECT * FROM products ORDER BY created_at DESC, id ASC LIMIT 10 OFFSET 10;
```

**Quick Check (Active Recall):**

1. In the `players` example, which two players are returned by `LIMIT 2 OFFSET 1`? — (A) Asha and Dev | (B) Dev and Kiran | (C) Kiran and Meera | (D) Asha and Kiran\
   *Answer:* **B** — Sorted order is Asha(1), Dev(2), Kiran(3), Meera(4). `OFFSET 1` skips Asha, and `LIMIT 2` takes Dev and Kiran.
2. For Page 3 with a page size of 10, what should `LIMIT` and `OFFSET` be? — (A) LIMIT 10 OFFSET 30 | (B) LIMIT 10 OFFSET 20 | (C) LIMIT 3 OFFSET 10 | (D) LIMIT 20 OFFSET 10\
   *Answer:* **B** — Page 1 skips 0, Page 2 skips 10, Page 3 skips `(3 - 1) * 10 = 20`.

**Graduated Coding Practice:**

* **\[Easy\] Unique Categories Dropdown:** Create `items(name TEXT, category TEXT)`, insert `('A', 'Books')`, `('B', 'Tech')`, `('C', 'Books')`, `('D', 'Home')`, and return distinct categories sorted alphabetically. *(Input: 4 items. Output: `Books`, `Home`, `Tech`. Constraints: Use `SELECT DISTINCT` and `ORDER BY`.)*
  * Sample 1: Input `Books, Tech, Books, Home` -> Output `Books / Home / Tech`
  * Sample 2: Input `Count` -> Output `3 rows`
  * *Hints:* `SELECT DISTINCT category FROM items ORDER BY category ASC;`

  ```sql
  
  ```

CREATE TABLE items (name TEXT, category TEXT); INSERT INTO items VALUES ('A', 'Books'), ('B', 'Tech'), ('C', 'Books'), ('D', 'Home'); SELECT DISTINCT category FROM items ORDER BY category ASC;

````
- **[Medium] Top 3 Leaderboard with Tie-Breaker:** Create `scores(id INTEGER PRIMARY KEY, player TEXT, pts INTEGER)`, insert `(1, 'Zara', 90)`, `(2, 'Asha', 90)`, `(3, 'Dev', 98)`, `(4, 'Liam', 85)`. Return the top 3 rows sorted by `pts DESC, player ASC`. *(Input: 4 players. Output: `Dev (98)`, `Asha (90)`, `Zara (90)`. Constraints: Use `ORDER BY pts DESC, player ASC LIMIT 3`.)*
- Sample 1: Input `4 players` -> Output `Dev|98 / Asha|90 / Zara|90`
- Sample 2: Input `Tie broken alphabetically` -> Output `Asha before Zara`
- *Hints:* `ORDER BY pts DESC, player ASC LIMIT 3`.
```sql
CREATE TABLE scores (id INTEGER PRIMARY KEY, player TEXT, pts INTEGER);
INSERT INTO scores VALUES (1, 'Zara', 90), (2, 'Asha', 90), (3, 'Dev', 98), (4, 'Liam', 85);
SELECT player, pts FROM scores ORDER BY pts DESC, player ASC LIMIT 3;
````

* **\[Hard\] Page 2 of Product Catalog:** Create `catalog(id INTEGER PRIMARY KEY, name TEXT, price INTEGER)`, insert 5 products priced `10, 20, 30, 40, 50`. Return Page 2 (page size 2) sorted by `price DESC, id ASC`. *(Input: 5 products. Output: Rows priced `30` and `20`. Constraints: Use `LIMIT 2 OFFSET 2`.)*
  * Sample 1: Input `Page 2 of 50,40,30,20,10` -> Output `3|P3|30 / 2|P2|20`
  * Sample 2: Input `Count` -> Output `2 rows`
  * *Hints:* `ORDER BY price DESC, id ASC LIMIT 2 OFFSET 2`.

  ```sql
  
  ```

CREATE TABLE catalog (id INTEGER PRIMARY KEY, name TEXT, price INTEGER); INSERT INTO catalog VALUES (1, 'P1', 10), (2, 'P2', 20), (3, 'P3', 30), (4, 'P4', 40), (5, 'P5', 50); SELECT id, name, price FROM catalog ORDER BY price DESC, id ASC LIMIT 2 OFFSET 2;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the clause ordering error (`LIMIT` must come after `ORDER BY`).
```sql
SELECT name, price FROM products LIMIT 5 ORDER BY price DESC;
````

*Fix & Explanation:* In SQL syntax, `ORDER BY` always precedes `LIMIT` / `OFFSET`.

### Section 3 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. Which operator concatenates strings in SQLite? — (A) + | (B) || | (C) & | (D) CONCAT_OP *(Ans: **B** — `||` concatenates strings in SQLite and standard SQL.)*
2. Why does `WHERE a = 1 AND b = 2 OR c = 3` often cause bugs? — (A) `OR` binds tighter than `AND` | (B) `AND` binds tighter than `OR`, so it parses as `(a = 1 AND b = 2) OR c = 3` | (C) SQL does not allow `AND` and `OR` together | (D) It ignores `c = 3` *(Ans: **B** — Wrap `OR` conditions in parentheses whenever mixing `AND` and `OR`.)*
3. What does `SELECT 50 + NULL;` return? — (A) 50 | (B) 0 | (C) NULL | (D) Error *(Ans: **C** — `NULL` propagates through arithmetic unless wrapped with `COALESCE`.)*
4. Which `LIKE` pattern matches a 3-letter code starting with `'X'`? — (A) 'X%' | (B) 'X_\_' | (C) 'X__\_' | (D) '%X' *(Ans: **B** — `'X'` plus two `_` characters matches exactly 3 characters.)*
5. Which `LIMIT` / `OFFSET` pair fetches Page 4 when each page shows 15 rows? — (A) LIMIT 15 OFFSET 60 | (B) LIMIT 15 OFFSET 45 | (C) LIMIT 4 OFFSET 15 | (D) LIMIT 15 OFFSET 30 *(Ans: **B** — `OFFSET = (4 - 1) * 15 = 45`.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* BETWEEN 10 AND 20 -> Inclusive range check (>= 10 AND <= 20); COALESCE(a, b, 0) -> Returns first non-NULL value; LIKE 'A_\_' -> Matches 3-character strings starting with A; LIMIT 10 OFFSET 20 -> Fetches Page 3 at 10 rows per page
* *Lego Code-Block Puzzle:* Arrange the clauses of a valid paginated SQL query in the exact syntactic order. (Correct block order: `[0, 1, 2, 3, 4]`)

**Mini-Project — E-Commerce Product Search & Filter Engine:** Implement a realistic catalog search suite supporting keyword search, category filters, price ranges, NULL-safe discount pricing, and deterministic pagination.

* Seed a `products` table with 10+ items including nullable `discount_cents` and varied categories.
* Write a search query combining `LIKE`, `IN`, `BETWEEN`, and `COALESCE(discount_cents, 0)`.
* Sort results deterministically by effective price and `product_id`, returning Page 1 and Page 2 via `LIMIT` / `OFFSET`.

## Section 4: Aggregations, Grouping & Conditional Logic

*Basic Certification Tier · Level 2 — Core · Medium · \~115 mins*

### SQL-4.1: Aggregate Functions (COUNT, SUM, AVG, MIN, MAX)

**Difficulty:** Easy–Medium | **Duration:** 16 min | **Objective:** Summarize rows with `COUNT(*)`, `COUNT(col)`, `COUNT(DISTINCT col)`, `SUM`, `AVG`, `MIN`, and `MAX` while handling `NULL`s accurately.

**Why It Matters:** Aggregates collapse a stack of individual receipts into executive KPIs: total receipts (`COUNT`), total spend (`SUM`), average basket (`AVG`), cheapest (`MIN`), and priciest (`MAX`). *Real-world use:* Dashboards, financial rollups, SLA latency summaries, and inventory totals all rely on SQL aggregate functions.

**Core Concept:** Aggregate functions combine many rows into a single summary value. Crucial `NULL` rule: `COUNT(*)` counts **all rows** including `NULL`s, whereas `COUNT(col)`, `SUM(col)`, `AVG(col)`, `MIN(col)`, and `MAX(col)` **ignore `NULL` values**. Thus `AVG(bonus)` averages only over non-null rows—not the whole table—unless you write `AVG(COALESCE(bonus, 0))`.

**Visual Trace Spec (`aggregate-collapse-trace`):**

* Step 1 — **Input Rows**: `bonuses`: `100`, `200`, `NULL` (3 rows total).
* Step 2 — **COUNT Comparison**: `COUNT(*)` = `3`, `COUNT(bonus)` = `2`.
* Step 3 — **AVG Comparison**: `AVG(bonus)` = `150.0` (divides by 2), while `AVG(COALESCE(bonus, 0))` = `100.0` (divides by 3).

**Syntax & Code Example:**

```sql
CREATE TABLE bonuses (emp TEXT, bonus INTEGER);
INSERT INTO bonuses VALUES ('Asha', 100), ('Dev', 200), ('Sam', NULL);
SELECT COUNT(*) AS total_rows,
       COUNT(bonus) AS non_null_bonuses,
       SUM(bonus) AS total_bonus,
       AVG(bonus) AS avg_among_recipients,
       AVG(COALESCE(bonus, 0)) AS avg_across_all
FROM bonuses;
```

* Line 3: `COUNT(*)` counts all 3 rows including Sam's `NULL`.
* Line 4: `COUNT(bonus)` counts only the 2 non-null bonuses.
* Line 6: `AVG(bonus)` divides 300 by 2 (`150.0`), whereas line 7 divides 300 by 3 (`100.0`).

**Common Mistake — Assuming `AVG(col)` treats `NULL` as `0`:** All SQL aggregates except `COUNT(*)` skip `NULL` values completely.

```sql
-- Avoid:
SELECT AVG(discount) FROM orders; -- Ignores orders with NULL discount, inflating the average!
-- Use:
SELECT AVG(COALESCE(discount, 0)) FROM orders;
```

**Quick Check (Active Recall):**

1. In the `bonuses` example (`100, 200, NULL`), what does `AVG(bonus)` return? — (A) 100.0 | (B) 150.0 | (C) NULL | (D) 300.0\
   *Answer:* **B** — `AVG(bonus)` skips `NULL` and computes `(100 + 200) / 2 = 150.0`.
2. How do you count unique customers who placed orders in `orders(order_id, customer_id)`? — (A) COUNT(\*) | (B) COUNT(customer_id) | (C) COUNT(DISTINCT customer_id) | (D) SUM(customer_id)\
   *Answer:* **C** — `COUNT(DISTINCT customer_id)` counts each distinct non-null customer only once.

**Graduated Coding Practice:**

* **\[Easy\] Exam Score Summary:** Create `exam(score INTEGER)`, insert `70, 85, 95, 90`, and return `COUNT(*) AS n`, `MIN(score) AS low`, `MAX(score) AS high`, and `AVG(score) AS avg_score`. *(Input: 4 scores. Output: `4 | 70 | 95 | 85.0`. Constraints: Use 4 aggregate functions in one `SELECT`.)*
  * Sample 1: Input `70, 85, 95, 90` -> Output `4|70|95|85.0`
  * Sample 2: Input `60, 80, 100` -> Output `3|60|100|80.0`
  * *Hints:* `SELECT COUNT(*) AS n, MIN(score) AS low, MAX(score) AS high, AVG(score) AS avg_score FROM exam;`

  ```sql
  
  ```

CREATE TABLE exam (score INTEGER); INSERT INTO exam VALUES (70), (85), (95), (90); SELECT COUNT(\*) AS n, MIN(score) AS low, MAX(score) AS high, AVG(score) AS avg_score FROM exam;

````
- **[Medium] Distinct Customer Reach:** Create `orders(order_id INTEGER, customer_id INTEGER, amount INTEGER)`, insert `(1, 10, 50)`, `(2, 10, 75)`, `(3, 20, 100)`, `(4, 30, 25)`. Return `COUNT(*) AS total_orders`, `COUNT(DISTINCT customer_id) AS unique_customers`, and `SUM(amount) AS revenue`. *(Input: 4 orders from 3 unique customers. Output: `4 | 3 | 250`. Constraints: Use `COUNT(DISTINCT customer_id)`.)*
- Sample 1: Input `4 orders, 3 customers` -> Output `4|3|250`
- Sample 2: Input `Revenue check` -> Output `250`
- *Hints:* Use `COUNT(DISTINCT customer_id)`.
```sql
CREATE TABLE orders (order_id INTEGER, customer_id INTEGER, amount INTEGER);
INSERT INTO orders VALUES (1, 10, 50), (2, 10, 75), (3, 20, 100), (4, 30, 25);
SELECT COUNT(*) AS total_orders, COUNT(DISTINCT customer_id) AS unique_customers, SUM(amount) AS revenue FROM orders;
````

* **\[Hard\] NULL-Aware Tip Average:** Create `rides(id INTEGER, tip INTEGER)`, insert `(1, 6)`, `(2, NULL)`, `(3, 9)`, `(4, NULL)`. Return `AVG(tip) AS avg_tipped` and `AVG(COALESCE(tip, 0)) AS avg_all_rides`. *(Input: 4 rides (2 with NULL tips). Output: `7.5 | 3.75`. Constraints: Compute both averages in one query.)*
  * Sample 1: Input `6, NULL, 9, NULL` -> Output `7.5|3.75`
  * Sample 2: Input `Denominator difference` -> Output `15/2 vs 15/4`
  * *Hints:* Wrap `tip` with `COALESCE(tip, 0)` for the second column.

  ```sql
  
  ```

CREATE TABLE rides (id INTEGER, tip INTEGER); INSERT INTO rides VALUES (1, 6), (2, NULL), (3, 9), (4, NULL); SELECT AVG(tip) AS avg_tipped, AVG(COALESCE(tip, 0)) AS avg_all_rides FROM rides;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the query so it counts how many rows have a non-null `phone` rather than counting all rows.
```sql
SELECT COUNT(*) AS users_with_phone FROM users;
````

*Fix & Explanation:* `COUNT(*)` counts every row regardless of `NULL`s; `COUNT(phone)` counts only rows where `phone IS NOT NULL`.

### SQL-4.2: Grouping Rows with GROUP BY & Multi-Column Grouping

**Difficulty:** Medium | **Duration:** 17 min | **Objective:** Partition rows into buckets using single- and multi-column `GROUP BY` and compute per-group aggregates.

**Why It Matters:** `GROUP BY department` sorts employee folders into separate trays—one tray per department—and then computes `SUM(salary)` or `COUNT(*)` independently inside each tray. *Real-world use:* Revenue per region, daily active users per country, and order count per customer all use `GROUP BY`.

**Core Concept:** `GROUP BY col1, col2` splits rows into distinct groups sharing the same `(col1, col2)` values, then runs aggregate functions on each group. **Golden Rule of `GROUP BY`**: every non-aggregated column in `SELECT` MUST appear in the `GROUP BY` clause (SQLite permits omitting it, picking an arbitrary row—never rely on that!). `NULL` values are grouped together into their own single bucket.

**Visual Trace Spec (`group-by-buckets`):**

* Step 1 — **Bucket Rows**: Rows split into buckets: `'Books'` (2 rows) and `'Tech'` (2 rows).
* Step 2 — **Aggregate Each Bucket**: `Books` -> SUM 55, COUNT 2; `Tech` -> SUM 350, COUNT 2.
* Step 3 — **Sort Groups**: `ORDER BY total_sales DESC` puts `'Tech'` first.

**Syntax & Code Example:**

```sql
CREATE TABLE sales (category TEXT, amount INTEGER);
INSERT INTO sales VALUES ('Books', 25), ('Tech', 200), ('Books', 30), ('Tech', 150);
SELECT category,
       COUNT(*) AS order_count,
       SUM(amount) AS total_sales
FROM sales
GROUP BY category
ORDER BY total_sales DESC;
```

* Line 7: Groups rows by `category`.
* Line 4: Computes `COUNT(*)` and `SUM(amount)` per group.
* Line 8: Orders grouped output by highest total sales first.

**Common Mistake — Selecting a non-grouped, non-aggregated column alongside `GROUP BY`:** Within a group of multiple rows, an ungrouped column has multiple values—SQL doesn't know which one you mean.

```sql
-- Avoid:
SELECT category, item_name, SUM(amount) FROM sales GROUP BY category;
-- item_name is arbitrary in SQLite and a hard error in PostgreSQL!
-- Use:
SELECT category, SUM(amount) FROM sales GROUP BY category;
```

**Quick Check (Active Recall):**

1. In standard SQL, every column in `SELECT` that is NOT inside an aggregate function must appear in: — (A) `ORDER BY` | (B) `GROUP BY` | (C) `LIMIT` | (D) `WHERE`\
   *Answer:* **B** — Every non-aggregated selected column must be listed in `GROUP BY`.
2. How does `GROUP BY` treat multiple rows where the grouping column is `NULL`? — (A) Drops them | (B) Puts all `NULL`s into one group | (C) Creates a separate group for every `NULL` | (D) Throws an error\
   *Answer:* **B** — In `GROUP BY`, all `NULL` values are collected into a single `NULL` bucket.

**Graduated Coding Practice:**

* **\[Easy\] Employees Per Department:** Create `emp(name TEXT, dept TEXT)`, insert `('A', 'Eng')`, `('B', 'HR')`, `('C', 'Eng')`, `('D', 'Eng')`, and return `dept` and `COUNT(*) AS headcount` ordered by `headcount DESC`. *(Input: 4 employees. Output: `Eng | 3` then `HR | 1`. Constraints: Use `GROUP BY dept`.)*
  * Sample 1: Input `3 Eng, 1 HR` -> Output `Eng|3 / HR|1`
  * Sample 2: Input `Order` -> Output `Descending by headcount`
  * *Hints:* `SELECT dept, COUNT(*) AS headcount FROM emp GROUP BY dept ORDER BY headcount DESC;`

  ```sql
  
  ```

CREATE TABLE emp (name TEXT, dept TEXT); INSERT INTO emp VALUES ('A', 'Eng'), ('B', 'HR'), ('C', 'Eng'), ('D', 'Eng'); SELECT dept, COUNT(\*) AS headcount FROM emp GROUP BY dept ORDER BY headcount DESC;

````
- **[Medium] Multi-Column Region & Year Revenue:** Create `rev(region TEXT, yr INTEGER, amount INTEGER)`, insert `('North', 2025, 100)`, `('North', 2025, 50)`, `('North', 2026, 200)`, `('South', 2026, 120)`. Return `region, yr, SUM(amount) AS total` grouped by `(region, yr)` and ordered by `region, yr`. *(Input: 4 rows. Output: `North|2025|150`, `North|2026|200`, `South|2026|120`. Constraints: Group by both `region` and `yr`.)*
- Sample 1: Input `4 revenue rows` -> Output `North|2025|150 / North|2026|200 / South|2026|120`
- Sample 2: Input `Group count` -> Output `3 groups`
- *Hints:* `GROUP BY region, yr ORDER BY region, yr;`
```sql
CREATE TABLE rev (region TEXT, yr INTEGER, amount INTEGER);
INSERT INTO rev VALUES ('North', 2025, 100), ('North', 2025, 50), ('North', 2026, 200), ('South', 2026, 120);
SELECT region, yr, SUM(amount) AS total FROM rev GROUP BY region, yr ORDER BY region, yr;
````

* **\[Hard\] Per-Customer Min, Max & Total Spend:** Create `tx(cust TEXT, amt INTEGER)`, insert `('Asha', 40)`, `('Asha', 90)`, `('Dev', 120)`, `('Dev', 30)`, `('Dev', 50)`. Return `cust, COUNT(*) AS tx_cnt, MIN(amt) AS min_amt, MAX(amt) AS max_amt, SUM(amt) AS total_amt` ordered by `total_amt DESC`. *(Input: 5 transactions. Output: `Dev|3|30|120|200` and `Asha|2|40|90|130`. Constraints: All 4 aggregates per customer.)*
  * Sample 1: Input `5 transactions` -> Output `Dev|3|30|120|200 / Asha|2|40|90|130`
  * Sample 2: Input `Order` -> Output `Dev first (200 > 130)`
  * *Hints:* Combine `COUNT(*)`, `MIN`, `MAX`, and `SUM` with `GROUP BY cust`.

  ```sql
  
  ```

CREATE TABLE tx (cust TEXT, amt INTEGER); INSERT INTO tx VALUES ('Asha', 40), ('Asha', 90), ('Dev', 120), ('Dev', 30), ('Dev', 50); SELECT cust, COUNT(\*) AS tx_cnt, MIN(amt) AS min_amt, MAX(amt) AS max_amt, SUM(amt) AS total_amt FROM tx GROUP BY cust ORDER BY total_amt DESC;

````
**Debugging Drill (Spot & Fix the Bug):** Fix this query so it strictly obeys the standard SQL `GROUP BY` rule.
```sql
SELECT dept, name, AVG(salary) FROM employees GROUP BY dept;
````

*Fix & Explanation:* Remove ungrouped `name` from `SELECT` (or aggregate it) so every non-aggregated column appears in `GROUP BY`.

### SQL-4.3: Filtering Groups with HAVING vs WHERE Execution Order

**Difficulty:** Medium | **Duration:** 16 min | **Objective:** Distinguish row-level `WHERE` filtering from group-level `HAVING` filtering and combine both in the right execution order.

**Why It Matters:** `WHERE` filters individual ingredients *before* you bake each pie; `HAVING` inspects the finished pies *after* baking and keeps only those weighing over 1 kg. *Real-world use:* Finding customers who spent over \$1,000 this year (`WHERE year = 2026` + `GROUP BY customer_id` + `HAVING SUM(amount) > 1000`), or detecting duplicate emails (`HAVING COUNT(*) > 1`).

**Core Concept:** Logical SQL execution order is: `FROM` -> `WHERE` (filters raw rows) -> `GROUP BY` (forms buckets) -> `HAVING` (filters buckets using aggregates) -> `SELECT` -> `ORDER BY` -> `LIMIT`. You **cannot** put aggregate functions like `SUM()` or `COUNT()` in `WHERE`; put row filters in `WHERE` (so fewer rows enter grouping) and aggregate filters in `HAVING`.

**Visual Trace Spec (`where-vs-having-pipeline`):**

* Step 1 — **WHERE (Row Filter)**: `WHERE status = 'paid'` drops cancelled orders before grouping.
* Step 2 — **GROUP BY**: Groups remaining paid orders by `customer_id`.
* Step 3 — **HAVING (Group Filter)**: `HAVING SUM(amount) >= 200` keeps only high-value customers.

**Syntax & Code Example:**

```sql
CREATE TABLE orders (cust TEXT, status TEXT, amount INTEGER);
INSERT INTO orders VALUES ('Asha', 'paid', 120), ('Asha', 'paid', 100), ('Dev', 'cancelled', 500), ('Dev', 'paid', 80);
SELECT cust, SUM(amount) AS paid_total
FROM orders
WHERE status = 'paid'
GROUP BY cust
HAVING SUM(amount) >= 200;
```

* Line 5: `WHERE` excludes Dev's cancelled \$500 order BEFORE summing.
* Line 6: `GROUP BY cust` sums remaining paid orders per customer.
* Line 7: `HAVING SUM(amount) >= 200` keeps Asha (220) and drops Dev (80).

**Common Mistake — Putting an aggregate function inside `WHERE`:** `WHERE` runs before groups exist, so aggregate functions are illegal in `WHERE`.

```sql
-- Avoid:
SELECT cust, SUM(amount) FROM orders WHERE SUM(amount) > 200 GROUP BY cust; -- Error!
-- Use:
SELECT cust, SUM(amount) FROM orders GROUP BY cust HAVING SUM(amount) > 200;
```

**Quick Check (Active Recall):**

1. In the `orders` example, why is `'Dev'` excluded from the output? — (A) Dev has no orders | (B) `WHERE status = 'paid'` drops Dev's 500 cancelled order, leaving 80 which fails `HAVING >= 200` | (C) `HAVING` runs before `WHERE` | (D) Dev's name starts with D\
   *Answer:* **B** — Row filtering (`WHERE`) removes the cancelled order first, so Dev's paid total is only 80.
2. Which query finds duplicate `email` values in a `users` table? — (A) SELECT email FROM users WHERE COUNT(*) > 1; | (B) SELECT email FROM users GROUP BY email HAVING COUNT(*) > 1; | (C) SELECT DISTINCT email FROM users HAVING COUNT(*) > 1; | (D) SELECT email FROM users ORDER BY COUNT(*) > 1;\
   *Answer:* **B** — Group by `email` and filter groups with `HAVING COUNT(*) > 1`.

**Graduated Coding Practice:**

* **\[Easy\] Find Duplicate Emails:** Create `signups(email TEXT)`, insert `'a@x.com'`, `'b@x.com'`, `'a@x.com'`, `'c@x.com'`, `'b@x.com'`, and return duplicate emails and their counts ordered by `email`. *(Input: 5 rows. Output: `a@x.com | 2` and `b@x.com | 2`. Constraints: Use `GROUP BY email HAVING COUNT(*) > 1`.)*
  * Sample 1: Input `5 signups` -> Output `a@x.com|2 / b@x.com|2`
  * Sample 2: Input `Unique c@x.com excluded` -> Output `2 rows`
  * *Hints:* `GROUP BY email HAVING COUNT(*) > 1 ORDER BY email;`

  ```sql
  
  ```

CREATE TABLE signups (email TEXT); INSERT INTO signups VALUES ('a@x.com'), ('b@x.com'), ('a@x.com'), ('c@x.com'), ('b@x.com'); SELECT email, COUNT(*) AS cnt FROM signups GROUP BY email HAVING COUNT(*) > 1 ORDER BY email;

````
- **[Medium] Popular Courses with High Average Rating:** Create `ratings(course TEXT, stars INTEGER)`, insert `('SQL', 5)`, `('SQL', 5)`, `('Python', 5)`, `('C', 3)`, `('C', 4)`. Return courses with at least 2 reviews AND `AVG(stars) >= 4.0`. *(Input: 5 ratings. Output: `SQL | 2 | 5.0`. Constraints: Combine two conditions in `HAVING`.)*
- Sample 1: Input `5 ratings` -> Output `SQL|2|5.0`
- Sample 2: Input `Python (1 review) & C (avg 3.5) excluded` -> Output `1 row`
- *Hints:* `HAVING COUNT(*) >= 2 AND AVG(stars) >= 4.0`.
```sql
CREATE TABLE ratings (course TEXT, stars INTEGER);
INSERT INTO ratings VALUES ('SQL', 5), ('SQL', 5), ('Python', 5), ('C', 3), ('C', 4);
SELECT course, COUNT(*) AS reviews, AVG(stars) AS avg_stars FROM ratings GROUP BY course HAVING COUNT(*) >= 2 AND AVG(stars) >= 4.0;
````

* **\[Hard\] Combined WHERE + GROUP BY + HAVING:** Create `tx(dept TEXT, yr INTEGER, cost INTEGER)`, insert `('Eng', 2025, 900)`, `('Eng', 2026, 300)`, `('Eng', 2026, 400)`, `('Ops', 2026, 200)`. Find departments whose **2026** total cost exceeds `500`. *(Input: 4 transactions. Output: `Eng | 700`. Constraints: Filter `yr = 2026` in `WHERE`, and `SUM(cost) > 500` in `HAVING`.)*
  * Sample 1: Input `2026 spend > 500` -> Output `Eng|700`
  * Sample 2: Input `2025 row excluded` -> Output `Eng is 700, not 1600`
  * *Hints:* `WHERE yr = 2026 GROUP BY dept HAVING SUM(cost) > 500`.

  ```sql
  
  ```

CREATE TABLE tx (dept TEXT, yr INTEGER, cost INTEGER); INSERT INTO tx VALUES ('Eng', 2025, 900), ('Eng', 2026, 300), ('Eng', 2026, 400), ('Ops', 2026, 200); SELECT dept, SUM(cost) AS cost_2026 FROM tx WHERE yr = 2026 GROUP BY dept HAVING SUM(cost) > 500;

````
**Debugging Drill (Spot & Fix the Bug):** Move the aggregate predicate from `WHERE` to `HAVING`.
```sql
SELECT dept, COUNT(*) FROM staff WHERE COUNT(*) >= 3 GROUP BY dept;
````

*Fix & Explanation:* Aggregate filters like `COUNT(*) >= 3` belong in `HAVING`, after `GROUP BY`.

### SQL-4.4: Conditional Logic with CASE WHEN & Pivot-Style Aggregation

**Difficulty:** Medium | **Duration:** 17 min | **Objective:** Bucket values using `CASE WHEN ... THEN ... ELSE ... END` and build conditional aggregations (`SUM(CASE WHEN ...)`).

**Why It Matters:** `CASE WHEN` is SQL's `if / elif / else` expression—and when you put it inside `SUM(...)`, you can count multiple categories side by side in a single pass like a spreadsheet pivot table. *Real-world use:* Assigning letter grades (`A`/`B`/`C`), bucketing customer tiers (`Bronze`/`Silver`/`Gold`), and building side-by-side status counters (`paid_count`, `refunded_count`).

**Core Concept:** `CASE WHEN cond1 THEN val1 WHEN cond2 THEN val2 ELSE default_val END` evaluates top-to-bottom and returns the first matching branch (or `NULL` if `ELSE` is omitted). Combining `SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END)` lets you pivot row categories into separate KPI columns in a single scan.

**Visual Trace Spec (`case-pivot-trace`):**

* Step 1 — **Evaluate CASE**: Each row maps `status = 'paid'` -> `1` in `paid_cnt` and `0` in `failed_cnt`.
* Step 2 — **Sum Columns**: `SUM(...)` totals each bucket independently in one table scan.
* Step 3 — **Pivot Output**: Produces a single compact KPI row: `paid_cnt=2, failed_cnt=1`.

**Syntax & Code Example:**

```sql
CREATE TABLE payments (id INTEGER, status TEXT, amount INTEGER);
INSERT INTO payments VALUES (1, 'paid', 100), (2, 'failed', 50), (3, 'paid', 200);
SELECT SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END) AS paid_count,
       SUM(CASE WHEN status = 'failed' THEN 1 ELSE 0 END) AS failed_count,
       SUM(CASE WHEN status = 'paid' THEN amount ELSE 0 END) AS paid_revenue
FROM payments;
```

* Line 3: Counts only `'paid'` rows by summing `1` for matches and `0` otherwise.
* Line 4: Counts `'failed'` rows in the same table pass.
* Line 5: Sums revenue strictly for `'paid'` rows.

**Common Mistake — Forgetting `END` or omitting `ELSE` in `CASE WHEN`:** Every `CASE` must terminate with `END`, and omitting `ELSE` silently yields `NULL` for unmatched rows.

```sql
-- Avoid:
SELECT CASE WHEN score >= 50 THEN 'Pass' FROM exam; -- Missing END and ELSE returns NULL!
-- Use:
SELECT CASE WHEN score >= 50 THEN 'Pass' ELSE 'Fail' END AS result FROM exam;
```

**Quick Check (Active Recall):**

1. What does `CASE WHEN x > 10 THEN 'High' END` return when `x = 5`? — (A) 'Low' | (B) 0 | (C) NULL | (D) Error\
   *Answer:* **C** — When no `WHEN` matches and `ELSE` is omitted, `CASE` returns `NULL`.
2. In the `payments` example, what is `paid_revenue`? — (A) 350 | (B) 300 | (C) 200 | (D) 50\
   *Answer:* **B** — Only paid orders (100 + 200 = 300) are summed; the failed order contributes 0.

**Graduated Coding Practice:**

* **\[Easy\] Letter Grade Classifier:** Create `scores(name TEXT, score INTEGER)`, insert `('Asha', 92)`, `('Dev', 78)`, `('Sam', 55)`. Return `name` and `grade` (`>= 90` -> `'A'`, `>= 75` -> `'B'`, else `'C'`). *(Input: 3 students. Output: `Asha|A`, `Dev|B`, `Sam|C`. Constraints: Use `CASE WHEN ... ELSE ... END`.)*
  * Sample 1: Input `92, 78, 55` -> Output `Asha|A / Dev|B / Sam|C`
  * Sample 2: Input `Boundary 90` -> Output `A`
  * *Hints:* `CASE WHEN score >= 90 THEN 'A' WHEN score >= 75 THEN 'B' ELSE 'C' END`.

  ```sql
  
  ```

CREATE TABLE scores (name TEXT, score INTEGER); INSERT INTO scores VALUES ('Asha', 92), ('Dev', 78), ('Sam', 55); SELECT name, CASE WHEN score >= 90 THEN 'A' WHEN score >= 75 THEN 'B' ELSE 'C' END AS grade FROM scores;

````
- **[Medium] Pivot Ticket Counts by Priority:** Create `tickets(dept TEXT, priority TEXT)`, insert `('IT', 'high')`, `('IT', 'low')`, `('IT', 'high')`, `('HR', 'low')`. Return `dept`, `high_cnt`, and `low_cnt` grouped by `dept` ordered by `dept`. *(Input: 4 tickets. Output: `HR|0|1` and `IT|2|1`. Constraints: Use `SUM(CASE WHEN ... THEN 1 ELSE 0 END)`.)*
- Sample 1: Input `4 tickets` -> Output `HR|0|1 / IT|2|1`
- Sample 2: Input `Zero-filled buckets` -> Output `HR has 0 high`
- *Hints:* Group by `dept` and use two `SUM(CASE WHEN ...)` columns.
```sql
CREATE TABLE tickets (dept TEXT, priority TEXT);
INSERT INTO tickets VALUES ('IT', 'high'), ('IT', 'low'), ('IT', 'high'), ('HR', 'low');
SELECT dept,
     SUM(CASE WHEN priority = 'high' THEN 1 ELSE 0 END) AS high_cnt,
     SUM(CASE WHEN priority = 'low' THEN 1 ELSE 0 END) AS low_cnt
FROM tickets
GROUP BY dept
ORDER BY dept;
````

* **\[Hard\] Group By Price Tier:** Create `items(name TEXT, price INTEGER)`, insert `('A', 15)`, `('B', 45)`, `('C', 120)`, `('D', 80)`. Bucket items into `'Budget'` (`< 50`) and `'Premium'` (`>= 50`), and return `tier, COUNT(*) AS cnt, SUM(price) AS total` grouped by `tier` ordered by `tier`. *(Input: 4 items. Output: `Budget|2|60` and `Premium|2|200`. Constraints: Group by the `CASE` expression.)*
  * Sample 1: Input `15, 45, 120, 80` -> Output `Budget|2|60 / Premium|2|200`
  * Sample 2: Input `2 tiers` -> Output `2 rows`
  * *Hints:* Repeat the `CASE` expression in `GROUP BY` or group by alias `tier`.

  ```sql
  
  ```

CREATE TABLE items (name TEXT, price INTEGER); INSERT INTO items VALUES ('A', 15), ('B', 45), ('C', 120), ('D', 80); SELECT CASE WHEN price < 50 THEN 'Budget' ELSE 'Premium' END AS tier, COUNT(\*) AS cnt, SUM(price) AS total FROM items GROUP BY tier ORDER BY tier;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the syntax error in this `CASE` expression.
```sql
SELECT CASE WHEN age >= 18 THEN 'Adult' ELSE 'Minor' AS label FROM people;
````

*Fix & Explanation:* Every `CASE` expression requires a closing `END` keyword before `AS alias`.

### SQL-4.5: String Functions (LENGTH, SUBSTR, TRIM, UPPER, LOWER, REPLACE, INSTR)

**Difficulty:** Easy–Medium | **Duration:** 16 min | **Objective:** Clean, normalize, slice, and transform text columns using SQLite's built-in string functions.

**Why It Matters:** Real-world user input arrives messy—extra spaces, mixed casing, inconsistent dashes. SQL string functions act like an automated text-cleaning assembly line. *Real-world use:* Normalizing emails with `LOWER(TRIM(email))`, extracting domain names after `@` with `SUBSTR` + `INSTR`, and masking phone numbers.

**Core Concept:** SQLite provides essential text functions: `TRIM(s)` removes outer whitespace; `LOWER(s)` / `UPPER(s)` normalize case; `LENGTH(s)` counts characters; `REPLACE(s, old, new)` substitutes substrings; `INSTR(s, sub)` returns the **1-based** position of `sub` (or `0` if absent); and `SUBSTR(s, start, len)` slices using **1-based indexing** (unlike Python's 0-based indexing!).

**Visual Trace Spec (`string-pipeline-trace`):**

* Step 1 — **TRIM & LOWER**: `'  Asha@Uni.EDU '` -> `'asha@uni.edu'`.
* Step 2 — **Locate '@'**: `INSTR('asha@uni.edu', '@')` returns `5`.
* Step 3 — **Extract Domain**: `SUBSTR('asha@uni.edu', 5 + 1)` returns `'uni.edu'`.

**Syntax & Code Example:**

```sql
CREATE TABLE raw_emails (email TEXT);
INSERT INTO raw_emails VALUES ('  Asha@Uni.EDU '), ('Dev@CodeViz.io');
SELECT LOWER(TRIM(email)) AS clean_email,
       SUBSTR(LOWER(TRIM(email)), INSTR(LOWER(TRIM(email)), '@') + 1) AS domain
FROM raw_emails;
```

* Line 3: Trims outer spaces and lowercases the email.
* Line 4: Finds `@` via `INSTR` and slices everything after `@` using `SUBSTR`.

**Common Mistake — Passing `0` as the starting index to `SUBSTR`:** SQL `SUBSTR` is 1-indexed; starting at `0` wastes 1 character of your requested length.

```sql
-- Avoid:
SELECT SUBSTR('CodeViz', 0, 4); -- Returns 'Cod' (only 3 chars!), not 'Code'
-- Use:
SELECT SUBSTR('CodeViz', 1, 4); -- Returns 'Code'
```

**Quick Check (Active Recall):**

1. What does `SELECT SUBSTR('SQLite', 1, 3);` return? — (A) 'QLi' | (B) 'SQL' | (C) 'SQ' | (D) 'ite'\
   *Answer:* **B** — 1-based index `1` starts at `'S'`, and length `3` yields `'SQL'`.
2. What does `INSTR('hello', 'z')` return? — (A) -1 | (B) 0 | (C) NULL | (D) 1\
   *Answer:* **B** — `INSTR` returns `0` when the substring is not found.

**Graduated Coding Practice:**

* **\[Easy\] Normalize Usernames:** Create `raw_users(uname TEXT)`, insert `'  Asha_R  '` and `'  DEV_K '`, and return `LOWER(TRIM(uname)) AS clean_uname` and `LENGTH(TRIM(uname)) AS len`. *(Input: 2 padded usernames. Output: `asha_r | 6` and `dev_k | 5`. Constraints: Use `TRIM`, `LOWER`, and `LENGTH`.)*
  * Sample 1: Input `'  Asha_R  '` -> Output `asha_r|6`
  * Sample 2: Input `'  DEV_K '` -> Output `dev_k|5`
  * *Hints:* `LOWER(TRIM(uname))` and `LENGTH(TRIM(uname))`.

  ```sql
  
  ```

CREATE TABLE raw_users (uname TEXT); INSERT INTO raw_users VALUES ('  Asha_R  '), ('  DEV_K '); SELECT LOWER(TRIM(uname)) AS clean_uname, LENGTH(TRIM(uname)) AS len FROM raw_users;

````
- **[Medium] Standardize Phone Numbers with REPLACE:** Create `phones(num TEXT)`, insert `'987-654-3210'` and `'123 456 7890'`. Strip both hyphens (`'-'`) and spaces (`' '`) using nested `REPLACE` calls. *(Input: 2 formatted phone numbers. Output: `9876543210` and `1234567890`. Constraints: Use nested `REPLACE`.)*
- Sample 1: Input `'987-654-3210'` -> Output `9876543210`
- Sample 2: Input `'123 456 7890'` -> Output `1234567890`
- *Hints:* `REPLACE(REPLACE(num, '-', ''), ' ', '')`.
```sql
CREATE TABLE phones (num TEXT);
INSERT INTO phones VALUES ('987-654-3210'), ('123 456 7890');
SELECT REPLACE(REPLACE(num, '-', ''), ' ', '') AS digits_only FROM phones;
````

* **\[Hard\] Extract Email Username Before @:** Create `accounts(email TEXT)`, insert `'asha@codeviz.io'` and `'kiran@uni.edu'`. Extract the local part before `@` using `SUBSTR` and `INSTR`. *(Input: 2 emails. Output: `asha` and `kiran`. Constraints: Use `SUBSTR(email, 1, INSTR(email, '@') - 1)`.)*
  * Sample 1: Input `'asha@codeviz.io'` -> Output `asha`
  * Sample 2: Input `'kiran@uni.edu'` -> Output `kiran`
  * *Hints:* `SUBSTR(email, 1, INSTR(email, '@') - 1)`.

  ```sql
  
  ```

CREATE TABLE accounts (email TEXT); INSERT INTO accounts VALUES ('asha@codeviz.io'), ('kiran@uni.edu'); SELECT SUBSTR(email, 1, INSTR(email, '@') - 1) AS username FROM accounts;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the 0-based `SUBSTR` bug so it extracts the full 4-letter prefix `'CODE'`.
```sql
SELECT SUBSTR('CODEVIZ', 0, 4) AS prefix;
````

*Fix & Explanation:* SQL `SUBSTR` starts at position `1`, not `0`.

### SQL-4.6: Date & Time Functions in SQLite (DATE, STRFTIME, JULIANDAY)

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Format, extract parts from, add intervals to, and compute day differences between ISO-8601 dates in SQLite.

**Why It Matters:** Dates are one of the trickiest parts of software; SQLite's `DATE`, `STRFTIME`, and `JULIANDAY` give you a calendar calculator right inside SQL so you never have to hand-roll leap years. *Real-world use:* Monthly revenue reports (`STRFTIME('%Y-%m', order_date)`), subscription renewal dates (`DATE(start_date, '+30 days')`), and shipping SLA duration (`JULIANDAY(delivered) - JULIANDAY(ordered)`).

**Core Concept:** SQLite date functions operate seamlessly on ISO-8601 `'YYYY-MM-DD'` strings: `DATE(d, '+7 days')` or `DATE(d, '+1 month')` shifts dates; `STRFTIME('%Y-%m', d)` extracts year-month buckets for `GROUP BY`; and `CAST(JULIANDAY(end_d) - JULIANDAY(start_d) AS INTEGER)` computes the exact number of days between two dates.

**Visual Trace Spec (`date-math-trace`):**

* Step 1 — **Extract Month**: `STRFTIME('%Y-%m', '2026-03-18')` -> `'2026-03'`.
* Step 2 — **Add Interval**: `DATE('2026-03-18', '+14 days')` -> `'2026-04-01'`.
* Step 3 — **Day Diff**: `JULIANDAY('2026-04-01') - JULIANDAY('2026-03-18')` -> `14.0`.

**Syntax & Code Example:**

```sql
CREATE TABLE loans (id INTEGER, borrowed_on TEXT, returned_on TEXT);
INSERT INTO loans VALUES (1, '2026-03-01', '2026-03-10'), (2, '2026-03-15', '2026-04-02');
SELECT id,
       STRFTIME('%Y-%m', borrowed_on) AS borrow_month,
       DATE(borrowed_on, '+14 days') AS due_date,
       CAST(JULIANDAY(returned_on) - JULIANDAY(borrowed_on) AS INTEGER) AS days_held
FROM loans;
```

* Line 4: Extracts `'2026-03'` year-month bucket using `STRFTIME`.
* Line 5: Computes a 14-day due date with `DATE(..., '+14 days')`.
* Line 6: Subtracts Julian days to get exact integer days held (`9` and `18`).

**Common Mistake — Subtracting date strings directly (`'2026-04-02' - '2026-03-15'`):** SQLite coerces `'2026-04-02'` to integer `2026` during `-`; always convert via `JULIANDAY()` before subtracting.

```sql
-- Avoid:
SELECT '2026-04-02' - '2026-03-15'; -- Returns 0 (compares numeric prefix 2026 - 2026)!
-- Use:
SELECT CAST(JULIANDAY('2026-04-02') - JULIANDAY('2026-03-15') AS INTEGER); -- Returns 18
```

**Quick Check (Active Recall):**

1. What does `STRFTIME('%Y-%m', '2026-11-05')` return? — (A) '2026-05' | (B) '2026-11' | (C) '11-2026' | (D) '2026'\
   *Answer:* **B** — `%Y` is the 4-digit year (`2026`) and `%m` is the 2-digit month (`11`).
2. How do you compute the exact number of days between two ISO-8601 dates in SQLite? — (A) end_date - start_date | (B) JULIANDAY(end_date) - JULIANDAY(start_date) | (C) DATE(end_date - start_date) | (D) SUBSTR(end_date, 9) - SUBSTR(start_date, 9)\
   *Answer:* **B** — `JULIANDAY()` handles month lengths and leap years automatically.

**Graduated Coding Practice:**

* **\[Easy\] Monthly Revenue Rollup:** Create `sales(sale_date TEXT, amount INTEGER)`, insert `('2026-01-10', 100)`, `('2026-01-25', 150)`, `('2026-02-05', 200)`. Group by `STRFTIME('%Y-%m', sale_date) AS ym` and return `ym, SUM(amount) AS total` ordered by `ym`. *(Input: 3 sales across 2 months. Output: `2026-01|250` and `2026-02|200`. Constraints: Use `STRFTIME('%Y-%m', sale_date)`.)*
  * Sample 1: Input `Jan(100,150), Feb(200)` -> Output `2026-01|250 / 2026-02|200`
  * Sample 2: Input `Month count` -> Output `2 rows`
  * *Hints:* `SELECT STRFTIME('%Y-%m', sale_date) AS ym, SUM(amount) AS total FROM sales GROUP BY ym ORDER BY ym;`

  ```sql
  
  ```

CREATE TABLE sales (sale_date TEXT, amount INTEGER); INSERT INTO sales VALUES ('2026-01-10', 100), ('2026-01-25', 150), ('2026-02-05', 200); SELECT STRFTIME('%Y-%m', sale_date) AS ym, SUM(amount) AS total FROM sales GROUP BY ym ORDER BY ym;

````
- **[Medium] Subscription Trial End Date:** Create `trials(user TEXT, start_date TEXT)`, insert `('Asha', '2026-02-20')` and `('Dev', '2026-05-25')`. Compute `trial_end` as 14 days after `start_date` using `DATE(start_date, '+14 days')`. *(Input: 2 trials crossing month boundaries. Output: `Asha|2026-03-06` and `Dev|2026-06-08`. Constraints: Use `DATE(..., '+14 days')`.)*
- Sample 1: Input `2026-02-20 + 14d` -> Output `2026-03-06`
- Sample 2: Input `2026-05-25 + 14d` -> Output `2026-06-08`
- *Hints:* `DATE(start_date, '+14 days') AS trial_end`.
```sql
CREATE TABLE trials (user TEXT, start_date TEXT);
INSERT INTO trials VALUES ('Asha', '2026-02-20'), ('Dev', '2026-05-25');
SELECT user, DATE(start_date, '+14 days') AS trial_end FROM trials;
````

* **\[Hard\] Average Delivery Lead Time in Days:** Create `deliveries(id INTEGER, ordered TEXT, delivered TEXT)`, insert `(1, '2026-05-01', '2026-05-04')`, `(2, '2026-05-10', '2026-05-15')`, `(3, '2026-05-20', '2026-05-24')`. Return `ROUND(AVG(JULIANDAY(delivered) - JULIANDAY(ordered)), 2) AS avg_days`. *(Input: 3 deliveries (3, 5, 4 days). Output: `4.0`. Constraints: Use `JULIANDAY` and `AVG`.)*
  * Sample 1: Input `3, 5, 4 days` -> Output `4.0`
  * Sample 2: Input `Exact mean` -> Output `12 / 3 = 4.0`
  * *Hints:* `AVG(JULIANDAY(delivered) - JULIANDAY(ordered))`.

  ```sql
  
  ```

CREATE TABLE deliveries (id INTEGER, ordered TEXT, delivered TEXT); INSERT INTO deliveries VALUES (1, '2026-05-01', '2026-05-04'), (2, '2026-05-10', '2026-05-15'), (3, '2026-05-20', '2026-05-24'); SELECT ROUND(AVG(JULIANDAY(delivered) - JULIANDAY(ordered)), 2) AS avg_days FROM deliveries;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the broken date difference query that currently outputs `0` instead of `10`.
```sql
SELECT '2026-06-15' - '2026-06-05' AS diff_days;
````

*Fix & Explanation:* Use `JULIANDAY()` to convert ISO dates into day numbers before subtracting.

### SQL-4.7: Numeric Rounding, CAST & Analytical Ratios

**Difficulty:** Medium | **Duration:** 15 min | **Objective:** Compute safe percentages and conversion rates using `CAST(... AS REAL)`, `ROUND`, and `NULLIF` division-by-zero protection.

**Why It Matters:** Dividing integer counts like `3 / 4` in SQLite silently gives `0` unless you cast to `REAL`—and dividing by `0` without `NULLIF` can crash or distort dashboards. *Real-world use:* Click-through rates (CTR), checkout conversion percentages, pass rates, and profit margins in BI reporting.

**Core Concept:** Three tools make analytical math rock-solid in SQL: (1) `CAST(x AS REAL)` (or multiplying by `100.0`) prevents integer division truncation (`3 / 4 = 0` vs `3 * 100.0 / 4 = 75.0`); (2) `ROUND(val, 2)` formats decimal precision cleanly; (3) `NULLIF(denom, 0)` turns a `0` denominator into `NULL` so division safely returns `NULL` (or wrap in `COALESCE(..., 0.0)` for `0.0%`).

**Visual Trace Spec (`ratio-safety-trace`):**

* Step 1 — **Guard Zero**: `NULLIF(impressions, 0)` converts `0` to `NULL` so no zero-division occurs.
* Step 2 — **Float Cast**: `clicks * 100.0 / NULLIF(impressions, 0)` keeps full decimal precision.
* Step 3 — **Round & Fallback**: `COALESCE(ROUND(..., 2), 0.0)` outputs `12.5` or `0.0` cleanly.

**Syntax & Code Example:**

```sql
CREATE TABLE campaigns (name TEXT, clicks INTEGER, impressions INTEGER);
INSERT INTO campaigns VALUES ('Search', 25, 200), ('NewAd', 0, 0);
SELECT name,
       COALESCE(ROUND(clicks * 100.0 / NULLIF(impressions, 0), 2), 0.0) AS ctr_pct
FROM campaigns;
```

* Line 4: `clicks * 100.0` forces floating-point math; `NULLIF(impressions, 0)` guards zero; `COALESCE(..., 0.0)` formats empty campaigns cleanly as `0.0`.

**Common Mistake — Computing percentages with integer division (`passed / total * 100`):** Integer division truncates `8 / 10` to `0` before multiplying by `100`.

```sql
-- Avoid:
SELECT passed / total * 100 AS pass_rate FROM stats; -- 8 / 10 * 100 = 0!
-- Use:
SELECT ROUND(CAST(passed AS REAL) * 100 / NULLIF(total, 0), 1) AS pass_rate FROM stats;
```

**Quick Check (Active Recall):**

1. What does `NULLIF(0, 0)` return? — (A) 0 | (B) 1 | (C) NULL | (D) Error\
   *Answer:* **C** — `NULLIF(a, b)` returns `NULL` whenever `a = b`.
2. In SQLite, what does `SELECT 3 / 4 * 100;` return? — (A) 75 | (B) 75.0 | (C) 0 | (D) 100\
   *Answer:* **C** — Integer division `3 / 4` evaluates to `0`, and `0 * 100 = 0`.

**Graduated Coding Practice:**

* **\[Easy\] Exact Pass Rate Percentage:** Create `cohorts(name TEXT, passed INTEGER, total INTEGER)`, insert `('Batch A', 18, 20)` and `('Batch B', 15, 25)`. Return `name` and `ROUND(passed * 100.0 / total, 1) AS pass_pct`. *(Input: 2 cohorts. Output: `Batch A|90.0` and `Batch B|60.0`. Constraints: Avoid integer division truncation.)*
  * Sample 1: Input `18/20, 15/25` -> Output `Batch A|90.0 / Batch B|60.0`
  * Sample 2: Input `Decimal output` -> Output `REAL values`
  * *Hints:* `ROUND(passed * 100.0 / total, 1)`.

  ```sql
  
  ```

CREATE TABLE cohorts (name TEXT, passed INTEGER, total INTEGER); INSERT INTO cohorts VALUES ('Batch A', 18, 20), ('Batch B', 15, 25); SELECT name, ROUND(passed \* 100.0 / total, 1) AS pass_pct FROM cohorts;

````
- **[Medium] Zero-Safe Conversion Rate:** Create `funnels(channel TEXT, signups INTEGER, visits INTEGER)`, insert `('Organic', 15, 100)` and `('Radio', 0, 0)`. Return `channel` and `COALESCE(ROUND(signups * 100.0 / NULLIF(visits, 0), 2), 0.0) AS conv_pct`. *(Input: 2 channels (one with 0 visits). Output: `Organic|15.0` and `Radio|0.0`. Constraints: Use `NULLIF(visits, 0)` and `COALESCE`.)*
- Sample 1: Input `15/100 and 0/0` -> Output `Organic|15.0 / Radio|0.0`
- Sample 2: Input `Zero visits handled` -> Output `Returns 0.0, not NULL`
- *Hints:* `COALESCE(ROUND(signups * 100.0 / NULLIF(visits, 0), 2), 0.0)`.
```sql
CREATE TABLE funnels (channel TEXT, signups INTEGER, visits INTEGER);
INSERT INTO funnels VALUES ('Organic', 15, 100), ('Radio', 0, 0);
SELECT channel, COALESCE(ROUND(signups * 100.0 / NULLIF(visits, 0), 2), 0.0) AS conv_pct FROM funnels;
````

* **\[Hard\] Grouped Approval Rate with CASE + NULLIF:** Create `apps(dept TEXT, approved INTEGER)`, insert `('Eng', 1)`, `('Eng', 1)`, `('Eng', 0)`, `('HR', 0)`, `('HR', 1)`. Return `dept` and `ROUND(SUM(CASE WHEN approved = 1 THEN 1 ELSE 0 END) * 100.0 / NULLIF(COUNT(*), 0), 1) AS approval_pct` ordered by `dept`. *(Input: 5 applications. Output: `Eng|66.7` and `HR|50.0`. Constraints: Combine `GROUP BY`, `CASE`, `ROUND`, and `NULLIF`.)*
  * Sample 1: Input `Eng 2/3, HR 1/2` -> Output `Eng|66.7 / HR|50.0`
  * Sample 2: Input `Rounding` -> Output `66.666... -> 66.7`
  * *Hints:* Sum `CASE WHEN approved = 1 THEN 1 ELSE 0 END` and divide by `COUNT(*)`.

  ```sql
  
  ```

CREATE TABLE apps (dept TEXT, approved INTEGER); INSERT INTO apps VALUES ('Eng', 1), ('Eng', 1), ('Eng', 0), ('HR', 0), ('HR', 1); SELECT dept, ROUND(SUM(CASE WHEN approved = 1 THEN 1 ELSE 0 END) \* 100.0 / NULLIF(COUNT(\*), 0), 1) AS approval_pct FROM apps GROUP BY dept ORDER BY dept;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the integer-division bug that makes `rate` always output `0`.
```sql
SELECT 7 / 10 * 100 AS rate;
````

*Fix & Explanation:* Multiplying by `100.0` (or using `CAST(7 AS REAL)`) switches to floating-point arithmetic before dividing.

### Section 4 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. How does `COUNT(bonus)` differ from `COUNT(*)`? — (A) They are identical | (B) `COUNT(bonus)` skips `NULL` values while `COUNT(*)` counts every row | (C) `COUNT(*)` skips `NULL`s | (D) `COUNT(bonus)` sums the values *(Ans: **B** — `COUNT(col)` ignores `NULL`s; `COUNT(*)` counts all rows in the group.)*
2. Which clause filters grouped results based on an aggregate like `SUM(amount) > 500`? — (A) WHERE | (B) HAVING | (C) ORDER BY | (D) DISTINCT *(Ans: **B** — `HAVING` filters groups after `GROUP BY`.)*
3. What does `SUBSTR('Database', 1, 4)` return in SQLite? — (A) 'atab' | (B) 'Data' | (C) 'Dat' | (D) 'base' *(Ans: **B** — SQLite `SUBSTR` is 1-based, so index `1` length `4` returns `'Data'`.)*
4. Which function returns the exact number of days between two ISO-8601 dates when subtracted? — (A) LENGTH() | (B) JULIANDAY() | (C) TRIM() | (D) NULLIF() *(Ans: **B** — `JULIANDAY(d2) - JULIANDAY(d1)` yields the exact day difference.)*
5. Why is `NULLIF(denom, 0)` used in SQL ratio formulas? — (A) It rounds to 0 decimals | (B) It turns a zero denominator into `NULL` to prevent division-by-zero errors | (C) It sorts NULLs first | (D) It casts text to integer *(Ans: **B** — `NULLIF(denom, 0)` converts `0` to `NULL` so division safely yields `NULL`.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* HAVING COUNT(\*) > 1 -> Detects duplicate group keys; SUM(CASE WHEN ... THEN 1 ELSE 0 END) -> Conditional pivot counter; STRFTIME('%Y-%m', dt) -> Extracts YYYY-MM monthly bucket; NULLIF(denom, 0) -> Division-by-zero safety guard
* *Lego Code-Block Puzzle:* Arrange the clauses of a monthly revenue analytics query in valid SQL order. (Correct block order: `[0, 1, 2, 3, 4, 5]`)

**Mini-Project — Sales & Revenue KPI Analytics Report:** Produce a multi-metric analytics suite covering monthly revenue, category pivots, average order value, and zero-safe refund rates.

* Seed an `orders` table with 12+ orders across multiple months, categories, and statuses (`paid`, `refunded`, `cancelled`).
* Build a monthly rollup using `STRFTIME('%Y-%m', order_date)` excluding cancelled orders in `WHERE`.
* Compute side-by-side `paid_count`, `refunded_count`, and zero-safe `refund_rate_pct` using `CASE WHEN`, `NULLIF`, and `ROUND`.
* Identify top-performing categories using `GROUP BY` + `HAVING SUM(amount) >= 500`.

## Section 5: Combining Tables with Joins & Set Operations

*Basic Certification Tier · Level 3 — Intermediate · Medium · \~110 mins*

### SQL-5.1: INNER JOIN & Multi-Table Relational Linking

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Combine normalized tables cleanly using explicit `INNER JOIN ... ON` syntax and concise table aliases.

**Why It Matters:** `INNER JOIN` is like matching puzzle pieces from two boxes by their ID tab—only pairs that interlock on both sides make it onto the finished board. *Real-world use:* Displaying order histories (joining `orders` + `customers` + `products`) or student transcripts (joining `students` + `enrollments` + `courses`).

**Core Concept:** An `INNER JOIN` returns only rows where the join condition (`ON a.key = b.key`) matches in **both** tables. Always use explicit `JOIN ... ON` syntax (never legacy comma-joins in `FROM a, b WHERE ...`), qualify column names with short table aliases (`c.name`, `o.total`) to avoid ambiguous column errors, and chain multiple `INNER JOIN`s to traverse 3+ normalized tables.

**Visual Trace Spec (`table-join-diagram`):**

* Step 1 — **Match Keys**: `orders.cust_id` matches `customers.id` for Asha (id=1) and Dev (id=2).
* Step 2 — **Drop Unmatched**: Customer Kiran (id=3) has no orders and is excluded by `INNER JOIN`.
* Step 3 — **Emit Combined Rows**: Returns `(101, 'Asha', 120)` and `(102, 'Dev', 85)`.

**Syntax & Code Example:**

```sql
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE orders (order_id INTEGER PRIMARY KEY, cust_id INTEGER, total INTEGER);
INSERT INTO customers VALUES (1, 'Asha'), (2, 'Dev'), (3, 'Kiran');
INSERT INTO orders VALUES (101, 1, 120), (102, 2, 85);
SELECT o.order_id, c.name, o.total
FROM orders o
INNER JOIN customers c ON o.cust_id = c.id
ORDER BY o.order_id;
```

* Line 5: Qualifies columns with `o.` and `c.` aliases.
* Line 7: Links `orders.cust_id` to `customers.id`; Kiran (no orders) is omitted.

**Common Mistake — Referencing an unqualified column name (`id`) that exists in both joined tables:** When both tables share a column name like `id`, SQL cannot guess which table you want unless you qualify it with `c.id` or `o.id`.

```sql
-- Avoid:
SELECT id, name FROM orders o INNER JOIN customers c ON o.cust_id = c.id; -- Ambiguous column name: id!
-- Use:
SELECT c.id, c.name FROM orders o INNER JOIN customers c ON o.cust_id = c.id;
```

**Quick Check (Active Recall):**

1. In the example above, why does `'Kiran'` NOT appear in the result? — (A) Kiran has `id = 3` | (B) `INNER JOIN` only keeps rows that match in both tables, and Kiran has no orders | (C) `ORDER BY` removed Kiran | (D) SQLite limits joins to 2 rows\
   *Answer:* **B** — Unmatched rows from either side are dropped by `INNER JOIN`.
2. Why should you always qualify columns with table aliases (`c.name`, `o.total`) in multi-table joins? — (A) It prevents `ambiguous column name` errors and makes queries readable | (B) SQLite requires 1-letter table names | (C) It disables foreign keys | (D) It doubles the row count\
   *Answer:* **A** — Qualifying columns eliminates ambiguity when multiple tables have columns like `id` or `created_at`.

**Graduated Coding Practice:**

* **\[Easy\] Employees and Department Names:** Create `depts(id INTEGER PRIMARY KEY, dept_name TEXT)` and `emps(id INTEGER PRIMARY KEY, name TEXT, dept_id INTEGER)`. Seed `(1, 'Eng')`, `(2, 'HR')` and `(1, 'Asha', 1)`, `(2, 'Dev', 2)`. Join them to return `e.name, d.dept_name` ordered by `e.name`. *(Input: 2 depts, 2 employees. Output: `Asha|Eng` and `Dev|HR`. Constraints: Use explicit `INNER JOIN ... ON`.)*
  * Sample 1: Input `2 matched rows` -> Output `Asha|Eng / Dev|HR`
  * Sample 2: Input `Order` -> Output `Alphabetical by e.name`
  * *Hints:* `FROM emps e INNER JOIN depts d ON e.dept_id = d.id`.

  ```sql
  
  ```

CREATE TABLE depts (id INTEGER PRIMARY KEY, dept_name TEXT); CREATE TABLE emps (id INTEGER PRIMARY KEY, name TEXT, dept_id INTEGER); INSERT INTO depts VALUES (1, 'Eng'), (2, 'HR'); INSERT INTO emps VALUES (1, 'Asha', 1), (2, 'Dev', 2); SELECT e.name, d.dept_name FROM emps e INNER JOIN depts d ON e.dept_id = d.id ORDER BY e.name;

````
- **[Medium] 3-Table Enrollment Transcript:** Create `students(id INTEGER PRIMARY KEY, name TEXT)`, `courses(id INTEGER PRIMARY KEY, title TEXT)`, and `enrollments(student_id INTEGER, course_id INTEGER)`. Seed 2 students, 2 courses, and 2 enrollments, then join all 3 tables to output `s.name, c.title` ordered by `s.name, c.title`. *(Input: 3 normalized tables. Output: Student names paired with course titles. Constraints: Chain two `INNER JOIN` clauses.)*
- Sample 1: Input `Asha->SQL, Dev->Python` -> Output `Asha|SQL / Dev|Python`
- Sample 2: Input `Row count` -> Output `2 rows`
- *Hints:* `FROM enrollments e INNER JOIN students s ON e.student_id = s.id INNER JOIN courses c ON e.course_id = c.id`.
```sql
CREATE TABLE students (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE courses (id INTEGER PRIMARY KEY, title TEXT);
CREATE TABLE enrollments (student_id INTEGER, course_id INTEGER);
INSERT INTO students VALUES (1, 'Asha'), (2, 'Dev');
INSERT INTO courses VALUES (10, 'SQL'), (20, 'Python');
INSERT INTO enrollments VALUES (1, 10), (2, 20);
SELECT s.name, c.title
FROM enrollments e
INNER JOIN students s ON e.student_id = s.id
INNER JOIN courses c ON e.course_id = c.id
ORDER BY s.name, c.title;
````

* **\[Hard\] Category Revenue via Join + Group By:** Create `products(id INTEGER PRIMARY KEY, category TEXT, price INTEGER)` and `order_lines(order_id INTEGER, product_id INTEGER, qty INTEGER)`. Seed `products`: `(1, 'Books', 20)`, `(2, 'Tech', 100)`; `order_lines`: `(1, 1, 3)`, `(2, 2, 2)`, `(3, 1, 2)`. Return `p.category, SUM(p.price * ol.qty) AS revenue` grouped by `p.category` ordered by `revenue DESC`. *(Input: 2 products, 3 order lines. Output: `Tech|200` and `Books|100`. Constraints: Join then aggregate.)*
  * Sample 1: Input `Tech 2*100, Books (3+2)*20` -> Output `Tech|200 / Books|100`
  * Sample 2: Input `Order` -> Output `Tech first`
  * *Hints:* `SUM(p.price * ol.qty) AS revenue` with `GROUP BY p.category`.

  ```sql
  
  ```

CREATE TABLE products (id INTEGER PRIMARY KEY, category TEXT, price INTEGER); CREATE TABLE order_lines (order_id INTEGER, product_id INTEGER, qty INTEGER); INSERT INTO products VALUES (1, 'Books', 20), (2, 'Tech', 100); INSERT INTO order_lines VALUES (1, 1, 3), (2, 2, 2), (3, 1, 2); SELECT p.category, SUM(p.price \* ol.qty) AS revenue FROM order_lines ol INNER JOIN products p ON ol.product_id = p.id GROUP BY p.category ORDER BY revenue DESC;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the `ambiguous column name: id` error in this join.
```sql
SELECT id, name FROM orders o INNER JOIN customers c ON o.cust_id = c.id;
````

*Fix & Explanation:* Qualify `id` with its table alias (`o.id` or `c.id`) whenever both tables have an `id` column.

### SQL-5.2: LEFT JOIN & Finding Unmatched Records (Anti-Join Pattern)

**Difficulty:** Medium | **Duration:** 19 min | **Objective:** Preserve all rows from the left table with `LEFT JOIN`, avoid turning it into an `INNER JOIN`, and detect missing matches using the Anti-Join pattern.

**Why It Matters:** `LEFT JOIN` is like taking classroom attendance: every enrolled student stays on the roster even if they submitted zero assignments—their missing score simply shows up as `NULL`. *Real-world use:* Finding customers who never placed an order (churn analysis), products with zero sales, or counting orders per customer including `0`.

**Core Concept:** A `LEFT JOIN` keeps **every row** from the left table and attaches matching rows from the right table, filling right-side columns with `NULL` when no match exists. Two critical rules: (1) **Anti-Join Pattern**: adding `WHERE right_tbl.pk IS NULL` isolates unmatched left rows (e.g., customers with zero orders); (2) **Filter Placement Trap**: putting a filter on a right-table column in `WHERE` (like `WHERE o.status = 'paid'`) eliminates the `NULL`-padded rows and silently turns your `LEFT JOIN` into an `INNER JOIN`—put right-table filters in the `ON` clause instead!

**Visual Trace Spec (`left-join-diagram`):**

* Step 1 — **Keep All Left Rows**: Customers `Asha`, `Dev`, and `Kiran` all remain in the output.
* Step 2 — **Pad Unmatched Right**: `Kiran` has no orders -> `o.order_id = NULL`, `COALESCE(SUM(o.total), 0) = 0`.
* Step 3 — **Anti-Join Filter**: `WHERE o.order_id IS NULL` isolates `Kiran` cleanly.

**Syntax & Code Example:**

```sql
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE orders (order_id INTEGER PRIMARY KEY, cust_id INTEGER, total INTEGER);
INSERT INTO customers VALUES (1, 'Asha'), (2, 'Dev'), (3, 'Kiran');
INSERT INTO orders VALUES (101, 1, 120), (102, 1, 80), (103, 2, 50);
SELECT c.name,
       COUNT(o.order_id) AS order_cnt,
       COALESCE(SUM(o.total), 0) AS total_spend
FROM customers c
LEFT JOIN orders o ON c.id = o.cust_id
GROUP BY c.id, c.name
ORDER BY total_spend DESC;
```

* Line 6: `COUNT(o.order_id)` (NOT `COUNT(*)`) returns `0` for Kiran because `o.order_id` is `NULL`!
* Line 7: `COALESCE(SUM(o.total), 0)` converts Kiran's `NULL` sum to `0`.
* Line 9: `LEFT JOIN` ensures Kiran stays in the report.

**Common Mistake — Using `COUNT(*)` instead of `COUNT(right.id)` after a `LEFT JOIN`:** Because `LEFT JOIN` produces 1 `NULL`-padded row for an unmatched customer, `COUNT(*)` counts that row as `1`, whereas `COUNT(o.order_id)` skips `NULL` and returns `0`.

```sql
-- Avoid:
SELECT c.name, COUNT(*) AS orders FROM customers c LEFT JOIN orders o ON c.id = o.cust_id GROUP BY c.id;
-- Returns 1 instead of 0 for customers with NO orders!
-- Use:
SELECT c.name, COUNT(o.order_id) AS orders FROM customers c LEFT JOIN orders o ON c.id = o.cust_id GROUP BY c.id;
```

**Quick Check (Active Recall):**

1. In the example above, what would `COUNT(*)` return for `'Kiran'` instead of `COUNT(o.order_id)`? — (A) 0 | (B) 1 | (C) NULL | (D) 2\
   *Answer:* **B** — Kiran appears as 1 row with `o.order_id = NULL`, so `COUNT(*)` wrongly reports `1`.
2. Where should you place `o.status = 'paid'` if you want to keep customers with zero paid orders in a `LEFT JOIN`? — (A) In `WHERE` | (B) In the `ON` clause (`ON c.id = o.cust_id AND o.status = 'paid'`) | (C) In `ORDER BY` | (D) In `LIMIT`\
   *Answer:* **B** — Putting `o.status = 'paid'` in `ON` filters right-side matches while preserving unmatched left rows.

**Graduated Coding Practice:**

* **\[Easy\] Find Customers with Zero Orders (Anti-Join):** Create `customers(id INTEGER PRIMARY KEY, name TEXT)` and `orders(id INTEGER PRIMARY KEY, cust_id INTEGER)`. Seed `(1, 'Asha')`, `(2, 'Dev')`, `(3, 'Kiran')` and order `(10, 1)`. Return names of customers with NO orders ordered by `name`. *(Input: 3 customers, 1 order. Output: `Dev` and `Kiran`. Constraints: Use `LEFT JOIN ... WHERE o.id IS NULL`.)*
  * Sample 1: Input `Only Asha ordered` -> Output `Dev / Kiran`
  * Sample 2: Input `Count` -> Output `2 rows`
  * *Hints:* `LEFT JOIN orders o ON c.id = o.cust_id WHERE o.id IS NULL`.

  ```sql
  
  ```

CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT); CREATE TABLE orders (id INTEGER PRIMARY KEY, cust_id INTEGER); INSERT INTO customers VALUES (1, 'Asha'), (2, 'Dev'), (3, 'Kiran'); INSERT INTO orders VALUES (10, 1); SELECT c.name FROM customers c LEFT JOIN orders o ON c.id = o.cust_id WHERE o.id IS NULL ORDER BY c.name;

````
- **[Medium] Accurate Zero-Order Counts per Product:** Create `products(id INTEGER PRIMARY KEY, name TEXT)` and `sales(sale_id INTEGER PRIMARY KEY, prod_id INTEGER)`. Seed `(1, 'Pen')`, `(2, 'Book')`, `(3, 'Lamp')` and sales `(1, 1)`, `(2, 1)`. Return `p.name, COUNT(s.sale_id) AS sold_cnt` for ALL products ordered by `sold_cnt DESC, p.name ASC`. *(Input: 3 products, 2 sales. Output: `Pen|2`, `Book|0`, `Lamp|0`. Constraints: Must use `COUNT(s.sale_id)` so unsold products show `0`.)*
- Sample 1: Input `Pen sold twice, others 0` -> Output `Pen|2 / Book|0 / Lamp|0`
- Sample 2: Input `Zero counts accurate` -> Output `Book=0, Lamp=0`
- *Hints:* `COUNT(s.sale_id)` ignores `NULL`s from unmatched rows.
```sql
CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE sales (sale_id INTEGER PRIMARY KEY, prod_id INTEGER);
INSERT INTO products VALUES (1, 'Pen'), (2, 'Book'), (3, 'Lamp');
INSERT INTO sales VALUES (1, 1), (2, 1);
SELECT p.name, COUNT(s.sale_id) AS sold_cnt
FROM products p
LEFT JOIN sales s ON p.id = s.prod_id
GROUP BY p.id, p.name
ORDER BY sold_cnt DESC, p.name ASC;
````

* **\[Hard\] Right-Table Filter in ON Clause (Keep All Customers):** Create `customers(id INTEGER PRIMARY KEY, name TEXT)` and `orders(id INTEGER PRIMARY KEY, cust_id INTEGER, status TEXT, amount INTEGER)`. Seed `(1, 'Asha')`, `(2, 'Dev')` and orders `(10, 1, 'paid', 100)`, `(11, 2, 'cancelled', 200)`. Return ALL customers with their **paid** total (`0` for Dev) by placing `o.status = 'paid'` inside the `ON` clause. *(Input: 2 customers, 1 paid + 1 cancelled order. Output: `Asha|100` and `Dev|0`. Constraints: Keep Dev in the result.)*
  * Sample 1: Input `Dev only has cancelled order` -> Output `Asha|100 / Dev|0`
  * Sample 2: Input `Row count` -> Output `2 rows`
  * *Hints:* `LEFT JOIN orders o ON c.id = o.cust_id AND o.status = 'paid'`.

  ```sql
  
  ```

CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT); CREATE TABLE orders (id INTEGER PRIMARY KEY, cust_id INTEGER, status TEXT, amount INTEGER); INSERT INTO customers VALUES (1, 'Asha'), (2, 'Dev'); INSERT INTO orders VALUES (10, 1, 'paid', 100), (11, 2, 'cancelled', 200); SELECT c.name, COALESCE(SUM(o.amount), 0) AS paid_total FROM customers c LEFT JOIN orders o ON c.id = o.cust_id AND o.status = 'paid' GROUP BY c.id, c.name ORDER BY c.name;

````
**Debugging Drill (Spot & Fix the Bug):** Fix why this `LEFT JOIN` accidentally drops customers who have no `'paid'` orders.
```sql
SELECT c.name, o.amount FROM customers c LEFT JOIN orders o ON c.id = o.cust_id WHERE o.status = 'paid';
````

*Fix & Explanation:* Filtering a right-table column in `WHERE` discards `NULL`-padded rows; move `o.status = 'paid'` into the `ON` clause.

### SQL-5.3: RIGHT JOIN, FULL OUTER JOIN & CROSS JOIN

**Difficulty:** Medium | **Duration:** 17 min | **Objective:** Use `RIGHT JOIN`, `FULL OUTER JOIN`, and `CROSS JOIN` (Cartesian product) for reconciliation and matrix generation.

**Why It Matters:** `FULL OUTER JOIN` is like reconciling two bank statements side-by-side so you see matches, items only in Statement A, and items only in Statement B; `CROSS JOIN` pairs every shirt size with every color. *Real-world use:* Financial ledger reconciliation (`FULL OUTER JOIN`), generating size-by-color SKU grids or calendar-by-store scaffolds (`CROSS JOIN`).

**Core Concept:** Modern SQLite (3.39+) natively supports `RIGHT JOIN` (mirror of `LEFT JOIN`, keeping all right rows) and `FULL OUTER JOIN` (keeping all rows from **both** sides, `NULL`-padding mismatches on either side). `CROSS JOIN` has no `ON` clause and produces the **Cartesian product** (`M * N` rows)—super useful for small dimension grids (`sizes CROSS JOIN colors`), dangerous if done accidentally on huge tables!

**Visual Trace Spec (`outer-cross-join-diagram`):**

* Step 1 — **FULL OUTER Match**: Matches shared IDs across `expected` and `actual`.
* Step 2 — **Preserve Both Sides**: Unmatched left rows pad right with `NULL`; unmatched right rows pad left with `NULL`.
* Step 3 — **CROSS Grid**: 2 sizes x 3 colors = 6 complete SKU combinations.

**Syntax & Code Example:**

```sql
CREATE TABLE sizes (sz TEXT);
CREATE TABLE colors (clr TEXT);
INSERT INTO sizes VALUES ('S'), ('M');
INSERT INTO colors VALUES ('Red'), ('Blue'), ('Black');
SELECT s.sz, c.clr, s.sz || '-' || c.clr AS sku
FROM sizes s
CROSS JOIN colors c
ORDER BY s.sz, c.clr;
```

* Line 7: `CROSS JOIN` pairs every size (2) with every color (3) to generate 6 SKUs.

**Common Mistake — Running an accidental `CROSS JOIN` by forgetting the `ON` clause on large tables:** Comma-separated tables without a join condition form a Cartesian product that explodes memory and runtime.

```sql
-- Avoid:
SELECT * FROM users, events; -- 10,000 x 1,000,000 = 10 BILLION rows!
-- Use:
SELECT u.id, e.event_type FROM users u INNER JOIN events e ON u.id = e.user_id;
```

**Quick Check (Active Recall):**

1. If table A has 4 rows and table B has 5 rows, how many rows does `A CROSS JOIN B` return? — (A) 4 | (B) 5 | (C) 9 | (D) 20\
   *Answer:* **D** — A Cartesian product produces `4 * 5 = 20` rows.
2. Which join is ideal for reconciling two billing lists to spot items missing on EITHER side? — (A) INNER JOIN | (B) CROSS JOIN | (C) FULL OUTER JOIN | (D) SELF JOIN\
   *Answer:* **C** — `FULL OUTER JOIN` preserves unmatched rows from both the left and right tables.

**Graduated Coding Practice:**

* **\[Easy\] Generate Menu Combo Grid with CROSS JOIN:** Create `mains(item TEXT)` (`'Dosa'`, `'Idli'`) and `drinks(item TEXT)` (`'Tea'`, `'Coffee'`). Return all 4 combos `m.item AS main, d.item AS drink` ordered by `main, drink`. *(Input: 2 mains x 2 drinks. Output: 4 combo rows. Constraints: Use `CROSS JOIN`.)*
  * Sample 1: Input `2 x 2` -> Output `Dosa|Coffee / Dosa|Tea / Idli|Coffee / Idli|Tea`
  * Sample 2: Input `Row count` -> Output `4 rows`
  * *Hints:* `FROM mains m CROSS JOIN drinks d ORDER BY m.item, d.item;`

  ```sql
  
  ```

CREATE TABLE mains (item TEXT); CREATE TABLE drinks (item TEXT); INSERT INTO mains VALUES ('Dosa'), ('Idli'); INSERT INTO drinks VALUES ('Tea'), ('Coffee'); SELECT m.item AS main, d.item AS drink FROM mains m CROSS JOIN drinks d ORDER BY main, drink;

````
- **[Medium] Reconcile Invoices with FULL OUTER JOIN:** Create `system_a(inv_id INTEGER, amt INTEGER)` with `(1, 100), (2, 200)` and `system_b(inv_id INTEGER, amt INTEGER)` with `(2, 200), (3, 300)`. Use `FULL OUTER JOIN` to return `COALESCE(a.inv_id, b.inv_id) AS inv_id, a.amt AS amt_a, b.amt AS amt_b` ordered by `inv_id`. *(Input: 2 rows each with overlap on inv_id=2. Output: `1|100|NULL`, `2|200|200`, `3|NULL|300`. Constraints: Use `FULL OUTER JOIN`.)*
- Sample 1: Input `A(1,2) vs B(2,3)` -> Output `1|100|NULL / 2|200|200 / 3|NULL|300`
- Sample 2: Input `Row count` -> Output `3 rows`
- *Hints:* `FROM system_a a FULL OUTER JOIN system_b b ON a.inv_id = b.inv_id`.
```sql
CREATE TABLE system_a (inv_id INTEGER, amt INTEGER);
CREATE TABLE system_b (inv_id INTEGER, amt INTEGER);
INSERT INTO system_a VALUES (1, 100), (2, 200);
INSERT INTO system_b VALUES (2, 200), (3, 300);
SELECT COALESCE(a.inv_id, b.inv_id) AS inv_id, a.amt AS amt_a, b.amt AS amt_b
FROM system_a a
FULL OUTER JOIN system_b b ON a.inv_id = b.inv_id
ORDER BY inv_id;
````

* **\[Hard\] Store-by-Month Zero-Filled Sales Matrix:** Create `stores(name TEXT)` (`'North'`, `'South'`), `months(ym TEXT)` (`'2026-01'`, `'2026-02'`), and `sales(store TEXT, ym TEXT, amt INTEGER)` (`('North', '2026-01', 500)`). Use `CROSS JOIN` to build the 4-row grid, then `LEFT JOIN sales` to show `0` for empty store-months. *(Input: 2 stores, 2 months, 1 sale. Output: 4 rows (`North|2026-01|500`, others `0`). Constraints: Combine `CROSS JOIN` + `LEFT JOIN`.)*
  * Sample 1: Input `Only North Jan has sales` -> Output `North|2026-01|500 / North|2026-02|0 / South|2026-01|0 / South|2026-02|0`
  * Sample 2: Input `Row count` -> Output `4 rows`
  * *Hints:* `FROM stores s CROSS JOIN months m LEFT JOIN sales sa ON s.name = sa.store AND m.ym = sa.ym`.

  ```sql
  
  ```

CREATE TABLE stores (name TEXT); CREATE TABLE months (ym TEXT); CREATE TABLE sales (store TEXT, ym TEXT, amt INTEGER); INSERT INTO stores VALUES ('North'), ('South'); INSERT INTO months VALUES ('2026-01'), ('2026-02'); INSERT INTO sales VALUES ('North', '2026-01', 500); SELECT s.name, m.ym, COALESCE(SUM(sa.amt), 0) AS total FROM stores s CROSS JOIN months m LEFT JOIN sales sa ON s.name = sa.store AND m.ym = sa.ym GROUP BY s.name, m.ym ORDER BY s.name, m.ym;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the invalid `ON` clause on a `CROSS JOIN`.
```sql
SELECT * FROM sizes s CROSS JOIN colors c ON s.id = c.id;
````

*Fix & Explanation:* `CROSS JOIN` forms a Cartesian product and does not accept an `ON` clause.

### SQL-5.4: SELF JOIN for Hierarchies & Pairwise Comparisons

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Join a table to itself using distinct aliases to resolve employee-manager hierarchies and non-duplicate pairs.

**Why It Matters:** A `SELF JOIN` is like placing two printed copies of the same company directory side by side: you look up an employee's `manager_id` on the left copy and find that manager's name on the right copy. *Real-world use:* Org charts (`employees.manager_id -> employees.emp_id`), category trees (`parent_category_id`), and finding teammates in the same city or overlapping bookings.

**Core Concept:** A `SELF JOIN` isn't a separate keyword—it's simply an `INNER JOIN` or `LEFT JOIN` where the same table appears twice under **two distinct aliases** (e.g., `employees e LEFT JOIN employees m ON e.manager_id = m.emp_id`). For pairwise comparisons (like finding pairs of teammates in the same city without matching someone to themselves or repeating `(A, B)` and `(B, A)`), add the inequality predicate `a.id < b.id`!

**Visual Trace Spec (`self-join-hierarchy`):**

* Step 1 — **Duplicate Alias**: Left alias `e` = employee; right alias `m` = manager.
* Step 2 — **Link Manager**: `e.manager_id = m.emp_id` resolves `Dev -> Asha`.
* Step 3 — **Preserve CEO**: `LEFT JOIN` keeps CEO `Asha` (`manager_id = NULL`) with `COALESCE(m.name, 'None')`.

**Syntax & Code Example:**

```sql
CREATE TABLE staff (emp_id INTEGER PRIMARY KEY, name TEXT, manager_id INTEGER);
INSERT INTO staff VALUES (1, 'Asha', NULL), (2, 'Dev', 1), (3, 'Kiran', 1), (4, 'Meera', 2);
SELECT e.name AS employee,
       COALESCE(m.name, 'None') AS manager
FROM staff e
LEFT JOIN staff m ON e.manager_id = m.emp_id
ORDER BY e.emp_id;
```

* Line 5: Aliases `staff` as `e` (employee) and `m` (manager).
* Line 6: `LEFT JOIN` preserves CEO Asha who has `manager_id = NULL`.

**Common Mistake — Forgetting `a.id < b.id` in pairwise self-joins:** Without `a.id < b.id`, every row matches itself and every pair appears twice in reverse order.

```sql
-- Avoid:
SELECT a.name, b.name FROM users a JOIN users b ON a.city = b.city;
-- Produces (Asha, Asha) AND both (Asha, Dev) and (Dev, Asha)!
-- Use:
SELECT a.name, b.name FROM users a JOIN users b ON a.city = b.city AND a.id < b.id;
```

**Quick Check (Active Recall):**

1. In the `staff` example, why use `LEFT JOIN` instead of `INNER JOIN`? — (A) To drop the CEO | (B) To keep the CEO (`manager_id IS NULL`) in the org list | (C) Because SQLite forbids `INNER JOIN` on self-joins | (D) To double the rows\
   *Answer:* **B** — An `INNER JOIN` would exclude the top-level manager whose `manager_id` is `NULL`.
2. What does adding `AND a.id < b.id` accomplish in a pairwise self-join? — (A) Sorts alphabetically | (B) Eliminates self-matches and duplicate reversed pairs | (C) Counts NULLs | (D) Limits to 1 row\
   *Answer:* **B** — `a.id < b.id` guarantees `a.id != b.id` and picks each unordered pair exactly once.

**Graduated Coding Practice:**

* **\[Easy\] Employees Earning More Than Their Manager:** Create `emps(id INTEGER PRIMARY KEY, name TEXT, salary INTEGER, mgr_id INTEGER)`. Seed `(1, 'Boss', 100, NULL)`, `(2, 'Asha', 120, 1)`, `(3, 'Dev', 90, 1)`. Return names of employees earning strictly more than their manager. *(Input: 3 employees. Output: `Asha`. Constraints: Use a self-join `e INNER JOIN emps m`.)*
  * Sample 1: Input `Asha(120) > Boss(100)` -> Output `Asha`
  * Sample 2: Input `Dev(90) <= Boss(100)` -> Output `1 row`
  * *Hints:* `ON e.mgr_id = m.id WHERE e.salary > m.salary`.

  ```sql
  
  ```

CREATE TABLE emps (id INTEGER PRIMARY KEY, name TEXT, salary INTEGER, mgr_id INTEGER); INSERT INTO emps VALUES (1, 'Boss', 100, NULL), (2, 'Asha', 120, 1), (3, 'Dev', 90, 1); SELECT e.name FROM emps e INNER JOIN emps m ON e.mgr_id = m.id WHERE e.salary > m.salary;

````
- **[Medium] Same-City Teammate Pairs:** Create `members(id INTEGER PRIMARY KEY, name TEXT, city TEXT)`. Seed `(1, 'Asha', 'Chennai')`, `(2, 'Dev', 'Chennai')`, `(3, 'Kiran', 'Chennai')`, `(4, 'Meera', 'Delhi')`. Return unique pairs `(a.name, b.name)` living in the same city using `a.id < b.id` ordered by `a.id, b.id`. *(Input: 4 members. Output: `Asha|Dev`, `Asha|Kiran`, `Dev|Kiran`. Constraints: No self-pairs or reversed duplicates.)*
- Sample 1: Input `3 in Chennai, 1 in Delhi` -> Output `Asha|Dev / Asha|Kiran / Dev|Kiran`
- Sample 2: Input `Pair count` -> Output `3 pairs`
- *Hints:* Use `INNER JOIN members b ON a.city = b.city AND a.id < b.id`.
```sql
CREATE TABLE members (id INTEGER PRIMARY KEY, name TEXT, city TEXT);
INSERT INTO members VALUES (1, 'Asha', 'Chennai'), (2, 'Dev', 'Chennai'), (3, 'Kiran', 'Chennai'), (4, 'Meera', 'Delhi');
SELECT a.name AS member_1, b.name AS member_2
FROM members a
INNER JOIN members b ON a.city = b.city AND a.id < b.id
ORDER BY a.id, b.id;
````

* **\[Hard\] Category -> Parent Category Breadcrumb:** Create `categories(id INTEGER PRIMARY KEY, name TEXT, parent_id INTEGER)`. Seed `(1, 'Electronics', NULL)`, `(2, 'Audio', 1)`, `(3, 'Headphones', 2)`. Return `child.name AS category, COALESCE(parent.name, 'ROOT') AS parent_category` ordered by `child.id`. *(Input: 3-level category tree. Output: `Electronics|ROOT`, `Audio|Electronics`, `Headphones|Audio`. Constraints: Use `LEFT JOIN` self-join.)*
  * Sample 1: Input `3 categories` -> Output `Electronics|ROOT / Audio|Electronics / Headphones|Audio`
  * Sample 2: Input `Root preserved` -> Output `3 rows`
  * *Hints:* `LEFT JOIN categories parent ON child.parent_id = parent.id`.

  ```sql
  
  ```

CREATE TABLE categories (id INTEGER PRIMARY KEY, name TEXT, parent_id INTEGER); INSERT INTO categories VALUES (1, 'Electronics', NULL), (2, 'Audio', 1), (3, 'Headphones', 2); SELECT child.name AS category, COALESCE(parent.name, 'ROOT') AS parent_category FROM categories child LEFT JOIN categories parent ON child.parent_id = parent.id ORDER BY child.id;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the self-join so it stops pairing every user with themselves.
```sql
SELECT a.name, b.name FROM users a JOIN users b ON a.team = b.team;
````

*Fix & Explanation:* Adding `AND a.id < b.id` removes self-pairs and duplicate mirrored pairs.

### SQL-5.5: Set Operations (UNION, UNION ALL, INTERSECT, EXCEPT)

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Stack, intersect, and diff compatible query results vertically using `UNION`, `UNION ALL`, `INTERSECT`, and `EXCEPT`.

**Why It Matters:** Joins glue tables **horizontally** side-by-side (adding columns); set operations stack query results **vertically** top-to-bottom (combining or diffing rows like Venn diagrams). *Real-world use:* Merging archived and live logs (`UNION ALL`), finding users active in both Q1 and Q2 (`INTERSECT`), or spotting subscribers who churned (`EXCEPT`).

**Core Concept:** All four set operators require the same number of columns with compatible types: `UNION ALL` stacks all rows fast without deduplication; `UNION` stacks rows and **deduplicates** (extra sort/hash cost); `INTERSECT` returns distinct rows present in **both** queries; `EXCEPT` returns distinct rows in the **first** query that are absent from the second. Always prefer `UNION ALL` when you know rows are disjoint or duplicates are wanted.

**Visual Trace Spec (`venn-set-ops`):**

* Step 1 — **UNION ALL**: Stacks Set A `{1, 2}` and Set B `{2, 3}` -> `{1, 2, 2, 3}`.
* Step 2 — **INTERSECT**: Finds overlap -> `{2}`.
* Step 3 — **EXCEPT**: Computes A minus B -> `{1}`.

**Syntax & Code Example:**

```sql
CREATE TABLE q1_buyers (email TEXT);
CREATE TABLE q2_buyers (email TEXT);
INSERT INTO q1_buyers VALUES ('asha@x.com'), ('dev@x.com');
INSERT INTO q2_buyers VALUES ('dev@x.com'), ('kiran@x.com');
SELECT email FROM q1_buyers
INTERSECT
SELECT email FROM q2_buyers;
```

* Line 5: Takes Q1 buyers and intersects with Q2 buyers, returning only retained buyer `'dev@x.com'`.

**Common Mistake — Using `UNION` instead of `UNION ALL` when combining large disjoint tables:** `UNION` forces a full sort/dedup pass over every row even when the two partitions cannot overlap.

```sql
-- Avoid:
SELECT * FROM logs_2025 UNION SELECT * FROM logs_2026; -- Expensive unnecessary deduplication!
-- Use:
SELECT * FROM logs_2025 UNION ALL SELECT * FROM logs_2026;
```

**Quick Check (Active Recall):**

1. In the `q1_buyers` / `q2_buyers` example, what does `SELECT email FROM q1_buyers EXCEPT SELECT email FROM q2_buyers;` return? — (A) 'dev@x.com' | (B) 'asha@x.com' | (C) 'kiran@x.com' | (D) All 3 emails\
   *Answer:* **B** — `EXCEPT` returns Q1 buyers who did NOT buy in Q2 (`'asha@x.com'`).
2. Which set operator is faster when combining two tables that have no duplicate rows? — (A) UNION | (B) UNION ALL | (C) INTERSECT | (D) EXCEPT\
   *Answer:* **B** — `UNION ALL` skips the deduplication pass.

**Graduated Coding Practice:**

* **\[Easy\] Combine Active and Archived Orders with UNION ALL:** Create `live_orders(id INTEGER, src TEXT)` (`(1, 'live')`) and `arch_orders(id INTEGER, src TEXT)` (`(2, 'archive')`). Stack both tables using `UNION ALL` ordered by `id`. *(Input: 2 disjoint tables. Output: `1|live` and `2|archive`. Constraints: Use `UNION ALL`.)*
  * Sample 1: Input `1 live + 1 archive` -> Output `1|live / 2|archive`
  * Sample 2: Input `Row count` -> Output `2 rows`
  * *Hints:* `SELECT id, src FROM live_orders UNION ALL SELECT id, src FROM arch_orders ORDER BY id;`

  ```sql
  
  ```

CREATE TABLE live_orders (id INTEGER, src TEXT); CREATE TABLE arch_orders (id INTEGER, src TEXT); INSERT INTO live_orders VALUES (1, 'live'); INSERT INTO arch_orders VALUES (2, 'archive'); SELECT id, src FROM live_orders UNION ALL SELECT id, src FROM arch_orders ORDER BY id;

````
- **[Medium] Churned Subscribers with EXCEPT:** Create `jan_subs(uid INTEGER)` (`1, 2, 3`) and `feb_subs(uid INTEGER)` (`2, 3, 4`). Return subscribers present in January who did NOT renew in February using `EXCEPT`. *(Input: Jan `{1,2,3}`, Feb `{2,3,4}`. Output: `1`. Constraints: Use `EXCEPT`.)*
- Sample 1: Input `{1,2,3} EXCEPT {2,3,4}` -> Output `1`
- Sample 2: Input `Churned count` -> Output `1 row`
- *Hints:* `SELECT uid FROM jan_subs EXCEPT SELECT uid FROM feb_subs;`
```sql
CREATE TABLE jan_subs (uid INTEGER);
CREATE TABLE feb_subs (uid INTEGER);
INSERT INTO jan_subs VALUES (1), (2), (3);
INSERT INTO feb_subs VALUES (2), (3), (4);
SELECT uid FROM jan_subs EXCEPT SELECT uid FROM feb_subs;
````

* **\[Hard\] Deduplicated Multi-Channel Reach with UNION:** Create `web_users(email TEXT)` (`'a@x.com'`, `'b@x.com'`) and `app_users(email TEXT)` (`'b@x.com'`, `'c@x.com'`). Return the sorted, deduplicated list of all reachable emails using `UNION`. *(Input: Overlap on `'b@x.com'`. Output: `a@x.com`, `b@x.com`, `c@x.com`. Constraints: Use `UNION` and `ORDER BY email`.)*
  * Sample 1: Input `2 web + 2 app (1 overlap)` -> Output `a@x.com / b@x.com / c@x.com`
  * Sample 2: Input `Unique count` -> Output `3 rows`
  * *Hints:* `SELECT email FROM web_users UNION SELECT email FROM app_users ORDER BY email;`

  ```sql
  
  ```

CREATE TABLE web_users (email TEXT); CREATE TABLE app_users (email TEXT); INSERT INTO web_users VALUES ('a@x.com'), ('b@x.com'); INSERT INTO app_users VALUES ('b@x.com'), ('c@x.com'); SELECT email FROM web_users UNION SELECT email FROM app_users ORDER BY email;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the column-count mismatch error in this `UNION ALL` query.
```sql
SELECT id, name FROM customers UNION ALL SELECT id FROM leads;
````

*Fix & Explanation:* Every `SELECT` in a `UNION` / `UNION ALL` must return the exact same number of columns.

### SQL-5.6: Join Cardinality Traps, Fan-Out Bugs & Safe Multi-Join Patterns

**Difficulty:** Medium–Hard | **Duration:** 20 min | **Objective:** Recognize and prevent many-to-many join fan-out inflation bugs by pre-aggregating child tables before joining.

**Why It Matters:** If a customer has 2 orders AND 3 support tickets, joining `customers -> orders -> tickets` directly creates `2 x 3 = 6` rows—silently tripling their total revenue in `SUM(orders.amount)`! *Real-world use:* Fan-out bugs are the #1 cause of inflated revenue dashboards in analytics engineering; pre-aggregating each 1-to-many branch fixes them permanently.

**Core Concept:** When a parent table (`customers`) has two independent 1-to-many child tables (`orders` and `tickets`), joining both directly multiplies their row counts (**join fan-out**), corrupting `SUM()` and `COUNT()`. **Fix**: pre-aggregate each child table to the parent's grain (`GROUP BY cust_id`) in derived subqueries (or CTEs) *first*, then `LEFT JOIN` those 1-to-1 summaries back to `customers`.

**Visual Trace Spec (`fanout-prevention-diagram`):**

* Step 1 — **Buggy Direct Join**: 1 customer x 2 orders x 3 tickets = 6 rows -> `SUM(order_amt)` is 3x too high!
* Step 2 — **Pre-Aggregate Children**: `order_agg` (1 row/cust) and `ticket_agg` (1 row/cust) match `customers` grain.
* Step 3 — **Safe 1-to-1 Join**: Joining `customers -> order_agg -> ticket_agg` produces exact revenue and exact ticket counts.

**Syntax & Code Example:**

```sql
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, cust_id INTEGER, amount INTEGER);
CREATE TABLE tickets (id INTEGER PRIMARY KEY, cust_id INTEGER);
INSERT INTO customers VALUES (1, 'Asha');
INSERT INTO orders VALUES (10, 1, 100), (11, 1, 50);
INSERT INTO tickets VALUES (1, 1), (2, 1), (3, 1);
SELECT c.name,
       COALESCE(o.total_spend, 0) AS total_spend,
       COALESCE(t.ticket_cnt, 0) AS ticket_cnt
FROM customers c
LEFT JOIN (SELECT cust_id, SUM(amount) AS total_spend FROM orders GROUP BY cust_id) o ON c.id = o.cust_id
LEFT JOIN (SELECT cust_id, COUNT(*) AS ticket_cnt FROM tickets GROUP BY cust_id) t ON c.id = t.cust_id;
```

* Line 11: Pre-aggregates `orders` to 1 row per `cust_id` (`total_spend = 150`).
* Line 12: Pre-aggregates `tickets` to 1 row per `cust_id` (`ticket_cnt = 3`), avoiding the 2x3=6 fan-out trap.

**Common Mistake — Joining two independent 1-to-many tables directly before summing:** Each order row is duplicated once for every ticket row, silently tripling `SUM(o.amount)`.

```sql
-- Avoid:
SELECT c.name, SUM(o.amount), COUNT(t.id)
FROM customers c LEFT JOIN orders o ON c.id = o.cust_id LEFT JOIN tickets t ON c.id = t.cust_id
GROUP BY c.id; -- SUM(o.amount) is 450 instead of 150!
-- Use:
SELECT c.name, COALESCE(o.total, 0), COALESCE(t.cnt, 0)
FROM customers c
LEFT JOIN (SELECT cust_id, SUM(amount) AS total FROM orders GROUP BY cust_id) o ON c.id = o.cust_id
LEFT JOIN (SELECT cust_id, COUNT(*) AS cnt FROM tickets GROUP BY cust_id) t ON c.id = t.cust_id;
```

**Quick Check (Active Recall):**

1. In the example above (`Asha`: 2 orders totaling 150, and 3 tickets), what would a naive direct `LEFT JOIN` report for `SUM(o.amount)`? — (A) 150 | (B) 300 | (C) 450 | (D) 600\
   *Answer:* **C** — Each of the 2 orders is repeated 3 times (once per ticket), inflating 150 to `150 * 3 = 450`.
2. What is the cleanest general fix for a multi-table fan-out bug? — (A) Add `LIMIT 1` | (B) Pre-aggregate each child table to the parent's grain (`GROUP BY parent_id`) before joining | (C) Use `CROSS JOIN` | (D) Remove `GROUP BY`\
   *Answer:* **B** — Pre-aggregating turns every join into a safe 1-to-1 join at the parent grain.

**Graduated Coding Practice:**

* **\[Easy\] Spot the Fan-Out Row Count:** Create `users(id INTEGER)` (`1`), `posts(id INTEGER, uid INTEGER)` (`(1,1),(2,1)`), and `likes(id INTEGER, uid INTEGER)` (`(1,1),(2,1),(3,1)`). Verify row multiplication by selecting `COUNT(*) AS naive_rows` from joining `users -> posts -> likes` directly. *(Input: 1 user, 2 posts, 3 likes. Output: `6`. Constraints: Demonstrate `2 * 3 = 6` fan-out.)*
  * Sample 1: Input `2 posts x 3 likes` -> Output `6`
  * Sample 2: Input `Multiplication factor` -> Output `6 rows for 1 user`
  * *Hints:* Join `users` to `posts` and `likes` on `uid` and `SELECT COUNT(*)`.

  ```sql
  
  ```

CREATE TABLE users (id INTEGER); CREATE TABLE posts (id INTEGER, uid INTEGER); CREATE TABLE likes (id INTEGER, uid INTEGER); INSERT INTO users VALUES (1); INSERT INTO posts VALUES (1, 1), (2, 1); INSERT INTO likes VALUES (1, 1), (2, 1), (3, 1); SELECT COUNT(\*) AS naive_rows FROM users u INNER JOIN posts p ON u.id = p.uid INNER JOIN likes l ON u.id = l.uid;

````
- **[Medium] Safe Pre-Aggregated User Engagement:** Using `users(id INTEGER, name TEXT)` (`(1,'Asha'), (2,'Dev')`), `posts(id INTEGER, uid INTEGER)` (`(1,1),(2,1)`), and `likes(id INTEGER, uid INTEGER)` (`(1,1),(2,1),(3,1)`), return `u.name, post_cnt, like_cnt` accurately (Asha: 2 posts, 3 likes; Dev: 0 posts, 0 likes) using pre-aggregated subqueries. *(Input: 2 users, 2 posts, 3 likes. Output: `Asha|2|3` and `Dev|0|0`. Constraints: No fan-out distortion.)*
- Sample 1: Input `Asha + Dev` -> Output `Asha|2|3 / Dev|0|0`
- Sample 2: Input `Exact counts` -> Output `2 and 3, not 6 and 6`
- *Hints:* Create two `GROUP BY uid` subqueries and `LEFT JOIN` both to `users`.
```sql
CREATE TABLE users (id INTEGER, name TEXT);
CREATE TABLE posts (id INTEGER, uid INTEGER);
CREATE TABLE likes (id INTEGER, uid INTEGER);
INSERT INTO users VALUES (1, 'Asha'), (2, 'Dev');
INSERT INTO posts VALUES (1, 1), (2, 1);
INSERT INTO likes VALUES (1, 1), (2, 1), (3, 1);
SELECT u.name, COALESCE(p.post_cnt, 0) AS post_cnt, COALESCE(l.like_cnt, 0) AS like_cnt
FROM users u
LEFT JOIN (SELECT uid, COUNT(*) AS post_cnt FROM posts GROUP BY uid) p ON u.id = p.uid
LEFT JOIN (SELECT uid, COUNT(*) AS like_cnt FROM likes GROUP BY uid) l ON u.id = l.uid
ORDER BY u.id;
````

* **\[Hard\] Exact Net Revenue (Orders vs Refunds):** Create `customers(id INTEGER, name TEXT)` (`(1,'Asha')`), `orders(id INTEGER, cid INTEGER, amt INTEGER)` (`(1,1,200),(2,1,100)`), and `refunds(id INTEGER, cid INTEGER, amt INTEGER)` (`(1,1,30),(2,1,20)`). Compute `name, gross_spend (300), total_refunds (50), net_spend (250)` safely with pre-aggregation. *(Input: 2 orders, 2 refunds for Asha. Output: `Asha|300|50|250`. Constraints: Pre-aggregate both `orders` and `refunds`.)*
  * Sample 1: Input `300 gross - 50 refunds` -> Output `Asha|300|50|250`
  * Sample 2: Input `No fan-out` -> Output `300, not 600`
  * *Hints:* Join `customers` to `order_sum` and `refund_sum` subqueries.

  ```sql
  
  ```

CREATE TABLE customers (id INTEGER, name TEXT); CREATE TABLE orders (id INTEGER, cid INTEGER, amt INTEGER); CREATE TABLE refunds (id INTEGER, cid INTEGER, amt INTEGER); INSERT INTO customers VALUES (1, 'Asha'); INSERT INTO orders VALUES (1, 1, 200), (2, 1, 100); INSERT INTO refunds VALUES (1, 1, 30), (2, 1, 20); SELECT c.name, COALESCE(o.gross, 0) AS gross_spend, COALESCE(r.ref, 0) AS total_refunds, COALESCE(o.gross, 0) - COALESCE(r.ref, 0) AS net_spend FROM customers c LEFT JOIN (SELECT cid, SUM(amt) AS gross FROM orders GROUP BY cid) o ON c.id = o.cid LEFT JOIN (SELECT cid, SUM(amt) AS ref FROM refunds GROUP BY cid) r ON c.id = r.cid;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the fan-out bug where `SUM(o.amt)` is multiplied by the number of `refunds` rows.
```sql
SELECT c.name, SUM(o.amt) AS gross, SUM(r.amt) AS ref FROM customers c LEFT JOIN orders o ON c.id = o.cid LEFT JOIN refunds r ON c.id = r.cid GROUP BY c.id;
````

*Fix & Explanation:* Pre-aggregating `orders` and `refunds` to the `cid` grain prevents the 1-to-many x 1-to-many row explosion.

### Section 5 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. Which join keeps all rows from the left table and fills unmatched right-side columns with `NULL`? — (A) INNER JOIN | (B) LEFT JOIN | (C) CROSS JOIN | (D) INTERSECT *(Ans: **B** — `LEFT JOIN` preserves every left-table row regardless of whether a match exists on the right.)*
2. Why does `SELECT c.name, COUNT(*) FROM customers c LEFT JOIN orders o ON c.id = o.cust_id GROUP BY c.id` miscount customers with 0 orders? — (A) `COUNT(*)` counts the `NULL`-padded row as 1 instead of 0 | (B) `LEFT JOIN` drops 0-order customers | (C) `GROUP BY` fails on `LEFT JOIN` | (D) SQLite forbids `COUNT(*)` in joins *(Ans: **A** — Use `COUNT(o.order_id)` so `NULL` right-side keys are not counted.)*
3. Which predicate prevents self-matches and duplicate mirror pairs in a pairwise `SELF JOIN`? — (A) a.id = b.id | (B) a.id < b.id | (C) a.id IS NULL | (D) a.id != 0 *(Ans: **B** — `a.id < b.id` ensures each unordered pair of distinct rows appears exactly once.)*
4. Which set operator returns rows present in Query A that are NOT in Query B? — (A) UNION | (B) UNION ALL | (C) INTERSECT | (D) EXCEPT *(Ans: **D** — `EXCEPT` computes the set difference `A - B`.)*
5. How do you prevent join fan-out inflation when summarizing two independent child tables (`orders` and `tickets`) per customer? — (A) Use `CROSS JOIN` | (B) Pre-aggregate each child table by `cust_id` before joining to `customers` | (C) Add `DISTINCT` to `customers` | (D) Switch to `RIGHT JOIN` *(Ans: **B** — Pre-aggregating to the parent's grain guarantees 1-to-1 joins with exact sums and counts.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* LEFT JOIN ... WHERE r.id IS NULL -> Anti-Join pattern for finding unmatched rows; FULL OUTER JOIN -> Reconciles two tables keeping unmatched rows on both sides; SELF JOIN with a.id < b.id -> Generates unique non-duplicate pairwise matches; Pre-Aggregation Subquery -> Eliminates multi-table join fan-out bugs
* *Lego Code-Block Puzzle:* Order the clauses to safely count paid orders per customer (including 0s). (Correct block order: `[0, 1, 2, 3, 4]`)

**Mini-Project — Multi-Table College Course & Enrollment Reporting System:** Query a 4-table academic database (`departments`, `students`, `courses`, `enrollments`) using inner, left, self, and pre-aggregated joins.

* List every student with their enrolled course titles (`INNER JOIN` across 3 tables).
* Identify courses with zero enrolled students (`LEFT JOIN` Anti-Join).
* Show department headcount and course count side-by-side without join fan-out using pre-aggregated subqueries.
* Use `EXCEPT` to find students enrolled in Fall who have not yet registered for Spring.

## SQL & Database Management — Basic Certification Assessment (Sections 1–5)

*Passing Score: 75% · Time Limit: 30 mins*

* **SQL-B01 (Sec 1):** Which PRAGMA must be enabled per SQLite connection to enforce foreign key constraints? — (A) PRAGMA strict_mode = ON; | (B) PRAGMA foreign_keys = ON; | (C) PRAGMA keys = TRUE; | (D) PRAGMA integrity = ON; *(Ans: **B** — SQLite requires `PRAGMA foreign_keys = ON;` on each connection.)*
* **SQL-B02 (Sec 1):** Why should monetary values be stored as `INTEGER` minor units (cents/paise) rather than `REAL`? — (A) SQLite cannot sum REAL | (B) Binary floats can introduce rounding errors | (C) INTEGER sorts backwards | (D) REAL forbids NULL *(Ans: **B** — Exact integer cents prevent floating-point drift in financial calculations.)*
* **SQL-B03 (Sec 1):** Which table-level constraint correctly prevents a student from enrolling in the same course twice? — (A) PRIMARY KEY (student_id, course_id) | (B) CHECK (student_id != course_id) | (C) DEFAULT 1 | (D) FOREIGN KEY (student_id) *(Ans: **A** — A composite primary key enforces uniqueness across the `(student_id, course_id)` pair.)*
* **SQL-B04 (Sec 2):** What happens if you run `ALTER TABLE users ADD COLUMN country TEXT NOT NULL;` on a populated SQLite table without `DEFAULT`? — (A) Existing rows get empty strings | (B) SQLite rejects the statement with an error | (C) Existing rows are deleted | (D) It sets country to NULL *(Ans: **B** — SQLite requires a non-null `DEFAULT` value when adding a `NOT NULL` column to an existing table.)*
* **SQL-B05 (Sec 2):** In `INSERT INTO kv VALUES ('k','v') ON CONFLICT(k) DO UPDATE SET v = excluded.v;`, what is `excluded`? — (A) Deleted rows | (B) The incoming conflicting row values | (C) A backup table | (D) NULL *(Ans: **B** — `excluded` holds the proposed values from the `INSERT` statement.)*
* **SQL-B06 (Sec 2):** Why is a soft delete (`deleted_at TEXT`) preferred over hard `DELETE` for invoices? — (A) Hard DELETE is forbidden in SQLite | (B) Soft deletes preserve audit history and allow recovery | (C) Soft deletes reduce disk usage to zero | (D) Hard DELETE cannot use WHERE *(Ans: **B** — Soft deletes keep historical records intact for accounting and compliance.)*
* **SQL-B07 (Sec 3):** What does `SELECT 'Code' + 'Viz';` evaluate to in SQLite? — (A) 'CodeViz' | (B) 0 | (C) NULL | (D) Syntax error *(Ans: **B** — `+` is numeric addition in SQLite (`0 + 0 = 0`); use `||` for string concatenation.)*
* **SQL-B08 (Sec 3):** What does `WHERE id NOT IN (1, 2, NULL)` return? — (A) All rows except 1 and 2 | (B) 0 rows | (C) Only NULL rows | (D) Only rows 1 and 2 *(Ans: **B** — `id != NULL` yields UNKNOWN, causing `NOT IN` with a `NULL` element to return 0 rows.)*
* **SQL-B09 (Sec 3):** Why should `ORDER BY score DESC` include a unique tie-breaker like `, id ASC` when using `LIMIT`/`OFFSET`? — (A) SQL requires 2 sort columns | (B) To guarantee deterministic page boundaries so rows never jump or repeat across pages | (C) To make `OFFSET` optional | (D) To remove `NULL`s *(Ans: **B** — Deterministic sorting ensures consistent pagination across pages.)*
* **SQL-B10 (Sec 4):** For column values `(10, 20, NULL)`, what does `AVG(col)` return? — (A) 10.0 | (B) 15.0 | (C) NULL | (D) 30.0 *(Ans: **B** — `AVG` skips `NULL` values and computes `(10 + 20) / 2 = 15.0`.)*
* **SQL-B11 (Sec 4):** Which clause runs FIRST logically in a grouped query? — (A) SELECT | (B) HAVING | (C) WHERE | (D) ORDER BY *(Ans: **C** — `WHERE` filters raw rows before `GROUP BY`, `HAVING`, `SELECT`, and `ORDER BY`.)*
* **SQL-B12 (Sec 4):** How do you safely prevent division-by-zero in `clicks * 100.0 / impressions`? — (A) COALESCE(impressions, 0) | (B) NULLIF(impressions, 0) | (C) TRIM(impressions) | (D) ABS(impressions) *(Ans: **B** — `NULLIF(impressions, 0)` turns `0` into `NULL` so division yields `NULL` cleanly.)*
* **SQL-B13 (Sec 5):** In `customers c LEFT JOIN orders o ON c.id = o.cust_id`, why does `WHERE o.status = 'paid'` break the `LEFT JOIN`? — (A) It sorts by status | (B) It filters out `NULL`-padded rows for customers with no orders, turning it into an `INNER JOIN` | (C) It duplicates rows | (D) It causes a syntax error *(Ans: **B** — Right-table predicates belong in the `ON` clause when you want to preserve unmatched left rows.)*
* **SQL-B14 (Sec 5):** Which set operator stacks two disjoint tables fastest without an extra deduplication pass? — (A) UNION | (B) UNION ALL | (C) INTERSECT | (D) EXCEPT *(Ans: **B** — `UNION ALL` concatenates results directly without deduplicating.)*
* **SQL-B15 (Sec 5):** A customer has 3 orders totaling \$300 and 2 support tickets. Joining `customers -> orders -> tickets` directly causes `SUM(orders.amount)` to report: — (A) \$300 | (B) \$600 | (C) \$150 | (D) \$900 *(Ans: **B** — Join fan-out repeats each order twice (once per ticket), inflating \$300 to \$600.)*

## Mid-Course Capstone — College Management Relational Database & Reporting Suite

*Unlocks: SQL & Database Management — Foundation / Basic Certification · Est. Time: 100 mins*

Design, populate, and query a normalized 5-table College Management Database (`departments`, `instructors`, `students`, `courses`, `enrollments`) in SQLite WASM with strict referential integrity, CRUD lifecycle scripts, and fan-out-safe analytics reports.

**Project Files & Architecture:**

* 01_schema.sql — Idempotent DDL with PRAGMA foreign_keys = ON, composite keys, CHECK constraints, and soft-delete columns.
* 02_seed_and_crud.sql — Multi-row inserts, ON CONFLICT upserts, safe WHERE updates, and soft-delete lifecycle.
* 03_analytics_reports.sql — Paginated student directory, GPA/grade CASE bucketing, monthly enrollment trends, and anti-join idle course detection.
* 04_integrity_tests.sql — Verification queries confirming zero orphans, accurate 0-enrollment counts, and fan-out-free department rollups.

**Core Requirements:**

* Enable `PRAGMA foreign_keys = ON;` and enforce `CHECK`, `UNIQUE`, `NOT NULL`, `DEFAULT`, and composite primary keys.
* Implement safe `UPDATE` and `ON CONFLICT DO UPDATE` upserts for grade corrections.
* Write a paginated, NULL-safe search query with deterministic `ORDER BY` tie-breaking.
* Build a department KPI report combining `courses` and `students` counts via pre-aggregated subqueries with zero fan-out.

| Grading Criterion | Weight |
| :--- | :---: |
| Normalized Schema, Keys, Foreign Keys & Constraints | 25% |
| Idempotent DDL, Upserts & Safe CRUD Lifecycle | 20% |
| Filtering, NULL Safety, Dates, Strings & Conditional CASE Logic | 25% |
| Multi-Table Joins, Anti-Join, Set Operations & Fan-Out Prevention | 30% |

## Plain-Language Glossary (Sections 1–5)

| Term | Definition | First Seen |
| :--- | :--- | :---: |
| **% Wildcard** | Matches zero, one, or many characters in a `LIKE` pattern. | `SQL-3.5` |
| **1-Based Indexing (SQL)** | `SUBSTR('SQL', 1, 2)` starts at index `1` (`'SQ'`), unlike Python/C's 0-based indexing. | `SQL-4.5` |
| **\_ Wildcard** | Matches any single character in a `LIKE` pattern. | `SQL-3.5` |
| **Aggregate Function** | A function (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) that collapses multiple rows into one summary value. | `SQL-4.1` |
| **ALTER TABLE** | DDL statement that adds, renames, or drops columns or renames a table in place. | `SQL-2.2` |
| **Anti-Join Pattern** | `LEFT JOIN right_tbl ON ... WHERE right_tbl.id IS NULL` — finds rows in the left table with zero matches on the right. | `SQL-5.2` |
| **Attribute (Column)** | A named vertical field storing one atomic property for every row in a table. | `SQL-1.2` |
| **Audit Trail** | A historical record of past entities and changes preserved for debugging or regulatory compliance. | `SQL-2.5` |
| **BETWEEN** | Inclusive range operator equivalent to `>= low AND <= high`. | `SQL-3.4` |
| **Candidate Key** | Any minimal set of columns capable of uniquely identifying a row; non-chosen ones become `UNIQUE` keys. | `SQL-1.3` |
| **CASE Expression** | SQL's conditional expression that returns different values based on boolean conditions. | `SQL-4.4` |
| **CAST** | Explicitly converts a value to a target type such as `REAL`, `INTEGER`, or `TEXT`. | `SQL-4.7` |
| **CHECK Constraint** | A boolean rule evaluated on every insert/update that rejects rows violating the condition. | `SQL-1.6` |
| **COALESCE** | Standard SQL function returning the first non-NULL argument from left to right. | `SQL-3.6` |
| **Column Alias** | A temporary display name given to a column or expression using `AS`. | `SQL-3.1` |
| **Composite Key** | A primary key formed by combining two or more columns together. | `SQL-1.3` |
| **Compound Predicate** | A `WHERE` condition combining multiple boolean tests with `AND`, `OR`, or `NOT`. | `SQL-3.3` |
| **Computed Column** | An expression evaluated per row at query time (e.g., `price * qty AS total`). | `SQL-3.1` |
| **Conditional Aggregation** | Nesting `CASE WHEN` inside `SUM` or `COUNT` to aggregate subsets into side-by-side columns. | `SQL-4.4` |
| **COUNT(\*) vs COUNT(col)** | `COUNT(*)` counts every row; `COUNT(col)` counts only rows where `col` is not `NULL`. | `SQL-4.1` |
| **COUNT(DISTINCT col)** | Counts the number of unique non-NULL values in a column. | `SQL-4.1` |
| **CROSS JOIN** | Produces every possible pair of rows (`M x N` Cartesian product) with no `ON` condition. | `SQL-5.3` |
| **CTAS** | `CREATE TABLE AS SELECT` — creates and populates a table directly from a query's output. | `SQL-2.1` |
| **Data Integrity** | The accuracy, completeness, and consistency of data enforced by schema rules. | `SQL-1.6` |
| **DDL** | Data Definition Language — SQL statements (`CREATE`, `ALTER`, `DROP`) that manage schema objects. | `SQL-2.1` |
| **Declarative Language** | A language like SQL where you describe the desired result rather than writing step-by-step loops. | `SQL-1.1` |
| **DEFAULT Constraint** | A fallback value automatically inserted when a column is omitted from an `INSERT` statement. | `SQL-1.6` |
| **Deterministic Sort** | An `ORDER BY` ending with a unique tie-breaker column so page boundaries never shift. | `SQL-3.7` |
| **DISTINCT** | Removes duplicate rows from the final projected result set. | `SQL-3.7` |
| **DML** | Data Manipulation Language — SQL statements (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) that operate on table rows. | `SQL-2.3` |
| **DROP TABLE** | Permanently deletes a table's schema and all of its rows. | `SQL-2.2` |
| **Duplicate Detection Pattern** | `SELECT col, COUNT(*) FROM tbl GROUP BY col HAVING COUNT(*) > 1`. | `SQL-4.3` |
| **EXCEPT** | Returns distinct rows from the first `SELECT` that do not appear in the second. | `SQL-5.5` |
| **excluded** | The special SQLite/PostgreSQL pseudo-row inside `DO UPDATE` holding the values that failed to insert. | `SQL-2.6` |
| **Foreign Key** | A column referencing the primary key of another table to maintain valid cross-table links. | `SQL-1.4` |
| **FULL OUTER JOIN** | Retains all rows from both left and right tables, filling unmatched columns on either side with `NULL`. | `SQL-5.3` |
| **GLOB** | SQLite's case-sensitive pattern operator using `*` and `?` wildcards. | `SQL-3.5` |
| **GROUP BY** | Partitions rows into groups sharing identical key values so aggregates run per group. | `SQL-4.2` |
| **Hard Delete** | Permanently removing rows from a table using `DELETE FROM`. | `SQL-2.5` |
| **HAVING** | Filters grouped buckets after `GROUP BY` using aggregate conditions like `COUNT(*) > 1`. | `SQL-4.3` |
| **Idempotent Script** | A script that produces the same end state whether run once or multiple times without error. | `SQL-2.1` |
| **IN Operator** | Tests whether a value matches any item in a parenthesized list or subquery. | `SQL-3.4` |
| **In-Place Expression Update** | Updating a column relative to its current value, e.g., `SET stock = stock - 1`. | `SQL-2.4` |
| **INNER JOIN** | Returns only rows that have matching key values in both joined tables. | `SQL-5.1` |
| **INSERT OR IGNORE** | SQLite shorthand that silently skips rows violating a uniqueness constraint. | `SQL-2.6` |
| **INSTR** | Returns the 1-based position of the first occurrence of a substring, or `0` if not found. | `SQL-4.5` |
| **INTERSECT** | Returns distinct rows that appear in both `SELECT` queries. | `SQL-5.5` |
| **IS NULL** | The only valid predicate for testing whether an expression is `NULL`. | `SQL-3.6` |
| **ISO-8601 Date** | Standard `'YYYY-MM-DD'` text format whose alphabetical sort order matches chronological order. | `SQL-1.5` |
| **Join Fan-Out** | Row multiplication caused by joining two independent 1-to-many tables directly, inflating `SUM` and `COUNT`. | `SQL-5.6` |
| **Join Predicate** | The `ON` condition linking a foreign key in one table to a primary key in another. | `SQL-5.1` |
| **JULIANDAY** | Converts a date to a continuous day count, making date subtraction trivial. | `SQL-4.6` |
| **LEFT JOIN** | Keeps all rows from the left table and pads unmatched right-table columns with `NULL`. | `SQL-5.2` |
| **Logical Execution Order** | SQL evaluates `FROM` -> `WHERE` -> `SELECT` -> `ORDER BY`, even though `SELECT` is written first. | `SQL-3.2` |
| **Multi-Column Grouping** | Grouping by a composite tuple such as `(region, category)` to produce granular rollups. | `SQL-4.2` |
| **Multi-Row Insert** | Inserting multiple comma-separated value tuples in a single `INSERT` statement. | `SQL-2.3` |
| **NOT IN NULL Trap** | If any value in a `NOT IN (...)` list is `NULL`, the entire predicate becomes UNKNOWN and returns zero rows. | `SQL-3.4` |
| **NULLIF(a, b)** | Returns `NULL` if `a = b`, otherwise returns `a`—the standard SQL guard against division by zero. | `SQL-4.7` |
| **ON DELETE CASCADE** | A foreign key action that automatically deletes dependent child rows when their parent row is deleted. | `SQL-1.4` |
| **Operator Precedence** | The binding priority of operators: `NOT` > `AND` > `OR`. | `SQL-3.3` |
| **Pagination (LIMIT/OFFSET)** | Slicing a sorted result set into fixed-size pages (`Page P = LIMIT size OFFSET (P-1)*size`). | `SQL-3.7` |
| **Pre-Aggregation Pattern** | Grouping child tables to the parent's grain before joining so every join is strictly 1-to-1. | `SQL-5.6` |
| **Predicate** | A condition in `WHERE` that evaluates to TRUE, FALSE, or UNKNOWN for each row. | `SQL-3.2` |
| **Primary Key** | The chosen unique, non-null identifier for every row in a table. | `SQL-1.3` |
| **Projection** | Choosing a specific subset of columns or computed expressions in a `SELECT` query. | `SQL-3.1` |
| **RDBMS** | Relational Database Management System — software that stores data in linked tables and enforces integrity rules. | `SQL-1.1` |
| **Referential Integrity** | The guarantee that every non-null foreign key value matches an existing parent row. | `SQL-1.4` |
| **RETURNING Clause** | Returns generated IDs, defaults, or modified rows directly from an `INSERT`, `UPDATE`, or `DELETE`. | `SQL-2.3` |
| **Schema** | The formal structural blueprint of a database: its tables, columns, data types, keys, and constraints. | `SQL-1.2` |
| **SELF JOIN** | Joining a table to itself via two distinct aliases to compare or link rows within the same table. | `SQL-5.4` |
| **Soft Delete** | Marking a row as inactive via a timestamp (`deleted_at`) or flag instead of physically deleting it. | `SQL-2.5` |
| **SQLite** | A lightweight, serverless, self-contained SQL database engine widely used in mobile apps, browsers, and embedded systems. | `SQL-1.1` |
| **Storage Class** | The actual underlying data format SQLite uses for a value: NULL, INTEGER, REAL, TEXT, or BLOB. | `SQL-1.5` |
| **STRFTIME** | Formats a date/time string using specifiers like `%Y` (year), `%m` (month), `%d` (day), `%w` (weekday). | `SQL-4.6` |
| **Symmetry Breaker (`a.id < b.id`)** | A condition in pairwise self-joins that prevents self-pairs `(A, A)` and duplicate mirror pairs `(B, A)`. | `SQL-5.4` |
| **Table Alias** | A short name like `c` for `customers` used to qualify columns (`c.name`) cleanly in joins. | `SQL-5.1` |
| **Table Grain** | What one row in a table represents (e.g., 1 row per customer vs 1 row per order). | `SQL-5.6` |
| **Three-Valued Logic** | SQL's truth system with `TRUE`, `FALSE`, and `UNKNOWN` (caused by `NULL`). | `SQL-3.6` |
| **TRUNCATE Pattern** | Removing all rows from a table while keeping its schema (`DELETE FROM tbl;` in SQLite). | `SQL-2.2` |
| **Tuple (Row)** | A single horizontal record in a table representing one entity instance. | `SQL-1.2` |
| **Type Affinity** | SQLite's recommended storage class for a column, attempting conversion when possible. | `SQL-1.5` |
| **UNION vs UNION ALL** | `UNION` removes duplicate rows (slower); `UNION ALL` keeps all rows (faster). | `SQL-5.5` |
| **UPDATE** | DML statement that modifies one or more column values in existing rows. | `SQL-2.4` |
| **Upsert** | An atomic 'insert or update on conflict' operation that inserts new rows and updates colliding ones. | `SQL-2.6` |
| **WHERE Guardrail** | A mandatory filtering predicate on `UPDATE`/`DELETE` to restrict changes to intended rows. | `SQL-2.4` |