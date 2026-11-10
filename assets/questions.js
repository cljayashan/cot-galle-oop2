/*
  Final Revision question bank.
  mcq: q = question, o = four options, a = answer letter, e = explanation, r = topic to review.
  structured: q = question, m = marks, a = model answer, r = topic to review.
  Answers use a small markup: blank line = new paragraph, ``` fences = code, "- " = bullet, `code`, **bold**.
*/
window.QUESTIONS = {
 "mcq": [
  {
   "title": "Unit 1: Basics of Computer Programming",
   "items": [
    {
     "q": "Which statement best defines an algorithm?",
     "o": [
      "A program written in the Java language",
      "A finite, ordered set of clear steps that solves a problem",
      "A list of the variables used by a program",
      "A diagram drawn with standard symbols"
     ],
     "a": "b",
     "e": "An algorithm is finite, ordered and unambiguous. A program is an algorithm written in a language a computer understands.",
     "r": "1.1.1"
    },
    {
     "q": "Which property of an algorithm requires every step to be clear and unambiguous?",
     "o": [
      "Finiteness",
      "Definiteness",
      "Effectiveness",
      "Correctness"
     ],
     "a": "b",
     "e": "Definiteness means each step has exactly one meaning, so anyone following it does the same thing.",
     "r": "1.1.1"
    },
    {
     "q": "A list of steps that never stops breaks which property of an algorithm?",
     "o": [
      "Input",
      "Definiteness",
      "Effectiveness",
      "Finiteness"
     ],
     "a": "d",
     "e": "Finiteness: an algorithm must end after a limited number of steps.",
     "r": "1.1.1"
    },
    {
     "q": "What is the minimum number of outputs an algorithm must produce?",
     "o": [
      "One",
      "Two",
      "Zero",
      "One for every input"
     ],
     "a": "a",
     "e": "An algorithm takes zero or more inputs but must produce at least one result.",
     "r": "1.1.1"
    },
    {
     "q": "Which control structure chooses between two paths using a condition?",
     "o": [
      "Definiteness",
      "Iteration",
      "Selection",
      "Sequence"
     ],
     "a": "c",
     "e": "Selection (if / else) uses a condition to choose a path.",
     "r": "1.1.2"
    },
    {
     "q": "Repeating steps while a condition holds is called:",
     "o": [
      "Abstraction",
      "Iteration",
      "Selection",
      "Sequence"
     ],
     "a": "b",
     "e": "Iteration is a loop: the steps repeat while the condition is true.",
     "r": "1.1.2"
    },
    {
     "q": "In the problem-solving method, what comes straight after writing the plan in plain language?",
     "o": [
      "Coding, running and testing",
      "Refining it into a flowchart or pseudocode",
      "Understanding the inputs and outputs",
      "Tracing it by hand with sample data"
     ],
     "a": "b",
     "e": "The order is understand, plan, refine into a flowchart or pseudocode, trace by hand, then code and test.",
     "r": "1.1.2"
    },
    {
     "q": "Which flowchart symbol marks Start and Stop?",
     "o": [
      "Diamond (decision)",
      "Oval (terminator)",
      "Rectangle (process)",
      "Parallelogram (input/output)"
     ],
     "a": "b",
     "e": "The oval, or rounded rectangle, is the terminator used for Start and Stop.",
     "r": "1.2.1"
    },
    {
     "q": "Which flowchart symbol is used to read a value or display a result?",
     "o": [
      "Rectangle",
      "Small circle",
      "Parallelogram",
      "Diamond"
     ],
     "a": "c",
     "e": "The parallelogram is the input/output symbol.",
     "r": "1.2.1"
    },
    {
     "q": "How many exits must a decision diamond have?",
     "o": [
      "Exactly one",
      "Exactly two, labelled Yes/No or True/False",
      "Three or more",
      "None"
     ],
     "a": "b",
     "e": "A decision is a yes/no question, so it has exactly two labelled exits.",
     "r": "1.2.1"
    },
    {
     "q": "In a flowchart, the step `total = total + i` is drawn in which symbol?",
     "o": [
      "Diamond (decision)",
      "Oval (terminator)",
      "Rectangle (process)",
      "Parallelogram (input/output)"
     ],
     "a": "c",
     "e": "Calculations and assignments go in a process rectangle.",
     "r": "1.2.1"
    },
    {
     "q": "How is a loop shown in a flowchart?",
     "o": [
      "An arrow returns from the end of the loop body to a point before a decision diamond",
      "Two Start symbols are used",
      "A connector is drawn after the Stop symbol",
      "A parallelogram with two exits is used"
     ],
     "a": "a",
     "e": "A loop always has a decision diamond with one exit leading out and one path that returns to before the diamond.",
     "r": "1.2.2"
    },
    {
     "q": "What is a flowchart connector (small circle) used for?",
     "o": [
      "Showing a calculation",
      "Joining parts of a chart, for example across pages, so flow lines do not cross",
      "Marking the start of the chart",
      "Asking a yes/no question"
     ],
     "a": "b",
     "e": "Connectors join separate parts of a chart and help avoid crossing lines.",
     "r": "1.2.1"
    },
    {
     "q": "Which pseudocode loop always runs its body at least once?",
     "o": [
      "`FOR ... TO`",
      "`REPEAT ... UNTIL`",
      "`WHILE ... DO`",
      "`IF ... THEN`"
     ],
     "a": "b",
     "e": "`REPEAT ... UNTIL` tests its condition after the body (a post-test loop), so the body runs at least once.",
     "r": "1.3.1"
    },
    {
     "q": "In this module's pseudocode conventions, which keyword displays a value?",
     "o": [
      "`PRINT`",
      "`READ`",
      "`RETURN`",
      "`BEGIN`"
     ],
     "a": "a",
     "e": "`PRINT value` is output; `READ name` is input.",
     "r": "1.3.1"
    },
    {
     "q": "In pseudocode, what does the condition `n MOD d = 0` test?",
     "o": [
      "Whether d is zero",
      "Whether d divides n exactly",
      "Whether n is greater than d",
      "Whether n equals d"
     ],
     "a": "b",
     "e": "`MOD` gives the remainder; a remainder of 0 means d divides n exactly. It is used in the `isPrime` procedure.",
     "r": "1.3.2"
    },
    {
     "q": "In a loop that reads numbers until the user enters 0, the value 0 is called:",
     "o": [
      "A counter",
      "A parameter",
      "A sentinel value",
      "A boundary value"
     ],
     "a": "c",
     "e": "A sentinel is a special input value that signals the end of the data, as in Example 4.",
     "r": "1.3.2"
    },
    {
     "q": "What does a trace table record?",
     "o": [
      "The value of each variable after each step",
      "Only the final output",
      "The error messages reported by the compiler",
      "The flowchart symbols used in the algorithm"
     ],
     "a": "a",
     "e": "A trace table follows every variable step by step so you can find logic errors without a computer.",
     "r": "1.4.1"
    },
    {
     "q": "Trace the Sum of 1 to N algorithm with N = 3. What is printed?",
     "o": [
      "6",
      "4",
      "10",
      "3"
     ],
     "a": "a",
     "e": "total becomes 1, then 3, then 6; the loop ends when i becomes 4.",
     "r": "1.4.1"
    },
    {
     "q": "A missing semicolon in Java code is which type of error?",
     "o": [
      "Logic error",
      "Boundary error",
      "Runtime error",
      "Syntax error"
     ],
     "a": "d",
     "e": "It breaks the language rules, so the compiler rejects the code.",
     "r": "1.4.2"
    },
    {
     "q": "A program runs without crashing but uses `<` instead of `<=` and prints the wrong total. This is a:",
     "o": [
      "Runtime error",
      "Compiler error",
      "Syntax error",
      "Logic error"
     ],
     "a": "d",
     "e": "The program is valid and runs, but the logic gives a wrong result.",
     "r": "1.4.2"
    },
    {
     "q": "Integer division by zero while the program is running causes a:",
     "o": [
      "Syntax error",
      "Logic error",
      "Runtime error",
      "Warning only"
     ],
     "a": "c",
     "e": "The code compiles, but it stops with an `ArithmeticException` when the division happens.",
     "r": "1.4.2"
    },
    {
     "q": "Grade C is for marks 50 to 64. Which pair of values are boundary test data for the lower edge of grade C?",
     "o": [
      "20 and 30",
      "80 and 90",
      "55 and 60",
      "49 and 50"
     ],
     "a": "d",
     "e": "Boundary data sits on both sides of an edge: 49 should give F and 50 should give C.",
     "r": "1.4.2"
    },
    {
     "q": "Testing one method or one class on its own is called:",
     "o": [
      "Boundary testing",
      "System testing",
      "Unit testing",
      "Integration testing"
     ],
     "a": "c",
     "e": "Unit testing checks one unit; integration testing checks classes together; system testing checks the whole program.",
     "r": "1.4.2"
    },
    {
     "q": "In an IDE, what is a breakpoint?",
     "o": [
      "The last line of the program",
      "A syntax error that stops compilation",
      "A marker on a line where the debugger pauses the program",
      "A comment that switches a line off"
     ],
     "a": "c",
     "e": "The debugger pauses at a breakpoint so you can step through the code and watch variables.",
     "r": "1.4.3"
    }
   ]
  },
  {
   "title": "Unit 2: Introduction to Object-Oriented Programming",
   "items": [
    {
     "q": "What is a programming paradigm?",
     "o": [
      "A style or way of organising a program",
      "A kind of flowchart",
      "A type of program error",
      "A programming language"
     ],
     "a": "a",
     "e": "Procedural and object-oriented programming are two paradigms.",
     "r": "2.1"
    },
    {
     "q": "In procedural programming, a program is mainly made of:",
     "o": [
      "Objects that bundle data with methods",
      "Classes and interfaces",
      "Procedures (functions) that operate on separate data",
      "Database tables"
     ],
     "a": "c",
     "e": "Data and functions are separate; the task is broken into functions that are called in order.",
     "r": "2.1"
    },
    {
     "q": "What is the main weakness of the procedural bank example with a global `balance` variable?",
     "o": [
      "Any part of the program can change the data directly",
      "It cannot perform arithmetic",
      "It needs a database to run",
      "It cannot be compiled"
     ],
     "a": "a",
     "e": "With global data, one mistake anywhere in the program can corrupt the balance.",
     "r": "2.1"
    },
    {
     "q": "In object-oriented programming, an object bundles:",
     "o": [
      "Its own data (attributes) and the methods that work on that data",
      "Global variables shared by all objects",
      "Only data",
      "Only functions"
     ],
     "a": "a",
     "e": "Each object keeps its own data behind its methods.",
     "r": "2.1"
    },
    {
     "q": "Which is a typical use of the procedural paradigm?",
     "o": [
      "Enterprise systems built by many teams",
      "Games with many interacting characters",
      "Small scripts and system utilities",
      "Large GUI applications"
     ],
     "a": "c",
     "e": "Procedural code suits small, step-by-step tasks; OOP suits large applications.",
     "r": "2.2"
    },
    {
     "q": "Which pillar of OOP means \"one interface, many forms\"?",
     "o": [
      "Abstraction",
      "Polymorphism",
      "Encapsulation",
      "Inheritance"
     ],
     "a": "b",
     "e": "Polymorphism lets the same call behave differently depending on the object.",
     "r": "2.2.1"
    },
    {
     "q": "Which pillar bundles data with methods and hides the details?",
     "o": [
      "Abstraction",
      "Encapsulation",
      "Inheritance",
      "Polymorphism"
     ],
     "a": "b",
     "e": "Encapsulation hides the data so it can only be reached through methods.",
     "r": "2.2.1"
    },
    {
     "q": "Which pillar lets a new class reuse an existing class?",
     "o": [
      "Polymorphism",
      "Abstraction",
      "Inheritance",
      "Encapsulation"
     ],
     "a": "c",
     "e": "A subclass inherits the attributes and methods of its superclass.",
     "r": "2.2.1"
    },
    {
     "q": "Why are large object-oriented programs usually easier to maintain than large procedural ones?",
     "o": [
      "They contain no functions",
      "They always run faster",
      "They do not use variables",
      "Changes usually stay inside the class concerned"
     ],
     "a": "d",
     "e": "Because data and behaviour are bundled, a change to one kind of thing is made in one class.",
     "r": "2.2"
    },
    {
     "q": "In the OOP version of the student marks system, adding grade logic changes:",
     "o": [
      "Only the Student class",
      "All the parallel arrays",
      "The Java compiler",
      "Every function in the program"
     ],
     "a": "a",
     "e": "The grade rule is a method of Student, so nothing else needs to change.",
     "r": "2.2.1"
    }
   ]
  },
  {
   "title": "Unit 3: OOP Concepts",
   "items": [
    {
     "q": "Which statement about classes and objects is correct?",
     "o": [
      "A class is a variable stored inside an object",
      "A class and an object are the same thing",
      "A class is a blueprint; an object is an instance created from it",
      "An object is a blueprint; a class is an instance created from it"
     ],
     "a": "c",
     "e": "One class can create many objects, each with its own values.",
     "r": "3.1.1"
    },
    {
     "q": "The attributes of an object store its:",
     "o": [
      "Behaviour",
      "Class name",
      "State",
      "Return type"
     ],
     "a": "c",
     "e": "Attributes (fields) hold the state; methods define the behaviour.",
     "r": "3.1.2"
    },
    {
     "q": "What does the return type `void` mean?",
     "o": [
      "The method is private",
      "The method returns `null`",
      "The method has an empty body",
      "The method returns nothing"
     ],
     "a": "d",
     "e": "`void` means no value is returned to the caller.",
     "r": "3.1.2"
    },
    {
     "q": "After `Student s3 = s1;` the statement `s3.marks = 90;` runs. What is `s1.marks` now?",
     "o": [
      "0",
      "90, because both variables refer to the same object",
      "Unchanged, because `s3` is a copy",
      "The code does not compile"
     ],
     "a": "b",
     "e": "Assigning a reference copies the address, not the object.",
     "r": "3.1.3"
    },
    {
     "q": "What does `Student s1;` on its own do?",
     "o": [
      "Creates a Student object",
      "Declares a reference variable but creates no object",
      "Calls the Student constructor",
      "Allocates a Student on the heap"
     ],
     "a": "b",
     "e": "Only `new Student(...)` creates an object; until then `s1` refers to nothing.",
     "r": "3.1.3"
    },
    {
     "q": "The keyword `this` refers to:",
     "o": [
      "The current object",
      "The parent class",
      "The last object created",
      "The class as a whole"
     ],
     "a": "a",
     "e": "It is used, for example, to tell the attribute `this.name` from the parameter `name`.",
     "r": "3.1.4"
    },
    {
     "q": "Which statement about constructors is true?",
     "o": [
      "A constructor must be declared `void`",
      "A constructor must be called separately after `new`",
      "A constructor can have any name",
      "A constructor has the same name as the class and no return type"
     ],
     "a": "d",
     "e": "It runs automatically when the object is created with `new`.",
     "r": "3.1.4"
    },
    {
     "q": "A class has only the constructor `Student(String name)`. What happens with `new Student()`?",
     "o": [
      "`name` is set to \"Unknown\"",
      "`name` is set to `null`",
      "A compile error, because no no-argument constructor exists",
      "Java supplies a default constructor automatically"
     ],
     "a": "c",
     "e": "Once you write any constructor, Java no longer supplies the default one.",
     "r": "3.1.4"
    },
    {
     "q": "A constructor that builds an object from another object of the same class is a:",
     "o": [
      "Copy constructor",
      "Destructor",
      "Default constructor",
      "Static constructor"
     ],
     "a": "a",
     "e": "For example `Student(Student other)` copies `other.name` and `other.marks`.",
     "r": "3.1.4"
    },
    {
     "q": "In Java, how should resources such as open files be released?",
     "o": [
      "With `finalize()`",
      "With `System.gc()`",
      "With a destructor `~ClassName()`",
      "With `close()`, usually called automatically by try-with-resources"
     ],
     "a": "d",
     "e": "Java has no C++-style destructors; `finalize()` is deprecated and `System.gc()` is only a request.",
     "r": "3.1.5"
    },
    {
     "q": "Which pair of methods is valid overloading?",
     "o": [
      "`int add(int x, int y)` and `int add(int y, int x)`",
      "`int add(int a, int b)` and `double add(double a, double b)`",
      "`int add(int a)` and `int add(int b)`",
      "`int add(int a)` and `double add(int a)`"
     ],
     "a": "b",
     "e": "The parameter types must differ. Changing only the return type or the parameter names is not overloading.",
     "r": "3.1.6"
    },
    {
     "q": "A static attribute is:",
     "o": [
      "A separate copy stored in every object",
      "A value that can never change",
      "Usable only inside constructors",
      "One copy shared by all objects of the class"
     ],
     "a": "d",
     "e": "For example `static int count` counts all Student objects created.",
     "r": "3.1.7"
    },
    {
     "q": "Where is the object created by `new Student(\"Nimal\", 80)` stored?",
     "o": [
      "In the class file",
      "On the stack",
      "In a CPU register",
      "On the heap"
     ],
     "a": "d",
     "e": "Everything created with `new` lives on the heap.",
     "r": "3.2.1"
    },
    {
     "q": "A local reference variable `s` declared inside `main` is stored:",
     "o": [
      "On the stack",
      "Inside the object it refers to",
      "On the heap",
      "In the garbage collector"
     ],
     "a": "a",
     "e": "Local variables live in the method's stack frame; the object they point to is on the heap.",
     "r": "3.2.1"
    },
    {
     "q": "In C++, what is the result of allocating with `new` and never calling `delete`?",
     "o": [
      "A dangling pointer",
      "A syntax error",
      "A memory leak",
      "Automatic garbage collection"
     ],
     "a": "c",
     "e": "The memory is never released, so the program's memory use keeps growing.",
     "r": "3.2.1"
    },
    {
     "q": "Calling a method on a reference that holds `null` throws:",
     "o": [
      "`ArrayIndexOutOfBoundsException`",
      "`NullPointerException`",
      "`ArithmeticException`",
      "`ClassCastException`"
     ],
     "a": "b",
     "e": "There is no object to run the method on.",
     "r": "3.2.1"
    },
    {
     "q": "When does an object become eligible for garbage collection?",
     "o": [
      "As soon as its constructor finishes",
      "While the method that created it is still using it",
      "When no live reference can reach it",
      "When `System.gc()` is called"
     ],
     "a": "c",
     "e": "Unreachable objects can be reclaimed by the garbage collector.",
     "r": "3.2.2"
    },
    {
     "q": "What does `System.gc()` do?",
     "o": [
      "It must be called to free memory in Java",
      "It deletes the object it is called on",
      "It only requests a garbage collection; it cannot force one",
      "It immediately deletes every object"
     ],
     "a": "c",
     "e": "The JVM decides when to collect; the programmer's job is to drop references that are no longer needed.",
     "r": "3.2.2"
    },
    {
     "q": "After `a = new Student(...)` (object 1), `b = new Student(...)` (object 2) and then `a = b;`, which object is eligible for garbage collection?",
     "o": [
      "Both objects",
      "Object 2",
      "Neither object",
      "Object 1"
     ],
     "a": "d",
     "e": "Nothing refers to object 1 any more; object 2 is still referenced by both `a` and `b`.",
     "r": "3.2.2"
    },
    {
     "q": "Which access modifier is the most restrictive?",
     "o": [
      "`private`",
      "`public`",
      "default (no keyword)",
      "`protected`"
     ],
     "a": "a",
     "e": "From most to least restrictive: `private`, default, `protected`, `public`.",
     "r": "3.3.1"
    },
    {
     "q": "A member declared with no access keyword is visible:",
     "o": [
      "Only inside its own package",
      "Only inside its own class",
      "In subclasses in any package",
      "Everywhere"
     ],
     "a": "a",
     "e": "The default level is also called package-private.",
     "r": "3.3.1"
    },
    {
     "q": "A `protected` member can be used from:",
     "o": [
      "Its own package and subclasses in other packages",
      "Anywhere",
      "Its own class only",
      "Its own package only"
     ],
     "a": "a",
     "e": "`protected` adds subclass access to the default (package) level.",
     "r": "3.3.1"
    },
    {
     "q": "What does `final` mean on a class?",
     "o": [
      "The class cannot be instantiated",
      "The class must be abstract",
      "The class has only static methods",
      "The class cannot be extended"
     ],
     "a": "d",
     "e": "For example, `String` is a final class. A class that cannot be instantiated is `abstract`.",
     "r": "3.3.2"
    },
    {
     "q": "Why can a `static` method not use `this`?",
     "o": [
      "It is always private",
      "`this` works only in constructors",
      "Static methods cannot have local variables",
      "It belongs to the class, not to any object"
     ],
     "a": "d",
     "e": "There is no current object when a static method runs.",
     "r": "3.3.2"
    },
    {
     "q": "How is encapsulation usually achieved in Java?",
     "o": [
      "`private` attributes with public getters and setters",
      "`public` attributes",
      "Inheriting from `Object`",
      "Making every method `static`"
     ],
     "a": "a",
     "e": "The data is hidden and changed only through controlled methods.",
     "r": "3.4.1"
    },
    {
     "q": "What is the main benefit of a setter over a public attribute?",
     "o": [
      "The program runs faster",
      "The class no longer needs a constructor",
      "Any class can change the value freely",
      "The setter can validate the new value and reject invalid ones"
     ],
     "a": "d",
     "e": "For example, `setBalance` can reject a negative balance.",
     "r": "3.4.1"
    },
    {
     "q": "How do you make an attribute read-only for other classes?",
     "o": [
      "Make it private and provide a getter but no setter",
      "Make it protected",
      "Provide a setter but no getter",
      "Make it public"
     ],
     "a": "a",
     "e": "Without a setter the value can be read but not changed from outside.",
     "r": "3.4.1"
    },
    {
     "q": "Inheritance models which kind of relationship?",
     "o": [
      "part-of",
      "uses-a",
      "has-a",
      "is-a"
     ],
     "a": "d",
     "e": "A Dog is an Animal. Has-a and part-of are aggregation and composition.",
     "r": "3.5.1"
    },
    {
     "q": "Which keyword makes a class inherit from another class?",
     "o": [
      "`super`",
      "`implements`",
      "`inherits`",
      "`extends`"
     ],
     "a": "d",
     "e": "A class `extends` one class and `implements` interfaces.",
     "r": "3.5.1"
    },
    {
     "q": "What is true about `super(name)` in a constructor?",
     "o": [
      "It can be placed anywhere in the constructor",
      "It creates a separate parent object",
      "It calls an ordinary method called super",
      "It calls the parent's constructor and must be the first statement"
     ],
     "a": "d",
     "e": "The parent part of the object is initialised first.",
     "r": "3.5.1"
    },
    {
     "q": "Every Java class ultimately inherits from:",
     "o": [
      "No class at all",
      "`java.lang.Class`",
      "`java.lang.Object`",
      "`java.lang.Main`"
     ],
     "a": "c",
     "e": "`Object` is the root of every class hierarchy in Java.",
     "r": "3.5.2"
    },
    {
     "q": "The chain Animal, then Dog, then Puppy is an example of:",
     "o": [
      "Multilevel inheritance",
      "Composition",
      "Multiple inheritance",
      "Hierarchical inheritance"
     ],
     "a": "a",
     "e": "Each class extends the one above it in a chain.",
     "r": "3.5.2"
    },
    {
     "q": "How does Java support multiple inheritance?",
     "o": [
      "By calling `super` twice",
      "A class can implement several interfaces",
      "It does not support it in any form",
      "A class can extend several classes"
     ],
     "a": "b",
     "e": "Java allows one superclass but many interfaces, which avoids the diamond problem.",
     "r": "3.5.3"
    },
    {
     "q": "What is the diamond problem?",
     "o": [
      "A loop that never ends",
      "The ambiguity when a class inherits the same method from two parents that override it differently",
      "A flowchart with two decision diamonds",
      "A memory leak caused by circular references"
     ],
     "a": "b",
     "e": "Class D cannot tell which version of `show()` to use from B and C.",
     "r": "3.5.3"
    },
    {
     "q": "Method overriding requires:",
     "o": [
      "The same name with different parameters, in the same class",
      "The same name and the same parameter list, in a subclass",
      "A different name with the same parameters",
      "Only the same return type"
     ],
     "a": "b",
     "e": "Same name with different parameters is overloading.",
     "r": "3.5.4"
    },
    {
     "q": "What is the purpose of the `@Override` annotation?",
     "o": [
      "It allows a final method to be overridden",
      "It makes the method static",
      "The compiler checks that the method really overrides a parent method",
      "It makes the method run faster"
     ],
     "a": "c",
     "e": "A misspelt method name then becomes a compile error instead of a silent new method.",
     "r": "3.5.4"
    },
    {
     "q": "Which of these methods can be overridden in a subclass?",
     "o": [
      "A private method",
      "A final method",
      "A static method",
      "A public instance method that is not final"
     ],
     "a": "d",
     "e": "`final`, `private` and `static` methods cannot be overridden.",
     "r": "3.5.4"
    },
    {
     "q": "Puppy extends Dog, which extends Animal. When `new Puppy()` runs, in what order do the constructor bodies finish?",
     "o": [
      "Puppy, Dog, Animal",
      "Animal, Dog, Puppy",
      "Only Puppy's constructor runs",
      "Dog, Animal, Puppy"
     ],
     "a": "b",
     "e": "Each constructor calls `super(...)` first, so parents are built before children.",
     "r": "3.5.5"
    },
    {
     "q": "Run-time polymorphism is achieved by:",
     "o": [
      "Method overloading",
      "Method overriding",
      "Constructors",
      "Static methods"
     ],
     "a": "b",
     "e": "Overloading gives compile-time polymorphism; overriding gives run-time polymorphism.",
     "r": "3.6.1"
    },
    {
     "q": "Given `Shape s = new Circle(3);` which `area()` runs when `s.area()` is called?",
     "o": [
      "Circle's, chosen at run time from the actual object",
      "Shape's, because the reference type is Shape",
      "None: the code does not compile",
      "Both, one after the other"
     ],
     "a": "a",
     "e": "Java uses the class of the actual object for overridden methods (dynamic binding).",
     "r": "3.6.2"
    },
    {
     "q": "What is the main power of polymorphism?",
     "o": [
      "It removes the need for classes",
      "It makes every method static",
      "It lets an object change its class at run time",
      "Code written for the general type keeps working when new subclasses are added"
     ],
     "a": "d",
     "e": "A loop over `Shape[]` handles any shape, including future ones.",
     "r": "3.6.2"
    },
    {
     "q": "Which statement about upcasting is true?",
     "o": [
      "It is automatic and safe",
      "It always throws an exception",
      "It needs an explicit cast and an `instanceof` check",
      "It is not allowed in Java"
     ],
     "a": "a",
     "e": "A Circle is always a Shape, so `Shape s = new Circle(2);` needs no cast.",
     "r": "3.6.3"
    },
    {
     "q": "`Shape s = new Rectangle(4, 5); Circle c = (Circle) s;` What happens?",
     "o": [
      "It works and `c` refers to a circle",
      "It compiles, but throws a `ClassCastException` at run time",
      "`c` is set to `null`",
      "The rectangle is converted into a circle"
     ],
     "a": "b",
     "e": "The object is not a Circle; check with `instanceof` before downcasting.",
     "r": "3.6.3"
    },
    {
     "q": "Abstraction means:",
     "o": [
      "Copying code from a parent class",
      "Creating many objects from one class",
      "Showing the essential features and hiding unnecessary details",
      "Making every attribute private"
     ],
     "a": "c",
     "e": "It answers \"what does it do?\" and ignores \"how does it do it?\".",
     "r": "3.7"
    },
    {
     "q": "Which statement about abstract classes is true?",
     "o": [
      "They cannot have attributes",
      "They can be instantiated with `new`",
      "They cannot be instantiated but can have constructors and concrete methods",
      "They may contain only abstract methods"
     ],
     "a": "c",
     "e": "An abstract class is a partial base for related subclasses.",
     "r": "3.8.1"
    },
    {
     "q": "A concrete (non-abstract) subclass of an abstract class must:",
     "o": [
      "Have no constructor",
      "Implement all of the inherited abstract methods",
      "Be declared abstract itself",
      "Override every concrete method"
     ],
     "a": "b",
     "e": "Otherwise the compiler reports that the class \"is not abstract and does not override\" the method.",
     "r": "3.8.1"
    },
    {
     "q": "An attribute declared in an interface is:",
     "o": [
      "A private variable",
      "A local variable",
      "A `public static final` constant",
      "An instance variable"
     ],
     "a": "c",
     "e": "For example `double MAX_LIMIT = 100000;` in `Payable`.",
     "r": "3.8.2"
    },
    {
     "q": "Which statement about classes and interfaces is correct?",
     "o": [
      "A class can extend one class and implement many interfaces",
      "A class can extend many classes",
      "A class can extend many classes and implement one interface",
      "A class can implement only one interface"
     ],
     "a": "a",
     "e": "This is how Java provides multiple inheritance of type.",
     "r": "3.8.3"
    },
    {
     "q": "Bird, Aeroplane and Drone are unrelated classes that can all fly. What is the best design?",
     "o": [
      "An abstract class `Flyer` that all three extend",
      "An interface `Flyable` that each class implements",
      "Making each class a subclass of the next",
      "A static method in a utility class"
     ],
     "a": "b",
     "e": "Interfaces suit unrelated classes that share a capability (can-do).",
     "r": "3.8.3"
    },
    {
     "q": "In the ATM example, the private `balance` that can only change through checked `withdraw` and `deposit` methods illustrates:",
     "o": [
      "Inheritance",
      "Abstraction",
      "Polymorphism",
      "Encapsulation"
     ],
     "a": "d",
     "e": "Hiding the data behind checked operations is encapsulation; the simple ATM interface is the abstraction.",
     "r": "3.9"
    }
   ]
  },
  {
   "title": "Unit 4: Association, Aggregation and Composition",
   "items": [
    {
     "q": "What does association mean?",
     "o": [
      "A whole owns its parts",
      "The parts are destroyed with the whole",
      "One class is a kind of another",
      "Objects use or know about each other, and their lifetimes are independent"
     ],
     "a": "d",
     "e": "Neither object owns the other.",
     "r": "4.1"
    },
    {
     "q": "\"A Teacher teaches Students\" is best modelled as:",
     "o": [
      "Association",
      "Inheritance",
      "Composition",
      "Aggregation"
     ],
     "a": "a",
     "e": "Both objects exist independently and neither is part of the other.",
     "r": "4.1"
    },
    {
     "q": "Which is an example of one-to-many (1:N) multiplicity?",
     "o": [
      "One person has one passport",
      "One student has one index number",
      "Many students take many courses",
      "One customer places many orders"
     ],
     "a": "d",
     "e": "1:N links one object to many others. Many students and many courses is M:N.",
     "r": "4.1"
    },
    {
     "q": "Which describes aggregation?",
     "o": [
      "A whole has parts that can exist independently of it",
      "A whole owns parts that die with it",
      "A subclass and its superclass",
      "Two unrelated objects with no link"
     ],
     "a": "a",
     "e": "It is a weak has-a relationship: has-a, but not owned.",
     "r": "4.2"
    },
    {
     "q": "Which code pattern shows aggregation?",
     "o": [
      "The part is created inside the whole's constructor",
      "The part extends the whole",
      "The part is declared static",
      "The part is created outside the whole and passed in"
     ],
     "a": "d",
     "e": "For example `d.addTeacher(t1)`, where `t1` was created separately.",
     "r": "4.2"
    },
    {
     "q": "In the Department example, `d = null;` runs after `d.addTeacher(t1);`. What happens to the Teacher object?",
     "o": [
      "The code does not compile",
      "It is destroyed with the department",
      "It still exists, because `t1` still refers to it",
      "It becomes `null`"
     ],
     "a": "c",
     "e": "In aggregation the part outlives the whole.",
     "r": "4.2"
    },
    {
     "q": "Which describes composition?",
     "o": [
      "The objects have independent lifetimes",
      "The parts are shared with other wholes",
      "The whole owns its parts, and the parts cannot exist without it",
      "One class is a kind of another"
     ],
     "a": "c",
     "e": "It is the strongest has-a relationship (part-of).",
     "r": "4.3"
    },
    {
     "q": "A Car creates its Engine inside its own constructor and never shares it. This is:",
     "o": [
      "Composition",
      "Inheritance",
      "Aggregation",
      "Association"
     ],
     "a": "a",
     "e": "The part is created inside the whole and lives and dies with it.",
     "r": "4.3"
    },
    {
     "q": "Which pair is a composition?",
     "o": [
      "House and Room",
      "Teacher and Student",
      "Team and Player",
      "Library and Book"
     ],
     "a": "a",
     "e": "Rooms are part of the house and are destroyed with it. The others are aggregation or association.",
     "r": "4.4"
    },
    {
     "q": "Which relationship is the strongest?",
     "o": [
      "They are all equally strong",
      "Composition",
      "Aggregation",
      "Association"
     ],
     "a": "b",
     "e": "Association is weakest, aggregation is medium and composition is strongest.",
     "r": "4.4"
    },
    {
     "q": "In a UML class diagram, a hollow diamond at the whole end of a line means:",
     "o": [
      "Inheritance",
      "Association",
      "Aggregation",
      "Composition"
     ],
     "a": "c",
     "e": "A filled diamond means composition; a hollow triangle means inheritance.",
     "r": "4.4"
    },
    {
     "q": "In a UML class diagram, a filled (black) diamond means:",
     "o": [
      "Aggregation",
      "Interface implementation",
      "Inheritance",
      "Composition"
     ],
     "a": "d",
     "e": "The whole owns the parts and they die with it.",
     "r": "4.4"
    },
    {
     "q": "In UML, which visibility sign means private?",
     "o": [
      "`+`",
      "`~`",
      "`-`",
      "`#`"
     ],
     "a": "c",
     "e": "`+` is public, `-` is private, `#` is protected and `~` is package (default).",
     "r": "4.4.2"
    },
    {
     "q": "What is the first question to ask when deciding between association, aggregation and composition?",
     "o": [
      "Are the classes in the same package?",
      "Is either class abstract?",
      "Do the classes have the same attributes?",
      "Does one object contain the other as a part?"
     ],
     "a": "d",
     "e": "If not, it is association. If yes, ask whether the part can exist without the whole.",
     "r": "4.4.1"
    },
    {
     "q": "What is the relationship between Playlist and Song?",
     "o": [
      "No relationship",
      "Aggregation",
      "Composition",
      "Inheritance"
     ],
     "a": "b",
     "e": "Deleting a playlist does not delete its songs, and one song can be in many playlists.",
     "r": "4.4.1"
    }
   ]
  }
 ],
 "structured": [
  {
   "title": "Unit 1: Basics of Computer Programming",
   "items": [
    {
     "q": "Define an algorithm and explain three properties of a good algorithm.",
     "m": 4,
     "a": "An **algorithm** is a finite, ordered set of clear steps that solves a problem or performs a task.\n\nAny three properties:\n\n- **Input:** zero or more values are supplied.\n- **Output:** at least one result is produced.\n- **Definiteness:** every step is clear and unambiguous.\n- **Finiteness:** it ends after a limited number of steps.\n- **Effectiveness:** every step is simple enough to be carried out.\n- **Correctness:** it gives the right answer for all valid inputs.",
     "r": "1.1.1"
    },
    {
     "q": "Name the three control structures used in every algorithm and give an everyday example of each.",
     "m": 3,
     "a": "- **Sequence:** steps run one after another. Example: boil water, add tea, pour into a cup.\n- **Selection:** a condition chooses between paths. Example: if it is raining, take an umbrella; otherwise wear a cap.\n- **Iteration:** steps repeat while a condition holds. Example: keep stirring while the sugar has not dissolved.",
     "r": "1.1.2"
    },
    {
     "q": "Write an algorithm, as numbered steps, to find and display the largest of three numbers a, b and c.",
     "m": 5,
     "a": "1. Start.\n2. Read a, b and c.\n3. Set largest to a.\n4. If b is greater than largest, set largest to b.\n5. If c is greater than largest, set largest to c.\n6. Display largest.\n7. Stop.",
     "r": "1.1.3"
    },
    {
     "q": "List the five steps of the problem-solving method and say briefly what happens in each.",
     "m": 5,
     "a": "1. **Understand the problem:** identify the inputs, outputs and rules.\n2. **Plan:** write the steps in plain language.\n3. **Refine:** turn the plan into a flowchart or pseudocode.\n4. **Trace:** dry-run it by hand with sample data to find mistakes.\n5. **Code, run and test:** write the program and test it with normal, boundary and invalid data.",
     "r": "1.1.2"
    },
    {
     "q": "A year is a leap year if it is divisible by 4 but not by 100, or if it is divisible by 400. Write an algorithm that reads a year and displays whether it is a leap year. Give the result for 1900 and 2000.",
     "m": 5,
     "a": "1. Start.\n2. Read year.\n3. If (year MOD 4 = 0 and year MOD 100 ≠ 0) or year MOD 400 = 0, display \"Leap year\".\n4. Otherwise display \"Not a leap year\".\n5. Stop.\n\n1900 is divisible by 100 but not by 400, so it is **not** a leap year. 2000 is divisible by 400, so it **is** a leap year.",
     "r": "1.1.3"
    },
    {
     "q": "Name four flowchart symbols, describe the shape of each and state what it is used for.",
     "m": 4,
     "a": "| Shape | Name | Use\n| Oval | Terminator | Start and Stop\n| Rectangle | Process | Calculations and assignments\n| Parallelogram | Input/Output | Reading a value or displaying a result\n| Diamond | Decision | A yes/no question with two exits",
     "r": "1.2.1"
    },
    {
     "q": "State four rules for drawing flowcharts.",
     "m": 4,
     "a": "Any four:\n\n- Use exactly one Start and at least one Stop.\n- Flow from top to bottom and left to right.\n- Every decision diamond has two labelled exits (Yes/No).\n- Every process box has one entry and one exit.\n- Do not cross flow lines; use connectors if needed.\n- Keep text short and use the same variable names throughout.",
     "r": "1.2.1"
    },
    {
     "q": "Describe, symbol by symbol, a flowchart that reads a student's marks and prints \"Pass\" for 50 or more and \"Fail\" otherwise.",
     "m": 5,
     "a": "1. Oval: Start.\n2. Parallelogram: Read marks.\n3. Diamond: Is marks >= 50?\n4. Yes exit: Parallelogram: Print \"Pass\". No exit: Parallelogram: Print \"Fail\".\n5. Both paths join, then Oval: Stop.",
     "r": "1.2.2"
    },
    {
     "q": "Describe a flowchart that prints the multiplication table of a number N from 1 to 10 (for example 5 x 1 = 5). Show clearly how the loop is formed.",
     "m": 6,
     "a": "1. Oval: Start.\n2. Parallelogram: Read N.\n3. Rectangle: i = 1.\n4. Diamond: Is i <= 10?\n5. Yes exit: Parallelogram: Print N, \" x \", i, \" = \", N * i. Then Rectangle: i = i + 1. Then an arrow goes **back up to the diamond** in step 4. This arrow forms the loop.\n6. No exit: Oval: Stop.",
     "r": "1.2.2"
    },
    {
     "q": "Write pseudocode to read three numbers and print the largest.",
     "m": 5,
     "a": "```pseudo\nBEGIN\n  READ a, b, c\n  largest = a\n  IF b > largest THEN\n    largest = b\n  END IF\n  IF c > largest THEN\n    largest = c\n  END IF\n  PRINT largest\nEND\n```",
     "r": "1.3.2"
    },
    {
     "q": "Write pseudocode that keeps reading numbers until the user enters 0, then prints how many numbers were entered and their average. Make sure it does not divide by zero.",
     "m": 6,
     "a": "```pseudo\nBEGIN\n  total = 0\n  count = 0\n  READ x\n  WHILE x != 0 DO\n    total = total + x\n    count = count + 1\n    READ x\n  END WHILE\n  IF count > 0 THEN\n    PRINT count, total / count\n  ELSE\n    PRINT \"No numbers entered\"\n  END IF\nEND\n```\n\n0 is the sentinel value. The `IF` prevents division by zero when the first value is 0.",
     "r": "1.3.2"
    },
    {
     "q": "Compare flowcharts and pseudocode. Give two advantages of each.",
     "m": 4,
     "a": "**Flowcharts:**\n\n- They show the overall flow visually, so they are easy for beginners to follow.\n- They are good for presentations and for explaining logic to non-programmers.\n\n**Pseudocode:**\n\n- It is faster to write and easier to edit.\n- It is closer to real code, so it is easy to translate into any programming language.",
     "r": "1.3.1"
    },
    {
     "q": "Write pseudocode to calculate and print the factorial of n (n! = 1 x 2 x ... x n).",
     "m": 4,
     "a": "```pseudo\nBEGIN\n  READ n\n  fact = 1\n  FOR i = 1 TO n DO\n    fact = fact * i\n  END FOR\n  PRINT fact\nEND\n```\n\n`fact` must start at 1, not 0, because it is a product. For n = 0 the loop does not run and the answer is 1, which is correct.",
     "r": "1.3.2"
    },
    {
     "q": "Write a pseudocode procedure `isEven(n)` that returns true when n is even, and use it to print all the even numbers from 1 to 20.",
     "m": 5,
     "a": "```pseudo\nPROCEDURE isEven(n)\n  IF n MOD 2 = 0 THEN\n    RETURN true\n  ELSE\n    RETURN false\n  END IF\nEND PROCEDURE\n\nBEGIN\n  FOR i = 1 TO 20 DO\n    IF isEven(i) THEN\n      PRINT i\n    END IF\n  END FOR\nEND\n```",
     "r": "1.3.2"
    },
    {
     "q": "Explain the difference between a `WHILE` loop and a `REPEAT ... UNTIL` loop. Give a situation where the difference matters.",
     "m": 4,
     "a": "- `WHILE` tests the condition **before** each pass, so the body may run **zero** times. It repeats while the condition is true.\n- `REPEAT ... UNTIL` tests the condition **after** each pass, so the body always runs **at least once**. It repeats until the condition becomes true.\n\nThe difference matters for a menu or a PIN prompt: the menu must be shown at least once, so `REPEAT ... UNTIL choice = 0` is natural. With a list that may be empty, `WHILE` is safer because the body should not run at all.",
     "r": "1.3.1"
    },
    {
     "q": "Complete a trace table for the pseudocode below and state the output.\n\n```pseudo\ntotal = 0\nFOR i = 1 TO 7 STEP 2 DO\n  total = total + i\nEND FOR\nPRINT total\n```",
     "m": 5,
     "a": "| Step | i | total\n| Start | - | 0\n| Pass 1 | 1 | 1\n| Pass 2 | 3 | 4\n| Pass 3 | 5 | 9\n| Pass 4 | 7 | 16\n\nThe next value of i would be 9, which is greater than 7, so the loop ends. Output: **16** (the sum of the odd numbers 1 + 3 + 5 + 7).",
     "r": "1.4.1"
    },
    {
     "q": "Trace the pseudocode below with a trace table and state the output. What does the algorithm calculate?\n\n```pseudo\ncount = 0\nx = 17\nWHILE x >= 5 DO\n  x = x - 5\n  count = count + 1\nEND WHILE\nPRINT count, x\n```",
     "m": 6,
     "a": "| Step | x | count | x >= 5\n| Start | 17 | 0 | true\n| Pass 1 | 12 | 1 | true\n| Pass 2 | 7 | 2 | true\n| Pass 3 | 2 | 3 | false, loop ends\n\nOutput: **3 2**. The algorithm divides 17 by 5 using repeated subtraction: `count` is the quotient (3) and `x` is the remainder (2).",
     "r": "1.4.1"
    },
    {
     "q": "Name the three types of program error. For each, explain when it is detected and give a Java example.",
     "m": 6,
     "a": "| Error | When detected | Example\n| Syntax error | By the compiler, before the program runs | `int x = 5` (missing semicolon)\n| Runtime error | While the program runs; it crashes | `int r = 10 / 0;` or calling a method on `null`\n| Logic error | Only by testing; the program runs but the answer is wrong | `for (int i = 1; i < n; i++)` when the loop should include n",
     "r": "1.4.2"
    },
    {
     "q": "A job application form accepts ages from 18 to 60 inclusive. Design six test cases with input, type of data and expected result.",
     "m": 6,
     "a": "| ID | Input | Type | Expected\n| T1 | 35 | Normal | Accepted\n| T2 | 18 | Boundary | Accepted\n| T3 | 17 | Boundary | Rejected\n| T4 | 60 | Boundary | Accepted\n| T5 | 61 | Boundary | Rejected\n| T6 | \"abc\" or -4 | Invalid | Rejected with an error message\n\nThe boundary cases test both sides of each edge of the range.",
     "r": "1.4.2"
    },
    {
     "q": "Explain normal, boundary and invalid test data, using a program that accepts marks from 0 to 100 as the example.",
     "m": 4,
     "a": "- **Normal data:** typical valid values well inside the range, for example 45 or 80. The program should process them correctly.\n- **Boundary data:** values on the edges of the range or of each grade band, for example 0, 100, 49 and 50. Errors such as `>` written instead of `>=` show up here.\n- **Invalid data:** values that must be rejected, for example -5, 101 or \"abc\". The program should report an error instead of producing a grade.",
     "r": "1.4.2"
    },
    {
     "q": "Distinguish between unit testing, integration testing and system testing.",
     "m": 3,
     "a": "- **Unit testing:** tests one method or class on its own.\n- **Integration testing:** tests classes working together, for example `Library` with `Book` and `Member`.\n- **System testing:** tests the whole program against its requirements.",
     "r": "1.4.2"
    },
    {
     "q": "What is an IDE? List four benefits of using one.",
     "m": 5,
     "a": "An **Integrated Development Environment** combines an editor, compiler, runner and debugger in one tool (for example IntelliJ IDEA, Eclipse or VS Code).\n\nAny four benefits:\n\n- Syntax highlighting makes code easier to read.\n- Code completion speeds up typing and reduces spelling mistakes.\n- Errors are shown instantly as you type.\n- Project management keeps files organised.\n- The debugger lets you pause and step through code and watch variables.",
     "r": "1.4.3"
    },
    {
     "q": "List the steps to set up an IDE and run your first Java program.",
     "m": 4,
     "a": "1. Install JDK 17 or later.\n2. Install the IDE (IntelliJ IDEA Community, Eclipse or VS Code with the Java extension).\n3. Create a new Java project.\n4. Create a class named `Main` with a `main` method.\n5. Type the program and press Run; check the output in the console.",
     "r": "1.4.3"
    },
    {
     "q": "Explain how you would use an IDE debugger to find a logic error in a loop.",
     "m": 5,
     "a": "1. Set a **breakpoint** by clicking beside the line number at the start of the loop.\n2. Start the program in **Debug** mode; it pauses at the breakpoint.\n3. **Step over** one line at a time and watch the loop variable and the total in the variables panel.\n4. Compare the values with your hand-made trace table. The first step where they differ shows where the logic is wrong.\n5. Fix the code and run the tests again.",
     "r": "1.4.3"
    },
    {
     "q": "This code should print the sum of 1 to n but prints 6 when n = 4.\n\n```java\nint total = 0;\nfor (int i = 1; i < n; i++) {\n    total = total + i;\n}\nSystem.out.println(total);\n```\n\nIdentify the type of error, explain the cause, correct the code and name the kind of test value that reveals it.",
     "m": 5,
     "a": "It is a **logic error**: the code compiles and runs but gives the wrong answer.\n\nThe condition `i < n` stops before i reaches n, so only 1 + 2 + 3 = 6 is added. Correct it to `i <= n`:\n\n```java\nfor (int i = 1; i <= n; i++) {\n    total = total + i;\n}\n```\n\nA **boundary** test (comparing the result for the last value of the range) reveals it: for n = 4 the expected output is 10.",
     "r": "1.4.2"
    }
   ]
  },
  {
   "title": "Unit 2: Introduction to Object-Oriented Programming",
   "items": [
    {
     "q": "Explain the procedural programming paradigm. Name two procedural languages and state one disadvantage.",
     "m": 4,
     "a": "In procedural programming a program is a collection of **procedures (functions)** that operate on **data**. Data and functions are separate, and the program is designed by breaking the task into functions that are called in order.\n\nLanguages: C, Pascal (also early BASIC).\n\nDisadvantage: data is often global, so any function can change it directly. In large programs one mistake anywhere can corrupt the data, and changes are hard to make.",
     "r": "2.1"
    },
    {
     "q": "Explain the object-oriented paradigm and how objects work together.",
     "m": 4,
     "a": "In OOP a program is a collection of **objects**. Each object bundles its own **data (attributes)** and the **methods** that work on that data, and it is created from a class. Objects communicate by **calling each other's methods**, so other code never needs to touch an object's data directly. Examples: Java, C++, C#, Python.",
     "r": "2.1"
    },
    {
     "q": "Compare procedural and object-oriented programming under three headings.",
     "m": 6,
     "a": "Any three, for example:\n\n| Heading | Procedural | Object-oriented\n| Main unit | Function | Object, created from a class\n| Data and functions | Separate | Bundled together\n| Data security | Weak: data is often global | Strong: data can be hidden (encapsulation)\n| Reuse | Copy or call functions | Inheritance and composition\n| Maintenance of large programs | Becomes difficult | Easier, because changes stay inside classes",
     "r": "2.2"
    },
    {
     "q": "Name and briefly explain the four pillars of object-oriented programming.",
     "m": 4,
     "a": "- **Encapsulation:** bundle data with the methods that use it and hide the data.\n- **Abstraction:** show only what is necessary and hide the details.\n- **Inheritance:** a new class reuses and extends an existing class.\n- **Polymorphism:** one interface, many forms; the same call behaves differently for different objects.",
     "r": "2.2.1"
    },
    {
     "q": "For a library system, list the functions you would write in a procedural design, then list the classes, with attributes and methods, in an object-oriented design.",
     "m": 6,
     "a": "**Procedural design (functions):** `addBook()`, `addMember()`, `borrowBook()`, `returnBook()`, `calculateFine()`, `printReport()`, all working on shared arrays such as `titles[]` and `members[]`.\n\n**OOP design (classes):**\n\n| Class | Attributes | Methods\n| Book | isbn, title, author, available | `isAvailable()`, `setAvailable()`\n| Member | memberId, name, borrowedBooks | `borrow()`, `giveBack()`\n| Loan | book, member, dueDate | `calculateFine()`\n| Library | books, members | `addBook()`, `findBook()`, `issueBook()`",
     "r": "2.2.2"
    },
    {
     "q": "Using a bank account as the example, explain why data is safer in an object-oriented program than in a procedural one.",
     "m": 4,
     "a": "In the procedural version `balance` is a global variable, so **any** part of the program can set it, for example to a negative value, and nothing checks the change.\n\nIn the OOP version `balance` is a `private` attribute of the `BankAccount` class. Other code can only call `deposit()` and `withdraw()`, which check every change (for example `withdraw` refuses an amount larger than the balance). Each account object also has its own balance, so accounts cannot interfere with each other.",
     "r": "2.1"
    },
    {
     "q": "Rewrite the procedural code below as a `BankAccount` class with a private balance and a constructor.\n\n```java\nstatic double balance = 1000;\nstatic void deposit(double amount) { balance = balance + amount; }\nstatic void withdraw(double amount) { if (amount <= balance) balance = balance - amount; }\n```",
     "m": 5,
     "a": "```java\npublic class BankAccount {\n    private double balance;\n\n    public BankAccount(double openingBalance) {\n        balance = openingBalance;\n    }\n\n    public void deposit(double amount) {\n        if (amount > 0) balance = balance + amount;\n    }\n\n    public void withdraw(double amount) {\n        if (amount > 0 && amount <= balance) balance = balance - amount;\n    }\n\n    public double getBalance() { return balance; }\n}\n\nBankAccount acc = new BankAccount(1000);\nacc.deposit(500);\n```",
     "r": "2.1"
    },
    {
     "q": "Give one problem better suited to procedural programming and one better suited to OOP. Justify each.",
     "m": 3,
     "a": "- **Procedural:** a short script that renames files or converts a CSV file. It is a simple sequence of steps with little data to protect, so classes would add complexity without benefit.\n- **OOP:** a hospital management system. It has many real-world things (patients, doctors, wards, appointments) with their own data and behaviour, it is large, it changes over time and it is built by a team.",
     "r": "2.2"
    },
    {
     "q": "Explain how adding a \"grade\" feature changes a student marks system written in each paradigm.",
     "m": 4,
     "a": "- **Procedural:** data is in parallel arrays such as `names[]` and `marks[]` used by functions like `addStudent()` and `printReport()`. Adding grades means a new array or calculation, and every function that handles students may have to change.\n- **OOP:** a `Student` class holds `name` and `marks`. Adding grades means adding a `getGrade()` method to `Student`; the rest of the program is unchanged, because the change stays inside the class.",
     "r": "2.2.1"
    },
    {
     "q": "Give four reasons why large teams prefer object-oriented programming.",
     "m": 4,
     "a": "- Classes divide the work: different developers can build different classes at the same time.\n- Encapsulation hides data, so one developer's code cannot accidentally corrupt another's.\n- Changes usually stay inside one class, which makes maintenance easier.\n- Inheritance, composition and polymorphism allow reuse and extension without rewriting existing code.\n- Objects mirror real things, so the design is easier to discuss with users.",
     "r": "2.2"
    }
   ]
  },
  {
   "title": "Unit 3: OOP Concepts",
   "items": [
    {
     "q": "Explain the difference between a class and an object using your own example. Can one class create many objects?",
     "m": 4,
     "a": "A **class** is a blueprint or template that describes a kind of thing: its attributes and methods. An **object** is one actual thing built from that blueprint, with its own attribute values.\n\nExample: the class `Phone` has attributes brand, model and batteryLevel and methods `call()` and `charge()`. My Samsung and your iPhone are two **objects** of that class.\n\nYes: one class can create any number of objects, each with its own values.",
     "r": "3.1.1"
    },
    {
     "q": "Write a Java class `Car` with attributes `model` and `speed`, and methods `accelerate(int amount)` and `brake(int amount)`. The speed must never become negative.",
     "m": 5,
     "a": "```java\npublic class Car {\n    String model;\n    int speed;\n\n    void accelerate(int amount) {\n        if (amount > 0) speed = speed + amount;\n    }\n\n    void brake(int amount) {\n        speed = speed - amount;\n        if (speed < 0) speed = 0;\n    }\n}\n```",
     "r": "3.1.2"
    },
    {
     "q": "Explain what each part of the statement `Student s1 = new Student();` does.",
     "m": 4,
     "a": "- `Student s1` declares a **reference variable** named `s1` that can point to a Student object.\n- `new Student()` allocates memory for a new object on the heap and runs the constructor to initialise it.\n- `=` stores the object's reference (address) in `s1`, so `s1` now refers to the object.",
     "r": "3.1.3"
    },
    {
     "q": "Predict the output of this code and explain it.\n\n```java\nStudent s1 = new Student();\ns1.marks = 70;\nStudent s3 = s1;\ns3.marks = 95;\nSystem.out.println(s1.marks);\n```",
     "m": 4,
     "a": "Output: **95**.\n\n`Student s3 = s1;` copies the **reference**, not the object. Both variables now point to the same single object, so changing `s3.marks` also changes what `s1.marks` reads.",
     "r": "3.1.3"
    },
    {
     "q": "What is a constructor? State three rules for constructors and write a parameterised and a no-argument constructor for a `Book` class with `title` and `price`.",
     "m": 5,
     "a": "A **constructor** is a special method that runs automatically when an object is created with `new`; it initialises the attributes.\n\nRules: its name is the class name; it has no return type, not even `void`; it can take parameters and be overloaded.\n\n```java\npublic class Book {\n    String title;\n    double price;\n\n    Book(String title, double price) {   // parameterised\n        this.title = title;\n        this.price = price;\n    }\n\n    Book() {                             // no-argument\n        this.title = \"Untitled\";\n        this.price = 0;\n    }\n}\n```",
     "r": "3.1.4"
    },
    {
     "q": "Explain the use of the keyword `this` with an example.",
     "m": 3,
     "a": "`this` refers to the **current object**. It is mainly used to tell an attribute apart from a parameter with the same name:\n\n```java\nStudent(String name) {\n    this.name = name;   // attribute = parameter\n}\n```\n\nWithout `this`, `name = name;` would assign the parameter to itself and the attribute would stay `null`. `this(...)` can also call another constructor of the same class.",
     "r": "3.1.4"
    },
    {
     "q": "A programmer adds `Student(String name)` to a class, and the existing line `new Student()` stops compiling. Explain why and give two ways to fix it.",
     "m": 4,
     "a": "Java supplies a default no-argument constructor **only when the class has no constructors**. Once `Student(String name)` is written, the default one disappears, so `new Student()` has no matching constructor.\n\nFixes:\n\n1. Add a no-argument constructor yourself, for example `Student() { this.name = \"Unknown\"; }`.\n2. Change the call to pass a name: `new Student(\"Nimal\")`.",
     "r": "3.1.4"
    },
    {
     "q": "Write a copy constructor for a `Student` class with `name` and `marks`, and show with code that changing the copy does not change the original.",
     "m": 5,
     "a": "```java\nclass Student {\n    String name;\n    int marks;\n\n    Student(String name, int marks) { this.name = name; this.marks = marks; }\n\n    Student(Student other) {            // copy constructor\n        this.name = other.name;\n        this.marks = other.marks;\n    }\n}\n\nStudent a = new Student(\"Nimal\", 80);\nStudent b = new Student(a);   // a separate object\nb.marks = 50;\nSystem.out.println(a.marks);  // 80: the original is unchanged\n```",
     "r": "3.1.4"
    },
    {
     "q": "Compare how C++ and Java release an object's resources. Why must `finalize()` not be used?",
     "m": 5,
     "a": "- **C++:** a destructor `~ClassName()` runs automatically when the object goes out of scope or is deleted, at a predictable moment, and releases memory and other resources. The programmer must `delete` objects created with `new`.\n- **Java:** there is no destructor. Memory is reclaimed by the **garbage collector** at a time the JVM chooses. Other resources (files, connections) are released with `close()`, normally called automatically by **try-with-resources** on an `AutoCloseable` object.\n\n`finalize()` is deprecated: there is no guarantee when, or even whether, it runs, so resources could stay open.",
     "r": "3.1.5"
    },
    {
     "q": "Write a class `Printer` with overloaded `print` methods for an `int`, a `String` and a `double`. Explain how the compiler decides which one runs.",
     "m": 5,
     "a": "```java\nclass Printer {\n    void print(int n)    { System.out.println(\"int: \" + n); }\n    void print(String s) { System.out.println(\"String: \" + s); }\n    void print(double d) { System.out.println(\"double: \" + d); }\n}\n\nPrinter p = new Printer();\np.print(5);       // int: 5\np.print(\"Hi\");    // String: Hi\np.print(2.5);     // double: 2.5\n```\n\nThe compiler looks at the **number, types and order of the arguments** and chooses the method whose parameter list matches. This happens at compile time, so it is compile-time polymorphism.",
     "r": "3.1.6"
    },
    {
     "q": "Explain the difference between static and instance attributes. Write a class that uses a static attribute to count how many objects have been created.",
     "m": 5,
     "a": "- An **instance** attribute belongs to each object: every object has its own copy.\n- A **static** attribute belongs to the class: there is one copy shared by all objects.\n\n```java\nclass Car {\n    static int count = 0;   // shared\n    String model;           // one per object\n\n    Car(String model) {\n        this.model = model;\n        count++;\n    }\n}\n\nnew Car(\"Axio\");\nnew Car(\"Vitz\");\nSystem.out.println(Car.count);   // 2\n```",
     "r": "3.1.7"
    },
    {
     "q": "Write a `Rectangle` class with `width` and `height`, a constructor, a second constructor that makes a square from one value, and methods `area()` and `perimeter()`. Create two objects and print their areas.",
     "m": 6,
     "a": "```java\nclass Rectangle {\n    double width, height;\n\n    Rectangle(double w, double h) { width = w; height = h; }\n    Rectangle(double side)        { this(side, side); }   // square\n\n    double area()      { return width * height; }\n    double perimeter() { return 2 * (width + height); }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Rectangle r = new Rectangle(4, 5);\n        Rectangle s = new Rectangle(3);\n        System.out.println(r.area());   // 20.0\n        System.out.println(s.area());   // 9.0\n    }\n}\n```",
     "r": "3.1.8"
    },
    {
     "q": "Explain the stack and the heap. Describe where each part of `Student s = new Student(\"Nimal\", 80);` is stored when it runs inside `main`.",
     "m": 5,
     "a": "- The **stack** holds method call frames: local variables and parameters, including local reference variables. A frame is freed automatically when its method returns.\n- The **heap** holds objects created with `new`, together with their attributes. An object stays there while it can be reached, and the garbage collector may reclaim it after that.\n\nFor the statement: the reference variable `s` is in `main`'s stack frame; the Student object (with `name` and `marks`) is on the heap; `s` holds the object's address.",
     "r": "3.2.1"
    },
    {
     "q": "For the code below, state after each line which objects are eligible for garbage collection, and why.\n\n```java\nStudent a = new Student(\"Nimal\", 80);   // object 1\nStudent b = new Student(\"Kamala\", 60);  // object 2\na = b;\nb = null;\na = null;\n```",
     "m": 6,
     "a": "| After line | References | Eligible\n| 1 | a → object 1 | none\n| 2 | a → object 1, b → object 2 | none\n| 3 `a = b;` | a → object 2, b → object 2 | **object 1**: nothing refers to it\n| 4 `b = null;` | a → object 2 | object 1 only; object 2 is still reached through a\n| 5 `a = null;` | none | **both** objects\n\nAn object is eligible when no live reference can reach it. The garbage collector frees them later, at a time it chooses.",
     "r": "3.2.2"
    },
    {
     "q": "Describe the four stages of an object's lifecycle in Java.",
     "m": 4,
     "a": "1. **Creation:** `new` allocates memory on the heap and the constructor initialises the object.\n2. **Use:** methods are called and attributes change.\n3. **Unreachable:** the last reference is removed or goes out of scope.\n4. **Collection:** the garbage collector reclaims the memory.\n\nResources outside memory, such as files, must be closed by the program using `close()` or try-with-resources.",
     "r": "3.2.2"
    },
    {
     "q": "What is a `NullPointerException`? Give code that causes one and show how to prevent it.",
     "m": 4,
     "a": "It is a run-time exception thrown when a method or attribute is used through a reference that holds `null` (points to no object).\n\n```java\nStudent[] list = new Student[3];   // three references, all null\nlist[0].display();                 // NullPointerException\n\nlist[0] = new Student(\"Nimal\", 80);    // fix 1: create the object first\nif (list[1] != null) list[1].display();   // fix 2: check before use\n```",
     "r": "3.2.1"
    },
    {
     "q": "Copy and complete the table to show where members with each access modifier can be used. Then state the usual guideline for choosing modifiers.\n\n| Modifier | Same class | Same package | Subclass (other package) | Anywhere",
     "m": 6,
     "a": "| Modifier | Same class | Same package | Subclass (other package) | Anywhere\n| `private` | Yes | No | No | No\n| default (no keyword) | Yes | Yes | No | No\n| `protected` | Yes | Yes | Yes | No\n| `public` | Yes | Yes | Yes | Yes\n\nGuideline: make attributes `private`, make the methods other classes need `public`, and use `protected` for members that subclasses need.",
     "r": "3.3.1"
    },
    {
     "q": "Class `Account` in package `bank` has: `private double balance;`, `int branch;` (no modifier), `protected String type;` and `public String owner;`. Class `Report` is in package `office` and does not extend `Account`. Which of these lines in `Report` compile? Explain.\n\n```java\nAccount a = new Account();\na.balance = 100;\na.branch = 2;\na.type = \"Savings\";\na.owner = \"Nimal\";\n```",
     "m": 5,
     "a": "- `a.balance = 100;` **fails**: `private` is visible only inside `Account`.\n- `a.branch = 2;` **fails**: default access is limited to package `bank`.\n- `a.type = \"Savings\";` **fails**: `protected` adds access only for subclasses in other packages, and `Report` is not a subclass.\n- `a.owner = \"Nimal\";` **compiles**: `public` is visible everywhere.",
     "r": "3.3.1"
    },
    {
     "q": "Explain the three uses of `final` with a short code example of each.",
     "m": 4,
     "a": "```java\nfinal double PI = 3.14159;        // final variable: assigned once (a constant)\n\nclass A {\n    final void show() { }          // final method: cannot be overridden\n}\n\nfinal class Utility { }            // final class: cannot be extended\n```",
     "r": "3.3.2"
    },
    {
     "q": "Define a constant `MAX_SPEED` of 180 and use it to make sure a car's speed never goes above the limit.",
     "m": 4,
     "a": "```java\nclass Car {\n    static final int MAX_SPEED = 180;   // one shared constant\n    private int speed;\n\n    void accelerate(int amount) {\n        speed = speed + amount;\n        if (speed > MAX_SPEED) speed = MAX_SPEED;\n    }\n}\n```\n\n`static` gives one copy for the class and `final` stops it from being changed. Constants are named in capitals by convention.",
     "r": "3.3.2"
    },
    {
     "q": "Define encapsulation and list the three steps to encapsulate a class.",
     "m": 4,
     "a": "**Encapsulation** is bundling attributes and methods in one class and hiding the internal data, so that it can only be accessed or changed through controlled public methods.\n\n1. Make all attributes `private`.\n2. Provide **getters** (accessors) to read values.\n3. Provide **setters** (mutators) to change values, with **validation**.",
     "r": "3.4.1"
    },
    {
     "q": "Write an encapsulated `Student` class with private `name` and `marks`, a constructor, getters, and a setter that rejects marks outside 0 to 100.",
     "m": 6,
     "a": "```java\npublic class Student {\n    private String name;\n    private int marks;\n\n    public Student(String name, int marks) {\n        this.name = name;\n        setMarks(marks);\n    }\n\n    public String getName() { return name; }\n    public int getMarks()   { return marks; }\n\n    public void setMarks(int marks) {\n        if (marks >= 0 && marks <= 100) {\n            this.marks = marks;\n        } else {\n            System.out.println(\"Marks must be 0 to 100\");\n        }\n    }\n}\n```",
     "r": "3.4.1"
    },
    {
     "q": "Write an `Employee` class whose salary cannot be negative and can only be increased through `giveRaise(double percent)`.",
     "m": 6,
     "a": "```java\npublic class Employee {\n    private final String name;\n    private double salary;\n\n    public Employee(String name, double salary) {\n        this.name = name;\n        this.salary = salary >= 0 ? salary : 0;\n    }\n\n    public double getSalary() { return salary; }   // no setSalary()\n\n    public void giveRaise(double percent) {\n        if (percent > 0) {\n            salary = salary + salary * percent / 100;\n        }\n    }\n}\n```\n\nThere is no setter, so other classes cannot lower or replace the salary; `giveRaise` only accepts positive percentages.",
     "r": "3.4.1"
    },
    {
     "q": "Design five test cases for the `setMarks` method that accepts marks from 0 to 100.",
     "m": 5,
     "a": "| ID | Input | Type | Expected\n| T1 | 65 | Normal | marks becomes 65\n| T2 | 0 | Boundary | marks becomes 0\n| T3 | 100 | Boundary | marks becomes 100\n| T4 | -1 | Boundary / invalid | rejected, marks unchanged\n| T5 | 101 | Boundary / invalid | rejected, marks unchanged",
     "r": "3.4.2"
    },
    {
     "q": "Explain inheritance and the \"is-a\" relationship. State three benefits of inheritance.",
     "m": 4,
     "a": "**Inheritance** lets a new class (subclass, child) acquire the attributes and methods of an existing class (superclass, parent). It models an **is-a** relationship: a Dog is an Animal, so it can be used wherever an Animal is expected.\n\nBenefits:\n\n- **Code reuse:** shared code is written once in the superclass.\n- **Logical organisation:** classes form a clear hierarchy.\n- **Easy extension:** new subclasses add or change behaviour without editing the parent.",
     "r": "3.5.1"
    },
    {
     "q": "Write an `Animal` class with a protected `name`, a constructor and an `eat()` method, and a `Dog` subclass with its own `bark()` method. Show how to create a Dog and call both methods.",
     "m": 6,
     "a": "```java\nclass Animal {\n    protected String name;\n\n    Animal(String name) { this.name = name; }\n\n    void eat() { System.out.println(name + \" is eating\"); }\n}\n\nclass Dog extends Animal {\n    Dog(String name) {\n        super(name);          // must be the first statement\n    }\n\n    void bark() { System.out.println(name + \" says Woof\"); }\n}\n\nDog d = new Dog(\"Rex\");\nd.eat();    // inherited from Animal\nd.bark();   // defined in Dog\n```",
     "r": "3.5.1"
    },
    {
     "q": "Describe four types of inheritance with an example of each, and state which Java supports through classes.",
     "m": 5,
     "a": "| Type | Example | Java through classes\n| Single | Dog extends Animal | Yes\n| Multilevel | Animal, then Dog, then Puppy | Yes\n| Hierarchical | Car and Bike both extend Vehicle | Yes\n| Multiple | Duck from both Flyer and Swimmer | **No**: only through interfaces",
     "r": "3.5.2"
    },
    {
     "q": "Explain the diamond problem and how Java avoids it.",
     "m": 4,
     "a": "If class D inherits from both B and C, and B and C both inherit `show()` from A but override it differently, D does not know which `show()` to use. This ambiguity is the **diamond problem**.\n\nJava avoids it by letting a class **extend only one class**. A class may implement many **interfaces**, which mainly declare methods; if two interfaces supply the same `default` method, the compiler forces the class to override it and choose.",
     "r": "3.5.3"
    },
    {
     "q": "Write the interfaces `Flyable` and `Swimmable`, and a class `Duck` that extends `Animal` and implements both.",
     "m": 5,
     "a": "```java\ninterface Flyable  { void fly(); }\ninterface Swimmable { void swim(); }\n\nclass Duck extends Animal implements Flyable, Swimmable {\n    Duck(String name) { super(name); }\n\n    public void fly()  { System.out.println(name + \" flies\"); }\n    public void swim() { System.out.println(name + \" swims\"); }\n}\n```\n\nThe interface methods must be implemented as `public`.",
     "r": "3.5.3"
    },
    {
     "q": "Compare method overloading and method overriding (four points) and give a short example of each.",
     "m": 6,
     "a": "| Overloading | Overriding\n| In the same class | In a subclass of the method's class\n| Same name, different parameter lists | Same name and same parameter list\n| Decided at compile time | Decided at run time from the actual object\n| Return type may differ | Same return type, or a subtype\n\n```java\nint add(int a, int b) { return a + b; }            // overloading\ndouble add(double a, double b) { return a + b; }\n\nclass Dog extends Animal {\n    @Override void sound() { System.out.println(\"Woof\"); }   // overriding\n}\n```",
     "r": "3.5.4"
    },
    {
     "q": "Create a `Vehicle` class with `brand` and a `describe()` method, and a `Car` subclass that overrides `describe()` and reuses the parent's version.",
     "m": 5,
     "a": "```java\nclass Vehicle {\n    protected String brand;\n    Vehicle(String brand) { this.brand = brand; }\n\n    void describe() { System.out.println(\"Vehicle made by \" + brand); }\n}\n\nclass Car extends Vehicle {\n    int doors;\n    Car(String brand, int doors) { super(brand); this.doors = doors; }\n\n    @Override\n    void describe() {\n        super.describe();                          // parent's version\n        System.out.println(\"It is a car with \" + doors + \" doors\");\n    }\n}\n```",
     "r": "3.5.4"
    },
    {
     "q": "Predict the output when `new C();` runs, and explain the order.\n\n```java\nclass A { A() { System.out.println(\"A\"); } }\nclass B extends A { B() { System.out.println(\"B\"); } }\nclass C extends B { C() { System.out.println(\"C\"); } }\n```",
     "m": 4,
     "a": "Output:\n\n```text\nA\nB\nC\n```\n\nEach constructor implicitly calls `super()` as its first statement. `C()` calls `B()`, which calls `A()`, so A's body finishes first, then B's, then C's. Parents are built before children.",
     "r": "3.5.5"
    },
    {
     "q": "`Animal` has only the constructor `Animal(String name)`. The subclass `Dog` has the constructor `Dog() { System.out.println(\"Dog\"); }`. Why does `Dog` not compile, and how is it fixed?",
     "m": 4,
     "a": "When a constructor does not call `super(...)`, Java inserts `super();`, a call to the parent's **no-argument** constructor. `Animal` has no such constructor, so compilation fails.\n\nFix: call the existing parent constructor explicitly as the first statement:\n\n```java\nDog() {\n    super(\"Unknown\");\n    System.out.println(\"Dog\");\n}\n```\n\n(Alternatively, add a no-argument constructor to `Animal`.)",
     "r": "3.5.5"
    },
    {
     "q": "Explain the two kinds of polymorphism and how each is achieved in Java.",
     "m": 4,
     "a": "| Kind | Also called | Achieved by | Decided by\n| Compile-time | Static binding | Method overloading | The compiler, from the argument types\n| Run-time | Dynamic binding | Method overriding | The JVM, from the actual object",
     "r": "3.6.1"
    },
    {
     "q": "Write a program with a `Shape` superclass and `Circle` and `Rectangle` subclasses that override `area()`. Store them in one array and print each area. Explain why the correct `area()` runs.",
     "m": 6,
     "a": "```java\nclass Shape { double area() { return 0; } }\n\nclass Circle extends Shape {\n    double r;\n    Circle(double r) { this.r = r; }\n    @Override double area() { return Math.PI * r * r; }\n}\n\nclass Rectangle extends Shape {\n    double w, h;\n    Rectangle(double w, double h) { this.w = w; this.h = h; }\n    @Override double area() { return w * h; }\n}\n\nShape[] shapes = { new Circle(1), new Rectangle(4, 5) };\nfor (Shape s : shapes) {\n    System.out.println(s.area());   // 3.14159..., then 20.0\n}\n```\n\nThe references are of type `Shape`, but for an overridden method Java runs the version belonging to the **actual object** at run time (dynamic binding).",
     "r": "3.6.2"
    },
    {
     "q": "Design a `Payment` class with subclasses `CardPayment` and `CashPayment` that override `pay(double amount)`. Write a method `process(Payment p, double amount)` and explain why it is an example of polymorphism.",
     "m": 6,
     "a": "```java\nclass Payment {\n    void pay(double amount) { System.out.println(\"Paying \" + amount); }\n}\nclass CardPayment extends Payment {\n    @Override void pay(double amount) { System.out.println(\"Paid \" + amount + \" by card\"); }\n}\nclass CashPayment extends Payment {\n    @Override void pay(double amount) { System.out.println(\"Paid \" + amount + \" in cash\"); }\n}\n\nstatic void process(Payment p, double amount) {\n    p.pay(amount);    // the subclass version runs\n}\n\nprocess(new CardPayment(), 2500);\nprocess(new CashPayment(), 800);\n```\n\n`process` is written for the general type `Payment`. The same call `p.pay(amount)` behaves differently for each object, and a new `MobilePayment` subclass would work without changing `process`.",
     "r": "3.6.2"
    },
    {
     "q": "Explain upcasting and downcasting with code. Why should `instanceof` be used before downcasting?",
     "m": 5,
     "a": "```java\nShape s = new Circle(2);        // upcasting: automatic and safe\n\nif (s instanceof Circle) {\n    Circle c = (Circle) s;      // downcasting: explicit\n    System.out.println(c.r);    // subclass-only member\n}\n```\n\n- **Upcasting** treats a subclass object as its superclass type. It is always safe because a Circle is a Shape. Through `s` you can call only `Shape` methods, though the overriding versions run.\n- **Downcasting** converts back to the subclass to reach subclass-only members. It needs an explicit cast and is checked at run time: if the object is not really a Circle, a `ClassCastException` is thrown. `instanceof` checks first and prevents this.",
     "r": "3.6.3"
    },
    {
     "q": "Explain the difference between abstraction and encapsulation, and how they work together.",
     "m": 4,
     "a": "| Abstraction | Encapsulation\n| Design-level idea: decide what to show | Implementation-level idea: protect the data\n| Hides complexity | Hides data\n| Achieved with abstract classes and interfaces | Achieved with private attributes and getters/setters\n| \"What\" the object does | \"How\" the data is kept safe\n\nThey work together: encapsulation is one of the tools used to achieve abstraction. For example, an ATM shows only simple operations (abstraction) while its balance is private and changed only by checked methods (encapsulation).",
     "r": "3.7"
    },
    {
     "q": "Write an abstract class `Shape` with abstract methods `area()` and `perimeter()`, and concrete subclasses `Circle` and `Rectangle`.",
     "m": 6,
     "a": "```java\nabstract class Shape {\n    abstract double area();\n    abstract double perimeter();\n\n    void show() {                      // concrete method shared by all\n        System.out.println(\"Area \" + area() + \", perimeter \" + perimeter());\n    }\n}\n\nclass Circle extends Shape {\n    private final double r;\n    Circle(double r) { this.r = r; }\n    @Override double area()      { return Math.PI * r * r; }\n    @Override double perimeter() { return 2 * Math.PI * r; }\n}\n\nclass Rectangle extends Shape {\n    private final double w, h;\n    Rectangle(double w, double h) { this.w = w; this.h = h; }\n    @Override double area()      { return w * h; }\n    @Override double perimeter() { return 2 * (w + h); }\n}\n```\n\n`new Shape()` is not allowed; `Shape s = new Circle(2); s.show();` is.",
     "r": "3.8.1"
    },
    {
     "q": "Explain each line of the `Payable` interface below.\n\n```java\ninterface Payable {\n    double MAX_LIMIT = 100000;\n    void pay(double amount);\n    default void receipt() { System.out.println(\"Payment received\"); }\n}\n```",
     "m": 5,
     "a": "- `double MAX_LIMIT = 100000;` is a **constant**: interface attributes are automatically `public static final`.\n- `void pay(double amount);` is an **abstract method**: it has no body and is `public` by default, so every implementing class must provide a `public` version.\n- `default void receipt() {...}` is a **default method** (Java 8+): it has a body, and implementing classes inherit it but may override it. Default methods let an interface gain new methods without breaking existing classes.",
     "r": "3.8.2"
    },
    {
     "q": "Build a notification system: an interface `Notifier` with `send(String message)`, two classes `EmailNotifier` and `SmsNotifier`, and a method that sends a message through any notifier.",
     "m": 6,
     "a": "```java\ninterface Notifier {\n    void send(String message);\n}\n\nclass EmailNotifier implements Notifier {\n    public void send(String message) { System.out.println(\"Email: \" + message); }\n}\n\nclass SmsNotifier implements Notifier {\n    public void send(String message) { System.out.println(\"SMS: \" + message); }\n}\n\nstatic void broadcast(Notifier[] list, String message) {\n    for (Notifier n : list) n.send(message);   // polymorphism\n}\n\nbroadcast(new Notifier[] { new EmailNotifier(), new SmsNotifier() }, \"Class cancelled\");\n```\n\nThe interface is the abstraction (what can be done); each class supplies how; polymorphism lets one loop use them all.",
     "r": "3.8.2"
    },
    {
     "q": "Compare abstract classes and interfaces under four headings, and say when you would choose each.",
     "m": 6,
     "a": "| Feature | Abstract class | Interface\n| Keyword | `abstract class` / `extends` | `interface` / `implements`\n| Methods | Abstract and concrete | Abstract, plus `default`, `static` and `private`\n| Attributes | Any kind | Constants only\n| Constructors | Yes | No\n| Inheritance | A class extends only one | A class can implement many\n\nChoose an **abstract class** for closely related classes that share code and state (Animal for Dog and Cat). Choose an **interface** for unrelated classes that share a capability (Flyable for Bird, Aeroplane and Drone), or when a class needs several types.",
     "r": "3.8.3"
    },
    {
     "q": "Using an ATM, explain abstraction and encapsulation. Show how each appears in Java code.",
     "m": 5,
     "a": "- **Abstraction:** the user sees only insert card, enter PIN, withdraw and check balance. How the bank verifies the PIN and updates its database is hidden. In code this is an interface listing *what* can be done:\n\n```java\ninterface ATM {\n    boolean login(String pin);\n    void withdraw(double amount);\n    double checkBalance();\n}\n```\n\n- **Encapsulation:** the balance and PIN are `private` fields in the implementing class, changed only by checked operations, for example `withdraw` runs only when logged in and when `amount > 0 && amount <= balance`.",
     "r": "3.9"
    },
    {
     "q": "For a vending machine, list the public operations (abstraction) and the encapsulated data. Write a Java interface and the start of a class that implements it.",
     "m": 6,
     "a": "- **Public operations:** select a product, insert money, get the product, get change, cancel.\n- **Encapsulated data:** stock count of each product, prices, money collected, the coins available for change.\n\n```java\ninterface VendingMachine {\n    void selectProduct(String code);\n    void insertMoney(double amount);\n    double cancel();                 // returns the money inserted\n}\n\nclass SnackMachine implements VendingMachine {\n    private final java.util.Map<String, Integer> stock = new java.util.HashMap<>();\n    private double inserted;\n    private double collected;\n\n    public void insertMoney(double amount) {\n        if (amount > 0) inserted += amount;\n    }\n    public void selectProduct(String code) { /* check stock and price, then dispense */ }\n    public double cancel() { double back = inserted; inserted = 0; return back; }\n}\n```",
     "r": "3.9"
    },
    {
     "q": "What happens when you write `Employee e = new Employee(\"Asha\");` and `Employee` is abstract? How should the code be written instead?",
     "m": 4,
     "a": "It is a **compile error**: an abstract class cannot be instantiated, because it may have abstract methods with no body.\n\nCreate an object of a concrete subclass and refer to it through the abstract type:\n\n```java\nEmployee e = new PartTime(\"Asha\", 40, 500);\ne.display();   // uses PartTime's calculateSalary()\n```",
     "r": "3.8.1"
    },
    {
     "q": "State the rules a method must follow to override a superclass method in Java.",
     "m": 5,
     "a": "- It must be in a **subclass** of the class that declares the original method.\n- It must have the **same name and the same parameter list**.\n- Its return type must be the **same, or a subtype** of the original (a covariant return type).\n- It cannot be **less visible**: a `public` method must stay `public`.\n- The original must not be `final`, `static` or `private`.\n- `@Override` should be added so the compiler checks these rules.",
     "r": "3.5.4"
    },
    {
     "q": "A payroll program loops over an `Employee[]` array and adds up `calculateSalary()`. Explain how you would add a new `Intern` class, and why the loop does not need to change.",
     "m": 5,
     "a": "Create `class Intern extends Employee` and override `calculateSalary()` with the intern's rule, for example a fixed allowance. Then put `new Intern(...)` objects into the array.\n\nThe loop calls `e.calculateSalary()` through the general type `Employee`. Because of run-time polymorphism, Java runs the version for each actual object, including the new `Intern` class. The existing code is **closed for modification but open for extension**: new behaviour is added by adding a class, not by editing tested code.",
     "r": "3.6.2"
    },
    {
     "q": "Predict the output of the code below and explain when `close()` is called.\n\n```java\nclass Report implements AutoCloseable {\n    Report() { System.out.println(\"Report opened\"); }\n    @Override public void close() { System.out.println(\"Report closed\"); }\n}\n\ntry (Report r = new Report()) {\n    System.out.println(\"Working...\");\n}\n```",
     "m": 4,
     "a": "```text\nReport opened\nWorking...\nReport closed\n```\n\nThe constructor runs when the object is created in the `try` header. When the `try` block ends, normally or because of an exception, try-with-resources automatically calls `close()` on every `AutoCloseable` resource it opened.",
     "r": "3.1.5"
    },
    {
     "q": "Explain the difference between `static`, `final` and `static final` attributes, with an example of each.",
     "m": 4,
     "a": "- `static int count;` belongs to the class: one copy shared by all objects, and it **can** change.\n- `final int id;` belongs to each object and is assigned **once**, usually in the constructor. Each object may have a different value.\n- `static final double VAT_RATE = 0.18;` is one shared value that never changes: a **class constant**.",
     "r": "3.3.2"
    },
    {
     "q": "Write a `Book` class with three overloaded constructors: no arguments, title only, and title with price. Use `this(...)` so the code is not repeated.",
     "m": 5,
     "a": "```java\nclass Book {\n    String title;\n    double price;\n\n    Book(String title, double price) {\n        this.title = title;\n        this.price = price;\n    }\n\n    Book(String title) {\n        this(title, 0);            // calls the two-argument constructor\n    }\n\n    Book() {\n        this(\"Untitled\");          // calls the one-argument constructor\n    }\n}\n```\n\n`this(...)` must be the first statement in a constructor.",
     "r": "3.1.6"
    }
   ]
  },
  {
   "title": "Unit 4: Association, Aggregation and Composition",
   "items": [
    {
     "q": "Define association, give two examples, and name the three kinds of multiplicity.",
     "m": 4,
     "a": "**Association** is a general relationship in which one object **uses or knows about** another. Both objects have **independent lifetimes**; neither owns the other.\n\nExamples: a Teacher teaches Students; a Doctor treats Patients; a Customer places Orders.\n\nMultiplicity: one-to-one (1:1), one-to-many (1:N) and many-to-many (M:N).",
     "r": "4.1"
    },
    {
     "q": "Write `Teacher` and `Student` classes where a student attends a teacher's class, showing an association.",
     "m": 5,
     "a": "```java\nclass Teacher {\n    private final String name;\n    Teacher(String name) { this.name = name; }\n    String getName() { return name; }\n}\n\nclass Student {\n    private final String name;\n    Student(String name) { this.name = name; }\n\n    void attend(Teacher t) {          // uses a Teacher; does not own it\n        System.out.println(name + \" attends the class of \" + t.getName());\n    }\n}\n\nTeacher t = new Teacher(\"Ms. Perera\");\nStudent s = new Student(\"Nimal\");\ns.attend(t);\n```\n\nEither object can disappear without affecting the other.",
     "r": "4.1"
    },
    {
     "q": "Define aggregation. Write a `Department` class that aggregates `Teacher` objects, and show that a teacher survives when the department is removed.",
     "m": 6,
     "a": "**Aggregation** is a weak \"has-a\" relationship: a whole contains parts, but the parts are created outside it and **can exist independently**.\n\n```java\nclass Department {\n    private final String name;\n    private final java.util.List<Teacher> teachers = new java.util.ArrayList<>();\n\n    Department(String name) { this.name = name; }\n\n    void addTeacher(Teacher t) { teachers.add(t); }   // part passed in\n}\n\nTeacher t1 = new Teacher(\"Ms. Perera\");   // created outside\nDepartment d = new Department(\"Computing\");\nd.addTeacher(t1);\nd = null;                                 // department gone\nSystem.out.println(t1.getName());         // teacher still exists\n```",
     "r": "4.2"
    },
    {
     "q": "Implement `Team` and `Player` as an aggregation, and show a player moving from one team to another.",
     "m": 6,
     "a": "```java\nclass Player {\n    private final String name;\n    Player(String name) { this.name = name; }\n    String getName() { return name; }\n}\n\nclass Team {\n    private final String name;\n    private final java.util.List<Player> players = new java.util.ArrayList<>();\n\n    Team(String name) { this.name = name; }\n    void add(Player p)    { players.add(p); }\n    void remove(Player p) { players.remove(p); }\n}\n\nPlayer kasun = new Player(\"Kasun\");\nTeam a = new Team(\"Lions\");\nTeam b = new Team(\"Eagles\");\na.add(kasun);\na.remove(kasun);     // leaves Lions\nb.add(kasun);        // joins Eagles: the same Player object\n```\n\nThe Player is created outside both teams and moves between them, so the relationship is aggregation.",
     "r": "4.2"
    },
    {
     "q": "Define composition and show it with a `Car` that owns its `Engine`.",
     "m": 5,
     "a": "**Composition** is a strong \"has-a\" (part-of) relationship: the whole **owns** its parts, creates them itself, and the parts **cannot exist without the whole**.\n\n```java\nclass Engine {\n    private final int power;\n    Engine(int power) { this.power = power; }\n    void start() { System.out.println(\"Engine \" + power + \"hp started\"); }\n}\n\nclass Car {\n    private final Engine engine;          // owned part\n\n    Car(int power) {\n        this.engine = new Engine(power);  // created inside the whole\n    }\n    void drive() { engine.start(); System.out.println(\"Car moving\"); }\n}\n```\n\nNo outside code holds the Engine, so when the Car is collected its Engine goes too.",
     "r": "4.3"
    },
    {
     "q": "Implement an `Order` composed of `OrderLine` objects. The order must create its own lines and calculate its total.",
     "m": 6,
     "a": "```java\nclass OrderLine {\n    private final String product;\n    private final int qty;\n    private final double price;\n\n    OrderLine(String product, int qty, double price) {\n        this.product = product; this.qty = qty; this.price = price;\n    }\n    double lineTotal() { return qty * price; }\n}\n\nclass Order {\n    private final java.util.List<OrderLine> lines = new java.util.ArrayList<>();\n\n    void addLine(String product, int qty, double price) {\n        lines.add(new OrderLine(product, qty, price));   // created inside Order\n    }\n\n    double total() {\n        double t = 0;\n        for (OrderLine l : lines) t += l.lineTotal();\n        return t;\n    }\n}\n\nOrder o = new Order();\no.addLine(\"Pen\", 3, 50);\no.addLine(\"Book\", 1, 450);\nSystem.out.println(o.total());   // 600.0\n```\n\nThe lines are created by the order and never exist outside it: composition.",
     "r": "4.3"
    },
    {
     "q": "Compare association, aggregation and composition under five headings.",
     "m": 6,
     "a": "| Aspect | Association | Aggregation | Composition\n| Meaning | uses / knows | has-a (shared parts) | owns / part-of\n| Strength | Weakest | Medium | Strongest\n| Lifetime | Independent | Parts outlive the whole | Parts die with the whole\n| Who creates the part | Anyone | Outside the whole | The whole itself\n| Example | Teacher–Student | Department–Teacher | House–Room\n| UML symbol | Plain line | Hollow diamond at the whole | Filled diamond at the whole",
     "r": "4.4"
    },
    {
     "q": "Classify each pair as association, aggregation or composition and justify briefly: (a) Customer–Order (b) University–Faculty (c) Human–Heart (d) Playlist–Song (e) Invoice–InvoiceLine (f) Teacher–Course.",
     "m": 6,
     "a": "- (a) **Association:** a customer places orders, but an order is not part of the customer.\n- (b) **Aggregation:** a university has faculties, and in this model a faculty can be reorganised or moved without being destroyed.\n- (c) **Composition:** the heart is part of one body and does not exist separately.\n- (d) **Aggregation:** songs exist without the playlist and can be in many playlists.\n- (e) **Composition:** an invoice line has no meaning outside its invoice.\n- (f) **Association:** a teacher teaches a course; neither owns the other.",
     "r": "4.4.1"
    },
    {
     "q": "Describe the two-question method for choosing between association, aggregation and composition. Explain why the answer can depend on the system, using a Room as the example.",
     "m": 4,
     "a": "1. Does one object contain the other as a part? If **no**, it is association.\n2. If yes, can the part exist meaningfully without the whole? **Yes:** aggregation. **No:** composition.\n\nThe answer depends on what the system models. In a building-design system a Room only exists as part of its building, so Building–Room is composition. In a hotel-chain system where rooms can be reassigned between hotels, Hotel–Room may be aggregation.",
     "r": "4.4.1"
    },
    {
     "q": "Explain the difference between inheritance and composition. Why is `class Stack extends ArrayList` usually a poor design?",
     "m": 5,
     "a": "- **Inheritance (is-a):** the subclass is a kind of the superclass and inherits all its public methods. Example: Car extends Vehicle.\n- **Composition (has-a):** a class holds another object as a private part and uses it. Example: a Car has an Engine.\n\nA stack is not a kind of list. If `Stack extends ArrayList`, it inherits methods such as `add(index, value)` and `remove(index)` that break the last-in-first-out rule. Composition is better: the stack keeps a private list and exposes only `push`, `pop` and `peek`. Use the sentence test: \"X is a Y\" for inheritance, \"X has a Y\" for composition.",
     "r": "4.4.1"
    },
    {
     "q": "Draw a UML class box for a `BankAccount` with private attributes `accountNo` and `balance`, and public methods `deposit`, `withdraw` and `getBalance`. Explain the visibility signs.",
     "m": 5,
     "a": "```text\n+--------------------------------+\n|          BankAccount           |\n+--------------------------------+\n| - accountNo: String            |\n| - balance: double              |\n+--------------------------------+\n| + deposit(amount: double)      |\n| + withdraw(amount: double)     |\n| + getBalance(): double         |\n+--------------------------------+\n```\n\nThe box has three parts: name, attributes, methods. `+` means public, `-` private, `#` protected and `~` package (default). Attributes are written `name: Type` and methods `name(params): ReturnType`.",
     "r": "4.4.2"
    },
    {
     "q": "Describe the UML line and end symbol used for each relationship: association, aggregation, composition, inheritance and interface implementation.",
     "m": 5,
     "a": "| Relationship | UML notation\n| Association | A plain solid line (an open arrowhead may show direction)\n| Aggregation | A solid line with a **hollow diamond** at the whole\n| Composition | A solid line with a **filled diamond** at the whole\n| Inheritance | A solid line with a **hollow triangle** pointing to the superclass\n| Interface implementation | A **dashed** line with a hollow triangle pointing to the interface",
     "r": "4.4.2"
    },
    {
     "q": "A computer has a CPU, RAM and a keyboard. Decide which relationships are composition and which are aggregation, justify them, and write the `Computer` class.",
     "m": 6,
     "a": "In this model the **CPU and RAM** are built in and created with the computer, so they are **composition**. The **keyboard** is plugged in, can be replaced and can move to another computer, so it is **aggregation**.\n\n```java\nclass Computer {\n    private final Cpu cpu;\n    private final Ram ram;\n    private Keyboard keyboard;            // may change\n\n    Computer(String cpuModel, int ramGb) {\n        cpu = new Cpu(cpuModel);          // composition: created inside\n        ram = new Ram(ramGb);\n    }\n\n    void plugIn(Keyboard k) { keyboard = k; }   // aggregation: passed in\n    Keyboard unplug() { Keyboard k = keyboard; keyboard = null; return k; }\n}\n```",
     "r": "4.4.3"
    },
    {
     "q": "For the Library Management System mini-project, identify the main classes and state the relationship between each pair below, with a reason: Library–Book, Loan–LoanItem, Member–Person, Member–Loan, Book–Borrowable.",
     "m": 6,
     "a": "- **Library–Book: aggregation.** Books are created outside and added to the library; they exist on their own.\n- **Loan–LoanItem: composition.** Loan items are created inside the loan and have no meaning without it.\n- **Member–Person: inheritance.** A Member is a Person (abstract superclass with Librarian as another subclass).\n- **Member–Loan: association.** A member borrows through loans, but neither owns the other's lifetime.\n- **Book–Borrowable: interface implementation.** Book implements the `Borrowable` interface with `borrow()` and `giveBack()`.",
     "r": "4.5"
    },
    {
     "q": "The library charges a fine of Rs. 20 per day for each day a book is returned late, up to a maximum of Rs. 500. Write pseudocode for the fine calculation and give three test cases.",
     "m": 5,
     "a": "```pseudo\nPROCEDURE calculateFine(daysLate)\n  IF daysLate <= 0 THEN\n    RETURN 0\n  END IF\n  fine = daysLate * 20\n  IF fine > 500 THEN\n    fine = 500\n  END IF\n  RETURN fine\nEND PROCEDURE\n```\n\n| Input (days late) | Type | Expected fine\n| 3 | Normal | 60\n| 25 | Boundary (fine reaches the limit) | 500\n| 0 | Boundary (on time) | 0",
     "r": "4.5"
    }
   ]
  }
 ]
};
