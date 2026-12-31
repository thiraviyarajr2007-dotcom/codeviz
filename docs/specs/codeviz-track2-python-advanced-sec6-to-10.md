# Track 2: Python Programming (Fundamentals to Real-World Applications) — Advanced Certification Tier (Sections 6–10)

**Track ID:** `python` | **Sections Covered:** 6–10 (Advanced Certification Tier) | **Total Lessons:** 32 | **Estimated Time:** 12–14 hrs | **Sandbox:** Pyodide + Local Python 3

| Section | Title | Level & Difficulty | Lessons | Mini-Project |
| :---: | :--- | :--- | :---: | :--- |
| 6 | Object-Oriented Programming & `dataclasses` | Level 3 — Intermediate (Medium) | 7 | Bank Account & Portfolio Domain Engine (OOP + Dataclasses) |
| 7 | Iterators, Generators, Decorators, Context Managers & Regex | Level 3–4 — Intermediate to Advanced (Medium–Hard) | 6 | Streaming Log Pipeline with Custom Generators, Decorators & Regex Parser |
| 8 | Concurrency, AsyncIO & Virtual Environments | Level 4 — Advanced (Medium–Hard) | 6 | Async Multi-Source Job Fetcher & Rate-Limited Worker Pool |
| 9 | Data Science Stack: NumPy, Pandas & Matplotlib | Level 4 — Advanced (Medium–Hard) | 6 | E-Commerce Sales & Cohort Analytics Script |
| 10 | APIs, Web Scraping, Automation & Intro to ML | Level 5 — Mastery (Hard) | 7 | Automated Weather/REST API Aggregator & Rule-Based Classifier |

## Section 6: Object-Oriented Programming & `dataclasses`

*Advanced Certification Tier · Level 3 — Intermediate · Medium · \~125 mins*

### PY-6.1: Classes, Objects, `__init__` & Instance vs. Class Attributes

**Difficulty:** Easy–Medium | **Duration:** 17 min | **Objective:** Define Python classes with `__init__`, distinguish per-instance attributes from shared class attributes, and trace `self`.

**Why It Matters:** A class is an architectural blueprint for a house; each object (`instance`) is an actual house built from that blueprint with its own paint color (instance attribute), while the neighborhood zoning rule is a shared class attribute. *Real-world use:* Modeling users, bank accounts, HTTP requests, game entities, and ML pipelines cleanly bundles state with behavior.

**Core Concept:** `class Name:` defines a new type. `__init__(self, ...)` initializes each newly created instance; `self` is the explicit reference to the current instance. Attributes assigned to `self.x` live in that instance's `__dict__`. Attributes defined directly in the class body are **class attributes** shared by all instances—never put a mutable list on the class body if each instance needs its own copy!

**Visual Trace Spec (`object-instance-memory`):**

* Step 1 — **Class Object `User`**: Holds shared `role = 'member'` and methods.
* Step 2 — **Instantiate `u1 = User('Asha')`**: Allocates instance dict `{'name': 'Asha'}` pointing to `User`.
* Step 3 — **Attribute Lookup `u1.role`**: Not in `u1.__dict__` -> falls back to `User.role` (`'member'`).

**Syntax & Code Example:**

```python
class Course:
    platform = "CodeViz"

    def __init__(self, title: str, lessons: int) -> None:
        self.title = title
        self.lessons = lessons

    def summary(self) -> str:
        return f"{self.platform}: {self.title} ({self.lessons} lessons)"

c = Course("Python", 64)
print(c.summary())
```

* Line 2: Shared class attribute `platform`.
* Line 4: `__init__` binds `title` and `lessons` onto `self`.
* Line 8: Instance method accesses both class attribute (`self.platform`) and instance attributes.

**Common Mistake — Defining a mutable list as a class attribute shared by all instances:** Class attributes are created once when the class is defined, so mutating `self.items` mutates the single shared list.

```python
# Avoid:
class Bag:
    items = []  # Shared across ALL Bag instances!
b1, b2 = Bag(), Bag()
b1.items.append("pen")
print(b2.items)  # ['pen']!
# Use:
class Bag:
    def __init__(self) -> None:
        self.items: list[str] = []
```

**Quick Check (Active Recall):**

1. In `c = Course('Python', 64); c.summary()`, what is passed as `self`? — (A) The class `Course` | (B) The instance `c` | (C) `None` | (D) The string `'Python'`\
   *Answer:* **B** — Python automatically binds the receiver instance `c` as the first argument (`self`).
2. Where should a per-instance mutable list like `self.scores = []` be initialized? — (A) Directly in the class body | (B) Inside `__init__` on `self` | (C) As a global variable | (D) In `__str__`\
   *Answer:* **B** — Initializing `self.scores = []` in `__init__` allocates a fresh list for every instance.

**Graduated Coding Practice:**

* **\[Easy\] Book Class with Description:** Define `Book(title, author)` with method `label()` returning `'<title> by <author>'`. Read title and author on two lines and print `Book(title, author).label()`. *(Input: Two lines: `title`, `author`. Output: `<title> by <author>`. Constraints: Use a class with `__init__` and `label()`.)*
  * Sample 1: Input `Clean Code / Robert Martin` -> Output `Clean Code by Robert Martin`
  * Sample 2: Input `Fluent Python / Luciano Ramalho` -> Output `Fluent Python by Luciano Ramalho`
  * *Hints:* Store `self.title = title` and `self.author = author`.

  ```python
  
  ```

class Book: def **init**(self, title: str, author: str) -> None: self.title = title self.author = author def label(self) -> str: return f"{self.title} by {self.author}"

t = input().strip() a = input().strip() print(Book(t, a).label())

````
- **[Medium] Instance Counter Class Attribute:** Create `Student(name)` with a class attribute `total_count = 0` incremented in `__init__`, assigning each student a 1-based `self.sid`. Read `n` names and print `<sid>:<name>` per line, then `Total: <total_count>`. *(Input: Line 1: `n`; next `n` lines: names. Output: `n` student lines plus total line. Constraints: 1 <= n <= 50.)*
- Sample 1: Input `2 / Asha / Dev` -> Output `1:Asha / 2:Dev / Total: 2`
- Sample 2: Input `1 / Raj` -> Output `1:Raj / Total: 1`
- *Hints:* Update via `Student.total_count += 1` and assign `self.sid = Student.total_count`.
```python
class Student:
  total_count = 0
  def __init__(self, name: str) -> None:
      Student.total_count += 1
      self.sid = Student.total_count
      self.name = name

n = int(input())
students = [Student(input().strip()) for _ in range(n)]
for s in students:
  print(f"{s.sid}:{s.name}")
print(f"Total: {Student.total_count}")
````

* **\[Hard\] Shopping Cart Class:** Implement `Cart` with `add(item, price)` and `total()`. Read `n` lines of `<item> <price>`, add them to a `Cart`, and print `<count> <total:.2f>`. *(Input: Line 1: `n`; next `n` lines: `item price`. Output: `count total`. Constraints: 0 <= n <= 100.)*
  * Sample 1: Input `2 / pen 12.5 / book 87.5` -> Output `2 100.00`
  * Sample 2: Input `0` -> Output `0 0.00`
  * *Hints:* Store `self.items = []` in `__init__` as `(name, price)` tuples.

  ```python
  
  ```

class Cart: def **init**(self) -> None: self.items: list\[tuple\[str, float\]\] = \[\] def add(self, name: str, price: float) -> None: self.items.append((name, price)) def total(self) -> float: return sum(p for \_, p in self.items)

cart = Cart() n = int(input()) for \_ in range(n): name, p = input().split() cart.add(name, float(p)) print(f"{len(cart.items)} {cart.total():.2f}")

````
**Debugging Drill (Spot & Fix the Bug):** Why does `Dog('Rex').bark()` raise `TypeError: Dog.bark() takes 0 positional arguments but 1 was given`?
```python
class Dog:
  def __init__(self, name):
      self.name = name
  def bark():
      return "Woof!"
````

*Fix & Explanation:* Instance methods always receive the instance as the first argument (`self`); omitting `self` causes a `TypeError`.

### PY-6.2: Encapsulation, `@property` & Validated Setters

**Difficulty:** Medium | **Duration:** 17 min | **Objective:** Protect object invariants cleanly using `_private` conventions, `@property` getters, and `@x.setter` validators.

**Why It Matters:** `@property` is a smart thermostat dial: callers still read and write `room.temp = 22` naturally, while behind the scenes your setter rejects `-500` degrees before anything breaks. *Real-world use:* Computed attributes (like `rect.area`), read-only fields, and validated domain attributes (temperature, price, email) use `@property` instead of Java-style `getX()`/`setX()` boilerplate.

**Core Concept:** Python uses a single leading underscore (`_balance`) by convention to signal 'internal attribute' (and double underscore `__x` for name mangling). `@property` turns a method into a read-only attribute; pairing it with `@prop.setter` intercepts assignments to validate invariants transparently without changing caller syntax.

**Visual Trace Spec (`property-gatekeeper`):**

* Step 1 — **Assign `acc.balance = -50`**: Python invokes `@balance.setter`.
* Step 2 — **Validate `val < 0`**: Raises `ValueError('Negative balance')`; `_balance` stays intact.
* Step 3 — **Read `acc.balance`**: Invokes `@property` getter -> returns `_balance`.

**Syntax & Code Example:**

```python
class Temperature:
    def __init__(self, celsius: float) -> None:
        self.celsius = celsius  # Routes through setter!

    @property
    def celsius(self) -> float:
        return self._celsius

    @celsius.setter
    def celsius(self, value: float) -> None:
        if value < -273.15:
            raise ValueError("Below absolute zero")
        self._celsius = value

    @property
    def fahrenheit(self) -> float:
        return self._celsius * 9 / 5 + 32

t = Temperature(25)
print(t.celsius, t.fahrenheit)
```

* Line 3: Assigning `self.celsius` inside `__init__` runs validation immediately.
* Line 5: `@property` exposes `_celsius` as `.celsius`.
* Line 9: Setter blocks values below `-273.15`.
* Line 15: Computed read-only property `fahrenheit`.

**Common Mistake — Assigning `self.prop = value` inside `@prop.setter` causing infinite recursion:** Writing `self.price = val` inside the `price` setter invokes the setter recursively until `RecursionError`.

```python
# Avoid:
@price.setter
def price(self, val):
    self.price = val  # RecursionError! Calls setter forever
# Use:
@price.setter
def price(self, val):
    self._price = val  # Stores in backing field `_price`
```

**Quick Check (Active Recall):**

1. In the `Temperature` example, what happens if you execute `t.fahrenheit = 100`? — (A) Updates `_celsius` automatically | (B) Raises `AttributeError` because `fahrenheit` has no setter | (C) Creates a new global variable | (D) Silently ignored\
   *Answer:* **B** — A `@property` without a matching `@fahrenheit.setter` is read-only and raises `AttributeError` on assignment.
2. Why did `__init__` write `self.celsius = celsius` instead of `self._celsius = celsius`? — (A) It's faster | (B) So initial values also go through the setter's validation | (C) `_celsius` is illegal in `__init__` | (D) To make it global\
   *Answer:* **B** — Routing `__init__` through `self.celsius` guarantees invalid objects can never be constructed.

**Graduated Coding Practice:**

* **\[Easy\] Circle with Computed Area Property:** Write `Circle(radius)` with a `@property` `area` returning `math.pi * r * r` and a setter rejecting `radius <= 0` with `ValueError`. Read a float `r` and print `area` to 2 decimals or `INVALID`. *(Input: One float `r`. Output: Area to 2 decimals or `INVALID`. Constraints: Use `@property`.)*
  * Sample 1: Input `2` -> Output `12.57`
  * Sample 2: Input `-3` -> Output `INVALID`
  * *Hints:* Store `self._radius` in setter after checking `val <= 0`.

  ```python
  
  ```

import math

class Circle: def **init**(self, radius: float) -> None: self.radius = radius @property def radius(self) -> float: return self.\_radius @radius.setter def radius(self, val: float) -> None: if val <= 0: raise ValueError("Radius must be positive") self.\_radius = val @property def area(self) -> float: return math.pi \* self.\_radius \*\* 2

try: c = Circle(float(input())) print(f"{c.area:.2f}") except ValueError: print("INVALID")

````
- **[Medium] Clamped Volume Control:** Create `Speaker(vol=50)` whose `volume` setter clamps any assigned integer into `[0, 100]` (without raising). Read `n` space-separated volume assignments, apply them in order, and print the final `volume`. *(Input: One line of integers. Output: Final clamped volume. Constraints: 1 <= count <= 100.)*
- Sample 1: Input `20 150 -10 85` -> Output `85`
- Sample 2: Input `200` -> Output `100`
- *Hints:* `self._volume = max(0, min(100, val))`.
```python
class Speaker:
  def __init__(self, vol: int = 50) -> None:
      self.volume = vol
  @property
  def volume(self) -> int:
      return self._volume
  @volume.setter
  def volume(self, val: int) -> None:
      self._volume = max(0, min(100, val))

s = Speaker()
for v in map(int, input().split()):
  s.volume = v
print(s.volume)
````

* **\[Hard\] Read-Only Audit Bank Account:** Create `Account(owner, balance)` with read-only `@property balance`, `deposit(amt)`, and `withdraw(amt)` (rejecting `amt <= 0` or overdraft with `ValueError`). Process `n` commands (`dep <x>`, `wd <x>`) skipping invalid ones, and print final `<owner>: <balance>`. *(Input: Line 1: `owner balance`; Line 2: `n`; next `n` lines: commands. Output: `<owner>: <balance>`. Constraints: Never mutate `_balance` externally.)*
  * Sample 1: Input `Asha 100 / 3 / dep 50 / wd 200 / wd 30` -> Output `Asha: 120`
  * Sample 2: Input `Raj 0 / 1 / dep -5` -> Output `Raj: 0`
  * *Hints:* Expose `balance` via `@property` only (no setter).

  ```python
  
  ```

class Account: def **init**(self, owner: str, balance: int) -> None: self.owner = owner self.\_balance = balance @property def balance(self) -> int: return self.\_balance def deposit(self, amt: int) -> None: if amt <= 0: raise ValueError("Bad deposit") self.\_balance += amt def withdraw(self, amt: int) -> None: if amt <= 0 or amt > self.\_balance: raise ValueError("Bad withdraw") self.\_balance -= amt

owner, bal = input().split() acc = Account(owner, int(bal)) for \_ in range(int(input())): cmd, amt = input().split() try: if cmd == "dep": acc.deposit(int(amt)) elif cmd == "wd": acc.withdraw(int(amt)) except ValueError: pass print(f"{acc.owner}: {acc.balance}")

````
**Debugging Drill (Spot & Fix the Bug):** Instantiating `Item(10)` triggers `RecursionError: maximum recursion depth exceeded`.
```python
class Item:
  def __init__(self, price):
      self.price = price
  @property
  def price(self):
      return self.price
  @price.setter
  def price(self, v):
      self.price = v
````

*Fix & Explanation:* Both getter and setter referenced `self.price` instead of the backing attribute `self._price`, causing infinite recursion.

### PY-6.3: Inheritance, `super()`, Method Overriding & MRO

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Extend parent classes cleanly using `super()`, override methods safely, and inspect Method Resolution Order (`__mro__`).

**Why It Matters:** Inheritance is specialization: a `SavingsAccount` *is-a* `BankAccount` that reuses deposit/withdraw logic via `super()` while adding interest calculation. *Real-world use:* Custom exceptions, Django/FastAPI models, UI widgets, and test cases (`unittest.TestCase`) all build on inheritance.

**Core Concept:** `class Child(Parent):` inherits all attributes and methods from `Parent`. Override a method by redefining it in `Child`, and call `super().method(...)` to delegate to the next class in the **Method Resolution Order (MRO)** computed by C3 linearization (`Child.__mro__`). Always use `isinstance(obj, Parent)` rather than `type(obj) == Parent` so subclasses work seamlessly.

**Visual Trace Spec (`mro-inheritance-tree`):**

* Step 1 — **Call `Manager('Asha', 100, 20).pay()`**: Finds `Manager.pay` first in MRO.
* Step 2 — **Invoke `super().pay()`**: Delegates to `Employee.pay` -> returns `100`.
* Step 3 — **Add Bonus**: `Manager.pay` adds `20` -> returns `120`.

**Syntax & Code Example:**

```python
class Employee:
    def __init__(self, name: str, base: int) -> None:
        self.name = name
        self.base = base
    def pay(self) -> int:
        return self.base

class Manager(Employee):
    def __init__(self, name: str, base: int, bonus: int) -> None:
        super().__init__(name, base)
        self.bonus = bonus
    def pay(self) -> int:
        return super().pay() + self.bonus

m = Manager("Asha", 100, 25)
print(m.pay(), isinstance(m, Employee))
```

* Line 10: `super().__init__(name, base)` initializes parent fields cleanly.
* Line 13: Extends parent's `pay()` by adding `self.bonus`.
* Line 16: Prints `125 True`.

**Common Mistake — Forgetting to call `super().__init__()` when overriding `__init__`:** Python does NOT automatically invoke the parent's `__init__` when a subclass defines its own `__init__`.

```python
# Avoid:
class Manager(Employee):
    def __init__(self, name, base, bonus):
        self.bonus = bonus  # AttributeError later when accessing self.base!
# Use:
class Manager(Employee):
    def __init__(self, name, base, bonus):
        super().__init__(name, base)
        self.bonus = bonus
```

**Quick Check (Active Recall):**

1. If `class B(A): pass` and `b = B()`, what do `isinstance(b, A)` and `type(b) is A` return? — (A) True and True | (B) True and False | (C) False and True | (D) False and False\
   *Answer:* **B** — `isinstance` respects inheritance (`True`), while `type(b) is A` checks exact type equality (`False`).
2. How can you inspect the exact method lookup order of class `C`? — (A) `C.__mro__` or `C.mro()` | (B) `C.parents()` | (C) `dir(C)` | (D) `super(C)`\
   *Answer:* **A** — `C.__mro__` returns the tuple of classes in C3 resolution order.

**Graduated Coding Practice:**

* **\[Easy\] Vehicle & ElectricCar Override:** Create `Vehicle(brand)` with `info()` returning `'<brand> Vehicle'`, and subclass `ElectricCar(brand, kwh)` overriding `info()` via `super()` to return `'<brand> Vehicle (<kwh> kWh)'`. Read `brand kwh` and print `info()`. *(Input: One line `brand kwh`. Output: Formatted info string. Constraints: Call `super().__init__` and `super().info()`.)*
  * Sample 1: Input `Tata 40` -> Output `Tata Vehicle (40 kWh)`
  * Sample 2: Input `Tesla 75` -> Output `Tesla Vehicle (75 kWh)`
  * *Hints:* `return f"{super().info()} ({self.kwh} kWh)"`.

  ```python
  
  ```

class Vehicle: def **init**(self, brand: str) -> None: self.brand = brand def info(self) -> str: return f"{self.brand} Vehicle"

class ElectricCar(Vehicle): def **init**(self, brand: str, kwh: int) -> None: super().**init**(brand) self.kwh = kwh def info(self) -> str: return f"{super().info()} ({self.kwh} kWh)"

b, k = input().split() print(ElectricCar(b, int(k)).info())

````
- **[Medium] Payroll Polymorphic Sum:** Given `Employee(base)` (`pay() -> base`) and `Contractor(hours, rate)` inheriting `Employee` (`pay() -> hours * rate`), read `n` lines (`emp <base>` or `con <hours> <rate>`) and print total payroll. *(Input: Line 1: `n`; next `n` lines: staff specs. Output: Integer total payroll. Constraints: 1 <= n <= 100.)*
- Sample 1: Input `2 / emp 5000 / con 10 200` -> Output `7000`
- Sample 2: Input `1 / con 5 100` -> Output `500`
- *Hints:* Call `super().__init__(0)` and store `self.hours`, `self.rate`.
```python
class Employee:
  def __init__(self, base: int) -> None:
      self.base = base
  def pay(self) -> int:
      return self.base

class Contractor(Employee):
  def __init__(self, hours: int, rate: int) -> None:
      super().__init__(0)
      self.hours = hours
      self.rate = rate
  def pay(self) -> int:
      return self.hours * self.rate

staff = []
for _ in range(int(input())):
  p = input().split()
  if p[0] == "emp":
      staff.append(Employee(int(p[1])))
  else:
      staff.append(Contractor(int(p[1]), int(p[2])))
print(sum(s.pay() for s in staff))
````

* **\[Hard\] Diamond MRO Tracer:** Given diamond hierarchy `A`, `B(A)`, `C(A)`, `D(B, C)` where each class's `trace()` returns `[ClassName] + super().trace()` (with `A.trace()` returning `['A']`), print `' -> '.join(D().trace())`. *(Input: No input. Output: `D -> B -> C -> A`. Constraints: Use cooperative `super().trace()`.)*
  * Sample 1: Input `(none)` -> Output `D -> B -> C -> A`
  * Sample 2: Input `(no stdin)` -> Output `D -> B -> C -> A`
  * *Hints:* Each subclass returns `["X"] + super().trace()`.

  ```python
  
  ```

class A: def trace(self) -> list\[str\]: return \["A"\]

class B(A): def trace(self) -> list\[str\]: return \["B"\] + super().trace()

class C(A): def trace(self) -> list\[str\]: return \["C"\] + super().trace()

class D(B, C): def trace(self) -> list\[str\]: return \["D"\] + super().trace()

print(" -> ".join(D().trace()))

````
**Debugging Drill (Spot & Fix the Bug):** Creating `Admin('Raj', 3)` crashes when accessing `.name`!
```python
class User:
  def __init__(self, name):
      self.name = name
class Admin(User):
  def __init__(self, name, level):
      self.level = level
print(Admin("Raj", 3).name)
````

*Fix & Explanation:* `Admin.__init__` overrode `User.__init__` without calling `super().__init__(name)`, so `self.name` was never set.

### PY-6.4: Polymorphism, Duck Typing & Abstract Base Classes (`abc.ABC`)

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Write extensible polymorphic code using Python duck typing and enforce explicit interfaces with `abc.ABC` and `@abstractmethod`.

**Why It Matters:** Duck typing says: 'If it walks like a duck and quacks like a duck, I can call `.quack()` without checking its passport.' An Abstract Base Class (`ABC`) is a formal contract ensuring every plugin implements `.pay()` before it can even be instantiated. *Real-world use:* Payment gateways (Stripe, UPI, Card), storage backends (Local, S3), and ML estimators all rely on polymorphic interfaces.

**Core Concept:** In Python, any two unrelated classes implementing the same method name work seamlessly in polymorphic code (duck typing). When building frameworks or plugin systems where forgetting a required method should fail immediately at instantiation, inherit from `abc.ABC` and decorate required methods with `@abstractmethod`. Instantiating an incomplete subclass raises `TypeError`.

**Visual Trace Spec (`interface-contract`):**

* Step 1 — **Define `class Shape(ABC)`**: `@abstractmethod def area(self) -> float`.
* Step 2 — **Try `Shape()`**: Blocked! Raises `TypeError: Can't instantiate abstract class`.
* Step 3 — **Instantiate `Rect(3, 4)`**: Implements `area()` -> valid concrete instance.

**Syntax & Code Example:**

```python
from abc import ABC, abstractmethod

class Notifier(ABC):
    @abstractmethod
    def send(self, msg: str) -> str:
        pass

class EmailNotifier(Notifier):
    def send(self, msg: str) -> str:
        return f"EMAIL:{msg}"

class SmsNotifier(Notifier):
    def send(self, msg: str) -> str:
        return f"SMS:{msg}"

for ch in [EmailNotifier(), SmsNotifier()]:
    print(ch.send("OTP 4821"))
```

* Line 3: `Notifier(ABC)` declares an abstract contract.
* Line 4: `@abstractmethod` forces every subclass to implement `send()`.
* Line 16: Polymorphic loop invokes `.send()` uniformly across different notifier implementations.

**Common Mistake — Trying to instantiate an abstract base class directly:** Abstract classes define contracts only; they cannot be instantiated until all `@abstractmethod`s are implemented.

```python
# Avoid:
n = Notifier()  # TypeError: Can't instantiate abstract class Notifier
# Use:
n = EmailNotifier()  # Instantiate a concrete subclass
```

**Quick Check (Active Recall):**

1. What happens if `class PushNotifier(Notifier): pass` omits `send()` and you call `PushNotifier()`? — (A) Calls `Notifier.send` returning `None` | (B) Raises `TypeError` at instantiation | (C) Raises `SyntaxError` | (D) Works normally\
   *Answer:* **B** — Python blocks instantiating any `ABC` subclass that has not implemented every `@abstractmethod`.
2. What is duck typing in Python? — (A) Requiring all classes to inherit from `Duck` | (B) Calling methods on any object that supports them regardless of inheritance | (C) Using `isinstance` everywhere | (D) Disabling type hints\
   *Answer:* **B** — Duck typing focuses on behavior (what methods an object provides) rather than explicit class lineage.

**Graduated Coding Practice:**

* **\[Easy\] Abstract `Shape` Area Calculator:** Define `Shape(ABC)` with `@abstractmethod def area(self) -> float`, plus `Square(s)` and `Rect(w, h)`. Read `sq <s>` or `rect <w> <h>` and print the area to 2 decimals. *(Input: One line shape spec. Output: Area formatted to 2 decimals. Constraints: Inherit from `Shape(ABC)`.)*
  * Sample 1: Input `sq 4` -> Output `16.00`
  * Sample 2: Input `rect 3 5` -> Output `15.00`
  * *Hints:* Implement `area()` in both `Square` and `Rect`.

  ```python
  
  ```

from abc import ABC, abstractmethod

class Shape(ABC): @abstractmethod def area(self) -> float: pass

class Square(Shape): def **init**(self, s: float) -> None: self.s = s def area(self) -> float: return self.s \* self.s

class Rect(Shape): def **init**(self, w: float, h: float) -> None: self.w = w self.h = h def area(self) -> float: return self.w \* self.h

p = input().split() sh: Shape = Square(float(p\[1\])) if p\[0\] == "sq" else Rect(float(p\[1\]), float(p\[2\])) print(f"{sh.area():.2f}")

````
- **[Medium] Duck-Typed Formatter Pipeline:** Write two unrelated classes `UpperFmt` and `BracketFmt` each implementing `format(text) -> str`, plus a function `apply_all(text, formatters)`. Read a string and apply `UpperFmt` then `BracketFmt` (`[TEXT]`). *(Input: One line string. Output: Formatted string. Constraints: No shared base class needed (duck typing).)*
- Sample 1: Input `hello` -> Output `[HELLO]`
- Sample 2: Input `codeviz` -> Output `[CODEVIZ]`
- *Hints:* Loop `for f in formatters: text = f.format(text)`.
```python
class UpperFmt:
  def format(self, text: str) -> str:
      return text.upper()

class BracketFmt:
  def format(self, text: str) -> str:
      return f"[{text}]"

def apply_all(text: str, formatters) -> str:
  for fmt in formatters:
      text = fmt.format(text)
  return text

print(apply_all(input().strip(), [UpperFmt(), BracketFmt()]))
````

* **\[Hard\] Payment Gateway Fee Engine (`ABC`):** Define `Payment(ABC)` with `@abstractmethod def fee(self, amt: float) -> float`. Implement `UPI` (`0%` fee), `Card` (`2%` fee), and `Crypto` (`1% + 5.0` flat). Read `n` lines of `<method> <amt>` and print total fees rounded to 2 decimals. *(Input: Line 1: `n`; next `n` lines: `method amt`. Output: Total fees to 2 decimals. Constraints: 1 <= n <= 100.)*
  * Sample 1: Input `3 / upi 500 / card 1000 / crypto 200` -> Output `27.00`
  * Sample 2: Input `1 / upi 999` -> Output `0.00`
  * *Hints:* Map `{"upi": UPI(), "card": Card(), "crypto": Crypto()}`.

  ```python
  
  ```

from abc import ABC, abstractmethod

class Payment(ABC): @abstractmethod def fee(self, amt: float) -> float: pass

class UPI(Payment): def fee(self, amt: float) -> float: return 0.0

class Card(Payment): def fee(self, amt: float) -> float: return amt \* 0.02

class Crypto(Payment): def fee(self, amt: float) -> float: return amt \* 0.01 + 5.0

gateways: dict\[str, Payment\] = {"upi": UPI(), "card": Card(), "crypto": Crypto()} total = 0.0 for \_ in range(int(input())): m, a = input().split() total += gateways\[m.lower()\].fee(float(a)) print(f"{total:.2f}")

````
**Debugging Drill (Spot & Fix the Bug):** Why does `Plugin()` NOT raise `TypeError` even though `run` is decorated with `@abstractmethod`?
```python
from abc import abstractmethod
class Plugin:
  @abstractmethod
  def run(self): pass
p = Plugin()
````

*Fix & Explanation:* `@abstractmethod` is only enforced when the class inherits from `abc.ABC` (or uses `metaclass=ABCMeta`).

### PY-6.5: Dunder (Magic) Methods: `__repr__`, `__eq__`, `__lt__`, `__len__`

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Integrate custom classes seamlessly with Python built-ins (`print`, `len`, `==`, `+`, `sorted`) via dunder methods.

**Why It Matters:** Dunder methods (`__double_underscore__`) are universal power plugs: implement `__len__` and `__add__`, and your custom class plugs straight into `len()`, `+`, and `sorted()` like a native Python type. *Real-world use:* Vectors, monetary amounts, custom containers, and Path objects (`Path('a') / 'b'` uses `__truediv__`!) all leverage Python's data model.

**Core Concept:** `__repr__` gives an unambiguous developer string (ideally valid Python like `Vector(2, 3)`); `__str__` gives a friendly display string for `print()`. `__eq__` defines `==` (return `NotImplemented` for unrelated types). `__lt__` enables `sorted()`. `__add__` defines `+`, and `__len__` defines `len(obj)`.

**Visual Trace Spec (`dunder-dispatch`):**

* Step 1 — **Expression `v1 + v2`**: Python calls `v1.__add__(v2)`.
* Step 2 — **Return New `Vector`**: Returns `Vector(v1.x + v2.x, v1.y + v2.y)` without mutating `v1`.
* Step 3 — **`print(v3)`**: Calls `v3.__repr__()` -> `'Vector(4, 6)'`.

**Syntax & Code Example:**

```python
class Vector:
    def __init__(self, x: int, y: int) -> None:
        self.x, self.y = x, y
    def __repr__(self) -> str:
        return f"Vector({self.x}, {self.y})"
    def __add__(self, other: "Vector") -> "Vector":
        return Vector(self.x + other.x, self.y + other.y)
    def __eq__(self, other: object) -> bool:
        if not isinstance(other, Vector):
            return NotImplemented
        return (self.x, self.y) == (other.x, other.y)

print(Vector(1, 2) + Vector(3, 4), Vector(1, 2) == Vector(1, 2))
```

* Line 4: `__repr__` produces clean debuggable representation.
* Line 6: `__add__` returns a new `Vector` so `+` is non-mutating.
* Line 8: `__eq__` compares coordinates safely and returns `NotImplemented` for non-Vectors.

**Common Mistake — Mutating `self` inside `__add__` instead of returning a new object:** `a + b` should never silently alter `a`; reserve in-place mutation for `__iadd__` (`+=`).

