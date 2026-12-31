import type { CourseModule } from '../../curriculumTypes';

export const C_FOUNDATIONS: CourseModule[] = [
  {
    id: 'c-foundations-m1',
    courseSlug: 'c-pointers',
    title: 'Module 0: C Foundations and the Build Pipeline',
    objective: 'Start from a minimal C program, distinguish source/compile/link/run stages, and safely use fundamental scalar types, expressions, and output.',
    lessons: [
      {
        id: 'c-foundations-01', problemIds: ['c-prob-6'], courseSlug: 'c-pointers', moduleId: 'c-foundations-m1',
        title: 'Your First C Program: Source to Executable', durationMinutes: 16, duration: '16 min',
        type: 'Guided Practice', availability: 'available',
        objective: 'Explain the role of main, standard headers, compiler diagnostics, and the executable produced from a C source file.',
        conceptOneSentence: 'A C program is text that must be translated and linked into an executable before the operating system can run its main function.',
        whyItMatters: 'Separating compile-time errors from run-time behavior makes beginners more effective at reading diagnostics and building small programs reliably.',
        explanation: 'The preprocessor handles directives such as #include, the compiler translates C code into object code, and the linker combines object code with required libraries to create an executable. For a small program, a toolchain may present these stages through one command. main returns an integer status to the operating system; 0 conventionally signals success. printf writes formatted text to standard output, and ending with a newline (\\n) keeps the next terminal prompt on a new line.',
        codeLanguage: 'c',
        codeExample: '#include <stdio.h>\n\nint main(void) {\n    int apples = 3;\n    printf("apples=%d\\n", apples);\n    return 0;\n}\n\n/* Example toolchain command: cc -std=c17 -Wall -Wextra -pedantic main.c -o app */',
        walkthroughSteps: ['The directive includes the declaration of printf from the standard I/O library.', 'Execution begins at main; the local variable apples stores the integer value 3.', 'The %d conversion specifier formats apples as a decimal integer; the newline ends the output line.', 'Returning 0 communicates successful completion. Compiler warnings are useful feedback even when an executable is produced.'],
        visualSpec: { mode: 'simulation', title: 'C Build Pipeline', caption: 'The operating system runs the linked executable, not the original source text.', steps: [
          { label: 'Write main.c', activeLine: 1, state: { artifact: 'main.c', contents: 'C source text', compiler: 'cc', options: '-std=c17 -Wall -Wextra -pedantic', input: 'main.c', output: 'app', entry: 'main', stdout: 'apples=3', exitStatus: '0' }, note: 'The source expresses declarations and statements.' },
          { label: 'Compile and link', activeLine: 9, state: { artifact: 'main.c', contents: 'C source text', compiler: 'cc', options: '-std=c17 -Wall -Wextra -pedantic', input: 'main.c', output: 'app', entry: 'main', stdout: 'apples=3', exitStatus: '0' }, note: 'The toolchain reports diagnostics and produces an executable if translation and linking succeed.' },
          { label: 'Run executable', activeLine: 5, state: { artifact: 'main.c', contents: 'C source text', compiler: 'cc', options: '-std=c17 -Wall -Wextra -pedantic', input: 'main.c', output: 'app', entry: 'main', stdout: 'apples=3', exitStatus: '0' }, output: 'apples=3', note: 'The process starts at main and returns a status to the operating system.' }
        ] },
        commonMistake: { wrongCode: 'int main() {\n    printf("hello");\n}', fixedCode: '#include <stdio.h>\nint main(void) {\n    printf("hello\\n");\n    return 0;\n}', explanation: 'Including the declaration avoids an undeclared-function diagnostic, main(void) clearly states there are no parameters, and an explicit return documents successful completion.' },
        quickCheck: { prompt: 'Which function is the conventional entry point of a hosted C program?', options: ['start()', 'main()', 'printf()', 'include()'], correctIndex: 1, explanation: 'A hosted C program begins execution in main; printf is an output library function, not the entry point.' },
      },
      {
        id: 'c-foundations-02', problemIds: ['c-prob-7'], courseSlug: 'c-pointers', moduleId: 'c-foundations-m1',
        title: 'Types, Expressions, Decisions, and Loops', durationMinutes: 20, duration: '20 min',
        type: 'Guided Practice', availability: 'available',
        objective: 'Trace integer arithmetic and branches, then use a counted loop to accumulate a result without off-by-one errors.',
        conceptOneSentence: 'C evaluates expressions using declared types, and control-flow statements choose or repeat which statements execute.',
        whyItMatters: 'Careful type and loop reasoning prevents silent integer-division surprises, incorrect conditions, and missed boundary values.',
        explanation: 'The variables n, total, and i have type int. Integer division truncates toward zero, so 7 / 2 is 3; use a floating-point operand such as 7.0 / 2 when a fractional result is intended. The for loop initializes i once, checks i < n before each iteration, and increments after each completed body. For n=4, the body runs with i=0,1,2,3 exactly four times. When input may exceed int range or be malformed, choose a suitable type and validate the input rather than assuming it is safe.',
        codeLanguage: 'c',
        codeExample: '#include <stdio.h>\n\nint main(void) {\n    int n = 4;\n    int total = 0;\n    for (int i = 0; i < n; ++i) {\n        total += i;\n    }\n    if (total >= 6) {\n        printf("sum=%d\\n", total);\n    } else {\n        puts("unexpected");\n    }\n    return 0;\n}',
        walkthroughSteps: ['Initialize total to 0 and set the loop counter to 0.', 'Test 0 < 4, add 0, increment to 1; repeat for 1, 2, and 3.', 'At i=4, the condition 4 < 4 is false, so execution leaves the loop; total is 6.', 'The if condition is true, so the program prints sum=6. A loop condition using i <= n would incorrectly include a fifth term.'],
        visualSpec: { mode: 'simulation', title: 'Loop Counter and Accumulator Trace', caption: 'The test runs before the body; the loop stops when i reaches n.', steps: [
          { label: 'Start', activeLine: 5, state: { i: '0', total: '0', condition: '0 < 4 → true', output: 'sum=6' }, note: 'The first iteration begins at i=0.' },
          { label: 'Iteration i=1', activeLine: 7, state: { i: '1', total: '0 + 1 = 1', condition: '1 < 4 → true', output: 'sum=6' }, note: 'The condition is checked before the body on each pass.' },
          { label: 'Iteration i=3', activeLine: 7, state: { i: '3', total: '3 + 3 = 6', condition: '3 < 4 → true', output: 'sum=6' }, note: 'The last included counter value is n-1.' },
          { label: 'Exit', activeLine: 10, state: { i: '4', total: '6', condition: '4 < 4 → false', output: 'sum=6' }, output: 'sum=6', note: 'The loop body does not run for i=4.' }
        ] },
        commonMistake: { wrongCode: 'for (int i = 0; i <= n; ++i) {\n    total += i;\n}', fixedCode: 'for (int i = 0; i < n; ++i) {\n    total += i;\n}', explanation: 'For n elements indexed from 0, the valid indices are 0 through n-1. Using <= n includes one extra value and may read beyond an array in similar loops.' },
        quickCheck: { prompt: 'In C, what is the value of the integer expression 7 / 2 when both operands are int?', options: ['3', '3.5', '4', 'A compile error'], correctIndex: 0, explanation: 'Integer division discards the fractional part; the expression evaluates to 3.' },
      },
      {
        id: 'c-foundations-03', problemIds: ['c-prob-8', 'c-ex-04'], courseSlug: 'c-pointers', moduleId: 'c-foundations-m1',
        title: 'Arrays and Functions: Boundaries Before Addresses', durationMinutes: 19, duration: '19 min',
        type: 'Guided Practice', availability: 'available',
        objective: 'Pass an array and its length to a function, traverse valid indices, and test empty and singleton inputs before studying pointers.',
        conceptOneSentence: 'A C array does not carry its length into a function parameter, so pass the element count explicitly and access only indices below it.',
        whyItMatters: 'Array bounds and function interfaces are the foundation for understanding pointer parameters without relying on undefined behavior.',
        explanation: 'In a function parameter, int values[] is adjusted to int *values, so sizeof(values) inside that function reports the pointer size, not the caller array length. Pass length separately. For a valid nonempty array, the final element is at length - 1; the loop condition i < length prevents reading one element past the end. When length is 0, sum_values returns 0 without reading from values, though callers should only pass NULL if the function’s contract explicitly allows it for an empty input.',
        codeLanguage: 'c',
        codeExample: '#include <stddef.h>\n#include <stdio.h>\n\nint sum_values(const int values[], size_t length) {\n    int sum = 0;\n    for (size_t i = 0; i < length; ++i) {\n        sum += values[i];\n    }\n    return sum;\n}\n\nint main(void) {\n    int readings[] = {4, 7, 2};\n    size_t count = sizeof readings / sizeof readings[0];\n    printf("%d\\n", sum_values(readings, count));\n    return 0;\n}',
        walkthroughSteps: ['In main, sizeof readings is the total byte size of the whole array; dividing by one element’s size computes its element count.', 'The function receives a pointer to the first element plus the separate length value 3.', 'The loop reads indices 0, 1, and 2 and accumulates 4 + 7 + 2 = 13.', 'The condition becomes false at i=3 before any invalid access. sizeof cannot recover the original array length from the adjusted function parameter.'],
        visualSpec: { mode: 'static', title: 'Array Index Map and Function Contract', caption: 'The length travels as a separate argument; the highest valid index is length-1.', headers: ['Contract', 'Index 0 / valid state', 'Remaining values / boundary'], rows: [
          { left: 'Array value', middle: '4', right: '7, 2; index 3 is outside the 3-element array' },
          { left: 'Loop condition i < 3', middle: 'true at 0, 1, 2', right: 'false at 3' },
          { left: 'Function receives', middle: 'pointer to element 0', right: 'length = 3 separately' },
          { left: 'Computed sum', middle: '4 + 7 + 2', right: '13' }
        ] },
        commonMistake: { wrongCode: 'size_t n = sizeof values / sizeof values[0];  // inside sum_values', fixedCode: 'int sum_values(const int values[], size_t length) {\n    /* use the caller-provided element count */\n}', explanation: 'Inside a function parameter, values is a pointer, so sizeof(values) is not the size of the caller’s array. Pass its length explicitly.' },
        quickCheck: { prompt: 'What does a function need in addition to an array pointer to safely know how many elements it may traverse?', options: ['The array variable name from main', 'The element count or a clearly defined sentinel contract', 'The size of the pointer', 'The address of the last element only'], correctIndex: 1, explanation: 'A pointer does not encode the array’s length. A separate count (or another explicit contract) defines safe traversal bounds.' },
      },
    ],
  },
];
