# Track 3: SQL & Database Management (Queries to Database Engineering) — Advanced Certification Tier (Sections 6–10)

**Track ID:** `sql` | **Sections Covered:** 6–10 (Advanced Certification Tier) | **Total Lessons:** 31 | **Estimated Time:** 10–12 hrs | **Sandbox:** SQLite WASM (In-Browser SQL)

| Section | Title | Level & Difficulty | Lessons | Mini-Project |
| :---: | :--- | :--- | :---: | :--- |
| 6 | Subqueries, CTEs & Recursive Queries | Level 3 — Intermediate (Medium) | 6 | Org-Chart Hierarchy & Sales Funnel Pipeline |
| 7 | Window Functions & Analytical SQL | Level 4 — Advanced (Medium–Hard) | 6 | E-Commerce Cohort Retention & Rolling KPI Suite |
| 8 | Database Design, Normalization (1NF–BCNF) & Migrations | Level 4 — Advanced (Medium–Hard) | 6 | Hospital / Clinic Normalized Schema & Zero-Downtime Migration Plan |
| 9 | Transactions, ACID, Isolation & Concurrency (MVCC) | Level 4 — Advanced (Hard) | 6 | Atomic Banking Ledger with Optimistic Locking & Idempotent Transfers |
| 10 | Indexing, Query Optimization, Triggers & Security | Level 5 — Mastery (Hard) | 7 | Query Tuning Audit & Automated Audit-Trigger Suite |

## Section 6: Subqueries, CTEs & Recursive Queries

*Advanced Certification Tier · Level 3 — Intermediate · Medium · \~110 mins*

### SQL-6.1: Scalar & Multi-Row Subqueries (IN, Derived Tables)

**Difficulty:** Medium | **Duration:** 17 min | **Objective:** Embed scalar, multi-row (`IN`), and derived-table (`FROM (...)`) subqueries to answer multi-step questions in one query.

**Why It Matters:** A subquery is like asking a teammate to calculate the class average on a sticky note first, then using that exact number to find every student who scored above average. *Real-world use:* Finding products priced above their category average, filtering orders belonging to VIP customers, and aggregating over pre-filtered derived tables.

**Core Concept:** A **subquery** is a `SELECT` nested inside another query. A **scalar subquery** returns exactly 1 row and 1 column (usable in `SELECT` or `WHERE col > (...)`). A **multi-row subquery** returns 1 column with many rows (usable with `IN (...)`). A **derived table** sits in the `FROM (...) AS sub` clause so the outer query can aggregate or filter its result.

**Visual Trace Spec (`subquery-eval-trace`):**

* Step 1 — **Inner Query Runs**: `SELECT AVG(salary) FROM emps` computes `90000.0`.
* Step 2 — **Substitute Scalar**: Outer `WHERE salary > 90000.0` filters rows cleanly.
* Step 3 — **Emit Result**: Returns only above-average earners.

**Syntax & Code Example:**

```sql
CREATE TABLE emps (name TEXT, salary INTEGER);
INSERT INTO emps VALUES ('Asha', 110000), ('Dev', 80000), ('Kiran', 95000), ('Sam', 75000);
SELECT name, salary
FROM emps
WHERE salary > (SELECT AVG(salary) FROM emps)
ORDER BY salary DESC;
```

* Line 5: Inner scalar subquery computes the overall average (`90000.0`) before the outer `WHERE` compares each row.

**Common Mistake — Returning multiple rows from a scalar subquery used with `=` or `>`:** Equality (`=`) expects a single scalar value; use `IN (...)` whenever the inner query can return multiple rows.

```sql
-- Avoid:
SELECT * FROM emps WHERE dept_id = (SELECT id FROM depts WHERE loc = 'India'); -- Fails if 2+ depts match!
-- Use:
SELECT * FROM emps WHERE dept_id IN (SELECT id FROM depts WHERE loc = 'India');
```

**Quick Check (Active Recall):**

1. In the `emps` example (`110k, 80k, 95k, 75k`), which employees are returned? — (A) Only Asha | (B) Asha and Kiran | (C) Dev and Sam | (D) All 4\
   *Answer:* **B** — The average is `90000.0`; both Asha (`110000`) and Kiran (`95000`) exceed it.
2. Which operator should replace `=` when an inner subquery can return multiple rows? — (A) BETWEEN | (B) IN | (C) LIKE | (D) AS\
   *Answer:* **B** — `IN (...)` checks membership against any number of rows returned by the subquery.

**Graduated Coding Practice:**

* **\[Easy\] Products Above Average Price:** Create `products(name TEXT, price INTEGER)`, seed `('Pen', 10)`, `('Book', 40)`, `('Bag', 70)`. Return `name, price` for products priced strictly above the average price. *(Input: 3 products (avg = 40). Output: `Bag | 70`. Constraints: Use a scalar subquery in `WHERE`.)*
  * Sample 1: Input `10, 40, 70` -> Output `Bag|70`
  * Sample 2: Input `Average 40 excluded` -> Output `1 row`
  * *Hints:* `WHERE price > (SELECT AVG(price) FROM products)`.

  ```sql
  
  ```

CREATE TABLE products (name TEXT, price INTEGER); INSERT INTO products VALUES ('Pen', 10), ('Book', 40), ('Bag', 70); SELECT name, price FROM products WHERE price > (SELECT AVG(price) FROM products);

````
- **[Medium] Orders by VIP Customers with IN Subquery:** Create `customers(id INTEGER, tier TEXT)` (`(1,'VIP'), (2,'Std'), (3,'VIP')`) and `orders(id INTEGER, cust_id INTEGER, amt INTEGER)` (`(10,1,200), (11,2,150), (12,3,300)`). Return `id, amt` of orders placed by `'VIP'` customers using an `IN` subquery ordered by `id`. *(Input: 3 customers, 3 orders. Output: `10|200` and `12|300`. Constraints: Use `WHERE cust_id IN (SELECT id FROM customers WHERE tier = 'VIP')`.)*
- Sample 1: Input `VIP ids 1 and 3` -> Output `10|200 / 12|300`
- Sample 2: Input `Row count` -> Output `2 rows`
- *Hints:* `WHERE cust_id IN (SELECT id FROM customers WHERE tier = 'VIP')`.
```sql
CREATE TABLE customers (id INTEGER, tier TEXT);
CREATE TABLE orders (id INTEGER, cust_id INTEGER, amt INTEGER);
INSERT INTO customers VALUES (1, 'VIP'), (2, 'Std'), (3, 'VIP');
INSERT INTO orders VALUES (10, 1, 200), (11, 2, 150), (12, 3, 300);
SELECT id, amt FROM orders WHERE cust_id IN (SELECT id FROM customers WHERE tier = 'VIP') ORDER BY id;
````

* **\[Hard\] Average of Department Totals (Derived Table):** Create `sales(dept TEXT, amt INTEGER)`, seed `('A', 100), ('A', 50), ('B', 250)`. Using a derived table in `FROM` that computes per-department sums (`150` and `250`), return `AVG(dept_total) AS avg_dept_rev` (`200.0`). *(Input: 3 sales across 2 depts. Output: `200.0`. Constraints: Aggregate inside a derived table, then `AVG` in the outer query.)*
  * Sample 1: Input `Dept A=150, Dept B=250` -> Output `200.0`
  * Sample 2: Input `Two-level aggregate` -> Output `1 row`
  * *Hints:* `SELECT AVG(dept_total) FROM (SELECT dept, SUM(amt) AS dept_total FROM sales GROUP BY dept) sub;`

  ```sql
  
  ```

CREATE TABLE sales (dept TEXT, amt INTEGER); INSERT INTO sales VALUES ('A', 100), ('A', 50), ('B', 250); SELECT AVG(dept_total) AS avg_dept_rev FROM (SELECT dept, SUM(amt) AS dept_total FROM sales GROUP BY dept) sub;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the scalar-vs-multi-row subquery bug when multiple departments exist in `'Chennai'`.
```sql
SELECT name FROM emps WHERE dept_id = (SELECT id FROM depts WHERE city = 'Chennai');
````

*Fix & Explanation:* Use `IN` instead of `=` because multiple departments can share the same city.

### SQL-6.2: Correlated Subqueries & EXISTS / NOT EXISTS (Null-Safe Anti-Join)

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Write correlated subqueries and use `EXISTS` / `NOT EXISTS` for fast, NULL-safe semi-joins and anti-joins.

**Why It Matters:** Unlike a regular subquery that runs once up front, a correlated subquery is like checking each student's score against *their own department's* average—and `EXISTS` stops searching the instant it finds the first match. *Real-world use:* Finding customers who placed at least one order (`EXISTS`) or zero orders (`NOT EXISTS`) without falling into the `NOT IN (NULL)` trap.

**Core Concept:** A **correlated subquery** references a column from the outer query (`WHERE e2.dept = e1.dept`), evaluating logically per outer row. `EXISTS (SELECT 1 FROM ...)` returns `TRUE` as soon as **any** row matches (short-circuiting without duplicating outer rows!). Better yet, **`NOT EXISTS` is 100% immune to the `NULL` trap** that breaks `NOT IN`.

**Visual Trace Spec (`exists-shortcircuit-trace`):**

* Step 1 — **Outer Row**: Examines customer `c.id = 1` ('Asha').
* Step 2 — **Correlated Probe**: `EXISTS (SELECT 1 FROM orders o WHERE o.cust_id = c.id)` finds order 101 and short-circuits to `TRUE`.
* Step 3 — **NULL-Safe NOT EXISTS**: Even if `orders.cust_id` contains `NULL`s, `NOT EXISTS` accurately identifies unmatched customers.

**Syntax & Code Example:**

```sql
CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, cust_id INTEGER);
INSERT INTO customers VALUES (1, 'Asha'), (2, 'Dev'), (3, 'Kiran');
INSERT INTO orders VALUES (101, 1), (102, NULL);
SELECT c.name
FROM customers c
WHERE NOT EXISTS (
    SELECT 1 FROM orders o WHERE o.cust_id = c.id
)
ORDER BY c.name;
```

* Line 4: Notice `orders` contains a `NULL` `cust_id`—which would break `NOT IN`!
* Line 7: `NOT EXISTS` safely returns `'Dev'` and `'Kiran'` despite the `NULL`.

**Common Mistake — Using `NOT IN (SELECT nullable_col ...)` instead of `NOT EXISTS`:** A single `NULL` in the subquery makes `NOT IN` evaluate to UNKNOWN for every outer row; `NOT EXISTS` checks row existence directly and never suffers this bug.

```sql
-- Avoid:
SELECT name FROM customers WHERE id NOT IN (SELECT cust_id FROM orders); -- Returns 0 rows if any cust_id is NULL!
-- Use:
SELECT c.name FROM customers c WHERE NOT EXISTS (SELECT 1 FROM orders o WHERE o.cust_id = c.id);
```

**Quick Check (Active Recall):**

1. Why does `SELECT 1` inside `EXISTS (SELECT 1 FROM ...)` work identically to `SELECT *`? — (A) `EXISTS` only tests whether at least one row matches, ignoring column values | (B) `SELECT 1` sorts rows | (C) `SELECT *` is illegal in `EXISTS` | (D) `SELECT 1` returns the count\
   *Answer:* **A** — `EXISTS` only cares about presence of a matching row, so `SELECT 1` is a clean idiom.
2. Which anti-join pattern is completely safe even when the child foreign key column contains `NULL`s? — (A) `NOT IN (SELECT fk FROM child)` | (B) `NOT EXISTS (SELECT 1 FROM child WHERE child.fk = parent.id)` | (C) `!= ALL` | (D) `CROSS JOIN`\
   *Answer:* **B** — `NOT EXISTS` is immune to three-valued `NULL` traps.

**Graduated Coding Practice:**

* **\[Easy\] Active Customers with EXISTS:** Create `customers(id INTEGER, name TEXT)` (`(1,'Asha'),(2,'Dev'),(3,'Kiran')`) and `orders(id INTEGER, cust_id INTEGER)` (`(1,1),(2,1),(3,3)`). Return customer names who have at least 1 order using `EXISTS` (without duplicating Asha), ordered by `name`. *(Input: 3 customers, 3 orders. Output: `Asha` and `Kiran` (each once). Constraints: Use `EXISTS`.)*
  * Sample 1: Input `Asha has 2 orders` -> Output `Asha / Kiran`
  * Sample 2: Input `No duplicates` -> Output `2 rows`
  * *Hints:* `WHERE EXISTS (SELECT 1 FROM orders o WHERE o.cust_id = c.id)`.

  ```sql
  
  ```

CREATE TABLE customers (id INTEGER, name TEXT); CREATE TABLE orders (id INTEGER, cust_id INTEGER); INSERT INTO customers VALUES (1, 'Asha'), (2, 'Dev'), (3, 'Kiran'); INSERT INTO orders VALUES (1, 1), (2, 1), (3, 3); SELECT c.name FROM customers c WHERE EXISTS (SELECT 1 FROM orders o WHERE o.cust_id = c.id) ORDER BY c.name;

````
- **[Medium] Above Own-Department Average (Correlated Subquery):** Create `emps(name TEXT, dept TEXT, sal INTEGER)`, seed `('Asha','Eng',120)`, `('Dev','Eng',80)`, `('Kiran','HR',70)`, `('Sam','HR',50)`. Return `name, dept, sal` for employees earning strictly above their own department's average. *(Input: Eng avg=100, HR avg=60. Output: `Asha|Eng|120` and `Kiran|HR|70`. Constraints: Use a correlated scalar subquery.)*
- Sample 1: Input `4 employees` -> Output `Asha|Eng|120 / Kiran|HR|70`
- Sample 2: Input `Row count` -> Output `2 rows`
- *Hints:* `WHERE e1.sal > (SELECT AVG(e2.sal) FROM emps e2 WHERE e2.dept = e1.dept)`.
```sql
CREATE TABLE emps (name TEXT, dept TEXT, sal INTEGER);
INSERT INTO emps VALUES ('Asha', 'Eng', 120), ('Dev', 'Eng', 80), ('Kiran', 'HR', 70), ('Sam', 'HR', 50);
SELECT e1.name, e1.dept, e1.sal
FROM emps e1
WHERE e1.sal > (SELECT AVG(e2.sal) FROM emps e2 WHERE e2.dept = e1.dept)
ORDER BY e1.name;
````

* **\[Hard\] NULL-Safe Unassigned Mentors with NOT EXISTS:** Create `mentors(id INTEGER, name TEXT)` (`(1,'Prof A'),(2,'Prof B')`) and `students(id INTEGER, mentor_id INTEGER)` (`(10,1),(11,NULL)`). Return mentors with zero assigned students using `NOT EXISTS`. *(Input: Student 11 has NULL mentor_id. Output: `Prof B`. Constraints: Must work despite `NULL` in `students.mentor_id`.)*
  * Sample 1: Input `Prof A assigned, NULL present` -> Output `Prof B`
  * Sample 2: Input `Count` -> Output `1 row`
  * *Hints:* `WHERE NOT EXISTS (SELECT 1 FROM students s WHERE s.mentor_id = m.id)`.

  ```sql
  
  ```

CREATE TABLE mentors (id INTEGER, name TEXT); CREATE TABLE students (id INTEGER, mentor_id INTEGER); INSERT INTO mentors VALUES (1, 'Prof A'), (2, 'Prof B'); INSERT INTO students VALUES (10, 1), (11, NULL); SELECT m.name FROM mentors m WHERE NOT EXISTS (SELECT 1 FROM students s WHERE s.mentor_id = m.id);

````
**Debugging Drill (Spot & Fix the Bug):** Replace the `NULL`-fragile `NOT IN` query with `NOT EXISTS`.
```sql
SELECT id FROM products WHERE id NOT IN (SELECT product_id FROM order_items);
````

*Fix & Explanation:* `NOT EXISTS` avoids returning 0 rows if `order_items.product_id` contains any `NULL`.

### SQL-6.3: Common Table Expressions (WITH CTEs) & Multi-Step Pipelines

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Structure complex multi-step analytics queries into readable, top-to-bottom pipelines using `WITH` CTEs.

**Why It Matters:** Deeply nested subqueries read inside-out like Russian nesting dolls; a **CTE (`WITH`)** turns them into clean, named chapters you read top-to-bottom like a recipe. *Real-world use:* Analytics engineers chain 3–5 CTEs (`clean_orders -> customer_totals -> vip_segments`) to keep production SQL maintainable and reviewable.

**Core Concept:** A **Common Table Expression (CTE)** defines a named temporary result set scoped to a single statement: `WITH step1 AS (...), step2 AS (SELECT ... FROM step1) SELECT ... FROM step2;`. Notice there is only **one `WITH` keyword** at the top, followed by comma-separated CTEs. A CTE can also be referenced multiple times in the final query.

**Visual Trace Spec (`cte-pipeline-flow`):**

* Step 1 — **CTE 1: paid_orders**: Filters `status = 'paid'` and computes per-customer spend.
* Step 2 — **CTE 2: avg_spend**: Computes overall average customer spend across `paid_orders`.
* Step 3 — **Final SELECT**: Joins `paid_orders` against `avg_spend` to flag above-average buyers.

**Syntax & Code Example:**

```sql
CREATE TABLE orders (cust TEXT, status TEXT, amt INTEGER);
INSERT INTO orders VALUES ('Asha', 'paid', 150), ('Asha', 'paid', 100), ('Dev', 'paid', 90), ('Kiran', 'cancelled', 500);
WITH cust_spend AS (
    SELECT cust, SUM(amt) AS total_spend
    FROM orders
    WHERE status = 'paid'
    GROUP BY cust
),
avg_metric AS (
    SELECT AVG(total_spend) AS avg_spend FROM cust_spend
)
SELECT c.cust, c.total_spend, a.avg_spend
FROM cust_spend c
CROSS JOIN avg_metric a
WHERE c.total_spend > a.avg_spend;
```

* Line 3: First CTE computes paid spend per customer (`Asha=250`, `Dev=90`).
* Line 9: Second CTE references `cust_spend` to compute the mean (`170.0`).
* Line 12: Final query cleanly selects only customers above `avg_spend` (`Asha`).

**Common Mistake — Repeating the `WITH` keyword before a second CTE:** `WITH` appears only once at the start of the statement; separate additional CTEs with commas.

```sql
-- Avoid:
WITH a AS (SELECT 1), WITH b AS (SELECT 2) SELECT * FROM a, b; -- Syntax error!
-- Use:
WITH a AS (SELECT 1), b AS (SELECT 2) SELECT * FROM a, b;
```

**Quick Check (Active Recall):**

1. How long does a CTE exist? — (A) Permanently on disk like a table | (B) Only for the duration of the single SQL statement that defines it | (C) Until the database restarts | (D) Only inside triggers\
   *Answer:* **B** — CTEs are statement-scoped temporary named queries.
2. How do you define two CTEs in the same query? — (A) Write `WITH` twice | (B) Write `WITH` once and separate CTEs with a comma | (C) Separate them with a semicolon | (D) Use `JOIN WITH`\
   *Answer:* **B** — Use `WITH cte1 AS (...), cte2 AS (...) SELECT ...;`.

**Graduated Coding Practice:**

* **\[Easy\] Clean Revenue CTE:** Create `orders(region TEXT, status TEXT, amt INTEGER)`, seed `('N','paid',100), ('N','paid',50), ('S','refunded',200), ('S','paid',80)`. Write a CTE `paid` filtering `status = 'paid'`, then select `region, SUM(amt) AS rev` from `paid` ordered by `region`. *(Input: 4 orders. Output: `N|150` and `S|80`. Constraints: Use `WITH paid AS (...)`.)*
  * Sample 1: Input `4 orders` -> Output `N|150 / S|80`
  * Sample 2: Input `Refunded excluded` -> Output `2 rows`
  * *Hints:* `WITH paid AS (SELECT region, amt FROM orders WHERE status = 'paid')`.

  ```sql
  
  ```

CREATE TABLE orders (region TEXT, status TEXT, amt INTEGER); INSERT INTO orders VALUES ('N', 'paid', 100), ('N', 'paid', 50), ('S', 'refunded', 200), ('S', 'paid', 80); WITH paid AS ( SELECT region, amt FROM orders WHERE status = 'paid' ) SELECT region, SUM(amt) AS rev FROM paid GROUP BY region ORDER BY region;

````
- **[Medium] Chained Two-CTE Share of Total:** Create `sales(cat TEXT, amt INTEGER)`, seed `('Books', 100), ('Tech', 300)`. Use CTE 1 `cat_rev` for per-category totals and CTE 2 `grand` for total revenue, then output `cat, rev, ROUND(rev * 100.0 / total_rev, 1) AS share_pct` ordered by `cat`. *(Input: Books=100, Tech=300. Output: `Books|100|25.0` and `Tech|300|75.0`. Constraints: Chain 2 CTEs under one `WITH`.)*
- Sample 1: Input `100 and 300` -> Output `Books|100|25.0 / Tech|300|75.0`
- Sample 2: Input `Shares sum to 100%` -> Output `25.0 + 75.0`
- *Hints:* `WITH cat_rev AS (...), grand AS (SELECT SUM(rev) AS total_rev FROM cat_rev)`.
```sql
CREATE TABLE sales (cat TEXT, amt INTEGER);
INSERT INTO sales VALUES ('Books', 100), ('Tech', 300);
WITH cat_rev AS (
  SELECT cat, SUM(amt) AS rev FROM sales GROUP BY cat
),
grand AS (
  SELECT SUM(rev) AS total_rev FROM cat_rev
)
SELECT c.cat, c.rev, ROUND(c.rev * 100.0 / g.total_rev, 1) AS share_pct
FROM cat_rev c CROSS JOIN grand g
ORDER BY c.cat;
````

* **\[Hard\] Reuse a Single CTE for Min and Max Comparison:** Create `emps(dept TEXT, sal INTEGER)`, seed `('Eng', 100), ('Eng', 140), ('HR', 60), ('HR', 80), ('Ops', 90)`. Define one CTE `dept_avg` computing `AVG(sal)` per dept, and return the department(s) whose average equals the maximum department average (`Eng | 120.0`). *(Input: 3 departments. Output: `Eng | 120.0`. Constraints: Reference `dept_avg` twice in the final query.)*
  * Sample 1: Input `Eng=120, HR=70, Ops=90` -> Output `Eng|120.0`
  * Sample 2: Input `Max dept` -> Output `1 row`
  * *Hints:* Reference `dept_avg` in both `FROM` and `WHERE avg_sal = (SELECT MAX(avg_sal) FROM dept_avg)`.

  ```sql
  
  ```

CREATE TABLE emps (dept TEXT, sal INTEGER); INSERT INTO emps VALUES ('Eng', 100), ('Eng', 140), ('HR', 60), ('HR', 80), ('Ops', 90); WITH dept_avg AS ( SELECT dept, AVG(sal) AS avg_sal FROM emps GROUP BY dept ) SELECT dept, avg_sal FROM dept_avg WHERE avg_sal = (SELECT MAX(avg_sal) FROM dept_avg);

````
**Debugging Drill (Spot & Fix the Bug):** Fix the syntax error caused by repeating `WITH` for the second CTE.
```sql
WITH a AS (SELECT 10 AS x), WITH b AS (SELECT x * 2 AS y FROM a) SELECT * FROM b;
````

*Fix & Explanation:* Only write `WITH` once at the start; separate multiple CTEs with commas.

### SQL-6.4: Recursive CTEs (WITH RECURSIVE) for Sequences, Trees & Org Charts

**Difficulty:** Medium–Hard | **Duration:** 20 min | **Objective:** Generate numeric/date series and traverse arbitrary-depth tree hierarchies using `WITH RECURSIVE`.

**Why It Matters:** A recursive CTE is like climbing a family tree or counting from 1 to 10: you start at the anchor (root or `1`), then repeatedly apply one step (`parent -> child` or `n -> n + 1`) until a stopping condition halts the loop. *Real-world use:* Generating continuous calendar date tables (for filling zero-sales days), expanding multi-level org charts, bill-of-materials parts trees, and nested comment threads.

**Core Concept:** A **Recursive CTE** (`WITH RECURSIVE name(...) AS (...)`) has two parts joined by `UNION ALL` (or `UNION` to guard against cycles): (1) the **Anchor Member** (base rows), and (2) the **Recursive Member** that queries `name` itself and advances toward a **termination condition** (`WHERE n < 5` or no more child rows). Without a termination condition, recursion loops forever!

**Visual Trace Spec (`recursive-cte-tree`):**

* Step 1 — **Anchor (Level 0)**: Selects CEO `Asha (id=1, depth=0)`.
* Step 2 — **Iteration 1 (Level 1)**: Joins `staff` where `manager_id = 1` -> finds `Dev (depth=1)`.
* Step 3 — **Iteration 2 (Level 2)**: Joins `staff` where `manager_id = 2` -> finds `Meera (depth=2)`; next step empty -> halt.

**Syntax & Code Example:**

```sql
CREATE TABLE org (id INTEGER PRIMARY KEY, name TEXT, mgr_id INTEGER);
INSERT INTO org VALUES (1, 'Asha', NULL), (2, 'Dev', 1), (3, 'Meera', 2);
WITH RECURSIVE tree(id, name, depth, path) AS (
    SELECT id, name, 0, name FROM org WHERE mgr_id IS NULL
    UNION ALL
    SELECT o.id, o.name, t.depth + 1, t.path || ' > ' || o.name
    FROM org o
    INNER JOIN tree t ON o.mgr_id = t.id
)
SELECT id, name, depth, path FROM tree ORDER BY depth, id;
```

* Line 4: Anchor member starts at the root (`mgr_id IS NULL`) with `depth = 0`.
* Line 6: Recursive member steps down each reporting edge, incrementing `depth` and extending `path`.

**Common Mistake — Omitting a termination bound in a numeric `WITH RECURSIVE` generator:** A recursive CTE only stops when the recursive step produces 0 rows; always include a `WHERE` bound.

```sql
-- Avoid:
WITH RECURSIVE nums(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM nums) SELECT * FROM nums;
-- Infinite recursion!
-- Use:
WITH RECURSIVE nums(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM nums WHERE n < 10) SELECT * FROM nums;
```

**Quick Check (Active Recall):**

1. In the `org` example, what is `path` for `'Meera'`? — (A) 'Meera' | (B) 'Dev > Meera' | (C) 'Asha > Dev > Meera' | (D) NULL\
   *Answer:* **C** — Each recursive step appends `' > ' || o.name`, building `'Asha > Dev > Meera'`.
2. What happens if a recursive CTE has no stopping condition? — (A) It stops after 1 row | (B) It loops indefinitely until hitting an engine/memory limit | (C) It automatically stops at 100 | (D) It deletes the table\
   *Answer:* **B** — Always include a `WHERE` termination condition (or acyclic tree structure).

**Graduated Coding Practice:**

* **\[Easy\] Generate Numbers 1 to 5:** Use `WITH RECURSIVE` to generate integers `1, 2, 3, 4, 5` in a column `n`. *(Input: No tables required. Output: 5 rows: `1, 2, 3, 4, 5`. Constraints: Use `WHERE n < 5` to stop cleanly.)*
  * Sample 1: Input `1..5` -> Output `1 / 2 / 3 / 4 / 5`
  * Sample 2: Input `Count` -> Output `5 rows`
  * *Hints:* `WITH RECURSIVE nums(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM nums WHERE n < 5) SELECT n FROM nums;`

  ```sql
  
  ```

WITH RECURSIVE nums(n) AS ( SELECT 1 UNION ALL SELECT n + 1 FROM nums WHERE n < 5 ) SELECT n FROM nums;

````
- **[Medium] Generate a 5-Day Date Spine:** Use `WITH RECURSIVE` and `DATE(d, '+1 day')` to generate 5 consecutive dates from `'2026-05-01'` to `'2026-05-05'`. *(Input: Start `'2026-05-01'`, end `'2026-05-05'`. Output: 5 ISO-8601 date rows. Constraints: Use `WHERE d < '2026-05-05'`.)*
- Sample 1: Input `May 1..May 5` -> Output `2026-05-01 .. 2026-05-05`
- Sample 2: Input `Row count` -> Output `5 rows`
- *Hints:* `SELECT DATE(d, '+1 day') FROM dates WHERE d < '2026-05-05'`.
```sql
WITH RECURSIVE dates(d) AS (
  SELECT '2026-05-01'
  UNION ALL
  SELECT DATE(d, '+1 day') FROM dates WHERE d < '2026-05-05'
)
SELECT d FROM dates;
````

* **\[Hard\] Subtree Depth Calculation from Any Manager:** Create `org(id INTEGER, name TEXT, mgr_id INTEGER)`, seed `(1,'CEO',NULL), (2,'VP',1), (3,'Lead',2), (4,'Dev',3), (5,'OtherVP',1)`. Starting from `VP` (`id = 2`), use `WITH RECURSIVE` to list `VP` and all reports beneath `VP` with relative `lvl` (`0, 1, 2`). *(Input: 5-node org tree; root at id=2. Output: `VP|0`, `Lead|1`, `Dev|2`. Constraints: Exclude `CEO` and `OtherVP`.)*
  * Sample 1: Input `Subtree of id=2` -> Output `VP|0 / Lead|1 / Dev|2`
  * Sample 2: Input `Row count` -> Output `3 rows`
  * *Hints:* Anchor `SELECT id, name, 0 FROM org WHERE id = 2`.

  ```sql
  
  ```

CREATE TABLE org (id INTEGER, name TEXT, mgr_id INTEGER); INSERT INTO org VALUES (1, 'CEO', NULL), (2, 'VP', 1), (3, 'Lead', 2), (4, 'Dev', 3), (5, 'OtherVP', 1); WITH RECURSIVE sub(id, name, lvl) AS ( SELECT id, name, 0 FROM org WHERE id = 2 UNION ALL SELECT o.id, o.name, s.lvl + 1 FROM org o INNER JOIN sub s ON o.mgr_id = s.id ) SELECT name, lvl FROM sub ORDER BY lvl;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the off-by-one bound so this CTE generates `1..5` instead of `1..6`.
```sql
WITH RECURSIVE nums(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM nums WHERE n <= 5) SELECT n FROM nums;
````

*Fix & Explanation:* When `n = 5`, `n <= 5` is still TRUE, emitting `5 + 1 = 6`. Use `WHERE n < 5` to stop at `5`.

### SQL-6.5: Views (CREATE VIEW, Readability, Virtual Security Layers & Limitations)

**Difficulty:** Medium | **Duration:** 16 min | **Objective:** Encapsulate recurring joins and business logic into reusable `CREATE VIEW` definitions and understand live virtual evaluation.

**Why It Matters:** A SQL **View** is like a saved browser bookmark to a complex query: it stores the query definition—not a copy of the data—so every time you read it, you see fresh live data. *Real-world use:* Exposing a `public_users` view that hides `password_hash` and `ssn` columns, or centralizing `active_revenue_orders` logic so every dashboard agrees on the definition.

**Core Concept:** `CREATE VIEW IF NOT EXISTS view_name AS SELECT ...;` creates a **virtual table**. Because views execute their underlying `SELECT` on every read, they always reflect live updates in base tables (zero staleness). In SQLite, standard views are read-only (you cannot directly `INSERT`/`UPDATE` a view without an `INSTEAD OF` trigger), and stacking too many nested views can hide expensive joins.

**Visual Trace Spec (`view-expansion-trace`):**

* Step 1 — **Create View**: `v_active_users` hides `password_hash` and filters `deleted_at IS NULL`.
* Step 2 — **Base Table Mutates**: A new active user is inserted into `users`.
* Step 3 — **Query View**: `SELECT * FROM v_active_users;` immediately shows the new user without exposing `password_hash`.

**Syntax & Code Example:**

```sql
CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT, email TEXT, password_hash TEXT, deleted_at TEXT);
INSERT INTO users VALUES (1, 'Asha', 'a@x.com', 'hash123', NULL), (2, 'Dev', 'd@x.com', 'hash456', '2026-05-01');
CREATE VIEW IF NOT EXISTS v_public_users AS
SELECT id, name, email FROM users WHERE deleted_at IS NULL;
SELECT * FROM v_public_users;
```

* Line 3: Defines `v_public_users` hiding `password_hash` and filtering out soft-deleted rows.
* Line 5: Consumers query `v_public_users` like any table and see only active safe columns.

**Common Mistake — Assuming a standard `VIEW` caches results on disk for speed:** A normal view is a virtual macro expanded at query time, not a physical cache.

```sql
-- Avoid:
CREATE VIEW v_heavy_agg AS SELECT ... FROM huge_table GROUP BY ...;
-- Recomputes the entire aggregation on EVERY query!
-- Use:
-- Standard views improve clarity/security; use indexes or summary tables for heavy caching.
```

**Quick Check (Active Recall):**

1. If you insert a new active row into `users` AFTER creating `v_public_users`, will `SELECT * FROM v_public_users;` include it? — (A) No, you must recreate the view | (B) Yes, views read live data from underlying tables on every query | (C) Only after restarting SQLite | (D) It throws an error\
   *Answer:* **B** — Views are virtual queries evaluated live at read time.
2. Which two problems do standard SQL Views solve best? — (A) Hiding sensitive columns and centralizing reusable business query logic | (B) Compressing binary files | (C) Replacing primary keys | (D) Eliminating indexes\
   *Answer:* **A** — Views act as clean abstraction and column-hiding layers.

**Graduated Coding Practice:**

* **\[Easy\] Create a Paid Orders View:** Create `orders(id INTEGER, status TEXT, amt INTEGER)`, seed `(1,'paid',100), (2,'cancelled',50), (3,'paid',200)`, create view `v_paid_orders` selecting `id, amt` where `status = 'paid'`, and select `SUM(amt) AS total` from `v_paid_orders`. *(Input: 3 orders. Output: `300`. Constraints: Query the view, not the base table, for the final sum.)*
  * Sample 1: Input `100 + 200` -> Output `300`
  * Sample 2: Input `Cancelled excluded` -> Output `1 row`
  * *Hints:* `CREATE VIEW IF NOT EXISTS v_paid_orders AS SELECT id, amt FROM orders WHERE status = 'paid';`

  ```sql
  
  ```