```python
# Avoid:
def __add__(self, other):
    self.x += other.x  # Corrupted left operand!
    return self
# Use:
def __add__(self, other):
    return Vector(self.x + other.x, self.y + other.y)
```

**Quick Check (Active Recall):**

1. Which dunder method does `len(my_obj)` invoke? — (A) `__size__` | (B) `__length__` | (C) `__len__` | (D) `__count__`\
   *Answer:* **C** — Python's built-in `len(x)` delegates directly to `x.__len__()`.
2. What does `print(obj)` call if a class defines `__repr__` but NOT `__str__`? — (A) Prints `<object at 0x...>` | (B) Falls back to `__repr__` | (C) Raises `AttributeError` | (D) Prints `None`\
   *Answer:* **B** — If `__str__` is missing, Python automatically falls back to `__repr__`.

**Graduated Coding Practice:**

* **\[Easy\] 2D Vector Addition & Display:** Implement `Vec2(x, y)` with `__add__` and `__repr__` (`Vec2(x, y)`). Read `x1 y1 x2 y2` and print `Vec2(x1, y1) + Vec2(x2, y2)`. *(Input: Four integers `x1 y1 x2 y2`. Output: `Vec2(<sum_x>, <sum_y>)`. Constraints: Do not mutate operands in `__add__`.)*
  * Sample 1: Input `1 2 3 4` -> Output `Vec2(4, 6)`
  * Sample 2: Input `-1 5 1 -5` -> Output `Vec2(0, 0)`
  * *Hints:* `return Vec2(self.x + other.x, self.y + other.y)`.

  ```python
  
  ```

class Vec2: def **init**(self, x: int, y: int) -> None: self.x, self.y = x, y def **add**(self, other: "Vec2") -> "Vec2": return Vec2(self.x + other.x, self.y + other.y) def **repr**(self) -> str: return f"Vec2({self.x}, {self.y})"

x1, y1, x2, y2 = map(int, input().split()) print(Vec2(x1, y1) + Vec2(x2, y2))

````
- **[Medium] Sortable `Version` Class (`__lt__` & `__eq__`):** Implement `Version(major, minor, patch)` with `__lt__`, `__eq__`, and `__str__` (`'M.m.p'`). Read space-separated version strings like `1.10.0 1.2.3 1.2.0` and print them sorted ascending. *(Input: One line of semantic version strings. Output: Sorted space-separated versions. Constraints: 1 <= count <= 50.)*
- Sample 1: Input `1.10.0 1.2.3 1.2.0` -> Output `1.2.0 1.2.3 1.10.0`
- Sample 2: Input `2.0.0 1.9.9` -> Output `1.9.9 2.0.0`
- *Hints:* Compare `(self.major, self.minor, self.patch) < (other.major, other.minor, other.patch)`.
```python
class Version:
  def __init__(self, major: int, minor: int, patch: int) -> None:
      self.parts = (major, minor, patch)
  def __lt__(self, other: "Version") -> bool:
      return self.parts < other.parts
  def __eq__(self, other: object) -> bool:
      return isinstance(other, Version) and self.parts == other.parts
  def __str__(self) -> str:
      return ".".join(map(str, self.parts))

vers = [Version(*map(int, tok.split('.'))) for tok in input().split()]
print(" ".join(str(v) for v in sorted(vers)))
````

* **\[Hard\] Custom `Playlist` Container (`__len__`, `__contains__`, `__getitem__`):** Implement `Playlist(songs)` supporting `len(pl)`, `'song' in pl`, and `pl[i]`. Read space-separated songs on line 1, query song on line 2, and index `idx` on line 3. Print `<len> <in_playlist> <song_at_idx>`. *(Input: Line 1: songs; Line 2: query; Line 3: index. Output: `<len> <True/False> <song>`. Constraints: 0 <= idx < len(songs).)*
  * Sample 1: Input `a b c / b / 2` -> Output `3 True c`
  * Sample 2: Input `x y / z / 0` -> Output `2 False x`
  * *Hints:* Delegate `__len__`, `__contains__`, and `__getitem__` to `self._songs`.

  ```python
  
  ```

class Playlist: def **init**(self, songs: list\[str\]) -> None: self.\_songs = list(songs) def **len**(self) -> int: return len(self.\_songs) def **contains**(self, item: str) -> bool: return item in self.\_songs def **getitem**(self, idx: int) -> str: return self.\_songs\[idx\]

pl = Playlist(input().split()) q = input().strip() idx = int(input()) print(len(pl), q in pl, pl\[idx\])

````
**Debugging Drill (Spot & Fix the Bug):** Why does `Point(1, 2) == Point(1, 2)` print `False` here?
```python
class Point:
  def __init__(self, x, y):
      self.x, self.y = x, y
print(Point(1, 2) == Point(1, 2))
````

*Fix & Explanation:* By default, `object.__eq__` compares object identity (`is`), not field values. Implement `__eq__` (or use `@dataclass`) for value equality.

### PY-6.6: `@dataclass`: Clean, Immutable & Ordered Data Models

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Eliminate boilerplate with `@dataclass`, `frozen=True`, `order=True`, `field(default_factory=...)`, and `__post_init__`.

**Why It Matters:** `@dataclass` is a boilerplate auto-generator: you declare your typed fields once, and Python automatically writes `__init__`, `__repr__`, `__eq__`, and optional ordering/immutability for you. *Real-world use:* Configuration objects, API DTOs, domain events, and structured records across modern Python codebases use `@dataclass`.

**Core Concept:** Decorating a class with `@dataclass` auto-generates `__init__`, `__repr__`, and `__eq__` from type-annotated fields. Pass `frozen=True` for immutable, hashable value objects; `order=True` for `<`/`<=`/`>` comparisons; `field(default_factory=list)` for safe mutable defaults; and `__post_init__` for custom validation right after initialization.

**Visual Trace Spec (`dataclass-codegen`):**

* Step 1 — **Read Annotations**: `name: str`, `price: float`, `tags: list[str] = field(default_factory=list)`.
* Step 2 — **Generate Methods**: Synthesizes `__init__`, `__repr__`, `__eq__`.
* Step 3 — **Run `__post_init__`**: Validates `price >= 0` immediately after `__init__`.

**Syntax & Code Example:**

```python
from dataclasses import dataclass, field

@dataclass(frozen=True, order=True)
class Task:
    priority: int
    title: str

@dataclass
class Project:
    name: str
    tasks: list[Task] = field(default_factory=list)

p = Project("CodeViz", [Task(2, "Docs"), Task(1, "Tests")])
print(sorted(p.tasks))
```

* Line 3: `frozen=True` makes `Task` immutable & hashable; `order=True` compares `(priority, title)`.
* Line 11: `default_factory=list` safely allocates a fresh list per `Project`.
* Line 14: `sorted(p.tasks)` orders by `priority` ascending automatically.

**Common Mistake — Using `tags: list[str] = []` directly inside a `@dataclass`:** `@dataclass` actively protects you from the mutable-default trap by raising `ValueError` unless you use `field(default_factory=list)`.

```python
# Avoid:
@dataclass
class Post:
    tags: list[str] = []  # ValueError: mutable default <class 'list'> is not allowed!
# Use:
@dataclass
class Post:
    tags: list[str] = field(default_factory=list)
```

**Quick Check (Active Recall):**

1. What happens if you try to modify a field on a `@dataclass(frozen=True)` instance? — (A) Silently ignored | (B) Raises `FrozenInstanceError` | (C) Returns a new copy | (D) Converts to a dict\
   *Answer:* **B** — Frozen dataclasses reject attribute reassignment with `FrozenInstanceError` (a subclass of `AttributeError`).
2. Which method runs automatically right after a `@dataclass`'s generated `__init__`? — (A) `__after_init__` | (B) `__post_init__` | (C) `__validate__` | (D) `__setup__`\
   *Answer:* **B** — `__post_init__(self)` is the built-in hook for post-initialization validation and derived fields.

**Graduated Coding Practice:**

* **\[Easy\] Ordered `Job` Dataclass:** Define `@dataclass(order=True) class Job:` with `priority: int` and `name: str`. Read `n` lines of `<priority> <name>`, sort them, and print `<priority>:<name>` per line. *(Input: Line 1: `n`; next `n` lines: `priority name`. Output: Sorted `priority:name` lines. Constraints: 1 <= n <= 50.)*
  * Sample 1: Input `3 / 2 build / 1 lint / 2 deploy` -> Output `1:lint / 2:build / 2:deploy`
  * Sample 2: Input `1 / 5 sync` -> Output `5:sync`
  * *Hints:* Field declaration order (`priority`, then `name`) controls tuple ordering.

  ```python
  
  ```

from dataclasses import dataclass

@dataclass(order=True) class Job: priority: int name: str

jobs = \[\] for \_ in range(int(input())): p, name = input().split() jobs.append(Job(int(p), name)) for j in sorted(jobs): print(f"{j.priority}:{j.name}")

````
- **[Medium] Validated `Product` with `__post_init__`:** Define `@dataclass class Product:` (`name: str`, `price: float`) whose `__post_init__` strips `name` and raises `ValueError` if `not self.name` or `self.price < 0`. Read `name` and `price` on two lines and print `repr(p)` or `INVALID`. *(Input: Line 1: `name`; Line 2: `price`. Output: `Product(name='...', price=...)` or `INVALID`. Constraints: Validate in `__post_init__`.)*
- Sample 1: Input `  Pen  / 15.5` -> Output `Product(name='Pen', price=15.5)`
- Sample 2: Input `Book / -10` -> Output `INVALID`
- *Hints:* Set `self.name = self.name.strip()` inside `__post_init__`.
```python
from dataclasses import dataclass

@dataclass
class Product:
  name: str
  price: float
  def __post_init__(self) -> None:
      self.name = self.name.strip()
      if not self.name or self.price < 0:
          raise ValueError("Invalid product")

try:
  p = Product(input(), float(input()))
  print(repr(p))
except ValueError:
  print("INVALID")
````

* **\[Hard\] Frozen Coordinate Set with `asdict`:** Define `@dataclass(frozen=True) class Coord:` (`x: int`, `y: int`). Read `n` lines of `x y`, deduplicate using a `set[Coord]`, and print the count of unique coordinates followed by JSON of `asdict` for the minimum `(x, y)` coordinate. *(Input: Line 1: `n`; next `n` lines: `x y`. Output: Line 1: unique count; Line 2: JSON dict of smallest coordinate. Constraints: 1 <= n <= 100.)*
  * Sample 1: Input `3 / 2 5 / 1 3 / 2 5` -> Output `2 / {"x": 1, "y": 3}`
  * Sample 2: Input `1 / 0 0` -> Output `1 / {"x": 0, "y": 0}`
  * *Hints:* Use `@dataclass(frozen=True, order=True)` so `min(coords)` works directly.

  ```python
  
  ```

import json from dataclasses import dataclass, asdict

@dataclass(frozen=True, order=True) class Coord: x: int y: int

coords = set() for \_ in range(int(input())): x, y = map(int, input().split()) coords.add(Coord(x, y)) print(len(coords)) print(json.dumps(asdict(min(coords))))

````
**Debugging Drill (Spot & Fix the Bug):** Defining this `@dataclass` immediately crashes with `ValueError: mutable default <class 'list'> for field scores is not allowed`.
```python
from dataclasses import dataclass
@dataclass
class Player:
  name: str
  scores: list[int] = []
````

*Fix & Explanation:* Use `field(default_factory=list)` so every `Player` instance receives its own fresh list.

### PY-6.7: Composition vs. Inheritance & Clean Class Design

**Difficulty:** Medium–Hard | **Duration:** 19 min | **Objective:** Choose composition ('has-a') over deep inheritance ('is-a') to keep domain models flexible and testable.

**Why It Matters:** A Car *has-an* Engine (composition)—you can swap a PetrolEngine for an ElectricEngine without rewriting the whole Car class. Making `Car` inherit from `Engine` would be rigid and absurd. *Real-world use:* Dependency injection (passing a mock storage/logger into a service class) relies on composition so code is trivially unit-testable.

**Core Concept:** Use inheritance only for genuine **is-a** relationships where the subclass honors the parent's contract (Liskov Substitution Principle). Prefer **composition** (**has-a**) by storing helper objects as attributes and injecting them via `__init__` (Dependency Injection), which avoids brittle deep hierarchies and allows swapping strategies at runtime.

**Visual Trace Spec (`composition-object-graph`):**

* Step 1 — **Inject Strategy**: `Order(items, discount=PercentDiscount(10))`.
* Step 2 — **Delegate Calculation**: `Order.final_price()` calls `self.discount.apply(subtotal)`.
* Step 3 — **Swap Without Subclassing**: Replace with `FlatDiscount(50)`—zero changes to `Order`!

**Syntax & Code Example:**

```python
from dataclasses import dataclass

class PercentDiscount:
    def __init__(self, pct: float) -> None:
        self.pct = pct
    def apply(self, amount: float) -> float:
        return amount * (1 - self.pct / 100)

@dataclass
class Checkout:
    subtotal: float
    discount: object
    def total(self) -> float:
        return self.discount.apply(self.subtotal)

print(f"{Checkout(500.0, PercentDiscount(20)).total():.2f}")
```

* Line 3: Standalone discount strategy object.
* Line 10: `Checkout` composes a `discount` collaborator via `__init__`.
* Line 14: Delegates pricing rule cleanly without inheritance coupling.

**Common Mistake — Hardcoding concrete dependencies inside `__init__`, making unit testing impossible:** Hardcoding external clients couples business logic to live infrastructure; injecting them enables clean unit tests.

```python
# Avoid:
class ReportService:
    def __init__(self):
        self.mailer = LiveSmtpMailer()  # Sends real emails in unit tests!
# Use:
class ReportService:
    def __init__(self, mailer):
        self.mailer = mailer  # Inject FakeMailer in tests, LiveSmtpMailer in prod
```

**Quick Check (Active Recall):**

1. Which relationship best models a `Library` containing `Book` objects? — (A) `class Library(Book)` (inheritance) | (B) `Library` has a `list[Book]` attribute (composition) | (C) `class Book(Library)` | (D) Global list of books\
   *Answer:* **B** — A Library *has* Books (composition), it *is not* a Book.
2. What is the main testing benefit of Dependency Injection? — (A) Eliminates `__init__` | (B) Lets tests pass lightweight fake/in-memory collaborators instead of real DBs or APIs | (C) Makes code run in C | (D) Removes type hints\
   *Answer:* **B** — Injected collaborators can be replaced with deterministic fakes during unit tests.

**Graduated Coding Practice:**

* **\[Easy\] Composed `Order` with Swappable Discount:** Implement `NoDiscount`, `FlatDiscount(off)`, and `PercentDiscount(pct)` (each with `apply(amt)`), plus `Order(subtotal, strategy)`. Read `<subtotal> <type> [arg]` (`none`, `flat 50`, `pct 10`) and print final price (clamped `>= 0`) to 2 decimals. *(Input: One line: `subtotal type [arg]`. Output: Final price to 2 decimals. Constraints: Use composition.)*
  * Sample 1: Input `200 pct 15` -> Output `170.00`
  * Sample 2: Input `40 flat 100` -> Output `0.00`
  * *Hints:* `max(0.0, self.strategy.apply(self.subtotal))`.

  ```python
  
  ```

class NoDiscount: def apply(self, amt: float) -> float: return amt

class FlatDiscount: def **init**(self, off: float) -> None: self.off = off def apply(self, amt: float) -> float: return max(0.0, amt - self.off)

class PercentDiscount: def **init**(self, pct: float) -> None: self.pct = pct def apply(self, amt: float) -> float: return amt \* (1 - self.pct / 100)

class Order: def **init**(self, subtotal: float, strategy) -> None: self.subtotal = subtotal self.strategy = strategy def final_price(self) -> float: return max(0.0, self.strategy.apply(self.subtotal))

p = input().split() sub = float(p\[0\]) if p\[1\] == "none": st = NoDiscount() elif p\[1\] == "flat": st = FlatDiscount(float(p\[2\])) else: st = PercentDiscount(float(p\[2\])) print(f"{Order(sub, st).final_price():.2f}")

````
- **[Medium] Injected Logger Service:** Write `MemoryLogger` (stores messages in `self.records`) and `AuthService(logger)` with `login(user, ok)` logging `OK:<user>` or `FAIL:<user>`. Read `n` lines of `<user> <1/0>`, run `login`, and print all logged records space-separated. *(Input: Line 1: `n`; next `n` lines: `user 1/0`. Output: Space-separated log entries. Constraints: Inject `MemoryLogger` into `AuthService`.)*
- Sample 1: Input `2 / raj 1 / guest 0` -> Output `OK:raj FAIL:guest`
- Sample 2: Input `1 / asha 1` -> Output `OK:asha`
- *Hints:* `self.logger.log(f'OK:{user}' if ok else f'FAIL:{user}')`.
```python
class MemoryLogger:
  def __init__(self) -> None:
      self.records: list[str] = []
  def log(self, msg: str) -> None:
      self.records.append(msg)

class AuthService:
  def __init__(self, logger: MemoryLogger) -> None:
      self.logger = logger
  def login(self, user: str, ok: bool) -> None:
      self.logger.log(f"OK:{user}" if ok else f"FAIL:{user}")

logger = MemoryLogger()
svc = AuthService(logger)
for _ in range(int(input())):
  u, flag = input().split()
  svc.login(u, flag == "1")
print(" ".join(logger.records))
````

* **\[Hard\] Composite File System Size Calculator:** Implement `FileItem(name, size)` (`total_size() -> size`) and `Folder(name)` holding children (`add(item)`, `total_size() -> sum(c.total_size())`). Build a root folder from `n` lines (`file <size>` or `sub <s1> <s2> ...` creating a subfolder with those file sizes) and print `root.total_size()`. *(Input: Line 1: `n`; next `n` lines: `file <sz>` or `sub <sz...>`. Output: Total integer size. Constraints: 1 <= n <= 50.)*
  * Sample 1: Input `2 / file 100 / sub 20 30 50` -> Output `200`
  * Sample 2: Input `1 / sub 10` -> Output `10`
  * *Hints:* Both `FileItem` and `Folder` expose `.total_size()`.

  ```python
  
  ```

class FileItem: def **init**(self, size: int) -> None: self.size = size def total_size(self) -> int: return self.size

class Folder: def **init**(self) -> None: self.children = \[\] def add(self, item) -> None: self.children.append(item) def total_size(self) -> int: return sum(c.total_size() for c in self.children)

root = Folder() for \_ in range(int(input())): p = input().split() if p\[0\] == "file": root.add(FileItem(int(p\[1\]))) else: sub = Folder() for sz in p\[1:\]: sub.add(FileItem(int(sz))) root.add(sub) print(root.total_size())

````
**Debugging Drill (Spot & Fix the Bug):** Subclassing `list` to create a `Team` exposes unintended methods like `.sort()` and breaks invariants; refactor to composition.
```python
class Team(list):
  def __init__(self, name):
      super().__init__()
      self.name = name
````

*Fix & Explanation:* A `Team` *has* members; composing `self._members` gives full control over the public API.