CREATE TABLE orders (id INTEGER, status TEXT, amt INTEGER); INSERT INTO orders VALUES (1, 'paid', 100), (2, 'cancelled', 50), (3, 'paid', 200); CREATE VIEW IF NOT EXISTS v_paid_orders AS SELECT id, amt FROM orders WHERE status = 'paid'; SELECT SUM(amt) AS total FROM v_paid_orders;

````
- **[Medium] Verify Live Reflection in a View:** Create `products(id INTEGER, name TEXT, active INTEGER)`, create view `v_active_products` selecting `name` where `active = 1`, THEN insert `(1, 'Pen', 1)` and `(2, 'Old', 0)`, and query `v_active_products`. *(Input: Rows inserted AFTER view creation. Output: `Pen`. Constraints: Create the view before inserting rows.)*
- Sample 1: Input `Insert after CREATE VIEW` -> Output `Pen`
- Sample 2: Input `Live data` -> Output `1 row`
- *Hints:* Order: `CREATE TABLE`, `CREATE VIEW`, `INSERT`, `SELECT`.
```sql
CREATE TABLE products (id INTEGER, name TEXT, active INTEGER);
CREATE VIEW IF NOT EXISTS v_active_products AS SELECT name FROM products WHERE active = 1;
INSERT INTO products VALUES (1, 'Pen', 1), (2, 'Old', 0);
SELECT * FROM v_active_products;
````

* **\[Hard\] Drop and Replace a Reporting View:** Create `sales(region TEXT, amt INTEGER)` (`('N', 100), ('S', 200)`), create `v_reg`, then drop it cleanly with `DROP VIEW IF EXISTS v_reg;` and recreate it including `COUNT(*) AS cnt, SUM(amt) AS total`, then query `v_reg` ordered by `region`. *(Input: 2 sales. Output: `N|1|100` and `S|1|200`. Constraints: Use `DROP VIEW IF EXISTS` before recreating.)*
  * Sample 1: Input `Updated view definition` -> Output `N|1|100 / S|1|200`
  * Sample 2: Input `Row count` -> Output `2 rows`
  * *Hints:* `DROP VIEW IF EXISTS v_reg; CREATE VIEW v_reg AS ...`

  ```sql
  
  ```

CREATE TABLE sales (region TEXT, amt INTEGER); INSERT INTO sales VALUES ('N', 100), ('S', 200); CREATE VIEW v_reg AS SELECT region FROM sales; DROP VIEW IF EXISTS v_reg; CREATE VIEW v_reg AS SELECT region, COUNT(\*) AS cnt, SUM(amt) AS total FROM sales GROUP BY region; SELECT \* FROM v_reg ORDER BY region;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the PostgreSQL-only syntax so it works cleanly in SQLite.
```sql
CREATE OR REPLACE VIEW v_items AS SELECT * FROM items;
````

*Fix & Explanation:* SQLite does not implement `CREATE OR REPLACE VIEW`; use `DROP VIEW IF EXISTS` followed by `CREATE VIEW`.

### SQL-6.6: Subquery vs CTE vs Join — Choosing the Cleanest Pattern

**Difficulty:** Medium | **Duration:** 21 min | **Objective:** Choose between `JOIN`, `EXISTS`, scalar subqueries, and `WITH` CTEs based on readability, cardinality, and performance.

**Why It Matters:** You can open a box with scissors, a box cutter, or your hands—similarly, SQL often offers 3 ways to write the same logic, and picking the right pattern keeps queries bug-free and fast. *Real-world use:* Code reviews in data teams look for `EXISTS` for presence checks (avoiding accidental fan-out), `JOIN` when columns from both tables are needed, and `WITH` CTEs for multi-stage transformations.

**Core Concept:** Use this crisp decision guide: (1) Need columns from **both** tables? Use `JOIN`. (2) Only checking **existence/absence** without duplicating rows? Use `EXISTS` / `NOT EXISTS` (cleanest, NULL-safe). (3) Comparing against a **single scalar metric**? Scalar subquery or 1-row CTE. (4) **Multi-step pipeline** or pre-aggregating before a join? Use `WITH` CTEs. (5) Shared logic across **multiple queries/dashboards**? Use `CREATE VIEW`.

**Visual Trace Spec (`pattern-decision-matrix`):**

* Step 1 — **Columns Needed?**: Both tables -> `JOIN`; left table only -> `EXISTS` / `NOT EXISTS`.
* Step 2 — **Multi-Step Logic?**: 2+ stages -> `WITH` CTE pipeline.
* Step 3 — **Cross-Query Reuse?**: Shared across reports -> `CREATE VIEW`.

**Syntax & Code Example:**

```sql
CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE logins (id INTEGER PRIMARY KEY, uid INTEGER);
INSERT INTO users VALUES (1, 'Asha'), (2, 'Dev');
INSERT INTO logins VALUES (1, 1), (2, 1), (3, 1);
-- Clean semi-join: returns Asha once without needing DISTINCT!
SELECT u.name
FROM users u
WHERE EXISTS (SELECT 1 FROM logins l WHERE l.uid = u.id);
```

* Line 6: `EXISTS` returns `'Asha'` once even though Asha has 3 login rows—no `DISTINCT` hack required.

**Common Mistake — Using `SELECT DISTINCT` as a band-aid over an `INNER JOIN` when `EXISTS` was meant:** `INNER JOIN` fans out 1 user into 1,000 login rows and then pays to deduplicate them; `EXISTS` stops at the first login.

```sql
-- Avoid:
SELECT DISTINCT u.name FROM users u INNER JOIN logins l ON u.id = l.uid; -- Multiplies then deduplicates!
-- Use:
SELECT u.name FROM users u WHERE EXISTS (SELECT 1 FROM logins l WHERE l.uid = u.id);
```

**Quick Check (Active Recall):**

1. You only need `u.name` for users who have logged in at least once (and each user has hundreds of logins). Which pattern is cleanest? — (A) `INNER JOIN` + `DISTINCT` | (B) `WHERE EXISTS (SELECT 1 FROM logins l WHERE l.uid = u.id)` | (C) `CROSS JOIN` | (D) `FULL OUTER JOIN`\
   *Answer:* **B** — `EXISTS` expresses semi-join intent directly and short-circuits on the first matching login.
2. When MUST you use `JOIN` instead of `EXISTS`? — (A) When you need to return columns from the second table in `SELECT` | (B) When checking for zero matches | (C) When sorting by primary key | (D) Never\
   *Answer:* **A** — `EXISTS` only filters rows and does not expose columns from the inner table to the outer `SELECT`.

**Graduated Coding Practice:**

* **\[Easy\] Refactor JOIN + DISTINCT to EXISTS:** Create `authors(id INTEGER, name TEXT)` (`(1,'Ada'),(2,'Alan')`) and `books(id INTEGER, author_id INTEGER)` (`(1,1),(2,1)`). Return author names who have published at least 1 book using `EXISTS` (no `DISTINCT`). *(Input: 2 authors, 2 books by Ada. Output: `Ada` (once). Constraints: Use `EXISTS` without `DISTINCT`.)*
  * Sample 1: Input `Ada has 2 books` -> Output `Ada`
  * Sample 2: Input `Count` -> Output `1 row`
  * *Hints:* `WHERE EXISTS (SELECT 1 FROM books b WHERE b.author_id = a.id)`.

  ```sql
  
  ```

CREATE TABLE authors (id INTEGER, name TEXT); CREATE TABLE books (id INTEGER, author_id INTEGER); INSERT INTO authors VALUES (1, 'Ada'), (2, 'Alan'); INSERT INTO books VALUES (1, 1), (2, 1); SELECT a.name FROM authors a WHERE EXISTS (SELECT 1 FROM books b WHERE b.author_id = a.id);

````
- **[Medium] CTE Pre-Aggregation Before Join:** Create `stores(id INTEGER, name TEXT)` (`(1,'North'),(2,'South')`) and `sales(store_id INTEGER, amt INTEGER)` (`(1,100),(1,200)`). Use a CTE `store_totals` to aggregate `sales` first, then `LEFT JOIN` to `stores` so South shows `0`. *(Input: 2 stores, 2 sales for North. Output: `North|300` and `South|0`. Constraints: Use `WITH store_totals AS (...)` + `LEFT JOIN`.)*
- Sample 1: Input `North=300, South=0` -> Output `North|300 / South|0`
- Sample 2: Input `Row count` -> Output `2 rows`
- *Hints:* `WITH store_totals AS (SELECT store_id, SUM(amt) AS total FROM sales GROUP BY store_id)`.
```sql
CREATE TABLE stores (id INTEGER, name TEXT);
CREATE TABLE sales (store_id INTEGER, amt INTEGER);
INSERT INTO stores VALUES (1, 'North'), (2, 'South');
INSERT INTO sales VALUES (1, 100), (1, 200);
WITH store_totals AS (
  SELECT store_id, SUM(amt) AS total FROM sales GROUP BY store_id
)
SELECT s.name, COALESCE(t.total, 0) AS total
FROM stores s
LEFT JOIN store_totals t ON s.id = t.store_id
ORDER BY s.id;
````

* **\[Hard\] Combine CTE + EXISTS for Repeat High-Value Buyers:** Create `customers(id INTEGER, name TEXT)` (`(1,'Asha'),(2,'Dev')`) and `orders(id INTEGER, cid INTEGER, amt INTEGER)` (`(1,1,120),(2,1,150),(3,2,300)`). Using a CTE `repeat_buyers` (`HAVING COUNT(*) >= 2`), return `c.name` for customers who are repeat buyers AND have at least one order `>= 150` (`EXISTS`). *(Input: Asha (2 orders, max 150), Dev (1 order of 300). Output: `Asha`. Constraints: Combine a CTE and `EXISTS`.)*
  * Sample 1: Input `Asha meets both criteria` -> Output `Asha`
  * Sample 2: Input `Dev excluded (only 1 order)` -> Output `1 row`
  * *Hints:* Define `repeat_buyers` CTE, join to `customers`, and add `WHERE EXISTS (...)`.

  ```sql
  
  ```

CREATE TABLE customers (id INTEGER, name TEXT); CREATE TABLE orders (id INTEGER, cid INTEGER, amt INTEGER); INSERT INTO customers VALUES (1, 'Asha'), (2, 'Dev'); INSERT INTO orders VALUES (1, 1, 120), (2, 1, 150), (3, 2, 300); WITH repeat_buyers AS ( SELECT cid FROM orders GROUP BY cid HAVING COUNT(\*) >= 2 ) SELECT c.name FROM customers c INNER JOIN repeat_buyers r ON c.id = r.cid WHERE EXISTS (SELECT 1 FROM orders o WHERE o.cid = c.id AND o.amt >= 150);

````
**Debugging Drill (Spot & Fix the Bug):** Fix the query so it stops referencing a column from inside `EXISTS` in the outer `SELECT`.
```sql
SELECT u.name, o.amt FROM users u WHERE EXISTS (SELECT 1 FROM orders o WHERE o.uid = u.id);
````

*Fix & Explanation:* Inner `EXISTS` tables are not in scope for the outer `SELECT`; switch to `INNER JOIN` whenever you need columns from the second table.

### Section 6 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. Why is `NOT EXISTS` preferred over `NOT IN (SELECT col ...)` when `col` can contain `NULL`? — (A) `NOT EXISTS` is immune to three-valued `NULL` traps | (B) `NOT IN` is illegal in SQLite | (C) `NOT EXISTS` sorts automatically | (D) `NOT IN` ignores `WHERE` *(Ans: **A** — A single `NULL` in `NOT IN` causes 0 rows to return; `NOT EXISTS` works reliably.)*
2. What two components must every `WITH RECURSIVE` CTE contain? — (A) `LEFT JOIN` and `RIGHT JOIN` | (B) An Anchor Member and a Recursive Member connected by `UNION ALL` (or `UNION`) | (C) A trigger and a view | (D) `GROUP BY` and `HAVING` *(Ans: **B** — The anchor seeds initial rows and the recursive member steps forward until reaching the termination condition.)*
3. Does a standard SQL `VIEW` store a physical copy of its rows? — (A) Yes, always | (B) No, it is a virtual saved query evaluated live on each read | (C) Only on Mondays | (D) Only if it uses `ORDER BY` *(Ans: **B** — Standard views are virtual and always reflect live changes in base tables.)*
4. How do you chain two CTEs (`a` and `b`) in one SQL query? — (A) `WITH a AS (...), b AS (...) SELECT ...;` | (B) `WITH a AS (...) WITH b AS (...) SELECT ...;` | (C) `CREATE CTE a, b;` | (D) `JOIN CTE a, b;` *(Ans: **A** — Use a single `WITH` keyword and separate CTE definitions with commas.)*
5. When you only want rows from Table A that have at least one match in Table B (without duplicating Table A rows), which pattern is cleanest? — (A) `CROSS JOIN` | (B) `WHERE EXISTS (...)` | (C) `FULL OUTER JOIN` | (D) `UNION` *(Ans: **B** — `EXISTS` performs a clean semi-join without row multiplication.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* Scalar Subquery -> Returns 1 row and 1 column; NOT EXISTS -> NULL-safe anti-join pattern; WITH RECURSIVE -> Traverses arbitrary-depth trees and generates series; CREATE VIEW -> Reusable virtual table hiding complexity or sensitive columns
* *Lego Code-Block Puzzle:* Assemble a `WITH RECURSIVE` query that generates numbers 1 through 5. (Correct block order: `[0, 1, 2, 3, 4]`)

**Mini-Project — Org-Chart Hierarchy & Sales Funnel Pipeline:** Combine recursive CTEs, chained CTEs, `EXISTS` anti-joins, and reporting views on a company org and sales dataset.

* Use `WITH RECURSIVE` to print full management breadcrumb paths and depth for every employee.
* Chain 3 CTEs to compute paid revenue per rep, team average, and above-average flag.
* Use `NOT EXISTS` to detect inactive accounts safely despite nullable foreign keys.
* Expose a `v_public_directory` view omitting private salary/email columns.

## Section 7: Window Functions & Analytical SQL

*Advanced Certification Tier · Level 4 — Advanced · Medium–Hard · \~115 mins*

### SQL-7.1: Window Functions Mental Model (OVER(), PARTITION BY, ORDER BY)

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Compute group-level metrics alongside individual detail rows using `OVER (PARTITION BY ... ORDER BY ...)` without collapsing rows.

**Why It Matters:** `GROUP BY` crushes 100 individual rows down into 5 summary rows; a **Window Function** keeps all 100 rows intact and lets each row peek through a 'window' at its peers to compute totals, averages, or ranks. *Real-world use:* Showing each employee's salary right next to their department average (`AVG(sal) OVER (PARTITION BY dept)`) and percentage of department payroll.

**Core Concept:** A window function uses `func() OVER (PARTITION BY group_col ORDER BY sort_col)`. `PARTITION BY` divides rows into independent windows (like `GROUP BY`, but **without collapsing rows**); an empty `OVER ()` treats the entire result set as one window. Window functions execute **after** `WHERE`, `GROUP BY`, and `HAVING`, so you cannot filter on a window function directly in `WHERE`—wrap it in a CTE first.

**Visual Trace Spec (`window-partition-diagram`):**

* Step 1 — **Partition Rows**: `PARTITION BY dept` creates `Eng` window (2 rows) and `HR` window (2 rows).
* Step 2 — **Compute Per-Window AVG**: Eng avg = `100.0`; HR avg = `60.0`.
* Step 3 — **Attach to Every Row**: All 4 detail rows remain intact with `dept_avg` attached.

**Syntax & Code Example:**

```sql
CREATE TABLE emps (name TEXT, dept TEXT, sal INTEGER);
INSERT INTO emps VALUES ('Asha', 'Eng', 120), ('Dev', 'Eng', 80), ('Kiran', 'HR', 70), ('Sam', 'HR', 50);
SELECT name, dept, sal,
       AVG(sal) OVER (PARTITION BY dept) AS dept_avg,
       sal - AVG(sal) OVER (PARTITION BY dept) AS diff_from_avg
FROM emps
ORDER BY dept, sal DESC;
```

* Line 4: Computes department average per partition while keeping every employee row.
* Line 5: Computes each employee's delta from their own department mean in one pass.

**Common Mistake — Filtering a window function directly inside `WHERE`:** Window functions run after `WHERE`; wrap them in a CTE or derived table before filtering.

```sql
-- Avoid:
SELECT name, ROW_NUMBER() OVER (ORDER BY sal DESC) AS rn FROM emps WHERE rn = 1; -- Error!
-- Use:
WITH ranked AS (SELECT name, ROW_NUMBER() OVER (ORDER BY sal DESC) AS rn FROM emps) SELECT name FROM ranked WHERE rn = 1;
```

**Quick Check (Active Recall):**

1. If `emps` has 10 rows across 3 departments, how many rows does `SELECT name, AVG(sal) OVER (PARTITION BY dept) FROM emps;` return? — (A) 3 rows | (B) 10 rows | (C) 1 row | (D) 30 rows\
   *Answer:* **B** — Window functions never collapse rows—all 10 rows remain.
2. What does an empty `OVER ()` clause mean in `SUM(amt) OVER ()`? — (A) Syntax error | (B) Computes the grand total across all rows in the query result | (C) Returns 0 | (D) Partitions by every column\
   *Answer:* **B** — `OVER ()` places all rows into a single window, giving the grand total on every row.

**Graduated Coding Practice:**

* **\[Easy\] Percentage of Grand Total with OVER():** Create `sales(item TEXT, amt INTEGER)`, seed `('A', 50), ('B', 150)`. Return `item, amt, ROUND(amt * 100.0 / SUM(amt) OVER (), 1) AS pct_total` ordered by `item`. *(Input: 2 sales totaling 200. Output: `A|50|25.0` and `B|150|75.0`. Constraints: Use `SUM(amt) OVER ()` without a subquery or CTE.)*
  * Sample 1: Input `50 and 150` -> Output `A|50|25.0 / B|150|75.0`
  * Sample 2: Input `Row count` -> Output `2 rows`
  * *Hints:* `ROUND(amt * 100.0 / SUM(amt) OVER (), 1)`.

  ```sql
  
  ```

CREATE TABLE sales (item TEXT, amt INTEGER); INSERT INTO sales VALUES ('A', 50), ('B', 150); SELECT item, amt, ROUND(amt \* 100.0 / SUM(amt) OVER (), 1) AS pct_total FROM sales ORDER BY item;

````
- **[Medium] Share of Department Payroll:** Create `emps(name TEXT, dept TEXT, sal INTEGER)`, seed `('Asha','Eng',120), ('Dev','Eng',80), ('Kiran','HR',100)`. Return `name, dept, sal, ROUND(sal * 100.0 / SUM(sal) OVER (PARTITION BY dept), 1) AS dept_share_pct` ordered by `dept, name`. *(Input: 3 employees. Output: `Asha|Eng|120|60.0`, `Dev|Eng|80|40.0`, `Kiran|HR|100|100.0`. Constraints: Use `SUM(sal) OVER (PARTITION BY dept)`.)*
- Sample 1: Input `Eng=200, HR=100` -> Output `60.0, 40.0, 100.0`
- Sample 2: Input `Row count` -> Output `3 rows`
- *Hints:* `SUM(sal) OVER (PARTITION BY dept)`.
```sql
CREATE TABLE emps (name TEXT, dept TEXT, sal INTEGER);
INSERT INTO emps VALUES ('Asha', 'Eng', 120), ('Dev', 'Eng', 80), ('Kiran', 'HR', 100);
SELECT name, dept, sal, ROUND(sal * 100.0 / SUM(sal) OVER (PARTITION BY dept), 1) AS dept_share_pct FROM emps ORDER BY dept, name;
````

* **\[Hard\] Filter Above Partition Average via CTE:** Using `emps(name TEXT, dept TEXT, sal INTEGER)` (`('Asha','Eng',120), ('Dev','Eng',80), ('Kiran','HR',70), ('Sam','HR',50)`), compute `AVG(sal) OVER (PARTITION BY dept) AS dept_avg` in a CTE and return only rows where `sal > dept_avg`. *(Input: 4 employees. Output: `Asha|Eng|120|100.0` and `Kiran|HR|70|60.0`. Constraints: Use a window function inside a CTE.)*
  * Sample 1: Input `Above own dept avg` -> Output `Asha|Eng|120|100.0 / Kiran|HR|70|60.0`
  * Sample 2: Input `Row count` -> Output `2 rows`
  * *Hints:* `WITH w AS (SELECT name, dept, sal, AVG(sal) OVER (PARTITION BY dept) AS dept_avg FROM emps)`.

  ```sql
  
  ```

CREATE TABLE emps (name TEXT, dept TEXT, sal INTEGER); INSERT INTO emps VALUES ('Asha', 'Eng', 120), ('Dev', 'Eng', 80), ('Kiran', 'HR', 70), ('Sam', 'HR', 50); WITH w AS ( SELECT name, dept, sal, AVG(sal) OVER (PARTITION BY dept) AS dept_avg FROM emps ) SELECT name, dept, sal, dept_avg FROM w WHERE sal > dept_avg ORDER BY name;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the error caused by putting a window function inside `WHERE`.
```sql
SELECT name, sal FROM emps WHERE sal > AVG(sal) OVER (PARTITION BY dept);
````

*Fix & Explanation:* Window functions cannot appear directly in `WHERE`; compute them in a CTE first.

### SQL-7.2: Ranking Functions (ROW_NUMBER, RANK, DENSE_RANK) & Top-N per Group

**Difficulty:** Medium | **Duration:** 19 min | **Objective:** Distinguish `ROW_NUMBER`, `RANK`, and `DENSE_RANK` on ties and solve the classic Top-N per Group interview problem.

**Why It Matters:** When two runners tie for 1st place: `ROW_NUMBER` flips a coin (`1, 2, 3`); `RANK` gives both gold and skips silver (`1, 1, 3`); `DENSE_RANK` gives both gold and still awards silver (`1, 1, 2`). *Real-world use:* Top 3 products per category, latest order per customer, and competition leaderboards.

**Core Concept:** All three take an `ORDER BY` inside `OVER (...)`: `ROW_NUMBER()` assigns strict unique numbers `1, 2, 3, ...` (ideal for 'pick exactly 1 latest row per user'); `RANK()` gives ties the same rank and skips numbers (`1, 1, 3`); `DENSE_RANK()` gives ties the same rank with **no gaps** (`1, 1, 2`, ideal for 'top 3 distinct salary tiers'). Combine with a CTE + `WHERE rnk <= N` for Top-N per Group.

**Visual Trace Spec (`ranking-tie-comparison`):**

* Step 1 — **Sort Scores**: Scores: `95, 95, 88`.
* Step 2 — **Compare Functions**: `ROW_NUMBER`: `1,2,3` | `RANK`: `1,1,3` | `DENSE_RANK`: `1,1,2`.
* Step 3 — **Filter Top-N**: Outer `WHERE rn <= 2` cleanly returns Top-2 per partition.

**Syntax & Code Example:**

```sql
CREATE TABLE scores (dept TEXT, name TEXT, pts INTEGER);
INSERT INTO scores VALUES ('Eng', 'Asha', 95), ('Eng', 'Dev', 95), ('Eng', 'Kiran', 88), ('HR', 'Meera', 90);
SELECT dept, name, pts,
       ROW_NUMBER() OVER (PARTITION BY dept ORDER BY pts DESC, name ASC) AS rn,
       RANK() OVER (PARTITION BY dept ORDER BY pts DESC) AS rnk,
       DENSE_RANK() OVER (PARTITION BY dept ORDER BY pts DESC) AS drnk
FROM scores
ORDER BY dept, rn;
```

* Line 4: Unique tie-broken `ROW_NUMBER` (`1, 2, 3`).
* Line 5: `RANK` assigns `1, 1, 3` (skipping `2`).
* Line 6: `DENSE_RANK` assigns `1, 1, 2` (no gaps).

**Common Mistake — Using `ROW_NUMBER()` without a tie-breaker when ties should be kept:** `ROW_NUMBER()` forces an arbitrary cut on ties; use `DENSE_RANK()` when you want the top 3 distinct tiers including ties.

```sql
-- Avoid:
WITH r AS (SELECT *, ROW_NUMBER() OVER (ORDER BY salary DESC) AS rn FROM emps) SELECT * FROM r WHERE rn <= 3;
-- Randomly drops someone tied for 3rd place!
-- Use:
WITH r AS (SELECT *, DENSE_RANK() OVER (ORDER BY salary DESC) AS dr FROM emps) SELECT * FROM r WHERE dr <= 3;
```

**Quick Check (Active Recall):**

1. For scores `(100, 100, 90)`, what values does `DENSE_RANK() OVER (ORDER BY score DESC)` produce? — (A) 1, 2, 3 | (B) 1, 1, 3 | (C) 1, 1, 2 | (D) 1, 2, 2\
   *Answer:* **C** — `DENSE_RANK()` assigns ties the same rank without skipping the next rank number.
2. Which function is best for selecting **exactly 1** most-recent order per customer? — (A) ROW_NUMBER() OVER (PARTITION BY cust_id ORDER BY order_date DESC, order_id DESC) | (B) RANK() OVER (ORDER BY order_date DESC) | (C) COUNT(\*) | (D) SUM()\
   *Answer:* **A** — `ROW_NUMBER()` with a tie-breaker guarantees exactly one row gets `rn = 1` per customer.

**Graduated Coding Practice:**

* **\[Easy\] Latest Order per Customer:** Create `orders(id INTEGER, cust TEXT, dt TEXT, amt INTEGER)`, seed `(1,'Asha','2026-01-01',50), (2,'Asha','2026-02-01',80), (3,'Dev','2026-01-15',100)`. Return each customer's single most recent order using `ROW_NUMBER()` ordered by `cust`. *(Input: 3 orders across 2 customers. Output: `Asha|2026-02-01|80` and `Dev|2026-01-15|100`. Constraints: Use CTE + `ROW_NUMBER() ... WHERE rn = 1`.)*
  * Sample 1: Input `Asha has 2 orders` -> Output `Asha|2026-02-01|80 / Dev|2026-01-15|100`
  * Sample 2: Input `Row count` -> Output `2 rows`
  * *Hints:* `ROW_NUMBER() OVER (PARTITION BY cust ORDER BY dt DESC, id DESC) AS rn`.

  ```sql
  
  ```

CREATE TABLE orders (id INTEGER, cust TEXT, dt TEXT, amt INTEGER); INSERT INTO orders VALUES (1, 'Asha', '2026-01-01', 50), (2, 'Asha', '2026-02-01', 80), (3, 'Dev', '2026-01-15', 100); WITH ranked AS ( SELECT cust, dt, amt, ROW_NUMBER() OVER (PARTITION BY cust ORDER BY dt DESC, id DESC) AS rn FROM orders ) SELECT cust, dt, amt FROM ranked WHERE rn = 1 ORDER BY cust;

````
- **[Medium] Top 2 Highest-Paid Employees per Department (Including Ties):** Create `emps(dept TEXT, name TEXT, sal INTEGER)`, seed `('Eng','A',120), ('Eng','B',120), ('Eng','C',100), ('Eng','D',80), ('HR','E',90)`. Return employees in the top 2 distinct salary tiers per department using `DENSE_RANK() <= 2` ordered by `dept, sal DESC, name`. *(Input: 5 employees. Output: Eng: A(120), B(120), C(100); HR: E(90). Constraints: Use `DENSE_RANK()`.)*
- Sample 1: Input `Tie at 120 in Eng` -> Output `A, B, C in Eng; E in HR`
- Sample 2: Input `D(80) excluded` -> Output `4 rows`
- *Hints:* `DENSE_RANK() OVER (PARTITION BY dept ORDER BY sal DESC) AS dr`.
```sql
CREATE TABLE emps (dept TEXT, name TEXT, sal INTEGER);
INSERT INTO emps VALUES ('Eng', 'A', 120), ('Eng', 'B', 120), ('Eng', 'C', 100), ('Eng', 'D', 80), ('HR', 'E', 90);
WITH r AS (
  SELECT dept, name, sal, DENSE_RANK() OVER (PARTITION BY dept ORDER BY sal DESC) AS dr
  FROM emps
)
SELECT dept, name, sal FROM r WHERE dr <= 2 ORDER BY dept, sal DESC, name;
````

* **\[Hard\] Second Highest Salary Overall (Tie-Safe):** Create `sal(emp TEXT, pay INTEGER)`, seed `('A', 100), ('B', 100), ('C', 90), ('D', 80)`. Return the distinct second-highest salary (`90`) using `DENSE_RANK() = 2`. *(Input: 4 employees with a tie at top. Output: `C | 90`. Constraints: Use `DENSE_RANK()` so ties at 1st place don't break 2nd place.)*
  * Sample 1: Input `100, 100, 90, 80` -> Output `C|90`
  * Sample 2: Input `Tie-safe` -> Output `1 row`
  * *Hints:* `DENSE_RANK() OVER (ORDER BY pay DESC) AS dr` then `WHERE dr = 2`.

  ```sql
  
  ```

CREATE TABLE sal (emp TEXT, pay INTEGER); INSERT INTO sal VALUES ('A', 100), ('B', 100), ('C', 90), ('D', 80); WITH r AS ( SELECT emp, pay, DENSE_RANK() OVER (ORDER BY pay DESC) AS dr FROM sal ) SELECT emp, pay FROM r WHERE dr = 2;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the bug where two tied 1st-place salaries cause `RANK() = 2` to return 0 rows.
```sql
WITH r AS (SELECT emp, pay, RANK() OVER (ORDER BY pay DESC) AS rnk FROM sal) SELECT * FROM r WHERE rnk = 2;
````

*Fix & Explanation:* `RANK()` skips rank `2` after a two-way tie for `1`; `DENSE_RANK()` preserves rank `2`.

### SQL-7.3: Offset Functions (LAG, LEAD, FIRST_VALUE, LAST_VALUE)

**Difficulty:** Medium | **Duration:** 19 min | **Objective:** Compare current rows against previous or next rows in time-series data using `LAG`, `LEAD`, and `FIRST_VALUE`.

**Why It Matters:** `LAG` looks in the rearview mirror at yesterday's sales; `LEAD` looks through the windshield at tomorrow's event—letting you compute month-over-month growth without any self-join! *Real-world use:* Month-over-month (MoM) revenue growth, daily stock returns, session time between consecutive clicks, and churn gap detection.

**Core Concept:** `LAG(col, offset, default)` reads `col` from `offset` rows **earlier** in the ordered partition (default `offset=1`, `default=NULL`). `LEAD(col, offset, default)` reads `offset` rows **ahead**. `FIRST_VALUE(col)` returns the first value in the window frame. Always supply `ORDER BY` inside `OVER (...)` so 'previous' and 'next' are well-defined.

**Visual Trace Spec (`lag-lead-timeline`):**

* Step 1 — **Order Timeline**: Months sorted: Jan (`100`), Feb (`120`), Mar (`150`).
* Step 2 — **Apply LAG**: Jan `prev=NULL`; Feb `prev=100` (`+20`); Mar `prev=120` (`+30`).
* Step 3 — **Compute Growth**: `ROUND((rev - prev) * 100.0 / NULLIF(prev, 0), 1)` yields `20.0%`, `25.0%`.

**Syntax & Code Example:**

```sql
CREATE TABLE monthly (ym TEXT, rev INTEGER);
INSERT INTO monthly VALUES ('2026-01', 100), ('2026-02', 120), ('2026-03', 150);
SELECT ym, rev,
       LAG(rev) OVER (ORDER BY ym) AS prev_rev,
       rev - LAG(rev) OVER (ORDER BY ym) AS delta
FROM monthly
ORDER BY ym;
```

* Line 4: `LAG(rev) OVER (ORDER BY ym)` fetches the previous month's revenue (`NULL` for Jan).
* Line 5: Subtracts previous revenue to get month-over-month change (`+20`, `+30`).

**Common Mistake — Using `LAST_VALUE()` with the default window frame (`RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`):** When `ORDER BY` is present, the default window frame ends at `CURRENT ROW`, so `LAST_VALUE` sees only up to the current row unless you extend the frame to `UNBOUNDED FOLLOWING`.

```sql
-- Avoid:
SELECT ym, LAST_VALUE(rev) OVER (ORDER BY ym) FROM monthly;
-- Returns CURRENT row's rev instead of the final month's rev!
-- Use:
SELECT ym, LAST_VALUE(rev) OVER (ORDER BY ym ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) FROM monthly;
```

**Quick Check (Active Recall):**

1. What does `LAG(rev, 1, 0) OVER (ORDER BY ym)` return for the very first row in a partition? — (A) NULL | (B) 0 | (C) The last row's value | (D) Error\
   *Answer:* **B** — The third argument (`0`) overrides the default `NULL` when no preceding row exists.
2. Which function looks ahead to the next row's timestamp to calculate duration until the next event? — (A) LAG() | (B) LEAD() | (C) RANK() | (D) DENSE_RANK()\
   *Answer:* **B** — `LEAD(ts) OVER (...)` fetches the next row's timestamp.

**Graduated Coding Practice:**

* **\[Easy\] Daily Temperature Change:** Create `temps(day TEXT, temp_c INTEGER)`, seed `('2026-05-01', 30), ('2026-05-02', 33), ('2026-05-03', 31)`. Return `day, temp_c, temp_c - LAG(temp_c) OVER (ORDER BY day) AS diff_c` ordered by `day`. *(Input: 3 days. Output: `NULL`, `3`, `-2`. Constraints: Use `LAG(temp_c) OVER (ORDER BY day)`.)*
  * Sample 1: Input `30 -> 33 -> 31` -> Output `NULL, 3, -2`
  * Sample 2: Input `Row count` -> Output `3 rows`
  * *Hints:* `temp_c - LAG(temp_c) OVER (ORDER BY day) AS diff_c`.

  ```sql
  
  ```

CREATE TABLE temps (day TEXT, temp_c INTEGER); INSERT INTO temps VALUES ('2026-05-01', 30), ('2026-05-02', 33), ('2026-05-03', 31); SELECT day, temp_c, temp_c - LAG(temp_c) OVER (ORDER BY day) AS diff_c FROM temps ORDER BY day;

````
- **[Medium] Days Between Consecutive Customer Orders:** Create `orders(cust TEXT, dt TEXT)`, seed `('Asha','2026-01-01'), ('Asha','2026-01-11'), ('Dev','2026-02-01'), ('Dev','2026-02-06')`. Return `cust, dt, CAST(JULIANDAY(dt) - JULIANDAY(LAG(dt) OVER (PARTITION BY cust ORDER BY dt)) AS INTEGER) AS days_since_prev` ordered by `cust, dt`. *(Input: 4 orders across 2 customers. Output: Asha: NULL, 10; Dev: NULL, 5. Constraints: Partition by `cust` so Dev's first order doesn't subtract Asha's last order!)*
- Sample 1: Input `Asha(10d), Dev(5d)` -> Output `Asha|NULL, Asha|10, Dev|NULL, Dev|5`
- Sample 2: Input `Partition reset` -> Output `Dev's first row is NULL`
- *Hints:* `LAG(dt) OVER (PARTITION BY cust ORDER BY dt)` inside `JULIANDAY(...)`.
```sql
CREATE TABLE orders (cust TEXT, dt TEXT);
INSERT INTO orders VALUES ('Asha', '2026-01-01'), ('Asha', '2026-01-11'), ('Dev', '2026-02-01'), ('Dev', '2026-02-06');
SELECT cust, dt,
     CAST(JULIANDAY(dt) - JULIANDAY(LAG(dt) OVER (PARTITION BY cust ORDER BY dt)) AS INTEGER) AS days_since_prev
FROM orders
ORDER BY cust, dt;
````

* **\[Hard\] Compare Every Month Against Launch Month (FIRST_VALUE):** Create `mrr(ym TEXT, amt INTEGER)`, seed `('2026-01', 1000), ('2026-02', 1250), ('2026-03', 1500)`. Return `ym, amt, ROUND((amt - FIRST_VALUE(amt) OVER (ORDER BY ym)) * 100.0 / FIRST_VALUE(amt) OVER (ORDER BY ym), 1) AS growth_since_launch_pct` ordered by `ym`. *(Input: 3 months starting at 1000. Output: `0.0`, `25.0`, `50.0`. Constraints: Use `FIRST_VALUE(amt) OVER (ORDER BY ym)`.)*
  * Sample 1: Input `1000 -> 1250 -> 1500` -> Output `0.0, 25.0, 50.0`
  * Sample 2: Input `Baseline 1000` -> Output `3 rows`
  * *Hints:* `FIRST_VALUE(amt) OVER (ORDER BY ym)` returns `1000` for every row.

  ```sql
  
  ```

CREATE TABLE mrr (ym TEXT, amt INTEGER); INSERT INTO mrr VALUES ('2026-01', 1000), ('2026-02', 1250), ('2026-03', 1500); SELECT ym, amt, ROUND((amt - FIRST_VALUE(amt) OVER (ORDER BY ym)) \* 100.0 / FIRST_VALUE(amt) OVER (ORDER BY ym), 1) AS growth_since_launch_pct FROM mrr ORDER BY ym;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the `LAG` window so Customer 2's first order does NOT subtract Customer 1's last order.
```sql
SELECT cust_id, dt, amt - LAG(amt) OVER (ORDER BY cust_id, dt) AS diff FROM orders;
````

*Fix & Explanation:* Add `PARTITION BY cust_id` so `LAG` resets to `NULL` at the start of each customer.

### SQL-7.4: Running Totals, Moving Averages & Window Frames (ROWS BETWEEN)

**Difficulty:** Medium–Hard | **Duration:** 20 min | **Objective:** Build cumulative running totals and N-day rolling averages using explicit `ROWS BETWEEN` window frames.

**Why It Matters:** A running total is like a bank passbook balance that accumulates every deposit from Day 1; a 3-day moving average is like a sliding 3-day magnifying glass that smooths out daily spikes. *Real-world use:* Cumulative YTD revenue curves, bank account running balances, and 7-day rolling active user averages.

**Core Concept:** A **window frame** defines exactly which rows relative to the current row enter the aggregate: `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` builds a **running total**; `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` builds a **3-row moving average** (current row + 2 prior rows). Prefer `ROWS BETWEEN` over default `RANGE BETWEEN` when you want exact row-count sliding windows even if dates/values tie.

**Visual Trace Spec (`sliding-window-frame`):**

* Step 1 — **Row 1 (val=10)**: Frame `[10]` -> Running Sum `10`, 3-row Avg `10.0`.
* Step 2 — **Row 2 (val=20)**: Frame `[10, 20]` -> Running Sum `30`, 3-row Avg `15.0`.
* Step 3 — **Row 4 (val=40)**: 3-row Frame slides to `[20, 30, 40]` -> Running Sum `100`, 3-row Avg `30.0`.

**Syntax & Code Example:**

```sql
CREATE TABLE daily_rev (day TEXT, rev INTEGER);
INSERT INTO daily_rev VALUES ('2026-05-01', 10), ('2026-05-02', 20), ('2026-05-03', 30), ('2026-05-04', 40);
SELECT day, rev,
       SUM(rev) OVER (ORDER BY day ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS running_total,
       ROUND(AVG(rev) OVER (ORDER BY day ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS ma_3day
FROM daily_rev
ORDER BY day;
```

* Line 4: Accumulates `10, 30, 60, 100` from the start up to the current row.
* Line 5: Computes a 3-row rolling average (`10.0, 15.0, 20.0, 30.0`).

**Common Mistake — Writing `ROWS BETWEEN 3 PRECEDING AND CURRENT ROW` for a 3-day average:** `CURRENT ROW` counts as 1 row, so an `N`-row rolling window uses `(N - 1) PRECEDING AND CURRENT ROW`.

```sql
-- Avoid:
AVG(rev) OVER (ORDER BY day ROWS BETWEEN 3 PRECEDING AND CURRENT ROW) -- Averages 4 rows, not 3!
-- Use:
AVG(rev) OVER (ORDER BY day ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) -- 2 prior + current = 3 rows!
```

**Quick Check (Active Recall):**

1. How many rows are included in `ROWS BETWEEN 6 PRECEDING AND CURRENT ROW`? — (A) 6 rows | (B) 7 rows | (C) 5 rows | (D) All rows\
   *Answer:* **B** — 6 preceding rows plus the current row equals a 7-row (weekly) window.
2. Why is explicit `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` safer than default `ORDER BY` alone for running totals? — (A) Default `RANGE` lumps tied `ORDER BY` values together, whereas `ROWS` steps strictly row-by-row | (B) SQLite forbids `ORDER BY` without `ROWS` | (C) `ROWS` ignores `PARTITION BY` | (D) They are always identical on ties\
   *Answer:* **A** — On duplicate timestamps/dates, `RANGE` sums all tied peers at once, while `ROWS` increments cleanly per row.

**Graduated Coding Practice:**

* **\[Easy\] Bank Account Running Balance:** Create `ledger(id INTEGER, acct TEXT, delta INTEGER)`, seed `(1,'A',100), (2,'A',-30), (3,'A',50), (4,'B',200)`. Return `acct, id, delta, SUM(delta) OVER (PARTITION BY acct ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS balance` ordered by `acct, id`. *(Input: 4 transactions across 2 accounts. Output: A: `100, 70, 120`; B: `200`. Constraints: Partition by `acct`.)*
  * Sample 1: Input `A: +100, -30, +50` -> Output `100, 70, 120`
  * Sample 2: Input `B: +200` -> Output `200`
  * *Hints:* `SUM(delta) OVER (PARTITION BY acct ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)`.

  ```sql
  
  ```

CREATE TABLE ledger (id INTEGER, acct TEXT, delta INTEGER); INSERT INTO ledger VALUES (1, 'A', 100), (2, 'A', -30), (3, 'A', 50), (4, 'B', 200); SELECT acct, id, delta, SUM(delta) OVER (PARTITION BY acct ORDER BY id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS balance FROM ledger ORDER BY acct, id;

````
- **[Medium] 3-Day Rolling Average Orders:** Create `daily(d INTEGER, cnt INTEGER)`, seed `(1, 10), (2, 20), (3, 30), (4, 60)`. Return `d, cnt, ROUND(AVG(cnt) OVER (ORDER BY d ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS ma3` ordered by `d`. *(Input: 4 days. Output: `10.0, 15.0, 20.0, 36.67`. Constraints: Use `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW`.)*
- Sample 1: Input `10, 20, 30, 60` -> Output `10.0, 15.0, 20.0, 36.67`
- Sample 2: Input `Day 4 avg` -> Output `(20+30+60)/3 = 36.67`
- *Hints:* `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW`.
```sql
CREATE TABLE daily (d INTEGER, cnt INTEGER);
INSERT INTO daily VALUES (1, 10), (2, 20), (3, 30), (4, 60);
SELECT d, cnt,
     ROUND(AVG(cnt) OVER (ORDER BY d ROWS BETWEEN 2 PRECEDING AND CURRENT ROW), 2) AS ma3
FROM daily
ORDER BY d;
````

* **\[Hard\] First Day Reaching Cumulative Target (Pareto Milestone):** Create `sales(d INTEGER, amt INTEGER)`, seed `(1, 40), (2, 35), (3, 50), (4, 30)`. Using a CTE computing `cum_amt`, return the earliest day `d` where `cum_amt >= 100` (`d = 3, cum_amt = 125`). *(Input: 4 days (cum: 40, 75, 125, 155). Output: `3 | 125`. Constraints: Use CTE + running sum + `LIMIT 1`.)*
  * Sample 1: Input `Target 100` -> Output `3|125`
  * Sample 2: Input `Earliest crossing` -> Output `1 row`
  * *Hints:* Compute `cum_amt` in CTE, filter `WHERE cum_amt >= 100 ORDER BY d ASC LIMIT 1`.

  ```sql
  
  ```

CREATE TABLE sales (d INTEGER, amt INTEGER); INSERT INTO sales VALUES (1, 40), (2, 35), (3, 50), (4, 30); WITH c AS ( SELECT d, SUM(amt) OVER (ORDER BY d ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW) AS cum_amt FROM sales ) SELECT d, cum_amt FROM c WHERE cum_amt >= 100 ORDER BY d ASC LIMIT 1;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the frame so it computes a 7-day moving average (not an 8-day average).
```sql
SELECT day, AVG(rev) OVER (ORDER BY day ROWS BETWEEN 7 PRECEDING AND CURRENT ROW) FROM daily_rev;
````

*Fix & Explanation:* 6 preceding rows plus `CURRENT ROW` equals 7 rows.

### SQL-7.5: Distribution & Percentiles (NTILE, PERCENT_RANK, CUME_DIST)

**Difficulty:** Medium–Hard | **Duration:** 18 min | **Objective:** Segment users into quartiles/deciles with `NTILE(n)` and compute percentile ranks with `PERCENT_RANK` and `CUME_DIST`.

**Why It Matters:** `NTILE(4)` splits a class of students into 4 equal-sized quartiles (Top 25%, Upper-Mid, Lower-Mid, Bottom 25%), while `PERCENT_RANK` tells each student their exact percentile from `0.0` to `1.0`. *Real-world use:* Customer RFM segmentation (top-quartile spenders), salary band benchmarking, and SLA latency percentiles.

**Core Concept:** SQLite supports standard distribution window functions: `NTILE(k) OVER (ORDER BY col)` divides rows into `k` roughly equal buckets labeled `1..k`; `PERCENT_RANK()` returns `(rank - 1) / (total_rows - 1)` from `0.0` to `1.0`; `CUME_DIST()` returns the fraction of rows less than or equal to the current row (ending at `1.0`).

**Visual Trace Spec (`ntile-quartile-buckets`):**

* Step 1 — **Sort Descending**: 8 customers sorted by total spend.
* Step 2 — **Assign NTILE(4)**: Top 2 get Quartile `1` (VIP), next 2 get `2`, next 2 get `3`, bottom 2 get `4`.
* Step 3 — **Segment**: Outer `WHERE quartile = 1` isolates the top 25%.

**Syntax & Code Example:**

```sql
CREATE TABLE spend (cust TEXT, total INTEGER);
INSERT INTO spend VALUES ('A', 500), ('B', 400), ('C', 300), ('D', 200), ('E', 150), ('F', 100), ('G', 80), ('H', 50);
SELECT cust, total,
       NTILE(4) OVER (ORDER BY total DESC) AS quartile,
       ROUND(PERCENT_RANK() OVER (ORDER BY total ASC), 2) AS pct_rank
FROM spend
ORDER BY total DESC;
```

* Line 4: Splits 8 customers into 4 quartiles of 2 customers each (Quartile 1 = highest spenders).
* Line 5: Computes ascending percentile rank from `0.0` (lowest) to `1.0` (highest).

**Common Mistake — Assuming `NTILE(4)` always puts tied values in the same bucket:** `NTILE(k)` enforces equal bucket counts first, even if it has to split a tie across a boundary.

```sql
-- Avoid:
NTILE(4) OVER (ORDER BY score DESC) -- May split two identical scores across buckets 1 and 2!
-- Use:
-- Use NTILE for equal-sized buckets, or PERCENT_RANK() / CUME_DIST() when tied values must share the same tier.
```

**Quick Check (Active Recall):**

1. If a table has 12 rows, how many rows are placed in each bucket by `NTILE(4)`? — (A) 4 rows | (B) 3 rows | (C) 12 rows | (D) 2 rows\
   *Answer:* **B** — 12 rows divided evenly into 4 buckets puts 3 rows in each bucket.
2. What value range does `PERCENT_RANK()` return? — (A) 1 to 100 | (B) 0.0 to 1.0 | (C) -1.0 to 1.0 | (D) 0 to N\
   *Answer:* **B** — `PERCENT_RANK()` is normalized between `0.0` and `1.0`.

**Graduated Coding Practice:**

* **\[Easy\] Split Students into Halves with NTILE(2):** Create `scores(name TEXT, pts INTEGER)`, seed `('A', 95), ('B', 85), ('C', 75), ('D', 65)`. Assign `NTILE(2) OVER (ORDER BY pts DESC) AS half` ordered by `pts DESC`. *(Input: 4 students. Output: A,B -> 1; C,D -> 2. Constraints: Use `NTILE(2)`.)*
  * Sample 1: Input `95, 85, 75, 65` -> Output `A|95|1, B|85|1, C|75|2, D|65|2`
  * Sample 2: Input `2 per half` -> Output `4 rows`
  * *Hints:* `NTILE(2) OVER (ORDER BY pts DESC) AS half`.

  ```sql
  
  ```

CREATE TABLE scores (name TEXT, pts INTEGER); INSERT INTO scores VALUES ('A', 95), ('B', 85), ('C', 75), ('D', 65); SELECT name, pts, NTILE(2) OVER (ORDER BY pts DESC) AS half FROM scores ORDER BY pts DESC;

````
- **[Medium] Isolate Top-Quartile Customers:** Create `buyers(name TEXT, amt INTEGER)`, seed 8 buyers with amounts `800, 700, 600, 500, 400, 300, 200, 100`. Use a CTE with `NTILE(4) OVER (ORDER BY amt DESC)` and return only Quartile 1 (`800` and `700`). *(Input: 8 buyers. Output: Top 2 buyers (`800`, `700`). Constraints: Filter `q = 1` in the outer query.)*
- Sample 1: Input `8 buyers` -> Output `2 rows (800, 700)`
- Sample 2: Input `Top 25%` -> Output `q = 1`
- *Hints:* Compute `NTILE(4)` in CTE, then `WHERE q = 1`.
```sql
CREATE TABLE buyers (name TEXT, amt INTEGER);
INSERT INTO buyers VALUES ('B1',800),('B2',700),('B3',600),('B4',500),('B5',400),('B6',300),('B7',200),('B8',100);
WITH q AS (SELECT name, amt, NTILE(4) OVER (ORDER BY amt DESC) AS quartile FROM buyers)
SELECT name, amt FROM q WHERE quartile = 1 ORDER BY amt DESC;
````

* **\[Hard\] Cumulative Distribution (CUME_DIST) for Latency SLA:** Create `reqs(id INTEGER, ms INTEGER)`, seed `(1, 10), (2, 20), (3, 30), (4, 40), (5, 100)`. Return `id, ms, ROUND(CUME_DIST() OVER (ORDER BY ms ASC), 2) AS cdf` ordered by `ms ASC`. *(Input: 5 request latencies. Output: `0.2, 0.4, 0.6, 0.8, 1.0`. Constraints: Use `CUME_DIST()`.)*
  * Sample 1: Input `5 distinct latencies` -> Output `0.2 .. 1.0`
  * Sample 2: Input `80th percentile` -> Output `ms=40 has cdf=0.8`
  * *Hints:* `ROUND(CUME_DIST() OVER (ORDER BY ms ASC), 2) AS cdf`.

  ```sql
  
  ```

CREATE TABLE reqs (id INTEGER, ms INTEGER); INSERT INTO reqs VALUES (1, 10), (2, 20), (3, 30), (4, 40), (5, 100); SELECT id, ms, ROUND(CUME_DIST() OVER (ORDER BY ms ASC), 2) AS cdf FROM reqs ORDER BY ms ASC;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the missing `ORDER BY` required by `NTILE(4)`.
```sql
SELECT name, NTILE(4) OVER () AS q FROM buyers;
````

*Fix & Explanation:* Buckets are only meaningful when `NTILE(k)` has an explicit `ORDER BY` inside `OVER(...)`.

### SQL-7.6: Gaps-and-Islands, Deduplication & Retention Cohort Patterns

**Difficulty:** Hard | **Duration:** 21 min | **Objective:** Solve real-world senior SQL patterns: deduplicating event logs with `ROW_NUMBER` and detecting consecutive login streaks (Gaps & Islands).

**Why It Matters:** How does Duolingo know you have a 5-day streak? If you subtract `ROW_NUMBER()` (1, 2, 3, 4, 5) from consecutive day numbers (10, 11, 12, 13, 14), every day in the same streak yields the **exact same constant** (`9`)! *Real-world use:* Streak tracking in learning apps, sessionization of clickstreams, and deduplicating Kafka/webhook events in data warehouses.

**Core Concept:** The **Gaps-and-Islands** trick pairs a monotonically increasing sequence (`day_num` or `JULIANDAY(login_date)`) with `ROW_NUMBER() OVER (PARTITION BY user ORDER BY day_num)`. Consecutive days produce an identical `grp = day_num - ROW_NUMBER()` key! Grouping by `(user, grp)` immediately gives each streak's start, end, and length (`COUNT(*)`).

**Visual Trace Spec (`gaps-and-islands-trace`):**

* Step 1 — **Assign ROW_NUMBER**: Days `[1, 2, 3, 6, 7]` get `rn = [1, 2, 3, 4, 5]`.
* Step 2 — **Subtract `day - rn`**: `[1-1=0, 2-2=0, 3-3=0, 6-4=2, 7-5=2]` -> two islands (`grp=0` and `grp=2`)!
* Step 3 — **Group Islands**: Island 1: days 1..3 (len 3); Island 2: days 6..7 (len 2).

**Syntax & Code Example:**

```sql
CREATE TABLE logins (day_num INTEGER);
INSERT INTO logins VALUES (1), (2), (3), (6), (7);
WITH numbered AS (
    SELECT day_num, day_num - ROW_NUMBER() OVER (ORDER BY day_num) AS grp
    FROM logins
)
SELECT MIN(day_num) AS streak_start, MAX(day_num) AS streak_end, COUNT(*) AS streak_len
FROM numbered
GROUP BY grp
ORDER BY streak_start;
```

* Line 4: Subtracts `ROW_NUMBER()` from `day_num` so consecutive numbers share the exact same `grp`.
* Line 7: Groups by `grp` to output start, end, and length of every consecutive island.

**Common Mistake — Running Gaps-and-Islands on raw login logs that have multiple logins on the same day:** Always deduplicate to 1 row per `(user_id, date)` before subtracting `ROW_NUMBER()`.

```sql
-- Avoid:
SELECT day_num - ROW_NUMBER() OVER (ORDER BY day_num) FROM raw_logins; -- Duplicate days break consecutive subtraction!
-- Use:
WITH distinct_days AS (SELECT DISTINCT user_id, login_date FROM raw_logins) ...
```

**Quick Check (Active Recall):**

1. In the example with days `(1, 2, 3, 6, 7)`, what is `day_num - ROW_NUMBER()` for day `6` (the 4th row)? — (A) 0 | (B) 1 | (C) 2 | (D) 6\
   *Answer:* **C** — `6 - 4 = 2`, which matches day `7` (`7 - 5 = 2`), grouping `{6, 7}` into one island.
2. What step MUST precede Gaps-and-Islands if a user can log in multiple times on the same date? — (A) `SELECT DISTINCT user_id, login_date` | (B) `CROSS JOIN` | (C) `ORDER BY DESC` | (D) `LIMIT 1`\
   *Answer:* **A** — Deduplicating to distinct dates per user ensures `ROW_NUMBER()` increments strictly by 1 per calendar day.

**Graduated Coding Practice:**

* **\[Easy\] Deduplicate Webhook Events:** Create `events(event_id TEXT, received_at TEXT, payload TEXT)`, seed `('E1','2026-05-01 10:00','v1'), ('E1','2026-05-01 10:05','v2'), ('E2','2026-05-01 11:00','ok')`. Keep only the latest row per `event_id` using `ROW_NUMBER()` ordered by `event_id`. *(Input: 3 rows (E1 duplicated). Output: `E1|v2` and `E2|ok`. Constraints: Use `ROW_NUMBER() OVER (PARTITION BY event_id ORDER BY received_at DESC)`.)*
  * Sample 1: Input `E1 has v1 and v2` -> Output `E1|v2 / E2|ok`
  * Sample 2: Input `Row count` -> Output `2 rows`
  * *Hints:* Rank by `received_at DESC` per `event_id` and filter `rn = 1`.

  ```sql
  
  ```

CREATE TABLE events (event_id TEXT, received_at TEXT, payload TEXT); INSERT INTO events VALUES ('E1', '2026-05-01 10:00', 'v1'), ('E1', '2026-05-01 10:05', 'v2'), ('E2', '2026-05-01 11:00', 'ok'); WITH d AS ( SELECT event_id, payload, ROW_NUMBER() OVER (PARTITION BY event_id ORDER BY received_at DESC) AS rn FROM events ) SELECT event_id, payload FROM d WHERE rn = 1 ORDER BY event_id;

````
- **[Medium] Longest Consecutive Login Streak:** Create `days(d INTEGER)`, seed `10, 11, 12, 15, 16, 17, 18`. Find the maximum consecutive streak length (`4`) using Gaps-and-Islands. *(Input: Islands: 10..12 (3) and 15..18 (4). Output: `4`. Constraints: Use `d - ROW_NUMBER() OVER (ORDER BY d)`.)*
- Sample 1: Input `Streaks of 3 and 4` -> Output `4`
- Sample 2: Input `Single max` -> Output `1 row`
- *Hints:* Group by `grp`, count rows, and take `MAX`.
```sql
CREATE TABLE days (d INTEGER);
INSERT INTO days VALUES (10), (11), (12), (15), (16), (17), (18);
WITH g AS (
  SELECT d, d - ROW_NUMBER() OVER (ORDER BY d) AS grp FROM days
),
streaks AS (
  SELECT COUNT(*) AS len FROM g GROUP BY grp
)
SELECT MAX(len) AS longest_streak FROM streaks;
````

* **\[Hard\] ISO-Date Consecutive Streak Finder:** Create `activity(uid INTEGER, dt TEXT)`, seed `(1,'2026-05-01'), (1,'2026-05-01'), (1,'2026-05-02'), (1,'2026-05-03'), (1,'2026-05-06')`. Deduplicate dates first, then use `CAST(JULIANDAY(dt) AS INTEGER) - ROW_NUMBER()` to find each streak's `start_dt, end_dt, days_cnt`. *(Input: Duplicate on May 1, streak May 1-3, single day May 6. Output: `2026-05-01|2026-05-03|3` and `2026-05-06|2026-05-06|1`. Constraints: Must deduplicate `(uid, dt)` first.)*
  * Sample 1: Input `5 raw rows -> 4 distinct days` -> Output `2026-05-01|2026-05-03|3 / 2026-05-06|2026-05-06|1`
  * Sample 2: Input `Island count` -> Output `2 rows`
  * *Hints:* CTE 1: `SELECT DISTINCT uid, dt`, CTE 2: `CAST(JULIANDAY(dt) AS INTEGER) - ROW_NUMBER() OVER (PARTITION BY uid ORDER BY dt)`.

  ```sql
  
  ```

CREATE TABLE activity (uid INTEGER, dt TEXT); INSERT INTO activity VALUES (1, '2026-05-01'), (1, '2026-05-01'), (1, '2026-05-02'), (1, '2026-05-03'), (1, '2026-05-06'); WITH uniq AS ( SELECT DISTINCT uid, dt FROM activity ), islands AS ( SELECT uid, dt, CAST(JULIANDAY(dt) AS INTEGER) - ROW_NUMBER() OVER (PARTITION BY uid ORDER BY dt) AS grp FROM uniq ) SELECT MIN(dt) AS start_dt, MAX(dt) AS end_dt, COUNT(\*) AS days_cnt FROM islands GROUP BY uid, grp ORDER BY start_dt;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the Gaps-and-Islands CTE so duplicate logins on the same day do not break the streak.
```sql
WITH g AS (SELECT uid, day_num - ROW_NUMBER() OVER (PARTITION BY uid ORDER BY day_num) AS grp FROM raw_logins) SELECT uid, COUNT(*) FROM g GROUP BY uid, grp;
````

*Fix & Explanation:* Always deduplicate `(uid, day_num)` before applying `ROW_NUMBER()`.

### Section 7 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. How do window functions differ from `GROUP BY`? — (A) Window functions preserve every input row instead of collapsing groups into 1 row | (B) Window functions cannot use `SUM` | (C) `GROUP BY` runs after `LIMIT` | (D) Window functions delete duplicates *(Ans: **A** — Window functions attach aggregate/ranking values to every detail row.)*
2. For tied values `(50, 50, 40)`, which function returns `(1, 1, 2)`? — (A) ROW_NUMBER() | (B) RANK() | (C) DENSE_RANK() | (D) NTILE(3) *(Ans: **C** — `DENSE_RANK()` leaves no gaps after ties.)*
3. Which `ROWS BETWEEN` frame computes a 7-day rolling average? — (A) ROWS BETWEEN 7 PRECEDING AND CURRENT ROW | (B) ROWS BETWEEN 6 PRECEDING AND CURRENT ROW | (C) ROWS BETWEEN 1 PRECEDING AND 7 FOLLOWING | (D) ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW *(Ans: **B** — 6 preceding rows + 1 current row = 7 rows.)*
4. Which window function accesses the previous row's value in an ordered partition? — (A) LEAD() | (B) LAG() | (C) NTILE() | (D) CUME_DIST() *(Ans: **B** — `LAG()` looks backward; `LEAD()` looks forward.)*
5. In the Gaps-and-Islands streak pattern, why do consecutive integers share the same `day_num - ROW_NUMBER()` value? — (A) Because both `day_num` and `ROW_NUMBER()` increase by +1 on consecutive days, keeping their difference constant | (B) Because `ROW_NUMBER()` is always 0 | (C) Because `GROUP BY` removes gaps | (D) Because `LAG` returns 0 *(Ans: **A** — Whenever there is no gap, `(d+1) - (rn+1) = d - rn`, creating a constant island key.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* ROW_NUMBER() -> Unique 1, 2, 3 numbering for Top-1 / deduplication; DENSE_RANK() -> Tie-preserving 1, 1, 2 ranking without gaps; LAG() -> Computes period-over-period deltas cleanly; ROWS BETWEEN 2 PRECEDING AND CURRENT ROW -> 3-row rolling moving average frame
* *Lego Code-Block Puzzle:* Order the blocks to find the Top 2 products per category using a CTE and `DENSE_RANK()`. (Correct block order: `[0, 1, 2, 3, 4]`)

**Mini-Project — E-Commerce Cohort Retention & Rolling KPI Suite:** Build a production analytical SQL suite using ranking, `LAG`, rolling 7-day frames, quartile segmentation, and Gaps-and-Islands streaks.

* Rank top 3 products per category using `DENSE_RANK()`.
* Compute month-over-month revenue growth percentage using `LAG()` and `NULLIF()`.
* Build a 7-day rolling revenue average and cumulative YTD balance using `ROWS BETWEEN`.
* Segment customers into spend quartiles with `NTILE(4)` and detect longest active user streaks.

## Section 8: Database Design, Normalization (1NF–BCNF) & Migrations

*Advanced Certification Tier · Level 4 — Advanced · Medium–Hard · \~105 mins*

### SQL-8.1: Update, Insert & Delete Anomalies & Functional Dependencies

**Difficulty:** Medium | **Duration:** 16 min | **Objective:** Diagnose Update, Insert, and Delete anomalies in unnormalized tables and express Functional Dependencies (`A -> B`).

**Why It Matters:** If you repeat an instructor's office phone number on all 200 student enrollment rows, changing that phone number forces 200 edits—miss even one and your database contradicts itself (an **Update Anomaly**). *Real-world use:* Preventing stale customer addresses, lost product records when the last order is deleted, and bloated redundant tables.

**Core Concept:** A **Functional Dependency** `X -> Y` means knowing `X` uniquely determines `Y` (e.g., `course_id -> course_title`). When one flat table mixes independent entities (`students` + `courses` + `instructors`), three anomalies appear: **Update Anomaly** (must update redundant copies everywhere), **Insert Anomaly** (cannot add a new course until a student enrolls), and **Delete Anomaly** (deleting the last enrolled student wipes out the course's existence).

**Visual Trace Spec (`anomaly-decomposition-diagram`):**

* Step 1 — **Flat Table Trap**: `flat_enroll(student, course, prof_email)` repeats `prof_email` on every row.
* Step 2 — **Spot Anomalies**: Deleting the only student in `SQL101` erases `prof_email` (Delete Anomaly).
* Step 3 — **Decompose Cleanly**: Split into `courses(course, prof_email)` and `enrollments(student, course)`.

**Syntax & Code Example:**

```sql
-- Normalized decomposition eliminates all 3 anomalies:
CREATE TABLE courses (course_code TEXT PRIMARY KEY, title TEXT NOT NULL, prof_email TEXT NOT NULL);
CREATE TABLE enrollments (student_id INTEGER NOT NULL, course_code TEXT NOT NULL REFERENCES courses(course_code), PRIMARY KEY (student_id, course_code));
-- Can insert a course with 0 students (no Insert Anomaly)!
INSERT INTO courses VALUES ('SQL101', 'Database Engineering', 'prof@uni.edu');
SELECT * FROM courses;
```

* Line 2: `courses` stores `prof_email` in exactly one authoritative place.
* Line 5: Inserting `SQL101` succeeds even before any student enrolls.

**Common Mistake — Dumping every attribute into one 'mega-table' to avoid writing joins:** Avoiding simple joins in OLTP schemas causes severe update/delete anomalies and wasted storage.

```sql
-- Avoid:
CREATE TABLE mega_orders (order_id INT, cust_name TEXT, cust_addr TEXT, prod_name TEXT, prod_desc TEXT);
-- Use:
CREATE TABLE customers (...); CREATE TABLE products (...); CREATE TABLE orders (...);
```

**Quick Check (Active Recall):**

1. You cannot add a new department to `emp_flat(emp_id, name, dept_name)` until at least one employee is hired into it. Which anomaly is this? — (A) Update Anomaly | (B) Insert Anomaly | (C) Delete Anomaly | (D) Join Anomaly\
   *Answer:* **B** — Being blocked from inserting an independent entity without another entity is an Insert Anomaly.
2. What does the functional dependency `student_id -> email` mean? — (A) Every email belongs to many students | (B) Knowing `student_id` uniquely determines `email` | (C) `email` is always NULL | (D) `student_id` is a foreign key\
   *Answer:* **B** — In `X -> Y`, `X` (the determinant) uniquely determines `Y`.

**Graduated Coding Practice:**

* **\[Easy\] Detect Update Anomaly Inconsistency:** Create `bad_flat(course TEXT, prof_email TEXT)`, seed `('SQL','a@uni.edu'), ('SQL','old@uni.edu')`. Write a query that detects courses violating `course -> prof_email` (`HAVING COUNT(DISTINCT prof_email) > 1`). *(Input: Conflicting emails for SQL. Output: `SQL | 2`. Constraints: Use `COUNT(DISTINCT prof_email) > 1`.)*
  * Sample 1: Input `2 distinct emails for SQL` -> Output `SQL|2`
  * Sample 2: Input `Violation count` -> Output `1 row`
  * *Hints:* `GROUP BY course HAVING COUNT(DISTINCT prof_email) > 1`.

  ```sql
  
  ```

CREATE TABLE bad_flat (course TEXT, prof_email TEXT); INSERT INTO bad_flat VALUES ('SQL', 'a@uni.edu'), ('SQL', 'old@uni.edu'); SELECT course, COUNT(DISTINCT prof_email) AS email_variants FROM bad_flat GROUP BY course HAVING COUNT(DISTINCT prof_email) > 1;

````
- **[Medium] Eliminate Delete Anomaly by Splitting Tables:** Create normalized `depts(dept_id INTEGER PRIMARY KEY, dept_name TEXT)` and `emps(emp_id INTEGER PRIMARY KEY, name TEXT, dept_id INTEGER REFERENCES depts(dept_id))`. Seed 1 dept and 1 emp, delete the employee, and verify the department still exists. *(Input: Delete last employee in dept 1. Output: `1 | Eng` still intact. Constraints: Query `depts` after deleting from `emps`.)*
- Sample 1: Input `Delete emp 1` -> Output `1|Eng`
- Sample 2: Input `Zero data loss` -> Output `1 row in depts`
- *Hints:* Delete from `emps`, then `SELECT * FROM depts;`.
```sql
CREATE TABLE depts (dept_id INTEGER PRIMARY KEY, dept_name TEXT);
CREATE TABLE emps (emp_id INTEGER PRIMARY KEY, name TEXT, dept_id INTEGER REFERENCES depts(dept_id));
INSERT INTO depts VALUES (1, 'Eng');
INSERT INTO emps VALUES (10, 'Asha', 1);
DELETE FROM emps WHERE emp_id = 10;
SELECT * FROM depts;
````

* **\[Hard\] Single-Point Update Proof:** Create `instructors(id INTEGER PRIMARY KEY, email TEXT)` and `sections(sec_id INTEGER PRIMARY KEY, inst_id INTEGER REFERENCES instructors(id))`. Seed 1 instructor teaching 3 sections, update the instructor's email once, and join to verify all 3 sections reflect the new email. *(Input: 1 instructor, 3 sections. Output: All 3 sections show `'new@uni.edu'`. Constraints: Update only `instructors`.)*
  * Sample 1: Input `1 UPDATE in instructors` -> Output `3 joined rows with new@uni.edu`
  * Sample 2: Input `Zero stale copies` -> Output `3 rows`
  * *Hints:* Update `instructors`, then `INNER JOIN sections`.

  ```sql
  
  ```

CREATE TABLE instructors (id INTEGER PRIMARY KEY, email TEXT); CREATE TABLE sections (sec_id INTEGER PRIMARY KEY, inst_id INTEGER REFERENCES instructors(id)); INSERT INTO instructors VALUES (1, 'old@uni.edu'); INSERT INTO sections VALUES (101, 1), (102, 1), (103, 1); UPDATE instructors SET email = 'new@uni.edu' WHERE id = 1; SELECT s.sec_id, i.email FROM sections s INNER JOIN instructors i ON s.inst_id = i.id ORDER BY s.sec_id;

````
**Debugging Drill (Spot & Fix the Bug):** Identify why updating `customer_city` in this unnormalized `orders` table risks an Update Anomaly and show the normalized table split.
```sql
CREATE TABLE orders_flat (order_id INTEGER PRIMARY KEY, cust_id INTEGER, cust_city TEXT, total INTEGER);
````

*Fix & Explanation:* Move `cust_city` into `customers` so each customer's city is stored in exactly one place.

### SQL-8.2: First & Second Normal Forms (1NF Atomicity & 2NF Partial Dependencies)

**Difficulty:** Medium | **Duration:** 17 min | **Objective:** Normalize schemas to 1NF (atomic columns, no repeating groups) and 2NF (eliminate partial dependencies on composite keys).

**Why It Matters:** 1NF says 'one fact per cell, no comma-lists.' 2NF says 'if your primary key is a 2-column pair `(order_id, product_id)`, every other column must depend on BOTH columns—not just `product_id` alone.' *Real-world use:* Cleaning up spreadsheet imports (`phone1, phone2, phone3` or comma-separated skills) and splitting `order_items` cleanly from `products`.

**Core Concept:** **1NF**: Every column holds atomic (indivisible) values, every table has a primary key, and there are no repeating column groups (`tag1, tag2, tag3`). **2NF**: Must be in 1NF AND every non-key attribute must depend on the **entire** primary key (no **partial dependency** on just part of a composite key). For example, in `order_items(order_id, product_id, qty, product_name)`, `product_name` depends only on `product_id` -> move `product_name` to `products(product_id, product_name)`!

**Visual Trace Spec (`norm-1nf-2nf-flow`):**

* Step 1 — **Fix 1NF**: Replace `skills = 'SQL, Python'` with a child table `student_skills(student_id, skill)`.
* Step 2 — **Spot Partial Dep**: In `PK(order_id, product_id)`, `product_name` depends ONLY on `product_id`.
* Step 3 — **Achieve 2NF**: Move `product_name` to `products`; keep `qty` (depends on BOTH keys) in `order_items`.

**Syntax & Code Example:**

```sql
-- 2NF Schema: product_name depends only on product_id, while qty depends on (order_id, product_id)
CREATE TABLE products (product_id INTEGER PRIMARY KEY, product_name TEXT NOT NULL);
CREATE TABLE order_items (
    order_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL REFERENCES products(product_id),
    qty INTEGER NOT NULL,
    PRIMARY KEY (order_id, product_id)
);
INSERT INTO products VALUES (10, 'SQL Handbook');
INSERT INTO order_items VALUES (1, 10, 2), (2, 10, 1);
SELECT oi.order_id, p.product_name, oi.qty FROM order_items oi INNER JOIN products p ON oi.product_id = p.product_id;
```

* Line 2: `product_name` lives in `products` keyed solely by `product_id`.
* Line 6: `qty` depends on the full composite key `(order_id, product_id)`, satisfying 2NF.

**Common Mistake — Creating numbered repeating columns (`phone1, phone2, phone3`) instead of a child table:** Numbered columns violate 1NF, waste NULL space, and break the moment someone has 4 phone numbers.

```sql
-- Avoid:
CREATE TABLE contacts (id INTEGER PRIMARY KEY, name TEXT, phone1 TEXT, phone2 TEXT, phone3 TEXT);
-- Use:
CREATE TABLE contacts (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE contact_phones (contact_id INTEGER REFERENCES contacts(id), phone TEXT, PRIMARY KEY (contact_id, phone));
```

**Quick Check (Active Recall):**

1. If a table has a single-column primary key and is in 1NF, is it automatically in 2NF? — (A) Yes, because partial dependencies can only occur on a composite primary key | (B) No, never | (C) Only if it has `CHECK` constraints | (D) Only in PostgreSQL\
   *Answer:* **A** — A single-column PK has no proper subset to partially depend on, so 1NF + single-column PK => 2NF.
2. In `enrollments(student_id, course_id, grade, course_title)` with `PK(student_id, course_id)`, which column violates 2NF? — (A) grade | (B) course_title | (C) student_id | (D) course_id\
   *Answer:* **B** — `course_title` depends only on `course_id`, not on `student_id`.

**Graduated Coding Practice:**

* **\[Easy\] Normalize Repeating Phone Columns to 1NF:** Create `users(id INTEGER PRIMARY KEY, name TEXT)` and `user_phones(user_id INTEGER REFERENCES users(id), phone TEXT, PRIMARY KEY (user_id, phone))`. Insert Asha with 2 phones and query `u.name, p.phone` ordered by `p.phone`. *(Input: 1 user, 2 phone rows. Output: 2 atomic rows. Constraints: Zero repeating columns.)*
  * Sample 1: Input `Asha + 2 phones` -> Output `Asha|111 / Asha|222`
  * Sample 2: Input `Row count` -> Output `2 rows`
  * *Hints:* Join `users` and `user_phones` on `u.id = p.user_id`.

  ```sql
  
  ```

CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT); CREATE TABLE user_phones (user_id INTEGER REFERENCES users(id), phone TEXT, PRIMARY KEY (user_id, phone)); INSERT INTO users VALUES (1, 'Asha'); INSERT INTO user_phones VALUES (1, '111'), (1, '222'); SELECT u.name, p.phone FROM users u INNER JOIN user_phones p ON u.id = p.user_id ORDER BY p.phone;

````
- **[Medium] Fix 2NF Violation in Enrollments:** Decompose `(student_id, course_id, course_title, grade)` into 2NF tables `courses(course_id TEXT PRIMARY KEY, course_title TEXT)` and `enrollments(student_id INTEGER, course_id TEXT REFERENCES courses(course_id), grade TEXT, PRIMARY KEY (student_id, course_id))`. Seed 1 course and 2 enrollments and join them. *(Input: 1 course, 2 students. Output: 2 joined rows. Constraints: `course_title` must live ONLY in `courses`.)*
- Sample 1: Input `CS101 + 2 students` -> Output `1|Databases|A / 2|Databases|B`
- Sample 2: Input `2NF verified` -> Output `2 rows`
- *Hints:* Move `course_title` to `courses`.
```sql
CREATE TABLE courses (course_id TEXT PRIMARY KEY, course_title TEXT NOT NULL);
CREATE TABLE enrollments (
  student_id INTEGER NOT NULL,
  course_id TEXT NOT NULL REFERENCES courses(course_id),
  grade TEXT NOT NULL,
  PRIMARY KEY (student_id, course_id)
);
INSERT INTO courses VALUES ('CS101', 'Databases');
INSERT INTO enrollments VALUES (1, 'CS101', 'A'), (2, 'CS101', 'B');
SELECT e.student_id, c.course_title, e.grade FROM enrollments e INNER JOIN courses c ON e.course_id = c.course_id ORDER BY e.student_id;
````

* **\[Hard\] 2NF Project Assignments Schema:** Decompose `(emp_id, proj_id, proj_budget, hours_worked)` into 2NF `projects(proj_id INTEGER PRIMARY KEY, proj_budget INTEGER)` and `assignments(emp_id INTEGER, proj_id INTEGER REFERENCES projects(proj_id), hours_worked INTEGER, PRIMARY KEY (emp_id, proj_id))`. Seed 2 assignments on project 10 and compute total hours per project. *(Input: Project 10 (budget 50000), 2 assignments (20h + 30h). Output: `10 | 50000 | 50`. Constraints: Keep `proj_budget` in `projects` only.)*
  * Sample 1: Input `20h + 30h` -> Output `10|50000|50`
  * Sample 2: Input `Exact budget` -> Output `50000 (not summed twice!)`
  * *Hints:* `GROUP BY p.proj_id, p.proj_budget`.

  ```sql
  
  ```

CREATE TABLE projects (proj_id INTEGER PRIMARY KEY, proj_budget INTEGER); CREATE TABLE assignments (emp_id INTEGER, proj_id INTEGER REFERENCES projects(proj_id), hours_worked INTEGER, PRIMARY KEY (emp_id, proj_id)); INSERT INTO projects VALUES (10, 50000); INSERT INTO assignments VALUES (1, 10, 20), (2, 10, 30); SELECT p.proj_id, p.proj_budget, SUM(a.hours_worked) AS total_hours FROM projects p INNER JOIN assignments a ON p.proj_id = a.proj_id GROUP BY p.proj_id, p.proj_budget;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the 1NF violation of storing comma-separated tags in one column.
```sql
CREATE TABLE posts (id INTEGER PRIMARY KEY, title TEXT, tags TEXT);
````

*Fix & Explanation:* Extract multi-valued `tags` into a normalized child table so every cell holds one atomic value.

### SQL-8.3: Third Normal Form (3NF Transitive Dependencies) & BCNF

**Difficulty:** Medium–Hard | **Duration:** 18 min | **Objective:** Eliminate transitive dependencies (`PK -> A -> B`) to reach 3NF and apply Boyce-Codd Normal Form (BCNF) when non-key determinants exist.

**Why It Matters:** The famous 3NF motto says every non-key column must depend on **the key, the whole key (2NF), and nothing but the key (3NF)**—if `student_id -> zip_code -> city`, then `city` depends on `zip_code`, not directly on `student_id`! *Real-world use:* Separating `postal_codes(zip -> city, state)` or `departments(dept_id -> dept_location)` from `employees` so changing a department's building requires 1 update, not 500.

**Core Concept:** **3NF**: In 2NF AND no **transitive dependency** (`PK -> non_key_A -> non_key_B`). Extract `(non_key_A, non_key_B)` into its own lookup table! **BCNF (Boyce-Codd Normal Form)** is a stricter version of 3NF: for *every* non-trivial functional dependency `X -> Y`, `X` MUST be a **superkey** (eliminating rare edge cases where a non-key column determines part of a composite candidate key).

**Visual Trace Spec (`norm-3nf-bcnf`):**

* Step 1 — **Spot Transitive Chain**: `emp_id -> dept_id -> dept_building` inside `employees`.
* Step 2 — **Split to 3NF**: Create `departments(dept_id PK, dept_building)` and keep only `dept_id` FK in `employees`.
* Step 3 — **Verify BCNF**: Every determinant (`emp_id`, `dept_id`) is now a primary/superkey of its table.

**Syntax & Code Example:**

```sql
-- 3NF / BCNF: dept_building depends on dept_id, not directly on emp_id
CREATE TABLE departments (dept_id INTEGER PRIMARY KEY, dept_name TEXT, building TEXT);
CREATE TABLE employees (emp_id INTEGER PRIMARY KEY, name TEXT, dept_id INTEGER REFERENCES departments(dept_id));
INSERT INTO departments VALUES (1, 'Engineering', 'Tower A');
INSERT INTO employees VALUES (101, 'Asha', 1), (102, 'Dev', 1);
SELECT e.name, d.dept_name, d.building FROM employees e INNER JOIN departments d ON e.dept_id = d.dept_id ORDER BY e.emp_id;
```

* Line 2: `building` depends directly on `dept_id` in `departments`.
* Line 3: `employees` stores only the `dept_id` foreign key—zero transitive dependency.

**Common Mistake — Storing `zip_code`, `city`, and `state` repeatedly inside `orders` or `employees`:** Transitive dependencies (`emp_id -> dept_id -> dept_floor`) reintroduce update anomalies.

```sql
-- Avoid:
CREATE TABLE employees (emp_id INT PRIMARY KEY, name TEXT, dept_id INT, dept_name TEXT, dept_floor INT);
-- Use:
CREATE TABLE departments (dept_id INT PRIMARY KEY, dept_name TEXT, dept_floor INT);
CREATE TABLE employees (emp_id INT PRIMARY KEY, name TEXT, dept_id INT REFERENCES departments(dept_id));
```

**Quick Check (Active Recall):**

1. In `books(isbn PK, title, publisher_id, publisher_country)`, which functional dependency violates 3NF? — (A) isbn -> title | (B) publisher_id -> publisher_country | (C) isbn -> publisher_id | (D) None\
   *Answer:* **B** — `isbn -> publisher_id -> publisher_country` is a transitive dependency; extract `publishers(publisher_id PK, publisher_country)`.
2. What does Boyce-Codd Normal Form (BCNF) require for every non-trivial dependency `X -> Y`? — (A) `Y` is nullable | (B) `X` is a superkey | (C) `X` is an integer | (D) The table has at least 3 columns\
   *Answer:* **B** — BCNF requires every determinant `X` to be a superkey.

**Graduated Coding Practice:**

* **\[Easy\] Decompose Publishers to 3NF:** Split `(isbn, title, pub_id, pub_city)` into 3NF tables `publishers(pub_id INTEGER PRIMARY KEY, pub_city TEXT)` and `books(isbn TEXT PRIMARY KEY, title TEXT, pub_id INTEGER REFERENCES publishers(pub_id))`. Seed 1 publisher and 2 books, then join them. *(Input: 1 publisher, 2 books. Output: 2 joined book rows. Constraints: `pub_city` exists only in `publishers`.)*
  * Sample 1: Input `O'Reilly + 2 books` -> Output `2 rows with pub_city`
  * Sample 2: Input `3NF achieved` -> Output `Zero transitive deps`
  * *Hints:* Move `pub_city` to `publishers`.

  ```sql
  
  ```

CREATE TABLE publishers (pub_id INTEGER PRIMARY KEY, pub_city TEXT); CREATE TABLE books (isbn TEXT PRIMARY KEY, title TEXT, pub_id INTEGER REFERENCES publishers(pub_id)); INSERT INTO publishers VALUES (1, 'Sebastopol'); INSERT INTO books VALUES ('978-1', 'DDIA', 1), ('978-2', 'SQL Antipatterns', 1); SELECT b.isbn, b.title, p.pub_city FROM books b INNER JOIN publishers p ON b.pub_id = p.pub_id ORDER BY b.isbn;

````
- **[Medium] 3NF Postal Code Lookup:** Split `(cust_id, name, zip, city)` into `postal_codes(zip TEXT PRIMARY KEY, city TEXT)` and `customers(cust_id INTEGER PRIMARY KEY, name TEXT, zip TEXT REFERENCES postal_codes(zip))`. Seed `'641001' -> 'Coimbatore'` with 2 customers and query `c.name, p.city`. *(Input: 1 zip, 2 customers. Output: 2 customers in Coimbatore. Constraints: Store `city` only in `postal_codes`.)*
- Sample 1: Input `641001 -> Coimbatore` -> Output `Asha|Coimbatore / Dev|Coimbatore`
- Sample 2: Input `Row count` -> Output `2 rows`
- *Hints:* Use `TEXT` for `zip`.
```sql
CREATE TABLE postal_codes (zip TEXT PRIMARY KEY, city TEXT);
CREATE TABLE customers (cust_id INTEGER PRIMARY KEY, name TEXT, zip TEXT REFERENCES postal_codes(zip));
INSERT INTO postal_codes VALUES ('641001', 'Coimbatore');
INSERT INTO customers VALUES (1, 'Asha', '641001'), (2, 'Dev', '641001');
SELECT c.name, p.city FROM customers c INNER JOIN postal_codes p ON c.zip = p.zip ORDER BY c.cust_id;
````

* **\[Hard\] BCNF Instructor-Subject Decomposition:** In a school where each instructor teaches ONLY one subject (`instructor -> subject`), decompose `(student, subject, instructor)` into BCNF: `instructor_subject(instructor TEXT PRIMARY KEY, subject TEXT NOT NULL)` and `student_instructor(student TEXT, instructor TEXT REFERENCES instructor_subject(instructor), PRIMARY KEY (student, instructor))`. Seed and join to show `(student, subject, instructor)`. *(Input: 2 instructors, 2 student assignments. Output: 2 BCNF-clean rows. Constraints: Every determinant is a primary key.)*
  * Sample 1: Input `Prof A -> SQL, Prof B -> Python` -> Output `Asha|SQL|Prof A / Dev|Python|Prof B`
  * Sample 2: Input `BCNF verified` -> Output `2 rows`
  * *Hints:* `instructor_subject` enforces `instructor -> subject` via PK.

  ```sql
  
  ```

CREATE TABLE instructor_subject (instructor TEXT PRIMARY KEY, subject TEXT NOT NULL); CREATE TABLE student_instructor (student TEXT, instructor TEXT REFERENCES instructor_subject(instructor), PRIMARY KEY (student, instructor)); INSERT INTO instructor_subject VALUES ('Prof A', 'SQL'), ('Prof B', 'Python'); INSERT INTO student_instructor VALUES ('Asha', 'Prof A'), ('Dev', 'Prof B'); SELECT si.student, isub.subject, si.instructor FROM student_instructor si INNER JOIN instructor_subject isub ON si.instructor = isub.instructor ORDER BY si.student;

````
**Debugging Drill (Spot & Fix the Bug):** Identify and fix the 3NF transitive dependency in this `invoices` table.
```sql
CREATE TABLE invoices (inv_id INTEGER PRIMARY KEY, client_id INTEGER, client_tax_id TEXT, amount INTEGER);
````

*Fix & Explanation:* `inv_id -> client_id -> client_tax_id` is a transitive dependency; move `client_tax_id` into `clients`.

### SQL-8.4: Modeling 1:1, 1:N, and M:N Relationships with Junction Tables

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Translate Entity-Relationship cardinalities (1:1, 1:N, M:N) into SQL schemas using `UNIQUE` foreign keys and junction tables.

**Why It Matters:** One person has one passport (1:1); one department has many employees (1:N); many students enroll in many courses (M:N)—and M:N always needs a bridge table in the middle. *Real-world use:* Users <-> Roles (`user_roles`), Orders <-> Products (`order_items`), and Doctors <-> Patients (`appointments`).

**Core Concept:** **1:1**: Put a `FOREIGN KEY` with a `UNIQUE` constraint on the child table (e.g., `user_profiles.user_id UNIQUE REFERENCES users(id)`). **1:N**: Put a non-unique `FOREIGN KEY` on the 'many' side (`orders.customer_id`). **M:N**: Create a **junction (bridge) table** containing foreign keys to both parent tables plus a composite `PRIMARY KEY (a_id, b_id)` and any relationship attributes (like `enrolled_on` or `quantity`).

**Visual Trace Spec (`er-cardinality-diagram`):**

* Step 1 — **1:1 Link**: `passports.user_id UNIQUE REFERENCES users(id)` allows at most 1 passport per user.
* Step 2 — **1:N Link**: `orders.user_id REFERENCES users(id)` allows many orders per user.
* Step 3 — **M:N Junction**: `user_roles(user_id, role_id)` with composite PK links users to many roles and roles to many users.

**Syntax & Code Example:**

```sql
PRAGMA foreign_keys = ON;
CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
CREATE TABLE roles (id INTEGER PRIMARY KEY, role_name TEXT NOT NULL UNIQUE);
CREATE TABLE user_roles (
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role_id INTEGER NOT NULL REFERENCES roles(id) ON DELETE CASCADE,
    PRIMARY KEY (user_id, role_id)
);
INSERT INTO users VALUES (1, 'Asha');
INSERT INTO roles VALUES (1, 'admin'), (2, 'author');
INSERT INTO user_roles VALUES (1, 1), (1, 2);
SELECT u.name, r.role_name FROM user_roles ur INNER JOIN users u ON ur.user_id = u.id INNER JOIN roles r ON ur.role_id = r.id ORDER BY r.role_name;
```

* Line 4: `user_roles` resolves the M:N relationship between `users` and `roles`.
* Line 7: Composite PK prevents assigning the same role twice to the same user.

**Common Mistake — Forgetting `UNIQUE` on the foreign key in a 1:1 table:** Making `user_id` the `PRIMARY KEY` (or `UNIQUE NOT NULL`) strictly enforces 1:1 cardinality.

```sql
-- Avoid:
CREATE TABLE user_profiles (profile_id INT PRIMARY KEY, user_id INT REFERENCES users(id));
-- Allows multiple profiles for the same user (1:N, not 1:1)!
-- Use:
CREATE TABLE user_profiles (user_id INT PRIMARY KEY REFERENCES users(id), bio TEXT);
```

**Quick Check (Active Recall):**

1. How is a Many-to-Many (M:N) relationship implemented in an RDBMS? — (A) With a comma-separated list column | (B) With a junction table containing foreign keys to both parent tables | (C) With a `CHECK` constraint | (D) With `CROSS JOIN`\
   *Answer:* **B** — A junction table decomposes M:N into two clean 1:N foreign key relationships.
2. In a 1:N relationship between `departments` (1) and `employees` (N), which table holds the `FOREIGN KEY`? — (A) `departments` | (B) `employees` (the 'many' side) | (C) Neither | (D) Both\
   *Answer:* **B** — The foreign key always lives on the 'many' (N) side.

**Graduated Coding Practice:**

* **\[Easy\] Enforce a 1:1 User Profile:** Enable FKs, create `users(id INTEGER PRIMARY KEY, name TEXT)` and `profiles(user_id INTEGER PRIMARY KEY REFERENCES users(id), bio TEXT)`. Insert 1 user and profile and join them. *(Input: 1 user + 1 profile. Output: `Asha | SQL Engineer`. Constraints: `profiles.user_id` is both PK and FK.)*
  * Sample 1: Input `1:1 link` -> Output `Asha|SQL Engineer`
  * Sample 2: Input `Count` -> Output `1 row`
  * *Hints:* `user_id INTEGER PRIMARY KEY REFERENCES users(id)`.

  ```sql
  
  ```

PRAGMA foreign_keys = ON; CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT); CREATE TABLE profiles (user_id INTEGER PRIMARY KEY REFERENCES users(id), bio TEXT); INSERT INTO users VALUES (1, 'Asha'); INSERT INTO profiles VALUES (1, 'SQL Engineer'); SELECT u.name, p.bio FROM users u INNER JOIN profiles p ON u.id = p.user_id;

````
- **[Medium] M:N Books and Authors Junction:** Create `books(id INTEGER PRIMARY KEY, title TEXT)`, `authors(id INTEGER PRIMARY KEY, name TEXT)`, and `book_authors(book_id INTEGER REFERENCES books(id), author_id INTEGER REFERENCES authors(id), PRIMARY KEY (book_id, author_id))`. Seed 1 co-authored book with 2 authors and list `(title, author)` ordered by `author`. *(Input: 1 book, 2 authors. Output: 2 rows showing both co-authors. Constraints: Use composite PK on `book_authors`.)*
- Sample 1: Input `Book 1 co-authored by A and B` -> Output `SQL Guide|Asha / SQL Guide|Dev`
- Sample 2: Input `Count` -> Output `2 rows`
- *Hints:* Join `book_authors` to `books` and `authors`.
```sql
CREATE TABLE books (id INTEGER PRIMARY KEY, title TEXT);
CREATE TABLE authors (id INTEGER PRIMARY KEY, name TEXT);
CREATE TABLE book_authors (book_id INTEGER REFERENCES books(id), author_id INTEGER REFERENCES authors(id), PRIMARY KEY (book_id, author_id));
INSERT INTO books VALUES (1, 'SQL Guide');
INSERT INTO authors VALUES (1, 'Asha'), (2, 'Dev');
INSERT INTO book_authors VALUES (1, 1), (1, 2);
SELECT b.title, a.name FROM book_authors ba INNER JOIN books b ON ba.book_id = b.id INNER JOIN authors a ON ba.author_id = a.id ORDER BY a.name;
````

* **\[Hard\] Junction Table with Relationship Attributes:** Create `orders(id INTEGER PRIMARY KEY)`, `products(id INTEGER PRIMARY KEY, name TEXT)`, and `order_items(order_id INTEGER REFERENCES orders(id), product_id INTEGER REFERENCES products(id), qty INTEGER NOT NULL, unit_price_cents INTEGER NOT NULL, PRIMARY KEY (order_id, product_id))`. Seed order 1 with 2 products and compute total order value in cents. *(Input: 2 line items (2x500 + 3x200). Output: `1 | 1600`. Constraints: Store historical `unit_price_cents` on `order_items`.)*
  * Sample 1: Input `1000 + 600` -> Output `1|1600`
  * Sample 2: Input `Historical price snapshot` -> Output `1 row`
  * *Hints:* `SUM(qty * unit_price_cents) AS order_total_cents`.

  ```sql
  
  ```

CREATE TABLE orders (id INTEGER PRIMARY KEY); CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT); CREATE TABLE order_items (order_id INTEGER REFERENCES orders(id), product_id INTEGER REFERENCES products(id), qty INTEGER NOT NULL, unit_price_cents INTEGER NOT NULL, PRIMARY KEY (order_id, product_id)); INSERT INTO orders VALUES (1); INSERT INTO products VALUES (1, 'Book'), (2, 'Pen'); INSERT INTO order_items VALUES (1, 1, 2, 500), (1, 2, 3, 200); SELECT order_id, SUM(qty \* unit_price_cents) AS order_total_cents FROM order_items GROUP BY order_id;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the `profiles` table so a user cannot accidentally have two profiles (enforce 1:1).
```sql
CREATE TABLE profiles (id INTEGER PRIMARY KEY, user_id INTEGER REFERENCES users(id), bio TEXT);
````

*Fix & Explanation:* Adding `NOT NULL UNIQUE` to `user_id` enforces strict 1:1 cardinality.

### SQL-8.5: Strategic Denormalization vs OLTP / OLAP Trade-Offs

**Difficulty:** Medium–Hard | **Duration:** 18 min | **Objective:** Recognize when to stay strictly 3NF (OLTP writes) vs when intentional denormalization or pre-aggregated summary tables speed up OLAP reads.

**Why It Matters:** Normalization is like keeping one master copy of a recipe book so edits are clean (OLTP); denormalization is like taping a pre-calculated nutrition summary card onto the fridge so you can read it in 1 second (OLAP). *Real-world use:* Storing `unit_price_at_purchase` on `order_items` (historical snapshot), caching `comment_count` on posts, or building Star Schema fact/dimension tables for BI dashboards.

**Core Concept:** **OLTP** (Online Transaction Processing—apps, checkouts, banking) prioritizes fast, anomaly-free writes -> design in **3NF/BCNF** first. **OLAP** (Online Analytical Processing—dashboards, warehouses) prioritizes fast read aggregations across millions of rows -> uses **Star Schemas** (central Fact table + denormalized Dimension tables) and pre-aggregated daily summary tables. Rule of thumb: **normalize until it hurts, denormalize only when measured queries demand it**.

**Visual Trace Spec (`oltp-vs-olap-compare`):**

* Step 1 — **OLTP Write Path**: 3NF tables (`orders`, `order_items`, `products`) guarantee zero write anomalies.
* Step 2 — **Historical Snapshot**: `order_items.unit_price_at_sale` intentionally captures price at checkout time.
* Step 3 — **OLAP Summary Table**: `daily_sales_summary(sale_date, total_rev)` serves instant dashboard reads.

**Syntax & Code Example:**

```sql
-- Pre-aggregated OLAP summary table refreshed from 3NF OLTP orders
CREATE TABLE orders (id INTEGER PRIMARY KEY, order_date TEXT, amt INTEGER);
INSERT INTO orders VALUES (1, '2026-05-01', 100), (2, '2026-05-01', 250), (3, '2026-05-02', 180);
CREATE TABLE daily_summary (order_date TEXT PRIMARY KEY, order_cnt INTEGER, total_amt INTEGER);
INSERT INTO daily_summary (order_date, order_cnt, total_amt)
SELECT order_date, COUNT(*), SUM(amt) FROM orders GROUP BY order_date
ON CONFLICT(order_date) DO UPDATE SET order_cnt = excluded.order_cnt, total_amt = excluded.total_amt;
SELECT * FROM daily_summary ORDER BY order_date;
```

* Line 4: Creates a compact daily rollup table for fast dashboard reads.
* Line 5: Populates/refreshes the rollup idempotently via `ON CONFLICT DO UPDATE`.

**Common Mistake — Denormalizing prematurely without a mechanism to keep cached values in sync:** Every denormalized copy introduces a consistency burden—you must guarantee every write path updates it.

```sql
-- Avoid:
-- Storing customer_total_spend on customers and updating it in only 1 of 4 API endpoints -> instant drift!
-- Use:
-- Keep 3NF as source of truth; sync summary tables via triggers, transactions, or scheduled upserts.
```

**Quick Check (Active Recall):**

1. Why should `order_items` store `unit_price_at_sale` instead of always joining `products.current_price`? — (A) To make queries slower | (B) Because future catalog price changes must NOT rewrite historical invoice totals | (C) SQLite forbids joining `products` | (D) To violate 1NF\
   *Answer:* **B** — Historical point-in-time prices are a fact of the order itself, not a redundant copy of today's catalog price.
2. Which workload favors 3NF/BCNF normalization most strongly? — (A) High-write OLTP transactional apps (banking, e-commerce checkout) | (B) Static CSV archives | (C) Read-only BI star schemas | (D) Image storage\
   *Answer:* **A** — OLTP workloads rely on 3NF/BCNF to prevent update/insert/delete anomalies.

**Graduated Coding Practice:**

* **\[Easy\] Snapshot Historical Price at Sale:** Create `products(id INTEGER PRIMARY KEY, price INTEGER)` and `order_items(oid INTEGER, pid INTEGER, sold_price INTEGER)`. Insert product 1 at `100`, record sale `(10, 1, 100)`, update product 1's catalog price to `150`, and verify the historical order still reports `100`. *(Input: Price changes from 100 to 150 after sale. Output: `10 | 100`. Constraints: Query `sold_price` from `order_items`.)*
  * Sample 1: Input `Catalog updated to 150` -> Output `10|100`
  * Sample 2: Input `History preserved` -> Output `1 row`
  * *Hints:* Store `sold_price` in `order_items` at insert time.

  ```sql
  
  ```

CREATE TABLE products (id INTEGER PRIMARY KEY, price INTEGER); CREATE TABLE order_items (oid INTEGER, pid INTEGER, sold_price INTEGER); INSERT INTO products VALUES (1, 100); INSERT INTO order_items VALUES (10, 1, 100); UPDATE products SET price = 150 WHERE id = 1; SELECT oid, sold_price FROM order_items;

````
- **[Medium] Build a Category Summary Rollup Table:** Create `tx(cat TEXT, amt INTEGER)` (`('Books', 40), ('Books', 60), ('Tech', 200)`), create `cat_rollup(cat TEXT PRIMARY KEY, total INTEGER)`, populate it from `tx` using `INSERT ... SELECT ... ON CONFLICT(cat) DO UPDATE`, and select all ordered by `cat`. *(Input: 3 transactions. Output: `Books|100` and `Tech|200`. Constraints: Idempotent upsert refresh.)*
- Sample 1: Input `Books=100, Tech=200` -> Output `Books|100 / Tech|200`
- Sample 2: Input `Row count` -> Output `2 rows`
- *Hints:* `ON CONFLICT(cat) DO UPDATE SET total = excluded.total`.
```sql
CREATE TABLE tx (cat TEXT, amt INTEGER);
INSERT INTO tx VALUES ('Books', 40), ('Books', 60), ('Tech', 200);
CREATE TABLE cat_rollup (cat TEXT PRIMARY KEY, total INTEGER);
INSERT INTO cat_rollup (cat, total)
SELECT cat, SUM(amt) FROM tx GROUP BY cat
ON CONFLICT(cat) DO UPDATE SET total = excluded.total;
SELECT * FROM cat_rollup ORDER BY cat;
````

* **\[Hard\] Star Schema Fact + Dimension Revenue Query:** Create Star Schema tables `dim_date(date_key TEXT PRIMARY KEY, quarter TEXT)`, `dim_prod(prod_id INTEGER PRIMARY KEY, category TEXT)`, and `fact_sales(date_key TEXT, prod_id INTEGER, rev INTEGER)`. Seed Q1/Q2 sales and return `d.quarter, p.category, SUM(f.rev) AS total_rev` ordered by `d.quarter, p.category`. *(Input: Star schema with 2 dimensions and 1 fact table. Output: Grouped revenue by quarter and category. Constraints: Join `fact_sales` to both dimension tables.)*
  * Sample 1: Input `Q1 Books=150, Q2 Tech=300` -> Output `Q1|Books|150 / Q2|Tech|300`
  * Sample 2: Input `Row count` -> Output `2 rows`
  * *Hints:* Join `fact_sales f` to `dim_date d` and `dim_prod p`.

  ```sql
  
  ```

CREATE TABLE dim_date (date_key TEXT PRIMARY KEY, quarter TEXT); CREATE TABLE dim_prod (prod_id INTEGER PRIMARY KEY, category TEXT); CREATE TABLE fact_sales (date_key TEXT, prod_id INTEGER, rev INTEGER); INSERT INTO dim_date VALUES ('2026-01-15', 'Q1'), ('2026-04-10', 'Q2'); INSERT INTO dim_prod VALUES (1, 'Books'), (2, 'Tech'); INSERT INTO fact_sales VALUES ('2026-01-15', 1, 150), ('2026-04-10', 2, 300); SELECT d.quarter, p.category, SUM(f.rev) AS total_rev FROM fact_sales f INNER JOIN dim_date d ON f.date_key = d.date_key INNER JOIN dim_prod p ON f.prod_id = p.prod_id GROUP BY d.quarter, p.category ORDER BY d.quarter, p.category;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the rollup refresh query so re-running it updates existing dates instead of failing with `UNIQUE constraint failed`.
```sql
INSERT INTO daily_summary SELECT order_date, SUM(amt) FROM orders GROUP BY order_date;
````

*Fix & Explanation:* Add `ON CONFLICT(order_date) DO UPDATE` so the rollup refresh is idempotent.

### SQL-8.6: Schema Migration Best Practices (Expand-Contract & Zero-Downtime Patterns)

**Difficulty:** Medium–Hard | **Duration:** 18 min | **Objective:** Plan safe, backward-compatible database migrations using versioned scripts and the Expand-Backfill-Contract pattern.

**Why It Matters:** Renaming a live production column while servers are running is like swapping a car's tires at 60 mph—the **Expand-Contract** pattern adds the new column first, backfills it, switches the app, and only drops the old column once nothing reads it. *Real-world use:* Zero-downtime deployments in SaaS backends using migration trackers (`schema_migrations`), Flyway, Alembic, or Prisma Migrate.

**Core Concept:** Safe schema evolution follows two rules: (1) **Versioned Migrations**: track applied versions in a `schema_migrations(version PRIMARY KEY, applied_at)` table so every environment runs the exact same ordered scripts once. (2) **Expand-Backfill-Contract**: instead of an abrupt destructive rename/drop, **Expand** (add new nullable/defaulted column), **Backfill** (copy/transform data in batches), deploy code reading/writing the new column, then **Contract** (drop the legacy column).

**Visual Trace Spec (`expand-contract-migration`):**

* Step 1 — **Expand**: `ALTER TABLE users ADD COLUMN full_name TEXT;` (old app keeps running!).
* Step 2 — **Backfill**: `UPDATE users SET full_name = first_name || ' ' || last_name WHERE full_name IS NULL;`.
* Step 3 — **Contract**: Once new app version is live, drop legacy columns safely.

**Syntax & Code Example:**

```sql
CREATE TABLE schema_migrations (version TEXT PRIMARY KEY, applied_at TEXT NOT NULL);
CREATE TABLE users (id INTEGER PRIMARY KEY, first_name TEXT, last_name TEXT);
INSERT INTO users VALUES (1, 'Asha', 'Rao');
-- Step 1 (Expand): add new column without breaking old readers
ALTER TABLE users ADD COLUMN full_name TEXT;
-- Step 2 (Backfill): populate new column from legacy columns
UPDATE users SET full_name = first_name || ' ' || last_name WHERE full_name IS NULL;
INSERT INTO schema_migrations VALUES ('001_add_full_name', '2026-12-31');
SELECT id, full_name FROM users;
```

* Line 5: Expand phase adds `full_name` non-destructively.
* Line 7: Backfill phase populates existing rows idempotently (`WHERE full_name IS NULL`).
* Line 8: Records migration version in `schema_migrations`.

**Common Mistake — Running `ALTER TABLE ... RENAME COLUMN` directly before deploying updated application code:** During rolling deploys, old and new application containers run simultaneously and both must work against the database.

```sql
-- Avoid:
ALTER TABLE users RENAME COLUMN name TO full_name;
-- Every running backend server immediately crashes with 'no such column: name'!
-- Use:
ALTER TABLE users ADD COLUMN full_name TEXT;
UPDATE users SET full_name = name WHERE full_name IS NULL;
-- Deploy app reading full_name, then drop legacy column in a later migration.
```

**Quick Check (Active Recall):**

1. In the Expand-Contract pattern, what happens during the **Expand** phase? — (A) Drop the old table immediately | (B) Add the new column/table non-destructively while keeping old columns working | (C) Delete all rows | (D) Disable backups\
   *Answer:* **B** — Expand introduces the new schema alongside the old so running apps experience zero downtime.
2. Why do migration tools store applied script IDs in a `schema_migrations` table? — (A) To slow down queries | (B) To ensure each numbered migration runs exactly once in deterministic order | (C) To replace primary keys | (D) To encrypt passwords\
   *Answer:* **B** — Tracking applied versions prevents re-applying or skipping migrations across environments.

**Graduated Coding Practice:**

* **\[Easy\] Create a Migration Ledger:** Create `schema_migrations(version TEXT PRIMARY KEY, description TEXT NOT NULL)`, insert `'001_init'` and `'002_add_index'`, and query them ordered by `version`. *(Input: 2 migration records. Output: 2 rows ordered by version. Constraints: Use `IF NOT EXISTS`.)*
  * Sample 1: Input `001_init, 002_add_index` -> Output `001_init|... / 002_add_index|...`
  * Sample 2: Input `Count` -> Output `2 rows`
  * *Hints:* `CREATE TABLE IF NOT EXISTS schema_migrations (...)`.

  ```sql
  
  ```

CREATE TABLE IF NOT EXISTS schema_migrations (version TEXT PRIMARY KEY, description TEXT NOT NULL); INSERT OR IGNORE INTO schema_migrations VALUES ('001_init', 'Initial schema'), ('002_add_index', 'Add lookup index'); SELECT \* FROM schema_migrations ORDER BY version;

````
- **[Medium] Expand & Backfill Price to Integer Cents:** Create `items(id INTEGER PRIMARY KEY, price_dollars REAL)`, insert `(1, 19.99), (2, 5.50)`. Expand by adding `price_cents INTEGER`, backfill `CAST(ROUND(price_dollars * 100) AS INTEGER)`, and select `id, price_cents`. *(Input: 2 float prices. Output: `1|1999` and `2|550`. Constraints: Keep `price_dollars` intact during Expand/Backfill.)*
- Sample 1: Input `19.99 -> 1999, 5.50 -> 550` -> Output `1|1999 / 2|550`
- Sample 2: Input `Exact integer cents` -> Output `2 rows`
- *Hints:* `UPDATE items SET price_cents = CAST(ROUND(price_dollars * 100) AS INTEGER) WHERE price_cents IS NULL;`
```sql
CREATE TABLE items (id INTEGER PRIMARY KEY, price_dollars REAL);
INSERT INTO items VALUES (1, 19.99), (2, 5.50);
ALTER TABLE items ADD COLUMN price_cents INTEGER;
UPDATE items SET price_cents = CAST(ROUND(price_dollars * 100) AS INTEGER) WHERE price_cents IS NULL;
SELECT id, price_cents FROM items ORDER BY id;
````

* **\[Hard\] Full Expand-Backfill-Contract Column Migration:** Create `accounts(id INTEGER PRIMARY KEY, old_email TEXT)`, seed `(1, '  ASHA@UNI.EDU ')`. Expand by adding `email TEXT`, backfill `LOWER(TRIM(old_email))`, contract by dropping `old_email` (`ALTER TABLE accounts DROP COLUMN old_email;`), and select `*`. *(Input: 1 account. Output: `1 | asha@uni.edu`. Constraints: Execute all 3 phases (Expand, Backfill, Contract).)*
  * Sample 1: Input `'  ASHA@UNI.EDU '` -> Output `1|asha@uni.edu`
  * Sample 2: Input `Legacy column removed` -> Output `2 columns left`
  * *Hints:* `ALTER TABLE accounts DROP COLUMN old_email;`

  ```sql
  
  ```

CREATE TABLE accounts (id INTEGER PRIMARY KEY, old_email TEXT); INSERT INTO accounts VALUES (1, '  ASHA@UNI.EDU '); ALTER TABLE accounts ADD COLUMN email TEXT; UPDATE accounts SET email = LOWER(TRIM(old_email)) WHERE email IS NULL; ALTER TABLE accounts DROP COLUMN old_email; SELECT \* FROM accounts;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the backfill script so it safely skips already-backfilled rows instead of overwriting newer edits.
```sql
UPDATE users SET full_name = first_name || ' ' || last_name;
````

*Fix & Explanation:* Filtering `WHERE full_name IS NULL` makes the backfill idempotent and preserves rows already updated by new code.

### Section 8 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. Which normal form eliminates partial dependencies on a composite primary key? — (A) 1NF | (B) 2NF | (C) 3NF | (D) UNF *(Ans: **B** — 2NF removes attributes that depend on only part of a composite primary key.)*
2. Which normal form eliminates transitive dependencies (`PK -> A -> B`)? — (A) 1NF | (B) 2NF | (C) 3NF | (D) 0NF *(Ans: **C** — 3NF requires non-key columns to depend directly on the key and nothing else.)*
3. How do you enforce a 1:1 relationship between `users` and `user_settings`? — (A) Add a `UNIQUE` constraint on `user_settings.user_id` (or make it the PK) | (B) Use a `CROSS JOIN` | (C) Store JSON text | (D) Remove foreign keys *(Ans: **A** — A unique foreign key prevents multiple child rows per parent.)*
4. Why does the Expand-Contract pattern avoid downtime during column renames? — (A) It shuts down the database | (B) Both old and new columns coexist while app servers roll out, before dropping the old column | (C) It skips backfilling | (D) It disables constraints *(Ans: **B** — Keeping old and new schemas compatible during deployment prevents crashes.)*
5. Why should `order_items` store `unit_price_at_sale` even in a 3NF OLTP schema? — (A) It is a historical point-in-time fact that must not change when catalog prices update | (B) To waste space | (C) SQLite forbids joining `products` | (D) To create an Update Anomaly *(Ans: **A** — Invoice line prices are historical facts tied to the order, not live catalog prices.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* 1NF -> Atomic cells, primary key, zero repeating groups; 2NF -> No partial dependencies on composite primary keys; 3NF -> No transitive dependencies between non-key columns; Expand-Contract -> Zero-downtime 3-phase schema migration pattern
* *Lego Code-Block Puzzle:* Order the Expand-Backfill-Contract migration steps. (Correct block order: `[0, 1, 2, 3, 4]`)

**Mini-Project — Hospital / Clinic Normalized Schema & Zero-Downtime Migration Plan:** Design a 3NF/BCNF clinic database (`patients`, `doctors`, `departments`, `appointments`, `prescriptions`) and execute an Expand-Backfill-Contract migration.

* Eliminate all 1NF, 2NF, and 3NF anomalies across patients, doctors, and appointments.
* Model M:N `appointment_prescriptions` with a junction table and historical dosage/price attributes.
* Track migrations in `schema_migrations` and execute a non-destructive Expand-Backfill-Contract upgrade.

## Section 9: Transactions, ACID, Isolation & Concurrency (MVCC)

*Advanced Certification Tier · Level 4 — Advanced · Hard · \~115 mins*

### SQL-9.1: Transactions & ACID Properties (BEGIN, COMMIT, ROLLBACK)

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Group multi-statement writes into all-or-nothing atomic units using `BEGIN TRANSACTION`, `COMMIT`, and `ROLLBACK`.

**Why It Matters:** Transferring \$500 from Account A to Account B is two updates (debit A, credit B). A **transaction** seals both steps inside an envelope: either BOTH succeed (`COMMIT`) or NEITHER happens (`ROLLBACK`)—money can never vanish mid-crash. *Real-world use:* Bank transfers, e-commerce checkout (decrement inventory + create order + record payment), and bulk data imports (100x faster inside one transaction!).

**Core Concept:** A **Transaction** guarantees **ACID**: **A**tomicity (all-or-nothing), **C**onsistency (constraints like `CHECK (balance >= 0)` remain valid before and after), **I**solation (concurrent transactions don't corrupt each other), and **D**urability (committed changes survive power loss). Wrap related statements in `BEGIN TRANSACTION; ... COMMIT;` and abort on error with `ROLLBACK;`.

**Visual Trace Spec (`acid-transaction-trace`):**

* Step 1 — **BEGIN**: Opens atomic unit; balances: A=500, B=200.
* Step 2 — **Debit & Credit**: A becomes 300, B becomes 400 (still uncommitted).
* Step 3 — **COMMIT or ROLLBACK**: `COMMIT` persists both atomically; `ROLLBACK` restores A=500, B=200.

**Syntax & Code Example:**

```sql
CREATE TABLE accounts (id INTEGER PRIMARY KEY, owner TEXT, balance INTEGER NOT NULL CHECK (balance >= 0));
INSERT INTO accounts VALUES (1, 'Asha', 500), (2, 'Dev', 200);
BEGIN TRANSACTION;
UPDATE accounts SET balance = balance - 150 WHERE id = 1;
UPDATE accounts SET balance = balance + 150 WHERE id = 2;
COMMIT;
SELECT * FROM accounts ORDER BY id;
```

* Line 3: Starts an atomic transaction.
* Line 4: Debits Asha 150 and credits Dev 150.
* Line 6: `COMMIT` makes both changes permanent together.

**Common Mistake — Running 10,000 individual `INSERT`s in autocommit mode without a transaction:** In autocommit mode, SQLite wraps every single statement in its own durable disk sync; batching inside one transaction is orders of magnitude faster.

```sql
-- Avoid:
INSERT INTO logs VALUES (1); INSERT INTO logs VALUES (2); -- 10,000 separate disk fsyncs!
-- Use:
BEGIN TRANSACTION;
INSERT INTO logs VALUES (1);
INSERT INTO logs VALUES (2);
COMMIT; -- 1 single fsync (50x–100x faster)!
```

**Quick Check (Active Recall):**

1. Which ACID property ensures that a failed credit step undoes the earlier debit step so no money disappears? — (A) Atomicity | (B) Durability | (C) Normalization | (D) Indexing\
   *Answer:* **A** — Atomicity guarantees an all-or-nothing transaction outcome.
2. What happens if you run `UPDATE` inside `BEGIN TRANSACTION;` and then execute `ROLLBACK;`? — (A) The update is saved anyway | (B) All changes since `BEGIN` are undone | (C) The table is dropped | (D) Only half the rows revert\
   *Answer:* **B** — `ROLLBACK` cleanly reverts all uncommitted modifications.

**Graduated Coding Practice:**

* **\[Easy\] Atomic Transfer Commit:** Create `wallets(id INTEGER PRIMARY KEY, bal INTEGER)`, seed `(1, 1000), (2, 500)`. Transfer `250` from wallet 1 to wallet 2 inside `BEGIN TRANSACTION ... COMMIT;` and select all rows. *(Input: 1000 and 500 -> transfer 250. Output: `1|750` and `2|750`. Constraints: Wrap both `UPDATE`s in one transaction.)*
  * Sample 1: Input `Transfer 250` -> Output `1|750 / 2|750`
  * Sample 2: Input `Total conserved` -> Output `750 + 750 = 1500`
  * *Hints:* `BEGIN TRANSACTION; UPDATE ...; UPDATE ...; COMMIT;`

  ```sql
  
  ```

CREATE TABLE wallets (id INTEGER PRIMARY KEY, bal INTEGER); INSERT INTO wallets VALUES (1, 1000), (2, 500); BEGIN TRANSACTION; UPDATE wallets SET bal = bal - 250 WHERE id = 1; UPDATE wallets SET bal = bal + 250 WHERE id = 2; COMMIT; SELECT \* FROM wallets ORDER BY id;

````
- **[Medium] Verify ROLLBACK Restores State:** Create `stock(sku TEXT PRIMARY KEY, qty INTEGER)`, seed `('A', 10)`. Start a transaction, set `qty = 0`, then `ROLLBACK;`, and verify `qty` is still `10`. *(Input: Update then rollback. Output: `A | 10`. Constraints: Use `BEGIN TRANSACTION` and `ROLLBACK`.)*
- Sample 1: Input `Set 0 then ROLLBACK` -> Output `A|10`
- Sample 2: Input `Unchanged` -> Output `1 row`
- *Hints:* `BEGIN TRANSACTION; UPDATE stock SET qty = 0 WHERE sku = 'A'; ROLLBACK;`
```sql
CREATE TABLE stock (sku TEXT PRIMARY KEY, qty INTEGER);
INSERT INTO stock VALUES ('A', 10);
BEGIN TRANSACTION;
UPDATE stock SET qty = 0 WHERE sku = 'A';
ROLLBACK;
SELECT * FROM stock;
````

* **\[Hard\] Atomic Order + Inventory Decrement:** Create `inventory(sku TEXT PRIMARY KEY, qty INTEGER CHECK (qty >= 0))` and `orders(id INTEGER PRIMARY KEY, sku TEXT, qty INTEGER)`. Seed `('BOOK', 5)`. Inside one transaction, decrement `inventory` by 2 and insert order `(1, 'BOOK', 2)`, then select both remaining stock and order. *(Input: Order 2 of 5 books. Output: Inventory `3`, Order `1|BOOK|2`. Constraints: Both writes inside one `BEGIN ... COMMIT`.)*
  * Sample 1: Input `Order 2 books` -> Output `BOOK|3|1`
  * Sample 2: Input `Consistent state` -> Output `1 joined row`
  * *Hints:* Join `inventory` and `orders` after `COMMIT` to show both.

  ```sql
  
  ```

CREATE TABLE inventory (sku TEXT PRIMARY KEY, qty INTEGER CHECK (qty >= 0)); CREATE TABLE orders (id INTEGER PRIMARY KEY, sku TEXT, qty INTEGER); INSERT INTO inventory VALUES ('BOOK', 5); BEGIN TRANSACTION; UPDATE inventory SET qty = qty - 2 WHERE sku = 'BOOK'; INSERT INTO orders VALUES (1, 'BOOK', 2); COMMIT; SELECT i.sku, i.qty AS remaining, o.qty AS ordered FROM inventory i INNER JOIN orders o ON i.sku = o.sku;

````
**Debugging Drill (Spot & Fix the Bug):** Wrap these two dependent money-transfer updates in a transaction so a crash after line 1 cannot lose \$100.
```sql
UPDATE accounts SET bal = bal - 100 WHERE id = 1;
UPDATE accounts SET bal = bal + 100 WHERE id = 2;
````

*Fix & Explanation:* Without `BEGIN ... COMMIT`, each `UPDATE` commits separately, risking partial execution on failure.

### SQL-9.2: Partial Rollbacks with SAVEPOINT & RELEASE

**Difficulty:** Medium–Hard | **Duration:** 17 min | **Objective:** Use named `SAVEPOINT`, `ROLLBACK TO SAVEPOINT`, and `RELEASE SAVEPOINT` to undo only a failing sub-step while keeping earlier work.

**Why It Matters:** A `SAVEPOINT` is a video-game checkpoint inside a level: if you fail a tricky jump (like applying an optional promo code), you rewind to the checkpoint without restarting the whole game. *Real-world use:* Multi-step batch imports where one bad optional step can be rolled back without discarding the main order creation.

**Core Concept:** Inside an active transaction, `SAVEPOINT sp_name;` marks a named point. `ROLLBACK TO SAVEPOINT sp_name;` undoes only changes made *after* `sp_name` while keeping the outer transaction open. `RELEASE SAVEPOINT sp_name;` confirms the savepoint (merging it into the outer transaction; it still isn't permanent until the outer `COMMIT;`).

**Visual Trace Spec (`savepoint-stack-trace`):**

* Step 1 — **Step 1 Kept**: Insert `'Core Item'` -> `SAVEPOINT sp1;`.
* Step 2 — **Step 2 Rewound**: Insert `'Bad Addon'` -> `ROLLBACK TO sp1;` removes ONLY `'Bad Addon'`.
* Step 3 — **Commit Outer**: `RELEASE sp1; COMMIT;` persists `'Core Item'` cleanly.

**Syntax & Code Example:**

```sql
CREATE TABLE cart (item TEXT);
BEGIN TRANSACTION;
INSERT INTO cart VALUES ('Laptop');
SAVEPOINT add_coupon;
INSERT INTO cart VALUES ('Expired Promo');
ROLLBACK TO SAVEPOINT add_coupon;
RELEASE SAVEPOINT add_coupon;
COMMIT;
SELECT * FROM cart;
```

* Line 4: Creates checkpoint `add_coupon` after `'Laptop'` is safely inserted.
* Line 6: Rewinds `'Expired Promo'` without losing `'Laptop'`.
* Line 8: `COMMIT` persists `'Laptop'` only.

**Common Mistake — Forgetting that `ROLLBACK TO sp` does NOT end the outer transaction:** `ROLLBACK TO SAVEPOINT` only rewinds to the marker; you must still `COMMIT` (or `ROLLBACK`) the outer transaction.

```sql
-- Avoid:
BEGIN; INSERT INTO t VALUES (1); SAVEPOINT s1; INSERT INTO t VALUES (2); ROLLBACK TO s1;
-- Transaction is STILL open until COMMIT or ROLLBACK!
-- Use:
BEGIN; INSERT INTO t VALUES (1); SAVEPOINT s1; INSERT INTO t VALUES (2); ROLLBACK TO s1; RELEASE s1; COMMIT;
```

**Quick Check (Active Recall):**

1. In the `cart` example, what rows exist in `cart` after `COMMIT`? — (A) Empty table | (B) Only `'Laptop'` | (C) Both `'Laptop'` and `'Expired Promo'` | (D) Only `'Expired Promo'`\
   *Answer:* **B** — `ROLLBACK TO SAVEPOINT add_coupon` undoes `'Expired Promo'` while preserving `'Laptop'`.
2. Does `RELEASE SAVEPOINT sp1;` commit the outer transaction to disk? — (A) Yes, always | (B) No, it only merges the savepoint into the enclosing transaction; outer `COMMIT` is still needed | (C) It rolls back everything | (D) It drops the table\
   *Answer:* **B** — Only the outermost `COMMIT` persists the transaction.

**Graduated Coding Practice:**

* **\[Easy\] Keep Step 1, Undo Step 2:** Create `steps(name TEXT)`. Inside a transaction, insert `'Step 1'`, create `SAVEPOINT sp1`, insert `'Step 2'`, roll back to `sp1`, release `sp1`, commit, and select all rows. *(Input: 2 inserts, 1 rewound. Output: `Step 1`. Constraints: Use `SAVEPOINT` and `ROLLBACK TO SAVEPOINT`.)*
  * Sample 1: Input `Step 1 kept, Step 2 undone` -> Output `Step 1`
  * Sample 2: Input `Row count` -> Output `1 row`
  * *Hints:* `ROLLBACK TO SAVEPOINT sp1; RELEASE SAVEPOINT sp1; COMMIT;`

  ```sql
  
  ```

CREATE TABLE steps (name TEXT); BEGIN TRANSACTION; INSERT INTO steps VALUES ('Step 1'); SAVEPOINT sp1; INSERT INTO steps VALUES ('Step 2'); ROLLBACK TO SAVEPOINT sp1; RELEASE SAVEPOINT sp1; COMMIT; SELECT \* FROM steps;

````
- **[Medium] Nested Savepoints (Keep Outer, Undo Inner):** Create `log(msg TEXT)`. Begin transaction, insert `'A'`, `SAVEPOINT s1`, insert `'B'`, `SAVEPOINT s2`, insert `'C'`, rollback to `s2`, release `s2`, release `s1`, commit, and select all rows. *(Input: A, B kept; C undone. Output: `A` and `B`. Constraints: Use two nested savepoints.)*
- Sample 1: Input `Nested s1 and s2` -> Output `A / B`
- Sample 2: Input `Row count` -> Output `2 rows`
- *Hints:* `ROLLBACK TO SAVEPOINT s2;` then release `s2`, release `s1`, `COMMIT;`.
```sql
CREATE TABLE log (msg TEXT);
BEGIN TRANSACTION;
INSERT INTO log VALUES ('A');
SAVEPOINT s1;
INSERT INTO log VALUES ('B');
SAVEPOINT s2;
INSERT INTO log VALUES ('C');
ROLLBACK TO SAVEPOINT s2;
RELEASE SAVEPOINT s2;
RELEASE SAVEPOINT s1;
COMMIT;
SELECT * FROM log;
````

* **\[Hard\] Retry Fallback After Savepoint Rollback:** Create `orders(id INTEGER PRIMARY KEY, note TEXT)`. Begin transaction, insert `(1, 'Primary')`, `SAVEPOINT try_express`, update `note = 'Express Failed'`, rollback to `try_express`, update `note = 'Standard Fallback'`, release `try_express`, commit, and query `orders`. *(Input: Fallback path after savepoint rewind. Output: `1 | Standard Fallback`. Constraints: Keep outer transaction open after rewinding to apply the fallback.)*
  * Sample 1: Input `Express rewound -> Standard applied` -> Output `1|Standard Fallback`
  * Sample 2: Input `Final state` -> Output `1 row`
  * *Hints:* After `ROLLBACK TO SAVEPOINT try_express;`, run the fallback `UPDATE` before `RELEASE` and `COMMIT`.

  ```sql
  
  ```

CREATE TABLE orders (id INTEGER PRIMARY KEY, note TEXT); BEGIN TRANSACTION; INSERT INTO orders VALUES (1, 'Primary'); SAVEPOINT try_express; UPDATE orders SET note = 'Express Failed' WHERE id = 1; ROLLBACK TO SAVEPOINT try_express; UPDATE orders SET note = 'Standard Fallback' WHERE id = 1; RELEASE SAVEPOINT try_express; COMMIT; SELECT \* FROM orders;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the syntax error (`ROLLBACK SAVEPOINT` is missing `TO`).
```sql
ROLLBACK SAVEPOINT sp1;
````

*Fix & Explanation:* Partial rollback requires the `TO` keyword: `ROLLBACK TO SAVEPOINT sp1;`.

### SQL-9.3: Concurrency Anomalies (Dirty Read, Non-Repeatable Read, Phantom Read, Lost Update)

**Difficulty:** Hard | **Duration:** 20 min | **Objective:** Identify the four classic concurrency anomalies and write atomic relative updates to prevent Lost Updates.

**Why It Matters:** If two cashiers both read `stock = 1` at the same millisecond and both compute `1 - 1 = 0` in their app memory before writing `SET stock = 0`, you just sold 1 concert ticket to 2 people—a classic **Lost Update**! *Real-world use:* Preventing oversold inventory, double-spent wallet balances, and inconsistent financial reports under concurrent API traffic.

**Core Concept:** When multiple transactions interleave, four anomalies can occur: (1) **Dirty Read** (reading uncommitted data that later rolls back), (2) **Non-Repeatable Read** (reading the same row twice in one transaction and seeing different values after another tx commits an `UPDATE`), (3) **Phantom Read** (re-running a range query and seeing newly inserted rows), and (4) **Lost Update** (two read-modify-write cycles overwrite each other). First line of defense against Lost Updates: do atomic in-SQL updates (`SET stock = stock - 1 WHERE sku = 'X' AND stock >= 1`) instead of read-in-app-then-overwrite!

**Visual Trace Spec (`concurrency-anomaly-timeline`):**

* Step 1 — **Unsafe Read-Modify-Write**: Tx1 reads `bal=100`, Tx2 reads `bal=100`; Tx1 writes `150`, Tx2 writes `120` -> Tx1's +50 is LOST!
* Step 2 — **Atomic Relative Update**: Tx1 runs `SET bal = bal + 50`; Tx2 runs `SET bal = bal + 20` -> database serializes writes to `170`.
* Step 3 — **Guarded Decrement**: `WHERE stock >= 1` ensures only 1 buyer wins the last ticket.

**Syntax & Code Example:**

```sql
CREATE TABLE tickets (event_id INTEGER PRIMARY KEY, seats_left INTEGER NOT NULL CHECK (seats_left >= 0));
INSERT INTO tickets VALUES (1, 1);
-- Buyer 1 atomic guarded claim (succeeds, 1 row updated):
UPDATE tickets SET seats_left = seats_left - 1 WHERE event_id = 1 AND seats_left >= 1;
-- Buyer 2 concurrent attempt (0 rows updated — zero oversell!):
UPDATE tickets SET seats_left = seats_left - 1 WHERE event_id = 1 AND seats_left >= 1;
SELECT * FROM tickets;
```

* Line 4: Combines the availability check (`seats_left >= 1`) and decrement atomically inside one `UPDATE`.
* Line 6: Second buyer safely matches 0 rows instead of overselling or going negative.

**Common Mistake — Reading `balance` into application code, adding in Python/JS, and running `SET balance = <hardcoded>`:** Hardcoding a stale app-side calculation discards any concurrent commits that happened between `SELECT` and `UPDATE`.

```sql
-- Avoid:
-- App reads balance=100, computes 100+50=150
UPDATE accounts SET balance = 150 WHERE id = 1; -- Overwrites concurrent deposits!
-- Use:
UPDATE accounts SET balance = balance + 50 WHERE id = 1;
```

**Quick Check (Active Recall):**

1. Tx A reads uncommitted `balance = 500` written by Tx B, and then Tx B rolls back. Which anomaly occurred? — (A) Dirty Read | (B) Phantom Read | (C) Lost Update | (D) Deadlock\
   *Answer:* **A** — Reading uncommitted data that may roll back is a Dirty Read.
2. Why is `UPDATE tickets SET seats = seats - 1 WHERE id = 1 AND seats >= 1` safer than checking `SELECT seats` in app code first? — (A) It evaluates the check and decrement atomically under the database write lock, preventing overselling | (B) It disables constraints | (C) It runs without a table | (D) It allows negative seats\
   *Answer:* **A** — Combining check + mutation in a single atomic statement eliminates the TOCTOU race window.

**Graduated Coding Practice:**

* **\[Easy\] Atomic Relative Counter Increment:** Create `views(page TEXT PRIMARY KEY, hits INTEGER)`, seed `('/home', 10)`. Run two atomic relative increments (`hits = hits + 1`) and select the final row (`12`). *(Input: 2 sequential atomic increments. Output: `/home | 12`. Constraints: Use `SET hits = hits + 1`, never hardcoded constants.)*
  * Sample 1: Input `10 + 1 + 1` -> Output `/home|12`
  * Sample 2: Input `No lost update` -> Output `1 row`
  * *Hints:* `UPDATE views SET hits = hits + 1 WHERE page = '/home';`

  ```sql
  
  ```

CREATE TABLE views (page TEXT PRIMARY KEY, hits INTEGER); INSERT INTO views VALUES ('/home', 10); UPDATE views SET hits = hits + 1 WHERE page = '/home'; UPDATE views SET hits = hits + 1 WHERE page = '/home'; SELECT \* FROM views;

````
- **[Medium] Guarded Inventory Reservation with RETURNING:** Create `stock(sku TEXT PRIMARY KEY, qty INTEGER)`, seed `('GPU', 2)`. Reserve 2 units atomically using `UPDATE stock SET qty = qty - 2 WHERE sku = 'GPU' AND qty >= 2 RETURNING *;`, then attempt a second reservation of 1 unit (which safely returns 0 rows). *(Input: Stock 2 -> reserve 2 -> try reserve 1. Output: First succeeds (`GPU | 0`), final stock stays `0`. Constraints: Guard with `AND qty >= <requested>`.)*
- Sample 1: Input `2 - 2 = 0, next fails safely` -> Output `GPU|0`
- Sample 2: Input `Zero oversell` -> Output `Final qty = 0`
- *Hints:* `WHERE sku = 'GPU' AND qty >= 2`.
```sql
CREATE TABLE stock (sku TEXT PRIMARY KEY, qty INTEGER);
INSERT INTO stock VALUES ('GPU', 2);
UPDATE stock SET qty = qty - 2 WHERE sku = 'GPU' AND qty >= 2;
UPDATE stock SET qty = qty - 1 WHERE sku = 'GPU' AND qty >= 1;
SELECT * FROM stock;
````

* **\[Hard\] Guarded Coupon Redemption Cap:** Create `coupons(code TEXT PRIMARY KEY, used INTEGER, max_uses INTEGER)`, seed `('LAUNCH', 1, 2)`. Run two guarded redemption updates (`SET used = used + 1 WHERE code = 'LAUNCH' AND used < max_uses`) so `used` caps cleanly at `2`. *(Input: 1 of 2 used -> 2 attempts. Output: `LAUNCH | 2 | 2`. Constraints: Use `WHERE code = 'LAUNCH' AND used < max_uses`.)*
  * Sample 1: Input `Cap at max_uses=2` -> Output `LAUNCH|2|2`
  * Sample 2: Input `Never exceeds max_uses` -> Output `1 row`
  * *Hints:* `AND used < max_uses`.

  ```sql
  
  ```

CREATE TABLE coupons (code TEXT PRIMARY KEY, used INTEGER, max_uses INTEGER); INSERT INTO coupons VALUES ('LAUNCH', 1, 2); UPDATE coupons SET used = used + 1 WHERE code = 'LAUNCH' AND used < max_uses; UPDATE coupons SET used = used + 1 WHERE code = 'LAUNCH' AND used < max_uses; SELECT \* FROM coupons;

````
**Debugging Drill (Spot & Fix the Bug):** Fix this coupon update so concurrent callers cannot push `used` past `max_uses`.
```sql
UPDATE coupons SET used = used + 1 WHERE code = 'VIP';
````

*Fix & Explanation:* Adding `AND used < max_uses` enforces the redemption ceiling atomically inside the write.

### SQL-9.4: Isolation Levels (READ COMMITTED, REPEATABLE READ, SERIALIZABLE) & MVCC Snapshots

**Difficulty:** Hard | **Duration:** 20 min | **Objective:** Compare the 4 SQL isolation levels and explain how MVCC snapshots allow readers and writers to proceed without blocking each other.

**Why It Matters:** **MVCC (Multi-Version Concurrency Control)** is like Google Docs version history: when a reader starts a query, the database hands them a consistent snapshot of the document at timestamp T, so writers can keep editing version T+1 without freezing the reader! *Real-world use:* Understanding PostgreSQL's default `READ COMMITTED`, MySQL InnoDB's `REPEATABLE READ`, and SQLite's `SERIALIZABLE` isolation when debugging race conditions.

**Core Concept:** SQL defines four isolation levels from weakest to strongest: (1) `READ UNCOMMITTED` (allows Dirty Reads—rarely used); (2) `READ COMMITTED` (no Dirty Reads; each statement sees a fresh committed snapshot—PostgreSQL default); (3) `REPEATABLE READ` (one snapshot for the entire transaction—prevents Non-Repeatable Reads); (4) `SERIALIZABLE` (strictest—behaves as if transactions ran one-by-one, preventing Phantoms and Write Skew—SQLite default!). Modern engines implement this with **MVCC**: keeping row versions so readers never block writers and writers never block readers.

**Visual Trace Spec (`mvcc-snapshot-matrix`):**

* Step 1 — **READ COMMITTED**: Prevents Dirty Reads; allows Non-Repeatable Reads & Phantoms (statement-level snapshot).
* Step 2 — **REPEATABLE READ**: Transaction-level MVCC snapshot prevents Dirty & Non-Repeatable Reads.
* Step 3 — **SERIALIZABLE**: Prevents all classic anomalies including Phantoms and Write Skew.

**Syntax & Code Example:**

```sql
-- Reference matrix stored and queried in SQLite to compare isolation levels
CREATE TABLE isolation_levels (lvl_order INTEGER PRIMARY KEY, level_name TEXT, dirty_read TEXT, non_repeatable TEXT, phantom TEXT);
INSERT INTO isolation_levels VALUES
    (1, 'READ UNCOMMITTED', 'Possible', 'Possible', 'Possible'),
    (2, 'READ COMMITTED', 'Prevented', 'Possible', 'Possible'),
    (3, 'REPEATABLE READ', 'Prevented', 'Prevented', 'Possible (SQL Std)'),
    (4, 'SERIALIZABLE', 'Prevented', 'Prevented', 'Prevented');
SELECT level_name, dirty_read, non_repeatable, phantom FROM isolation_levels ORDER BY lvl_order;
```

* Line 5: `READ COMMITTED` eliminates Dirty Reads (PostgreSQL default).
* Line 7: `SERIALIZABLE` eliminates all anomalies (SQLite default).

**Common Mistake — Assuming `READ COMMITTED` prevents two concurrent balance checks from both succeeding:** `READ COMMITTED` only prevents reading uncommitted data; it does not lock rows during a plain `SELECT`.

```sql
-- Avoid:
-- Under READ COMMITTED, Tx1 and Tx2 can both SELECT bal=100 before either commits!
-- Use:
-- Use atomic guarded UPDATE (`WHERE bal >= amt`), `SELECT ... FOR UPDATE` (Postgres), or `BEGIN IMMEDIATE` (SQLite).
```

**Quick Check (Active Recall):**

1. What is the primary benefit of MVCC (Multi-Version Concurrency Control)? — (A) It eliminates primary keys | (B) Readers read consistent snapshots without blocking writers, and writers don't block readers | (C) It allows Dirty Reads | (D) It removes disk storage\
   *Answer:* **B** — MVCC serves readers a consistent versioned snapshot while writers create new versions concurrently.
2. Which isolation level is SQLite's default? — (A) READ UNCOMMITTED | (B) READ COMMITTED | (C) SERIALIZABLE | (D) NONE\
   *Answer:* **C** — SQLite transactions are `SERIALIZABLE` by default.

**Graduated Coding Practice:**

* **\[Easy\] Filter Isolation Levels Preventing Non-Repeatable Reads:** Create `iso(name TEXT, prevents_dirty INTEGER, prevents_nonrep INTEGER, prevents_phantom INTEGER)`, insert all 4 SQL isolation levels, and select `name` where `prevents_nonrep = 1`. *(Input: 4 isolation levels. Output: `REPEATABLE READ` and `SERIALIZABLE`. Constraints: Query `WHERE prevents_nonrep = 1`.)*
  * Sample 1: Input `4 levels` -> Output `REPEATABLE READ / SERIALIZABLE`
  * Sample 2: Input `Row count` -> Output `2 rows`
  * *Hints:* `WHERE prevents_nonrep = 1`.

  ```sql
  
  ```

CREATE TABLE iso (name TEXT, prevents_dirty INTEGER, prevents_nonrep INTEGER, prevents_phantom INTEGER); INSERT INTO iso VALUES ('READ UNCOMMITTED',0,0,0), ('READ COMMITTED',1,0,0), ('REPEATABLE READ',1,1,0), ('SERIALIZABLE',1,1,1); SELECT name FROM iso WHERE prevents_nonrep = 1 ORDER BY name;

````
- **[Medium] Simulate MVCC Snapshot Read by Transaction ID:** Create `row_versions(row_id INTEGER, val TEXT, created_tx INTEGER, deleted_tx INTEGER)`. Seed `(1, 'v1', 10, 20)` and `(1, 'v2', 20, NULL)`. Write a query simulating a reader at snapshot `tx = 15` (`created_tx <= 15 AND (deleted_tx IS NULL OR deleted_tx > 15)`), returning `'v1'`. *(Input: 2 MVCC versions; reader snapshot at tx=15. Output: `1 | v1`. Constraints: Implement exact MVCC visibility predicate.)*
- Sample 1: Input `Snapshot tx=15` -> Output `1|v1`
- Sample 2: Input `v2 invisible at tx=15` -> Output `1 row`
- *Hints:* `WHERE created_tx <= 15 AND (deleted_tx IS NULL OR deleted_tx > 15)`.
```sql
CREATE TABLE row_versions (row_id INTEGER, val TEXT, created_tx INTEGER, deleted_tx INTEGER);
INSERT INTO row_versions VALUES (1, 'v1', 10, 20), (1, 'v2', 20, NULL);
SELECT row_id, val FROM row_versions WHERE created_tx <= 15 AND (deleted_tx IS NULL OR deleted_tx > 15);
````

* **\[Hard\] Compare Snapshots at tx=15 vs tx=25:** Using `row_versions(row_id INTEGER, val TEXT, created_tx INTEGER, deleted_tx INTEGER)` with `(1,'v1',10,20), (1,'v2',20,NULL), (2,'init',12,NULL)`, return a 2-snapshot comparison using `UNION ALL` for `snap_tx = 15` and `snap_tx = 25` ordered by `snap_tx, row_id`. *(Input: 2 rows across 2 snapshots. Output: tx=15 sees `(1,v1), (2,init)`; tx=25 sees `(1,v2), (2,init)`. Constraints: Use `UNION ALL` with MVCC visibility predicate.)*
  * Sample 1: Input `Snapshots 15 and 25` -> Output `4 rows total`
  * Sample 2: Input `Consistent versioned reads` -> Output `v1 at 15, v2 at 25`
  * *Hints:* Select `15 AS snap_tx, row_id, val ... UNION ALL SELECT 25 AS snap_tx, ...`.

  ```sql
  
  ```

CREATE TABLE row_versions (row_id INTEGER, val TEXT, created_tx INTEGER, deleted_tx INTEGER); INSERT INTO row_versions VALUES (1, 'v1', 10, 20), (1, 'v2', 20, NULL), (2, 'init', 12, NULL); SELECT 15 AS snap_tx, row_id, val FROM row_versions WHERE created_tx <= 15 AND (deleted_tx IS NULL OR deleted_tx > 15) UNION ALL SELECT 25 AS snap_tx, row_id, val FROM row_versions WHERE created_tx <= 25 AND (deleted_tx IS NULL OR deleted_tx > 25) ORDER BY snap_tx, row_id;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the MVCC visibility predicate so rows that have NOT been deleted (`deleted_tx IS NULL`) are included!
```sql
SELECT val FROM row_versions WHERE created_tx <= 15 AND deleted_tx > 15;
````

*Fix & Explanation:* In SQL three-valued logic, `NULL > 15` is UNKNOWN, so live rows with `deleted_tx IS NULL` must be explicitly allowed.

### SQL-9.5: SQLite WAL Mode, Busy Timeouts & Write Lock Contention (BEGIN IMMEDIATE)

**Difficulty:** Hard | **Duration:** 20 min | **Objective:** Configure SQLite for high concurrency using WAL mode, `busy_timeout`, and `BEGIN IMMEDIATE` to avoid `SQLITE_BUSY` deadlocks.

**Why It Matters:** Default SQLite rollback journal mode locks out readers while a writer saves; **WAL (Write-Ahead Logging)** gives writers a separate side notebook so dozens of readers can read concurrently without waiting! *Real-world use:* Production web apps, Electron desktop apps, and edge servers running SQLite under concurrent HTTP requests.

**Core Concept:** Three golden settings make SQLite rock-solid under concurrency: (1) `PRAGMA journal_mode = WAL;` allows **concurrent readers alongside 1 writer**; (2) `PRAGMA busy_timeout = 5000;` tells SQLite to wait up to 5 seconds instead of failing immediately with `SQLITE_BUSY`; (3) **`BEGIN IMMEDIATE;`** acquires the write lock up front on write transactions, preventing lock-upgrade deadlocks that happen when two `BEGIN DEFERRED` transactions both start reading and then try to write.

**Visual Trace Spec (`sqlite-wal-concurrency`):**

* Step 1 — **Configure Pragmas**: `PRAGMA journal_mode = WAL;` + `PRAGMA busy_timeout = 5000;`.
* Step 2 — **BEGIN IMMEDIATE**: Writer acquires RESERVED lock cleanly before reading/updating.
* Step 3 — **Parallel Readers**: Concurrent `SELECT` queries read the consistent snapshot without blocking.

**Syntax & Code Example:**

```sql
PRAGMA foreign_keys = ON;
PRAGMA busy_timeout = 5000;
CREATE TABLE counters (name TEXT PRIMARY KEY, val INTEGER NOT NULL);
INSERT INTO counters VALUES ('jobs', 0);
BEGIN IMMEDIATE;
UPDATE counters SET val = val + 1 WHERE name = 'jobs';
COMMIT;
SELECT * FROM counters;
```

* Line 2: Configures a 5-second wait before throwing `SQLITE_BUSY`.
* Line 5: `BEGIN IMMEDIATE` acquires the write lock up front, avoiding deferred upgrade deadlocks.

**Common Mistake — Using plain `BEGIN` (`DEFERRED`) for read-then-write transactions in concurrent SQLite apps:** When two `DEFERRED` transactions both hold read locks and try to upgrade to write locks simultaneously, SQLite must fail one immediately without waiting for `busy_timeout`.

```sql
-- Avoid:
BEGIN;
SELECT bal FROM acct WHERE id = 1;
UPDATE acct SET bal = bal - 10 WHERE id = 1; -- Can fail immediately with SQLITE_BUSY ignoring busy_timeout!
-- Use:
BEGIN IMMEDIATE;
SELECT bal FROM acct WHERE id = 1;
UPDATE acct SET bal = bal - 10 WHERE id = 1;
COMMIT;
```

**Quick Check (Active Recall):**

1. Why does `BEGIN IMMEDIATE` prevent lock-upgrade `SQLITE_BUSY` deadlocks? — (A) It disables all locks | (B) It acquires the write lock at transaction start so `busy_timeout` works cleanly without mid-transaction upgrades | (C) It deletes the WAL file | (D) It only allows `SELECT`\
   *Answer:* **B** — Acquiring the write lock up front avoids two readers deadlocking while trying to upgrade.
2. What does `PRAGMA journal_mode = WAL;` enable in SQLite? — (A) Multiple concurrent writers at the exact same millisecond | (B) Concurrent readers reading cleanly while a writer commits to the WAL file | (C) Disabling durability | (D) Unlimited foreign keys\
   *Answer:* **B** — WAL mode allows 1 writer and many concurrent readers without blocking each other.

**Graduated Coding Practice:**

* **\[Easy\] Configure Production SQLite Session Pragmas:** Run `PRAGMA foreign_keys = ON;` and `PRAGMA busy_timeout = 3000;`, then query `PRAGMA busy_timeout;` to verify it returns `3000`. *(Input: Session pragma setup. Output: `3000`. Constraints: Verify with `PRAGMA busy_timeout;`.)*
  * Sample 1: Input `Set 3000ms` -> Output `3000`
  * Sample 2: Input `1 row` -> Output `3000`
  * *Hints:* `PRAGMA busy_timeout = 3000; PRAGMA busy_timeout;`

  ```sql
  
  ```

PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 3000; PRAGMA busy_timeout;

````
- **[Medium] Write Transaction with BEGIN IMMEDIATE:** Create `queue(id INTEGER PRIMARY KEY, status TEXT)`, seed `(1, 'pending')`. Use `BEGIN IMMEDIATE; ... COMMIT;` to claim job 1 (`status = 'running'`) and select all rows. *(Input: 1 pending job. Output: `1 | running`. Constraints: Must use `BEGIN IMMEDIATE;`.)*
- Sample 1: Input `Claim job 1` -> Output `1|running`
- Sample 2: Input `Row count` -> Output `1 row`
- *Hints:* `BEGIN IMMEDIATE; UPDATE queue SET status = 'running' WHERE id = 1 AND status = 'pending'; COMMIT;`
```sql
CREATE TABLE queue (id INTEGER PRIMARY KEY, status TEXT);
INSERT INTO queue VALUES (1, 'pending');
BEGIN IMMEDIATE;
UPDATE queue SET status = 'running' WHERE id = 1 AND status = 'pending';
COMMIT;
SELECT * FROM queue;
````

* **\[Hard\] Batch Insert Inside BEGIN IMMEDIATE:** Create `metrics(id INTEGER PRIMARY KEY, val INTEGER)`. Open `BEGIN IMMEDIATE;`, insert 4 rows `(10), (20), (30), (40)`, commit, and return `COUNT(*) AS cnt, SUM(val) AS total`. *(Input: 4 metric rows. Output: `4 | 100`. Constraints: Wrap all inserts in `BEGIN IMMEDIATE ... COMMIT;`.)*
  * Sample 1: Input `10+20+30+40` -> Output `4|100`
  * Sample 2: Input `Single transaction` -> Output `1 summary row`
  * *Hints:* `BEGIN IMMEDIATE; INSERT INTO metrics (val) VALUES (10),(20),(30),(40); COMMIT;`

  ```sql
  
  ```

CREATE TABLE metrics (id INTEGER PRIMARY KEY, val INTEGER); BEGIN IMMEDIATE; INSERT INTO metrics (val) VALUES (10), (20), (30), (40); COMMIT; SELECT COUNT(\*) AS cnt, SUM(val) AS total FROM metrics;

````
**Debugging Drill (Spot & Fix the Bug):** Upgrade this concurrent read-then-write SQLite transaction so it acquires the write lock up front.
```sql
BEGIN DEFERRED;
SELECT qty FROM inv WHERE id = 1;
UPDATE inv SET qty = qty - 1 WHERE id = 1;
COMMIT;
````

*Fix & Explanation:* `BEGIN IMMEDIATE` prevents deferred lock-upgrade `SQLITE_BUSY` deadlocks.

### SQL-9.6: Atomic Money Transfers, Optimistic Locking (version Column) & Idempotency Keys

**Difficulty:** Hard | **Duration:** 20 min | **Objective:** Implement optimistic concurrency control (`version = version + 1`) and idempotent payment processing (`idempotency_key UNIQUE`).

**Why It Matters:** **Optimistic Locking** is like a document version number: 'save my edit ONLY if the file is still Version 3—if someone else saved Version 4 while I was typing, reject my stale edit!' **Idempotency Keys** ensure clicking 'Pay Now' twice on flaky Wi-Fi only charges you once. *Real-world use:* Stripe/UPI payment APIs (`idempotency_key`), collaborative SaaS forms (`version` column), and double-entry banking ledgers.

**Core Concept:** Two production concurrency patterns every backend engineer must know: (1) **Optimistic Locking**: add `version INTEGER NOT NULL DEFAULT 1` and update with `WHERE id = ? AND version = <expected_version>`, incrementing `version = version + 1`. If `0` rows are updated, a concurrent edit occurred—retry! (2) **Idempotency Key**: store a unique client-generated `idempotency_key TEXT PRIMARY KEY` in a `transfers` ledger table inside the same transaction so network retries never double-debit.

**Visual Trace Spec (`optimistic-idempotent-flow`):**

* Step 1 — **Read Version 1**: Both User A and User B read `doc(id=1, version=1)`.
* Step 2 — **User A Wins**: `WHERE id = 1 AND version = 1` succeeds and bumps `version` to `2`.
* Step 3 — **User B Rejected**: User B's `WHERE id = 1 AND version = 1` matches `0` rows -> stale overwrite prevented!

**Syntax & Code Example:**

```sql
CREATE TABLE docs (id INTEGER PRIMARY KEY, body TEXT, version INTEGER NOT NULL DEFAULT 1);
INSERT INTO docs (id, body) VALUES (1, 'v1 text');
-- Edit 1 succeeds (version 1 -> 2):
UPDATE docs SET body = 'Edit A', version = version + 1 WHERE id = 1 AND version = 1;
-- Stale Edit 2 (still expects version 1) updates 0 rows:
UPDATE docs SET body = 'Stale Edit B', version = version + 1 WHERE id = 1 AND version = 1;
SELECT * FROM docs;
```

* Line 4: Succeeds because `version = 1` matches, advancing `version` to `2`.
* Line 6: Stale writer expecting `version = 1` updates `0` rows, preserving `'Edit A'`.

**Common Mistake — Checking an `idempotency_key` in a separate `SELECT` outside the transfer transaction:** Database uniqueness constraints inside the atomic transaction are the only race-free guarantee.

```sql
-- Avoid:
-- Race window: two retries both see 0 rows in SELECT, then BOTH charge the card!
-- Use:
-- Enforce UNIQUE/PRIMARY KEY on idempotency_key inside the SAME BEGIN IMMEDIATE transaction.
```

**Quick Check (Active Recall):**

1. In the `docs` example above, what is the final `(body, version)` after both `UPDATE` statements run? — (A) ('Stale Edit B', 3) | (B) ('Edit A', 2) | (C) ('v1 text', 1) | (D) ('Stale Edit B', 2)\
   *Answer:* **B** — Edit 1 bumps `version` to `2`, so Edit 2's `WHERE version = 1` matches 0 rows.
2. What problem does a `UNIQUE` `idempotency_key` column solve in payment APIs? — (A) Slow `SELECT` queries | (B) Preventing duplicate charges when a client retries a timed-out request | (C) Schema normalization | (D) Sorting dates\
   *Answer:* **B** — Retrying the same `idempotency_key` hits the uniqueness constraint instead of debiting twice.

**Graduated Coding Practice:**

* **\[Easy\] Optimistic Lock Version Bump:** Create `profiles(id INTEGER PRIMARY KEY, bio TEXT, version INTEGER DEFAULT 1)`, seed `(1, 'Init', 1)`. Update `bio = 'Updated'` with `version = version + 1 WHERE id = 1 AND version = 1`, then try a stale update with `WHERE id = 1 AND version = 1` and select `*`. *(Input: 1 valid update + 1 stale update. Output: `1 | Updated | 2`. Constraints: Include `AND version = 1` in both updates.)*
  * Sample 1: Input `Valid then stale` -> Output `1|Updated|2`
  * Sample 2: Input `Stale rejected` -> Output `1 row`
  * *Hints:* `SET bio = ..., version = version + 1 WHERE id = 1 AND version = 1;`

  ```sql
  
  ```

CREATE TABLE profiles (id INTEGER PRIMARY KEY, bio TEXT, version INTEGER NOT NULL DEFAULT 1); INSERT INTO profiles VALUES (1, 'Init', 1); UPDATE profiles SET bio = 'Updated', version = version + 1 WHERE id = 1 AND version = 1; UPDATE profiles SET bio = 'Stale', version = version + 1 WHERE id = 1 AND version = 1; SELECT \* FROM profiles;

````
- **[Medium] Idempotent Payment Ledger:** Create `payments(idem_key TEXT PRIMARY KEY, amount INTEGER NOT NULL)`. Run `INSERT OR IGNORE INTO payments VALUES ('req-99', 500);` twice (simulating a network retry) and verify `COUNT(*) = 1` and `SUM(amount) = 500`. *(Input: Duplicate `req-99` retry. Output: `1 | 500`. Constraints: Use `idem_key TEXT PRIMARY KEY` + `INSERT OR IGNORE`.)*
- Sample 1: Input `Retry req-99` -> Output `1|500`
- Sample 2: Input `Charged once` -> Output `1 row`
- *Hints:* Run `INSERT OR IGNORE` twice with `'req-99'`.
```sql
CREATE TABLE payments (idem_key TEXT PRIMARY KEY, amount INTEGER NOT NULL);
INSERT OR IGNORE INTO payments VALUES ('req-99', 500);
INSERT OR IGNORE INTO payments VALUES ('req-99', 500);
SELECT COUNT(*) AS cnt, SUM(amount) AS total FROM payments;
````

* **\[Hard\] Double-Entry Atomic Transfer with Idempotency:** Create `accounts(id INTEGER PRIMARY KEY, bal INTEGER CHECK (bal >= 0))` and `transfers(idem_key TEXT PRIMARY KEY, from_id INTEGER, to_id INTEGER, amt INTEGER)`. Seed accounts `(1, 1000), (2, 200)`. Inside `BEGIN IMMEDIATE`, record transfer `('tx-1', 1, 2, 300)`, debit account 1, credit account 2, commit, and verify balances `(700, 500)`. *(Input: Transfer 300 from 1 to 2. Output: `1|700` and `2|500`. Constraints: All 3 writes inside one `BEGIN IMMEDIATE ... COMMIT`.)*
  * Sample 1: Input `tx-1 for 300` -> Output `1|700 / 2|500`
  * Sample 2: Input `Sum conserved` -> Output `1200 total`
  * *Hints:* Insert into `transfers`, update account 1, update account 2 inside `BEGIN IMMEDIATE ... COMMIT;`.

  ```sql
  
  ```

CREATE TABLE accounts (id INTEGER PRIMARY KEY, bal INTEGER NOT NULL CHECK (bal >= 0)); CREATE TABLE transfers (idem_key TEXT PRIMARY KEY, from_id INTEGER, to_id INTEGER, amt INTEGER); INSERT INTO accounts VALUES (1, 1000), (2, 200); BEGIN IMMEDIATE; INSERT INTO transfers VALUES ('tx-1', 1, 2, 300); UPDATE accounts SET bal = bal - 300 WHERE id = 1 AND bal >= 300; UPDATE accounts SET bal = bal + 300 WHERE id = 2; COMMIT; SELECT \* FROM accounts ORDER BY id;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the optimistic lock update so it actually increments `version` on success.
```sql
UPDATE docs SET body = 'New' WHERE id = 1 AND version = 1;
````

*Fix & Explanation:* If you forget `version = version + 1`, concurrent stale writers will still see `version = 1` and overwrite your edit.

### Section 9 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. Which ACID property ensures committed data survives a server power failure? — (A) Atomicity | (B) Consistency | (C) Isolation | (D) Durability *(Ans: **D** — Durability guarantees committed transactions persist safely on non-volatile storage.)*
2. What does `ROLLBACK TO SAVEPOINT sp1;` do? — (A) Ends the entire transaction | (B) Undoes only changes made after `sp1` while keeping the outer transaction open | (C) Commits `sp1` to disk | (D) Deletes the database *(Ans: **B** — Savepoints enable partial rollbacks inside an ongoing transaction.)*
3. Which concurrency anomaly happens when two transactions read `bal=100` and each writes a hardcoded new value, discarding one update? — (A) Lost Update | (B) Dirty Read | (C) Phantom Read | (D) Foreign Key Error *(Ans: **A** — Read-modify-write races overwrite each other—causing a Lost Update.)*
4. Why should concurrent SQLite write transactions use `BEGIN IMMEDIATE`? — (A) It disables WAL mode | (B) It acquires the write lock up front, avoiding deferred lock-upgrade `SQLITE_BUSY` deadlocks | (C) It skips `CHECK` constraints | (D) It allows Dirty Reads *(Ans: **B** — `BEGIN IMMEDIATE` lets `busy_timeout` serialize writers cleanly without upgrade deadlocks.)*
5. How does optimistic locking detect a concurrent modification? — (A) By checking `WHERE id = ? AND version = ?` and seeing 0 rows affected | (B) By dropping the table | (C) By using `CROSS JOIN` | (D) By turning off transactions *(Ans: **A** — If another writer already bumped `version`, the stale `UPDATE` matches 0 rows.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* Atomicity -> All-or-nothing transaction execution; MVCC -> Versioned snapshots so readers don't block writers; BEGIN IMMEDIATE -> Prevents SQLite lock-upgrade deadlocks; Idempotency Key -> Prevents duplicate charges on network retries
* *Lego Code-Block Puzzle:* Order the statements for a safe optimistic-lock transfer with idempotency. (Correct block order: `[0, 1, 2, 3, 4]`)

**Mini-Project — Atomic Banking Ledger with Optimistic Locking & Idempotent Transfers:** Build a crash-safe banking ledger supporting double-entry transfers, `SAVEPOINT` fee rollbacks, optimistic version checks, and duplicate retry protection.

* Enable `PRAGMA foreign_keys = ON;` and `PRAGMA busy_timeout = 5000;`.
* Enforce `CHECK (balance_cents >= 0)` and `version INTEGER NOT NULL DEFAULT 1` on `accounts`.
* Implement an atomic transfer inside `BEGIN IMMEDIATE ... COMMIT` guarded by `idempotency_key`.
* Demonstrate a `SAVEPOINT` partial rollback and verify a stale optimistic-lock update affects 0 rows.

## Section 10: Indexing, Query Optimization, Triggers & Security

*Advanced Certification Tier · Level 5 — Mastery · Hard · \~130 mins*

### SQL-10.1: B-Tree Indexes — How Indexes Work & When to Create Them

**Difficulty:** Medium–Hard | **Duration:** 18 min | **Objective:** Explain how B-Tree indexes accelerate lookups from $O(N)$ full scans to $O(\log N)$ tree searches and weigh read-vs-write trade-offs.

**Why It Matters:** Finding a chapter in a 1,000-page textbook by flipping page by page is a **Full Table Scan** ($O(N)$); jumping straight to the sorted Index at the back of the book is a **B-Tree Index Search** ($O(\log N)$). *Real-world use:* Turning a 2-second login lookup on 5 million users into a 0.2-millisecond index seek on `users(email)`.

**Core Concept:** A **B-Tree Index** (`CREATE INDEX idx_name ON tbl(col);`) stores a sorted copy of key values with pointers to table rows. `PRIMARY KEY` and `UNIQUE` columns get indexes automatically, but **foreign key columns do NOT get indexed automatically in SQLite/PostgreSQL**—always index heavily joined FKs! Trade-off: indexes speed up `WHERE`, `JOIN`, and `ORDER BY` reads, but slightly slow down `INSERT`/`UPDATE`/`DELETE` writes and consume disk space.

**Visual Trace Spec (`btree-index-lookup`):**

* Step 1 — **Without Index**: `SCAN users` inspects all 1,000,000 rows.
* Step 2 — **Create Index**: `CREATE INDEX idx_users_email ON users(email);` builds a sorted B-tree.
* Step 3 — **With Index**: `SEARCH users USING INDEX idx_users_email (email=?)` finishes in \~20 comparisons.

**Syntax & Code Example:**

```sql
CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT NOT NULL, city TEXT);
INSERT INTO users VALUES (1, 'asha@x.com', 'Chennai'), (2, 'dev@x.com', 'Delhi');
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
EXPLAIN QUERY PLAN SELECT id, city FROM users WHERE email = 'asha@x.com';
```

* Line 3: Creates a B-tree index on `users(email)`.
* Line 4: `EXPLAIN QUERY PLAN` confirms SQLite uses `SEARCH users USING INDEX idx_users_email`.

**Common Mistake — Over-indexing every single column on a write-heavy table:** Every `INSERT`, `UPDATE`, or `DELETE` must update every index on that table.

```sql
-- Avoid:
-- Adding 15 separate indexes on a high-throughput logging table slows every INSERT dramatically!
-- Use:
-- Index only selective columns actually used in frequent WHERE, JOIN, or ORDER BY clauses.
```

**Quick Check (Active Recall):**

1. Which columns are NOT automatically indexed in SQLite and PostgreSQL? — (A) PRIMARY KEY columns | (B) UNIQUE columns | (C) FOREIGN KEY columns in child tables | (D) INTEGER PRIMARY KEY\
   *Answer:* **C** — Foreign keys are not auto-indexed; add indexes on frequently joined FK columns manually.
2. What is the main trade-off of adding an index? — (A) Faster reads, slightly slower writes and extra storage | (B) Slower reads, faster writes | (C) Breaks foreign keys | (D) Deletes duplicate rows\
   *Answer:* **A** — Indexes accelerate reads while adding maintenance cost on writes.

**Graduated Coding Practice:**

* **\[Easy\] Index a Foreign Key Column:** Create `orders(id INTEGER PRIMARY KEY, cust_id INTEGER, total INTEGER)`, create index `idx_orders_cust_id` on `orders(cust_id)`, and run `EXPLAIN QUERY PLAN SELECT * FROM orders WHERE cust_id = 42;`. *(Input: Indexed `cust_id`. Output: Query plan using `SEARCH orders USING INDEX idx_orders_cust_id`. Constraints: Use `CREATE INDEX IF NOT EXISTS`.)*
  * Sample 1: Input `WHERE cust_id = 42` -> Output `SEARCH orders USING INDEX idx_orders_cust_id`
  * Sample 2: Input `Plan rows` -> Output `1 plan row`
  * *Hints:* `CREATE INDEX IF NOT EXISTS idx_orders_cust_id ON orders(cust_id);`

  ```sql
  
  ```

CREATE TABLE orders (id INTEGER PRIMARY KEY, cust_id INTEGER, total INTEGER); CREATE INDEX IF NOT EXISTS idx_orders_cust_id ON orders(cust_id); EXPLAIN QUERY PLAN SELECT \* FROM orders WHERE cust_id = 42;

````
- **[Medium] Create a Unique Index for Email Deduplication:** Create `members(id INTEGER PRIMARY KEY, email TEXT)`, add `CREATE UNIQUE INDEX idx_members_email ON members(email);`, insert `(1, 'a@x.com')`, and verify `PRAGMA index_list(members);`. *(Input: Unique index on `email`. Output: Index list showing `idx_members_email` with `unique = 1`. Constraints: Use `CREATE UNIQUE INDEX`.)*
- Sample 1: Input `PRAGMA index_list(members)` -> Output `idx_members_email (unique=1)`
- Sample 2: Input `Count` -> Output `1 index`
- *Hints:* `CREATE UNIQUE INDEX idx_members_email ON members(email);`
```sql
CREATE TABLE members (id INTEGER PRIMARY KEY, email TEXT);
CREATE UNIQUE INDEX idx_members_email ON members(email);
INSERT INTO members VALUES (1, 'a@x.com');
PRAGMA index_list(members);
````

* **\[Hard\] Drop Unused Index Safely:** Create `logs(id INTEGER PRIMARY KEY, level TEXT)`, create `idx_logs_level`, then drop it cleanly with `DROP INDEX IF EXISTS idx_logs_level;` and confirm `PRAGMA index_list(logs);` returns 0 rows. *(Input: Create then drop index. Output: 0 indexes remaining. Constraints: Use `DROP INDEX IF EXISTS`.)*
  * Sample 1: Input `Drop unused index` -> Output `0 rows from PRAGMA index_list`
  * Sample 2: Input `Clean cleanup` -> Output `Zero errors`
  * *Hints:* `DROP INDEX IF EXISTS idx_logs_level;`

  ```sql
  
  ```

CREATE TABLE logs (id INTEGER PRIMARY KEY, level TEXT); CREATE INDEX idx_logs_level ON logs(level); DROP INDEX IF EXISTS idx_logs_level; PRAGMA index_list(logs);

````
**Debugging Drill (Spot & Fix the Bug):** Fix the syntax error in this `CREATE INDEX` statement (missing `ON`).
```sql
CREATE INDEX idx_city users(city);
````

*Fix & Explanation:* Index syntax requires `ON table_name(column_name)`.

### SQL-10.2: Composite Index Column Order (Leftmost Prefix Rule) & Covering Indexes

**Difficulty:** Hard | **Duration:** 20 min | **Objective:** Design multi-column composite indexes using the Leftmost Prefix Rule (Equality before Range) and Covering Indexes.

**Why It Matters:** A phonebook sorted by `(last_name, first_name)` lets you instantly find everyone named `Rao` or `Rao, Asha`—but it's useless if you only know `first_name = 'Asha'`! That's the **Leftmost Prefix Rule**. *Real-world use:* Designing `(tenant_id, created_at)` indexes in multi-tenant SaaS apps so `WHERE tenant_id = 7 AND created_at >= '2026-01-01'` runs in sub-millisecond time.

**Core Concept:** A **Composite Index** `ON orders(cust_id, order_date)` can accelerate queries filtering on `(cust_id)` OR `(cust_id, order_date)`—but **NOT** `(order_date)` alone (**Leftmost Prefix Rule**). Put **equality (`=`) columns FIRST** and **range (`>`, `BETWEEN`) or `ORDER BY` columns SECOND**. A **Covering Index** includes every column the query selects (`ON orders(cust_id, order_date, total)`), allowing SQLite to answer the query from the index alone (`USING COVERING INDEX`) without even touching the main table!

**Visual Trace Spec (`composite-index-order`):**

* Step 1 — **Equality First**: Index `(cust_id, order_date, total)` seeks `cust_id = 5` first.
* Step 2 — **Range Second**: Within `cust_id = 5`, dates are already sorted for `order_date >= '2026-01-01'`.
* Step 3 — **Covering Read**: `total` is right in the index leaf -> `USING COVERING INDEX` with zero table hops!

**Syntax & Code Example:**

```sql
CREATE TABLE orders (id INTEGER PRIMARY KEY, cust_id INTEGER, order_date TEXT, total INTEGER);
CREATE INDEX idx_orders_cov ON orders(cust_id, order_date, total);
EXPLAIN QUERY PLAN
SELECT order_date, total
FROM orders
WHERE cust_id = 5 AND order_date >= '2026-01-01';
```

* Line 2: Places equality column `cust_id` first, range column `order_date` second, and selected `total` third.
* Line 3: `EXPLAIN QUERY PLAN` reports `SEARCH orders USING COVERING INDEX idx_orders_cov`.

**Common Mistake — Putting a range column BEFORE an equality column in a composite index:** B-tree key traversal can only use equality prefixes before switching to a range scan on one column.

```sql
-- Avoid:
CREATE INDEX idx_bad ON orders(order_date, cust_id);
-- For WHERE cust_id = 5 AND order_date >= '2026-01-01', range on order_date stops cust_id from seeking!
-- Use:
CREATE INDEX idx_good ON orders(cust_id, order_date);
```

**Quick Check (Active Recall):**

1. Given `CREATE INDEX idx ON events(tenant_id, status, created_at);`, which `WHERE` clause CANNOT use this index efficiently? — (A) WHERE tenant_id = 1 | (B) WHERE tenant_id = 1 AND status = 'ok' | (C) WHERE status = 'ok' | (D) WHERE tenant_id = 1 AND status = 'ok' AND created_at > '2026-01-01'\
   *Answer:* **C** — `status` is not the leftmost column of the composite index, so `WHERE status = 'ok'` alone skips the prefix.
2. What does `USING COVERING INDEX` in `EXPLAIN QUERY PLAN` mean? — (A) The query did a full table scan | (B) All needed columns were read directly from the index without touching the main table | (C) The index was dropped | (D) The query failed\
   *Answer:* **B** — Covering indexes eliminate random table lookups completely.

**Graduated Coding Practice:**

* **\[Easy\] Equality-First Composite Index:** Create `orders(id INTEGER PRIMARY KEY, user_id INTEGER, created_at TEXT)`, build composite index `idx_u_dt` on `(user_id, created_at)`, and run `EXPLAIN QUERY PLAN SELECT id FROM orders WHERE user_id = 9 AND created_at >= '2026-05-01';`. *(Input: Equality on `user_id`, range on `created_at`. Output: Query plan using `idx_u_dt`. Constraints: `user_id` must come first.)*
  * Sample 1: Input `user_id=9 AND created_at>=...` -> Output `SEARCH orders USING COVERING INDEX idx_u_dt`
  * Sample 2: Input `Plan rows` -> Output `1 row`
  * *Hints:* `CREATE INDEX idx_u_dt ON orders(user_id, created_at);`

  ```sql
  
  ```

CREATE TABLE orders (id INTEGER PRIMARY KEY, user_id INTEGER, created_at TEXT); CREATE INDEX idx_u_dt ON orders(user_id, created_at); EXPLAIN QUERY PLAN SELECT id FROM orders WHERE user_id = 9 AND created_at >= '2026-05-01';

````
- **[Medium] Build a True Covering Index for Revenue Sum:** Create `sales(id INTEGER PRIMARY KEY, region TEXT, yr INTEGER, amt INTEGER)`. Create a covering index `idx_sales_cov` on `(region, yr, amt)` and run `EXPLAIN QUERY PLAN SELECT SUM(amt) FROM sales WHERE region = 'South' AND yr = 2026;`. *(Input: Covering index on `(region, yr, amt)`. Output: `SEARCH sales USING COVERING INDEX idx_sales_cov`. Constraints: Include `amt` as the trailing column.)*
- Sample 1: Input `SUM(amt) for South 2026` -> Output `USING COVERING INDEX idx_sales_cov`
- Sample 2: Input `Zero table reads` -> Output `1 plan row`
- *Hints:* `CREATE INDEX idx_sales_cov ON sales(region, yr, amt);`
```sql
CREATE TABLE sales (id INTEGER PRIMARY KEY, region TEXT, yr INTEGER, amt INTEGER);
CREATE INDEX idx_sales_cov ON sales(region, yr, amt);
EXPLAIN QUERY PLAN SELECT SUM(amt) FROM sales WHERE region = 'South' AND yr = 2026;
````

* **\[Hard\] Eliminate Temp B-Tree Sort with Index Order:** Create `feed(id INTEGER PRIMARY KEY, user_id INTEGER, posted_at TEXT)`. Create index `idx_feed_sort` on `(user_id, posted_at DESC)` and run `EXPLAIN QUERY PLAN SELECT id, posted_at FROM feed WHERE user_id = 1 ORDER BY posted_at DESC LIMIT 10;` to confirm no `USE TEMP B-TREE FOR ORDER BY` appears. *(Input: Paginated user feed sorted newest first. Output: Index scan with zero temp sort. Constraints: Include `posted_at DESC` in the index.)*
  * Sample 1: Input `user_id=1 ORDER BY posted_at DESC LIMIT 10` -> Output `SEARCH feed USING COVERING INDEX idx_feed_sort`
  * Sample 2: Input `No temp B-tree` -> Output `1 plan row`
  * *Hints:* `CREATE INDEX idx_feed_sort ON feed(user_id, posted_at DESC);`

  ```sql
  
  ```

CREATE TABLE feed (id INTEGER PRIMARY KEY, user_id INTEGER, posted_at TEXT); CREATE INDEX idx_feed_sort ON feed(user_id, posted_at DESC); EXPLAIN QUERY PLAN SELECT id, posted_at FROM feed WHERE user_id = 1 ORDER BY posted_at DESC LIMIT 10;

````
**Debugging Drill (Spot & Fix the Bug):** Reorder the composite index columns so `WHERE dept = 'Eng' AND salary > 90000` uses BOTH columns.
```sql
CREATE INDEX idx_emp ON emps(salary, dept);
````

*Fix & Explanation:* Put equality column `dept` before range column `salary`.

### SQL-10.3: Reading EXPLAIN QUERY PLAN (SCAN vs SEARCH & Sargable Predicates)

**Difficulty:** Hard | **Duration:** 19 min | **Objective:** Diagnose slow `SCAN` plans via `EXPLAIN QUERY PLAN` and rewrite non-sargable predicates into index-friendly sargable forms.

**Why It Matters:** Wrapping an indexed date column inside `STRFTIME('%Y', order_date) = '2026'` is like scrambling every book's title before checking the index—the engine can't use the index and falls back to a full scan! Rewriting it as `order_date >= '2026-01-01' AND order_date < '2027-01-01'` makes it **sargable**. *Real-world use:* Query tuning during production latency incidents using `EXPLAIN QUERY PLAN` (SQLite) or `EXPLAIN ANALYZE` (PostgreSQL).

**Core Concept:** In `EXPLAIN QUERY PLAN`, watch for two key words: `SCAN` (reads every row—slow on large tables) vs `SEARCH ... USING INDEX` (fast B-tree seek). A predicate is **Sargable** (*Search ARGument ABLE*) when the indexed column stands **bare** on one side of the operator (`col >= '2026-01-01'`), never wrapped in a function (`YEAR(col)`, `LOWER(col)`, `col + 10 = 50`) or leading-wildcard `LIKE '%abc'`.

**Visual Trace Spec (`explain-plan-diff`):**

* Step 1 — **Non-Sargable**: `WHERE SUBSTR(order_date, 1, 4) = '2026'` -> `SCAN orders` (index ignored!).
* Step 2 — **Rewrite Sargable**: `WHERE order_date >= '2026-01-01' AND order_date < '2027-01-01'`.
* Step 3 — **Verified Plan**: `SEARCH orders USING INDEX idx_order_date (order_date>=? AND order_date<?)`.

**Syntax & Code Example:**

```sql
CREATE TABLE orders (id INTEGER PRIMARY KEY, order_date TEXT, amt INTEGER);
CREATE INDEX idx_order_date ON orders(order_date);
-- Sargable date range uses idx_order_date:
EXPLAIN QUERY PLAN
SELECT id, amt FROM orders
WHERE order_date >= '2026-01-01' AND order_date < '2027-01-01';
```

* Line 6: Keeps `order_date` bare so SQLite performs a fast B-tree range `SEARCH`.

**Common Mistake — Applying math or functions to an indexed column in `WHERE`:** Moving the constant arithmetic to the right-hand side leaves `price` bare so the index can be searched.

```sql
-- Avoid:
SELECT * FROM items WHERE price * 2 > 100; -- Ignores index on price!
-- Use:
SELECT * FROM items WHERE price > 50; -- Uses index on price!
```

**Quick Check (Active Recall):**

1. Which predicate is **sargable** on an indexed `created_at` ISO-8601 column? — (A) WHERE STRFTIME('%Y', created_at) = '2026' | (B) WHERE SUBSTR(created_at, 1, 4) = '2026' | (C) WHERE created_at >= '2026-01-01' AND created_at < '2027-01-01' | (D) WHERE created_at LIKE '%2026%'\
   *Answer:* **C** — A half-open range on bare `created_at` lets the B-tree seek directly.
2. In `EXPLAIN QUERY PLAN`, which keyword indicates a full table scan? — (A) SEARCH | (B) SCAN | (C) COVERING | (D) PRIMARY\
   *Answer:* **B** — `SCAN table_name` means every row in the table is read sequentially.

**Graduated Coding Practice:**

* **\[Easy\] Make Arithmetic Predicate Sargable:** Create `items(id INTEGER PRIMARY KEY, price INTEGER)` with `CREATE INDEX idx_price ON items(price);`. Rewrite `WHERE price + 10 >= 60` into sargable form (`WHERE price >= 50`) and verify with `EXPLAIN QUERY PLAN`. *(Input: Indexed `price`. Output: `SEARCH items USING COVERING INDEX idx_price`. Constraints: Keep `price` bare in `WHERE`.)*
  * Sample 1: Input `price >= 50` -> Output `SEARCH items USING COVERING INDEX idx_price`
  * Sample 2: Input `Index used` -> Output `1 plan row`
  * *Hints:* `WHERE price >= 50`.

  ```sql
  
  ```

CREATE TABLE items (id INTEGER PRIMARY KEY, price INTEGER); CREATE INDEX idx_price ON items(price); EXPLAIN QUERY PLAN SELECT id FROM items WHERE price >= 50;

````
- **[Medium] Sargable Month Range Rewrite:** Create `logs(id INTEGER PRIMARY KEY, dt TEXT)` with `CREATE INDEX idx_dt ON logs(dt);`. Rewrite `STRFTIME('%Y-%m', dt) = '2026-05'` into a sargable half-open range (`dt >= '2026-05-01' AND dt < '2026-06-01'`) and verify with `EXPLAIN QUERY PLAN`. *(Input: May 2026 range. Output: `SEARCH logs USING COVERING INDEX idx_dt`. Constraints: Use half-open `[start, next_month_start)` bounds.)*
- Sample 1: Input `May 2026 range` -> Output `SEARCH logs USING COVERING INDEX idx_dt`
- Sample 2: Input `Works for timestamps too` -> Output `Half-open handles '2026-05-31 23:59:59'`
- *Hints:* `WHERE dt >= '2026-05-01' AND dt < '2026-06-01'`.
```sql
CREATE TABLE logs (id INTEGER PRIMARY KEY, dt TEXT);
CREATE INDEX idx_dt ON logs(dt);
EXPLAIN QUERY PLAN SELECT id FROM logs WHERE dt >= '2026-05-01' AND dt < '2026-06-01';
````

* **\[Hard\] Verify Index Search on Join Key:** Create `parents(id INTEGER PRIMARY KEY, name TEXT)` and `children(id INTEGER PRIMARY KEY, parent_id INTEGER)` with `CREATE INDEX idx_child_pid ON children(parent_id);`. Run `EXPLAIN QUERY PLAN SELECT p.name, c.id FROM parents p INNER JOIN children c ON p.id = c.parent_id WHERE p.id = 1;`. *(Input: Indexed parent PK + indexed child FK. Output: Both tables use `SEARCH` (zero `SCAN`). Constraints: Index `children(parent_id)`.)*
  * Sample 1: Input `Indexed join` -> Output `SEARCH p + SEARCH c USING COVERING INDEX idx_child_pid`
  * Sample 2: Input `Zero table scans` -> Output `2 plan rows`
  * *Hints:* `CREATE INDEX idx_child_pid ON children(parent_id);`

  ```sql
  
  ```

CREATE TABLE parents (id INTEGER PRIMARY KEY, name TEXT); CREATE TABLE children (id INTEGER PRIMARY KEY, parent_id INTEGER); CREATE INDEX idx_child_pid ON children(parent_id); EXPLAIN QUERY PLAN SELECT p.name, c.id FROM parents p INNER JOIN children c ON p.id = c.parent_id WHERE p.id = 1;

````
**Debugging Drill (Spot & Fix the Bug):** Rewrite this non-sargable date filter so an index on `created_at` can be used.
```sql
SELECT * FROM events WHERE SUBSTR(created_at, 1, 4) = '2026';
````

*Fix & Explanation:* Wrapping `created_at` in `SUBSTR()` prevents index seeking; a range predicate restores B-tree search.

### SQL-10.4: Partial Indexes, Expression Indexes & ANALYZE Statistics

**Difficulty:** Hard | **Duration:** 18 min | **Objective:** Build compact Partial Indexes (`WHERE ...`), case-insensitive Expression Indexes (`LOWER(email)`), and refresh planner statistics with `ANALYZE`.

**Why It Matters:** If 99% of your orders are already `'completed'` and your worker only polls `'pending'` orders, a **Partial Index** (`WHERE status = 'pending'`) indexes ONLY that tiny 1%—staying 100x smaller and faster! *Real-world use:* Unique active emails in soft-delete tables (`CREATE UNIQUE INDEX ... ON users(email) WHERE deleted_at IS NULL`), job queues, and case-insensitive email lookups (`ON users(LOWER(email))`).

**Core Concept:** SQLite and PostgreSQL support two powerhouse index variants: (1) **Partial Index**: `CREATE INDEX idx ON tbl(col) WHERE predicate;` indexes only rows matching `predicate`—also letting you enforce uniqueness ONLY among active rows (`WHERE deleted_at IS NULL`)! (2) **Expression Index**: `CREATE INDEX idx ON users(LOWER(email));` lets queries filtering `WHERE LOWER(email) = 'asha@x.com'` use an index directly! Running `ANALYZE;` gathers row-distribution stats (`sqlite_stat1`) so the query planner chooses the best index.

**Visual Trace Spec (`partial-expression-index`):**

* Step 1 — **Partial Unique Index**: `UNIQUE ON users(email) WHERE deleted_at IS NULL` lets a deleted user re-register with the same email!
* Step 2 — **Expression Index**: `ON users(LOWER(email))` accelerates `WHERE LOWER(email) = 'asha@x.com'`.
* Step 3 — **ANALYZE Stats**: `ANALYZE;` populates `sqlite_stat1` for smarter join/index selection.

**Syntax & Code Example:**

```sql
CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT NOT NULL, deleted_at TEXT);
CREATE UNIQUE INDEX idx_active_email ON users(LOWER(email)) WHERE deleted_at IS NULL;
INSERT INTO users VALUES (1, 'Asha@Uni.edu', '2026-01-01');
-- Allowed because row 1 is soft-deleted!
INSERT INTO users VALUES (2, 'asha@uni.edu', NULL);
EXPLAIN QUERY PLAN SELECT id FROM users WHERE LOWER(email) = 'asha@uni.edu' AND deleted_at IS NULL;
```

* Line 2: Combines BOTH a case-insensitive expression index (`LOWER(email)`) AND a partial filter (`WHERE deleted_at IS NULL`)!
* Line 5: Re-registering `'asha@uni.edu'` succeeds because row 1 is soft-deleted.

**Common Mistake — Creating a partial index `WHERE status = 'pending'` and querying without repeating `status = 'pending'`:** The planner can only use a partial index when the query's `WHERE` clause implies the index's `WHERE` condition.

```sql
-- Avoid:
CREATE INDEX idx_pend ON jobs(created_at) WHERE status = 'pending';
SELECT * FROM jobs ORDER BY created_at; -- Cannot use idx_pend!
-- Use:
SELECT * FROM jobs WHERE status = 'pending' ORDER BY created_at;
```

**Quick Check (Active Recall):**

1. How do you enforce that active users have unique emails while still allowing soft-deleted users to share an old email? — (A) `UNIQUE(email)` on the table | (B) `CREATE UNIQUE INDEX idx ON users(email) WHERE deleted_at IS NULL;` | (C) `CHECK (email != NULL)` | (D) `DROP INDEX`\
   *Answer:* **B** — A partial unique index enforces uniqueness strictly across active (`deleted_at IS NULL`) rows.
2. What does running `ANALYZE;` do in SQLite? — (A) Deletes unused rows | (B) Collects table/index cardinality statistics into `sqlite_stat1` to help the query planner | (C) Rewrites SQL queries | (D) Enables WAL mode\
   *Answer:* **B** — `ANALYZE` gathers data distribution stats so the optimizer picks the most selective index.

**Graduated Coding Practice:**

* **\[Easy\] Partial Index on Pending Jobs:** Create `jobs(id INTEGER PRIMARY KEY, status TEXT, priority INTEGER)`, create partial index `idx_pending_jobs ON jobs(priority) WHERE status = 'pending';`, and run `EXPLAIN QUERY PLAN SELECT id FROM jobs WHERE status = 'pending' AND priority = 1;`. *(Input: Partial index for pending jobs. Output: `SEARCH jobs USING COVERING INDEX idx_pending_jobs`. Constraints: Include `WHERE status = 'pending'` in both index and query.)*
  * Sample 1: Input `status='pending' AND priority=1` -> Output `SEARCH jobs USING COVERING INDEX idx_pending_jobs`
  * Sample 2: Input `Compact index` -> Output `1 plan row`
  * *Hints:* `CREATE INDEX idx_pending_jobs ON jobs(priority) WHERE status = 'pending';`

  ```sql
  
  ```

CREATE TABLE jobs (id INTEGER PRIMARY KEY, status TEXT, priority INTEGER); CREATE INDEX idx_pending_jobs ON jobs(priority) WHERE status = 'pending'; EXPLAIN QUERY PLAN SELECT id FROM jobs WHERE status = 'pending' AND priority = 1;

````
- **[Medium] Case-Insensitive Expression Index:** Create `users(id INTEGER PRIMARY KEY, email TEXT)`, create expression index `idx_lower_email ON users(LOWER(email));`, seed `(1, 'Asha@CodeViz.io')`, and run `EXPLAIN QUERY PLAN SELECT id FROM users WHERE LOWER(email) = 'asha@codeviz.io';`. *(Input: Expression index on `LOWER(email)`. Output: `SEARCH users USING INDEX idx_lower_email`. Constraints: Match exact expression `LOWER(email)`.)*
- Sample 1: Input `LOWER(email) = 'asha@codeviz.io'` -> Output `SEARCH users USING INDEX idx_lower_email`
- Sample 2: Input `Plan rows` -> Output `1 row`
- *Hints:* `CREATE INDEX idx_lower_email ON users(LOWER(email));`
```sql
CREATE TABLE users (id INTEGER PRIMARY KEY, email TEXT);
CREATE INDEX idx_lower_email ON users(LOWER(email));
INSERT INTO users VALUES (1, 'Asha@CodeViz.io');
EXPLAIN QUERY PLAN SELECT id FROM users WHERE LOWER(email) = 'asha@codeviz.io';
````

* **\[Hard\] Run ANALYZE and Inspect sqlite_stat1:** Create `items(id INTEGER PRIMARY KEY, cat TEXT)` with `CREATE INDEX idx_cat ON items(cat);`, insert 4 rows (`'A','A','A','B'`), run `ANALYZE;`, and query `SELECT tbl, idx, stat FROM sqlite_stat1;`. *(Input: 4 rows in `items`. Output: `items | idx_cat | 4 2`. Constraints: Run `ANALYZE;` before querying `sqlite_stat1`.)*
  * Sample 1: Input `4 rows, 2 distinct cats` -> Output `items|idx_cat|4 2`
  * Sample 2: Input `Stats recorded` -> Output `1 row`
  * *Hints:* `ANALYZE; SELECT tbl, idx, stat FROM sqlite_stat1;`

  ```sql
  
  ```

CREATE TABLE items (id INTEGER PRIMARY KEY, cat TEXT); CREATE INDEX idx_cat ON items(cat); INSERT INTO items (cat) VALUES ('A'), ('A'), ('A'), ('B'); ANALYZE; SELECT tbl, idx, stat FROM sqlite_stat1;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the query so it matches the partial index `idx_open_tickets ON tickets(created_at) WHERE status = 'open'`.
```sql
SELECT id FROM tickets WHERE created_at >= '2026-01-01';
````

*Fix & Explanation:* Add `status = 'open'` so SQLite knows the query's rows are a subset of the partial index.

### SQL-10.5: Triggers (BEFORE / AFTER INSERT, UPDATE, DELETE) & Audit Logging

**Difficulty:** Hard | **Duration:** 20 min | **Objective:** Automate audit trails and custom validation rules using `CREATE TRIGGER` with `OLD`, `NEW`, and `RAISE(ABORT, ...)`.

**Why It Matters:** A **Trigger** is like a motion-sensor security camera mounted on a table: every time someone inserts, updates, or deletes a row, the trigger automatically logs *who changed what from OLD to NEW*—even if the edit came from an ad-hoc admin script. *Real-world use:* Compliance audit logs for price/salary changes, auto-updating `updated_at` timestamps, and blocking illegal state transitions.

**Core Concept:** `CREATE TRIGGER name AFTER UPDATE ON tbl FOR EACH ROW BEGIN ... END;` fires automatically on DML events. Inside a trigger, `OLD.col` holds the previous value (on `UPDATE`/`DELETE`) and `NEW.col` holds the incoming value (on `INSERT`/`UPDATE`). Use `WHEN OLD.col != NEW.col` to fire only when a column actually changed, and `SELECT RAISE(ABORT, 'msg');` inside a `BEFORE` trigger to reject invalid mutations cleanly.

**Visual Trace Spec (`trigger-audit-flow`):**

* Step 1 — **UPDATE Fires**: `UPDATE products SET price = 120 WHERE id = 1;` changes price `100 -> 120`.
* Step 2 — **AFTER Trigger Runs**: `WHEN OLD.price != NEW.price` matches and inserts `(1, 100, 120)` into `price_audit`.
* Step 3 — **Atomic Commit**: Both the product update and audit log row commit or roll back together.

**Syntax & Code Example:**

```sql
CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT, price INTEGER);
CREATE TABLE price_audit (audit_id INTEGER PRIMARY KEY, prod_id INTEGER, old_price INTEGER, new_price INTEGER);
CREATE TRIGGER trg_price_audit
AFTER UPDATE OF price ON products
FOR EACH ROW
WHEN OLD.price != NEW.price
BEGIN
    INSERT INTO price_audit (prod_id, old_price, new_price) VALUES (OLD.id, OLD.price, NEW.price);
END;
INSERT INTO products VALUES (1, 'Keyboard', 100);
UPDATE products SET price = 120 WHERE id = 1;
SELECT * FROM price_audit;
```

* Line 4: Fires only after `price` is updated on `products`.
* Line 6: `WHEN OLD.price != NEW.price` skips no-op updates.
* Line 8: Logs `OLD.price` (`100`) and `NEW.price` (`120`) into `price_audit` automatically.

**Common Mistake — Hiding complex multi-table business workflows inside silent triggers:** Invisible side effects make debugging and performance tuning hard; keep triggers small, predictable, and focused.

```sql
-- Avoid:
-- Chaining 5 invisible triggers that mutate 6 other tables -> impossible to debug!
-- Use:
-- Reserve triggers for focused invariants (audit logs, timestamps, guardrails); keep business workflows explicit.
```

**Quick Check (Active Recall):**

1. Inside an `AFTER UPDATE` trigger, which qualifier holds the value BEFORE the update? — (A) NEW | (B) OLD | (C) PREV | (D) EXCLUDED\
   *Answer:* **B** — `OLD.col` holds the pre-update value; `NEW.col` holds the post-update value.
2. If the `UPDATE` transaction rolls back, what happens to the row inserted by its `AFTER UPDATE` trigger? — (A) It stays in the audit table | (B) It rolls back automatically as part of the same atomic transaction | (C) It corrupts the table | (D) It triggers again\
   *Answer:* **B** — Triggers run inside the triggering statement's transaction.

**Graduated Coding Practice:**

* **\[Easy\] Auto-Log Deleted Users:** Create `users(id INTEGER PRIMARY KEY, name TEXT)` and `deleted_users(user_id INTEGER, name TEXT)`. Add an `AFTER DELETE ON users` trigger that inserts `(OLD.id, OLD.name)` into `deleted_users`. Seed and delete user 1, then select from `deleted_users`. *(Input: Delete user 1 ('Asha'). Output: `1 | Asha` in `deleted_users`. Constraints: Use `AFTER DELETE ON users`.)*
  * Sample 1: Input `Delete (1, 'Asha')` -> Output `1|Asha`
  * Sample 2: Input `Logged automatically` -> Output `1 row`
  * *Hints:* `INSERT INTO deleted_users VALUES (OLD.id, OLD.name);`

  ```sql
  
  ```

CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT); CREATE TABLE deleted_users (user_id INTEGER, name TEXT); CREATE TRIGGER trg_log_delete AFTER DELETE ON users FOR EACH ROW BEGIN INSERT INTO deleted_users (user_id, name) VALUES (OLD.id, OLD.name); END; INSERT INTO users VALUES (1, 'Asha'); DELETE FROM users WHERE id = 1; SELECT \* FROM deleted_users;

````
- **[Medium] Audit Salary Changes Only When Modified:** Create `emps(id INTEGER PRIMARY KEY, name TEXT, sal INTEGER)` and `sal_log(emp_id INTEGER, old_sal INTEGER, new_sal INTEGER)`. Create an `AFTER UPDATE OF sal` trigger with `WHEN OLD.sal != NEW.sal`. Seed `(1,'Dev',100)`, run a no-op update `sal = 100`, then `sal = 125`, and verify `sal_log` has only 1 row (`1|100|125`). *(Input: 1 no-op update + 1 real raise. Output: `1 | 100 | 125` (1 row only). Constraints: Must include `WHEN OLD.sal != NEW.sal`.)*
- Sample 1: Input `100->100 skipped, 100->125 logged` -> Output `1|100|125`
- Sample 2: Input `Row count` -> Output `1 row`
- *Hints:* `WHEN OLD.sal != NEW.sal`.
```sql
CREATE TABLE emps (id INTEGER PRIMARY KEY, name TEXT, sal INTEGER);
CREATE TABLE sal_log (emp_id INTEGER, old_sal INTEGER, new_sal INTEGER);
CREATE TRIGGER trg_sal_audit
AFTER UPDATE OF sal ON emps
FOR EACH ROW
WHEN OLD.sal != NEW.sal
BEGIN
  INSERT INTO sal_log VALUES (OLD.id, OLD.sal, NEW.sal);
END;
INSERT INTO emps VALUES (1, 'Dev', 100);
UPDATE emps SET sal = 100 WHERE id = 1;
UPDATE emps SET sal = 125 WHERE id = 1;
SELECT * FROM sal_log;
````

* **\[Hard\] Maintain Live Order Count Cache via AFTER INSERT Trigger:** Create `customers(id INTEGER PRIMARY KEY, name TEXT, order_cnt INTEGER NOT NULL DEFAULT 0)` and `orders(id INTEGER PRIMARY KEY, cust_id INTEGER)`. Add `AFTER INSERT ON orders` trigger that increments `customers.order_cnt`. Seed customer 1, insert 3 orders, and select `*` from `customers` (`1|Asha|3`). *(Input: 3 orders for Asha. Output: `1 | Asha | 3`. Constraints: Increment `order_cnt` automatically inside the trigger.)*
  * Sample 1: Input `3 inserts into orders` -> Output `1|Asha|3`
  * Sample 2: Input `Auto-synced cache` -> Output `1 row`
  * *Hints:* `UPDATE customers SET order_cnt = order_cnt + 1 WHERE id = NEW.cust_id;`

  ```sql
  
  ```

CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, order_cnt INTEGER NOT NULL DEFAULT 0); CREATE TABLE orders (id INTEGER PRIMARY KEY, cust_id INTEGER); CREATE TRIGGER trg_inc_orders AFTER INSERT ON orders FOR EACH ROW BEGIN UPDATE customers SET order_cnt = order_cnt + 1 WHERE id = NEW.cust_id; END; INSERT INTO customers (id, name) VALUES (1, 'Asha'); INSERT INTO orders VALUES (1, 1), (2, 1), (3, 1); SELECT \* FROM customers;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the invalid `OLD` reference inside an `AFTER INSERT` trigger (`INSERT` only has `NEW`).
```sql
CREATE TRIGGER t AFTER INSERT ON orders BEGIN INSERT INTO log VALUES (OLD.id); END;
````

*Fix & Explanation:* Newly inserted rows have no `OLD` state; reference `NEW.id`.

### SQL-10.6: Stored Procedures & Functions (Cross-Dialect Architecture & SQLite Trade-Offs)

**Difficulty:** Medium–Hard | **Duration:** 17 min | **Objective:** Compare stored procedures/UDFs in PostgreSQL/MySQL with SQLite's embedded architecture (Views, Triggers, and Host-Language Functions).

**Why It Matters:** In client-server databases like PostgreSQL, **Stored Procedures** run inside the database server to save network round-trips; in embedded SQLite, your Python/JS app runs in the *same process* with zero network latency, so you register host functions or use Views + Triggers instead! *Real-world use:* Designing portable database architectures across SQLite (mobile/edge/WASM) and PostgreSQL/MySQL (cloud backends).

**Core Concept:** Client-server RDBMSs (PostgreSQL `PL/pgSQL`, MySQL, SQL Server) provide **Stored Procedures** (`CALL proc(...)` supporting transactions/loops) and **User-Defined Functions (UDFs)** callable in `SELECT`. **SQLite intentionally omits SQL stored procedures** because it is an in-process library—calling a Python/C/JS function directly has zero network hop! In SQLite, you achieve modular reuse via: (1) **Views** for reusable read logic, (2) **Triggers** for write invariants, (3) **Generated Columns** (`GENERATED ALWAYS AS (...) STORED/VIRTUAL`) for reusable derived columns, and (4) host-language UDFs (`conn.create_function`).

**Visual Trace Spec (`dialect-architecture-map`):**

* Step 1 — **PostgreSQL / MySQL**: Stored Procedures reduce client <-> server network hops.
* Step 2 — **SQLite Embedded**: Zero network hops -> host app + Views + Triggers + Generated Columns.
* Step 3 — **Generated Column**: `total_cents INTEGER GENERATED ALWAYS AS (price_cents * qty) STORED` auto-computes on every write.

**Syntax & Code Example:**

```sql
-- SQLite Generated Columns provide automatic, schema-enforced derived calculations:
CREATE TABLE line_items (
    id INTEGER PRIMARY KEY,
    unit_price INTEGER NOT NULL,
    qty INTEGER NOT NULL,
    line_total INTEGER GENERATED ALWAYS AS (unit_price * qty) STORED
);
INSERT INTO line_items (id, unit_price, qty) VALUES (1, 250, 3), (2, 100, 4);
SELECT id, unit_price, qty, line_total FROM line_items ORDER BY id;
```

* Line 6: `GENERATED ALWAYS AS (unit_price * qty) STORED` computes and stores `line_total` automatically—never out of sync!
* Line 8: Inserts omit `line_total`; SQLite fills `750` and `400` automatically.

**Common Mistake — Trying to manually `INSERT` a value into a `GENERATED ALWAYS AS` column:** Generated columns are strictly computed by the engine; always omit them from `INSERT` column lists.

```sql
-- Avoid:
INSERT INTO line_items VALUES (1, 250, 3, 750); -- Error: cannot INSERT into generated column!
-- Use:
INSERT INTO line_items (id, unit_price, qty) VALUES (1, 250, 3);
```

**Quick Check (Active Recall):**

1. Why does SQLite not include a built-in SQL stored procedure language like PL/pgSQL? — (A) SQLite runs in-process with the host application (zero network latency), so host functions + Views + Triggers + Generated Columns fill that role | (B) SQLite cannot run `SELECT` | (C) Stored procedures are illegal in SQL | (D) SQLite has no triggers\
   *Answer:* **A** — Embedded in-process execution removes the network round-trip bottleneck that stored procedures were invented to solve.
2. What is the difference between a `VIRTUAL` and `STORED` generated column in SQLite? — (A) `VIRTUAL` computes on read (no disk space); `STORED` computes on write and saves on disk | (B) `STORED` cannot be selected | (C) `VIRTUAL` deletes rows | (D) They are identical\
   *Answer:* **A** — `VIRTUAL` saves storage by computing on read; `STORED` persists the computed value on write.

**Graduated Coding Practice:**

* **\[Easy\] Auto-Computed Full Name Generated Column:** Create `users(id INTEGER PRIMARY KEY, first_name TEXT, last_name TEXT, full_name TEXT GENERATED ALWAYS AS (first_name || ' ' || last_name) VIRTUAL)`. Insert `(1, 'Ada', 'Lovelace')` and select `id, full_name`. *(Input: 1 user. Output: `1 | Ada Lovelace`. Constraints: Omit `full_name` in `INSERT`.)*
  * Sample 1: Input `Ada + Lovelace` -> Output `1|Ada Lovelace`
  * Sample 2: Input `Auto-computed` -> Output `1 row`
  * *Hints:* `full_name TEXT GENERATED ALWAYS AS (first_name || ' ' || last_name) VIRTUAL`.

  ```sql
  
  ```

CREATE TABLE users ( id INTEGER PRIMARY KEY, first_name TEXT NOT NULL, last_name TEXT NOT NULL, full_name TEXT GENERATED ALWAYS AS (first_name || ' ' || last_name) VIRTUAL ); INSERT INTO users (id, first_name, last_name) VALUES (1, 'Ada', 'Lovelace'); SELECT id, full_name FROM users;

````
- **[Medium] Indexed STORED Generated Email Domain:** Create `accounts(id INTEGER PRIMARY KEY, email TEXT, domain TEXT GENERATED ALWAYS AS (SUBSTR(email, INSTR(email, '@') + 1)) STORED)`. Add `CREATE INDEX idx_domain ON accounts(domain);`, insert `(1, 'a@uni.edu'), (2, 'b@corp.com')`, and query `WHERE domain = 'uni.edu'`. *(Input: 2 accounts. Output: `1 | a@uni.edu | uni.edu`. Constraints: Index the generated `domain` column.)*
- Sample 1: Input `domain = 'uni.edu'` -> Output `1|a@uni.edu|uni.edu`
- Sample 2: Input `Indexed lookup` -> Output `1 row`
- *Hints:* `SUBSTR(email, INSTR(email, '@') + 1)`.
```sql
CREATE TABLE accounts (
  id INTEGER PRIMARY KEY,
  email TEXT NOT NULL,
  domain TEXT GENERATED ALWAYS AS (SUBSTR(email, INSTR(email, '@') + 1)) STORED
);
CREATE INDEX idx_domain ON accounts(domain);
INSERT INTO accounts (id, email) VALUES (1, 'a@uni.edu'), (2, 'b@corp.com');
SELECT id, email, domain FROM accounts WHERE domain = 'uni.edu';
````

* **\[Hard\] Generated Column + Reporting View Combo:** Create `invoices(id INTEGER PRIMARY KEY, subtotal INTEGER, tax_pct INTEGER, grand_total REAL GENERATED ALWAYS AS (ROUND(subtotal * (1.0 + tax_pct / 100.0), 2)) STORED)`. Seed `(1, 100, 18)` and `(2, 200, 10)`, create view `v_invoice_totals`, and select `SUM(grand_total) AS total_billed` (`338.0`). *(Input: 118.0 + 220.0. Output: `338.0`. Constraints: Combine a generated column and a view.)*
  * Sample 1: Input `118.0 + 220.0` -> Output `338.0`
  * Sample 2: Input `Exact billed total` -> Output `1 row`
  * *Hints:* Create `invoices`, seed, create `v_invoice_totals`, query `SUM(grand_total)`.

  ```sql
  
  ```

CREATE TABLE invoices ( id INTEGER PRIMARY KEY, subtotal INTEGER NOT NULL, tax_pct INTEGER NOT NULL, grand_total REAL GENERATED ALWAYS AS (ROUND(subtotal \* (1.0 + tax_pct / 100.0), 2)) STORED ); INSERT INTO invoices (id, subtotal, tax_pct) VALUES (1, 100, 18), (2, 200, 10); CREATE VIEW v_invoice_totals AS SELECT id, grand_total FROM invoices; SELECT SUM(grand_total) AS total_billed FROM v_invoice_totals;

````
**Debugging Drill (Spot & Fix the Bug):** Fix the `INSERT` statement so it does not try to write directly to the generated `area` column.
```sql
CREATE TABLE rects (id INTEGER PRIMARY KEY, w INTEGER, h INTEGER, area INTEGER GENERATED ALWAYS AS (w * h) STORED);
INSERT INTO rects VALUES (1, 5, 4, 20);
````

*Fix & Explanation:* List only the base columns `(id, w, h)` in `INSERT`; SQLite computes `area` automatically.

### SQL-10.7: SQL Injection Defense, Parameterized Queries & Least-Privilege Security

**Difficulty:** Medium–Hard | **Duration:** 18 min | **Objective:** Prevent SQL Injection completely using parameterized queries (`?` / `$1`), identifier allow-lists, and least-privilege access design.

**Why It Matters:** Building SQL with string concatenation (`"... WHERE name = '" + user_input + "'"`) is like handing a stranger a blank check and letting them write their own instructions; **Parameterized Queries** lock the SQL code structure first and treat user input strictly as inert text. *Real-world use:* Securing login endpoints, search bars, dynamic `ORDER BY` APIs, and multi-tenant SaaS databases against OWASP Top-10 Injection attacks.

**Core Concept:** **SQL Injection (SQLi)** occurs when untrusted input is concatenated into SQL text (e.g., `user_input = "' OR '1'='1"` bypassing authentication!). **Defense in Depth**: (1) **Always use Parameterized Queries** (`SELECT * FROM users WHERE email = ?` with bound parameters)—the SQL parser compiles the query structure *before* binding data, making injection impossible! (2) **Allow-list Dynamic Identifiers**: table/column names (`ORDER BY`) cannot be parameterized, so validate them against a strict allow-list. (3) **Least Privilege**: expose restricted `VIEW`s and grant apps only the minimal permissions (`SELECT`/`INSERT`/`UPDATE`, never `DROP`) they need.

**Visual Trace Spec (`sqli-defense-flow`):**

* Step 1 — **Vulnerable Concat**: `WHERE email = '' OR '1'='1'` turns into a tautology returning every user!
* Step 2 — **Parameterized Bind**: `WHERE email = ?` binds `"' OR '1'='1"` as a literal string -> 0 rows matched.
* Step 3 — **Least-Privilege View**: App queries `v_public_profiles` so password hashes are never exposed.

**Syntax & Code Example:**

```sql
-- Safe public view + demonstrating literal string comparison (how parameterized binding treats payload):
CREATE TABLE users (id INTEGER PRIMARY KEY, username TEXT NOT NULL, password_hash TEXT NOT NULL);
INSERT INTO users VALUES (1, 'admin', 'bcrypt_secret_hash');
CREATE VIEW v_safe_users AS SELECT id, username FROM users;
-- Parameterized binding treats `' OR '1'='1` strictly as a literal string (returns 0 rows):
SELECT id, username FROM v_safe_users WHERE username = ''' OR ''1''=''1';
```

* Line 4: Least-privilege view excludes `password_hash` from general queries.
* Line 6: Treating the attacker payload strictly as a literal string (as parameterized `?` binding does) safely returns 0 rows.

**Common Mistake — Trying to prevent SQL injection with manual string `.replace("'", "")` instead of parameterized queries:** Attackers bypass naive character stripping (especially on unquoted integer parameters); parameterized placeholders are 100% immune.

```sql
-- Avoid:
-- Python/JS: cursor.execute(f"SELECT * FROM users WHERE id = {user_id}") -- Vulnerable even without quotes!
-- Use:
-- Python/JS: cursor.execute("SELECT * FROM users WHERE id = ?", (user_id,))
```

**Quick Check (Active Recall):**

1. Why do parameterized queries (`WHERE email = ?`) completely prevent SQL injection? — (A) They encrypt the table | (B) The SQL structure is parsed separately from bound data, so input can never be executed as SQL code | (C) They delete single quotes | (D) They disable `WHERE`\
   *Answer:* **B** — Code and data travel through separate channels in prepared/parameterized statements.
2. Since `ORDER BY ?` cannot bind a column name in SQL, how do you safely support user-chosen sorting? — (A) Concatenate the raw query parameter | (B) Validate the input against a strict allow-list of permitted column names in application code | (C) Disable sorting | (D) Use `CROSS JOIN`\
   *Answer:* **B** — Dynamic identifiers (column/table names) must be mapped through a hardcoded allow-list.

**Graduated Coding Practice:**

* **\[Easy\] Build a Least-Privilege Public View:** Create `employees(id INTEGER PRIMARY KEY, name TEXT, dept TEXT, ssn TEXT, salary INTEGER)`, seed `(1, 'Asha', 'Eng', '123-45', 150000)`. Create view `v_directory` exposing ONLY `id, name, dept`, and select `*` from `v_directory`. *(Input: 1 employee with sensitive columns. Output: `1 | Asha | Eng` (no `ssn`, no `salary`). Constraints: Exclude `ssn` and `salary` from the view.)*
  * Sample 1: Input `v_directory` -> Output `1|Asha|Eng`
  * Sample 2: Input `3 columns only` -> Output `PII hidden`
  * *Hints:* `CREATE VIEW v_directory AS SELECT id, name, dept FROM employees;`

  ```sql
  
  ```

CREATE TABLE employees (id INTEGER PRIMARY KEY, name TEXT, dept TEXT, ssn TEXT, salary INTEGER); INSERT INTO employees VALUES (1, 'Asha', 'Eng', '123-45', 150000); CREATE VIEW v_directory AS SELECT id, name, dept FROM employees; SELECT \* FROM v_directory;

````
- **[Medium] Safe Allow-Listed Sort Pattern in SQL:** Create `products(name TEXT, price INTEGER)`, seed `('Pen', 10), ('Book', 40), ('Bag', 25)`. Write a safe static `ORDER BY CASE` query (matching an allow-listed sort key `'price_desc'`) that sorts by `price DESC` without dynamic SQL. *(Input: 3 products, sort key `'price_desc'`. Output: `Book(40), Bag(25), Pen(10)`. Constraints: Use `ORDER BY CASE WHEN 'price_desc' = 'price_desc' THEN price END DESC`.)*
- Sample 1: Input `sort='price_desc'` -> Output `Book|40 / Bag|25 / Pen|10`
- Sample 2: Input `Zero string concat` -> Output `3 rows`
- *Hints:* `ORDER BY CASE WHEN 'price_desc' = 'price_desc' THEN price END DESC, name ASC;`
```sql
CREATE TABLE products (name TEXT, price INTEGER);
INSERT INTO products VALUES ('Pen', 10), ('Book', 40), ('Bag', 25);
SELECT name, price FROM products
ORDER BY CASE WHEN 'price_desc' = 'price_desc' THEN price END DESC, name ASC;
````

* **\[Hard\] Multi-Tenant Row Isolation View:** Create `documents(id INTEGER PRIMARY KEY, tenant_id INTEGER NOT NULL, title TEXT)`, seed `(1, 10, 'T10 Secret'), (2, 20, 'T20 Secret'), (3, 10, 'T10 Plan')`. Create a tenant-scoped view `v_tenant_10_docs` (`WHERE tenant_id = 10`) and query it ordered by `id`. *(Input: 2 tenants, 3 docs. Output: `1|T10 Secret` and `3|T10 Plan` (Tenant 20 completely invisible). Constraints: Filter `tenant_id = 10` inside the view.)*
  * Sample 1: Input `Tenant 10 scope` -> Output `1|T10 Secret / 3|T10 Plan`
  * Sample 2: Input `Zero cross-tenant leak` -> Output `2 rows`
  * *Hints:* `CREATE VIEW v_tenant_10_docs AS SELECT id, title FROM documents WHERE tenant_id = 10;`

  ```sql
  
  ```

CREATE TABLE documents (id INTEGER PRIMARY KEY, tenant_id INTEGER NOT NULL, title TEXT); INSERT INTO documents VALUES (1, 10, 'T10 Secret'), (2, 20, 'T20 Secret'), (3, 10, 'T10 Plan'); CREATE VIEW v_tenant_10_docs AS SELECT id, title FROM documents WHERE tenant_id = 10; SELECT \* FROM v_tenant_10_docs ORDER BY id;

````
**Debugging Drill (Spot & Fix the Bug):** Identify the SQL injection vulnerability in this Python sqlite3 snippet and show the safe parameterized fix.
```sql
-- Vulnerable Python:
-- cur.execute(f"SELECT id FROM users WHERE email = '{email}'")
````

*Fix & Explanation:* Never interpolate user input with f-strings; always bind values via `?` placeholders.

### Section 10 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. For `WHERE tenant_id = 4 AND created_at >= '2026-01-01'`, which composite index column order is optimal? — (A) (created_at, tenant_id) | (B) (tenant_id, created_at) | (C) (id, created_at) | (D) (created_at) *(Ans: **B** — Place equality columns (`tenant_id`) before range columns (`created_at`).)*
2. Which predicate is sargable (index-friendly) on an indexed `order_date` column? — (A) WHERE STRFTIME('%Y', order_date) = '2026' | (B) WHERE order_date >= '2026-01-01' AND order_date < '2027-01-01' | (C) WHERE order_date LIKE '%2026%' | (D) WHERE SUBSTR(order_date, 1, 4) = '2026' *(Ans: **B** — A bare column range comparison enables direct B-tree index seeking.)*
3. What advantage does a Partial Unique Index `ON users(email) WHERE deleted_at IS NULL` offer? — (A) It allows soft-deleted users to re-register while keeping active emails strictly unique | (B) It speeds up `CROSS JOIN` | (C) It disables foreign keys | (D) It replaces `PRIMARY KEY` *(Ans: **A** — Partial unique indexes scope uniqueness strictly to active rows.)*
4. Inside an `AFTER UPDATE` trigger, how do you access the pre-update value of `price`? — (A) PREV.price | (B) OLD.price | (C) NEW.price | (D) BEFORE.price *(Ans: **B** — `OLD.price` holds the prior value and `NEW.price` holds the updated value.)*
5. What is the #1 defense against SQL Injection? — (A) Stripping single quotes manually | (B) Using parameterized queries (`?` / `$1`) for all user values and allow-lists for dynamic identifiers | (C) Hiding error messages | (D) Using `SELECT *` *(Ans: **B** — Parameterized queries cleanly separate SQL code structure from user data.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* Covering Index -> Answers query from index alone without table lookups; Sargable Predicate -> Bare indexed column allowing B-tree SEARCH; Partial Index -> Indexes only rows matching a `WHERE` subset; Parameterized Query -> Separates SQL syntax from data to prevent SQLi
* *Lego Code-Block Puzzle:* Order the statements to create an indexed table, run `ANALYZE`, and verify the query plan. (Correct block order: `[0, 1, 2, 3, 4]`)

**Mini-Project — Query Tuning Audit & Automated Audit-Trigger Suite:** Diagnose and eliminate full table scans with composite, covering, partial, and expression indexes, then attach automated audit triggers and least-privilege views.

* Rewrite 3 non-sargable queries into sargable forms and verify `SEARCH ... USING INDEX` via `EXPLAIN QUERY PLAN`.
* Add a covering composite index, a partial unique index for soft-deleted emails, and an expression index on `LOWER(email)`.
* Create an `AFTER UPDATE` audit trigger logging `OLD -> NEW` price changes and expose a PII-free least-privilege reporting view.

## SQL & Database Management — Advanced Certification Assessment (Sections 6–10)

*Passing Score: 75% · Time Limit: 35 mins*

* **SQL-A01 (Sec 6):** Why is `NOT EXISTS` safer than `NOT IN (SELECT fk FROM child)`? — (A) `NOT EXISTS` is immune to `NULL` values in `fk` | (B) `NOT IN` is slower on 2 rows | (C) `NOT EXISTS` sorts automatically | (D) `NOT IN` requires a trigger *(Ans: **A** — A single `NULL` in `NOT IN` makes the entire query return 0 rows; `NOT EXISTS` handles `NULL`s safely.)*
* **SQL-A02 (Sec 6):** What prevents infinite loops in a `WITH RECURSIVE` numeric sequence generator? — (A) `DISTINCT` | (B) A `WHERE` termination condition in the recursive member | (C) `ORDER BY` | (D) `CREATE VIEW` *(Ans: **B** — Recursion halts when the recursive member yields 0 rows.)*
* **SQL-A03 (Sec 6):** How do you update a view definition in SQLite? — (A) `CREATE OR REPLACE VIEW` | (B) `DROP VIEW IF EXISTS v; CREATE VIEW v AS ...;` | (C) `ALTER VIEW v SET ...` | (D) `UPDATE VIEW` *(Ans: **B** — SQLite uses `DROP VIEW IF EXISTS` followed by `CREATE VIEW`.)*
* **SQL-A04 (Sec 7):** For scores `(90, 90, 80)`, what ranks does `DENSE_RANK() OVER (ORDER BY score DESC)` assign? — (A) 1, 2, 3 | (B) 1, 1, 3 | (C) 1, 1, 2 | (D) 1, 2, 2 *(Ans: **C** — `DENSE_RANK()` assigns ties equal rank with no gaps.)*
* **SQL-A05 (Sec 7):** Which window frame computes a 7-day rolling average? — (A) ROWS BETWEEN 7 PRECEDING AND CURRENT ROW | (B) ROWS BETWEEN 6 PRECEDING AND CURRENT ROW | (C) ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW | (D) ROWS BETWEEN 1 PRECEDING AND 7 FOLLOWING *(Ans: **B** — 6 preceding + current row = 7 rows.)*
* **SQL-A06 (Sec 7):** In the Gaps-and-Islands streak trick, why must you deduplicate `(user_id, login_date)` before computing `day_num - ROW_NUMBER()`? — (A) Duplicate dates break the +1 consecutive alignment between `day_num` and `ROW_NUMBER()` | (B) SQLite forbids `ROW_NUMBER` on duplicates | (C) `GROUP BY` cannot run on dates | (D) It saves 1 byte *(Ans: **A** — Two logins on the same date advance `ROW_NUMBER()` without advancing `day_num`, splitting the island.)*
* **SQL-A07 (Sec 8):** In `PK(order_id, product_id)`, storing `product_name` in `order_items` violates which normal form? — (A) 1NF | (B) 2NF (partial dependency on `product_id`) | (C) BCNF only | (D) None *(Ans: **B** — `product_name` depends on only part of the composite primary key.)*
* **SQL-A08 (Sec 8):** Storing `dept_building` inside `employees(emp_id PK, dept_id, dept_building)` violates which normal form? — (A) 1NF | (B) 2NF | (C) 3NF (transitive dependency `emp_id -> dept_id -> dept_building`) | (D) None *(Ans: **C** — Non-key column `dept_building` depends on another non-key column `dept_id`.)*
* **SQL-A09 (Sec 8):** What is the correct order of phases in a zero-downtime Expand-Contract migration? — (A) Contract -> Backfill -> Expand | (B) Expand -> Backfill & Deploy -> Contract | (C) Drop -> Insert -> Rename | (D) Lock -> Truncate -> Unlock *(Ans: **B** — Add new structure first, backfill and switch app traffic, then remove legacy structure.)*
* **SQL-A10 (Sec 9):** Which anomaly occurs when a transaction reads uncommitted changes that later roll back? — (A) Dirty Read | (B) Phantom Read | (C) Lost Update | (D) Deadlock *(Ans: **A** — Reading uncommitted data is a Dirty Read.)*
* **SQL-A11 (Sec 9):** Why does `BEGIN IMMEDIATE` reduce `SQLITE_BUSY` failures under concurrent writes? — (A) It acquires the write lock up front so `busy_timeout` can wait cleanly without lock-upgrade deadlocks | (B) It disables locking | (C) It turns off foreign keys | (D) It runs read-only *(Ans: **A** — Deferred read-to-write upgrades can deadlock immediately; `BEGIN IMMEDIATE` avoids that.)*
* **SQL-A12 (Sec 9):** How does optimistic locking detect that another user already edited a row? — (A) `UPDATE ... SET version = version + 1 WHERE id = ? AND version = ?` affects 0 rows | (B) By dropping the table | (C) By using `UNION ALL` | (D) By ignoring `WHERE` *(Ans: **A** — A stale `version` causes 0 rows to match.)*
* **SQL-A13 (Sec 10):** For `WHERE org_id = 3 AND created_at >= '2026-01-01'`, which composite index is best? — (A) (created_at, org_id) | (B) (org_id, created_at) | (C) (created_at) | (D) (id) *(Ans: **B** — Equality columns (`org_id`) precede range columns (`created_at`).)*
* **SQL-A14 (Sec 10):** Which predicate is sargable on an indexed `price` column? — (A) WHERE price \* 2 > 100 | (B) WHERE price > 50 | (C) WHERE CAST(price AS TEXT) LIKE '5%' | (D) WHERE ABS(price) > 50 *(Ans: **B** — Keeping `price` bare allows direct B-tree index seeking.)*
* **SQL-A15 (Sec 10):** What is the primary defense against SQL Injection? — (A) Parameterized queries (`?` / `$1`) separating SQL syntax from data | (B) Removing spaces from strings | (C) Using `SELECT *` | (D) Adding more indexes *(Ans: **A** — Parameterized queries ensure user input is never parsed as SQL syntax.)*

## Advanced Capstone — E-Commerce Analytics & Query Optimization Engine

*Unlocks: SQL & Database Management — Advanced Certification · Est. Time: 130 mins*

Engineer a production-grade e-commerce analytics and indexing suite in SQLite WASM featuring recursive date spines, window-based cohort retention and rolling 7-day KPIs, Gaps-and-Islands streak detection, composite/covering/partial indexes verified via `EXPLAIN QUERY PLAN`, and automated price-audit triggers.

**Project Files & Architecture:**

* 01_normalized_schema.sql — 3NF/BCNF schema with generated columns, partial unique indexes, and composite covering indexes.
* 02_audit_triggers_and_views.sql — Price-change audit triggers and least-privilege tenant/public views.
* 03_window_analytics.sql — Top-N products per category, MoM LAG growth, 7-day rolling revenue, NTILE(4) RFM tiers, and Gaps-and-Islands streaks.
* 04_explain_tuning_report.sql — Before/after EXPLAIN QUERY PLAN proofs converting table SCANs to COVERING INDEX SEARCHes.

**Core Requirements:**

* Eliminate all `SCAN` operations on hot queries using composite, covering, and partial indexes verified by `EXPLAIN QUERY PLAN`.
* Use `WITH RECURSIVE` to build a zero-gap daily calendar spine joined to sales.
* Deliver 5 analytical window queries (`DENSE_RANK`, `LAG`, `ROWS BETWEEN`, `NTILE`, Gaps-and-Islands).
* Attach `AFTER UPDATE` audit triggers and PII-free least-privilege views.

| Grading Criterion | Weight |
| :--- | :---: |
| 3NF/BCNF Schema, Generated Columns & Least-Privilege Views | 20% |
| CTEs, Recursive Date Spine & Window Function Analytics Accuracy | 30% |
| Composite, Covering, Partial & Expression Index Tuning (`EXPLAIN QUERY PLAN`) | 30% |
| Audit Triggers, Sargable Predicates & Security Hygiene | 20% |

## Complete Mastery Certification Capstones (Full Track: Sections 1–10)

### Mastery Project 1 — Atomic Banking & Double-Entry Ledger System

*Unlocks: SQL & Database Management — Complete Mastery Certification (Basic + Advanced) · Est. Time: 150 mins*

Build an immutable double-entry banking database enforcing zero-sum transfers, `CHECK (balance_cents >= 0)`, `BEGIN IMMEDIATE` serialization, `SAVEPOINT` fee rollbacks, optimistic locking (`version`), idempotency keys, and running passbook balance queries.

* Store all amounts in exact integer minor units (`INTEGER`) with double-entry ledger rows.
* Guard transfers with `BEGIN IMMEDIATE`, `idempotency_key PRIMARY KEY`, and optimistic `version` checks.
* Compute per-account running balances via `SUM(delta) OVER (PARTITION BY acct_id ORDER BY tx_id ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW)`.
* Prove ledger invariants (sum of debits == sum of credits) with automated verification queries.

### Mastery Project 2 — Hospital & Pharmacy Management Database (3NF/BCNF + Migrations)

*Unlocks: SQL & Database Management — Complete Mastery Certification (Basic + Advanced) · Est. Time: 150 mins*

Architect a normalized 8-table clinical database (`departments`, `doctors`, `patients`, `appointments`, `medications`, `prescriptions`, `audit_log`, `schema_migrations`) with strict foreign keys, Expand-Backfill-Contract migrations, and clinical reporting queries.

* Prove 3NF/BCNF compliance across all 8 tables with zero update/insert/delete anomalies.
* Execute a versioned Expand-Backfill-Contract migration recorded in `schema_migrations`.
* Protect patient PII behind least-privilege views and log all prescription edits via `AFTER UPDATE` triggers.
* Build fan-out-safe doctor utilization and medication inventory reports.

### Mastery Project 3 — High-Throughput E-Commerce Analytics Warehouse & Tuning Suite

*Unlocks: SQL & Database Management — Complete Mastery Certification (Basic + Advanced) · Est. Time: 150 mins*

Design a hybrid OLTP-to-OLAP pipeline in SQLite combining normalized operational tables, idempotent daily summary rollups, Star Schema analytics, recursive cohort spines, and a benchmarked `EXPLAIN QUERY PLAN` index optimization suite.

* Build idempotent `ON CONFLICT DO UPDATE` daily summary rollups feeding a Star Schema.
* Implement cohort retention, 7-day rolling revenue, and Top-3 category leaderboards using window functions.
* Achieve 100% `SEARCH` / `COVERING INDEX` plans on all target queries verified by `EXPLAIN QUERY PLAN` + `ANALYZE`.
* Ensure every query is strictly sargable and parameterized-ready.

## Plain-Language Glossary (Sections 6–10)

| Term | Definition | First Seen |
| :--- | :--- | :---: |
| **1NF (First Normal Form)** | Atomic single values per cell, a primary key, and zero repeating column groups. | `SQL-8.2` |
| **2NF (Second Normal Form)** | 1NF plus zero partial dependencies on a subset of a composite primary key. | `SQL-8.2` |
| **ACID** | Atomicity, Consistency, Isolation, Durability — the four foundational reliability guarantees of relational transactions. | `SQL-9.1` |
| **Anchor Member** | The base-case `SELECT` in a recursive CTE that seeds the initial working set. | `SQL-6.4` |
| **Anti-Join** | Filtering rows in Table A that have zero matches in Table B (`NOT EXISTS` or `LEFT JOIN ... IS NULL`). | `SQL-6.6` |
| **B-Tree Index** | A balanced sorted tree data structure enabling $O(\log N)$ equality and range lookups. | `SQL-10.1` |
| **BCNF** | Boyce-Codd Normal Form — requires that the left-hand side of every non-trivial functional dependency is a superkey. | `SQL-8.3` |
| **BEGIN IMMEDIATE** | Starts a SQLite write transaction by acquiring the write lock immediately, preventing lock-upgrade `SQLITE_BUSY` errors. | `SQL-9.5` |
| **Cardinality** | The numerical relationship between rows of two tables: 1:1, 1:N, or M:N. | `SQL-8.4` |
| **Chained CTEs** | Multiple comma-separated CTEs under one `WITH` where later CTEs query earlier ones. | `SQL-6.3` |
| **Correlated Subquery** | An inner query that references columns from the outer query and depends on the current outer row. | `SQL-6.2` |
| **Covering Index** | An index containing all columns referenced by a query so the engine never needs a table lookup. | `SQL-10.2` |
| **CTE (Common Table Expression)** | A named temporary query defined via `WITH` that simplifies complex multi-step SQL. | `SQL-6.3` |
| **Derived Table** | An inline subquery placed in the `FROM` clause and given an alias. | `SQL-6.1` |
| **Dirty Read** | Reading uncommitted changes from another concurrent transaction that may subsequently roll back. | `SQL-9.3` |
| **Event Deduplication** | Keeping only `ROW_NUMBER() = 1` per natural key ordered by latest timestamp. | `SQL-7.6` |
| **Expand-Contract Pattern** | A 3-phase zero-downtime migration strategy: add new structure, backfill & switch traffic, then remove old structure. | `SQL-8.6` |
| **EXPLAIN QUERY PLAN** | SQLite diagnostic command showing whether a query uses a table `SCAN`, index `SEARCH`, or temp B-tree sort. | `SQL-10.3` |
| **Expression Index** | An index built on a computed expression such as `LOWER(email)` so queries matching that exact expression can seek the index. | `SQL-10.4` |
| **Full Table Scan** | Reading every single row in a table sequentially ($O(N)$) when no usable index exists. | `SQL-10.1` |
| **Functional Dependency (X -> Y)** | For every valid state of a table, two rows with the same `X` value must have the same `Y` value. | `SQL-8.1` |
| **Gaps and Islands** | A classic analytical SQL pattern for grouping consecutive sequences ('islands') separated by missing values ('gaps'). | `SQL-7.6` |
| **Generated Column** | A column whose value is automatically computed by an SQL expression (`GENERATED ALWAYS AS (...) VIRTUAL` or `STORED`). | `SQL-10.6` |
| **Idempotency Key** | A unique request identifier stored in the database so duplicate retries of a payment/transfer execute at most once. | `SQL-9.6` |
| **Junction (Bridge) Table** | An associative table resolving a Many-to-Many (M:N) relationship into two 1:N links. | `SQL-8.4` |
| **LAG()** | Reads a column value from a preceding row in the same ordered window partition. | `SQL-7.3` |
| **LEAD()** | Reads a column value from a following row in the same ordered window partition. | `SQL-7.3` |
| **Leftmost Prefix Rule** | A composite index `(a, b, c)` accelerates prefixes `(a)`, `(a, b)`, and `(a, b, c)`, but not `(b)` or `(c)` alone. | `SQL-10.2` |
| **Lost Update** | Two concurrent transactions read the same value, compute new values independently, and the second write silently overwrites the first. | `SQL-9.3` |
| **Materialized View** | A precomputed cached snapshot of a query (supported in PostgreSQL/Oracle; emulated via summary tables in SQLite). | `SQL-6.5` |
| **Moving Average** | A rolling mean over the last `N` rows (`ROWS BETWEEN N-1 PRECEDING AND CURRENT ROW`) used to smooth noisy time series. | `SQL-7.4` |
| **MVCC** | Multi-Version Concurrency Control — maintains versioned row snapshots so concurrent readers and writers don't block each other. | `SQL-9.4` |
| **NTILE(k)** | Divides an ordered partition into `k` approximately equal-sized buckets numbered `1` through `k`. | `SQL-7.5` |
| **OLD / NEW References** | Special row qualifiers inside triggers giving access to pre-change (`OLD`) and post-change (`NEW`) column values. | `SQL-10.5` |
| **OLTP vs OLAP** | OLTP handles high-concurrency transactional writes (3NF); OLAP handles large analytical read aggregations (Star Schema). | `SQL-8.5` |
| **Optimistic Locking** | Concurrency control using a `version` column in `WHERE id = ? AND version = ?` to detect stale writes without holding long locks. | `SQL-9.6` |
| **Parameterized Query** | A prepared SQL statement using placeholders (`?` or `:name`) that strictly separates SQL code from user data. | `SQL-10.7` |
| **Partial Index** | An index restricted by a `WHERE` clause to a subset of rows, reducing size and enabling conditional uniqueness. | `SQL-10.4` |
| **PARTITION BY** | Splits the result set into independent buckets for window calculations, resetting on each partition boundary. | `SQL-7.1` |
| **PERCENT_RANK()** | Relative percentile standing of a row from `0.0` (lowest/first) to `1.0` (highest/last). | `SQL-7.5` |
| **Phantom Read** | A range query executed twice in the same transaction sees new rows inserted by another committed transaction. | `SQL-9.3` |
| **RANK() vs DENSE_RANK()** | Both assign equal ranks to ties, but `RANK()` leaves gaps (`1,1,3`) while `DENSE_RANK()` has no gaps (`1,1,2`). | `SQL-7.2` |
| **Recursive Member** | The second `SELECT` referencing the CTE itself to generate each successive level until empty. | `SQL-6.4` |
| **RELEASE SAVEPOINT** | Removes a savepoint and merges its changes into the enclosing transaction. | `SQL-9.2` |
| **ROLLBACK** | Undoes every uncommitted change since `BEGIN TRANSACTION`, restoring the database to its prior consistent state. | `SQL-9.1` |
| **ROW_NUMBER()** | Assigns a unique sequential integer `1, 2, 3...` within each partition, even on ties. | `SQL-7.2` |
| **Sargable Predicate** | A `WHERE` condition written so the query planner can directly seek a B-tree index (bare column on left side). | `SQL-10.3` |
| **SAVEPOINT** | A named nested checkpoint inside a transaction allowing partial rollback without aborting the entire transaction. | `SQL-9.2` |
| **Scalar Subquery** | A nested query that returns a single value (1 row, 1 column). | `SQL-6.1` |
| **Schema Migration** | A version-controlled, repeatable SQL script that transitions a database schema from version N to N+1. | `SQL-8.6` |
| **Semi-Join** | Filtering rows in Table A based on existence in Table B (`EXISTS`), returning at most 1 copy per row in A. | `SQL-6.6` |
| **Semi-Join (EXISTS)** | Checks whether at least one matching row exists in another table without multiplying outer rows. | `SQL-6.2` |
| **SERIALIZABLE** | The highest SQL isolation level, guaranteeing concurrent transactions produce the same result as some serial order. | `SQL-9.4` |
| **SQL Injection (SQLi)** | A critical vulnerability where untrusted user input alters the structure of an SQL query. | `SQL-10.7` |
| **Stored Procedure** | A named server-side routine in PostgreSQL/MySQL encapsulating multi-step SQL and control flow. | `SQL-10.6` |
| **Strategic Denormalization** | Intentionally storing redundant or precomputed data (e.g., `order_total` or daily rollup tables) to optimize read latency. | `SQL-8.5` |
| **Transitive Dependency** | An indirect dependency `PK -> A -> B` where a non-key column `B` depends on another non-key column `A`. | `SQL-8.3` |
| **Trigger** | A database-stored hook executed automatically before or after `INSERT`, `UPDATE`, or `DELETE` on a table. | `SQL-10.5` |
| **Update / Insert / Delete Anomalies** | Data corruption or operational blockers caused by storing redundant facts from multiple entities in one table. | `SQL-8.1` |
| **View** | A saved virtual table defined by a `SELECT` query that reads live data on demand. | `SQL-6.5` |
| **WAL (Write-Ahead Logging)** | SQLite journal mode that appends writes to a `-wal` file so readers and a writer operate concurrently. | `SQL-9.5` |
| **Window Frame** | The `ROWS BETWEEN start AND end` sub-clause specifying the exact slice of rows relative to `CURRENT ROW`. | `SQL-7.4` |
| **Window Function** | An analytical function (`SUM`, `AVG`, `ROW_NUMBER`, `LAG`) evaluated across a sliding or partitioned set of rows via `OVER(...)` without collapsing rows. | `SQL-7.1` |