### Section 6 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. Why should mutable containers like `[]` be initialized in `__init__` rather than as class attributes? — (A) SyntaxError otherwise | (B) Class attributes are shared by all instances, causing cross-instance state leaks | (C) Instance attributes are faster to type | (D) Lists cannot be class attributes *(Ans: **B** — A class-level list is shared across every instance of the class.)*
2. What happens if a `@property` setter writes `self.age = val` instead of `self._age = val`? — (A) Works normally | (B) Infinite recursion (`RecursionError`) | (C) Raises `ValueError` | (D) Deletes `age` *(Ans: **B** — Assigning to `self.age` inside the `age` setter calls the setter again indefinitely.)*
3. What does `@dataclass(frozen=True)` guarantee? — (A) Instances run faster in C | (B) Instances are immutable and hashable (if fields are hashable) | (C) Fields become private | (D) It disables `__repr__` *(Ans: **B** — `frozen=True` prevents field reassignment and auto-generates `__hash__`.)*
4. When is an `abc.ABC` subclass blocked from being instantiated? — (A) When it has more than 3 methods | (B) When it fails to implement one or more `@abstractmethod`s | (C) When it uses `super()` | (D) Never *(Ans: **B** — Python raises `TypeError` if any abstract method remains unimplemented.)*
5. Which design principle prefers passing a `Storage` object into `Service.__init__` over inheriting `Service(Storage)`? — (A) Global state | (B) Composition & Dependency Injection | (C) Multiple inheritance | (D) Duck typing only *(Ans: **B** — Composition + DI decouples classes and makes unit testing straightforward.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* `@property` -> Exposes a getter method as attribute access; `super().__init__()` -> Delegates initialization to the next class in MRO; `field(default_factory=list)` -> Safe mutable default in a `@dataclass`; `abc.ABC` -> Enforces required `@abstractmethod` contracts
* *Lego Code-Block Puzzle:* Order the blocks to define a frozen, ordered `Score` dataclass. (Correct block order: `[3, 2, 0, 1]`)

**Mini-Project — Bank Account & Portfolio Domain Engine (OOP + Dataclasses):** Design a clean OOP banking & portfolio model combining `abc.ABC` account types, `@property` balance invariants, frozen `@dataclass` Transaction logs, and injected interest strategies.

* Define `Account(ABC)` with concrete `CheckingAccount` and `SavingsAccount` subclasses.
* Record every transaction as a `@dataclass(frozen=True)` event with timestamp and amount.
* Protect balances via read-only `@property` and validated `deposit`/`withdraw` methods.
* Inject an interest/fee strategy via composition rather than hardcoding rates.

## Section 7: Iterators, Generators, Decorators, Context Managers & Regex

*Advanced Certification Tier · Level 3–4 — Intermediate to Advanced · Medium–Hard · \~115 mins*

### PY-7.1: The Iterator Protocol (`__iter__`, `__next__`) & Lazy Evaluation

**Difficulty:** Medium | **Duration:** 17 min | **Objective:** Explain how `for` loops work under the hood via `iter()`, `next()`, and `StopIteration`, and implement custom iterators.

**Why It Matters:** A list is a whole book printed at once; an iterator is a bookmark that hands you one page on demand (`next()`) and raises `StopIteration` when you hit the back cover. *Real-world use:* Streaming gigabyte files, paginated API cursors, and infinite ID sequences rely on lazy iterators to stay in $O(1)$ memory.

**Core Concept:** An **iterable** implements `__iter__()` returning an **iterator**. An **iterator** implements both `__iter__()` (returning `self`) and `__next__()` (returning the next item or raising `StopIteration`). Every `for x in obj:` loop calls `it = iter(obj)` once and repeatedly calls `next(it)` until `StopIteration`.

**Visual Trace Spec (`iterator-state-machine`):**

* Step 1 — **`it = iter(Countdown(3))`**: Internal cursor `cur = 3`.
* Step 2 — **`next(it)` x3**: Yields `3`, `2`, `1` as `cur` decrements to `0`.
* Step 3 — **`next(it)` #4**: `cur <= 0` -> raises `StopIteration`; `for` loop exits.

**Syntax & Code Example:**

```python
class Countdown:
    def __init__(self, start: int) -> None:
        self.cur = start
    def __iter__(self):
        return self
    def __next__(self) -> int:
        if self.cur <= 0:
            raise StopIteration
        val = self.cur
        self.cur -= 1
        return val

print(list(Countdown(4)))
```

* Line 4: An iterator's `__iter__` returns `self`.
* Line 6: `__next__` produces the next integer or raises `StopIteration`.
* Line 13: `list(Countdown(4))` consumes the iterator into `[4, 3, 2, 1]`.

**Common Mistake — Iterating over an exhausted iterator a second time:** Iterators are single-use stateful streams; convert to a list or recreate the iterator if multiple passes are needed.

```python
# Avoid:
it = iter([1, 2, 3])
print(sum(it))  # 6
print(sum(it))  # 0! Iterator is already exhausted
# Use:
nums = [1, 2, 3]  # Reusable iterable
print(sum(nums), sum(nums))
```

**Quick Check (Active Recall):**

1. What exception signals the end of an iterator to a `for` loop? — (A) `IndexError` | (B) `EOFError` | (C) `StopIteration` | (D) `EndError`\
   *Answer:* **C** — `__next__()` raises `StopIteration`, which `for` catches silently to terminate the loop.
2. What does `next(iter([]), -1)` return? — (A) Raises `StopIteration` | (B) -1 | (C) None | (D) 0\
   *Answer:* **B** — Providing a second argument to `next(it, default)` returns `default` instead of raising `StopIteration`.

**Graduated Coding Practice:**

* **\[Easy\] Custom `EvenRange` Iterator:** Implement iterator class `EvenRange(limit)` yielding even numbers `0, 2, 4, ... <= limit`. Read `limit` and print yielded values space-separated. *(Input: One non-negative integer `limit`. Output: Space-separated even integers. Constraints: 0 <= limit <= 1000.)*
  * Sample 1: Input `8` -> Output `0 2 4 6 8`
  * Sample 2: Input `1` -> Output `0`
  * *Hints:* Track `self.cur = 0`; if `self.cur > self.limit: raise StopIteration`.

  ```python
  
  ```

class EvenRange: def **init**(self, limit: int) -> None: self.cur = 0 self.limit = limit def **iter**(self): return self def **next**(self) -> int: if self.cur > self.limit: raise StopIteration v = self.cur self.cur += 2 return v

print(" ".join(map(str, EvenRange(int(input())))))

````
- **[Medium] Safe First-Match with `next(gen, default)`:** Read target divisor `d` on line 1 and space-separated ints on line 2. Using `next((x for x in nums if x % d == 0), 'NONE')`, print the first multiple of `d` or `NONE`. *(Input: Line 1: `d`; Line 2: ints. Output: First multiple or `NONE`. Constraints: d > 0.)*
- Sample 1: Input `7 / 10 15 21 28` -> Output `21`
- Sample 2: Input `9 / 1 2 3` -> Output `NONE`
- *Hints:* `print(next((x for x in nums if x % d == 0), 'NONE'))`.
```python
d = int(input())
nums = list(map(int, input().split()))
print(next((x for x in nums if x % d == 0), "NONE"))
````

* **\[Hard\] Cyclic `RingIterator` Class:** Implement `RingIterator(items, count)` that cycles through non-empty `items` and yields exactly `count` elements before raising `StopIteration`. Read `count` on line 1 and space-separated tokens on line 2, then print yielded tokens. *(Input: Line 1: `count`; Line 2: tokens. Output: `count` space-separated tokens. Constraints: 1 <= count <= 100.)*
  * Sample 1: Input `5 / A B` -> Output `A B A B A`
  * Sample 2: Input `3 / X Y Z` -> Output `X Y Z`
  * *Hints:* Stop when `self.emitted >= self.count`.

  ```python
  
  ```

class RingIterator: def **init**(self, items: list\[str\], count: int) -> None: self.items = items self.count = count self.emitted = 0 def **iter**(self): return self def **next**(self) -> str: if self.emitted >= self.count: raise StopIteration val = self.items\[self.emitted % len(self.items)\] self.emitted += 1 return val

cnt = int(input()) toks = input().split() print(" ".join(RingIterator(toks, cnt)))

````
**Debugging Drill (Spot & Fix the Bug):** This snippet tries to print both the min and max of a generator, but `max(gen)` crashes with `ValueError: max() arg is an empty sequence`!
```python
gen = (x * x for x in [1, 2, 3])
print(min(gen))
print(max(gen))
````

*Fix & Explanation:* `min(gen)` exhausted the single-pass generator, leaving nothing for `max(gen)`. Materialize to a list when you need multiple passes.

### PY-7.2: Generators (`yield`), Generator Expressions & `yield from`

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Write memory-efficient streaming pipelines with `yield`, generator expressions, and `yield from`.

**Why It Matters:** A generator function is a chef who cooks and serves one dish at a time (`yield`), pauses right where they left off, and resumes only when the waiter asks for the next plate. *Real-world use:* ETL data pipelines, chunking large datasets for ML training, and streaming API pagination use generators to keep memory flat.

**Core Concept:** Any function containing `yield` returns a generator object without running its body until `next()` is called. Each `yield` pauses execution, preserves all local variables, and emits one value. Generator expressions `(x*x for x in range(10**7))` use $O(1)$ memory vs. `[...]` list comprehensions. `yield from sub_iter` cleanly delegates to a nested iterable or recursive generator.

**Visual Trace Spec (`generator-suspend-resume`):**

* Step 1 — **Call `fib_gen(3)`**: Returns paused generator frame (body hasn't run yet).
* Step 2 — **`next()` -> `yield a`**: Emits `0`, freezes frame with `a=0, b=1`.
* Step 3 — **Resume on next `next()`**: Updates `a, b = 1, 1`, yields `1`, then `1`, then ends.

**Syntax & Code Example:**

```python
def fib_gen(limit: int):
    a, b = 0, 1
    for _ in range(limit):
        yield a
        a, b = b, a + b

print(list(fib_gen(7)))
print(sum(x * x for x in range(1, 6)))
```

* Line 4: Suspends `fib_gen` and yields `a` lazily.
* Line 5: Resumes here on the next iteration.
* Line 8: Generator expression computes sum of squares in $O(1)$ memory.

**Common Mistake — Assuming calling a generator function executes its body immediately:** Calling a generator function only constructs the generator object; execution starts on the first `next()`.

```python
# Avoid:
def log_gen():
    print("Running!")
    yield 1
g = log_gen()  # Prints NOTHING until next(g) or list(g) is called!
# Use:
g = log_gen()
val = next(g)  # Now prints 'Running!' and returns 1
```

**Quick Check (Active Recall):**

1. How much memory does `sum(x for x in range(10_000_000))` use compared to `sum([x for x in range(10_000_000)])`? — (A) Same memory | (B) O(1) constant memory vs. hundreds of megabytes for the list | (C) More memory | (D) Zero CPU time\
   *Answer:* **B** — The generator expression produces one integer at a time without allocating a 10-million-element list.
2. What does `yield from [1, 2]` do inside a generator? — (A) Yields the list `[1, 2]` as one item | (B) Yields `1`, then `2` individually | (C) Raises `TypeError` | (D) Returns `[1, 2]`\
   *Answer:* **B** — `yield from` delegates iteration and yields each element of the sub-iterable.

**Graduated Coding Practice:**

* **\[Easy\] Chunked Stream Generator:** Write generator `chunks(seq, size)` yielding consecutive slices of length `size`. Read `size` on line 1 and space-separated tokens on line 2, and print each chunk joined by `-`, separated by spaces. *(Input: Line 1: `size`; Line 2: tokens. Output: Space-separated chunk strings. Constraints: 1 <= size <= 50.)*
  * Sample 1: Input `2 / a b c d e` -> Output `a-b c-d e`
  * Sample 2: Input `3 / 1 2 3 4 5 6` -> Output `1-2-3 4-5-6`
  * *Hints:* `for i in range(0, len(seq), size): yield seq[i:i + size]`.

  ```python
  
  ```

def chunks(seq, size: int): for i in range(0, len(seq), size): yield seq\[i:i + size\]

sz = int(input()) toks = input().split() print(" ".join("-".join(c) for c in chunks(toks, sz)))

````
- **[Medium] Running Moving Average Generator:** Write generator `running_avg(nums)` yielding the cumulative average after each element. Read space-separated floats and print each running average formatted to 2 decimals. *(Input: One line of floats. Output: Space-separated running averages. Constraints: 1 <= len <= 1000.)*
- Sample 1: Input `2 4 6` -> Output `2.00 3.00 4.00`
- Sample 2: Input `10 0` -> Output `10.00 5.00`
- *Hints:* Update `total += x` and `yield total / i` using `enumerate(nums, 1)`.
```python
def running_avg(nums):
  total = 0.0
  for i, x in enumerate(nums, start=1):
      total += x
      yield total / i

vals = list(map(float, input().split()))
print(" ".join(f"{a:.2f}" for a in running_avg(vals)))
````

* **\[Hard\] Recursive Flatten Generator with `yield from`:** Read a nested Python list literal via `ast.literal_eval` and write generator `flatten(obj)` using `yield from` to emit all scalar ints in order, printed space-separated. *(Input: One line nested list literal. Output: Flattened space-separated integers. Constraints: Depth <= 50.)*
  * Sample 1: Input `[1, [2, [3, 4]], 5]` -> Output `1 2 3 4 5`
  * Sample 2: Input `[[], [7], [[8, 9]]]` -> Output `7 8 9`
  * *Hints:* If `isinstance(x, list): yield from flatten(x)` else `yield x`.

  ```python
  
  ```

import ast

def flatten(obj): for x in obj: if isinstance(x, list): yield from flatten(x) else: yield x

data = ast.literal_eval(input().strip()) print(" ".join(map(str, flatten(data))))

````
**Debugging Drill (Spot & Fix the Bug):** This generator returns a list instead of yielding items lazily, raising nothing but defeating streaming.
```python
def squares(n):
  out = []
  for i in range(n):
      out.append(i * i)
  return out
````

*Fix & Explanation:* Replacing the list accumulator and `return` with `yield i * i` converts it into an $O(1)$-memory lazy generator.

### PY-7.3: `itertools` & `functools` Power Tools

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Compose fast, C-speed lazy pipelines using `itertools` (`islice`, `chain`, `accumulate`, `groupby`) and `functools.partial`.

**Why It Matters:** `itertools` is a set of industrial Lego adapters for streams—chain streams end-to-end, slice infinite generators, or compute prefix sums at C speed without writing manual loop boilerplate. *Real-world use:* Log batching, combinatorics (`combinations`/`product`), prefix sums (`accumulate`), and pre-configured callbacks (`partial`).

**Core Concept:** `itertools` functions operate lazily at C speed: `chain(a, b)` concatenates iterables; `islice(it, n)` slices any iterator; `accumulate(nums)` yields running sums; `groupby(sorted_it, key=...)` groups **consecutive** identical keys (always sort first!). `functools.partial(fn, arg1)` freezes some arguments of a function to create a specialized callable.

**Visual Trace Spec (`itertools-pipeline`):**

* Step 1 — **`count(10, 5)`**: Infinite stream: `10, 15, 20, 25, ...`.
* Step 2 — **`islice(..., 4)`**: Takes first 4: `10, 15, 20, 25`.
* Step 3 — **`accumulate(...)`**: Running totals: `10, 25, 45, 70`.

**Syntax & Code Example:**

```python
import itertools
from functools import partial

first_four = list(itertools.islice(itertools.count(10, 5), 4))
prefix = list(itertools.accumulate(first_four))
base2 = partial(int, base=2)
print(first_four, prefix, base2("1010"))
```

* Line 4: Takes 4 numbers from infinite `count(10, 5)` -> `[10, 15, 20, 25]`.
* Line 5: Computes running prefix sums -> `[10, 25, 45, 70]`.
* Line 6: `partial(int, base=2)` creates a reusable binary parser (`10`).

**Common Mistake — Calling `itertools.groupby` on unsorted data expecting global groups:** `groupby` only groups adjacent identical keys—sort by the same key first for global grouping.

```python
# Avoid:
import itertools
# 'a' appears twice in separate groups!
print([(k, len(list(g))) for k, g in itertools.groupby(['a', 'b', 'a'])])
# Use:
import itertools
data = sorted(['a', 'b', 'a'])
print([(k, len(list(g))) for k, g in itertools.groupby(data)])
```

**Quick Check (Active Recall):**

1. Why must you sort data before calling `itertools.groupby` if you want all identical keys combined? — (A) `groupby` raises `ValueError` on unsorted data | (B) `groupby` only groups consecutive identical keys | (C) Sorting reduces memory | (D) Otherwise it skips the last item\
   *Answer:* **B** — `itertools.groupby` starts a new group every time the key changes.
2. What does `list(itertools.combinations([1, 2, 3], 2))` return? — (A) \[(1, 2), (1, 3), (2, 3)\] | (B) \[(1, 2), (2, 1), (1, 3), (3, 1), (2, 3), (3, 2)\] | (C) \[(1, 1), (2, 2), (3, 3)\] | (D) \[1, 2, 3\]\
   *Answer:* **A** — `combinations` yields unordered subsets without replacement (order doesn't matter).

**Graduated Coding Practice:**

* **\[Easy\] Prefix Sums with `accumulate`:** Read space-separated integers and print their running prefix sums using `itertools.accumulate`. *(Input: One line of integers. Output: Space-separated prefix sums. Constraints: 1 <= len <= 10^4.)*
  * Sample 1: Input `1 2 3 4` -> Output `1 3 6 10`
  * Sample 2: Input `5 -2 7` -> Output `5 3 10`
  * *Hints:* `itertools.accumulate(nums)` yields running sums directly.

  ```python
  
  ```

import itertools nums = list(map(int, input().split())) print(" ".join(map(str, itertools.accumulate(nums))))

````
- **[Medium] Consecutive Run-Length with `groupby`:** Read a string `s` and print consecutive character runs as `<ch><count>` using `itertools.groupby`. *(Input: One non-empty string `s`. Output: Encoded string. Constraints: 1 <= len <= 10^4.)*
- Sample 1: Input `aaabbc` -> Output `a3b2c1`
- Sample 2: Input `abaa` -> Output `a1b1a2`
- *Hints:* `''.join(f'{ch}{sum(1 for _ in grp)}' for ch, grp in itertools.groupby(s))`.
```python
import itertools
s = input().strip()
print("".join(f"{ch}{sum(1 for _ in grp)}" for ch, grp in itertools.groupby(s)))
````

* **\[Hard\] Pairwise Subset Sum Count (`combinations`):** Read target `T` on line 1 and space-separated ints on line 2. Using `itertools.combinations(nums, 3)`, count how many index triples `(i < j < k)` sum to `T`. *(Input: Line 1: `T`; Line 2: integers. Output: Integer count of triples. Constraints: 3 <= len <= 60.)*
  * Sample 1: Input `6 / 1 2 3 0 5` -> Output `2`
  * Sample 2: Input `100 / 1 2 3` -> Output `0`
  * *Hints:* `sum(1 for c in itertools.combinations(nums, 3) if sum(c) == t)`.

  ```python
  
  ```

import itertools t = int(input()) nums = list(map(int, input().split())) print(sum(1 for c in itertools.combinations(nums, 3) if sum(c) == t))

````
**Debugging Drill (Spot & Fix the Bug):** Why does `itertools.islice(gen, 3)` work, whereas `gen[:3]` crashes with `TypeError`?
```python
gen = (x for x in range(10))
print(gen[:3])
````

*Fix & Explanation:* Generators do not support random-access indexing/slicing (`[:]`); use `itertools.islice` to slice any iterator lazily.

### PY-7.4: Decorators (`@wraps`), Wrappers & Parameterized Decorators

**Difficulty:** Medium–Hard | **Duration:** 20 min | **Objective:** Build reusable cross-cutting decorators (timing, logging, retry) while preserving function metadata with `@functools.wraps`.

**Why It Matters:** A decorator is gift-wrapping for a function: it wraps extra behavior (like timing, caching, or auth checks) around the original function without modifying a single line inside it. *Real-world use:* FastAPI/Flask route registration (`@app.get`), `@lru_cache`, `@dataclass`, permission checks, and retry policies are all decorators.

**Core Concept:** `@dec` above `def f():` is syntactic sugar for `f = dec(f)`. A decorator takes a function `fn`, defines an inner `wrapper(*args, **kwargs)` decorated with `@functools.wraps(fn)` (so `fn.__name__` and `__doc__` are preserved!), calls `fn(*args, **kwargs)`, and returns `wrapper`. A **parameterized decorator** (`@retry(times=3)`) adds one outer factory layer returning the decorator.

**Visual Trace Spec (`decorator-wrap-layers`):**

* Step 1 — **Apply `@log_calls`**: Rebinds `add = log_calls(add)`.
* Step 2 — **Call `add(2, 3)`**: Enters `wrapper(2, 3)` -> logs args -> calls original `add(2, 3)`.
* Step 3 — **Return Value**: `wrapper` returns `5` seamlessly to caller.

**Syntax & Code Example:**

```python
from functools import wraps

def trace(fn):
    @wraps(fn)
    def wrapper(*args, **kwargs):
        res = fn(*args, **kwargs)
        print(f"{fn.__name__}{args} -> {res}")
        return res
    return wrapper

@trace
def multiply(a: int, b: int) -> int:
    return a * b

multiply(6, 7)
```

* Line 4: `@wraps(fn)` preserves `multiply.__name__`.
* Line 5: `*args, **kwargs` forwards any signature transparently.
* Line 8: Crucial: returns `res` so the decorated function still returns its value!

**Common Mistake — Forgetting to `return` the wrapped function's result inside `wrapper`:** Without `return`, `wrapper` swallows the return value and implicitly returns `None`.

```python
# Avoid:
def log(fn):
    def wrapper(*a, **kw):
        fn(*a, **kw)  # Missing return! Decorated fn now returns None
# Use:
def log(fn):
    @wraps(fn)
    def wrapper(*a, **kw):
        return fn(*a, **kw)
```

**Quick Check (Active Recall):**

1. Why should every decorator apply `@functools.wraps(fn)` to its inner `wrapper`? — (A) Required for syntax | (B) Preserves the original function's `__name__`, `__doc__`, and signature metadata | (C) Makes recursion faster | (D) Prevents `TypeError`\
   *Answer:* **B** — Without `@wraps(fn)`, `my_func.__name__` becomes `'wrapper'`, breaking docs, debugging, and introspection.
2. What is `@dec` above `def foo():` equivalent to? — (A) `foo = dec()` | (B) `foo = dec(foo)` | (C) `dec = foo(dec)` | (D) `foo.dec()`\
   *Answer:* **B** — Python passes the newly defined `foo` into `dec` and rebinds `foo` to the returned callable.

**Graduated Coding Practice:**

* **\[Easy\] Call-Counting Decorator:** Write decorator `@count_calls` that attaches `wrapper.calls = 0` and increments it on every call. Decorate `double(x)` (`return x * 2`), call it on each integer in an input line, and print `<results_sum> <double.calls>`. *(Input: Space-separated integers. Output: `sum call_count`. Constraints: Use `@wraps(fn)`.)*
  * Sample 1: Input `1 2 3` -> Output `12 3`
  * Sample 2: Input `5` -> Output `10 1`
  * *Hints:* Set `wrapper.calls = 0` before returning `wrapper`, and increment `wrapper.calls += 1` inside.

  ```python
  
  ```

from functools import wraps

def count_calls(fn): @wraps(fn) def wrapper(\*args, \*\*kwargs): wrapper.calls += 1 return fn(\*args, \*\*kwargs) wrapper.calls = 0 return wrapper

@count_calls def double(x: int) -> int: return x \* 2

nums = list(map(int, input().split())) total = sum(double(x) for x in nums) print(total, double.calls)

````
- **[Medium] Positive-Args Guard Decorator:** Write decorator `@require_positive` that raises `ValueError` if any positional numeric arg is `<= 0`, else calls `fn`. Decorate `area(w, h)` and read `w h`; print area or `INVALID`. *(Input: Two integers `w h`. Output: Area or `INVALID`. Constraints: Preserve return value and metadata.)*
- Sample 1: Input `4 5` -> Output `20`
- Sample 2: Input `-2 5` -> Output `INVALID`
- *Hints:* Check `if any(a <= 0 for a in args): raise ValueError('Positive required')`.
```python
from functools import wraps

def require_positive(fn):
  @wraps(fn)
  def wrapper(*args, **kwargs):
      if any(a <= 0 for a in args):
          raise ValueError("Positive required")
      return fn(*args, **kwargs)
  return wrapper

@require_positive
def area(w: int, h: int) -> int:
  return w * h

w, h = map(int, input().split())
try:
  print(area(w, h))
except ValueError:
  print("INVALID")
````

* **\[Hard\] Parameterized `@retry(max_attempts)` Decorator:** Write a parameterized decorator `retry(max_attempts)` that catches `RuntimeError` and retries up to `max_attempts` total tries before re-raising. Given `fail_times` and `max_attempts` on one line, simulate a flaky function that fails `fail_times` times then returns `'OK'`, and print `'OK'` or `'FAILED'`. *(Input: Two integers `fail_times max_attempts`. Output: `OK` or `FAILED`. Constraints: 0 <= fail_times <= 10, 1 <= max_attempts <= 10.)*
  * Sample 1: Input `2 3` -> Output `OK`
  * Sample 2: Input `3 2` -> Output `FAILED`
  * *Hints:* Three nested `def` levels: `retry(max_attempts)` -> `dec(fn)` -> `wrapper(*args, **kwargs)`.

  ```python
  
  ```

from functools import wraps

def retry(max_attempts: int): def dec(fn): @wraps(fn) def wrapper(\*args, \*\*kwargs): for attempt in range(1, max_attempts + 1): try: return fn(\*args, \*\*kwargs) except RuntimeError: if attempt == max_attempts: raise return wrapper return dec

fails, max_att = map(int, input().split()) state = {"left": fails}

@retry(max_att) def flaky() -> str: if state\["left"\] > 0: state\["left"\] -= 1 raise RuntimeError("Transient") return "OK"

try: print(flaky()) except RuntimeError: print("FAILED")

````
**Debugging Drill (Spot & Fix the Bug):** Why does `greet('Asha')` print `None` instead of `'HI ASHA'`?
```python
def shout(fn):
  def wrapper(*args):
      fn(*args).upper()
  return wrapper
@shout
def greet(name): return f'hi {name}'
print(greet('Asha'))
````

*Fix & Explanation:* `wrapper` computed `.upper()` without `return`, so `greet('Asha')` returned `None`.

### PY-7.5: Custom Context Managers (`__enter__`/`__exit__` & `contextlib`)

**Difficulty:** Medium–Hard | **Duration:** 18 min | **Objective:** Manage resources cleanly with custom `with` blocks using both class-based protocols and `@contextlib.contextmanager`.

**Why It Matters:** A custom context manager is a surgical checklist: setup runs on entry, your code executes in the middle, and teardown (closing sockets, releasing locks, restoring directories) is guaranteed in `finally`. *Real-world use:* Database transaction commits/rollbacks, temporary directory cleanup, timing code blocks, and thread locks all use context managers.

**Core Concept:** You can build a context manager in two ways: (1) a class implementing `__enter__(self)` and `__exit__(self, exc_type, exc_val, tb)` (returning `True` suppresses the exception; returning `False`/`None` lets it propagate), or (2) a generator function decorated with `@contextlib.contextmanager` where code before `yield` is setup and code in `finally:` after `yield` is guaranteed cleanup.

**Visual Trace Spec (`context-manager-lifecycle`):**

* Step 1 — **Setup (before `yield`)**: Acquires lock or records `t0 = perf_counter()`.
* Step 2 — **`with` Body Runs**: Executes user block with yielded resource.
* Step 3 — **Teardown (`finally:`)**: Releases lock or logs elapsed time even if an error occurred.

**Syntax & Code Example:**

```python
from contextlib import contextmanager

@contextmanager
def transaction(log: list[str]):
    log.append("BEGIN")
    try:
        yield log
        log.append("COMMIT")
    except Exception:
        log.append("ROLLBACK")
        raise

events: list[str] = []
with transaction(events):
    events.append("INSERT")
print(events)
```

* Line 5: Setup runs before `yield` (`BEGIN`).
* Line 7: Pauses and yields control to the `with` body.
* Line 8: Runs `COMMIT` only on normal completion; `ROLLBACK` + re-raise on error.

**Common Mistake — Omitting `try ... finally:` around `yield` in `@contextmanager`:** Exceptions raised inside the `with` body are thrown at the `yield` point, skipping lines after `yield` unless wrapped in `finally:`.

```python
# Avoid:
@contextmanager
def managed():
    acquire()
    yield
    release()  # SKIPPED if the `with` body raises an exception!
# Use:
@contextmanager
def managed():
    acquire()
    try:
        yield
    finally:
        release()
```

**Quick Check (Active Recall):**

1. In a class-based context manager, what does returning `True` from `__exit__` do? — (A) Re-raises the exception | (B) Suppresses the exception that occurred inside the `with` block | (C) Closes the program | (D) Runs `__enter__` again\
   *Answer:* **B** — Returning a truthy value from `__exit__` suppresses the exception; returning `False`/`None` propagates it.
2. How many times must a `@contextmanager` generator `yield`? — (A) Zero times | (B) Exactly once | (C) At least twice | (D) Unlimited times\
   *Answer:* **B** — A `@contextmanager` generator must yield exactly once; zero or multiple yields raise `RuntimeError`.

**Graduated Coding Practice:**

* **\[Easy\] Tag Wrapper Context Manager:** Write `@contextmanager def tag(name, out)` that appends `<name>` on entry and `</name>` in `finally:` on exit. Read `tag_name` and `body` on two lines, run inside `with tag(name, out):`, and print `''.join(out)`. *(Input: Line 1: `tag_name`; Line 2: `body`. Output: `<tag>body</tag>`. Constraints: Use `@contextmanager` with `try ... finally:`.)*
  * Sample 1: Input `b / Hello` -> Output `<b>Hello</b>`
  * Sample 2: Input `code / x=1` -> Output `<code>x=1</code>`
  * *Hints:* Append `f'<{name}>'`, `try: yield`, `finally: out.append(f'</{name}>')`.

  ```python
  
  ```

from contextlib import contextmanager

@contextmanager def tag(name: str, out: list\[str\]): out.append(f"<{name}>") try: yield finally: out.append(f"</{name}>")

t = input().strip() b = input().strip() buf: list\[str\] = \[\] with tag(t, buf): buf.append(b) print("".join(buf))

````
- **[Medium] Temporary Dict Override Context Manager:** Write `@contextmanager def temp_setting(cfg, key, val)` that temporarily sets `cfg[key] = val` and restores the original value (or deletes `key` if newly added) on exit. Read `key new_val` on one line, apply to `cfg = {'mode': 'prod'}`, print inside-block value and post-block dict. *(Input: One line `key new_val`. Output: Line 1: value inside `with`; Line 2: restored `cfg`. Constraints: Restore cleanly even if key was previously absent.)*
- Sample 1: Input `mode debug` -> Output `debug / {'mode': 'prod'}`
- Sample 2: Input `trace on` -> Output `on / {'mode': 'prod'}`
- *Hints:* Save `had = key in cfg; old = cfg.get(key)` before setting.
```python
from contextlib import contextmanager

@contextmanager
def temp_setting(cfg: dict[str, str], key: str, val: str):
  had = key in cfg
  old = cfg.get(key)
  cfg[key] = val
  try:
      yield
  finally:
      if had and old is not None:
          cfg[key] = old
      else:
          cfg.pop(key, None)

k, v = input().split()
cfg = {"mode": "prod"}
with temp_setting(cfg, k, v):
  print(cfg[k])
print(cfg)
````

* **\[Hard\] Class-Based Exception Suppressor:** Implement class `Suppress(exc_type)` with `__enter__`/`__exit__` that suppresses only `exc_type` and records `self.suppressed = True/False`. Read `a b` and divide `int(a) / int(b)` inside `with Suppress(ZeroDivisionError) as s:`; print `SUPPRESSED` if suppressed else `OK`. *(Input: Two integers `a b`. Output: `SUPPRESSED` or `OK`. Constraints: Use `__enter__` and `__exit__`.)*
  * Sample 1: Input `10 0` -> Output `SUPPRESSED`
  * Sample 2: Input `10 2` -> Output `OK`
  * *Hints:* In `__exit__`, check `if exc_type and issubclass(exc_type, self.exc_type): self.suppressed = True; return True`.

  ```python
  
  ```

class Suppress: def **init**(self, exc_type) -> None: self.exc_type = exc_type self.suppressed = False def **enter**(self): return self def **exit**(self, exc_type, exc_val, tb) -> bool: if exc_type is not None and issubclass(exc_type, self.exc_type): self.suppressed = True return True return False

a, b = map(int, input().split()) with Suppress(ZeroDivisionError) as s: \_ = a / b print("SUPPRESSED" if s.suppressed else "OK")

````
**Debugging Drill (Spot & Fix the Bug):** If an exception is raised inside `with open_step(log):`, `'END'` is never appended!
```python
from contextlib import contextmanager
@contextmanager
def open_step(log):
  log.append('START')
  yield
  log.append('END')
````

*Fix & Explanation:* Wrapping `yield` in `try ... finally:` guarantees `'END'` runs even when the `with` block raises.

### PY-7.6: Regular Expressions (`re`): Matching, Capturing & Substitution

**Difficulty:** Medium–Hard | **Duration:** 20 min | **Objective:** Extract, validate, and transform text patterns cleanly using raw strings (`r'...'`), `re.search`, `re.findall`, named groups, and `re.sub`.

**Why It Matters:** Regular expressions are precision metal detectors for text: instead of writing 40 lines of nested `if`/`split` hacks, one raw pattern finds every email, ISO date, or log timestamp in a single pass. *Real-world use:* Log parsing, input format validation, data redaction (masking phone/card digits), and text extraction rely on `re`.

**Core Concept:** Always write regex patterns as **raw strings** (`r"\d{4}-\d{2}-\d{2}"`) so backslashes aren't interpreted by Python string escapes. `re.match` checks only at index 0; `re.search` finds anywhere; `re.fullmatch` validates the entire string; `re.findall` extracts all matches; `re.sub(pat, repl, text)` replaces matches. Pre-compile hot patterns with `re.compile(...)`.

**Visual Trace Spec (`regex-match-highlighter`):**

* Step 1 — **Compile Pattern**: `pat = re.compile(r'(?P<lvl>INFO|ERROR):\s+(?P<msg>.+)')`.
* Step 2 — **Match Line**: Scans `'ERROR: timeout'` -> matches full line.
* Step 3 — **Extract `groupdict()`**: `{'lvl': 'ERROR', 'msg': 'timeout'}`.

**Syntax & Code Example:**

```python
import re

log = "2026-12-31 ERROR user=raj code=503"
m = re.search(r"(?P<date>\d{4}-\d{2}-\d{2})\s+(?P<lvl>[A-Z]+).*code=(?P<code>\d+)", log)
if m:
    print(m.groupdict())
print(re.sub(r"\d", "*", "OTP: 4829"))
```

* Line 4: Named groups capture `date`, `lvl`, and `code` cleanly.
* Line 6: `m.groupdict()` returns `{'date': '2026-12-31', 'lvl': 'ERROR', 'code': '503'}`.
* Line 7: `re.sub` masks every digit with `*` -> `'OTP: ****'`.

**Common Mistake — Using `re.match` when validating an entire string (trailing garbage passes!):** `re.match` only anchors at the beginning of the string; use `re.fullmatch` for exact whole-string validation.

```python
# Avoid:
import re
# Matches '12345' at start and ignores 'abc'!
print(bool(re.match(r"\d{5}", "12345abc")))  # True!
# Use:
import re
print(bool(re.fullmatch(r"\d{5}", "12345abc")))  # False
```

**Quick Check (Active Recall):**

1. Which `re` function guarantees the ENTIRE string matches a pattern? — (A) `re.match` | (B) `re.search` | (C) `re.fullmatch` | (D) `re.findall`\
   *Answer:* **C** — `re.fullmatch` anchors both start and end automatically.
2. What does `re.findall(r"\d+", "a12b345c6")` return? — (A) \['1', '2', '3', '4', '5', '6'\] | (B) \['12', '345', '6'\] | (C) \[12, 345, 6\] | (D) '12'\
   *Answer:* **B** — `\d+` matches runs of 1+ digits and `findall` returns a list of matched strings.

**Graduated Coding Practice:**

* **\[Easy\] Extract All Integers from Text:** Read a line of mixed text and print the sum of all non-negative integers embedded in it using `re.findall(r'\d+', text)`. *(Input: One line string. Output: Integer sum. Constraints: 0 <= len <= 10^4.)*
  * Sample 1: Input `Order 12: 3 items for 450` -> Output `465`
  * Sample 2: Input `no numbers here` -> Output `0`
  * *Hints:* `sum(int(x) for x in re.findall(r'\d+', text))`.

  ```python
  
  ```

import re text = input() print(sum(int(x) for x in re.findall(r"\\d+", text)))

````
- **[Medium] Email & Masking Redactor:** Read a sentence and replace every 10-digit phone number (bounded by word boundaries `\b\d{10}\b`) with `******<last4>` using `re.sub`. *(Input: One line text. Output: Redacted text. Constraints: Use backreference `\1` or a lambda in `re.sub`.)*
- Sample 1: Input `Call 9876543210 now` -> Output `Call ******3210 now`
- Sample 2: Input `ID 12345 is short` -> Output `ID 12345 is short`
- *Hints:* `re.sub(r'\b\d{6}(\d{4})\b', r'******\1', text)`.
```python
import re
text = input()
print(re.sub(r"\b\d{6}(\d{4})\b", r"******\1", text))
````

* **\[Hard\] Named-Group Log Parser:** Read a log line formatted as `[YYYY-MM-DD] <LEVEL> <user>: <msg>`. Use `re.fullmatch` with named groups `date`, `level`, `user`, `msg` and print `<level>|<user>|<date>` or `MALFORMED`. *(Input: One log line. Output: `<level>|<user>|<date>` or `MALFORMED`. Constraints: Use `(?P<name>...)` named groups.)*
  * Sample 1: Input `[2026-12-31] WARN raj: high latency` -> Output `WARN|raj|2026-12-31`
  * Sample 2: Input `bad log line` -> Output `MALFORMED`
  * *Hints:* Pattern: `r'\[(?P<date>\d{4}-\d{2}-\d{2})\] (?P<level>[A-Z]+) (?P<user>\w+): (?P<msg>.+)'`.

  ```python
  
  ```

import re line = input().strip() pat = r"\[(?P<date>\\d{4}-\\d{2}-\\d{2})\] (?P<level>\[A-Z\]+) (?P<user>\\w+): (?P<msg>.+)" m = re.fullmatch(pat, line) if m: g = m.groupdict() print(f"{g\['level'\]}|{g\['user'\]}|{g\['date'\]}") else: print("MALFORMED")

````
**Debugging Drill (Spot & Fix the Bug):** Why does `re.findall("\bcat\b", "the cat sat")` return `[]` instead of `['cat']`?
```python
import re
print(re.findall("\bcat\b", "the cat sat"))
````

*Fix & Explanation:* Without the `r` raw-string prefix, `\b` is interpreted by Python as an ASCII backspace character instead of a regex word boundary!

### Section 7 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. What exception does an iterator's `__next__()` raise when no items remain? — (A) `IndexError` | (B) `StopIteration` | (C) `EOFError` | (D) `KeyError` *(Ans: **B** — `StopIteration` cleanly terminates `for` loops and `list()` consumption.)*
2. What is the main advantage of a generator expression `(x*x for x in range(10**7))`? — (A) Supports indexing `g[5]` | (B) Evaluates lazily in O(1) memory | (C) Can be iterated multiple times | (D) Runs on GPU *(Ans: **B** — Generator expressions yield one item on demand without allocating the full sequence in RAM.)*
3. Why should you decorate a decorator's inner wrapper with `@functools.wraps(fn)`? — (A) Required for `*args` | (B) Preserves the wrapped function's `__name__` and `__doc__` | (C) Caches return values | (D) Prevents exceptions *(Ans: **B** — `@wraps` copies function metadata so debugging and docs still report the original function name.)*
4. In `@contextlib.contextmanager`, why must cleanup go inside `finally:` after `yield`? — (A) Faster execution | (B) Ensures cleanup runs even if an exception is raised inside the `with` block | (C) Required for syntax | (D) Suppresses all errors *(Ans: **B** — Exceptions inside `with` are thrown at `yield`, bypassing code after `yield` unless protected by `finally:`.)*
5. Why should Python regex patterns always use raw strings (`r'...'`)? — (A) Raw strings run 10x faster | (B) Prevents Python from interpreting backslashes like `\b` or `\n` before `re` sees them | (C) Required by `re.compile` | (D) Raw strings are mutable *(Ans: **B** — Raw strings pass `\d`, `\b`, `\s` verbatim to the regex engine.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* `yield from sub` -> Delegates yielding elements from a nested iterable; `@functools.wraps(fn)` -> Preserves original function metadata on a decorator wrapper; `itertools.islice` -> Lazily slices any iterator or infinite generator; `re.fullmatch` -> Validates that the entire string matches a regex pattern
* *Lego Code-Block Puzzle:* Order the blocks to create an exception-safe `@contextmanager`. (Correct block order: `[1, 3, 2, 0]`)

**Mini-Project — Streaming Log Pipeline with Custom Generators, Decorators & Regex Parser:** Build a zero-copy streaming log pipeline combining a custom `with` timer context manager, `@count_calls` metrics decorator, regex named-group line parser, and `yield`-based filter/aggregator.

* Parse lines lazily with a `yield` generator and `re.compile` named groups.
* Wrap the pipeline entry with a `@contextmanager` timer and a `@wraps` metrics decorator.
* Use `itertools.islice` to preview the top-N error events in $O(1)$ memory.
* Mask sensitive tokens (emails/phones) via `re.sub` before writing output.

## Section 8: Concurrency, AsyncIO & Virtual Environments

*Advanced Certification Tier · Level 4 — Advanced · Medium–Hard · \~115 mins*

### PY-8.1: Concurrency vs. Parallelism & Python's GIL Mental Model

**Difficulty:** Medium | **Duration:** 17 min | **Objective:** Choose the right Python execution model (`asyncio`, `threading`, or `multiprocessing`) based on I/O-bound vs. CPU-bound workloads.

**Why It Matters:** Concurrency is one chef juggling three boiling pots so nobody waits idle (great for I/O); parallelism is hiring four chefs in separate kitchens chopping simultaneously (needed for heavy CPU work). *Real-world use:* Backend APIs handle thousands of simultaneous network sockets via `asyncio`, while image/ML preprocessing scales across CPU cores with `multiprocessing`.

**Core Concept:** In standard CPython, the **Global Interpreter Lock (GIL)** allows only one thread to execute Python bytecode at a time—meaning Python threads do NOT speed up pure-Python CPU loops, though they DO release the GIL during blocking I/O (network/disk). Rule of thumb: **High-volume I/O** -> `asyncio`; **Blocking legacy I/O** -> `ThreadPoolExecutor`; **Heavy CPU math** -> `ProcessPoolExecutor` (or NumPy/C extensions that release the GIL).

**Visual Trace Spec (`concurrency-decision-matrix`):**

* Step 1 — **Profile Bottleneck**: Measure whether task waits on I/O or saturates CPU.
* Step 2 — **I/O-Bound Choice**: Use `asyncio` (many sockets, cooperative) or `ThreadPoolExecutor` (blocking libs).
* Step 3 — **CPU-Bound Choice**: Use `ProcessPoolExecutor` (separate OS processes, separate GILs).

**Syntax & Code Example:**

```python
def choose_model(workload: str, sockets: int) -> str:
    if workload == "cpu":
        return "ProcessPoolExecutor"
    if sockets > 100:
        return "asyncio"
    return "ThreadPoolExecutor"

print(choose_model("cpu", 1))
print(choose_model("io", 500))
```

* Line 2: CPU-bound Python tasks bypass the GIL with separate OS processes.
* Line 4: Hundreds/thousands of network connections scale best with `asyncio`.
* Line 6: Moderate blocking I/O fits `ThreadPoolExecutor` cleanly.

**Common Mistake — Spawning 16 threads for a pure-Python CPU loop expecting a 16x speedup:** Because of the GIL, pure-Python CPU threads take turns on one core and add context-switch overhead.

```python
# Avoid:
# Pure-Python CPU crunching in threads hits GIL contention!
# ThreadPoolExecutor(max_workers=16).map(heavy_python_math, items)
# Use:
# Use ProcessPoolExecutor (or vectorized NumPy) for CPU-bound work
# ProcessPoolExecutor().map(heavy_python_math, items)
```

**Quick Check (Active Recall):**

1. Which concurrency model is best for crunching primes across 8 CPU cores in pure Python? — (A) `asyncio` | (B) `threading` | (C) `multiprocessing` (`ProcessPoolExecutor`) | (D) A single `for` loop\
   *Answer:* **C** — Separate processes have independent Python interpreters and GILs, achieving true multi-core parallelism.
2. Why do Python threads still speed up HTTP downloads despite the GIL? — (A) HTTP ignores Python | (B) CPython releases the GIL while a thread waits on OS socket/disk I/O | (C) Threads disable the GIL globally | (D) Downloads use zero CPU\
   *Answer:* **B** — Blocking OS I/O syscalls release the GIL so other threads can run while waiting.

**Graduated Coding Practice:**

* **\[Easy\] Workload Router Classifier:** Read `<type> <concurrency>` (`cpu` or `io`, integer count). Print `PROCESS` for `cpu`, `ASYNCIO` for `io` with count `>= 100`, else `THREADS`. *(Input: One line `type count`. Output: `PROCESS`, `ASYNCIO`, or `THREADS`. Constraints: count >= 1.)*
  * Sample 1: Input `cpu 4` -> Output `PROCESS`
  * Sample 2: Input `io 250` -> Output `ASYNCIO`
  * *Hints:* Check `kind == 'cpu'` first, then `int(cnt) >= 100`.

  ```python
  
  ```

kind, cnt = input().split() if kind == "cpu": print("PROCESS") elif int(cnt) >= 100: print("ASYNCIO") else: print("THREADS")

````
- **[Medium] Amdahl's Law Speedup Estimator:** Given parallelizable fraction `p` (float `0..1`) and core count `n` (int `>= 1`), compute Amdahl's theoretical max speedup $S = \frac{1}{(1 - p) + p / n}$ rounded to 2 decimal places. *(Input: One line `p n`. Output: Speedup rounded to 2 decimals. Constraints: 0.0 <= p <= 1.0, 1 <= n <= 1024.)*
- Sample 1: Input `0.8 4` -> Output `2.50`
- Sample 2: Input `0.5 2` -> Output `1.33`
- *Hints:* `speedup = 1.0 / ((1.0 - p) + (p / n))`.
```python
p_s, n_s = input().split()
p, n = float(p_s), int(n_s)
speedup = 1.0 / ((1.0 - p) + (p / n))
print(f"{speedup:.2f}")
````

* **\[Hard\] Wall-Clock Time Savings Simulator:** Given `tasks`, `io_ms_per_task`, and `workers` on one line, compute sequential time (`tasks * io_ms`) and concurrent batch time (`ceil(tasks / workers) * io_ms`), printing `<seq_ms> <conc_ms>`. *(Input: Three integers `tasks io_ms workers`. Output: `seq_ms conc_ms`. Constraints: 1 <= tasks, io_ms, workers <= 10^5.)*
  * Sample 1: Input `10 100 4` -> Output `1000 300`
  * Sample 2: Input `5 50 10` -> Output `250 50`
  * *Hints:* `batches = (tasks + workers - 1) // workers`.

  ```python
  
  ```

tasks, ms, workers = map(int, input().split()) seq = tasks \* ms conc = ((tasks + workers - 1) // workers) \* ms print(seq, conc)

````
**Debugging Drill (Spot & Fix the Bug):** Why did switching a pure-Python Fibonacci cruncher from 1 thread to 4 threads make it slightly SLOWER?
```python
# 4 threads fighting over the GIL for CPU-bound Python bytecode
````

*Fix & Explanation:* CPython's GIL allows only one thread to execute Python bytecode at a time; use `ProcessPoolExecutor` for true multi-core CPU parallelism.

### PY-8.2: Multithreading with `ThreadPoolExecutor` & `threading.Lock`

**Difficulty:** Medium–Hard | **Duration:** 19 min | **Objective:** Run concurrent I/O jobs cleanly using `ThreadPoolExecutor` and eliminate race conditions with `threading.Lock`.

**Why It Matters:** A `ThreadPoolExecutor` is a managed call center with a fixed number of agents; a `threading.Lock` is a talking stick ensuring only one agent updates a shared ledger at a time. *Real-world use:* Parallelizing blocking database queries, S3 uploads, and legacy `requests` HTTP calls safely.

**Core Concept:** Prefer `concurrent.futures.ThreadPoolExecutor(max_workers=...)` inside a `with` block over raw `threading.Thread` management. Use `executor.map(fn, items)` to collect results in input order, or `executor.submit()` + `as_completed()` for streaming completions. When multiple threads mutate shared state, protect the critical section with `with lock:` to prevent lost-update race conditions.

**Visual Trace Spec (`thread-pool-timeline`):**

* Step 1 — **Submit 4 Jobs**: `ThreadPoolExecutor(max_workers=2)` starts Job 1 & Job 2.
* Step 2 — **Acquire `with lock:`**: Worker updates shared counter safely without lost increments.
* Step 3 — **Shutdown & Collect**: `with` block waits for all futures to finish cleanly.

**Syntax & Code Example:**

```python
from concurrent.futures import ThreadPoolExecutor
import threading

lock = threading.Lock()
completed = 0

def work(x: int) -> int:
    global completed
    with lock:
        completed += 1
    return x * x

with ThreadPoolExecutor(max_workers=3) as pool:
    results = list(pool.map(work, [1, 2, 3, 4]))
print(results, completed)
```

* Line 4: Creates a `Lock` to protect shared `completed` counter.
* Line 9: `with lock:` guarantees automatic release even if an exception occurs.
* Line 13: `pool.map` preserves input order `[1, 4, 9, 16]`.

**Common Mistake — Calling `lock.acquire()` manually without `with lock:`, risking deadlock on exception:** Manual acquire/release leaks the lock if an exception jumps over `release()`; always use `with lock:`.

```python
# Avoid:
lock.acquire()
process()  # If this raises, lock is NEVER released -> deadlock!
lock.release()
# Use:
with lock:
    process()  # Lock is ALWAYS released on exit
```

**Quick Check (Active Recall):**

1. Does `pool.map(fn, [1, 2, 3])` return results in completion order or original input order? — (A) Random order | (B) Completion order | (C) Original input order | (D) Reverse order\
   *Answer:* **C** — `executor.map()` preserves the exact order of the input iterable; use `as_completed()` for completion order.
2. What does `with lock:` guarantee if an exception fires inside the critical section? — (A) The lock remains locked | (B) The lock is automatically released before the exception propagates | (C) The thread restarts | (D) The exception is swallowed\
   *Answer:* **B** — `Lock` implements the context manager protocol, releasing cleanly in `__exit__`.

**Graduated Coding Practice:**

* **\[Easy\] Threaded Square Mapper:** Read space-separated integers and compute their squares using `ThreadPoolExecutor(max_workers=2).map(...)`. Print the squares space-separated. *(Input: One line of integers. Output: Space-separated squares. Constraints: 1 <= len <= 50.)*
  * Sample 1: Input `1 2 3 4` -> Output `1 4 9 16`
  * Sample 2: Input `-3 0 5` -> Output `9 0 25`
  * *Hints:* `with ThreadPoolExecutor(max_workers=2) as pool: res = list(pool.map(lambda x: x * x, nums))`.

  ```python
  
  ```

from concurrent.futures import ThreadPoolExecutor nums = list(map(int, input().split())) with ThreadPoolExecutor(max_workers=2) as pool: res = list(pool.map(lambda x: x \* x, nums)) print(" ".join(map(str, res)))

````
- **[Medium] Thread-Safe Shared Counter:** Read `workers` and `increments_per_worker` on one line. Launch `workers` tasks in a `ThreadPoolExecutor` where each increments a shared counter `increments_per_worker` times protected by `threading.Lock`, and print the final counter. *(Input: Two integers `workers increments`. Output: Exact product `workers * increments`. Constraints: 1 <= workers <= 8, 1 <= increments <= 1000.)*
- Sample 1: Input `4 250` -> Output `1000`
- Sample 2: Input `2 50` -> Output `100`
- *Hints:* Hold a `state = {'n': 0}` dict and update inside `with lock:`.
```python
from concurrent.futures import ThreadPoolExecutor
import threading

w, inc = map(int, input().split())
lock = threading.Lock()
state = {"n": 0}

def bump(_: int) -> None:
  for _ in range(inc):
      with lock:
          state["n"] += 1

with ThreadPoolExecutor(max_workers=w) as pool:
  list(pool.map(bump, range(w)))
print(state["n"])
````

* **\[Hard\] Resilient Future Collector (`submit` + exception handling):** Read space-separated integer tokens (some may be `0`). Submit `lambda x: 100 // x` for each token to `ThreadPoolExecutor`, catching `ZeroDivisionError` on `future.result()` as `'ERR'`, and print results in input order space-separated. *(Input: One line of integers. Output: Space-separated results or `ERR`. Constraints: 1 <= len <= 50.)*
  * Sample 1: Input `4 0 10` -> Output `25 ERR 10`
  * Sample 2: Input `0 0` -> Output `ERR ERR`
  * *Hints:* `futs = [pool.submit(lambda x: 100 // x, n) for n in nums]`.

  ```python
  
  ```

from concurrent.futures import ThreadPoolExecutor nums = list(map(int, input().split())) with ThreadPoolExecutor(max_workers=4) as pool: futs = \[pool.submit(lambda x: 100 // x, n) for n in nums\] out = \[\] for f in futs: try: out.append(str(f.result())) except ZeroDivisionError: out.append("ERR") print(" ".join(out))

````
**Debugging Drill (Spot & Fix the Bug):** Why does this snippet hang forever when `deadlock_demo` runs?
```python
import threading
lock = threading.Lock()
def f():
  with lock:
      with lock:  # Non-reentrant Lock acquired twice by same thread!
          print('hi')
````

*Fix & Explanation:* `threading.Lock` is non-reentrant: acquiring it twice on the same thread deadlocks forever. Use `RLock` or avoid nested locking.

### PY-8.3: Multiprocessing with `ProcessPoolExecutor` for CPU Workloads

**Difficulty:** Medium–Hard | **Duration:** 18 min | **Objective:** Scale CPU-bound Python algorithms across multiple cores safely with `ProcessPoolExecutor`, picklable top-level functions, and `if __name__ == '__main__':`.

**Why It Matters:** Multiprocessing launches independent kitchen crews in separate buildings: they share no counter space (no GIL contention!), so they communicate by passing sealed boxes (`pickle`) between processes. *Real-world use:* Parallel image resizing, batch PDF rendering, Monte Carlo simulations, and feature extraction across CPU cores.

**Core Concept:** `ProcessPoolExecutor` spawns separate OS Python processes, bypassing the GIL completely. Because processes do NOT share memory, worker functions and arguments must be **picklable** (top-level `def` functions—NOT local `lambda`s!). Always guard process pool creation inside `if __name__ == "__main__":` to prevent recursive fork/spawn bombs on Windows and macOS.

**Visual Trace Spec (`multi-process-cores`):**

* Step 1 — **Main Process**: Chunks work and pickles inputs to Worker 1 & Worker 2.
* Step 2 — **Parallel Execution**: Core 1 & Core 2 run separate Python interpreters with independent GILs.
* Step 3 — **Unpickle Results**: Main process receives and merges completed outputs.

**Syntax & Code Example:**

```python
from concurrent.futures import ProcessPoolExecutor

def count_primes_up_to(n: int) -> int:
    if n < 2:
        return 0
    sieve = [True] * (n + 1)
    sieve[0] = sieve[1] = False
    p = 2
    while p * p <= n:
        if sieve[p]:
            for m in range(p * p, n + 1, p):
                sieve[m] = False
        p += 1
    return sum(sieve)

if __name__ == "__main__":
    with ProcessPoolExecutor(max_workers=2) as pool:
        print(list(pool.map(count_primes_up_to, [10, 50, 100])))
```

* Line 3: Top-level `def` function so `pickle` can serialize it to child processes.
* Line 16: `if __name__ == '__main__':` protects Windows/macOS `spawn` from infinite recursion.
* Line 18: Runs across worker processes and returns `[4, 15, 25]`.

**Common Mistake — Passing a `lambda` to `ProcessPoolExecutor.map()`:** `pickle` serializes functions by module + top-level name; anonymous `lambda` functions cannot be pickled.

```python
# Avoid:
with ProcessPoolExecutor() as pool:
    pool.map(lambda x: x * x, [1, 2, 3])  # PicklingError: Can't pickle <lambda>!
# Use:
def square(x: int) -> int:
    return x * x
if __name__ == "__main__":
    with ProcessPoolExecutor() as pool:
        list(pool.map(square, [1, 2, 3]))
```

**Quick Check (Active Recall):**

1. Why is `if __name__ == '__main__':` mandatory around `ProcessPoolExecutor()` on Windows and macOS? — (A) Syntax requirement | (B) Child processes re-import the script; without the guard they spawn infinite recursive pools | (C) It enables `lambda` pickling | (D) It disables the GIL\
   *Answer:* **B** — On `spawn` start methods (default on Windows/macOS), each child imports the main module from top to bottom.
2. If a worker process mutates a global list `RESULTS.append(1)`, does the parent process see `1`? — (A) Yes, always | (B) No—each process has its own isolated memory space; return values instead | (C) Only on Linux | (D) Only with `threading.Lock`\
   *Answer:* **B** — Processes do not share memory; communicate results via return values, `Queue`, or shared memory.

**Graduated Coding Practice:**

* **\[Easy\] Picklable Worker Function Refactor:** Define a top-level picklable function `sum_squares(n: int) -> int` returning $\sum_{i=1}^n i^2$. Read space-separated integers `ns`, apply `sum_squares` to each, and print results space-separated. *(Input: One line of integers. Output: Space-separated sums of squares. Constraints: 1 <= n <= 10^4.)*
  * Sample 1: Input `1 2 3` -> Output `1 5 14`
  * Sample 2: Input `4 5` -> Output `30 55`
  * *Hints:* `return n * (n + 1) * (2 * n + 1) // 6` or `sum(i * i for i in range(1, n + 1))`.

  ```python
  
  ```

def sum_squares(n: int) -> int: return n \* (n + 1) \* (2 \* n + 1) // 6

if **name** == "**main**": ns = list(map(int, input().split())) print(" ".join(str(sum_squares(n)) for n in ns))

````
- **[Medium] Chunked Work Partitioner:** To minimize IPC overhead, partition `items` into `k` balanced contiguous chunks. Read `k` on line 1 and space-separated tokens on line 2, and print each non-empty chunk joined by `,` on its own line. *(Input: Line 1: `k`; Line 2: tokens. Output: Up to `k` lines of comma-separated chunks. Constraints: 1 <= k <= 20, 1 <= len <= 100.)*
- Sample 1: Input `3 / a b c d e` -> Output `a,b / c,d / e`
- Sample 2: Input `2 / 1 2 3 4` -> Output `1,2 / 3,4`
- *Hints:* `q, r = divmod(len(items), k)` gives exact chunk sizes.
```python
k = int(input())
items = input().split()
q, r = divmod(len(items), k)
pos = 0
for i in range(k):
  sz = q + (1 if i < r else 0)
  if sz > 0:
      print(",".join(items[pos:pos + sz]))
      pos += sz
````

* **\[Hard\] Map-Reduce Word Count:** Implement pure `map_chunk(lines: list[str]) -> dict[str, int]` and `reduce_counts(dicts: list[dict[str, int]]) -> dict[str, int]` (mirroring multi-process map-reduce). Read `n` lines of text, split into 2 chunks, map each, reduce, and print sorted `word:count` pairs. *(Input: Line 1: `n`; next `n` lines of text. Output: Sorted `word:count` lines. Constraints: 1 <= n <= 100.)*
  * Sample 1: Input `2 / py c py / c sql` -> Output `c:2 / py:2 / sql:1`
  * Sample 2: Input `1 / hi hi` -> Output `hi:2`
  * *Hints:* Merge dicts in `reduce_counts` by summing values per key.

  ```python
  
  ```

def map_chunk(lines: list\[str\]) -> dict\[str, int\]: c: dict\[str, int\] = {} for line in lines: for w in line.lower().split(): c\[w\] = c.get(w, 0) + 1 return c

def reduce_counts(parts: list\[dict\[str, int\]\]) -> dict\[str, int\]: merged: dict\[str, int\] = {} for d in parts: for k, v in d.items(): merged\[k\] = merged.get(k, 0) + v return merged

n = int(input()) lines = \[input() for \_ in range(n)\] mid = n // 2 final = reduce_counts(\[map_chunk(lines\[:mid\]), map_chunk(lines\[mid:\])\]) for k in sorted(final): print(f"{k}:{final\[k\]}")

````
**Debugging Drill (Spot & Fix the Bug):** Why does `ProcessPoolExecutor` fail with `AttributeError: Can't pickle local object` here?
```python
from concurrent.futures import ProcessPoolExecutor
def run():
  def helper(x): return x + 1
  with ProcessPoolExecutor() as p:
      return list(p.map(helper, [1, 2]))
````

*Fix & Explanation:* Nested local functions cannot be pickled across processes; move `helper` to module top level.

### PY-8.4: Async Programming Foundations (`async def`, `await`, Event Loop)

**Difficulty:** Medium–Hard | **Duration:** 20 min | **Objective:** Write non-blocking coroutines with `async def`, `await`, and `asyncio.run()`, understanding cooperative multitasking.

**Why It Matters:** An `asyncio` event loop is a chess grandmaster playing 20 boards simultaneously: she makes one move on board 1, doesn't stand there staring while opponent 1 thinks (`await`), and immediately moves to board 2. *Real-world use:* FastAPI async endpoints, WebSocket chat servers, Discord/Telegram bots, and concurrent API scrapers run on `asyncio`.

**Core Concept:** `async def` defines a **coroutine function**; calling it returns a coroutine object without running it until awaited (`await coro`) or scheduled on the event loop (`asyncio.run(main())`). `await` yields control back to the event loop while waiting for I/O. Never call blocking `time.sleep()` inside an `async def`—it freezes the entire event loop! Use `await asyncio.sleep()` instead.

**Visual Trace Spec (`event-loop-scheduler`):**

* Step 1 — **Start Task A**: Runs until `await asyncio.sleep(0.01)` -> yields control.
* Step 2 — **Switch to Task B**: Event loop runs Task B while Task A waits.
* Step 3 — **Resume Task A**: Timer expires -> Event loop resumes Task A to completion.

**Syntax & Code Example:**

```python
import asyncio

async def fetch_item(name: str, delay: float) -> str:
    await asyncio.sleep(delay)
    return f"fetched:{name}"

async def main() -> None:
    res = await fetch_item("users", 0.01)
    print(res)

asyncio.run(main())
```

* Line 3: Defines an async coroutine function.
* Line 4: Non-blocking `await asyncio.sleep` yields control to the event loop.
* Line 11: `asyncio.run(main())` boots the event loop, runs `main()`, and closes it cleanly.

**Common Mistake — Calling a coroutine without `await` (or using blocking `time.sleep`):** Calling an `async def` function only returns a coroutine object; you must `await` it to execute it.

```python
# Avoid:
async def main():
    res = fetch_item("a", 0.1)  # RuntimeWarning: coroutine was never awaited!
    print(res)
# Use:
async def main():
    res = await fetch_item("a", 0.1)
    print(res)
```

**Quick Check (Active Recall):**

1. Why should you NEVER call `time.sleep(5)` inside an `async def` FastAPI handler? — (A) Raises `SyntaxError` | (B) Blocks the entire single-threaded event loop, freezing every other user's request for 5 seconds | (C) It sleeps for 50 seconds | (D) It deletes variables\
   *Answer:* **B** — `asyncio` relies on cooperative yielding; synchronous `time.sleep` blocks the OS thread.
2. Where can the `await` keyword be used? — (A) Anywhere in Python | (B) Only inside an `async def` function | (C) Only inside `for` loops | (D) Only in classes\
   *Answer:* **B** — `await` is only valid inside `async def` coroutines.

**Graduated Coding Practice:**

* **\[Easy\] Async Greeting Coroutine:** Write `async def greet(name: str) -> str` that awaits `asyncio.sleep(0)` and returns `f'Hello, {name}!'`. Read a name and print the result via `asyncio.run(...)`. *(Input: One line `name`. Output: `Hello, <name>!`. Constraints: Use `async def`, `await`, and `asyncio.run`.)*
  * Sample 1: Input `Asha` -> Output `Hello, Asha!`
  * Sample 2: Input `CodeViz` -> Output `Hello, CodeViz!`
  * *Hints:* `asyncio.run(greet(name))` returns the string directly.

  ```python
  
  ```

import asyncio

async def greet(name: str) -> str: await asyncio.sleep(0) return f"Hello, {name}!"

print(asyncio.run(greet(input().strip())))

````
- **[Medium] Chained Async Pipeline:** Write two coroutines: `async def parse_int(s)` (returns `int(s)`) and `async def double_async(x)` (returns `x * 2`). Read an integer string and await them sequentially inside `async def main()`, printing the doubled value. *(Input: One integer string. Output: Doubled integer. Constraints: Both steps must be coroutines.)*
- Sample 1: Input `21` -> Output `42`
- Sample 2: Input `-5` -> Output `-10`
- *Hints:* `n = await parse_int(raw); res = await double_async(n)`.
```python
import asyncio

async def parse_int(s: str) -> int:
  await asyncio.sleep(0)
  return int(s)

async def double_async(x: int) -> int:
  await asyncio.sleep(0)
  return x * 2

async def main(raw: str) -> int:
  val = await parse_int(raw)
  return await double_async(val)

print(asyncio.run(main(input().strip())))
````

* **\[Hard\] Async Generator Stream (`async for`):** Write an async generator `async def countdown(n: int)` that yields `n, n-1, ..., 1` with `await asyncio.sleep(0)` between yields. Consume it with `async for` and print space-separated. *(Input: One positive integer `n`. Output: Countdown space-separated. Constraints: 1 <= n <= 50.)*
  * Sample 1: Input `4` -> Output `4 3 2 1`
  * Sample 2: Input `1` -> Output `1`
  * *Hints:* An `async def` containing `yield` is an async generator consumed with `async for x in countdown(n):`.

  ```python
  
  ```

import asyncio

async def countdown(n: int): for i in range(n, 0, -1): await asyncio.sleep(0) yield i

async def main(n: int) -> None: out = \[str(x) async for x in countdown(n)\] print(" ".join(out))

asyncio.run(main(int(input())))

````
**Debugging Drill (Spot & Fix the Bug):** This code prints `<coroutine object compute at 0x...>` instead of `10`.
```python
import asyncio
async def compute(): return 10
async def main():
  x = compute()
  print(x)
asyncio.run(main())
````

*Fix & Explanation:* Calling `compute()` without `await` returns the unexecuted coroutine object.

### PY-8.5: Concurrent Coroutines: `asyncio.gather`, Timeouts & Semaphores

**Difficulty:** Hard | **Duration:** 21 min | **Objective:** Run coroutines concurrently with `asyncio.gather`, enforce timeouts with `asyncio.wait_for`, and cap concurrency using `asyncio.Semaphore`.

**Why It Matters:** Awaiting 10 API calls in a `for` loop waits for each one sequentially; `asyncio.gather` launches all 10 together, `wait_for` sets a strict egg-timer, and a `Semaphore(5)` acts as a 5-turnstile gate so you don't overwhelm the server. *Real-world use:* Fan-out microservice calls, concurrent web scrapers with polite rate limits, and resilient timeout handling.

**Core Concept:** `await asyncio.gather(*coros)` runs all coroutines concurrently and returns results in **input order** (pass `return_exceptions=True` to prevent one failure from canceling siblings). Wrap slow calls in `await asyncio.wait_for(coro, timeout=...)` to raise `TimeoutError`. Bound concurrent in-flight requests with `sem = asyncio.Semaphore(limit)` and `async with sem:`.

**Visual Trace Spec (`async-fanout-timeline`):**

* Step 1 — **`gather(t1, t2, t3)`**: All 3 tasks start at `t=0` instead of back-to-back.
* Step 2 — **`Semaphore(2)` Gate**: At most 2 tasks run active I/O simultaneously; `t3` waits for a slot.
* Step 3 — **Collect Ordered Results**: Returns `[r1, r2, r3]` in original argument order.

**Syntax & Code Example:**

```python
import asyncio

async def fetch(uid: int) -> str:
    await asyncio.sleep(0.005)
    return f"user-{uid}"

async def main() -> None:
    results = await asyncio.gather(*(fetch(i) for i in [1, 2, 3]))
    print(results)

asyncio.run(main())
```

* Line 3: Simulated async I/O call.
* Line 8: `asyncio.gather` runs all 3 concurrently and returns `['user-1', 'user-2', 'user-3']`.

**Common Mistake — Awaiting inside a `for` loop when you wanted concurrent execution:** `await` pauses the loop until each individual call finishes before starting the next one.

```python
# Avoid:
results = []
for url in urls:
    results.append(await fetch(url))  # Runs SEQUENTIALLY, not concurrently!
# Use:
results = await asyncio.gather(*(fetch(url) for url in urls))  # Runs CONCURRENTLY
```

**Quick Check (Active Recall):**

1. In `await asyncio.gather(coro_a, coro_b)`, if `coro_b` finishes faster than `coro_a`, what order are results returned in? — (A) `[res_b, res_a]` | (B) `[res_a, res_b]` (input order) | (C) Random order | (D) Only `res_b`\
   *Answer:* **B** — `asyncio.gather` always preserves the order of the passed awaitables.
2. What does `asyncio.Semaphore(5)` enforce? — (A) Max 5 total calls ever | (B) At most 5 coroutines inside the `async with sem:` block concurrently | (C) A 5-second timeout | (D) 5 CPU processes\
   *Answer:* **B** — A semaphore caps the number of simultaneously active coroutines—ideal for API rate-limiting.

**Graduated Coding Practice:**

* **\[Easy\] Concurrent `gather` Cube Mapper:** Write `async def cube(x: int) -> int` and use `asyncio.gather` to compute cubes of an input line of integers concurrently. Print space-separated. *(Input: Space-separated integers. Output: Space-separated cubes. Constraints: 1 <= len <= 50.)*
  * Sample 1: Input `1 2 3` -> Output `1 8 27`
  * Sample 2: Input `-2 0 4` -> Output `-8 0 64`
  * *Hints:* `await asyncio.gather(*(cube(x) for x in nums))`.

  ```python
  
  ```

import asyncio

async def cube(x: int) -> int: await asyncio.sleep(0) return x \*\* 3

async def main(nums: list\[int\]) -> None: res = await asyncio.gather(\*(cube(x) for x in nums)) print(" ".join(map(str, res)))

asyncio.run(main(list(map(int, input().split()))))

````
- **[Medium] Timeout-Guarded Coroutine (`wait_for`):** Read `delay_ms` and `timeout_ms` on one line. Run `asyncio.sleep(delay_ms / 1000)` inside `asyncio.wait_for(..., timeout=timeout_ms / 1000)`. Print `DONE` if it finishes in time, else `TIMEOUT`. *(Input: Two integers `delay_ms timeout_ms`. Output: `DONE` or `TIMEOUT`. Constraints: 0 <= delay_ms, timeout_ms <= 50.)*
- Sample 1: Input `5 40` -> Output `DONE`
- Sample 2: Input `40 5` -> Output `TIMEOUT`
- *Hints:* `await asyncio.wait_for(asyncio.sleep(d / 1000), timeout=t / 1000)`.
```python
import asyncio

async def main(d_ms: int, t_ms: int) -> None:
  try:
      await asyncio.wait_for(asyncio.sleep(d_ms / 1000), timeout=t_ms / 1000)
      print("DONE")
  except TimeoutError:
      print("TIMEOUT")

d, t = map(int, input().split())
asyncio.run(main(d, t))
````

* **\[Hard\] Semaphore Concurrency Cap Verifier:** Read `total_tasks` and `cap` on one line. Run `total_tasks` coroutines concurrently via `asyncio.gather` guarded by `asyncio.Semaphore(cap)`. Track the peak simultaneous active count and print `peak <= cap` (`True`) and total completed count. *(Input: Two integers `total_tasks cap`. Output: `True <total_tasks>`. Constraints: 1 <= cap <= total_tasks <= 50.)*
  * Sample 1: Input `10 3` -> Output `True 10`
  * Sample 2: Input `5 1` -> Output `True 5`
  * *Hints:* Update `peak = max(peak, active)` right before `await asyncio.sleep(0)` inside `async with sem:`.

  ```python
  
  ```

import asyncio

async def main(total: int, cap: int) -> None: sem = asyncio.Semaphore(cap) active = 0 peak = 0 done = 0

```
async def worker() -> None:
    nonlocal active, peak, done
    async with sem:
        active += 1
        peak = max(peak, active)
        await asyncio.sleep(0)
        active -= 1
        done += 1

await asyncio.gather(*(worker() for _ in range(total)))
print(peak <= cap, done)
```

tot, c = map(int, input().split()) asyncio.run(main(tot, c))

````
**Debugging Drill (Spot & Fix the Bug):** If one task in `gather` fails, all other tasks' results are lost because `return_exceptions=True` wasn't set.
```python
res = await asyncio.gather(ok_task(), bad_task())
````

*Fix & Explanation:* Setting `return_exceptions=True` returns exception objects inline in the results list instead of aborting the whole batch.

### PY-8.6: Virtual Environments (`venv`), Dependencies & `pyproject.toml`

**Difficulty:** Easy–Medium | **Duration:** 16 min | **Objective:** Isolate project dependencies reproducibly using `python -m venv`, pinned requirements, and modern `pyproject.toml`.

**Why It Matters:** Installing all packages into global Python is like throwing ingredients for five different recipes into one giant pot; a virtual environment gives every project its own clean kitchen counter. *Real-world use:* Reproducible CI builds, Docker containers, and onboarding teammates cleanly without 'works on my machine' dependency clashes.

**Core Concept:** Create an isolated environment per project with `python -m venv .venv`, activate it, and never commit `.venv/` to Git (add it to `.gitignore`). Pin exact versions for deployments (`pip freeze > requirements.txt`) and declare project metadata + dependencies in standard **`pyproject.toml`** (PEP 621). Always run `python -m pip install ...` so `pip` targets the active interpreter.

**Visual Trace Spec (`env-isolation-diagram`):**

* Step 1 — **Create `.venv`**: `python -m venv .venv` creates isolated `bin/python` + `site-packages`.
* Step 2 — **Install Dependencies**: `python -m pip install -r requirements.txt` installs locally only.
* Step 3 — **Git Hygiene**: Commit `pyproject.toml` & lockfile; ignore `.venv/`.

**Syntax & Code Example:**

```python
def parse_requirements(lines: list[str]) -> dict[str, str]:
    deps: dict[str, str] = {}
    for line in lines:
        clean = line.strip()
        if not clean or clean.startswith("#"):
            continue
        if "==" in clean:
            pkg, ver = clean.split("==", 1)
            deps[pkg.strip().lower()] = ver.strip()
    return deps

print(parse_requirements(["# core", "FastAPI==0.115.0", "pytest==8.3.0"]))
```

* Line 5: Ignores blank lines and `#` comments.
* Line 8: Extracts normalized package name and pinned version.
* Line 12: Outputs `{'fastapi': '0.115.0', 'pytest': '8.3.0'}`.

**Common Mistake — Committing the `.venv/` directory to Git:** Virtual environments contain platform-specific binaries and absolute paths; commit dependency manifests instead.

```python
# Avoid:
# git add .  -> commits 30,000 OS-specific files from .venv/!
# Use:
# Add `.venv/` to .gitignore and commit only pyproject.toml / requirements.txt
```

**Quick Check (Active Recall):**

1. Why is `python -m pip install pkg` preferred over bare `pip install pkg`? — (A) Shorter to type | (B) Guarantees packages install into the exact Python interpreter you are running | (C) Skips version checks | (D) Installs globally\
   *Answer:* **B** — On systems with multiple Python installations, bare `pip` can point to a different interpreter than `python`.
2. Which file should be committed to Git instead of `.venv/`? — (A) `__pycache__/` | (B) `pyproject.toml` / `requirements.txt` | (C) `.venv/lib/` | (D) `.pyc` files\
   *Answer:* **B** — Dependency manifests let anyone recreate `.venv` cleanly on any OS.

**Graduated Coding Practice:**

* **\[Easy\] Requirements Version Extractor:** Read `n` lines of a `requirements.txt` file (may include comments `#` and blank lines). Print sorted `<pkg>: <version>` for every `pkg==version` pinned line. *(Input: Line 1: `n`; next `n` lines. Output: Sorted `pkg: version` lines. Constraints: 1 <= n <= 50.)*
  * Sample 1: Input `3 / # deps / pytest==8.3.0 / numpy==2.1.0` -> Output `numpy: 2.1.0 / pytest: 8.3.0`
  * Sample 2: Input `1 / requests==2.32.0` -> Output `requests: 2.32.0`
  * *Hints:* Skip empty lines and lines starting with `#`.

  ```python
  
  ```

n = int(input()) deps: dict\[str, str\] = {} for \_ in range(n): line = input().strip() if line and not line.startswith("#") and "==" in line: p, v = line.split("==", 1) deps\[p.strip().lower()\] = v.strip() for p in sorted(deps): print(f"{p}: {deps\[p\]}")

````
- **[Medium] Dependency Drift Detector:** Read `n` pinned lines for Env A, then `m` pinned lines for Env B (`pkg==ver`). Print sorted package names that exist in both environments with DIFFERENT versions (or `IN_SYNC`). *(Input: Line 1: `n`; `n` lines; `m`; `m` lines. Output: Sorted drifted package names space-separated or `IN_SYNC`. Constraints: 1 <= n, m <= 50.)*
- Sample 1: Input `2 / numpy==1.26.0 / pandas==2.2.0 / 2 / numpy==2.0.0 / pandas==2.2.0` -> Output `numpy`
- Sample 2: Input `1 / pytest==8.0.0 / 1 / pytest==8.0.0` -> Output `IN_SYNC`
- *Hints:* `drift = sorted(k for k in (a.keys() & b.keys()) if a[k] != b[k])`.
```python
def read_env() -> dict[str, str]:
  d: dict[str, str] = {}
  for _ in range(int(input())):
      p, v = input().strip().split("==", 1)
      d[p.lower()] = v
  return d

a = read_env()
b = read_env()
drift = sorted(k for k in (a.keys() & b.keys()) if a[k] != b[k])
print(" ".join(drift) if drift else "IN_SYNC")
````

* **\[Hard\] Unpinned Dependency Auditor:** Read `n` dependency spec lines (e.g., `numpy==2.1.0`, `requests>=2.0`, `flask`). Flag any line NOT strictly pinned with `==` as unpinned. Print `PASS` if all are pinned, else `UNPINNED: <sorted_names>`. *(Input: Line 1: `n`; next `n` spec lines. Output: `PASS` or `UNPINNED: ...`. Constraints: 1 <= n <= 50.)*
  * Sample 1: Input `3 / numpy==2.1.0 / requests>=2.0 / flask` -> Output `UNPINNED: flask requests`
  * Sample 2: Input `2 / pytest==8.3.0 / ruff==0.6.0` -> Output `PASS`
  * *Hints:* If `'==' not in line`: extract name with `re.split(r'[<>=!~]', line)[0].strip().lower()`.

  ```python
  
  ```

import re n = int(input()) unpinned = \[\] for \_ in range(n): line = input().strip() if not line or line.startswith("#"): continue if "==" not in line: name = re.split(r"\[<>=!\~\]", line)\[0\].strip().lower() unpinned.append(name) if not unpinned: print("PASS") else: print("UNPINNED: " + " ".join(sorted(unpinned)))

````
**Debugging Drill (Spot & Fix the Bug):** Why did `pip install fastapi` succeed in the terminal, yet `python app.py` raised `ModuleNotFoundError: No module named 'fastapi'`?
```python
# Installed with global `pip`, but ran with `.venv/bin/python`!
````

*Fix & Explanation:* Using `python -m pip install ...` ensures `pip` installs into the exact same Python environment that executes `app.py`.

### Section 8 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. Why does `ThreadPoolExecutor` NOT speed up pure-Python CPU-heavy loops in CPython? — (A) Threads cannot run math | (B) The Global Interpreter Lock (GIL) allows only one thread to execute Python bytecode at a time | (C) Threads share no variables | (D) Python has no `threading` module *(Ans: **B** — Use `ProcessPoolExecutor` for CPU-bound Python work so each process gets its own interpreter and GIL.)*
2. What happens if you call `time.sleep(2)` inside an `async def` coroutine? — (A) Yields to other coroutines | (B) Blocks the entire event loop thread for 2 seconds | (C) Raises `SyntaxError` | (D) Converts automatically to `asyncio.sleep` *(Ans: **B** — Always use `await asyncio.sleep(2)` so the event loop stays responsive.)*
3. Why does `ProcessPoolExecutor.map(lambda x: x+1, items)` fail? — (A) `map` doesn't accept functions | (B) Anonymous `lambda` functions cannot be pickled across OS processes | (C) Numbers cannot be pickled | (D) Only 1 worker is allowed *(Ans: **B** — Define a top-level `def` function so `pickle` can reference it in child processes.)*
4. Which primitive limits concurrent in-flight coroutines to at most `N` at once? — (A) `asyncio.gather` | (B) `asyncio.Semaphore(N)` | (C) `asyncio.run` | (D) `threading.Barrier` *(Ans: **B** — `async with asyncio.Semaphore(N):` caps simultaneous executions cleanly.)*
5. Which command guarantees `pip` installs into the active Python interpreter? — (A) `sudo pip install` | (B) `python -m pip install` | (C) `venv install` | (D) `import pip` *(Ans: **B** — `python -m pip` invokes the `pip` module belonging to that exact `python` executable.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* `ProcessPoolExecutor` -> Bypasses the GIL for multi-core CPU-bound Python; `asyncio.gather` -> Runs multiple coroutines concurrently in input order; `with threading.Lock():` -> Prevents race conditions on shared mutable state; `pyproject.toml` -> Standard manifest for Python project metadata & dependencies
* *Lego Code-Block Puzzle:* Order the blocks to run 3 async fetch coroutines concurrently with `asyncio.gather`. (Correct block order: `[1, 3, 2, 0]`)

**Mini-Project — Async Multi-Source Job Fetcher & Rate-Limited Worker Pool:** Build an async concurrent fetcher using `asyncio.gather`, `asyncio.Semaphore(5)` rate limiting, `asyncio.wait_for` per-job timeouts, and graceful partial-failure reporting (`return_exceptions=True`).

* Fetch a batch of simulated endpoints concurrently with `asyncio.gather(..., return_exceptions=True)`.
* Enforce a max concurrency cap via `asyncio.Semaphore` and per-task timeout via `asyncio.wait_for`.
* Separate successes from timeouts/errors and print a clean latency & status summary.
* Include a `requirements.txt` / `pyproject.toml` snippet documenting environment isolation.

## Section 9: Data Science Stack: NumPy, Pandas & Matplotlib

*Advanced Certification Tier · Level 4 — Advanced · Medium–Hard · \~115 mins*

### PY-9.1: NumPy Arrays (`ndarray`), Shapes, Dtypes & Vectorization

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Replace slow Python loops with vectorized NumPy `ndarray` operations and inspect `.shape`, `.dtype`, and `.ndim`.

**Why It Matters:** A Python list is a necklace of separately boxed objects; a NumPy `ndarray` is a contiguous slab of raw C numbers in RAM so your CPU can process 8 numbers per clock cycle using SIMD vector instructions. *Real-world use:* Image tensors, financial simulations, signal processing, and every deep learning framework (PyTorch/TensorFlow) build on NumPy's array model.

**Core Concept:** A NumPy `ndarray` stores homogeneous elements of one fixed `dtype` (`int64`, `float64`) in contiguous memory. **Vectorization** applies arithmetic (`a * 2 + b`, `np.sqrt(a)`) element-wise in compiled C loops—often 20x–100x faster than Python `for` loops. Inspect dimensions with `.shape`, `.ndim`, and `.size`, and reshape arrays without copying via `.reshape(r, c)`.

**Visual Trace Spec (`contiguous-tensor-layout`):**

* Step 1 — **Allocate `a = np.array([1, 2, 3, 4])`**: Contiguous `int64` block, `shape=(4,)`, `ndim=1`.
* Step 2 — **Vectorized `a * 10`**: Compiled C loop produces `[10, 20, 30, 40]` with zero Python loop overhead.
* Step 3 — **`a.reshape(2, 2)`**: View with `shape=(2, 2)` over the same memory buffer.

**Syntax & Code Example:**

```python
import numpy as np

a = np.arange(1, 7)
mat = a.reshape(2, 3)
scaled = mat * 10
print(mat.shape, mat.dtype)
print(scaled)
```

* Line 3: `np.arange(1, 7)` creates `[1, 2, 3, 4, 5, 6]`.
* Line 4: Reshapes into a `2x3` matrix.
* Line 5: Vectorized multiplication scales every element in C.

**Common Mistake — Forgetting that NumPy slices return VIEWS, not independent copies:** Unlike Python list slicing, NumPy slicing returns a zero-copy memory view for performance; call `.copy()` when isolation is needed.

```python
# Avoid:
import numpy as np
a = np.array([1, 2, 3, 4])
s = a[:2]
s[0] = 99  # Mutates `a[0]` to 99 too!
# Use:
import numpy as np
a = np.array([1, 2, 3, 4])
s = a[:2].copy()
s[0] = 99  # `a` stays [1, 2, 3, 4]
```

**Quick Check (Active Recall):**

1. If `a = np.array([10, 20, 30]); v = a[1:]; v[0] = 99`, what is `a[1]`? — (A) 20 | (B) 99 | (C) 10 | (D) ValueError\
   *Answer:* **B** — NumPy slices are views sharing the underlying buffer, so mutating `v[0]` mutates `a[1]`.
2. Why are vectorized NumPy operations dramatically faster than Python `for` loops? — (A) NumPy uses fewer decimals | (B) Operations execute in compiled C loops over contiguous typed memory without Python object overhead | (C) NumPy skips bounds checks | (D) NumPy runs on the network\
   *Answer:* **B** — Contiguous fixed-dtype memory eliminates per-element Python boxing/unboxing and interpreter dispatch.

**Graduated Coding Practice:**

* **\[Easy\] Vectorized Celsius to Fahrenheit:** Read space-separated Celsius floats into a NumPy array, convert to Fahrenheit in one vectorized expression (`c * 9 / 5 + 32`), and print rounded to 1 decimal space-separated. *(Input: One line of floats. Output: Space-separated Fahrenheit values. Constraints: Use NumPy vectorized arithmetic.)*
  * Sample 1: Input `0 20 100` -> Output `32.0 68.0 212.0`
  * Sample 2: Input `-40 37` -> Output `-40.0 98.6`
  * *Hints:* `f = c * 9 / 5 + 32`.

  ```python
  
  ```

import numpy as np c = np.array(list(map(float, input().split()))) f = c \* 9 / 5 + 32 print(" ".join(f"{x:.1f}" for x in f))

````
- **[Medium] Z-Score Normalization:** Read space-separated floats into `arr`. Compute standardized z-scores `(arr - arr.mean()) / arr.std()` (or all zeros if `std == 0`) and print formatted to 2 decimals. *(Input: One line of floats. Output: Space-separated z-scores. Constraints: 1 <= len <= 10^4.)*
- Sample 1: Input `10 20 30` -> Output `-1.22 0.00 1.22`
- Sample 2: Input `5 5 5` -> Output `0.00 0.00 0.00`
- *Hints:* Check `std = arr.std()`; if `std == 0`, return `np.zeros_like(arr)`.
```python
import numpy as np
arr = np.array(list(map(float, input().split())))
std = arr.std()
z = np.zeros_like(arr) if std == 0 else (arr - arr.mean()) / std
print(" ".join(f"{x:.2f}" for x in z))
````

* **\[Hard\] Cosine Similarity Between Two Vectors:** Read two lines of space-separated floats `a` and `b`. Compute cosine similarity $\frac{a \cdot b}{\|a\| \|b\|}$ using `np.dot` and `np.linalg.norm`, printing to 4 decimals. *(Input: Two lines of floats. Output: Cosine similarity to 4 decimals. Constraints: Non-zero vectors of equal length.)*
  * Sample 1: Input `1 0 / 0 1` -> Output `0.0000`
  * Sample 2: Input `3 4 / 6 8` -> Output `1.0000`
  * *Hints:* `sim = np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))`.

  ```python
  
  ```

import numpy as np a = np.array(list(map(float, input().split()))) b = np.array(list(map(float, input().split()))) sim = np.dot(a, b) / (np.linalg.norm(a) \* np.linalg.norm(b)) print(f"{sim:.4f}")

````
**Debugging Drill (Spot & Fix the Bug):** Why does `a[0] = 3.7` silently truncate to `3`?
```python
import numpy as np
a = np.array([1, 2, 3])
a[0] = 3.7
print(a)
````

*Fix & Explanation:* `a` was inferred as `int64`, so assigning a float truncated it to `3`. Specify `dtype=float` when decimals are needed.

### PY-9.2: NumPy Boolean Masks, Broadcasting & Axis Aggregations

**Difficulty:** Medium–Hard | **Duration:** 19 min | **Objective:** Filter arrays with boolean masks (`&`, `|`), apply broadcasting across shapes, and aggregate along `axis=0` vs. `axis=1`.

**Why It Matters:** A boolean mask is a stencil placed over a grid—only cells where the stencil says `True` shine through. Broadcasting stretches a 1D row automatically across every row of a 2D matrix without copying data. *Real-world use:* Feature scaling per column (`axis=0`), thresholding sensor outliers, and batch neural-network bias addition.

**Core Concept:** Combine boolean masks with bitwise `&`, `|`, `~` wrapped in parentheses: `arr[(arr > 10) & (arr < 50)]` (never Python's `and`/`or`!). **Broadcasting** aligns shapes from the right: dimensions match if equal or one of them is `1` (e.g., `(3, 4) + (4,)` broadcasts cleanly). For 2D matrices, `axis=0` collapses down rows (one result per column), while `axis=1` collapses across columns (one result per row).

**Visual Trace Spec (`broadcast-axis-grid`):**

* Step 1 — **Matrix `M` `(2, 3)`**: `[[1, 2, 3], [4, 5, 6]]`.
* Step 2 — **`M.sum(axis=0)`**: Collapses rows -> column sums `[5, 7, 9]`.
* Step 3 — **`M - M.mean(axis=0)`**: Broadcasts `(3,)` mean across both rows cleanly.

**Syntax & Code Example:**

```python
import numpy as np

m = np.array([[10, 20, 30], [40, 50, 60]])
col_means = m.mean(axis=0)
row_sums = m.sum(axis=1)
filtered = m[(m >= 20) & (m <= 50)]
print(col_means, row_sums, filtered)
```

* Line 4: `axis=0` computes mean of each column `[25., 35., 45.]`.
* Line 5: `axis=1` computes sum of each row `[60, 150]`.
* Line 6: Boolean mask with `&` and parentheses extracts `[20, 30, 40, 50]`.

**Common Mistake — Using Python `and`/`or` instead of `&`/`|` on NumPy boolean arrays:** Python's `and` expects a single boolean; element-wise array logic requires `&` and `|` with parentheses.

```python
# Avoid:
mask = (arr > 0) and (arr < 10)  # ValueError: truth value of an array is ambiguous!
# Use:
mask = (arr > 0) & (arr < 10)
```

**Quick Check (Active Recall):**

1. For a `4 x 3` NumPy matrix `M`, what is the shape of `M.mean(axis=0)`? — (A) `(4,)` | (B) `(3,)` | (C) `(4, 3)` | (D) `()`\
   *Answer:* **B** — `axis=0` collapses the 4 rows, leaving one mean for each of the 3 columns: shape `(3,)`.
2. Can a `(3, 4)` array be added to a `(3, 1)` array via broadcasting? — (A) No, shapes must be identical | (B) Yes—dimension `1` stretches across `4` to produce `(3, 4)` | (C) Only after `.flatten()` | (D) Raises `ValueError`\
   *Answer:* **B** — Right-aligned dimensions `(3, 4)` and `(3, 1)` are compatible because `1` broadcasts to `4`.

**Graduated Coding Practice:**

* **\[Easy\] Outlier Clipper with Boolean Mask:** Read `low high` on line 1 and space-separated ints on line 2. Replace values `< low` with `low` and `> high` with `high` using NumPy masking or `np.clip`, and print space-separated. *(Input: Line 1: `low high`; Line 2: ints. Output: Clipped space-separated ints. Constraints: low <= high.)*
  * Sample 1: Input `0 100 / -5 50 120 0` -> Output `0 50 100 0`
  * Sample 2: Input `10 20 / 1 15 99` -> Output `10 15 20`
  * *Hints:* `clipped = np.clip(arr, lo, hi)`.

  ```python
  
  ```

import numpy as np lo, hi = map(int, input().split()) arr = np.array(list(map(int, input().split()))) print(" ".join(map(str, np.clip(arr, lo, hi))))

````
- **[Medium] Column-Centered Matrix (Broadcasting):** Read `r c` on line 1 and `r` rows of `c` floats. Subtract each column's mean from that column via broadcasting (`mat - mat.mean(axis=0)`) and print each row formatted to 2 decimals. *(Input: Line 1: `r c`; next `r` lines: floats. Output: `r` lines of centered floats. Constraints: 1 <= r, c <= 20.)*
- Sample 1: Input `2 2 / 1 10 / 3 20` -> Output `-1.00 -5.00 / 1.00 5.00`
- Sample 2: Input `2 1 / 4 / 4` -> Output `0.00 / 0.00`
- *Hints:* `centered = mat - mat.mean(axis=0)`.
```python
import numpy as np
r, c = map(int, input().split())
mat = np.array([list(map(float, input().split())) for _ in range(r)])
centered = mat - mat.mean(axis=0)
for row in centered:
  print(" ".join(f"{x:.2f}" for x in row))
````

* **\[Hard\] Row-Wise Softmax (`keepdims=True`):** Read `r c` and an `r x c` float matrix `X`. Compute numerically stable row-wise softmax ($e^{x - \max(x)} / \sum e^{x - \max(x)}$) using `axis=1, keepdims=True` and print each row to 3 decimals. *(Input: Line 1: `r c`; next `r` lines: floats. Output: `r` lines of probabilities summing to 1.000. Constraints: 1 <= r, c <= 10.)*
  * Sample 1: Input `1 2 / 0 0` -> Output `0.500 0.500`
  * Sample 2: Input `1 3 / 1 2 3` -> Output `0.090 0.245 0.665`
  * *Hints:* `ex = np.exp(x - x.max(axis=1, keepdims=True)); sm = ex / ex.sum(axis=1, keepdims=True)`.

  ```python
  
  ```

import numpy as np r, c = map(int, input().split()) x = np.array(\[list(map(float, input().split())) for \_ in range(r)\]) ex = np.exp(x - x.max(axis=1, keepdims=True)) sm = ex / ex.sum(axis=1, keepdims=True) for row in sm: print(" ".join(f"{v:.3f}" for v in row))

````
**Debugging Drill (Spot & Fix the Bug):** This mask fails with `TypeError` or wrong precedence because parentheses around comparisons were omitted.
```python
import numpy as np
a = np.array([1, 5, 10, 15])
print(a[a > 2 & a < 12])
````

*Fix & Explanation:* In Python, `&` binds tighter than `<` and `>`, so wrap each comparison in parentheses: `(a > 2) & (a < 12)`.

### PY-9.3: Pandas `Series` & `DataFrame`: Loading, Inspecting & Filtering

**Difficulty:** Medium | **Duration:** 19 min | **Objective:** Create, inspect, and slice tabular datasets cleanly using Pandas `DataFrame`, `.loc`, `.iloc`, and boolean filtering.

**Why It Matters:** A Pandas `DataFrame` is a programmable super-spreadsheet backed by NumPy columns—giving you instant column math, labeled row slicing (`.loc`), and SQL-like filtering in a few lines of Python. *Real-world use:* Exploratory data analysis, CSV/Excel ingestion, KPI dashboards, and preparing ML feature tables.

**Core Concept:** A `Series` is a 1D labeled column; a `DataFrame` is a 2D table of aligned `Series`. Inspect datasets with `.head()`, `.info()`, `.shape`, and `.describe()`. Always use explicit **`.loc[row_cond, cols]`** (label-based, inclusive end) or **`.iloc[row_pos, col_pos]`** (integer position-based, exclusive end) rather than chained indexing `df[cond]['col'] = ...`.

**Visual Trace Spec (`dataframe-table-filter`):**

* Step 1 — **Load `DataFrame`**: Columns: `name`, `dept`, `score`.
* Step 2 — **Filter `df['score'] >= 85`**: Produces boolean Series mask.
* Step 3 — **Select `.loc[mask, ['name', 'score']]`**: Returns clean filtered sub-table.

**Syntax & Code Example:**

```python
import pandas as pd

df = pd.DataFrame({
    "name": ["Asha", "Bala", "Chitra"],
    "score": [92, 74, 88],
})
top = df.loc[df["score"] >= 85, ["name", "score"]]
print(top.to_string(index=False))
```

* Line 3: Constructs a `DataFrame` from a dict of columns.
* Line 7: Uses `.loc[row_mask, col_list]` cleanly in one step.
* Line 8: Prints clean table without row index numbers.

**Common Mistake — Using chained indexing `df[df['x'] > 0]['y'] = 1` instead of `.loc`:** Chained brackets can operate on a copy; `.loc[row_mask, col] = val` guarantees in-place assignment on `df`.

```python
# Avoid:
df[df["score"] < 50]["status"] = "Fail"  # May modify a temporary copy, not df!
# Use:
df.loc[df["score"] < 50, "status"] = "Fail"
```

**Quick Check (Active Recall):**

1. Which indexer selects rows by integer position `0..4` regardless of index labels? — (A) `.loc[:4]` | (B) `.iloc[:5]` | (C) `.at[:5]` | (D) `.cols[:5]`\
   *Answer:* **B** — `.iloc` uses 0-based positional slicing (exclusive upper bound), so `:5` selects positions 0 through 4.
2. What does `df.loc[df['price'] > 100, 'name']` return? — (A) A `Series` of names whose price exceeds 100 | (B) A single boolean | (C) Column count | (D) Raises KeyError\
   *Answer:* **A** — Selecting a single column name with `.loc` returns a `Series` of matching values.

**Graduated Coding Practice:**

* **\[Easy\] Filter Passing Students:** Read `n` CSV lines (`name,score`, with header). Load with `pd.read_csv`, filter `score >= 60`, sort by descending `score` (tie-break ascending `name`), and print matching names space-separated (or `NONE`). *(Input: Line 1: `n`; next `n` CSV lines. Output: Space-separated passing names or `NONE`. Constraints: 2 <= n <= 100.)*
  * Sample 1: Input `4 / name,score / Asha,85 / Bala,45 / Dev,92` -> Output `Dev Asha`
  * Sample 2: Input `2 / name,score / Mia,40` -> Output `NONE`
  * *Hints:* `res = df.loc[df['score'] >= 60].sort_values(['score', 'name'], ascending=[False, True])`.

  ```python
  
  ```

import io, pandas as pd n = int(input()) df = pd.read_csv(io.StringIO("\\n".join(input() for \_ in range(n)))) res = df.loc\[df\["score"\] >= 60\].sort_values(\["score", "name"\], ascending=\[False, True\]) names = res\["name"\].tolist() print(" ".join(names) if names else "NONE")

````
- **[Medium] Derived Revenue Column & Top Item:** Read `n` CSV lines (`item,qty,price` with header). Add `revenue = qty * price`, and print `<top_item> <total_revenue:.2f>` where `top_item` has the highest revenue. *(Input: Line 1: `n`; next `n` CSV lines. Output: `<top_item> <total_revenue:.2f>`. Constraints: 2 <= n <= 100.)*
- Sample 1: Input `3 / item,qty,price / Pen,10,5.0 / Book,2,40.0` -> Output `Book 130.00`
- Sample 2: Input `2 / item,qty,price / Cup,3,15.0` -> Output `Cup 45.00`
- *Hints:* `df['revenue'] = df['qty'] * df['price']`.
```python
import io, pandas as pd
n = int(input())
df = pd.read_csv(io.StringIO("\n".join(input() for _ in range(n))))
df["revenue"] = df["qty"] * df["price"]
top = df.loc[df["revenue"].idxmax(), "item"]
print(f"{top} {df['revenue'].sum():.2f}")
````

* **\[Hard\] Safe `.loc` Conditional Tagging:** Read `n` CSV lines (`id,val` with header). Add column `tier` using `.loc`: `'HIGH'` if `val >= 80`, `'MID'` if `50 <= val < 80`, else `'LOW'`. Print counts as `HIGH:<h> MID:<m> LOW:<l>`. *(Input: Line 1: `n`; next `n` CSV lines. Output: `HIGH:<h> MID:<m> LOW:<l>`. Constraints: Use `.loc` (zero chained indexing).)*
  * Sample 1: Input `4 / id,val / 1,90 / 2,60 / 3,30` -> Output `HIGH:1 MID:1 LOW:1`
  * Sample 2: Input `3 / id,val / 1,80 / 2,85` -> Output `HIGH:2 MID:0 LOW:0`
  * *Hints:* Initialize `df['tier'] = 'LOW'`, then assign `'MID'` and `'HIGH'` with `.loc`.

  ```python
  
  ```

import io, pandas as pd n = int(input()) df = pd.read_csv(io.StringIO("\\n".join(input() for \_ in range(n)))) df\["tier"\] = "LOW" df.loc\[(df\["val"\] >= 50) & (df\["val"\] < 80), "tier"\] = "MID" df.loc\[df\["val"\] >= 80, "tier"\] = "HIGH" vc = df\["tier"\].value_counts() print(f"HIGH:{vc.get('HIGH', 0)} MID:{vc.get('MID', 0)} LOW:{vc.get('LOW', 0)}")

````
**Debugging Drill (Spot & Fix the Bug):** Why does `df[df['x'] > 10 and df['y'] < 5]` raise `ValueError: The truth value of a Series is ambiguous`?
```python
res = df[df['x'] > 10 and df['y'] < 5]
````

*Fix & Explanation:* Pandas boolean Series require bitwise `&`/`|` with parentheses around each condition.

### PY-9.4: Data Cleaning: Missing Values (`isna`, `fillna`), Dtypes & Deduplication

**Difficulty:** Medium | **Duration:** 19 min | **Objective:** Clean messy real-world tables by auditing nulls, imputing safely, coercing dirty numeric columns, and dropping duplicates.

**Why It Matters:** Garbage in, garbage out: 70% of real data science is scrubbing missing cells, stray currency symbols, and duplicate rows before any chart or model ever sees the table. *Real-world use:* Cleaning CRM exports, IoT sensor logs with dropouts, and survey spreadsheets.

**Core Concept:** Audit missing values with `df.isna().sum()`. Handle them via `df.dropna(subset=[...])` or `df.fillna({"col": median_val})`. Coerce dirty strings like `"N/A"` into numeric `NaN` with `pd.to_numeric(df["col"], errors="coerce")`. Remove duplicate records deterministically using `df.drop_duplicates(subset=["id"], keep="last")`.

**Visual Trace Spec (`data-cleaning-pipeline`):**

* Step 1 — **Coerce Numerics**: `['100', 'bad', '200']` -> `[100.0, NaN, 200.0]`.
* Step 2 — **Impute Median**: `fillna(150.0)` -> `[100.0, 150.0, 200.0]`.
* Step 3 — **Drop Duplicates**: Keeps unique IDs cleanly.

**Syntax & Code Example:**

```python
import pandas as pd

df = pd.DataFrame({"id": [1, 1, 2], "amt": ["10", "bad", "30"]})
df = df.drop_duplicates(subset=["id"], keep="first").copy()
df["amt"] = pd.to_numeric(df["amt"], errors="coerce")
df["amt"] = df["amt"].fillna(df["amt"].median())
print(df.to_string(index=False))
```

* Line 4: Deduplicates by `id`, keeping first row.
* Line 5: Safely coerces strings to floats (`'bad'` -> `NaN`).
* Line 6: Fills any missing `amt` with the column median.

**Common Mistake — Checking `val == np.nan` (which is ALWAYS `False`!):** By IEEE 754 floating-point rules, `NaN != NaN`; always use `.isna()` or `pd.isna()`.

```python
# Avoid:
import numpy as np
print(np.nan == np.nan)  # False! IEEE 754 rule
# Use:
import pandas as pd
print(pd.isna(float('nan')))  # True
```

**Quick Check (Active Recall):**

1. What does `pd.to_numeric(pd.Series(['5', 'oops']), errors='coerce')` produce? — (A) Raises `ValueError` | (B) `[5.0, NaN]` | (C) `[5, 0]` | (D) `['5', 'oops']`\
   *Answer:* **B** — `errors='coerce'` converts unparseable entries into `NaN` so you can drop or impute them cleanly.
2. Why is the median often preferred over the mean when imputing skewed income/price data? — (A) Median is faster | (B) Median is robust to extreme outliers that skew the mean | (C) Mean doesn't work on floats | (D) Median removes duplicates\
   *Answer:* **B** — A single billionaire outlier heavily distorts the mean but barely moves the median.

**Graduated Coding Practice:**

* **\[Easy\] Coerce & Median-Impute Column:** Read space-separated tokens (numbers or `NA`). Convert via `pd.to_numeric(..., errors='coerce')`, fill `NaN` with the median, and print the sum formatted to 2 decimals. *(Input: One line of mixed numeric/`NA` tokens. Output: Imputed sum to 2 decimals. Constraints: At least one valid number.)*
  * Sample 1: Input `10 NA 30 20` -> Output `80.00`
  * Sample 2: Input `5 5 NA` -> Output `15.00`
  * *Hints:* `s = s.fillna(s.median())`.

  ```python
  
  ```

import pandas as pd s = pd.to_numeric(pd.Series(input().split()), errors="coerce") s = s.fillna(s.median()) print(f"{s.sum():.2f}")

````
- **[Medium] Latest-Record Deduplicator:** Read `n` CSV lines (`uid,score` with header). Drop duplicate `uid`s keeping the LAST occurrence (`keep='last'`), and print `<unique_rows> <mean_score:.2f>`. *(Input: Line 1: `n`; next `n` CSV lines. Output: `count mean`. Constraints: 2 <= n <= 100.)*
- Sample 1: Input `4 / uid,score / 1,50 / 2,80 / 1,90` -> Output `2 85.00`
- Sample 2: Input `3 / uid,score / 7,10 / 7,20` -> Output `1 20.00`
- *Hints:* `clean = df.drop_duplicates(subset=['uid'], keep='last')`.
```python
import io, pandas as pd
n = int(input())
df = pd.read_csv(io.StringIO("\n".join(input() for _ in range(n))))
clean = df.drop_duplicates(subset=["uid"], keep="last")
print(f"{len(clean)} {clean['score'].mean():.2f}")
````

* **\[Hard\] Dirty Currency Column Cleaner:** Read `n` CSV lines (`item,price` with header) where `price` may contain `$`, commas (e.g., `"$1,200.50"`), or `N/A`. Strip `$` and `,`, coerce to float, drop rows with `NaN` price, and print `<valid_count> <total:.2f>`. *(Input: Line 1: `n`; next `n` CSV lines. Output: `valid_count total`. Constraints: 2 <= n <= 100.)*
  * Sample 1: Input `4 / item,price / A,"$1,000.50" / B,N/A / C,$49.50` -> Output `2 1050.00`
  * Sample 2: Input `2 / item,price / X,N/A` -> Output `0 0.00`
  * *Hints:* `df['price'].astype(str).str.replace('$', '', regex=False).str.replace(',', '', regex=False)`.

  ```python
  
  ```

import io, pandas as pd n = int(input()) df = pd.read_csv(io.StringIO("\\n".join(input() for \_ in range(n)))) clean_p = df\["price"\].astype(str).str.replace("\$", "", regex=False).str.replace(",", "", regex=False) df\["price"\] = pd.to_numeric(clean_p, errors="coerce") df = df.dropna(subset=\["price"\]) print(f"{len(df)} {df\['price'\].sum():.2f}")

````
**Debugging Drill (Spot & Fix the Bug):** This code tries to count missing values using `df['x'] == np.nan`, but always prints `0`!
```python
import numpy as np, pandas as pd
df = pd.DataFrame({'x': [1.0, np.nan, 3.0]})
print((df['x'] == np.nan).sum())
````

*Fix & Explanation:* `NaN == NaN` is always `False`; always use `.isna()` to detect missing values.

### PY-9.5: Pandas `groupby`, Aggregations, `merge` & Pivot Tables

**Difficulty:** Medium–Hard | **Duration:** 20 min | **Objective:** Summarize datasets using `groupby().agg()`, join tables safely with `pd.merge(validate=...)`, and reshape with `pivot_table`.

**Why It Matters:** `groupby` is SQL's Split-Apply-Combine engine inside Python: split rows by category, compute sum/mean/count per bucket, and combine into a crisp executive summary table. *Real-world use:* Monthly revenue rollups, joining orders with customer profiles, and building cohort pivot tables.

**Core Concept:** `df.groupby("dept").agg(avg_pay=("pay", "mean"), headcount=("pay", "count"))` computes named multi-metric summaries cleanly. Combine two tables with `pd.merge(left, right, on="key", how="left", validate="many_to_one")`—the `validate` flag catches accidental fan-out row explosions caused by duplicate keys! `pd.pivot_table(...)` cross-tabulates two categorical dimensions.

**Visual Trace Spec (`split-apply-combine`):**

* Step 1 — **Split by `dept`**: Groups rows into `CS` bucket and `AI` bucket.
* Step 2 — **Apply `.agg(total=('rev', 'sum'))`**: `CS -> 300`, `AI -> 450`.
* Step 3 — **Combine**: Returns clean indexed summary DataFrame.

**Syntax & Code Example:**

```python
import pandas as pd

orders = pd.DataFrame({"cid": [1, 1, 2], "amt": [100, 50, 200]})
custs = pd.DataFrame({"cid": [1, 2], "city": ["Coimbatore", "Chennai"]})
joined = pd.merge(orders, custs, on="cid", how="left", validate="many_to_one")
summary = joined.groupby("city", as_index=False).agg(total=("amt", "sum"), orders=("amt", "count"))
print(summary.to_string(index=False))
```

* Line 5: Left-joins orders to customers while enforcing `many_to_one` uniqueness on `custs.cid`.
* Line 6: Aggregates total spend and order count per city.

**Common Mistake — Silent row explosion when merging on a table with unexpected duplicate keys:** Without `validate=`, a duplicate customer ID silently doubles every matching order's revenue in downstream sums!

```python
# Avoid:
merged = pd.merge(orders, custs, on="cid")  # Silently duplicates rows if custs has duplicate cid!
# Use:
merged = pd.merge(orders, custs, on="cid", how="left", validate="many_to_one")
```

**Quick Check (Active Recall):**

1. What does `how='left'` in `pd.merge(orders, customers, on='cid', how='left')` guarantee? — (A) Drops orders with unknown `cid` | (B) Keeps every row from `orders`, filling unmatched customer columns with `NaN` | (C) Sorts by `cid` | (D) Removes duplicate orders\
   *Answer:* **B** — A left join preserves all rows from the left DataFrame (`orders`).
2. Why pass `validate='many_to_one'` to `pd.merge`? — (A) Speeds up sorting | (B) Raises `MergeError` immediately if the right-hand lookup table has duplicate join keys | (C) Fills `NaN` with 0 | (D) Converts strings to ints\
   *Answer:* **B** — `validate='many_to_one'` acts as a built-in assertion against accidental join fan-out.

**Graduated Coding Practice:**

* **\[Easy\] Category Revenue Summary (`groupby`):** Read `n` CSV lines (`cat,amt` with header). Group by `cat`, compute sum and count, and print sorted by `cat` as `<cat> <count> <sum:.2f>`. *(Input: Line 1: `n`; next `n` CSV lines. Output: Sorted category summary lines. Constraints: 2 <= n <= 100.)*
  * Sample 1: Input `4 / cat,amt / Food,100 / Tech,500 / Food,50` -> Output `Food 2 150.00 / Tech 1 500.00`
  * Sample 2: Input `2 / cat,amt / Books,25` -> Output `Books 1 25.00`
  * *Hints:* `g = df.groupby('cat').agg(cnt=('amt', 'count'), tot=('amt', 'sum'))`.

  ```python
  
  ```

import io, pandas as pd n = int(input()) df = pd.read_csv(io.StringIO("\\n".join(input() for \_ in range(n)))) g = df.groupby("cat").agg(cnt=("amt", "count"), tot=("amt", "sum")) for cat, row in g.iterrows(): print(f"{cat} {int(row\['cnt'\])} {row\['tot'\]:.2f}")

````
- **[Medium] Safe Left Join Revenue by Region:** Read `n` CSV lines of `orders` (`cid,amt`) and `m` CSV lines of `users` (`cid,region`). Left-join with `validate='many_to_one'`, fill missing regions with `'UNKNOWN'`, and print sorted `<region>: <sum:.2f>`. *(Input: Orders CSV block, then Users CSV block. Output: Sorted region revenue lines. Constraints: Users have unique `cid`.)*
- Sample 1: Input `3 / cid,amt / 1,100 / 3,50 / 2 / cid,region / 1,South` -> Output `South: 100.00 / UNKNOWN: 50.00`
- Sample 2: Input `2 / cid,amt / 1,40 / 2 / cid,region / 1,North` -> Output `North: 40.00`
- *Hints:* `j['region'] = j['region'].fillna('UNKNOWN')`.
```python
import io, pandas as pd
def read_csv_block():
  n = int(input())
  return pd.read_csv(io.StringIO("\n".join(input() for _ in range(n))))
orders = read_csv_block()
users = read_csv_block()
j = pd.merge(orders, users, on="cid", how="left", validate="many_to_one")
j["region"] = j["region"].fillna("UNKNOWN")
for reg, tot in j.groupby("region")["amt"].sum().items():
  print(f"{reg}: {tot:.2f}")
````

* **\[Hard\] Pivot Table Cross-Tabulation:** Read `n` CSV lines (`dept,quarter,sales` with header). Build a `pivot_table(index='dept', columns='quarter', values='sales', aggfunc='sum', fill_value=0)` and print sorted `<dept>: <q1_val> <q2_val> ...` (in sorted quarter order). *(Input: Line 1: `n`; next `n` CSV lines. Output: One line per department with pivoted sales. Constraints: 2 <= n <= 100.)*
  * Sample 1: Input `4 / dept,quarter,sales / AI,Q1,10 / AI,Q2,20 / CS,Q1,30` -> Output `AI: 10 20 / CS: 30 0`
  * Sample 2: Input `2 / dept,quarter,sales / ML,Q1,50` -> Output `ML: 50`
  * *Hints:* `pt = df.pivot_table(index='dept', columns='quarter', values='sales', aggfunc='sum', fill_value=0)`.

  ```python
  
  ```

import io, pandas as pd n = int(input()) df = pd.read_csv(io.StringIO("\\n".join(input() for \_ in range(n)))) pt = df.pivot_table(index="dept", columns="quarter", values="sales", aggfunc="sum", fill_value=0) for dept, row in pt.iterrows(): vals = " ".join(str(int(v)) for v in row) print(f"{dept}: {vals}")

````
**Debugging Drill (Spot & Fix the Bug):** Why did `df.groupby('cat')['amt'].sum()` drop rows where `cat` was `NaN`?
```python
df.groupby('cat')['amt'].sum()
````

*Fix & Explanation:* By default `groupby(..., dropna=True)` excludes `NaN` keys; pass `dropna=False` (or `.fillna('Unknown')`) to keep them visible.

### PY-9.6: Data Visualization with Matplotlib (Object-Oriented `fig, ax` API)

**Difficulty:** Medium | **Duration:** 20 min | **Objective:** Build publication-grade line, bar, scatter, and multi-panel plots cleanly using Matplotlib's object-oriented `fig, ax = plt.subplots()` API.

**Why It Matters:** In Matplotlib, `fig` is the entire picture frame and `ax` is an individual canvas inside it—using `fig, ax = plt.subplots()` gives you surgical control over titles, axes, legends, and multi-chart dashboards. *Real-world use:* Exploratory trend charts, model training loss curves, executive KPI dashboards, and automated PDF/HTML analytics reports.

**Core Concept:** Prefer the **Object-Oriented API** (`fig, ax = plt.subplots(figsize=(8, 4))`) over global `plt.plot(...)` state. Choose the chart type to match the data: **line** for trends over time, **bar** for categorical comparisons, **scatter** for relationships between two continuous variables, **histogram** for distributions. Always add a descriptive title, labeled axes with units, subtle gridlines (`ax.grid(alpha=0.3)`), `fig.tight_layout()`, and `plt.close(fig)` after saving to prevent memory leaks in batch jobs.

**Visual Trace Spec (`matplotlib-anatomy`):**

* Step 1 — **Create Canvas**: `fig, ax = plt.subplots(figsize=(8, 4))`.
* Step 2 — **Plot & Annotate**: `ax.bar(cats, vals)`, `ax.set_title(...)`, `ax.set_ylabel(...)`.
* Step 3 — **Save & Free**: `fig.tight_layout()`, `fig.savefig('chart.png', dpi=150)`, `plt.close(fig)`.

**Syntax & Code Example:**

```python
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr"]
revenue = [12, 18, 15, 24]
fig, ax = plt.subplots(figsize=(6, 3.5))
ax.plot(months, revenue, marker="o", linewidth=2)
ax.set_title("Monthly Revenue ($k)")
ax.set_ylabel("USD (thousands)")
ax.grid(True, alpha=0.3)
fig.tight_layout()
plt.close(fig)
print("Chart built cleanly!")
```

* Line 2: Headless `Agg` backend lets scripts render PNGs cleanly without a GUI display.
* Line 7: Creates explicit `fig, ax` objects.
* Line 13: `plt.close(fig)` frees memory immediately.

**Common Mistake — Calling `plt.show()` before `fig.savefig()` (which saves a blank white image!):** `plt.show()` displays and clears the active figure state; always save BEFORE showing (or use `fig.savefig`).

```python
# Avoid:
plt.show()  # Clears the current figure!
plt.savefig("out.png")  # Saves an EMPTY white image!
# Use:
fig.savefig("out.png", dpi=150, bbox_inches="tight")
plt.close(fig)
```

**Quick Check (Active Recall):**

1. Which chart type best shows the correlation between height and weight across 500 people? — (A) Pie chart | (B) Scatter plot (`ax.scatter`) | (C) Stacked bar chart | (D) Line chart of unsorted points\
   *Answer:* **B** — Scatter plots reveal correlation, clusters, and outliers between two continuous numeric variables.
2. Why should server/batch scripts call `plt.close(fig)` after `fig.savefig(...)`? — (A) Otherwise the PNG isn't saved | (B) Prevents unbounded RAM leaks when generating many charts | (C) Required for colors | (D) Deletes the PNG file\
   *Answer:* **B** — Matplotlib retains references to every open `Figure` until `plt.close(fig)` is called.

**Graduated Coding Practice:**

* **\[Easy\] Chart Type Recommender:** Read a data scenario keyword (`trend`, `category`, `correlation`, `distribution`) and print the recommended Matplotlib method (`plot`, `bar`, `scatter`, `hist`). *(Input: One keyword. Output: Matplotlib method name. Constraints: Handle all 4 keywords.)*
  * Sample 1: Input `trend` -> Output `plot`
  * Sample 2: Input `correlation` -> Output `scatter`
  * *Hints:* Use `mapping[input().strip().lower()]`.

  ```python
  
  ```

mapping = {"trend": "plot", "category": "bar", "correlation": "scatter", "distribution": "hist"} print(mapping\[input().strip().lower()\])

````
- **[Medium] Headless Bar Chart Metadata Verifier:** Read `n` lines of `<label> <value>`, build a headless Matplotlib bar chart via `fig, ax = plt.subplots()`, set title `'Sales'`, and print `<num_bars> <title> <max_height:.1f>` before calling `plt.close(fig)`. *(Input: Line 1: `n`; next `n` lines: `label value`. Output: `<bars> <title> <max_height>`. Constraints: Use `matplotlib.use('Agg')` and `fig, ax`.)*
- Sample 1: Input `3 / A 10 / B 25 / C 15` -> Output `3 Sales 25.0`
- Sample 2: Input `1 / X 4.5` -> Output `1 Sales 4.5`
- *Hints:* `bars = ax.bar(labels, vals)`; max height is `max(b.get_height() for b in bars)`.
```python
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

labels, vals = [], []
for _ in range(int(input())):
  k, v = input().split()
  labels.append(k)
  vals.append(float(v))
fig, ax = plt.subplots()
bars = ax.bar(labels, vals)
ax.set_title("Sales")
max_h = max(b.get_height() for b in bars)
print(f"{len(bars)} {ax.get_title()} {max_h:.1f}")
plt.close(fig)
````

* **\[Hard\] 2-Panel Dashboard Figure Builder:** Read space-separated floats `vals`. Build a `1 x 2` subplot figure (`fig, (ax1, ax2) = plt.subplots(1, 2)`): left panel line plot of `vals`, right panel histogram (`bins=5`). Save PNG bytes into an `io.BytesIO()` buffer and print `PNG_OK` if the bytes start with the PNG signature `b'\x89PNG'`. *(Input: Space-separated floats. Output: `PNG_OK`. Constraints: Save to `io.BytesIO()`, verify magic bytes, and close `fig`.)*
  * Sample 1: Input `1 2 3 4 5 6` -> Output `PNG_OK`
  * Sample 2: Input `10 20 15 30 25` -> Output `PNG_OK`
  * *Hints:* Check `buf.getvalue().startswith(b'\x89PNG')`.

  ```python
  
  ```

import io, matplotlib matplotlib.use("Agg") import matplotlib.pyplot as plt

vals = list(map(float, input().split())) fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(8, 3)) ax1.plot(vals, marker="o") ax2.hist(vals, bins=5) fig.tight_layout() buf = io.BytesIO() fig.savefig(buf, format="png") plt.close(fig) print("PNG_OK" if buf.getvalue().startswith(b"\\x89PNG") else "FAIL")

````
**Debugging Drill (Spot & Fix the Bug):** Why does `ax.legend()` print a warning and show an empty box?
```python
fig, ax = plt.subplots()
ax.plot([1, 2, 3])
ax.legend()
````

*Fix & Explanation:* `ax.legend()` only displays artists that were given a `label=...` argument.

### Section 9 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. Why does mutating a NumPy slice `s = arr[:3]; s[0] = 99` also change `arr[0]`? — (A) Bug in Python | (B) NumPy slices return zero-copy views sharing the underlying buffer | (C) Lists behave the same way | (D) Only for floats *(Ans: **B** — Use `.copy()` when you want an independent NumPy sub-array.)*
2. In a `5 x 4` NumPy array `A`, what does `A.sum(axis=1)` compute? — (A) 4 column sums | (B) 5 row sums | (C) A single scalar | (D) 20 elements *(Ans: **B** — `axis=1` collapses across columns, yielding one sum per row (`shape=(5,)`).)*
3. What is the safest way to update a subset of rows in a Pandas DataFrame? — (A) `df[mask]['col'] = val` | (B) `df.loc[mask, 'col'] = val` | (C) `df.iloc[mask]['col'] = val` | (D) `df.set(mask, val)` *(Ans: **B** — `.loc[row_mask, col] = val` avoids `SettingWithCopyWarning` and writes directly to `df`.)*
4. Why pass `validate='many_to_one'` to `pd.merge(orders, customers, on='cid')`? — (A) Sorts the result | (B) Prevents silent row explosions if `customers` has duplicate `cid` keys | (C) Converts nulls to 0 | (D) Drops unmatched orders *(Ans: **B** — `validate='many_to_one'` raises `MergeError` immediately if the right key isn't unique.)*
5. Why call `plt.close(fig)` after `fig.savefig(...)` in a script generating 100 charts? — (A) To write the file to disk | (B) To free Matplotlib's in-memory figure references and avoid RAM leaks | (C) To add a legend | (D) To compress the PNG *(Ans: **B** — Matplotlib keeps open figures in memory until explicitly closed.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* `arr[(arr > 0) & (arr < 10)]` -> NumPy boolean mask filtering; `pd.to_numeric(..., errors='coerce')` -> Turns dirty text values into `NaN` safely; `df.groupby('k').agg(...)` -> Split-Apply-Combine named aggregations; `fig, ax = plt.subplots()` -> Object-oriented Matplotlib figure & axes API
* *Lego Code-Block Puzzle:* Order the blocks to clean, impute, and summarize a dirty Pandas column. (Correct block order: `[3, 2, 0, 1]`)

**Mini-Project — E-Commerce Sales & Cohort Analytics Script:** Clean a messy multi-table e-commerce CSV dataset (dirty prices, duplicates, nulls), join orders with customer regions (`validate='many_to_one'`), compute NumPy z-scores for anomaly detection, and export a 2-panel Matplotlib dashboard PNG.

* Coerce dirty currency strings, impute missing values, and deduplicate orders by `order_id`.
* Join orders to customers safely with `pd.merge(..., how='left', validate='many_to_one')`.
* Generate a category/quarter `pivot_table` and flag high-value outliers using NumPy z-scores (`> 2.0`).
* Render a clean 2-panel `fig, (ax1, ax2)` Matplotlib PNG with labeled axes and `plt.close(fig)`.

## Section 10: APIs, Web Scraping, Automation & Intro to ML

*Advanced Certification Tier · Level 5 — Mastery · Hard · \~135 mins*

### PY-10.1: REST API Integration: Status Codes, Headers, Timeouts & Retries

**Difficulty:** Medium | **Duration:** 18 min | **Objective:** Consume JSON REST APIs defensively with explicit timeouts, status-code checks, pagination loops, and exponential backoff.

**Why It Matters:** Calling a REST API without a timeout or retry policy is like mailing a letter and standing silently at the mailbox forever if the truck gets stuck in traffic. *Real-world use:* Weather dashboards, payment webhooks, AI model APIs, and GitHub/Slack integrations all depend on resilient HTTP clients.

**Core Concept:** HTTP verbs map to CRUD: `GET` (read), `POST` (create), `PUT`/`PATCH` (update), `DELETE` (remove). Always pass an explicit `timeout=(connect, read)` (e.g., `timeout=10`), inspect status codes (`2xx` success, `4xx` client error—do NOT blindly retry except `429 Too Many Requests`, `5xx` server error—safe to retry with exponential backoff `base * 2**attempt`), and store API keys in environment variables (`os.environ`), NEVER hardcoded in source code.

**Visual Trace Spec (`http-retry-lifecycle`):**

* Step 1 — **Send `GET /weather`**: Headers include `Accept: application/json`, `timeout=5`.
* Step 2 — **Handle `429 / 503`**: Wait `2^attempt` seconds and retry up to `max_retries`.
* Step 3 — **Parse `200 OK` JSON**: Validate required keys and return structured dict.

**Syntax & Code Example:**

```python
import os

def build_headers(env_var: str = "API_KEY") -> dict[str, str]:
    token = os.environ.get(env_var, "")
    headers = {"Accept": "application/json", "User-Agent": "CodeViz-Client/1.0"}
    if token:
        headers["Authorization"] = f"Bearer {token}"
    return headers

def should_retry(status: int) -> bool:
    return status == 429 or 500 <= status <= 599

print(should_retry(503), should_retry(404), build_headers()["Accept"])
```

* Line 4: Reads secret token from environment variable rather than hardcoding.
* Line 10: Retries only rate-limit (`429`) and server errors (`5xx`), never `400`/`404`.

**Common Mistake — Calling `requests.get(url)` without `timeout=` or hardcoding API keys:** Without `timeout`, a stalled socket hangs the worker indefinitely; hardcoded keys leak into Git history.

```python
# Avoid:
r = requests.get(url, headers={"Authorization": "Bearer sk-secret123"})  # Can hang forever & leaks secret!
# Use:
token = os.environ["API_KEY"]
r = requests.get(url, headers={"Authorization": f"Bearer {token}"}, timeout=10)
r.raise_for_status()
```

**Quick Check (Active Recall):**

1. Which HTTP status code should generally NOT be retried automatically? — (A) 429 Too Many Requests | (B) 503 Service Unavailable | (C) 400 Bad Request | (D) 502 Bad Gateway\
   *Answer:* **C** — `400 Bad Request` means your request payload is invalid; retrying the exact same payload will fail again.
2. Where should API keys be stored in Python applications? — (A) Hardcoded in `main.py` | (B) In environment variables (`os.environ`) loaded outside Git | (C) In `README.md` | (D) In function docstrings\
   *Answer:* **B** — Environment variables keep credentials out of version control.

**Graduated Coding Practice:**

* **\[Easy\] HTTP Status Action Classifier:** Read an integer HTTP status code and print `OK` (`200..299`), `RETRY` (`429` or `500..599`), or `FAIL` otherwise. *(Input: One integer status code. Output: `OK`, `RETRY`, or `FAIL`. Constraints: 100 <= code <= 599.)*
  * Sample 1: Input `201` -> Output `OK`
  * Sample 2: Input `503` -> Output `RETRY`
  * *Hints:* Check `200 <= code <= 299`, then `code == 429 or 500 <= code <= 599`.

  ```python
  
  ```

code = int(input()) if 200 <= code <= 299: print("OK") elif code == 429 or 500 <= code <= 599: print("RETRY") else: print("FAIL")

````
- **[Medium] Exponential Backoff Schedule Calculator:** Read `base_sec max_cap attempts` (floats/int) on one line. Compute the capped exponential backoff delays `min(max_cap, base * 2^i)` for `i = 0 .. attempts - 1` and print rounded to 1 decimal space-separated. *(Input: One line `base_sec max_cap attempts`. Output: Space-separated delay seconds. Constraints: 1 <= attempts <= 10.)*
- Sample 1: Input `1.0 10.0 5` -> Output `1.0 2.0 4.0 8.0 10.0`
- Sample 2: Input `0.5 3.0 4` -> Output `0.5 1.0 2.0 3.0`
- *Hints:* `min(cap, base * (2 ** i))` for `i in range(n)`.
```python
b_s, c_s, n_s = input().split()
base, cap, n = float(b_s), float(c_s), int(n_s)
delays = [min(cap, base * (2 ** i)) for i in range(n)]
print(" ".join(f"{d:.1f}" for d in delays))
````

* **\[Hard\] Cursor-Paginated JSON Aggregator:** Read `n` JSON page objects on separate lines, each like `{"items": [1, 2], "next": 1}` (where `next` is the next 0-based page index or `null`). Starting at page `0`, follow `next` links until `null` (guarding against cycles!) and print all collected items space-separated. *(Input: Line 1: `n`; next `n` lines: JSON page objects. Output: Space-separated collected items. Constraints: 1 <= n <= 50.)*
  * Sample 1: Input `2 / {"items":[10,20],"next":1} / {"items":[30],"next":null}` -> Output `10 20 30`
  * Sample 2: Input `1 / {"items":[5],"next":null}` -> Output `5`
  * *Hints:* Loop `while cur is not None and cur not in seen:`.

  ```python
  
  ```

import json pages = \[json.loads(input()) for \_ in range(int(input()))\] seen: set\[int\] = set() out: list\[int\] = \[\] cur: int | None = 0 while cur is not None and cur not in seen: seen.add(cur) out.extend(pages\[cur\]\["items"\]) cur = pages\[cur\]\["next"\] print(" ".join(map(str, out)))

````
**Debugging Drill (Spot & Fix the Bug):** Why does this retry loop still hammer the API on a `401 Unauthorized` response?
```python
def should_retry(status: int) -> bool:
  return status >= 400
````

*Fix & Explanation:* `status >= 400` retries client errors (`400`, `401`, `403`, `404`) that will never succeed on retry.

### PY-10.2: Building REST APIs: Routing, Schema Validation & Status Codes

**Difficulty:** Medium–Hard | **Duration:** 19 min | **Objective:** Design clean REST API endpoints with typed request/response validation (FastAPI/Pydantic style) and proper HTTP status codes.

**Why It Matters:** A REST API backend is a restaurant kitchen with a strict order ticket format (schema validation): invalid orders get a polite `422` immediately at the counter instead of crashing the stove. *Real-world use:* FastAPI combines Python type hints, `async def`, and Pydantic schemas to auto-validate requests and generate interactive OpenAPI docs.

**Core Concept:** Modern Python APIs (FastAPI) declare typed request models, route handlers (`GET /items/{id}`, `POST /items`), and clear HTTP responses (`200 OK`, `201 Created`, `404 Not Found`, `422 Unprocessable Entity`). Separating **routing/HTTP parsing** from **pure business logic** keeps endpoints thin and trivially unit-testable without booting a live server.

**Visual Trace Spec (`api-request-pipeline`):**

* Step 1 — **Incoming Request**: `POST /tasks` with JSON body `{"title": "Ship", "priority": 1}`.
* Step 2 — **Schema Validate**: Verifies `title` non-empty `str` and `1 <= priority <= 5` (else `422`).
* Step 3 — **Handler Response**: Persists task and returns `(201, {"id": 1, ...})`.

**Syntax & Code Example:**

```python
from dataclasses import dataclass, asdict

@dataclass
class TaskCreate:
    title: str
    priority: int
    def __post_init__(self) -> None:
        if not self.title.strip() or not (1 <= self.priority <= 5):
            raise ValueError("Invalid task payload")

def handle_post_task(payload: dict) -> tuple[int, dict]:
    try:
        task = TaskCreate(title=str(payload["title"]), priority=int(payload["priority"]))
    except (KeyError, ValueError, TypeError):
        return 422, {"error": "Validation failed"}
    return 201, asdict(task)

print(handle_post_task({"title": "Study", "priority": 2}))
```

* Line 4: Typed request schema validates fields at the boundary.
* Line 11: Pure handler returns `(status_code, body)` cleanly.
* Line 15: Invalid payloads return HTTP `422`; valid ones return `201 Created`.

**Common Mistake — Returning `200 OK` with `{"error": "Not found"}` instead of `404`:** Monitoring tools, caches, and `r.raise_for_status()` rely on accurate HTTP status codes (`404`, `422`, `201`).

```python
# Avoid:
return 200, {"error": "User not found"}  # Breaks HTTP clients & monitoring!
# Use:
return 404, {"error": "User not found"}
```

**Quick Check (Active Recall):**

1. Which HTTP status code best matches a successful `POST /items` that creates a new resource? — (A) 200 OK | (B) 201 Created | (C) 204 No Content | (D) 302 Found\
   *Answer:* **B** — `201 Created` explicitly communicates that a new resource was created.
2. Why does FastAPI return `422 Unprocessable Entity` when an integer field receives `'abc'`? — (A) Server crashed | (B) Request JSON was valid syntax, but failed schema type validation | (C) Route not found | (D) Timeout\
   *Answer:* **B** — `422` signals semantic/schema validation failure on a syntactically valid request.

**Graduated Coding Practice:**

* **\[Easy\] JSON Payload Validator:** Read a JSON object on one line representing a user signup (`name`, `age`). Print `201` if `name` is a non-empty string and `age` is an integer in `[13, 120]`, else `422`. *(Input: One line JSON object. Output: `201` or `422`. Constraints: Reject booleans as ages (`isinstance(age, bool)` is a subclass of `int`!).)*
  * Sample 1: Input `{"name":"Asha","age":20}` -> Output `201`
  * Sample 2: Input `{"name":"","age":20}` -> Output `422`
  * *Hints:* Check `isinstance(name, str) and name.strip()` and `isinstance(age, int) and not isinstance(age, bool) and 13 <= age <= 120`.

  ```python
  
  ```

import json p = json.loads(input()) name, age = p.get("name"), p.get("age") ok = ( isinstance(name, str) and bool(name.strip()) and isinstance(age, int) and not isinstance(age, bool) and 13 <= age <= 120 ) print(201 if ok else 422)

````
- **[Medium] In-Memory REST Router Simulator:** Simulate a `/items` API backed by `store = {}`. Read `n` commands: `POST <id> <name>` (returns `201` or `409` if exists), `GET <id>` (returns `200 <name>` or `404`), `DELETE <id>` (returns `204` or `404`). Print one response line per command. *(Input: Line 1: `n`; next `n` lines: HTTP commands. Output: `n` response lines. Constraints: 1 <= n <= 100.)*
- Sample 1: Input `4 / POST 1 Pen / GET 1 / DELETE 1 / GET 1` -> Output `201 / 200 Pen / 204 / 404`
- Sample 2: Input `2 / POST 1 A / POST 1 B` -> Output `201 / 409`
- *Hints:* Use `match parts:` for clean HTTP verb routing.
```python
store: dict[str, str] = {}
for _ in range(int(input())):
  parts = input().split()
  match parts:
      case ["POST", iid, name]:
          if iid in store:
              print(409)
          else:
              store[iid] = name
              print(201)
      case ["GET", iid]:
          print(f"200 {store[iid]}" if iid in store else 404)
      case ["DELETE", iid]:
          if iid in store:
              del store[iid]
              print(204)
          else:
              print(404)
````

* **\[Hard\] Token-Bucket API Rate Limiter:** Given `capacity` and `window_sec` on line 1, and `n` sorted integer request timestamps on line 2, allow a request iff fewer than `capacity` allowed requests occurred in `(t - window_sec, t]`. Print `200` or `429` for each request space-separated. *(Input: Line 1: `capacity window_sec`; Line 2: sorted timestamps. Output: Space-separated `200`/`429` status codes. Constraints: 1 <= capacity <= 50, 1 <= n <= 200.)*
  * Sample 1: Input `2 10 / 1 2 5 11 12` -> Output `200 200 429 200 200`
  * Sample 2: Input `1 5 / 0 5 10` -> Output `200 200 200`
  * *Hints:* Pop timestamps `<= t - win` from the left of a `deque` before checking `len(q) < cap`.

  ```python
  
  ```

from collections import deque cap, win = map(int, input().split()) times = list(map(int, input().split())) q: deque\[int\] = deque() out = \[\] for t in times: while q and q\[0\] <= t - win: q.popleft() if len(q) < cap: q.append(t) out.append("200") else: out.append("429") print(" ".join(out))

````
**Debugging Drill (Spot & Fix the Bug):** Why does `isinstance(True, int)` unexpectedly accept `{"age": true}` as a valid integer age?
```python
age = True
print(isinstance(age, int))  # True!
````

*Fix & Explanation:* In Python, `bool` is a subclass of `int` (`True == 1`); explicitly exclude `bool` when validating strict integers.

### PY-10.3: Ethical Web Scraping with BeautifulSoup & CSS Selectors

**Difficulty:** Medium | **Duration:** 19 min | **Objective:** Extract structured data from HTML safely using `BeautifulSoup` CSS selectors while respecting `robots.txt` and rate limits.

**Why It Matters:** Parsing HTML with regex is like cutting a cake with a chainsaw; BeautifulSoup parses HTML into a clean DOM tree so CSS selectors (`soup.select('article h2')`) lift out exact elements effortlessly. *Real-world use:* Price monitoring, job-board aggregation, research dataset collection, and verifying rendered HTML pages.

**Core Concept:** Always check if an official API exists first, honor `robots.txt`, identify your scraper with a clear `User-Agent`, and throttle requests politely. Parse HTML with `BeautifulSoup(html, "html.parser")`, extract elements with `.select("css.selector")` or `.find_all(...)`, read text via `.get_text(strip=True)`, and read attributes safely via `tag.get("href")`.

**Visual Trace Spec (`html-dom-selector`):**

* Step 1 — **Parse HTML**: `soup = BeautifulSoup(html, 'html.parser')` builds tag tree.
* Step 2 — **Query `.select('li.item')`**: Returns matching `<li>` nodes in document order.
* Step 3 — **Extract Clean Text**: `.get_text(strip=True)` strips inner whitespace and nested tags.

**Syntax & Code Example:**

```python
from bs4 import BeautifulSoup

html = "<ul><li class='item'>Python</li><li class='item'>SQL</li></ul>"
soup = BeautifulSoup(html, "html.parser")
items = [li.get_text(strip=True) for li in soup.select("li.item")]
print(items)
```

* Line 4: Parses raw HTML string into a navigable DOM tree.
* Line 5: CSS selector `li.item` extracts clean stripped text `['Python', 'SQL']`.

**Common Mistake — Assuming `soup.find(...)` always returns a tag (causing `AttributeError: 'NoneType'`) :** `soup.find()` returns `None` when no matching tag exists; guard before calling `.get_text()`.

```python
# Avoid:
title = soup.find("h1").text  # Crashes if <h1> is missing!
# Use:
h1 = soup.find("h1")
title = h1.get_text(strip=True) if h1 else "Untitled"
```

**Quick Check (Active Recall):**

1. Why should you prefer BeautifulSoup over regex for scraping HTML pages? — (A) Regex doesn't work in Python | (B) HTML has nested tags and attributes that break brittle regexes, whereas BeautifulSoup builds a proper DOM tree | (C) BeautifulSoup bypasses `robots.txt` | (D) Regex is slower on 10 characters\
   *Answer:* **B** — HTML parsers handle nesting, malformed tags, and character entities reliably.
2. What does `tag.get('href')` return if an `<a>` tag has no `href` attribute? — (A) Raises `KeyError` | (B) `None` | (C) `''` | (D) `False`\
   *Answer:* **B** — `.get('href')` safely returns `None` instead of crashing with `KeyError` like `tag['href']`.

**Graduated Coding Practice:**

* **\[Easy\] Extract Hyperlink URLs:** Read an HTML snippet on one line. Using `BeautifulSoup`, extract all non-empty `href` attributes from `<a>` tags in order and print them space-separated (or `NONE`). *(Input: One line HTML string. Output: Space-separated URLs or `NONE`. Constraints: Use `BeautifulSoup(html, 'html.parser')`.)*
  * Sample 1: Input `<a href='/a'>A</a><a>NoLink</a><a href='/b'>B</a>` -> Output `/a /b`
  * Sample 2: Input `<p>No links</p>` -> Output `NONE`
  * *Hints:* `urls = [a.get('href') for a in soup.find_all('a') if a.get('href')]`.

  ```python
  
  ```

from bs4 import BeautifulSoup soup = BeautifulSoup(input(), "html.parser") urls = \[a.get("href") for a in soup.find_all("a") if a.get("href")\] print(" ".join(urls) if urls else "NONE")

````
- **[Medium] Product Card Price Scraper:** Read an HTML snippet containing `<div class='card'><span class='name'>...</span><span class='price'>...</span></div>` blocks. Extract each card and print `<name>: <price>` per line. *(Input: One line HTML string. Output: One line per product card. Constraints: Use `.select('div.card')`.)*
- Sample 1: Input `<div class='card'><span class='name'>Pen</span><span class='price'>10</span></div><div class='card'><span class='name'>Book</span><span class='price'>50</span></div>` -> Output `Pen: 10 / Book: 50`
- Sample 2: Input `<div class='card'><span class='name'>Bag</span><span class='price'>99</span></div>` -> Output `Bag: 99`
- *Hints:* Inside each card: `card.select_one('.name').get_text(strip=True)`.
```python
from bs4 import BeautifulSoup
soup = BeautifulSoup(input(), "html.parser")
for card in soup.select("div.card"):
  n = card.select_one(".name")
  p = card.select_one(".price")
  if n and p:
      print(f"{n.get_text(strip=True)}: {p.get_text(strip=True)}")
````

* **\[Hard\] HTML Table to JSON Rows:** Read a single-line HTML `<table>` with `<thead><tr><th>...</th></tr></thead>` and `<tbody><tr><td>...</td></tr></tbody>`. Parse it into a list of dicts keyed by header names and print compact JSON (`json.dumps(rows)`). *(Input: One line HTML table. Output: JSON array of row objects. Constraints: Preserve column order.)*
  * Sample 1: Input `<table><thead><tr><th>id</th><th>lang</th></tr></thead><tbody><tr><td>1</td><td>Py</td></tr></tbody></table>` -> Output `[{"id": "1", "lang": "Py"}]`
  * Sample 2: Input `<table><thead><tr><th>k</th></tr></thead><tbody><tr><td>a</td></tr><tr><td>b</td></tr></tbody></table>` -> Output `[{"k": "a"}, {"k": "b"}]`
  * *Hints:* Extract `headers = [th.get_text(strip=True) for th in soup.select('thead th')]`.

  ```python
  
  ```

import json from bs4 import BeautifulSoup soup = BeautifulSoup(input(), "html.parser") headers = \[th.get_text(strip=True) for th in soup.select("thead th")\] rows = \[\] for tr in soup.select("tbody tr"): vals = \[td.get_text(strip=True) for td in tr.select("td")\] rows.append(dict(zip(headers, vals))) print(json.dumps(rows))

````
**Debugging Drill (Spot & Fix the Bug):** Why does `a['href']` crash on `<a name='top'>Top</a>`?
```python
href = a['href']
````

*Fix & Explanation:* Direct indexing `a['href']` raises `KeyError` when the attribute is absent; `a.get('href')` returns `None` safely.

### PY-10.4: Filesystem & Workflow Automation (`pathlib`, `shutil`, `subprocess`)

**Difficulty:** Medium–Hard | **Duration:** 19 min | **Objective:** Automate file organization, dry-run migrations, and safe external CLI invocations using `pathlib`, `shutil`, and `subprocess.run`.

**Why It Matters:** Automation scripts are tireless digital assistants—and adding a `--dry-run` preview mode before moving or deleting files is your safety lock against accidental disaster. *Real-world use:* Organizing Downloads folders, running build/test pipelines, renaming batch media files, and rotating backups.

**Core Concept:** `pathlib.Path.rglob('*.py')` recursively discovers files cleanly. `shutil.move` and `shutil.copy2` relocate files while preserving timestamps. Always build a **dry-run mode** and **collision handling** (e.g., `report_1.pdf`) before touching real files. When invoking external tools via `subprocess.run(["git", "status"], check=True, capture_output=True, text=True)`, pass an argument **list** with `shell=False` (default) to prevent shell-injection vulnerabilities!

**Visual Trace Spec (`automation-pipeline`):**

* Step 1 — **Scan Folder**: `Path.iterdir()` lists files and extracts `.suffix.lower()`.
* Step 2 — **Plan Destination**: Maps `.pdf -> Docs/`, `.png -> Images/`, resolves filename collisions.
* Step 3 — **Dry-Run or Execute**: Prints plan in dry-run mode or calls `shutil.move` when confirmed.

**Syntax & Code Example:**

```python
from pathlib import Path

RULES = {".pdf": "Docs", ".png": "Images", ".py": "Code"}

def plan_move(filename: str) -> str:
    p = Path(filename)
    folder = RULES.get(p.suffix.lower(), "Other")
    return f"{folder}/{p.name}"

for name in ["notes.PDF", "avatar.png", "archive.zip"]:
    print(name, "->", plan_move(name))
```

* Line 3: Declarative extension-to-folder routing table.
* Line 7: Normalizes extension case and falls back to `'Other'`.

**Common Mistake — Passing user input into `subprocess.run(f'ls {user_dir}', shell=True)`:** With `shell=True`, input like `foo; rm -rf /` executes arbitrary shell commands; passing an argv list bypasses the shell.

```python
# Avoid:
subprocess.run(f"ls {user_input}", shell=True)  # Shell injection vulnerability!
# Use:
subprocess.run(["ls", user_input], check=True, capture_output=True, text=True)
```

**Quick Check (Active Recall):**

1. Why should `subprocess.run` take a list `['git', 'status']` with `shell=False`? — (A) Lists are shorter | (B) Prevents shell-injection attacks and handles spaces in filenames safely | (C) `shell=True` doesn't exist on Linux | (D) It runs asynchronously\
   *Answer:* **B** — Passing an argument list invokes the executable directly without shell metacharacter interpretation.
2. How do you reliably detect two identical files with different names? — (A) Compare filenames | (B) Compare their `hashlib.sha256` content digests | (C) Compare extensions only | (D) Compare creation timestamps\
   *Answer:* **B** — SHA-256 hashes the exact file bytes, catching true duplicates even if renamed.

**Graduated Coding Practice:**

* **\[Easy\] Dry-Run File Organizer Planner:** Route `.jpg`/`.png` -> `Images`, `.pdf`/`.txt` -> `Docs`, `.mp3`/`.wav` -> `Audio`, else `Other`. Read `n` filenames and print `<name> -> <Folder>/<name>` per line. *(Input: Line 1: `n`; next `n` filenames. Output: `n` dry-run move plan lines. Constraints: Case-insensitive extensions.)*
  * Sample 1: Input `3 / photo.JPG / notes.pdf / app.py` -> Output `photo.JPG -> Images/photo.JPG / notes.pdf -> Docs/notes.pdf / app.py -> Other/app.py`
  * Sample 2: Input `1 / song.mp3` -> Output `song.mp3 -> Audio/song.mp3`
  * *Hints:* Build a lookup dict mapping each lowercase suffix to its folder name.

  ```python
  
  ```

from pathlib import Path RULES = {".jpg": "Images", ".png": "Images", ".pdf": "Docs", ".txt": "Docs", ".mp3": "Audio", ".wav": "Audio"} for \_ in range(int(input())): f = input().strip() folder = RULES.get(Path(f).suffix.lower(), "Other") print(f"{f} -> {folder}/{Path(f).name}")

````
- **[Medium] Collision-Safe Filename Resolver:** Given `n` incoming filenames targeting the same directory, if a filename already exists in `used`, append `_1`, `_2`, ... before its extension (`stem_1.ext`) until unique. Print the resolved filenames one per line. *(Input: Line 1: `n`; next `n` filenames. Output: `n` unique resolved filenames. Constraints: 1 <= n <= 100.)*
- Sample 1: Input `3 / report.pdf / report.pdf / report.pdf` -> Output `report.pdf / report_1.pdf / report_2.pdf`
- Sample 2: Input `2 / README / README` -> Output `README / README_1`
- *Hints:* Use `p.stem` and `p.suffix` to build `f'{p.stem}_{k}{p.suffix}'`.
```python
from pathlib import Path
used: set[str] = set()
for _ in range(int(input())):
  name = input().strip()
  p = Path(name)
  cand = name
  k = 1
  while cand in used:
      cand = f"{p.stem}_{k}{p.suffix}"
      k += 1
  used.add(cand)
  print(cand)
````

* **\[Hard\] SHA-256 Duplicate Content Detector:** Read `n` lines of `<filename> <content>`. Compute `hashlib.sha256(content.encode()).hexdigest()` for each file, group filenames sharing identical hashes, and print sorted duplicate groups (size >= 2) as space-separated sorted filenames (or `NO_DUPES`). *(Input: Line 1: `n`; next `n` lines: `filename content`. Output: Duplicate groups or `NO_DUPES`. Constraints: 1 <= n <= 100.)*
  * Sample 1: Input `3 / a.txt hello / b.txt world / c.txt hello` -> Output `a.txt c.txt`
  * Sample 2: Input `2 / a.txt x / b.txt y` -> Output `NO_DUPES`
  * *Hints:* `digest = hashlib.sha256(content.encode('utf-8')).hexdigest()`.

  ```python
  
  ```

import hashlib from collections import defaultdict groups: dict\[str, list\[str\]\] = defaultdict(list) for \_ in range(int(input())): fname, content = input().split(maxsplit=1) h = hashlib.sha256(content.encode("utf-8")).hexdigest() groups\[h\].append(fname) dupes = sorted(sorted(g) for g in groups.values() if len(g) >= 2) if not dupes: print("NO_DUPES") else: for g in dupes: print(" ".join(g))

````
**Debugging Drill (Spot & Fix the Bug):** Why does `subprocess.run(['python3', '--version'])` print `None` when accessing `res.stdout`?
```python
import subprocess
res = subprocess.run(["python3", "--version"])
print(res.stdout)
````

*Fix & Explanation:* By default `subprocess.run` does not capture stdout; pass `capture_output=True, text=True` to populate `res.stdout`.

### PY-10.5: Intro to Machine Learning Workflow: Features, Splits & Overfitting

**Difficulty:** Medium–Hard | **Duration:** 20 min | **Objective:** Structure a leak-free ML workflow: feature/target separation (`X`, `y`), deterministic train/test splits, and diagnosing overfitting vs. underfitting.

**Why It Matters:** Testing a model on the exact same data it memorized during training is like grading a student on the exact study sheet they just read—you need an unseen test set to measure real generalization. *Real-world use:* Churn prediction, spam detection, housing price estimation, and medical triage models all start with clean train/test discipline.

**Core Concept:** Supervised ML learns a mapping $f(X) \to y$ from **features** (`X`) to **targets** (`y`). Split data BEFORE fitting any scaler or imputer to prevent **data leakage** (fit scalers on `X_train` only, then `.transform(X_test)`). **Underfitting** shows poor train AND test scores; **Overfitting** shows near-perfect train score but poor test score. Always fix `random_state` for reproducible splits.

**Visual Trace Spec (`ml-pipeline-flow`):**

* Step 1 — **Split First**: 80% `X_train, y_train` | 20% `X_test, y_test` (fixed seed).
* Step 2 — **Fit Scaler on Train Only**: Compute `mu, sigma` strictly on `X_train`.
* Step 3 — **Evaluate on Unseen Test**: Compare train vs. test metric to diagnose fit.

**Syntax & Code Example:**

```python
import numpy as np

x_train = np.array([10.0, 20.0, 30.0])
x_test = np.array([40.0, 50.0])
mu, sigma = x_train.mean(), x_train.std()
x_train_s = (x_train - mu) / sigma
x_test_s = (x_test - mu) / sigma  # Uses TRAIN stats only!
print(np.round(x_train_s, 2), np.round(x_test_s, 2))
```

* Line 5: Fits mean and std strictly on `x_train`.
* Line 7: Transforms `x_test` with `x_train`'s `mu, sigma`—zero data leakage.

**Common Mistake — Normalizing the entire dataset BEFORE splitting into train and test:** Computing scaling statistics across the full dataset leaks information about the unseen test distribution into training.

```python
# Avoid:
x_scaled = (x_all - x_all.mean()) / x_all.std()  # Leaks test stats into train!
x_tr, x_te = x_scaled[:80], x_scaled[80:]
# Use:
x_tr, x_te = x_all[:80], x_all[80:]
mu, sd = x_tr.mean(), x_tr.std()
x_tr_s, x_te_s = (x_tr - mu) / sd, (x_te - mu) / sd
```

**Quick Check (Active Recall):**

1. A model gets 99% accuracy on training data and 54% accuracy on test data. What is happening? — (A) Underfitting | (B) Overfitting | (C) Perfect generalization | (D) Data leakage\
   *Answer:* **B** — A huge gap between high training score and low test score is the classic signature of overfitting.
2. When scaling features with mean/std, which subset should you compute `mean` and `std` on? — (A) The full dataset | (B) The test set only | (C) The training set only, then apply those same stats to the test set | (D) Randomly\
   *Answer:* **C** — Fitting preprocessing exclusively on training data prevents data leakage.

**Graduated Coding Practice:**

* **\[Easy\] Model Fit Diagnoser:** Read `train_acc test_acc` (floats `0..1`). Print `UNDERFIT` if `train_acc < 0.70`, `OVERFIT` if `train_acc - test_acc > 0.15`, else `GOOD_FIT`. *(Input: Two floats `train_acc test_acc`. Output: `UNDERFIT`, `OVERFIT`, or `GOOD_FIT`. Constraints: 0.0 <= acc <= 1.0.)*
  * Sample 1: Input `0.98 0.65` -> Output `OVERFIT`
  * Sample 2: Input `0.88 0.85` -> Output `GOOD_FIT`
  * *Hints:* Check `tr < 0.70` first, then `tr - te > 0.15`.

  ```python
  
  ```

tr, te = map(float, input().split()) if tr < 0.70: print("UNDERFIT") elif tr - te > 0.15: print("OVERFIT") else: print("GOOD_FIT")

````
- **[Medium] Leak-Free Min-Max Scaler:** Read `x_train` floats on line 1 and `x_test` floats on line 2. Fit `lo = min(x_train), hi = max(x_train)` on train only, scale `x_test` via `(x - lo) / (hi - lo)`, and print scaled `x_test` to 2 decimals. *(Input: Line 1: train floats; Line 2: test floats. Output: Scaled test floats to 2 decimals. Constraints: hi > lo.)*
- Sample 1: Input `10 20 30 / 15 40` -> Output `0.25 1.50`
- Sample 2: Input `0 100 / 50 100` -> Output `0.50 1.00`
- *Hints:* `lo, hi = min(tr), max(tr)`.
```python
tr = list(map(float, input().split()))
te = list(map(float, input().split()))
lo, hi = min(tr), max(tr)
scaled = [(x - lo) / (hi - lo) for x in te]
print(" ".join(f"{v:.2f}" for v in scaled))
````

* **\[Hard\] Deterministic Stratified 80/20 Split:** Read space-separated binary labels (`0` or `1`). Split each class (`0` and `1`) independently into `floor(0.8 * count)` train items and remaining test items to preserve class balance. Print `<train_0> <train_1> | <test_0> <test_1>`. *(Input: Space-separated `0`/`1` labels. Output: Counts per class in train and test. Constraints: 1 <= len <= 1000.)*
  * Sample 1: Input `0 0 0 0 0 1 1 1 1 1` -> Output `4 4 | 1 1`
  * Sample 2: Input `0 0 0 1 1` -> Output `2 1 | 1 1`
  * *Hints:* Count `c0 = labels.count(0)` and `c1 = labels.count(1)`.

  ```python
  
  ```

labels = list(map(int, input().split())) c0, c1 = labels.count(0), labels.count(1) tr0, tr1 = int(c0 \* 0.8), int(c1 \* 0.8) print(f"{tr0} {tr1} | {c0 - tr0} {c1 - tr1}")

````
**Debugging Drill (Spot & Fix the Bug):** Why did this script produce different train/test accuracy every time it ran?
```python
import random
random.shuffle(data)
````

*Fix & Explanation:* Using a fixed seed (`random.Random(42)` or `random_state=42`) makes splits reproducible across runs.

### PY-10.6: Supervised ML: Linear Regression, Classification & Evaluation Metrics

**Difficulty:** Hard | **Duration:** 21 min | **Objective:** Fit and evaluate regression (MSE, MAE, $R^2$) and binary classification (Precision, Recall, F1) models cleanly in Python/NumPy.

**Why It Matters:** Accuracy alone can lie: if 99% of emails aren't spam, a dumb model predicting 'not spam' for everything scores 99% accuracy while catching 0% of actual spam! Precision and Recall tell the true story. *Real-world use:* Fraud detection, medical screening, demand forecasting, and recommendation ranking all rely on choosing the right evaluation metric.

**Core Concept:** Ordinary Least Squares (OLS) simple linear regression fits $\hat{y} = mx + b$ directly in closed form: $m = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sum (x_i - \bar{x})^2}$ and $b = \bar{y} - m\bar{x}$, evaluated via **MAE**, **RMSE**, and **$R^2$**. Binary classifiers are evaluated via confusion matrix counts (**TP, FP, TN, FN**): $\text{Precision} = \frac{TP}{TP + FP}$, $\text{Recall} = \frac{TP}{TP + FN}$, and $F_1 = \frac{2PR}{P + R}$.

**Visual Trace Spec (`confusion-matrix-metrics`):**

* Step 1 — **Tally Confusion Matrix**: Count `TP`, `FP`, `FN`, `TN` from `(y_true, y_pred)`.
* Step 2 — **Compute P & R**: `P = TP / (TP + FP)`, `R = TP / (TP + FN)`.
* Step 3 — **Compute F1**: `F1 = 2 * P * R / (P + R)` (0.0 if `P + R == 0`).

**Syntax & Code Example:**

```python
import numpy as np

x = np.array([1.0, 2.0, 3.0, 4.0])
y = np.array([3.0, 5.0, 7.0, 9.0])
m = np.sum((x - x.mean()) * (y - y.mean())) / np.sum((x - x.mean()) ** 2)
b = y.mean() - m * x.mean()
y_hat = m * x + b
rmse = float(np.sqrt(np.mean((y - y_hat) ** 2)))
print(f"y = {m:.2f}x + {b:.2f} | RMSE={rmse:.2f}")
```

* Line 5: Closed-form OLS slope `m = 2.00`.
* Line 6: Intercept `b = 1.00`.
* Line 8: Computes RMSE (`0.00` for exact linear data).

**Common Mistake — Using raw Accuracy on a 99:1 imbalanced fraud/disease dataset:** On heavily imbalanced classes, predicting the majority class everywhere yields high accuracy with zero practical value.

```python
# Avoid:
acc = (y_true == y_pred).mean()  # 0.99 even if model predicts ALL zeros!
# Use:
# Compute Precision, Recall, and F1 on the minority positive class
```

**Quick Check (Active Recall):**

1. If a spam filter has `TP=8, FP=2, FN=2`, what are its Precision and Recall? — (A) 0.80 and 0.80 | (B) 0.80 and 0.50 | (C) 1.00 and 0.80 | (D) 0.20 and 0.80\
   *Answer:* **A** — `Precision = 8 / (8 + 2) = 0.80` and `Recall = 8 / (8 + 2) = 0.80`.
2. Which regression metric is more sensitive to a single huge outlier prediction error? — (A) MAE | (B) RMSE | (C) Median Absolute Error | (D) Count\
   *Answer:* **B** — RMSE squares errors before averaging, amplifying large outlier errors much more than MAE.

**Graduated Coding Practice:**

* **\[Easy\] MAE & RMSE Calculator:** Read `y_true` floats on line 1 and `y_pred` floats on line 2. Compute MAE and RMSE using NumPy and print `<mae:.3f> <rmse:.3f>`. *(Input: Two lines of equal-length floats. Output: `mae rmse` to 3 decimals. Constraints: 1 <= len <= 10^4.)*
  * Sample 1: Input `10 20 30 / 12 18 33` -> Output `2.333 2.380`
  * Sample 2: Input `5 5 / 5 5` -> Output `0.000 0.000`
  * *Hints:* `mae = np.mean(np.abs(yt - yp))`, `rmse = np.sqrt(np.mean((yt - yp) ** 2))`.

  ```python
  
  ```

import numpy as np yt = np.array(list(map(float, input().split()))) yp = np.array(list(map(float, input().split()))) diff = yt - yp mae = float(np.mean(np.abs(diff))) rmse = float(np.sqrt(np.mean(diff \*\* 2))) print(f"{mae:.3f} {rmse:.3f}")

````
- **[Medium] Precision, Recall & F1 Scorer:** Read `y_true` (0/1) on line 1 and `y_pred` (0/1) on line 2. Print `<precision:.3f> <recall:.3f> <f1:.3f>` (use `0.000` when any denominator is 0). *(Input: Two lines of 0/1 ints. Output: `precision recall f1`. Constraints: 1 <= len <= 10^4.)*
- Sample 1: Input `1 1 0 1 0 / 1 0 0 1 1` -> Output `0.667 0.667 0.667`
- Sample 2: Input `1 1 0 / 0 0 0` -> Output `0.000 0.000 0.000`
- *Hints:* `tp = sum(a == 1 and b == 1 for a, b in zip(yt, yp))`.
```python
yt = list(map(int, input().split()))
yp = list(map(int, input().split()))
tp = sum(a == 1 and b == 1 for a, b in zip(yt, yp))
fp = sum(a == 0 and b == 1 for a, b in zip(yt, yp))
fn = sum(a == 1 and b == 0 for a, b in zip(yt, yp))
p = tp / (tp + fp) if (tp + fp) else 0.0
r = tp / (tp + fn) if (tp + fn) else 0.0
f1 = 2 * p * r / (p + r) if (p + r) else 0.0
print(f"{p:.3f} {r:.3f} {f1:.3f}")
````

* **\[Hard\] Closed-Form OLS Linear Predictor:** Read `x` floats on line 1, `y` floats on line 2, and a query `x_new` on line 3. Fit OLS linear regression $y = mx + b$ with NumPy and print the predicted `y_new` to 2 decimal places. *(Input: Line 1: `x`; Line 2: `y`; Line 3: `x_new`. Output: Predicted `y_new` to 2 decimals. Constraints: At least 2 distinct `x` values.)*
  * Sample 1: Input `1 2 3 4 / 3 5 7 9 / 10` -> Output `21.00`
  * Sample 2: Input `0 2 4 / 10 6 2 / 5` -> Output `0.00`
  * *Hints:* `m = np.sum((x - x.mean()) * (y - y.mean())) / np.sum((x - x.mean()) ** 2)`.

  ```python
  
  ```

import numpy as np x = np.array(list(map(float, input().split()))) y = np.array(list(map(float, input().split()))) x_new = float(input()) m = float(np.sum((x - x.mean()) \* (y - y.mean())) / np.sum((x - x.mean()) \*\* 2)) b = float(y.mean() - m \* x.mean()) print(f"{m \* x_new + b:.2f}")

````
**Debugging Drill (Spot & Fix the Bug):** Why does this F1 calculation crash with `ZeroDivisionError` when a classifier predicts all zeros?
```python
p, r = 0.0, 0.0
f1 = 2 * p * r / (p + r)
````

*Fix & Explanation:* When both Precision and Recall are `0.0`, `p + r == 0`, so guard the denominator.

### PY-10.7: Production Python Architecture: Config, Logging, CLI & Testing

**Difficulty:** Hard | **Duration:** 19 min | **Objective:** Structure production-ready Python applications with typed config, `argparse` CLIs, structured logging, and clean separation of concerns.

**Why It Matters:** A prototype script is a camp stove; a production Python app is a commercial kitchen with labeled stations (`config`, `core`, `io`, `cli`, `tests`) so any chef can step in safely. *Real-world use:* Shipping portfolio-grade CLI tools, backend microservices, and open-source Python packages.

**Core Concept:** Production Python projects follow clean layered architecture: (1) **Typed Config** (`@dataclass(frozen=True)` loaded from env vars with defaults), (2) **Pure Domain Core** (no `print()` or global I/O—100% unit-testable), (3) **Edge Adapters** (files, HTTP, DB), and (4) **Thin CLI/Entry Point** (`argparse` + `if __name__ == '__main__':` returning exit codes `0`/`1`).

**Visual Trace Spec (`layered-architecture`):**

* Step 1 — **CLI (`argparse`)**: Parses flags into frozen `AppConfig` dataclass.
* Step 2 — **Domain Core**: Pure functions process data deterministically.
* Step 3 — **Edge Output & Exit**: Writes JSON/CSV, logs summary, exits with `0`.

**Syntax & Code Example:**

```python
import argparse
from dataclasses import dataclass

@dataclass(frozen=True)
class Config:
    limit: int
    dry_run: bool

def parse_config(argv: list[str]) -> Config:
    p = argparse.ArgumentParser()
    p.add_argument("--limit", type=int, default=10)
    p.add_argument("--dry-run", action="store_true")
    ns = p.parse_args(argv)
    return Config(limit=ns.limit, dry_run=ns.dry_run)

print(parse_config(["--limit", "5", "--dry-run"]))
```

* Line 5: Immutable `Config` dataclass holds validated CLI settings.
* Line 9: Accepting `argv` explicitly makes `parse_config` 100% unit-testable!

**Common Mistake — Mixing `input()`, `print()`, file writes, and math inside one 300-line script:** Tightly coupled scripts cannot be imported by tests or reused in web APIs later.

```python
# Avoid:
# One giant top-level script with zero functions -> impossible to unit test or reuse!
# Use:
# Split into pure core functions + thin CLI wrapper guarded by `if __name__ == '__main__':`
```

**Quick Check (Active Recall):**

1. Why should `parse_args(argv)` accept an optional `argv: list[str]` parameter? — (A) Required by Python 3 | (B) Allows unit tests to test CLI flags directly without mutating global `sys.argv` | (C) Makes flags faster | (D) Disables `--help`\
   *Answer:* **B** — Passing `argv` explicitly lets tests invoke `parse_config(['--dry-run'])` cleanly.
2. What exit code should a Python CLI return to the OS when an unhandled error or validation failure occurs? — (A) 0 | (B) Non-zero (e.g., 1 or 2) | (C) -0 | (D) 200\
   *Answer:* **B** — Shell scripts and CI runners treat exit code `0` as success and any non-zero code as failure.

**Graduated Coding Practice:**

* **\[Easy\] Testable `argparse` Flag Parser:** Read a line of CLI tokens (e.g., `--env prod --port 8080 --debug`). Parse with `argparse` (defaults: `env='dev'`, `port=8000`, `debug=False`) and print `<env> <port> <debug>`. *(Input: One line of CLI arguments. Output: `env port debug`. Constraints: Use `parser.parse_args(argv)`.)*
  * Sample 1: Input `--env prod --port 8080 --debug` -> Output `prod 8080 True`
  * Sample 2: Input `--port 3000` -> Output `dev 3000 False`
  * *Hints:* `action='store_true'` creates a boolean flag.

  ```python
  
  ```

import argparse argv = input().split() p = argparse.ArgumentParser() p.add_argument("--env", default="dev") p.add_argument("--port", type=int, default=8000) p.add_argument("--debug", action="store_true") ns = p.parse_args(argv) print(ns.env, ns.port, ns.debug)

````
- **[Medium] Environment Config Loader with Defaults:** Given `n` lines of `KEY=VALUE` simulating env vars, build a frozen `AppConfig(host: str, port: int, retries: int)` defaulting to `localhost`, `8000`, `3`. Print `<host>:<port> retries=<retries>`. *(Input: Line 1: `n`; next `n` lines: `KEY=VALUE`. Output: `host:port retries=N`. Constraints: Use `@dataclass(frozen=True)`.)*
- Sample 1: Input `2 / HOST=0.0.0.0 / PORT=9000` -> Output `0.0.0.0:9000 retries=3`
- Sample 2: Input `0` -> Output `localhost:8000 retries=3`
- *Hints:* Define `@classmethod def from_env(cls, env: dict[str, str]) -> 'AppConfig':`.
```python
from dataclasses import dataclass

@dataclass(frozen=True)
class AppConfig:
  host: str = "localhost"
  port: int = 8000
  retries: int = 3
  @classmethod
  def from_env(cls, env: dict[str, str]) -> "AppConfig":
      return cls(
          host=env.get("HOST", "localhost"),
          port=int(env.get("PORT", "8000")),
          retries=int(env.get("RETRIES", "3")),
      )

env: dict[str, str] = {}
for _ in range(int(input())):
  k, v = input().strip().split("=", 1)
  env[k] = v
cfg = AppConfig.from_env(env)
print(f"{cfg.host}:{cfg.port} retries={cfg.retries}")
````

* **\[Hard\] Layered Exit-Code Main Runner:** Write `run_cli(argv: list[str]) -> int` that accepts `--nums` (1+ ints) and `--op` (`sum` or `max`). If valid, print the result and return `0`; if `--op` is invalid or `--nums` missing, print `ERROR` and return `1`. Read a line of tokens, call `code = run_cli(tokens)`, and print `EXIT <code>`. *(Input: One line of CLI tokens. Output: Result or `ERROR`, followed by `EXIT 0` or `EXIT 1`. Constraints: Handle `SystemExit` from `argparse` cleanly or validate manually.)*
  * Sample 1: Input `--op sum --nums 2 4 6` -> Output `12 / EXIT 0`
  * Sample 2: Input `--op bad --nums 1 2` -> Output `ERROR / EXIT 1`
  * *Hints:* Parse `--op` value and integer tokens after `--nums`, catching `ValueError`/`IndexError`.

  ```python
  
  ```

def run_cli(argv: list\[str\]) -> int: try: op_i = argv.index("--op") op = argv\[op_i + 1\] nums_i = argv.index("--nums") nums = \[\] for tok in argv\[nums_i + 1:\]: if tok.startswith("--"): break nums.append(int(tok)) if op not in {"sum", "max"} or not nums: raise ValueError print(sum(nums) if op == "sum" else max(nums)) return 0 except (ValueError, IndexError): print("ERROR") return 1

code = run_cli(input().split()) print(f"EXIT {code}")

````
**Debugging Drill (Spot & Fix the Bug):** Why does `parser.add_argument('--dry-run', type=bool, default=False)` set `dry_run=True` even when the user passes `--dry-run False`?
```python
p.add_argument("--dry-run", type=bool, default=False)
````

*Fix & Explanation:* `bool('False')` is `True` because `'False'` is a non-empty string! Always use `action='store_true'` for boolean CLI flags.

### Section 10 Assessment, Play Lab & Mini-Project

**Section Quiz:**

1. Which HTTP status codes are safe to retry with exponential backoff? — (A) 400 and 404 | (B) 429 (Rate Limit) and 5xx (Server Errors) | (C) 401 and 403 | (D) All codes >= 200 *(Ans: **B** — `429` and `5xx` are transient failures; `400`/`401`/`403`/`404` indicate client-side errors.)*
2. Why should `subprocess.run` receive an argument list `['ls', path]` with `shell=False`? — (A) Faster startup only | (B) Prevents shell-injection vulnerabilities and quoting bugs | (C) Required for JSON | (D) Enables multithreading *(Ans: **B** — Bypassing the shell eliminates command-injection attacks.)*
3. What happens if you fit a feature scaler on the full dataset BEFORE splitting into train and test? — (A) Higher true generalization | (B) Data leakage that artificially inflates test metrics | (C) Faster training | (D) Eliminates overfitting *(Ans: **B** — Test distribution statistics leak into training preprocessing.)*
4. Why is F1 Score preferred over Accuracy on a 99:1 imbalanced dataset? — (A) F1 ignores true positives | (B) Accuracy rewards predicting the majority class everywhere, while F1 balances Precision and Recall on the minority class | (C) F1 is always higher | (D) Accuracy doesn't work on 0/1 labels *(Ans: **B** — F1 requires both good Precision and good Recall on the positive class.)*
5. Why is `action='store_true'` used instead of `type=bool` in `argparse`? — (A) `type=bool` calls `bool('False')` which evaluates to `True`! | (B) `type=bool` raises `SyntaxError` | (C) `store_true` parses integers | (D) No difference *(Ans: **A** — Any non-empty string passed to `bool()` becomes `True`.)*

**Interactive Play & Mastery Lab:**

* *Match the Following:* `timeout=10` -> Prevents HTTP requests from hanging indefinitely; `soup.select('div.card')` -> Extracts DOM nodes using CSS selectors; `hashlib.sha256` -> Detects exact duplicate files by content hash; `F1 = 2PR / (P + R)` -> Balances Precision and Recall on imbalanced ML data
* *Lego Code-Block Puzzle:* Order the blocks to build a leak-free train/test scaling step in NumPy. (Correct block order: `[1, 3, 2, 0]`)

**Mini-Project — Automated Weather/REST API Aggregator & Rule-Based Classifier:** Build a layered CLI app (`argparse` + frozen `Config` + async/retry HTTP fetcher + Pandas summary + Precision/Recall alert evaluator) with full unit tests.

* Read API key from environment variables and enforce explicit timeouts + exponential backoff on `429`/`5xx`.
* Parse structured JSON payloads into `@dataclass` records and aggregate city stats with Pandas.
* Evaluate alert predictions with Precision, Recall, and F1 against ground-truth labels.
* Ship an `argparse` `--dry-run` CLI returning proper `0`/`1` exit codes.

## Track 2: Python Programming — Advanced Certification Assessment (Sections 6–10)

*Passing Score: 80% · Time Limit: 40 mins*

* **PY-A01 (Sec 6):** Why does `@dataclass` reject `tags: list[str] = []` and require `field(default_factory=list)`? — (A) Lists aren't supported in dataclasses | (B) Prevents all instances from sharing one mutable default list | (C) Required for JSON | (D) Faster attribute lookup *(Ans: **B** — `default_factory=list` allocates an independent list for every instance.)*
* **PY-A02 (Sec 6):** What happens when a subclass inherits from `abc.ABC` without implementing an `@abstractmethod`? — (A) Runs with `None` | (B) Raises `TypeError` on instantiation | (C) Raises `ImportError` | (D) Ignores the decorator *(Ans: **B** — Python prevents instantiating any concrete subclass with unimplemented abstract methods.)*
* **PY-A03 (Sec 6):** Which design pattern passes a `FakeMailer` into `AuthService(mailer)` for easy unit testing? — (A) Multiple inheritance | (B) Composition & Dependency Injection | (C) Global singleton | (D) Name mangling *(Ans: **B** — Injecting collaborators via `__init__` decouples business logic from live infrastructure.)*
* **PY-A04 (Sec 7):** What happens if you call `sum(gen)` twice on the same generator object? — (A) Returns the same sum twice | (B) The second call returns `0` because generators are single-pass iterators | (C) Raises `ValueError` | (D) Restarts automatically *(Ans: **B** — Once exhausted, a generator yields no more items.)*
* **PY-A05 (Sec 7):** Why must every custom decorator apply `@functools.wraps(fn)` to its inner wrapper? — (A) Required by syntax | (B) Preserves the original function's `__name__`, `__doc__`, and annotations | (C) Enables `async` | (D) Prevents `RecursionError` *(Ans: **B** — `@wraps` keeps introspection, tracebacks, and docs accurate.)*
* **PY-A06 (Sec 7):** Which `re` function guarantees that the ENTIRE input string matches a pattern? — (A) `re.match` | (B) `re.search` | (C) `re.fullmatch` | (D) `re.findall` *(Ans: **C** — `re.fullmatch` anchors both start and end of the string.)*
* **PY-A07 (Sec 8):** Which tool bypasses CPython's GIL for multi-core pure-Python CPU computation? — (A) `ThreadPoolExecutor` | (B) `asyncio.gather` | (C) `ProcessPoolExecutor` | (D) `itertools` *(Ans: **C** — Separate OS processes have independent Python interpreters and GILs.)*
* **PY-A08 (Sec 8):** Why is calling `time.sleep(5)` inside an `async def` coroutine a serious bug? — (A) Raises `TypeError` | (B) Blocks the entire event loop thread so no other coroutine can run for 5 seconds | (C) Only sleeps 5ms | (D) Cancels all tasks *(Ans: **B** — Use `await asyncio.sleep(5)` to yield cooperatively back to the event loop.)*
* **PY-A09 (Sec 8):** Why is `if __name__ == '__main__':` critical around `ProcessPoolExecutor()`? — (A) Prevents infinite recursive child-process spawning on `spawn` platforms (Windows/macOS) | (B) Enables `lambda` pickling | (C) Disables `pickle` | (D) Speeds up imports *(Ans: **A** — Spawned child processes re-import the main module and would re-launch pools without the guard.)*
* **PY-A10 (Sec 9):** After `a = np.array([1, 2, 3]); s = a[:2]; s[0] = 99`, what is `a[0]`? — (A) 1 | (B) 99 | (C) 0 | (D) Error *(Ans: **B** — NumPy slices are zero-copy views; use `.copy()` for an independent array.)*
* **PY-A11 (Sec 9):** What is the safest Pandas syntax to assign `'High'` to column `tier` where `score >= 90`? — (A) `df[df['score'] >= 90]['tier'] = 'High'` | (B) `df.loc[df['score'] >= 90, 'tier'] = 'High'` | (C) `df.iloc[df['score'] >= 90]['tier'] = 'High'` | (D) `df.set('tier', 'High')` *(Ans: **B** — `.loc[mask, col] = val` avoids chained-indexing copy pitfalls.)*
* **PY-A12 (Sec 9):** What does `validate='many_to_one'` in `pd.merge(orders, users, on='uid')` protect against? — (A) Missing columns | (B) Silent row explosions caused by unexpected duplicate `uid` keys in `users` | (C) Slow sorting | (D) Null values *(Ans: **B** — It raises `MergeError` immediately if the right-hand lookup key is not unique.)*
* **PY-A13 (Sec 10):** Why should `subprocess.run(['ls', user_path], shell=False)` be used over `shell=True`? — (A) Shorter output | (B) Prevents shell-injection security vulnerabilities | (C) Required for UTF-8 | (D) Runs faster in loops *(Ans: **B** — Passing an argv list bypasses shell interpretation of metacharacters like `;` and `|`.)*
* **PY-A14 (Sec 10):** A classifier achieves 99% training accuracy and 58% test accuracy. What does this indicate? — (A) Underfitting | (B) Overfitting | (C) Zero variance | (D) Too little training data only *(Ans: **B** — A large train-vs-test gap indicates overfitting to training noise.)*
* **PY-A15 (Sec 10):** Why does `parser.add_argument('--flag', type=bool)` fail when passed `--flag False`? — (A) `bool('False')` is `True` because `'False'` is a non-empty string; use `action='store_true'` | (B) `argparse` rejects booleans | (C) Raises `ValueError` | (D) Sets it to `None` *(Ans: **A** — Always use `action='store_true'` for CLI boolean switches.)*

## Advanced Capstone: Async Weather & REST API Analytics App

*Unlocks: Python Programming — Advanced Certification · Est. Time: 180 mins*

Architect an async multi-city Weather & REST API analytics CLI that fetches endpoints concurrently under `asyncio.Semaphore` rate limits, retries `429`/`5xx` with exponential backoff, models responses with frozen `@dataclass`es, aggregates statistics with Pandas, and renders Matplotlib trend charts.

**Project Files & Architecture:**

* config.py — Frozen `AppConfig` loaded from env vars + `argparse` CLI flags (`--cities`, `--dry-run`)
* client.py — Async HTTP client with `timeout`, `asyncio.Semaphore`, and exponential backoff decorator
* models.py — Frozen `@dataclass` schemas with `__post_init__` validation
* analytics.py — Pandas cleaning/aggregation + headless Matplotlib trend chart exporter (`plt.close(fig)`)
* test_app.py — `unittest` suite using injected fake HTTP clients (zero live network required in CI)

**Core Requirements:**

* Fetch 5+ endpoints concurrently via `asyncio.gather(..., return_exceptions=True)` capped by `Semaphore(3)`.
* Enforce per-request timeouts via `asyncio.wait_for` and retry only `429`/`5xx`.
* Aggregate clean metrics in Pandas and export both a JSON summary and a labeled Matplotlib PNG chart.
* Maintain 100% separation between pure domain logic and I/O so unit tests run offline in < 1 second.

| Grading Criterion | Weight |
| :--- | :---: |
| OOP, Dataclasses & Dependency Injection Architecture | 20% |
| AsyncIO Concurrency, Rate Limiting & Retry Resilience | 25% |
| Pandas Analytics & Publication-Clean Matplotlib Output | 25% |
| CLI Ergonomics, Env Config Hygiene & Error Handling | 15% |
| Offline Automated Unit Test Suite | 15% |

## Complete Mastery Capstones (Full Track 2: Sections 1–10)

### Complete Mastery Capstone 1: Automated File Organizer & Duplicate Cleaner

*Unlocks: Python Programming — Complete Mastery Certification (Basic + Advanced) · Est. Time: 150 mins*

Build a production-grade CLI file organizer that scans folders via `pathlib`, detects exact byte duplicates with `hashlib.sha256`, resolves filename collisions safely, supports `--dry-run` preview and JSON undo manifests, and ships with a full `unittest` suite.

* Declarative extension routing (`Images`, `Docs`, `Code`, `Audio`, `Other`) with collision-safe `_1`, `_2` suffixing.
* Exact duplicate detection via streaming `hashlib.sha256` chunks (never loading giant files into RAM).
* `--dry-run` mode and reversible JSON move-manifest (`--undo`) with zero data loss.
* Isolated temporary-directory `unittest` tests covering collisions, duplicates, and undo rollback.

### Complete Mastery Capstone 2: Ethical Web Scraper & Structured Dataset Builder

*Unlocks: Python Programming — Complete Mastery Certification (Basic + Advanced) · Est. Time: 180 mins*

Build a polite, resumable HTML scraper using BeautifulSoup CSS selectors, `re` data extractors, generator streaming to JSONL/CSV, rate-limited retries, and data-cleaning Pandas validation.

* Respect `robots.txt`, custom `User-Agent`, request timeouts, and rate-limit delays.
* Extract structured records cleanly via `BeautifulSoup.select()` and compiled regexes.
* Stream extracted records to JSONL (`O(1)` memory) and validate/deduplicate into clean CSV via Pandas.
* Include offline HTML-fixture unit tests so parsers are verified deterministically.

### Complete Mastery Capstone 3: End-to-End Data Analysis & ML Insights Dashboard

*Unlocks: Python Programming — Complete Mastery Certification (Basic + Advanced) · Est. Time: 210 mins*

Combine the entire 10-section Python stack into an end-to-end analytics & ML script: ingest and clean multi-table CSV/JSON datasets in Pandas, engineer NumPy features with leak-free train/test splits, train and evaluate regression/classification baselines (RMSE, Precision, Recall, F1), and export a multi-panel Matplotlib visual report.

* Multi-table Pandas cleaning (`to_numeric(errors='coerce')`, median imputation, `merge(validate='many_to_one')`).
* Leak-free train/test split and feature scaling fitted strictly on training data.
* Train both a regression baseline (MAE/RMSE) and a binary classifier (Precision/Recall/F1) with reproducible seeds.
* Export a clean multi-panel Matplotlib PNG dashboard and a structured JSON metrics summary.

## Plain-Language Glossary (Sections 6–10)

| Term | Definition | First Seen |
| :--- | :--- | :---: |
| **`.loc` vs `.iloc`** | `.loc` selects by index/column labels; `.iloc` selects by 0-based integer positions. | `PY-9.3` |
| **`@contextlib.contextmanager`** | Turns a single-`yield` generator into a `with`-compatible context manager. | `PY-7.5` |
| **`@dataclass`** | Standard-library class decorator that generates `__init__`, `__repr__`, and `__eq__` from type hints. | `PY-6.6` |
| **`@functools.wraps(fn)`** | Copies `__name__`, `__doc__`, and `__annotations__` from `fn` onto `wrapper`. | `PY-7.4` |
| **`@property`** | Decorator exposing a getter method as an attribute (`obj.attr` instead of `obj.get_attr()`). | `PY-6.2` |
| **`__enter__` / `__exit__`** | Dunder methods invoked automatically when entering and leaving a `with` block. | `PY-7.5` |
| **`__repr__` vs `__str__`** | `__repr__` is for developers/debugging; `__str__` is for end-user display (falls back to `__repr__`). | `PY-6.5` |
| **`argparse`** | Standard library parser for typed CLI flags (`--limit`, `--dry-run`) with auto-generated `--help`. | `PY-10.7` |
| **`asyncio.gather()`** | Schedules multiple awaitables concurrently and collects their results in input order. | `PY-8.5` |
| **`asyncio.Semaphore(k)`** | Async concurrency limiter allowing at most `k` coroutines inside `async with sem:` simultaneously. | `PY-8.5` |
| **`asyncio.wait_for()`** | Cancels a coroutine and raises `TimeoutError` if it exceeds the deadline. | `PY-8.5` |
| **`axis=0` vs `axis=1`** | `axis=0` aggregates vertically down each column; `axis=1` aggregates horizontally across each row. | `PY-9.2` |
| **`DataFrame`** | 2D labeled tabular structure with heterogeneous column dtypes. | `PY-9.3` |
| **`dtype`** | The uniform low-level data type (`int32`, `float64`, `bool`) shared by every element in an `ndarray`. | `PY-9.1` |
| **`errors='coerce'`** | Turns unparseable strings into `NaN` instead of crashing `pd.to_numeric`. | `PY-9.4` |
| **`field(default_factory=list)`** | Creates a fresh mutable default container per instance instead of sharing one. | `PY-6.6` |
| **`fig.tight_layout()`** | Automatically adjusts subplot padding so axis labels and titles never overlap or clip. | `PY-9.6` |
| **`Figure` vs `Axes`** | `Figure` is the overall canvas/window; `Axes` (`ax`) is an individual plot area with x/y axes. | `PY-9.6` |
| **`frozen=True`** | Makes dataclass instances immutable (raises `FrozenInstanceError` on mutation) and hashable. | `PY-6.6` |
| **`functools.partial`** | Creates a new function with one or more positional/keyword arguments pre-bound. | `PY-7.3` |
| **`isinstance()`** | Checks whether an object is an instance of a class or any of its subclasses. | `PY-6.3` |
| **`itertools.groupby`** | Groups consecutive elements sharing the same key (requires pre-sorted input for global grouping). | `PY-7.3` |
| **`itertools.islice`** | Lazily slices any iterator (even infinite ones) without converting to a list. | `PY-7.3` |
| **`merge(..., validate=...)`** | Checks join cardinality (`one_to_one`, `many_to_one`) to catch duplicate-key row explosions. | `PY-9.5` |
| **`ndarray`** | Homogeneous, fixed-dtype, contiguous N-dimensional array powering numerical Python. | `PY-9.1` |
| **`NotImplemented`** | Special sentinel returned by comparison/operator dunders when the other operand's type is unsupported. | `PY-6.5` |
| **`plt.close(fig)`** | Frees Matplotlib figure memory after saving—essential in loops and server scripts. | `PY-9.6` |
| **`pyproject.toml`** | Modern standard configuration file for Python packaging, dependencies, and tool settings (Ruff, pytest). | `PY-8.6` |
| **`re.fullmatch` vs `re.search`** | `fullmatch` requires the entire string to match; `search` finds the first substring match anywhere. | `PY-7.6` |
| **`robots.txt`** | Site-root policy file declaring allowed/disallowed paths and crawl guidelines for automated bots. | `PY-10.3` |
| **`self`** | Conventional first parameter of instance methods referring to the receiver object. | `PY-6.1` |
| **`SettingWithCopyWarning`** | Warning triggered by chained indexing (`df[mask]['col'] = x`); fix with `df.loc[mask, 'col'] = x`. | `PY-9.3` |
| **`super()`** | Delegates method calls to the next class in the MRO without hardcoding parent class names. | `PY-6.3` |
| **`threading.Lock`** | Mutual-exclusion lock acquired via `with lock:` so only one thread enters a critical section at once. | `PY-8.2` |
| **`ThreadPoolExecutor`** | High-level managed thread pool supporting `with` cleanup, `.map()`, and `Future` objects. | `PY-8.2` |
| **`yield from`** | Delegates yielding all elements from a sub-iterable or recursive generator. | `PY-7.2` |
| **Abstract Base Class (`ABC`)** | A base class defining `@abstractmethod` contracts that concrete subclasses must implement. | `PY-6.4` |
| **Blocking Call Trap** | Calling synchronous `time.sleep()` or `requests.get()` inside `async def` stalls all concurrent tasks. | `PY-8.4` |
| **Boolean Masking** | Indexing an array with a matching boolean array (`arr[arr > 0]`) to select or modify matching cells. | `PY-9.2` |
| **Broadcasting** | NumPy's automatic virtual expansion of compatible smaller arrays during element-wise arithmetic. | `PY-9.2` |
| **Class Attribute** | Data defined on the class itself and shared across all instances unless shadowed. | `PY-6.1` |
| **Composition ('has-a')** | Building complex objects by combining smaller focused objects as attributes. | `PY-6.7` |
| **Content Hash (`hashlib.sha256`)** | Cryptographic fingerprint used to detect exact duplicate files regardless of filename. | `PY-10.4` |
| **Coroutine (`async def`)** | A suspendable function that cooperates with the event loop via `await`. | `PY-8.4` |
| **CPU-Bound Workload** | Tasks limited by raw processor computation (e.g., prime sieving, video encoding, matrix math). | `PY-8.1` |
| **CSS Selector (`.select()`)** | Expressive query syntax like `'div.card > a[href]'` for targeting HTML nodes. | `PY-10.3` |
| **Data Leakage** | Accidentally using test-set statistics (like global mean/std) during training, inflating apparent accuracy. | `PY-10.5` |
| **Decorator** | A higher-order function that wraps another function to extend its behavior. | `PY-7.4` |
| **Deduplication (`drop_duplicates`)** | Removes repeated rows based on all columns or a specified key `subset`. | `PY-9.4` |
| **Dependency Injection** | Passing collaborators (e.g., storage, notifier) into `__init__` rather than hardcoding them inside the class. | `PY-6.7` |
| **DOM Tree** | Hierarchical object tree of HTML tags parsed by BeautifulSoup. | `PY-10.3` |
| **Dry-Run Mode** | Simulating and logging planned file moves/deletes without modifying disk. | `PY-10.4` |
| **Duck Typing** | Determining an object's suitability by the presence of methods/attributes rather than its class hierarchy. | `PY-6.4` |
| **Dunder Method** | Special method surrounded by double underscores (`__repr__`, `__add__`) hooked into Python syntax. | `PY-6.5` |
| **Encapsulation** | Hiding internal representation details and enforcing invariants through controlled interfaces. | `PY-6.2` |
| **Event Loop** | Single-threaded scheduler that switches between ready coroutines whenever one hits `await`. | `PY-8.4` |
| **Exception-Safe Teardown** | Placing cleanup inside `try: yield finally: cleanup()` so exceptions never skip teardown. | `PY-7.5` |
| **Exit Code (`0` vs non-zero)** | Process return code signaling success (`0`) or failure (`1+`) to CI/CD and shell scripts. | `PY-10.7` |
| **Exponential Backoff** | Increasing retry wait times (`1s, 2s, 4s...`) so transient server hiccups recover without overload. | `PY-10.1` |
| **F1 Score** | Harmonic mean of Precision and Recall ($2PR/(P+R)$), ideal for imbalanced classes. | `PY-10.6` |
| **Generator Expression** | Parenthesized lazy comprehension `(expr for x in it)` consuming $O(1)$ memory. | `PY-7.2` |
| **Generator Function (`yield`)** | A function that pauses and resumes execution to produce a lazy stream of values. | `PY-7.2` |
| **GIL (Global Interpreter Lock)** | Mutex in CPython ensuring only one thread executes Python bytecode at a time. | `PY-8.1` |
| **I/O-Bound Workload** | Tasks spending most time waiting on network, disk, or database responses. | `PY-8.1` |
| **Idempotency** | An operation (`GET`, `PUT`, `DELETE`) that produces the same result whether called once or multiple times. | `PY-10.1` |
| **Imputation (`fillna`)** | Replacing missing (`NaN`) cells with a sensible statistic (median/mean) or default. | `PY-9.4` |
| **Instance Attribute** | Data stored on `self` inside `__init__`, unique to each object. | `PY-6.1` |
| **IPC Overhead** | Time spent serializing/transferring data between processes—batch small tasks with `chunksize`. | `PY-8.3` |
| **Iterator Protocol** | Implementing `__iter__()` and `__next__()` (raising `StopIteration` when exhausted). | `PY-7.1` |
| **Lazy Evaluation** | Computing each value only when requested rather than pre-allocating everything in RAM. | `PY-7.1` |
| **MRO (Method Resolution Order)** | The deterministic C3-linearized chain of classes Python searches when looking up a method. | `PY-6.3` |
| **Named Aggregation (`.agg(...)`)** | Computes multiple custom-named summary columns in one `groupby` pass. | `PY-9.5` |
| **Named Capture Group (`(?P<name>...)`)** | Extracts matched sub-parts into a readable dictionary via `match.groupdict()`. | `PY-7.6` |
| **OpenAPI / Swagger** | Machine-readable API specification auto-generated by FastAPI from Python type hints. | `PY-10.2` |
| **Overfitting vs. Underfitting** | Overfitting memorizes training noise (high train, low test); underfitting is too simple (low train, low test). | `PY-10.5` |
| **Pagination** | Fetching large API collections across multiple pages using `page`/`offset` or `next_cursor` tokens. | `PY-10.1` |
| **Parameterized Decorator** | A decorator factory `def repeat(n): def dec(fn): ...` accepting configuration arguments. | `PY-7.4` |
| **Pickling** | Serializing Python objects into bytes so they can be sent across OS process boundaries. | `PY-8.3` |
| **Polymorphism** | Treating objects of different types uniformly through a shared method interface. | `PY-6.4` |
| **Precision vs. Recall** | Precision = fraction of predicted positives that are true; Recall = fraction of actual positives caught. | `PY-10.6` |
| **Race Condition** | Non-deterministic bug when two threads read-modify-write shared state concurrently without synchronization. | `PY-8.2` |
| **Raw String (`r'...'`)** | String literal that preserves backslashes verbatim—essential for regex patterns. | `PY-7.6` |
| **Read-Only Property** | A `@property` with no setter; attempting to assign to it raises `AttributeError`. | `PY-6.2` |
| **RESTful Resource** | Modeling APIs around noun endpoints (`/tasks`, `/tasks/42`) acted on by HTTP verbs. | `PY-10.2` |
| **RMSE (Root Mean Squared Error)** | Square root of average squared prediction error—penalizes large regression mistakes heavily. | `PY-10.6` |
| **Schema Validation** | Verifying incoming JSON field types, required keys, and value ranges at the API boundary. | `PY-10.2` |
| **Separation of Concerns** | Keeping pure business logic isolated from CLI/HTTP/filesystem I/O. | `PY-10.7` |
| **Shell Injection** | Security vulnerability caused by passing untrusted strings into `subprocess.run(..., shell=True)`. | `PY-10.4` |
| **Single-Pass Exhaustion** | Once an iterator raises `StopIteration`, iterating over it again yields zero items. | `PY-7.1` |
| **Spawn Guard (`__main__`)** | Mandatory `if __name__ == '__main__':` guard preventing child processes from re-spawning pools infinitely. | `PY-8.3` |
| **Split-Apply-Combine (`groupby`)** | Splits rows by key, applies aggregation functions per group, and combines results. | `PY-9.5` |
| **Strategy Pattern** | Swapping behavior algorithms at runtime by injecting different callable/object strategies. | `PY-6.7` |
| **Train / Test Split** | Holding out unseen data (e.g., 20%) strictly to evaluate generalization. | `PY-10.5` |
| **Vectorization** | Expressing element-wise array math directly (`arr * 2`) so compiled C loops run instead of Python loops. | `PY-9.1` |
| **Version Pinning (`==`)** | Locking exact dependency versions (`fastapi==0.115.0`) for reproducible builds. | `PY-8.6` |
| **Virtual Environment (`venv`)** | An isolated directory containing its own Python interpreter and `site-packages` folder. | `PY-8.6` |