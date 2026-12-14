// Independent question banks: each topic owns its questions.
// Format: [question, [four options], correct option index, explanation, difficulty]
const QUESTION_BANK = {
	ds: {
		name: "Data Structures & Algorithms",
		topics: [{
				id: "arrays",
				name: "Arrays",
				questions: [
					["What is the time complexity of accessing an array element by index?", ["O(n)", "O(1)", "O(log n)", "O(n log n)"], 1, "The address is calculated directly from the base address and index.", "easy"],
					["Which technique is commonly used to find a pair in a sorted array whose sum equals a target?", ["Two pointers", "DFS", "BFS", "Union-Find"], 0, "Move pointers inward based on whether the current sum is too small or too large.", "medium"],
					["What is the worst-case time complexity of inserting an element at the beginning of an array of n elements when shifting is required?", ["O(1)", "O(log n)", "O(n)", "O(n log n)"], 2, "Every existing element may need to shift one position to the right.", "hard"]
				]
			},
			{
				id: "strings",
				name: "Strings",
				questions: [
					["Which property makes a string immutable in languages such as Java?", ["Its characters can never be read", "Its contents cannot be changed after creation", "It stores only numbers", "It has a fixed maximum length"], 1, "Operations that appear to modify an immutable string create a new string value.", "easy"],
					["Which data structure is commonly used to efficiently check whether a substring has appeared before?", ["Hash set", "Stack", "Queue", "Min-heap"], 0, "A hash set supports average constant-time membership checks for stored strings or substrings.", "medium"],
					["What is the time complexity of the KMP pattern-searching algorithm for text length n and pattern length m?", ["O(nm)", "O(n + m)", "O(n log m)", "O(m²)"], 1, "KMP preprocesses the pattern and scans the text without backing up the text pointer.", "hard"]
				]
			},
			{
				id: "linked-lists",
				name: "Linked Lists",
				questions: [
					["In a singly linked list, what does the next field of the last node usually contain?", ["The head address", "A random address", "Null", "The previous node"], 2, "The final node has no successor, so its next pointer is null.", "easy"],
					["What is the time complexity of inserting a node after a given node when its pointer is already available?", ["O(1)", "O(log n)", "O(n)", "O(n log n)"], 0, "Only a constant number of next-pointer updates are needed.", "medium"],
					["Which pointer technique can detect a cycle in a linked list using O(1) extra space?", ["Two stacks", "Fast and slow pointers", "Binary search", "Level-order traversal"], 1, "Floyd's algorithm moves pointers at different speeds; they meet if a cycle exists.", "hard"]
				]
			},
			{
				id: "stack-queue",
				name: "Stack & Queue",
				questions: [
					["Which principle does a stack follow?", ["FIFO", "LIFO", "Random access", "Priority order"], 1, "The last item pushed is the first item popped.", "easy"],
					["Which data structure is most suitable for processing tasks in arrival order?", ["Stack", "Queue", "Tree", "Graph"], 1, "A queue follows first-in, first-out order.", "medium"],
					["A queue implemented with a circular array uses modulo arithmetic mainly to:", ["Sort values", "Reuse freed positions at the beginning", "Keep all elements in ascending order", "Avoid tracking the front"], 1, "Wrapping indices lets the queue reuse array slots vacated by dequeued elements.", "hard"]
				]
			},
			{
				id: "searching-sorting",
				name: "Searching & Sorting",
				questions: [
					["Which searching algorithm requires the input to be sorted?", ["Linear search", "Binary search", "DFS", "BFS"], 1, "Binary search repeatedly halves a sorted search interval.", "easy"],
					["Which sorting algorithm has O(n log n) worst-case time and is stable in its standard implementation?", ["Selection sort", "Quick sort", "Merge sort", "Heap sort"], 2, "Merge sort divides the input and merges sorted halves while preserving equal-key order.", "medium"],
					["What is the worst-case time complexity of quicksort when consistently poor pivots are chosen?", ["O(n)", "O(log n)", "O(n log n)", "O(n²)"], 3, "Highly unbalanced partitions can produce a recursion depth proportional to n.", "hard"]
				]
			},
			{
				id: "recursion-backtracking",
				name: "Recursion & Backtracking",
				questions: [
					["What must a recursive function have to stop calling itself indefinitely?", ["A base case", "A global variable", "A loop only", "A sorted array"], 0, "The base case defines when recursion should return without making another recursive call.", "easy"],
					["Backtracking generally explores a choice and then:", ["Deletes the input", "Undoes the choice before trying another", "Sorts all choices", "Stops after the first branch"], 1, "Undoing a choice restores the previous state so another candidate can be explored.", "medium"],
					["For generating all subsets of an n-element set, how many subsets exist?", ["n²", "2n", "2ⁿ", "n!"], 2, "Each element has two independent choices: include it or exclude it.", "hard"]
				]
			},
			{
				id: "binary-trees",
				name: "Binary Trees",
				questions: [
					["At most how many children can a node in a binary tree have?", ["1", "2", "3", "Any number"], 1, "A binary tree node has at most a left child and a right child.", "easy"],
					["Which traversal visits the root between the left and right subtrees?", ["Preorder", "Inorder", "Postorder", "Level order"], 1, "Inorder follows left subtree, root, then right subtree.", "medium"],
					["What is the maximum number of nodes in a binary tree of height h when the root has height 0?", ["2h + 1", "2ʰ", "2⁽ʰ⁺¹⁾ − 1", "h²"], 2, "A full tree has 1 + 2 + 4 + … + 2ʰ nodes.", "hard"]
				]
			},
			{
				id: "bst",
				name: "BST",
				questions: [
					["In a Binary Search Tree, values in the left subtree of a node are generally:", ["Greater than the node", "Smaller than the node", "Always equal", "Unrelated"], 1, "The BST ordering places smaller keys in the left subtree and larger keys in the right.", "easy"],
					["What order does an inorder traversal of a valid BST produce?", ["Sorted ascending order", "Insertion order", "Level order", "Reverse insertion order"], 0, "Inorder visits left, node, right, which yields keys in sorted order.", "medium"],
					["What is the worst-case search time in a completely skewed BST with n nodes?", ["O(1)", "O(log n)", "O(n)", "O(n log n)"], 2, "A skewed BST behaves like a linked list, so search may visit every node.", "hard"]
				]
			},
			{
				id: "heaps",
				name: "Heaps",
				questions: [
					["In a max-heap, the root contains:", ["The smallest element", "The largest element", "The median", "The most recently inserted element"], 1, "Every parent is greater than or equal to its children, so the maximum is at the root.", "easy"],
					["What is the time complexity of inserting one element into a binary heap?", ["O(1) worst case", "O(log n)", "O(n)", "O(n log n)"], 1, "The inserted element may move up the heap height, which is logarithmic for a complete tree.", "medium"],
					["What is the time complexity of building a binary heap using bottom-up heapify?", ["O(n)", "O(n log n)", "O(log n)", "O(n²)"], 0, "Most nodes are near the leaves and require little or no sift-down work, giving linear total time.", "hard"]
				]
			},
			{
				id: "graphs",
				name: "Graphs",
				questions: [
					["Which data structure is commonly used by Breadth-First Search?", ["Stack", "Queue", "Heap", "Trie"], 1, "BFS uses a FIFO queue to visit vertices level by level.", "easy"],
					["Which graph representation is usually more space-efficient for a sparse graph?", ["Adjacency matrix", "Adjacency list", "All-pairs matrix", "A full binary tree"], 1, "An adjacency list stores vertices and their actual edges, using O(V + E) space.", "medium"],
					["For a graph represented with adjacency lists, what is the time complexity of BFS?", ["O(V²)", "O(V + E)", "O(E log V)", "O(log V)"], 1, "Each vertex is visited once and each edge is examined a constant number of times.", "hard"]
				]
			},
			{
				id: "greedy",
				name: "Greedy Algorithms",
				questions: [
					["A greedy algorithm makes a choice that is:", ["Locally best at the current step", "Always random", "Based on all future states", "Always the smallest numeric value"], 0, "Greedy methods commit to a locally optimal choice at each step.", "easy"],
					["Which problem is classically solved by a greedy strategy using earliest finishing time?", ["Activity selection", "Matrix-chain multiplication", "N-Queens", "Longest common subsequence"], 0, "Selecting the activity that finishes earliest leaves the most room for later activities.", "medium"],
					["Which property is important for proving a greedy algorithm correct?", ["Greedy-choice property", "A cyclic dependency", "Negative array indices", "A fixed input size"], 0, "A proof must show that making a locally optimal choice can be part of a global optimum.", "hard"]
				]
			},
			{
				id: "dynamic-programming",
				name: "Dynamic Programming",
				questions: [
					["Dynamic programming is especially useful when a problem has:", ["Overlapping subproblems and optimal substructure", "Only independent random tasks", "No repeated states", "A single constant operation"], 0, "DP stores solutions to repeated subproblems and combines them to solve larger states.", "easy"],
					["What is memoization?", ["Storing results of solved subproblems", "Sorting the input first", "Removing recursion without storing results", "Using a queue for every state"], 0, "Memoization is top-down caching of results so a subproblem is not recomputed.", "medium"],
					["The standard DP solution for Fibonacci using an array takes what time for n terms?", ["O(1)", "O(log n)", "O(n)", "O(n²)"], 2, "Each term is calculated once from the two previous terms.", "hard"]
				]
			},
			{
				id: "tries",
				name: "Tries",
				questions: [
					["A trie is particularly useful for storing:", ["Prefix-based strings", "Only integers in sorted order", "Graph edges only", "Stack frames"], 0, "A trie represents strings character by character and shares common prefixes.", "easy"],
					["What determines the lookup path for a word in a trie?", ["The word's characters", "The number of stored words only", "The insertion timestamp", "The alphabetically last word"], 0, "Lookup follows one edge for each successive character in the word.", "medium"],
					["For a word of length L, what is the typical lookup time in a trie, independent of the number of stored words?", ["O(1)", "O(log L)", "O(L)", "O(NL)"], 2, "At most one trie edge is followed per character, so lookup is proportional to word length.", "hard"]
				]
			},
			{
				id: "bit-manipulation",
				name: "Bit Manipulation",
				questions: [
					["What is the result of bitwise AND between 1 and 1?", ["0", "1", "2", "-1"], 1, "A bit in AND is 1 only when both corresponding bits are 1.", "easy"],
					["Which expression checks whether the least significant bit of n is set?", ["n & 1", "n | 1", "n ^ 0", "n << 1"], 0, "AND with 1 isolates the least significant bit.", "medium"],
					["For a positive power of two n, which expression evaluates to zero?", ["n & (n - 1)", "n | (n - 1)", "n ^ (n - 1)", "n + (n - 1)"], 0, "A power of two has exactly one set bit; subtracting one clears it and sets lower bits.", "hard"]
				]
			}
		]
	},
	dbms: {
		name: "Database Management Systems",
		topics: [{
				id: "dbms-fundamentals",
				name: "DBMS Fundamentals",
				questions: [
					["What is the primary purpose of a DBMS?", ["Manage and organize data", "Compile source code", "Schedule CPU processes", "Render web pages"], 0, "A DBMS provides facilities to define, store, retrieve and manage data.", "easy"],
					["Which feature helps reduce unnecessary data duplication compared with isolated file systems?", ["Centralized data management", "Repeated manual copies", "No constraints", "Separate unrelated files"], 0, "A database can manage shared data centrally and reduce redundant copies.", "medium"],
					["Which schema level describes the overall logical structure of the database?", ["External", "Conceptual", "Internal", "Physical block"], 1, "The conceptual schema describes entities, relationships and constraints for the whole database.", "hard"]
				]
			},
			{
				id: "er-model",
				name: "ER Model",
				questions: [
					["In an ER diagram, an entity represents:", ["A distinguishable real-world object", "A SQL keyword", "A transaction log", "An index page"], 0, "Entities represent objects or concepts about which data is stored.", "easy"],
					["A weak entity is typically identified using:", ["Only its own independent key", "Its partial key together with its owner's key", "A random row number", "A view name"], 1, "A weak entity depends on an owner entity for complete identification.", "medium"],
					["In an ER model, a relationship with cardinality 1:N means:", ["One entity instance can relate to many on the other side", "Both sides must have one instance", "Every entity is optional", "No entities can be related"], 0, "One instance on the one-side may participate in relationships with multiple instances on the many-side.", "hard"]
				]
			},
			{
				id: "keys-constraints",
				name: "Keys & Constraints",
				questions: [
					["Which key uniquely identifies each row in a table?", ["Foreign key", "Primary key", "Non-unique index", "Nullable attribute"], 1, "A primary key uniquely identifies each row and cannot contain NULL.", "easy"],
					["What is the main purpose of a foreign key?", ["Referential integrity", "Sorting query results", "Encrypting columns", "Compressing tables"], 0, "A foreign key ensures referenced values correspond to a key in another or the same table.", "medium"],
					["A candidate key is best defined as:", ["Any non-unique attribute", "A minimal set of attributes that uniquely identifies a row", "Always a foreign key", "A key containing every column"], 1, "It is a minimal superkey: removing any attribute would lose uniqueness.", "hard"]
				]
			},
			{
				id: "relational-model",
				name: "Relational Model",
				questions: [
					["In the relational model, a table is also called a:", ["Relation", "Pointer", "Process", "Sequence"], 0, "A relation is represented as a set of tuples with attributes.", "easy"],
					["A row in a relational table is called a:", ["Domain", "Tuple", "Schema", "View"], 1, "A tuple is one record or row in a relation.", "medium"],
					["Which relational operation selects rows that satisfy a condition?", ["Projection", "Selection", "Cartesian product", "Rename"], 1, "Selection filters tuples based on a predicate; projection chooses attributes.", "hard"]
				]
			},
			{
				id: "sql-queries",
				name: "SQL Queries",
				questions: [
					["Which SQL command retrieves data from a table?", ["SELECT", "UPDATE", "DROP", "ALTER"], 0, "SELECT is used to query and return rows or expressions.", "easy"],
					["Which clause filters individual rows before grouping?", ["HAVING", "WHERE", "ORDER BY", "GROUP BY"], 1, "WHERE is applied to rows before groups are formed.", "medium"],
					["Which clause is used to filter groups after GROUP BY?", ["WHERE", "HAVING", "FROM", "DISTINCT"], 1, "HAVING applies conditions to grouped results, often using aggregate expressions.", "hard"]
				]
			},
			{
				id: "joins-subqueries",
				name: "Joins & Subqueries",
				questions: [
					["Which join returns only rows with matching values in both tables?", ["LEFT JOIN", "INNER JOIN", "CROSS JOIN", "FULL OUTER JOIN"], 1, "INNER JOIN keeps rows for which the join condition matches on both sides.", "easy"],
					["What does a LEFT JOIN return for a left-table row with no right-side match?", ["It removes the left row", "It returns the left row with NULL right-side columns", "It duplicates every right row", "It raises an error"], 1, "LEFT JOIN preserves all left rows and fills unmatched right columns with NULL.", "medium"],
					["A correlated subquery is one that:", ["References columns from the outer query", "Can never return a row", "Must contain GROUP BY", "Always runs only once independently"], 0, "A correlated subquery depends on values from the outer query and is evaluated in that context.", "hard"]
				]
			},
			{
				id: "normalization",
				name: "Normalization",
				questions: [
					["Which normal form requires atomic values and no repeating groups?", ["1NF", "2NF", "3NF", "BCNF"], 0, "First Normal Form requires each attribute value to be atomic in the relational model.", "easy"],
					["Which normal form removes partial dependencies on part of a candidate key?", ["1NF", "2NF", "3NF", "4NF"], 1, "Second Normal Form removes partial dependencies of non-prime attributes on candidate keys.", "medium"],
					["BCNF requires every non-trivial functional dependency X → Y to have X as:", ["A foreign key", "A superkey", "A nullable column", "A non-prime attribute"], 1, "In BCNF, every determinant of a non-trivial functional dependency must be a superkey.", "hard"]
				]
			},
			{
				id: "transactions",
				name: "Transactions",
				questions: [
					["A transaction is best described as:", ["A logical unit of database work", "A database user", "A type of index", "A table column"], 0, "A transaction groups operations that are treated as one logical unit.", "easy"],
					["Which SQL statement makes a transaction's changes permanent?", ["ROLLBACK", "COMMIT", "SAVEPOINT", "GRANT"], 1, "COMMIT successfully ends the transaction and makes its changes durable.", "medium"],
					["What does ROLLBACK TO SAVEPOINT do?", ["Undo all previous committed transactions", "Undo changes made after the savepoint", "Drop the current table", "Commit the transaction"], 1, "It undoes work after the named savepoint while retaining earlier work in the active transaction.", "hard"]
				]
			},
			{
				id: "acid-properties",
				name: "ACID Properties",
				questions: [
					["In ACID, what does A stand for?", ["Availability", "Atomicity", "Accuracy", "Authorization"], 1, "Atomicity means a transaction happens completely or not at all.", "easy"],
					["Which ACID property ensures committed changes survive a crash?", ["Atomicity", "Consistency", "Isolation", "Durability"], 3, "Durability ensures committed results persist despite system failure.", "medium"],
					["Which ACID property ensures concurrent transactions behave as if appropriately isolated from one another?", ["Atomicity", "Consistency", "Isolation", "Durability"], 2, "Isolation controls the visibility and interference of concurrent transaction operations.", "hard"]
				]
			},
			{
				id: "concurrency-control",
				name: "Concurrency Control",
				questions: [
					["Why is concurrency control needed in a DBMS?", ["To coordinate simultaneous transactions safely", "To increase table names", "To remove all indexes", "To replace SQL"], 0, "It protects correctness when multiple transactions access shared data concurrently.", "easy"],
					["Which protocol has a growing phase followed by a shrinking phase?", ["Two-phase locking", "Timestamp ordering", "Checkpointing", "Hash indexing"], 0, "Two-phase locking separates acquiring locks from releasing locks.", "medium"],
					["A schedule is conflict-serializable when its precedence graph is:", ["Cyclic", "Acyclic", "Complete", "Disconnected only"], 1, "An acyclic precedence graph implies an equivalent serial order exists.", "hard"]
				]
			},
			{
				id: "indexing",
				name: "Indexing",
				questions: [
					["What is the main purpose of a database index?", ["Speed up data retrieval", "Guarantee no duplicates in every column", "Replace the table", "Encrypt stored rows"], 0, "An index helps the DBMS locate matching rows without scanning the entire table in many cases.", "easy"],
					["Which index structure is commonly suitable for ordered range queries?", ["B+ tree", "Stack", "Queue", "Unordered linked list"], 0, "B+ tree keys are ordered and linked leaves support efficient range scans.", "medium"],
					["Why is a hash index generally unsuitable for range queries?", ["It stores no keys", "Hashing does not preserve key order", "It requires recursion", "It can only store text"], 1, "Hashing maps keys to buckets without maintaining their sorted order.", "hard"]
				]
			},
			{
				id: "deadlocks-recovery",
				name: "Deadlocks & Recovery",
				questions: [
					["A database deadlock occurs when transactions:", ["Wait indefinitely for resources held by one another", "All commit successfully", "Run without locks", "Read only one table"], 0, "A circular wait among transactions can prevent each from proceeding.", "easy"],
					["What is the purpose of a checkpoint in database recovery?", ["Reduce recovery work after a failure", "Delete all committed data", "Disable transaction logging", "Create a primary key"], 0, "A checkpoint records a recovery point so the system need not process the entire log from the beginning.", "medium"],
					["Which set contains the four Coffman conditions associated with deadlock?", ["Mutual exclusion, hold and wait, no preemption, circular wait", "Atomicity, consistency, isolation, durability", "Read, write, commit, rollback", "Create, alter, drop, select"], 0, "All four conditions must hold simultaneously for a classic resource-allocation deadlock.", "hard"]
				]
			}
		]
	},
	os: {
		name: "Operating Systems",
		topics: [{
				id: "os-fundamentals",
				name: "OS Fundamentals",
				questions: [
					["What is the main role of an operating system?", ["Manage hardware and provide services to programs", "Design database tables", "Compile every programming language", "Create web layouts"], 0, "The OS manages resources such as CPU, memory, devices and files.", "easy"],
					["Which part of an OS manages core system resources?", ["Kernel", "Text editor", "Browser", "Assembler"], 0, "The kernel is the central component responsible for core resource management.", "medium"],
					["A system call provides a program with:", ["A controlled interface to OS services", "Direct unrestricted access to all hardware", "A replacement for RAM", "A database schema"], 0, "System calls let user programs request protected services from the operating system.", "hard"]
				]
			},
			{
				id: "process-management",
				name: "Process Management",
				questions: [
					["A process is:", ["A program in execution", "A source-code comment", "A disk partition", "A compiler option"], 0, "A process is an executing instance of a program with its own execution state and resources.", "easy"],
					["A process waiting for an I/O operation is usually in which state?", ["Running", "Ready", "Blocked", "New"], 2, "It cannot continue until the requested I/O event completes.", "medium"],
					["What information is typically saved during a context switch?", ["Process execution state such as registers and program counter", "Only the monitor brightness", "Only source-code comments", "Database table definitions"], 0, "The OS saves enough CPU state to resume the process later.", "hard"]
				]
			},
			{
				id: "threads-multithreading",
				name: "Threads & Multithreading",
				questions: [
					["A thread is often described as the smallest unit of:", ["CPU execution or scheduling", "Disk formatting", "Database normalization", "File compression"], 0, "Threads are execution flows within a process and are commonly scheduled by the OS.", "easy"],
					["Threads in the same process typically share:", ["The process address space", "Their stack", "Their register values at all times", "Their program counter"], 0, "Threads share process resources such as code and heap, but each has its own stack and execution state.", "medium"],
					["What is a common benefit of multithreading in an I/O-bound application?", ["Other threads can run while one waits for I/O", "It eliminates all synchronization needs", "It guarantees one CPU core per thread", "It removes the operating system"], 0, "When one thread blocks on I/O, another runnable thread may make progress.", "hard"]
				]
			},
			{
				id: "cpu-scheduling",
				name: "CPU Scheduling",
				questions: [
					["Which scheduling algorithm serves processes in arrival order?", ["FCFS", "SJF", "Round Robin", "Priority"], 0, "First-Come, First-Served schedules according to arrival order.", "easy"],
					["Which metric measures the time from arrival until a process first receives CPU time?", ["Turnaround time", "Response time", "Burst time", "Throughput"], 1, "Response time measures the delay before the first CPU allocation.", "medium"],
					["With Round Robin and a very large time quantum, the algorithm tends to behave like:", ["FCFS", "SRTF", "Shortest Job First", "Multilevel feedback"], 0, "If each process can finish within one quantum, processes effectively run in arrival order.", "hard"]
				]
			},
			{
				id: "process-synchronization",
				name: "Process Synchronization",
				questions: [
					["A race condition occurs when:", ["The result depends on the timing/order of concurrent operations", "A process has no parent", "The CPU clock stops", "A file is read sequentially"], 0, "Unsynchronized access to shared state can produce results that depend on execution interleaving.", "easy"],
					["A critical section is a part of a program that:", ["Accesses shared resources or data", "Always performs disk formatting", "Runs only during boot", "Contains no instructions"], 0, "Critical-section code accesses shared data and must be protected against unsafe concurrent access.", "medium"],
					["Which requirement ensures that a process is not postponed forever while requesting entry to a critical section?", ["Mutual exclusion", "Bounded waiting", "Busy waiting", "Context switching"], 1, "Bounded waiting limits how many times others may enter before a waiting process is admitted.", "hard"]
				]
			},
			{
				id: "semaphores-mutex",
				name: "Semaphores & Mutex",
				questions: [
					["A mutex is primarily used to provide:", ["Mutual exclusion", "Memory paging", "CPU scheduling", "File indexing"], 0, "A mutex allows one thread at a time to own a protected critical section.", "easy"],
					["A binary semaphore commonly takes which values?", ["Only 0 and 1", "Any negative integer only", "Only 2 and 3", "Floating-point values"], 0, "A binary semaphore has two states and can be used for signaling or mutual exclusion.", "medium"],
					["What is an important distinction between a mutex and a counting semaphore?", ["A mutex has ownership semantics; a counting semaphore tracks permits", "A mutex stores file names", "A semaphore always has exactly one permit", "They are both CPU scheduling algorithms"], 0, "Mutex ownership is tied to the locking thread, while a counting semaphore represents an available-resource count.", "hard"]
				]
			},
			{
				id: "deadlocks",
				name: "Deadlocks",
				questions: [
					["What is a deadlock?", ["Processes are permanently waiting for resources held by one another", "A process finishes normally", "The CPU is idle for one cycle", "A file is deleted"], 0, "A deadlock prevents involved processes from making progress because of resource dependencies.", "easy"],
					["Which of these is one of the four necessary Coffman conditions?", ["Circular wait", "Fast response", "Preemptive scheduling", "Memory compaction"], 0, "Circular wait is one of mutual exclusion, hold and wait, no preemption and circular wait.", "medium"],
					["Banker's algorithm is used for:", ["Deadlock avoidance", "Disk scheduling", "Page replacement", "File allocation"], 0, "It grants a resource request only when the resulting state remains safe.", "hard"]
				]
			},
			{
				id: "memory-management",
				name: "Memory Management",
				questions: [
					["Which memory is directly accessed by the CPU while a program is running?", ["Main memory (RAM)", "Optical disc", "Printer buffer only", "Remote archive"], 0, "The CPU works with instructions and data held in main memory, often through caches.", "easy"],
					["External fragmentation is commonly associated with:", ["Variable-size contiguous memory allocation", "Fixed-size paging only", "CPU register allocation", "TLB lookup"], 0, "Variable-sized allocation can leave scattered free holes between allocated regions.", "medium"],
					["What is compaction intended to reduce?", ["External fragmentation", "Internal fragmentation in every case", "CPU instruction count", "Page-table entry size"], 0, "Compaction moves allocated blocks to combine scattered free space into a larger contiguous region.", "hard"]
				]
			},
			{
				id: "paging-segmentation",
				name: "Paging & Segmentation",
				questions: [
					["Paging divides virtual memory into fixed-size:", ["Pages", "Segments of variable size", "Files", "Processes"], 0, "Pages are fixed-size blocks mapped to physical memory frames.", "easy"],
					["In paging, a page table maps:", ["Virtual page numbers to physical frame numbers", "Files to directories", "Processes to users", "CPU bursts to priorities"], 0, "The page table records the frame corresponding to each virtual page.", "medium"],
					["A 32-bit virtual address uses 4 KB pages. How many bits are used for the page offset?", ["10", "12", "20", "32"], 1, "4 KB equals 2¹² bytes, so 12 bits identify the offset within a page.", "hard"]
				]
			},
			{
				id: "virtual-memory",
				name: "Virtual Memory",
				questions: [
					["Virtual memory allows a process to:", ["Use an address space that can exceed available physical RAM", "Run without any storage", "Avoid all address translation", "Disable memory protection"], 0, "Only needed pages must be resident, while other parts can remain backed by secondary storage.", "easy"],
					["What is a page fault?", ["An access to a page that is not currently mapped/resident as required", "A CPU scheduling policy", "A disk formatting error", "A successful cache hit"], 0, "The OS handles the fault, potentially loading the required page or reporting an invalid access.", "medium"],
					["Thrashing occurs when a system:", ["Spends excessive time handling page faults and moving pages", "Has no processes", "Uses only registers", "Never performs context switches"], 0, "With insufficient frames for active working sets, frequent paging can dominate useful CPU work.", "hard"]
				]
			},
			{
				id: "file-systems",
				name: "File Systems",
				questions: [
					["What does a file system organize?", ["Files and directories on storage", "CPU registers", "Network routing tables only", "Thread priorities"], 0, "A file system defines how files, metadata and directories are stored and accessed.", "easy"],
					["In a Unix-like file system, what does an inode primarily store?", ["File metadata and pointers to data blocks", "The file's displayed name only", "The user's password", "CPU scheduling history"], 0, "An inode stores metadata and references to file data; directory entries map names to inode numbers.", "medium"],
					["Which allocation method can suffer from external fragmentation because files require contiguous blocks?", ["Contiguous allocation", "Linked allocation", "Indexed allocation", "Hashed allocation"], 0, "Contiguous allocation can leave unusable gaps as files are created and removed.", "hard"]
				]
			},
			{
				id: "disk-scheduling",
				name: "Disk Scheduling",
				questions: [
					["What is the main goal of disk scheduling?", ["Reduce disk access time and improve request service", "Increase file names", "Manage CPU registers", "Allocate process IDs"], 0, "Disk scheduling chooses the order of pending I/O requests to improve performance.", "easy"],
					["Which algorithm services disk requests in their arrival order?", ["FCFS", "SSTF", "SCAN", "C-SCAN"], 0, "First-Come, First-Served handles requests in the order they enter the queue.", "medium"],
					["Which disk scheduling algorithm can cause starvation when nearby requests keep arriving?", ["SSTF", "FCFS", "C-SCAN", "SCAN"], 0, "Shortest Seek Time First may repeatedly favor nearby requests over a distant request.", "hard"]
				]
			}
		]
	}
};

// Additional curated questions: each topic now has 15 mixed-difficulty questions.
const EXTRA_QUESTION_BANK = {
	"ds": {
		"arrays": [
			["What is the time complexity of traversing every element of an array of n elements?", ["O(1)", "O(log n)", "O(n)", "O(n²)"], 2, "Each element is visited once, so the work grows linearly with n.", "easy"],
			["Which operation on a dynamic array may occasionally take O(n) time because capacity is increased?", ["Reading an element", "Appending an element", "Reading its length", "Updating an existing index"], 1, "When the backing storage is full, a larger array is allocated and existing elements are copied.", "easy"],
			["Which technique is useful for answering many range-sum queries after preprocessing an array?", ["Prefix sums", "Depth-first search", "Heapify", "Topological sorting"], 0, "A prefix-sum array lets a range sum be computed from two prefix values in constant time.", "medium"],
			["For a sorted array, which pair of pointers can find a target pair sum in O(n) time?", ["Two pointers from opposite ends", "Two pointers moving only forward together", "A stack and a queue", "Two binary searches for every element"], 0, "Compare the sum at the ends and move the left or right pointer according to whether it is too small or too large.", "medium"],
			["An array has n elements. What is the worst-case number of shifts when inserting at index 0?", ["0", "1", "log n", "n"], 3, "Every existing element must move one position to make room at the beginning.", "hard"],
			["What is the time complexity of finding the maximum subarray sum using Kadane’s algorithm?", ["O(1)", "O(log n)", "O(n)", "O(n²)"], 2, "Kadane’s algorithm updates the best ending sum and global maximum in one pass.", "hard"],
			["Which condition is required for standard binary search on an array?", ["The array must contain distinct values", "The array must be sorted", "The array length must be a power of two", "The array must contain positive values"], 1, "Binary search discards half the remaining range based on sorted order.", "easy"],
			["What does an array’s contiguous storage provide?", ["Direct index-based address calculation", "Automatic sorting", "Constant-time insertion at every position", "No memory overhead at all"], 0, "The address of an element can be calculated from the base address and its index.", "easy"],
			["A prefix-sum array P is built with P[i] equal to the sum through index i. How is the sum from l to r (l > 0) found?", ["P[r] + P[l-1]", "P[r] - P[l-1]", "P[l] - P[r]", "P[r] × P[l-1]"], 1, "Subtracting the prefix before l removes the elements outside the requested range.", "medium"],
			["Which approach is commonly used to find the maximum sum of a fixed-size k window in O(n)?", ["Recompute every window from scratch", "Sliding window", "Merge sort", "Union-Find"], 1, "Update the running sum by removing the outgoing element and adding the incoming one.", "medium"],
			["If an array is rotated at an unknown pivot and contains distinct values, which search can locate a target in O(log n)?", ["Linear search", "Modified binary search", "Counting sort", "BFS"], 1, "At least one half of the current interval is sorted and can be eliminated.", "hard"],
			["Why can repeated insertion at the front of a standard array lead to O(n²) total work?", ["Each insertion may shift all existing elements", "Array indexing becomes logarithmic", "The array is automatically sorted", "The array loses contiguous storage"], 0, "Across many front insertions, the number of shifted elements accumulates quadratically.", "hard"]
		],
		"strings": [
			["Which property describes a palindrome?", ["It reads the same forward and backward", "It contains only unique characters", "It is always a number", "It has an even length"], 0, "A palindrome has matching characters when read from either direction.", "easy"],
			["In most programming languages, what does the length of a string represent?", ["Number of stored characters or code units", "Number of words only", "Number of distinct characters", "Number of vowels"], 0, "String length is based on the language’s string representation; Unicode code points and code units can differ.", "easy"],
			["Which data structure is useful for counting character frequencies?", ["Hash map or frequency array", "Stack only", "Binary heap only", "Queue only"], 0, "A map or fixed-size frequency array stores a count for each character.", "medium"],
			["What is the main idea of the two-pointer technique for checking a palindrome?", ["Compare characters from both ends inward", "Sort the characters first", "Use binary search on the string", "Reverse each character separately"], 0, "The left and right positions move toward the center while corresponding characters are compared.", "medium"],
			["What is the worst-case time complexity of the naive pattern search for text length n and pattern length m?", ["O(n + m)", "O(nm)", "O(log n)", "O(m log n)"], 1, "At each possible alignment, up to m characters may be compared.", "hard"],
			["What is the purpose of the LPS array in KMP string matching?", ["Store longest proper prefix that is also suffix lengths", "Store sorted character codes", "Count all substrings", "Record text positions already deleted"], 0, "LPS values let KMP shift the pattern without rechecking characters that are known to match.", "hard"],
			["Which operation creates a new string in languages with immutable strings?", ["Changing one character in place", "Concatenation that produces a result", "Reading a character", "Comparing two references"], 1, "Immutable string operations return a new value rather than changing the original object.", "easy"],
			["Which term describes a contiguous sequence of characters within a string?", ["Substring", "Subsequence", "Permutation", "Hash bucket"], 0, "A substring occupies consecutive positions in the original string.", "easy"],
			["What is the difference between a subsequence and a substring?", ["A subsequence need not be contiguous", "A substring can never repeat characters", "A subsequence must be sorted", "They are identical"], 0, "A subsequence preserves relative order but may skip positions.", "medium"],
			["Which algorithm is designed to find the longest common prefix among a list of strings by comparing characters?", ["Prefix scanning", "Dijkstra", "Heap sort", "Floyd-Warshall"], 0, "Compare corresponding positions until a mismatch or the end of one string.", "medium"],
			["A rolling hash is used in Rabin–Karp. What is its main benefit?", ["Fast hash updates for adjacent windows", "Guaranteed collision-free matching", "Sorting the text", "Removing the need to verify hash matches"], 0, "The hash can be updated efficiently as the search window moves, though collisions still require verification.", "hard"],
			["Why should a Rabin–Karp implementation verify characters after a hash match?", ["Different strings can have the same hash", "Hashes are always negative", "The pattern length changes", "The text may be unsorted"], 0, "Hash collisions are possible, so equal hashes do not prove equal strings.", "hard"]
		],
		"linked-lists": [
			["What information does a node in a singly linked list typically store?", ["Data and a next pointer", "Only an array index", "Two child pointers", "A priority value only"], 0, "Each node stores its value and a link to the next node.", "easy"],
			["Which pointer identifies the first node of a linked list?", ["Tail", "Head", "Middle", "Parent"], 1, "The head pointer refers to the first node.", "easy"],
			["Why is random access slow in a linked list?", ["Nodes are not stored in contiguous indexed positions", "Every node is sorted", "Pointers cannot be followed", "The list has a fixed size"], 0, "To reach a position, traversal must follow links from the head or another known node.", "medium"],
			["What is the time complexity of deleting the head node of a singly linked list?", ["O(1)", "O(log n)", "O(n)", "O(n log n)"], 0, "Update the head pointer to the second node; no traversal is required.", "medium"],
			["Which technique reverses a singly linked list iteratively using O(1) extra space?", ["Maintain previous, current and next pointers", "Use merge sort", "Use a binary search tree", "Copy nodes into a queue only"], 0, "Three pointers allow each next link to be redirected without allocating another list.", "hard"],
			["In Floyd’s cycle detection algorithm, why do fast and slow pointers meet if a cycle exists?", ["The fast pointer gains on the slow pointer within the cycle", "The list is automatically sorted", "Both pointers always move one node", "The head becomes null"], 0, "Inside a cycle, the relative distance changes by one node per step until the pointers coincide.", "hard"],
			["What does the last node of a non-circular singly linked list point to?", ["The head", "Itself", "Null", "The previous node"], 2, "There is no successor after the last node, so its next pointer is null.", "easy"],
			["Which linked-list variant stores both next and previous links?", ["Singly linked list", "Doubly linked list", "Circular array", "Skip-free stack"], 1, "A doubly linked node contains links in both directions.", "easy"],
			["When deleting a known node from a doubly linked list, what is the key benefit of the previous pointer?", ["It avoids searching for the predecessor", "It sorts the list", "It makes memory contiguous", "It removes the need for a head"], 0, "The predecessor can be reached directly and its next link adjusted.", "medium"],
			["Which structure is often preferred when frequent insertions and deletions occur at known positions?", ["Linked list", "Static array", "Sorted matrix", "String literal"], 0, "Pointer updates can be constant time once the target position or node is known.", "medium"],
			["What is the main limitation of deleting a given node in O(1) from a singly linked list when only that node pointer is supplied?", ["The predecessor is not directly available", "The node has no data", "The list must be sorted", "The head is always null"], 0, "A singly linked node has no backward link, so the previous node is normally needed to unlink it.", "hard"],
			["Which data structure is commonly used to implement an LRU cache with O(1) average lookup and update?", ["Hash map plus doubly linked list", "Stack plus binary tree", "Queue plus trie", "Array plus DFS"], 0, "The map locates entries while the doubly linked list supports constant-time recency updates.", "hard"]
		],
		"stack-queue": [
			["Which operation removes the top element from a stack?", ["Push", "Pop", "Peek", "Enqueue"], 1, "Pop removes and returns the most recently added stack element.", "easy"],
			["Which operation reads the top stack element without removing it?", ["Dequeue", "Pop", "Peek", "Insert"], 2, "Peek (or top) observes the top value while leaving the stack unchanged.", "easy"],
			["Which principle does a normal queue follow?", ["LIFO", "FIFO", "Random order", "Sorted order"], 1, "The first item inserted is the first item removed.", "medium"],
			["Which traversal uses a queue to visit a tree level by level?", ["Inorder", "Preorder", "Postorder", "Level-order"], 3, "Level-order traversal enqueues children and processes nodes in breadth-first order.", "medium"],
			["What is the time complexity of push and pop in a stack implemented with a linked list at the head?", ["O(1)", "O(log n)", "O(n)", "O(n²)"], 0, "Both operations update the head pointer and a constant number of links.", "hard"],
			["A monotonic stack is commonly used to solve which type of problem?", ["Next greater element", "Shortest path with negative edges", "Topological sorting", "Range minimum with updates only"], 0, "Maintaining a monotonic order helps find the next greater or smaller element efficiently.", "hard"],
			["Which stack operation inserts a new element?", ["Push", "Pop", "Peek", "Dequeue"], 0, "Push places a new element at the top of the stack.", "easy"],
			["What is a deque?", ["A queue with insertion and deletion at both ends", "A stack with sorted elements", "A tree with two roots", "A queue that supports only deletion"], 0, "A double-ended queue supports operations at both the front and rear.", "easy"],
			["Why is a circular queue useful when implemented with a fixed-size array?", ["It reuses slots freed at the front", "It automatically expands without copying", "It sorts incoming values", "It provides random deletion"], 0, "Wrapping the indices around allows previously freed array positions to be reused.", "medium"],
			["Which data structure is suitable for evaluating a postfix expression?", ["Stack", "Queue", "Trie", "Graph"], 0, "Operands are pushed and operators pop the required operands before pushing the result.", "medium"],
			["What is the maximum number of elements that can be stored in a circular buffer of capacity C when one slot is deliberately left empty to distinguish full from empty?", ["C", "C - 1", "C + 1", "2C"], 1, "Leaving one slot unused makes the full and empty index conditions distinguishable.", "hard"],
			["For a queue implemented using two stacks, what is the amortized time complexity of each enqueue and dequeue operation?", ["O(log n)", "O(1)", "O(n) always", "O(n log n)"], 1, "Each element is moved between stacks at most once, giving amortized constant time per operation.", "hard"]
		],
		"searching-sorting": [
			["Which algorithm searches an unsorted array by checking elements one by one?", ["Binary search", "Linear search", "Heap sort", "Merge sort"], 1, "Linear search examines elements sequentially until the target is found or the array ends.", "easy"],
			["Which sorting algorithm repeatedly selects the smallest remaining element?", ["Selection sort", "Merge sort", "Quick sort", "Radix sort"], 0, "Selection sort selects the minimum from the unsorted portion and places it next.", "easy"],
			["What is the average time complexity of quicksort with reasonably balanced partitions?", ["O(n)", "O(log n)", "O(n log n)", "O(n² log n)"], 2, "Balanced recursive partitions create logarithmic levels, with linear partition work per level.", "medium"],
			["Which property means equal-key records retain their original relative order after sorting?", ["Stable", "In-place", "Adaptive", "Recursive"], 0, "A stable sort preserves the input order of records whose keys compare equal.", "medium"],
			["Why does randomized pivot selection help quicksort?", ["It reduces the chance of consistently unbalanced partitions", "It guarantees O(n) worst-case time", "It makes the array stable", "It removes all comparisons"], 0, "Randomization makes adversarial input order less likely to repeatedly cause poor splits.", "hard"],
			["What is the worst-case time complexity of merge sort on an array?", ["O(n)", "O(log n)", "O(n log n)", "O(n²)"], 2, "It performs logarithmically many merge levels, with O(n) work per level.", "hard"],
			["Which searching method repeatedly halves a sorted search interval?", ["Linear search", "Binary search", "DFS", "Hashing only"], 1, "Binary search compares with the middle element and discards half the interval.", "easy"],
			["Which sorting algorithm is generally stable and has O(n log n) worst-case time?", ["Merge sort", "Quick sort", "Heap sort", "Selection sort"], 0, "The standard merge procedure can preserve the order of equal elements.", "easy"],
			["What is the best-case time complexity of insertion sort on an already sorted array?", ["O(1)", "O(log n)", "O(n)", "O(n²)"], 2, "Each element is compared with its predecessor and no shifting is needed.", "medium"],
			["Which algorithm is suitable for sorting integers when the key range is small relative to the number of items?", ["Counting sort", "Comparison-only quicksort", "DFS", "Binary search"], 0, "Counting sort counts occurrences of each key and reconstructs the output without pairwise comparisons.", "medium"],
			["What is the lower bound for comparison-based sorting in the worst case?", ["Ω(log n)", "Ω(n)", "Ω(n log n)", "Ω(n²)"], 2, "There are n! possible input orders, requiring at least logarithmically many bits of comparisons, which is Ω(n log n).", "hard"],
			["Why is heap sort considered in-place in its array implementation?", ["It uses only O(1) auxiliary storage apart from the input array", "It creates a second array of size n", "It never swaps elements", "It uses recursion of depth n"], 0, "The heap is represented inside the input array and sorting uses a constant amount of extra storage.", "hard"]
		],
		"recursion-backtracking": [
			["What is the base case in a recursive function?", ["The condition that stops further recursive calls", "The first loop iteration", "A global array", "The return type"], 0, "A base case returns directly and prevents recursion from continuing indefinitely.", "easy"],
			["What does the call stack store during recursion?", ["Information about active function calls", "Only sorted arrays", "Disk blocks", "Graph edges only"], 0, "Each active call has a stack frame containing parameters, local state and a return location.", "easy"],
			["In backtracking, what is usually done after exploring one candidate choice?", ["Undo the choice and try another", "Delete the entire input", "Stop all recursion", "Sort the output"], 0, "Restoring the prior state allows the algorithm to explore another branch correctly.", "medium"],
			["Which problem is a classic example of backtracking?", ["N-Queens", "Binary search", "Prefix sum", "Counting sort"], 0, "N-Queens explores placements and backtracks when a partial placement violates constraints.", "medium"],
			["How many subsets does a set of n distinct elements have?", ["n", "n²", "2ⁿ", "n!"], 2, "Each element has two independent choices: include it or exclude it.", "hard"],
			["What is the main risk of very deep recursion?", ["Stack overflow", "Automatic sorting", "Hash collision", "Deadlock in every case"], 0, "A large number of active calls can exceed the available call-stack memory.", "hard"],
			["Which term describes a function calling itself?", ["Iteration", "Recursion", "Compilation", "Hashing"], 1, "A recursive function invokes itself directly or indirectly.", "easy"],
			["What is a recursive call?", ["A call to the same function from within its execution", "A call to a database only", "A call that always returns null", "A call that cannot have parameters"], 0, "The function re-enters itself with a smaller or otherwise changed subproblem.", "easy"],
			["What does pruning mean in a backtracking search?", ["Stop exploring a branch that cannot lead to a valid solution", "Sort the candidates after every step", "Repeat a branch twice", "Remove the base case"], 0, "Pruning avoids work on partial solutions already known to violate constraints or bounds.", "medium"],
			["Which approach is commonly used to generate permutations without duplicates when input values may repeat?", ["Sort and skip equal choices at the same recursion depth", "Use BFS without visited tracking", "Always choose the first item", "Convert all values to a sum"], 0, "Sorting makes duplicates adjacent so equivalent choices can be skipped at each depth.", "medium"],
			["If a recursive algorithm branches into 2 calls at each level for depth n, what is its rough number of leaves?", ["n", "2n", "2ⁿ", "n²"], 2, "A full binary recursion tree of depth n has approximately 2ⁿ leaves.", "hard"],
			["Why can memoization improve a recursive solution with overlapping subproblems?", ["It avoids recomputing states whose results were stored", "It removes all memory usage", "It changes the input into a graph", "It guarantees constant time"], 0, "Cached results are reused whenever the same state is encountered again.", "hard"]
		],
		"binary-trees": [
			["What is the maximum number of children a binary-tree node can have?", ["1", "2", "3", "Unlimited"], 1, "A binary tree node can have at most a left child and a right child.", "easy"],
			["Which traversal visits the root before its left and right subtrees?", ["Inorder", "Preorder", "Postorder", "Level order"], 1, "Preorder follows root, left subtree, then right subtree.", "easy"],
			["Which data structure is typically used for iterative level-order traversal?", ["Queue", "Stack", "Hash set only", "Min-heap"], 0, "A queue processes nodes in the order they are discovered by level.", "medium"],
			["What is the height of a tree consisting of only one node when height counts edges?", ["0", "1", "2", "-1"], 0, "There are no edges on the path from the root to itself.", "medium"],
			["A perfect binary tree has 4 levels, with the root at level 0. How many nodes does it contain?", ["7", "8", "15", "16"], 2, "The levels contain 1, 2, 4 and 8 nodes, totaling 15.", "hard"],
			["Which traversal of a binary tree visits the root after both subtrees?", ["Preorder", "Inorder", "Postorder", "Level order"], 2, "Postorder follows left subtree, right subtree, then root.", "hard"],
			["In a full binary tree, every node has:", ["Exactly one child", "Either zero or two children", "At least three children", "Exactly two children including leaves"], 1, "A full (proper) binary tree has no node with exactly one child.", "easy"],
			["Which traversal is commonly used to copy or serialize a binary tree with null markers?", ["Preorder", "Only inorder", "Only level count", "Reverse sorting"], 0, "Preorder records a node before its descendants, and null markers preserve the structure.", "easy"],
			["What is the maximum number of nodes at level L of a binary tree when the root is level 0?", ["L", "2L", "2ᴸ", "2ᴸ⁺¹ - 1"], 2, "Each level can contain twice as many nodes as the previous level.", "medium"],
			["Which traversal is useful for deleting all nodes of a tree safely?", ["Postorder", "Preorder only", "Inorder only", "Level count"], 0, "Children are processed before their parent, so child nodes can be freed first.", "medium"],
			["How many edges does a non-empty tree with n nodes have?", ["n", "n - 1", "n + 1", "2n"], 1, "Every node except the root has exactly one parent edge.", "hard"],
			["If a binary tree is skewed, what can its height become in terms of n nodes?", ["O(1)", "O(log n)", "O(n)", "O(√n)"], 2, "A skewed tree can form a chain containing all n nodes.", "hard"]
		],
		"bst": [
			["In a BST with distinct keys, where are keys smaller than a node stored?", ["Right subtree", "Left subtree", "Only at leaves", "At the root"], 1, "The BST ordering places smaller keys in the left subtree.", "easy"],
			["Which operation finds the smallest key in a BST?", ["Follow left children from the root", "Follow right children from the root", "Visit only the root", "Use level order"], 0, "The minimum key is at the leftmost node.", "easy"],
			["What is the average search time in a reasonably balanced BST?", ["O(1)", "O(log n)", "O(n²)", "O(2ⁿ)"], 1, "A balanced tree has logarithmic height, so search follows one root-to-leaf path.", "medium"],
			["What is the inorder successor of a node that has a right subtree?", ["The maximum in its left subtree", "The minimum in its right subtree", "Its parent always", "The root always"], 1, "The next larger key is the leftmost node in the right subtree.", "medium"],
			["What is the worst-case height of a BST formed by inserting already sorted keys in order?", ["O(log n)", "O(1)", "O(n)", "O(√n)"], 2, "Without self-balancing, sorted insertion can create a chain.", "hard"],
			["Which rotation corrects a left-left imbalance in an AVL tree?", ["Single right rotation", "Single left rotation", "Left-right rotation", "No rotation"], 0, "A right rotation around the unbalanced node restores the AVL height condition for an LL case.", "hard"],
			["What is the inorder traversal result for a BST with distinct keys?", ["Keys in ascending order", "Keys in insertion order", "Keys in descending order always", "Random order"], 0, "The left-root-right traversal respects the BST ordering.", "easy"],
			["Which property must hold for every node in a valid BST?", ["All left-subtree keys are smaller and right-subtree keys are larger", "The left and right subtrees have equal sizes", "Every node has two children", "The root is always the median"], 0, "The ordering constraint applies recursively to both subtrees.", "easy"],
			["What is the successor of the maximum key in a BST?", ["The root", "The minimum key", "No successor exists", "Its left child"], 2, "There is no key larger than the maximum key in the tree.", "medium"],
			["Why do balanced BSTs provide better search performance than skewed BSTs?", ["Their height remains logarithmic", "They store duplicate keys only", "They avoid comparisons", "They use no pointers"], 0, "A logarithmic height limits the number of nodes visited during search.", "medium"],
			["In an AVL tree, what is the allowed balance factor range for each node using height(left) - height(right)?", ["Only 0", "-1, 0 or 1", "-2 through 2", "Any integer"], 1, "AVL balance requires the subtree heights to differ by at most one.", "hard"],
			["Which data structure can maintain a dynamic ordered set with guaranteed O(log n) operations?", ["Self-balancing BST", "Unsorted linked list", "Stack", "Plain array with no index"], 0, "Balanced search trees keep their height logarithmic through rotations or rebalancing.", "hard"]
		],
		"heaps": [
			["Which element is at the root of a min-heap?", ["Largest", "Smallest", "Median", "Most recently inserted"], 1, "Every parent is no greater than its children, so the minimum is at the root.", "easy"],
			["A binary heap is structurally which kind of binary tree?", ["Complete binary tree", "Skewed tree", "Full tree only", "Binary search tree"], 0, "A heap is complete: all levels are full except possibly the last, filled from left to right.", "easy"],
			["What is the time complexity of reading the root of a binary heap?", ["O(1)", "O(log n)", "O(n)", "O(n log n)"], 0, "The root directly stores the minimum or maximum element.", "medium"],
			["After inserting into a max-heap, which operation restores heap order?", ["Sift up", "Inorder traversal", "Partition", "Topological sort"], 0, "The inserted value is compared with its parent and moved upward while necessary.", "medium"],
			["What is the time complexity of removing the root from a binary heap?", ["O(1)", "O(log n)", "O(n)", "O(n²)"], 1, "The last element replaces the root and is sifted down along a logarithmic-height tree.", "hard"],
			["Why is bottom-up heap construction O(n) rather than O(n log n)?", ["Most nodes are close to leaves and move only a short distance", "Every node is inserted with binary search", "The tree has constant height", "No comparisons are performed"], 0, "The number of nodes decreases geometrically as the possible sift-down height increases.", "hard"],
			["Which data structure is commonly used to implement a priority queue?", ["Binary heap", "Stack only", "Linked list with no ordering", "Trie"], 0, "A heap efficiently exposes the highest- or lowest-priority item.", "easy"],
			["In a zero-indexed array representation of a binary heap, what is the left child index of i?", ["2i", "2i + 1", "2i + 2", "i - 1"], 1, "For zero-based indexing, the left child is at 2i + 1 and the right at 2i + 2.", "easy"],
			["Which operation is efficient in a standard binary heap?", ["Find the minimum in a min-heap", "Find arbitrary element by value", "Print all values sorted without removal", "Search any key in O(1)"], 0, "The min-heap property places the minimum at the root.", "medium"],
			["Which algorithm can use a min-heap to repeatedly select the next closest unprocessed vertex?", ["Dijkstra", "Merge sort", "KMP", "Kruskal only"], 0, "Dijkstra’s common implementation uses a priority queue keyed by tentative distance.", "medium"],
			["What is the time complexity of extracting all n elements from a binary heap one by one?", ["O(n)", "O(log n)", "O(n log n)", "O(n² log n)"], 2, "Each extraction costs O(log n), repeated n times.", "hard"],
			["Can a binary heap efficiently support searching for an arbitrary value?", ["Yes, always O(1)", "Yes, always O(log n)", "Not generally; worst case is O(n)", "No search is possible"], 2, "Heap order only constrains parent-child relationships and does not globally sort siblings or subtrees.", "hard"]
		],
		"graphs": [
			["What does the degree of a vertex in an undirected graph count?", ["Number of incident edges", "Number of connected components", "Number of paths only", "Number of vertices squared"], 0, "The degree is the number of edges incident to that vertex, with a loop counted twice.", "easy"],
			["Which algorithm explores a graph using a queue?", ["DFS", "BFS", "Kruskal", "Bellman-Ford"], 1, "Breadth-first search uses a FIFO queue to explore vertices by distance in edges.", "easy"],
			["What does a connected component represent in an undirected graph?", ["A maximal set of mutually reachable vertices", "A single edge", "A vertex with degree zero only", "A directed cycle"], 0, "Every pair of vertices in a component has a path between them, and the set is maximal.", "medium"],
			["Which algorithm finds a minimum spanning tree using sorted edges and a disjoint-set structure?", ["Kruskal", "Dijkstra", "Floyd-Warshall", "KMP"], 0, "Kruskal processes edges in increasing weight and joins components when no cycle is formed.", "medium"],
			["What is the time complexity of BFS with adjacency lists?", ["O(V + E)", "O(V²) in all representations", "O(E log V)", "O(log V)"], 0, "Each vertex is enqueued once and each adjacency list is scanned once.", "hard"],
			["Which algorithm can find shortest paths between all pairs of vertices?", ["Floyd-Warshall", "Prim", "Kruskal", "DFS only"], 0, "Floyd-Warshall uses dynamic programming over intermediate vertices to compute all-pairs distances.", "hard"],
			["What is a graph with no edges called?", ["Complete graph", "Null graph", "Tree", "DAG"], 1, "A null graph has vertices but no edges.", "easy"],
			["In a directed graph, what does an edge u → v indicate?", ["A connection from u to v", "An undirected connection in both directions", "A self-loop at every node", "A weighted edge only"], 0, "The arrow gives the direction from the source vertex u to destination v.", "easy"],
			["Which graph representation uses a V × V table?", ["Adjacency matrix", "Adjacency list", "Edge list only", "Parent array"], 0, "An adjacency matrix records whether an edge exists between each pair of vertices.", "medium"],
			["What is the space complexity of an adjacency matrix for V vertices?", ["O(V)", "O(E)", "O(V²)", "O(V + E)"], 2, "It allocates one cell for every ordered pair of vertices.", "medium"],
			["A topological ordering exists only for which kind of directed graph?", ["Directed acyclic graph", "Undirected cyclic graph", "Complete graph", "Any graph"], 0, "A directed cycle makes it impossible to place every source before its destination.", "hard"],
			["Which algorithm is suitable for shortest paths in a graph with negative edge weights, provided there is no negative cycle?", ["Bellman-Ford", "Dijkstra in all cases", "Prim", "BFS in all cases"], 0, "Bellman-Ford relaxes edges repeatedly and can handle negative weights.", "hard"]
		],
		"greedy": [
			["What is the defining choice pattern of a greedy algorithm?", ["Choose a locally best option at each step", "Enumerate every possible solution", "Always choose randomly", "Use recursion only"], 0, "A greedy method commits to a locally optimal choice without revisiting earlier decisions.", "easy"],
			["Which problem is commonly solved optimally by choosing activities in earliest-finish-time order?", ["Activity selection", "0/1 knapsack in all cases", "N-Queens", "Longest common subsequence"], 0, "Finishing the next selected activity as early as possible leaves maximum room for later activities.", "easy"],
			["Which algorithm uses a greedy strategy to build a minimum spanning tree by growing one tree?", ["Prim", "Floyd-Warshall", "KMP", "Bellman-Ford"], 0, "Prim repeatedly adds the lightest edge connecting the current tree to a new vertex.", "medium"],
			["For fractional knapsack, items are typically selected in descending order of:", ["Value-to-weight ratio", "Weight only", "Input position", "Value plus weight"], 0, "Taking the highest value per unit weight first is optimal when fractions are allowed.", "medium"],
			["Why does the standard greedy strategy fail for some 0/1 knapsack instances?", ["An item cannot be partially selected, so local ratios may block a better combination", "The problem has no weights", "All values are negative", "Greedy algorithms cannot sort"], 0, "Indivisible items can make a locally attractive choice prevent the globally best combination.", "hard"],
			["Which proof technique is often used to establish correctness of a greedy algorithm?", ["Exchange argument", "Only induction on array length", "Random simulation only", "Hashing"], 0, "An exchange argument shows an optimal solution can be transformed to include the greedy choice without worsening it.", "hard"],
			["Which statement best describes an optimal substructure property?", ["An optimal solution contains optimal solutions to relevant subproblems", "Every local choice is optimal", "The input is already sorted", "The problem has no constraints"], 0, "This property allows a larger optimal solution to be built from optimal smaller solutions.", "easy"],
			["Which problem is classically solved by Kruskal’s greedy algorithm?", ["Minimum spanning tree", "Longest common subsequence", "Matrix-chain multiplication", "All-pairs shortest paths"], 0, "Kruskal adds the lightest safe edge until all vertices are connected.", "easy"],
			["In Huffman coding, which two nodes are combined repeatedly?", ["Two nodes with the smallest frequencies", "Two nodes with the largest frequencies", "The root and a leaf", "Two random nodes"], 0, "Combining the two least frequent nodes greedily produces an optimal prefix code.", "medium"],
			["Which property says a locally optimal choice can be part of some globally optimal solution?", ["Greedy-choice property", "Circular-wait property", "Hash property", "Page locality"], 0, "This property is central to proving that a greedy choice is safe.", "medium"],
			["Which shortest-path algorithm uses a greedy selection of the unsettled vertex with minimum tentative distance and assumes nonnegative edge weights?", ["Dijkstra", "Bellman-Ford", "Floyd-Warshall", "Warshall only"], 0, "Dijkstra finalizes the closest unsettled vertex; nonnegative weights are essential to this choice.", "hard"],
			["Why is a greedy solution not automatically correct just because each step seems best?", ["Local optimality does not always imply global optimality", "Greedy methods cannot handle numbers", "Greedy methods always run exponentially", "Greedy methods require a database"], 0, "A proof is needed to show the sequence of local choices leads to a global optimum.", "hard"]
		],
		"dynamic-programming": [
			["What is the main purpose of dynamic programming?", ["Reuse solutions to overlapping subproblems", "Sort data in place", "Traverse only trees", "Avoid storing any intermediate result"], 0, "Dynamic programming stores solved subproblems so they are not recomputed.", "easy"],
			["Which term describes solving subproblems recursively and caching their results?", ["Memoization", "Tabulation", "Partitioning", "Backtracking only"], 0, "Memoization is a top-down approach that caches results of recursive states.", "easy"],
			["What does tabulation usually mean in dynamic programming?", ["Build a table from smaller states toward the final state", "Cache only function arguments", "Randomly sample states", "Use a stack without recurrence"], 0, "Tabulation is a bottom-up method that fills a table in dependency order.", "medium"],
			["Which two properties commonly indicate a problem may be suited to dynamic programming?", ["Overlapping subproblems and optimal substructure", "Sorted input and unique values", "Acyclic graph and no weights only", "Constant input size"], 0, "Repeated subproblems and optimal substructure allow reuse of smaller optimal results.", "medium"],
			["What is the time complexity of the classic bottom-up 0/1 knapsack DP with n items and capacity W?", ["O(nW)", "O(2ⁿ)", "O(n log W)", "O(W²)"], 0, "The standard table has n item stages and W capacity states.", "hard"],
			["Why can the space of Fibonacci DP be reduced to O(1)?", ["Each state depends only on the previous two values", "All values are identical", "The recurrence has no base cases", "Memoization uses no variables"], 0, "Only the last two Fibonacci values are needed to compute the next one.", "hard"],
			["Which recurrence defines the Fibonacci sequence after the base cases?", ["F(n)=F(n-1)+F(n-2)", "F(n)=n×F(n-1)", "F(n)=F(n/2)", "F(n)=F(n-1)-1"], 0, "Each Fibonacci number is the sum of the two preceding numbers.", "easy"],
			["What is an advantage of memoization over a plain recursive solution?", ["Repeated states are computed once", "It always uses less stack space", "It removes the need for a recurrence", "It guarantees O(1) time"], 0, "The cache prevents repeated evaluation of the same state.", "easy"],
			["Which DP problem asks for the longest sequence common to two input sequences while preserving order?", ["Longest Common Subsequence", "Binary search", "Activity selection", "Minimum spanning tree"], 0, "LCS compares prefixes of both sequences and uses a two-dimensional state table.", "medium"],
			["In a DP state definition, what should the state represent?", ["The information needed to describe a subproblem fully", "The final answer only in every case", "A random variable", "The source-code line number"], 0, "A clear state captures the subproblem parameters needed to compute transitions.", "medium"],
			["What is the standard time complexity of the classic LCS DP for strings of lengths m and n?", ["O(m+n)", "O(mn)", "O(2ᵐ)", "O(log mn)"], 1, "The algorithm fills a table with (m+1)(n+1) states, each in constant time.", "hard"],
			["Why can a DP solution sometimes be optimized from O(nW) space to O(W) for knapsack?", ["The current item row depends only on the previous row", "All item weights are equal", "The answer is always zero", "The table is symmetric"], 0, "A one-dimensional array can retain the needed previous states, with iteration direction chosen carefully.", "hard"]
		],
		"tries": [
			["What does a trie store efficiently?", ["Strings and their prefixes", "Only floating-point values", "Disk sectors", "CPU scheduling queues"], 0, "A trie shares common prefixes among stored strings.", "easy"],
			["What does each edge in a character trie commonly represent?", ["A character", "A complete sentence", "A sorting comparison", "A memory address"], 0, "Following an edge corresponds to consuming one character of the key.", "easy"],
			["What is the typical lookup complexity for a word of length L in a trie?", ["O(L)", "O(log n) always", "O(n²)", "O(1) regardless of length"], 0, "Lookup follows one edge for each character, so it depends mainly on key length.", "medium"],
			["How can a trie distinguish a stored word from a prefix of a longer word?", ["Use an end-of-word marker", "Store words only at the root", "Sort all child pointers", "Use a queue length"], 0, "A terminal marker indicates that the path itself represents a complete key.", "medium"],
			["What is the space trade-off of a trie with a large fixed alphabet?", ["It may use many child slots that remain empty", "It cannot store prefixes", "It always uses less space than a hash table", "It requires sorted input"], 0, "An array of child pointers per node can waste space when only a few characters are present.", "hard"],
			["Which operation is particularly efficient in a trie compared with scanning all stored words?", ["Find all words with a given prefix", "Find the median word by length", "Sort arbitrary numeric values", "Compute a graph MST"], 0, "Once the prefix node is reached, its descendant paths represent matching words.", "hard"],
			["Which node usually represents the starting point of a trie?", ["Root", "Leaf with largest key", "Last inserted node", "Parent of root"], 0, "All stored strings begin from the root path.", "easy"],
			["Can two words in a trie share the same prefix path?", ["Yes", "No, every word needs a separate root", "Only if they have equal length", "Only for numeric strings"], 0, "Shared prefixes are represented by common nodes and edges.", "easy"],
			["What does a trie node’s terminal flag indicate?", ["A complete key ends at this node", "The node has no children", "The node is the root", "The path is invalid"], 0, "A terminal flag marks the end of a stored word even if the node has children.", "medium"],
			["Which application can benefit from a trie?", ["Autocomplete suggestions", "CPU burst prediction only", "Disk head movement", "Sorting a linked list"], 0, "Autocomplete can locate a prefix node and enumerate words below it.", "medium"],
			["If a trie stores N words with maximum length L, what is an upper bound on the number of nodes?", ["O(NL)", "O(log N)", "O(1)", "O(N²L)"], 0, "In the worst case, each word contributes up to L new character nodes.", "hard"],
			["Why can a compressed trie reduce memory use?", ["It combines chains of single-child nodes into multi-character edges", "It duplicates every prefix", "It stores each word in a separate matrix", "It removes terminal markers"], 0, "Path compression reduces the number of nodes along long non-branching paths.", "hard"]
		],
		"bit-manipulation": [
			["What is the result of 1 << 3 in binary arithmetic?", ["3", "4", "8", "16"], 2, "Left shifting 1 by three positions gives 1000₂, which is 8.", "easy"],
			["Which bitwise operator sets a bit to 1 when either input bit is 1?", ["AND (&)", "OR (|)", "XOR (^)", "NOT (~)"], 1, "Bitwise OR produces 1 if at least one corresponding input bit is 1.", "easy"],
			["How can you test whether the least significant bit of an integer n is set?", ["n & 1", "n | 1", "n ^ 1", "n >> 1"], 0, "AND with 1 isolates the least significant bit.", "medium"],
			["What does x & (x - 1) do for a positive integer x?", ["Clears the lowest set bit", "Sets every bit", "Shifts x left", "Reverses all bits"], 0, "Subtracting one flips the lowest set bit and lower trailing zeros; AND removes that set bit.", "medium"],
			["How can you check whether a positive integer is a power of two using bit operations?", ["(n & (n-1)) == 0", "(n | (n-1)) == 0", "n ^ 2 == 0", "n >> 1 == 0"], 0, "A positive power of two has exactly one set bit, which x & (x-1) clears.", "hard"],
			["Why does XOR of a value with itself equal zero?", ["Each bit XORed with itself is 0", "XOR always returns its left operand", "It removes only the sign bit", "It performs division by two"], 0, "For each bit, equal inputs produce 0 under XOR.", "hard"],
			["What is the decimal value of binary 1010?", ["8", "9", "10", "12"], 2, "1010₂ equals 8 + 2 = 10.", "easy"],
			["Which operator flips every bit of an integer?", ["AND", "OR", "XOR", "Bitwise NOT"], 3, "Bitwise NOT inverts each bit in the integer representation.", "easy"],
			["What does n >> 1 commonly do for a non-negative integer n?", ["Multiply by two", "Divide by two, discarding the remainder", "Set the lowest bit", "Clear all bits"], 1, "A right shift by one moves each bit one position right, equivalent to floor division by two for non-negative values.", "medium"],
			["How can XOR help find the one element that appears once when all other values appear exactly twice?", ["XOR all elements", "Add all elements", "Sort and reverse only", "Use bitwise OR of all elements"], 0, "Pairs cancel because a ^ a = 0, leaving the unpaired value.", "medium"],
			["What is the result of checking x & (1 << k)?", ["Whether bit k is set", "Whether x is negative in every representation", "The number of set bits", "The highest set bit index"], 0, "The mask has only bit k set, so AND tests that position.", "hard"],
			["Why should bit shifts on signed integers be handled carefully across languages?", ["Signed-shift behavior and overflow rules can be language-dependent", "Shifts always convert values to strings", "They always preserve every mathematical value", "They are equivalent to sorting"], 0, "Languages differ in their rules for shifting negative signed values and for shifts beyond the type width.", "hard"]
		]
	},
	"dbms": {
		"dbms-fundamentals": [
			["Which task is a DBMS responsible for in a multi-user environment?", ["Store, organize and manage data", "Compile source code", "Schedule CPU instructions", "Render web pages"], 0, "A DBMS provides controlled storage, retrieval, update and administration of data.", "easy"],
			["Which language is commonly used to query relational databases?", ["SQL", "HTML", "CSS", "Assembly only"], 0, "SQL is the standard language family for defining and manipulating relational data.", "easy"],
			["What is data redundancy?", ["Unnecessary duplication of the same data", "Data encryption", "A database backup only", "A query execution plan"], 0, "Redundant copies can waste storage and create inconsistent updates.", "medium"],
			["Which DBMS component is responsible for managing concurrent transactions?", ["Transaction manager", "CSS engine", "Compiler linker", "Browser renderer"], 0, "The transaction manager coordinates transaction execution and concurrency behavior.", "medium"],
			["What is the purpose of a database schema?", ["Describe the logical structure of database objects", "Store only current query results", "Encrypt every row", "Replace the operating system"], 0, "A schema defines tables, columns, constraints, relationships and other database objects.", "hard"],
			["Which property allows a DBMS to restore committed data after a system crash?", ["Durability", "Atomicity only", "Normalization", "Referential integrity"], 0, "Durability ensures committed changes survive failures, typically using persistent logs or storage.", "hard"],
			["What is a database?", ["An organized collection of related data", "A programming language", "A CPU register set", "A network cable"], 0, "A database stores related information so it can be accessed and managed systematically.", "easy"],
			["Which type of DBMS organizes data primarily into tables with rows and columns?", ["Relational DBMS", "Hierarchical file browser", "Image editor", "Compiler"], 0, "Relational systems represent data using relations, commonly presented as tables.", "easy"],
			["What is metadata in a database?", ["Data describing the structure or properties of other data", "A duplicate of every row", "Only user passwords", "A query result with no columns"], 0, "Metadata includes definitions such as table names, column types and constraints.", "medium"],
			["Which feature helps enforce valid values and relationships in a database?", ["Constraints", "Screen resolution", "CPU cache", "Browser cookies"], 0, "Constraints restrict stored values and relationships to maintain data integrity.", "medium"],
			["What is logical data independence?", ["Changing the conceptual schema without requiring changes to external views or applications", "Changing disks without backups", "Changing SQL keywords", "Removing all indexes"], 0, "Logical data independence separates user views and applications from changes to the conceptual schema.", "hard"],
			["Which architecture separates user applications from the database server through an application or middle tier?", ["Three-tier architecture", "Single-register architecture", "Flat-file-only architecture", "Peerless architecture"], 0, "The presentation, application logic and data layers are separated into distinct tiers.", "hard"]
		],
		"er-model": [
			["In an ER diagram, what does a rectangle usually represent?", ["Entity", "Relationship", "Attribute", "Participation constraint"], 0, "Entities are commonly drawn as rectangles in traditional ER notation.", "easy"],
			["What does an oval represent in a traditional ER diagram?", ["Attribute", "Entity", "Relationship", "Weak entity"], 0, "Attributes are conventionally represented by ovals.", "easy"],
			["What does a relationship in an ER model describe?", ["Association among entity sets", "A data type only", "A database index", "A transaction log"], 0, "Relationships capture how entity instances are associated.", "medium"],
			["What does a 1:N cardinality indicate?", ["One entity can relate to many entities on the other side", "Both sides must have exactly one", "Every entity is unrelated", "Only one row exists in the database"], 0, "One instance on one side may be associated with multiple instances on the N side.", "medium"],
			["How is a weak entity typically identified?", ["Using its partial key together with the owner entity key", "Using an unrelated attribute only", "Using a random row number only", "Using a view name"], 0, "A weak entity depends on an identifying owner relationship and its own discriminator or partial key.", "hard"],
			["What does total participation mean for an entity set in a relationship?", ["Every entity instance must participate in at least one relationship instance", "No entity can participate", "Only one entity may participate", "Participation is always optional"], 0, "Total participation requires every entity in the set to be involved in that relationship.", "hard"],
			["What does a diamond represent in traditional ER notation?", ["Relationship", "Attribute", "Entity", "Primary key"], 0, "Relationships are commonly drawn as diamonds.", "easy"],
			["Which attribute can be divided into smaller meaningful components?", ["Composite attribute", "Derived attribute only", "Multivalued attribute only", "Keyless attribute"], 0, "For example, an address may be divided into street, city and postal code.", "easy"],
			["What is a multivalued attribute?", ["An attribute that can have multiple values for one entity", "An attribute calculated from another", "An attribute that must be unique", "An attribute with no domain"], 0, "A person may have several phone numbers, so the attribute can hold multiple values.", "medium"],
			["What is a derived attribute?", ["An attribute computed from other stored attributes", "An attribute that is always a primary key", "An attribute with many values", "An attribute that cannot be displayed"], 0, "Age can be derived from date of birth rather than stored as an independent value.", "medium"],
			["What is the purpose of an identifying relationship for a weak entity?", ["Connect it to the owner entity whose key helps identify it", "Sort all entity instances", "Create a database backup", "Remove the partial key"], 0, "The weak entity’s identity depends on the owner entity through the identifying relationship.", "hard"],
			["In an ER model, what does a recursive relationship mean?", ["An entity set participates in a relationship with itself", "A relationship has no attributes", "An entity has no key", "The schema contains a loop in SQL text"], 0, "For example, an employee may supervise another employee from the same entity set.", "hard"]
		],
		"keys-constraints": [
			["Which key uniquely identifies each row and cannot contain NULL?", ["Primary key", "Foreign key", "Non-key attribute", "Partial dependency"], 0, "A primary key must be unique and non-null.", "easy"],
			["What does a foreign key reference?", ["A candidate or primary key in another or the same table", "Any text file", "A database username", "A query alias only"], 0, "A foreign key enforces a relationship to a key in a referenced relation.", "easy"],
			["What is a candidate key?", ["A minimal set of attributes that uniquely identifies a row", "Any set of columns including duplicates", "A foreign key with NULL values", "A column used only for sorting"], 0, "It is unique and minimal: removing an attribute would lose uniqueness.", "medium"],
			["Which constraint ensures values in a column satisfy a specified condition?", ["CHECK", "DEFAULT", "INDEX", "VIEW"], 0, "A CHECK constraint validates values against a Boolean condition.", "medium"],
			["A relation has candidate keys {A} and {B,C}. If A is selected as the primary key, what are B and C together?", ["An alternate candidate key", "A foreign key automatically", "A partial dependency", "A check constraint"], 0, "A candidate key not selected as the primary key is an alternate key.", "hard"],
			["What does entity integrity require?", ["Primary-key attributes must not be NULL", "Every column must be unique", "Every table must have two foreign keys", "All values must be numeric"], 0, "A row must be identifiable, so primary-key values cannot be NULL.", "hard"],
			["Which constraint prevents duplicate values in a column or column combination?", ["UNIQUE", "NOT NULL", "DEFAULT", "CHECK only"], 0, "UNIQUE requires values in the constrained key to be distinct.", "easy"],
			["What does NOT NULL enforce?", ["A column must contain a non-NULL value", "A column must be unique", "A column must be a foreign key", "A table must have no rows"], 0, "The constraint rejects NULL values for that column.", "easy"],
			["Can a foreign-key column contain NULL if the schema permits it?", ["Yes", "No, never", "Only when it is also a primary key", "Only in a view"], 0, "A nullable foreign key can represent an absent or not-yet-assigned relationship.", "medium"],
			["What is a composite key?", ["A key made from more than one attribute", "A key that is always a foreign key", "A key that allows duplicates", "A key generated only by SQL"], 0, "Multiple attributes together provide uniqueness when no single attribute is sufficient.", "medium"],
			["What is the purpose of ON DELETE CASCADE on a foreign key?", ["Automatically delete dependent rows when the referenced row is deleted", "Prevent all deletes in the database", "Set every value to zero", "Create a new primary key"], 0, "The referential action propagates deletion to rows referencing the deleted parent row.", "hard"],
			["Which statement about a superkey is correct?", ["It uniquely identifies rows but may contain unnecessary attributes", "It must be minimal", "It can never contain multiple attributes", "It is always a foreign key"], 0, "A candidate key is a minimal superkey; a superkey may include extra attributes.", "hard"]
		],
		"relational-model": [
			["In the relational model, a relation is mathematically represented as a set of what?", ["Relation", "Tuple", "Domain", "Attribute"], 0, "A relation is represented as a table of tuples.", "easy"],
			["What is a row in a relational table called?", ["Tuple", "Attribute", "Domain", "Schema"], 0, "A tuple is one record or row in a relation.", "easy"],
			["What is a column in a relation called?", ["Attribute", "Tuple", "Instance", "Transaction"], 0, "An attribute describes one property represented by a column.", "medium"],
			["What does a domain specify?", ["The set of permitted values for an attribute", "The number of tables in a database", "The order of rows", "The storage engine"], 0, "An attribute’s domain defines its valid value set or data type constraints.", "medium"],
			["Which relational algebra operation selects rows satisfying a predicate?", ["Selection (σ)", "Projection (π)", "Union (∪)", "Rename (ρ)"], 0, "Selection filters tuples according to a condition.", "hard"],
			["Which relational algebra operation chooses specified columns?", ["Projection (π)", "Selection (σ)", "Difference (−)", "Join only"], 0, "Projection returns a relation containing selected attributes.", "hard"],
			["Does the relational model assign an inherent order to rows?", ["No", "Yes, insertion order is guaranteed", "Yes, primary-key order is guaranteed", "Only if there are two columns"], 0, "Relations are sets in the formal model, so row order is not guaranteed without ORDER BY.", "easy"],
			["What is the degree of a relation?", ["Number of attributes", "Number of tuples", "Number of keys", "Number of indexes"], 0, "Degree is the number of columns or attributes in the relation.", "easy"],
			["What is the cardinality of a relation?", ["Number of tuples", "Number of attributes", "Number of foreign keys", "Number of schemas"], 0, "Cardinality is the number of rows in the relation.", "medium"],
			["Which relational algebra operation combines tuples from two relations based on a condition?", ["Join", "Projection", "Rename", "Division only"], 0, "A join combines related tuples from two relations.", "medium"],
			["What is the result of a union operation in relational algebra?", ["Tuples present in either compatible relation, without duplicates", "Only tuples common to both", "Only tuples from the first relation", "A Cartesian product"], 0, "Union combines tuples from union-compatible relations using set semantics.", "hard"],
			["What is required for two relations to be union-compatible?", ["Same number of attributes with corresponding compatible domains", "Same number of rows", "Identical primary-key values", "Same table name"], 0, "Their schemas must align in degree and corresponding attribute domains.", "hard"]
		],
		"sql-queries": [
			["Which SQL statement retrieves data from a table?", ["SELECT", "INSERT", "UPDATE", "DROP"], 0, "SELECT queries rows and columns from one or more tables.", "easy"],
			["Which SQL keyword restricts results to rows that satisfy a condition?", ["WHERE", "HAVING", "ORDER BY", "GROUP BY"], 0, "WHERE applies conditions to rows before aggregation.", "easy"],
			["Which SQL keyword removes duplicate rows from a SELECT result?", ["DISTINCT", "UNIQUE KEY", "ONLY", "DEDUP"], 0, "DISTINCT returns unique result rows for the selected expressions.", "medium"],
			["Which clause groups rows that share values in selected columns?", ["GROUP BY", "ORDER BY", "WHERE", "LIMIT"], 0, "GROUP BY forms groups for aggregate calculations.", "medium"],
			["Which SQL clause is used to filter groups after aggregation?", ["HAVING", "WHERE", "FROM", "DISTINCT"], 0, "HAVING applies conditions to grouped results, often using aggregate functions.", "hard"],
			["What does COUNT(*) return?", ["Number of rows in the result group or table", "Number of non-NULL values in one specified column only", "Sum of numeric values", "Largest value"], 0, "COUNT(*) counts rows regardless of NULL values in individual columns.", "hard"],
			["Which command adds a new row to a table?", ["INSERT", "UPDATE", "ALTER", "GRANT"], 0, "INSERT adds one or more records to a table.", "easy"],
			["Which command changes existing row values?", ["UPDATE", "INSERT", "CREATE", "DROP"], 0, "UPDATE modifies column values in rows selected by its WHERE condition.", "easy"],
			["What is the purpose of ORDER BY?", ["Sort query results", "Filter rows before grouping", "Create a table", "Join two schemas"], 0, "ORDER BY arranges result rows by one or more expressions.", "medium"],
			["What is the default sort direction when ORDER BY does not specify ASC or DESC in standard SQL?", ["Ascending", "Descending", "Random", "Insertion order"], 0, "Ascending order is the default when no direction is specified.", "medium"],
			["What is the logical role of a subquery in a WHERE clause?", ["Provide a value or set used to filter outer-query rows", "Create a permanent table automatically", "Commit a transaction", "Define a database user"], 0, "A subquery can return a scalar, list or relation used by the outer predicate.", "hard"],
			["Why should UPDATE and DELETE statements often include a WHERE clause?", ["To limit which rows are affected", "To enable sorting", "To create an index", "To make the command read-only"], 0, "Without WHERE, these statements generally affect every row in the target table.", "hard"]
		],
		"joins-subqueries": [
			["What happens to a left-table row with no matching right-table row in an INNER JOIN?", ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "CROSS JOIN"], 0, "An inner join keeps rows satisfying the join condition on both sides.", "easy"],
			["Which join preserves every row from the left table even when no right-side match exists?", ["LEFT JOIN", "INNER JOIN", "CROSS JOIN", "NATURAL JOIN only"], 0, "Unmatched right-side columns are returned as NULL.", "easy"],
			["What does a CROSS JOIN produce?", ["Cartesian product of the two inputs", "Only matching keys", "Only unmatched left rows", "A grouped aggregate"], 0, "Each row from one input is paired with every row from the other input.", "medium"],
			["What is a self join?", ["A table joined with itself", "A table joined without a condition", "A join that returns no rows", "A join that deletes duplicates"], 0, "Aliases let the same table be treated as two logical inputs.", "medium"],
			["What is the key difference between EXISTS and IN in many correlated query patterns?", ["EXISTS tests whether a subquery returns any row", "IN always modifies data", "EXISTS can only compare numbers", "IN commits transactions"], 0, "EXISTS is a Boolean existence test and can be correlated with the current outer row.", "hard"],
			["What can happen when a join condition is omitted unintentionally?", ["A Cartesian product may be produced", "The query always returns zero rows", "The database drops both tables", "The transaction is rolled back automatically"], 0, "Without a matching predicate, each row may pair with every row from the other input.", "hard"],
			["Which join returns all rows from the right table and matching rows from the left?", ["RIGHT JOIN", "INNER JOIN", "LEFT JOIN", "CROSS JOIN"], 0, "A right join preserves the right input and fills missing left-side columns with NULL.", "easy"],
			["What is the purpose of table aliases in a join?", ["Give tables shorter or distinct names in the query", "Create permanent new tables", "Change stored column values", "Add a primary key"], 0, "Aliases make references clearer, especially in self joins.", "easy"],
			["Which join type can be used to find rows in the left table with no matching row in the right table?", ["LEFT JOIN followed by a NULL check", "CROSS JOIN only", "INNER JOIN only", "FULL JOIN without filtering"], 0, "A left join retains unmatched left rows, which can be selected by checking a right-side key for NULL.", "medium"],
			["What does a correlated subquery reference?", ["A column from the outer query", "Only a constant literal", "A different database server always", "A temporary file"], 0, "A correlated subquery depends on values from the current outer-query row.", "medium"],
			["If table A has 4 rows and table B has 3 rows, how many rows can A CROSS JOIN B produce?", ["7", "12", "4", "3"], 1, "A Cartesian product has 4 × 3 = 12 row combinations.", "hard"],
			["Which operator is commonly used with a subquery to test whether a value matches any value in a returned set?", ["IN", "BETWEEN only", "LIKE only", "IS NULL only"], 0, "IN checks whether an expression equals one of the values returned by the subquery.", "hard"]
		],
		"normalization": [
			["What is the main goal of database normalization?", ["Reduce redundancy and update anomalies", "Increase duplicate data", "Remove all keys", "Avoid using tables"], 0, "Normalization structures relations to reduce unnecessary duplication and anomalies.", "easy"],
			["Which normal form requires atomic attribute values and no repeating groups in the basic relational model?", ["1NF", "2NF", "3NF", "BCNF"], 0, "First Normal Form requires each attribute value to be atomic in the relation.", "easy"],
			["Which normal form removes partial dependency of non-prime attributes on a candidate key?", ["1NF", "2NF", "3NF", "4NF"], 1, "Second Normal Form eliminates partial dependencies on a proper subset of a candidate key.", "medium"],
			["What is a functional dependency X → Y?", ["X uniquely determines Y", "Y must be a primary key", "X and Y are always independent", "X is a foreign key to Y"], 0, "For any two rows agreeing on X, they must also agree on Y.", "medium"],
			["A relation is in 3NF if for every non-trivial FD X → A, which condition is sufficient?", ["X is a superkey or A is prime", "X is always a foreign key", "A must be NULL", "X has exactly one attribute"], 0, "3NF permits a non-superkey determinant when the dependent attribute is prime.", "hard"],
			["What additional condition does BCNF impose compared with 3NF?", ["Every determinant of a non-trivial FD must be a superkey", "Every table must have one column", "All attributes must be prime", "Every relation must be denormalized"], 0, "BCNF requires every non-trivial functional dependency’s left side to be a superkey.", "hard"],
			["Which anomaly occurs when the same fact must be changed in multiple rows?", ["Update anomaly", "Insertion anomaly only", "Deletion anomaly only", "Sorting anomaly"], 0, "Duplicated facts can become inconsistent if only some copies are updated.", "easy"],
			["What is a prime attribute?", ["An attribute that belongs to at least one candidate key", "An attribute that is always numeric", "An attribute that cannot be NULL", "An attribute with no dependencies"], 0, "Prime attributes participate in at least one candidate key.", "easy"],
			["What does lossless decomposition guarantee?", ["Joining decomposed relations recreates exactly the original relation", "The number of rows always doubles", "All dependencies are automatically preserved", "No keys are required"], 0, "A lossless decomposition avoids spurious tuples when relations are joined back.", "medium"],
			["What does dependency preservation mean after decomposition?", ["Functional dependencies can be enforced without joining the decomposed relations", "Every table has the same primary key", "All attributes are duplicated", "The original relation cannot be reconstructed"], 0, "The projected dependencies across decomposed relations are sufficient to enforce the original dependencies.", "medium"],
			["If a relation has a single-attribute candidate key, can it have a partial dependency on a proper subset of that key?", ["No", "Yes, always", "Only in BCNF", "Only if it has a foreign key"], 0, "A single attribute has no non-empty proper subset that could determine another attribute.", "hard"],
			["Why might a decomposition into BCNF fail to preserve all functional dependencies?", ["BCNF decomposition can lose dependency preservation", "BCNF always duplicates every row", "BCNF removes all candidate keys", "BCNF forbids joins"], 0, "A lossless BCNF decomposition is possible that does not preserve every original dependency locally.", "hard"]
		],
		"transactions": [
			["What is a transaction in a DBMS?", ["A logical unit of database work", "A database column", "A type of index", "A user interface component"], 0, "A transaction groups operations that should be treated as one unit.", "easy"],
			["Which SQL command makes a transaction’s changes permanent?", ["COMMIT", "ROLLBACK", "SAVEPOINT", "SELECT"], 0, "COMMIT successfully ends the transaction and makes its changes durable.", "easy"],
			["Which command undoes uncommitted changes in the current transaction?", ["ROLLBACK", "COMMIT", "GRANT", "CREATE"], 0, "ROLLBACK aborts the transaction and reverses its uncommitted effects.", "medium"],
			["What is a savepoint used for?", ["Mark an intermediate point for partial rollback", "Create a new database user", "Sort transaction records", "Replace the primary key"], 0, "A savepoint lets a transaction roll back partway without aborting all prior work.", "medium"],
			["What is a serial schedule?", ["Transactions execute one after another without interleaving their operations", "All operations execute at the same instant", "A schedule with no commits", "A schedule that contains only reads"], 0, "A serial schedule completes one transaction before starting the next.", "hard"],
			["What does serializability guarantee?", ["A concurrent schedule is equivalent to some serial order", "Every transaction runs on one CPU core", "No transaction can fail", "All queries use indexes"], 0, "Serializability is a correctness criterion for concurrent execution.", "hard"],
			["Which command marks the successful end of a transaction?", ["COMMIT", "ROLLBACK", "DELETE", "SAVEPOINT"], 0, "COMMIT confirms the transaction’s changes.", "easy"],
			["What does ROLLBACK do?", ["Undo changes made by the current uncommitted transaction", "Permanently save changes", "Create a table", "Grant permissions"], 0, "It restores the database state to the transaction’s start or a savepoint.", "easy"],
			["Why are transactions useful when transferring money between accounts?", ["They keep related debit and credit operations together", "They automatically increase account balances", "They remove the need for validation", "They prevent all network failures"], 0, "The debit and credit should either both succeed or both be rolled back.", "medium"],
			["What is a transaction schedule?", ["The chronological order of operations from one or more transactions", "A database backup plan only", "A list of table names", "A query optimization index"], 0, "A schedule records how reads, writes, commits and aborts are interleaved.", "medium"],
			["In conflict serializability, what does an edge Ti → Tj in the precedence graph indicate?", ["A conflicting operation of Ti occurs before one of Tj", "Tj always aborts", "Ti and Tj are the same transaction", "The transactions never access common data"], 0, "The edge captures an ordering constraint imposed by conflicting operations on the same item.", "hard"],
			["What does a cycle in a precedence graph imply for conflict serializability?", ["The schedule is not conflict-serializable", "The schedule is always serial", "All transactions are read-only", "The database is corrupted"], 0, "A schedule is conflict-serializable exactly when its precedence graph is acyclic.", "hard"]
		],
		"acid-properties": [
			["What does Atomicity mean in ACID?", ["All transaction operations happen or none do", "Data is always duplicated", "Queries run in alphabetical order", "Every table has a primary key"], 0, "Atomicity makes a transaction an all-or-nothing unit.", "easy"],
			["What does Consistency mean in ACID?", ["A transaction preserves database constraints and valid states", "Every query returns the same rows", "All data is stored twice", "Transactions never wait"], 0, "A successful transaction takes the database from one valid state to another.", "easy"],
			["After COMMIT, which ACID guarantee requires the changes to persist despite a power failure?", ["Durability", "Isolation", "Atomicity", "Consistency"], 0, "Durability means committed results persist despite failures.", "medium"],
			["Which ACID property controls how concurrent transactions interact?", ["Isolation", "Durability", "Atomicity", "Normalization"], 0, "Isolation defines the extent to which concurrent execution is separated.", "medium"],
			["A bank transfer debits one account but crashes before crediting the other. Which ACID property addresses all-or-nothing behavior?", ["Atomicity", "Durability", "Isolation", "Indexing"], 0, "Atomicity requires both related updates to succeed together or be undone.", "hard"],
			["Which mechanism commonly supports durability in a DBMS?", ["Write-ahead logging and recovery", "Random row ordering", "Removing all indexes", "Disabling constraints"], 0, "A log can preserve committed changes for redo after a failure.", "hard"],
			["What does the I in ACID stand for?", ["Isolation", "Integrity", "Indexing", "Iteration"], 0, "Isolation is the third ACID property.", "easy"],
			["What does the D in ACID stand for?", ["Durability", "Dependency", "Deletion", "Distribution"], 0, "Durability ensures committed changes persist.", "easy"],
			["Which property ensures a transaction does not leave the database violating declared constraints?", ["Consistency", "Isolation", "Durability", "Atomicity only"], 0, "Consistency requires every committed transaction to preserve database rules.", "medium"],
			["What is the goal of isolation in concurrent transaction processing?", ["Avoid harmful interference between transactions", "Prevent every transaction from reading data", "Duplicate all data", "Guarantee the shortest execution time"], 0, "Isolation aims to make concurrent transactions behave according to a defined correctness level.", "medium"],
			["A system acknowledges COMMIT and then loses the changes after a power failure. Which ACID guarantee was violated?", ["Durability", "Atomicity", "Isolation", "Consistency"], 0, "Once a commit is acknowledged, its effects must survive subsequent failures.", "hard"],
			["Can a transaction preserve consistency even if it temporarily violates a constraint inside its uncommitted execution, when deferred checking is supported?", ["Yes, if constraints hold at the required check or commit point", "No, never in any DBMS", "Only if there is no primary key", "Only for SELECT statements"], 0, "Some systems support deferred constraint checking, requiring validity at transaction completion.", "hard"]
		],
		"concurrency-control": [
			["Which anomaly can occur when two transactions overwrite the same data without coordination?", ["To coordinate simultaneous transactions and preserve correctness", "To compile SQL", "To create HTML pages", "To compress images"], 0, "It manages concurrent access so transactions do not interfere incorrectly.", "easy"],
			["What is a dirty read?", ["Reading data written by an uncommitted transaction", "Reading the same row twice", "Reading an indexed column", "Reading a NULL value"], 0, "The writer may later roll back, leaving the reader with a value that never committed.", "easy"],
			["What is a lost update?", ["One transaction overwrites another transaction’s update without accounting for it", "A row is deleted by a user", "An index becomes clustered", "A query returns no rows"], 0, "Concurrent writes can cause one update to erase the effect of another.", "medium"],
			["Which lock is generally compatible with other shared locks but conflicts with an exclusive lock?", ["Shared lock", "Exclusive lock", "Write-only lock", "Schema-drop lock"], 0, "Multiple readers can hold shared locks at the same time, while a writer needs exclusive access.", "medium"],
			["What does strict two-phase locking guarantee about exclusive locks?", ["They are held until commit or abort", "They are released before the first write", "They are never acquired", "They are held only for SELECT"], 0, "Strict 2PL holds write locks until the transaction ends, helping prevent cascading aborts.", "hard"],
			["What is a phantom read?", ["A repeated predicate query returns a different set of rows due to another transaction’s insert or delete", "A query reads a stale cache only", "A transaction reads its own write", "A table has no primary key"], 0, "Rows newly satisfying a search condition appear or disappear between executions.", "hard"],
			["What is a non-repeatable read?", ["Reading the same row twice and seeing different committed values", "Reading an uncommitted insert only", "Reading two different tables", "Reading a row with a NULL column"], 0, "Another transaction updates or deletes the row between the two reads.", "easy"],
			["Which schedule allows transactions to execute concurrently?", ["Interleaved schedule", "Only serial schedule", "No-op schedule", "DDL-only schedule"], 0, "Operations from multiple transactions can be interleaved in a concurrent schedule.", "easy"],
			["What is the purpose of a lock manager?", ["Track and grant locks requested by transactions", "Store database passwords in plain text", "Build query strings", "Sort rows"], 0, "The lock manager coordinates lock requests and detects or handles conflicts.", "medium"],
			["Which anomaly occurs when a transaction reads a value that another transaction later rolls back?", ["Dirty read", "Lost update", "Phantom read", "Write skew only"], 0, "The reader observed uncommitted data that is subsequently undone.", "medium"],
			["What does a precedence graph with no cycle indicate for a schedule?", ["Conflict serializability", "A deadlock in every case", "A dirty read must exist", "The schedule is strictly serial only"], 0, "An acyclic precedence graph admits a topological ordering equivalent to a serial schedule.", "hard"],
			["Which isolation level in standard SQL prevents dirty reads but may allow non-repeatable reads?", ["Read Committed", "Read Uncommitted", "Serializable only", "No isolation"], 0, "Read Committed exposes only committed data, but a later read may see another commit.", "hard"]
		],
		"indexing": [
			["Which database structure can help locate matching rows without scanning the entire table?", ["Speed up data retrieval", "Encrypt table rows", "Replace the table schema", "Prevent all duplicate values"], 0, "An index provides an additional access structure to locate rows more efficiently.", "easy"],
			["Which data structure is commonly used for database indexes on disk?", ["B+ tree", "Stack", "Queue", "Call stack"], 0, "B+ trees are balanced and support efficient search and range scans on disk.", "easy"],
			["What is a disadvantage of creating too many indexes?", ["Extra storage and slower writes", "SELECT queries become impossible", "Tables cannot contain NULL", "Primary keys are removed"], 0, "Indexes consume space and must be maintained when rows change.", "medium"],
			["What does a clustered index generally determine?", ["The physical or primary storage order of table rows", "The order of SQL statements", "The database user order", "The order of transaction commits"], 0, "A clustered organization stores rows according to the clustered key or index structure.", "medium"],
			["Why are B+ tree leaf nodes often linked to each other?", ["To support efficient sequential and range scans", "To prevent all updates", "To store SQL syntax", "To avoid root nodes"], 0, "Leaf links allow traversal through neighboring key ranges without returning to the root for every key.", "hard"],
			["What is a composite index on columns (A, B) generally most useful for?", ["Queries filtering by A or by the leading prefix A, B", "Queries filtering only by B in every case", "Queries with no conditions", "Only DELETE statements"], 0, "The leftmost-prefix property makes the leading indexed column especially important.", "hard"],
			["Which query operation can an index often speed up?", ["Searching rows by indexed key", "Changing the database name", "Compiling a stored procedure only", "Rendering a chart"], 0, "An index can help locate matching rows without scanning the entire table.", "easy"],
			["What is a unique index designed to enforce?", ["No duplicate indexed key values", "No NULL values in every column", "A fixed row order for all queries", "A maximum table size"], 0, "A unique index rejects duplicate key combinations.", "easy"],
			["What is a range scan?", ["Retrieving entries whose keys fall within an interval", "Reading every database table", "Scanning SQL source code", "Deleting rows in order"], 0, "An ordered index can seek to the range start and walk entries until the end.", "medium"],
			["Why might a database choose a full table scan even when an index exists?", ["A large fraction of rows must be retrieved", "Indexes always fail on numeric values", "The table has a primary key", "The query uses SELECT"], 0, "When many rows are needed, sequentially scanning the table may be cheaper than many index lookups.", "medium"],
			["What is the main difference between a dense and sparse index?", ["A dense index has an entry for every search-key value or record; a sparse index has entries for only some", "A dense index stores no keys", "A sparse index cannot be ordered", "A dense index is always smaller"], 0, "Dense indexes provide more direct entries, while sparse indexes rely on ordered data and fewer entries.", "hard"],
			["Which index type is often suitable for equality lookups but not naturally for ordered range scans?", ["Hash index", "B+ tree index", "Clustered ordered index", "Composite ordered index"], 0, "Hashing maps keys to buckets efficiently but does not preserve key order.", "hard"]
		],
		"deadlocks-recovery": [
			["What is a database deadlock?", ["Transactions wait indefinitely for locks held by one another", "A query returns no rows", "A table has no index", "A user logs out"], 0, "A cycle of resource waits can prevent all involved transactions from proceeding.", "easy"],
			["Which structure is commonly used to represent transaction waits?", ["Wait-for graph", "B+ tree", "Trie", "Hash index"], 0, "A wait-for graph has transactions as nodes and edges representing lock waits.", "easy"],
			["What is a checkpoint used for in database recovery?", ["Reduce the amount of log that must be processed after a crash", "Delete all committed transactions", "Disable write-ahead logging", "Create a new primary key"], 0, "A checkpoint records a recovery position and relevant state to limit recovery work.", "medium"],
			["What is the purpose of write-ahead logging?", ["Log records are made durable before corresponding data pages are written", "Data pages are always written before logs", "Logs replace all tables", "It prevents every transaction abort"], 0, "WAL ensures recovery information is available if a crash occurs during page writing.", "medium"],
			["Which recovery action reapplies updates of committed transactions after a crash?", ["REDO", "UNDO", "DROP", "ROLLBACK TO SAVEPOINT"], 0, "Redo repeats logged changes that must be reflected in the recovered database.", "hard"],
			["Which recovery action reverses effects of uncommitted transactions?", ["UNDO", "REDO", "COMMIT", "CHECKPOINT"], 0, "Undo removes effects of transactions that had not committed at the time of failure.", "hard"],
			["What is one common way a DBMS resolves a deadlock?", ["Abort or roll back one victim transaction", "Increase every table size", "Remove all primary keys", "Stop accepting SELECT queries permanently"], 0, "Choosing a victim breaks the wait cycle and releases its locks.", "easy"],
			["What does a cycle in a wait-for graph indicate in a single-instance resource model?", ["A deadlock", "A successful commit", "A full table scan", "A valid index"], 0, "A cycle means each transaction in the cycle waits for another transaction in that cycle.", "easy"],
			["What is the purpose of transaction logging?", ["Record changes needed for recovery and durability", "Store only user interface preferences", "Sort all database tables", "Replace constraints"], 0, "Logs provide a history of updates and transaction outcomes for recovery.", "medium"],
			["Why can a DBMS use both UNDO and REDO during recovery?", ["Some transactions need to be rolled back while committed updates may need reapplication", "All transactions are always undone", "Redo removes indexes only", "Undo and redo are identical"], 0, "Recovery restores a consistent state by undoing incomplete work and redoing committed work as needed.", "medium"],
			["What is a deadlock victim?", ["A transaction selected for rollback to break a deadlock", "A row with a NULL key", "The transaction that commits first", "A database administrator"], 0, "The victim is chosen so its rollback releases resources and breaks the cycle.", "hard"],
			["What does the steal/no-force buffer policy imply for recovery?", ["Uncommitted pages may reach disk and committed pages may not, so UNDO and REDO can both be needed", "Every page is written only at commit", "No log is required", "Only REDO is ever needed"], 0, "Steal permits uncommitted updates on disk and no-force delays committed writes, requiring both undo and redo capabilities.", "hard"]
		]
	},
	"os": {
		"os-fundamentals": [
			["Which operating-system function decides which ready process receives CPU time?", ["Manage hardware resources and provide services to programs", "Design web pages", "Compile every source file", "Store only images"], 0, "An OS manages CPU, memory, devices, files and execution environments.", "easy"],
			["Which component is the core of an operating system?", ["Kernel", "Text editor", "Web browser", "Compiler"], 0, "The kernel manages privileged operations and core system resources.", "easy"],
			["What is a system call?", ["A controlled interface for a program to request OS services", "A CPU arithmetic instruction only", "A database query", "A network cable"], 0, "System calls let user programs request services such as file I/O and process creation.", "medium"],
			["Which mode normally restricts application code from executing privileged instructions?", ["User mode", "Kernel mode", "Bootloader mode only", "DMA mode"], 0, "User mode limits access; privileged operations must be requested through the OS.", "medium"],
			["What is the purpose of an interrupt?", ["Notify the CPU that an event needs attention", "Increase disk capacity", "Sort processes alphabetically", "Replace virtual memory"], 0, "Interrupts allow the CPU to respond to hardware or software events.", "hard"],
			["Why is dual-mode operation important for OS protection?", ["It separates restricted user execution from privileged kernel execution", "It makes every process run twice", "It removes the need for memory protection", "It guarantees no bugs"], 0, "The mode bit and privilege checks prevent ordinary applications from directly performing privileged operations.", "hard"],
			["Which of these is an example of an operating system?", ["Linux", "MySQL", "HTML", "Photoshop"], 0, "Linux is an operating system kernel and family of distributions.", "easy"],
			["What is the purpose of a device driver?", ["Allow the OS to communicate with a hardware device", "Manage SQL joins", "Allocate user passwords", "Render HTML styles"], 0, "Drivers provide device-specific control through OS interfaces.", "easy"],
			["What is booting?", ["Starting a computer and loading the operating system", "Deleting temporary files", "Compiling an application", "Formatting every disk"], 0, "The boot process initializes hardware and loads the OS kernel.", "medium"],
			["Which OS type is designed to respond within strict timing constraints?", ["Real-time OS", "Batch OS only", "Desktop publishing OS", "Offline file system"], 0, "Real-time systems are designed around timing deadlines and predictable response.", "medium"],
			["What is the difference between a monolithic kernel and a microkernel?", ["A monolithic kernel keeps many services in kernel space; a microkernel keeps a smaller core", "A microkernel has no kernel", "A monolithic kernel cannot manage memory", "They are identical terms"], 0, "The architectures differ in how much OS functionality runs in privileged kernel space.", "hard"],
			["What is a trap in operating-system terminology?", ["A synchronous exception or software-generated transfer to the OS", "A disk scheduling algorithm", "A page replacement policy", "A file allocation method"], 0, "A trap is caused by the currently executing instruction, such as a system call or exception.", "hard"]
		],
		"process-management": [
			["What is a process?", ["A program in execution", "A source-code comment", "A disk partition", "A CPU register"], 0, "A process is an executing program with its own state and resources.", "easy"],
			["Which structure stores information about a process for OS management?", ["Process Control Block (PCB)", "Page frame only", "File allocation table", "DNS record"], 0, "A PCB stores process state, registers, scheduling and resource information.", "easy"],
			["What happens during a context switch?", ["The CPU state of one process or thread is saved and another is restored", "A process is deleted permanently", "The disk is formatted", "All memory is cleared"], 0, "The OS saves the current execution context and loads the next one.", "medium"],
			["Which process state indicates that a process is waiting to be assigned the CPU?", ["Ready", "Running", "Terminated", "Blocked"], 0, "A ready process can run but is waiting for CPU scheduling.", "medium"],
			["What is a zombie process in Unix-like systems?", ["A terminated process whose exit status has not yet been collected by its parent", "A process that never starts", "A process using all CPU cores", "A kernel thread with no stack"], 0, "The process has exited, but its process-table entry remains until the parent reaps it.", "hard"],
			["What is the purpose of inter-process communication (IPC)?", ["Allow processes to exchange data and coordinate", "Increase CPU clock speed", "Replace process scheduling", "Delete page tables"], 0, "IPC mechanisms include pipes, shared memory, message queues and sockets.", "hard"],
			["Which process state means the process is currently executing on a CPU?", ["Running", "Ready", "Waiting", "New"], 0, "A running process currently owns a CPU core.", "easy"],
			["What is a parent process?", ["A process that creates another process", "A process with the highest priority always", "A process without memory", "A process that has terminated"], 0, "The OS records parent-child relationships when a process creates another process.", "easy"],
			["What is a process scheduler responsible for?", ["Select which ready process should run next", "Compile source code", "Manage database indexes", "Draw windows"], 0, "The scheduler chooses a process or thread from the ready queue for CPU execution.", "medium"],
			["What is the main difference between a process and a program?", ["A program is passive code; a process is an executing instance", "A program always has more memory", "A process is only a file", "They are identical in all contexts"], 0, "A process includes execution state and allocated resources, unlike a stored program file.", "medium"],
			["What is an orphan process?", ["A process whose parent has terminated while it is still running", "A process that has no instructions", "A process that owns every CPU", "A process with no PID"], 0, "The operating system reassigns the orphan to a system process or designated reaper.", "hard"],
			["Why can too many context switches reduce system throughput?", ["They consume CPU time without advancing application work", "They increase every process priority", "They eliminate cache misses", "They reduce the number of processes"], 0, "Saving and restoring contexts and disturbing caches add overhead.", "hard"]
		],
		"threads-multithreading": [
			["What is a thread?", ["A unit of execution within a process", "A separate hard disk", "A database row", "A file permission"], 0, "Threads are execution paths that share many resources of their process.", "easy"],
			["Which resources are typically shared by threads in the same process?", ["Code and heap address space", "Each thread’s stack", "Each thread’s register set", "Each thread’s program counter"], 0, "Threads share process resources such as code and heap, while each has its own stack and CPU context.", "easy"],
			["What is one benefit of multithreading?", ["Responsiveness and concurrency within an application", "Guaranteed faster execution on every workload", "No need for synchronization", "No memory use"], 0, "Independent tasks can make progress concurrently and keep an application responsive.", "medium"],
			["What is a race condition?", ["The result depends on timing or ordering of concurrent accesses", "A process wins a CPU benchmark", "A thread runs at high priority", "A file is read sequentially"], 0, "Unsynchronized access to shared state can produce timing-dependent results.", "medium"],
			["What is a common disadvantage of user-level threads in a many-to-one mapping?", ["One blocking system call can block the whole process", "They cannot be created", "They always require one CPU per thread", "They cannot share memory"], 0, "If the single kernel-scheduled entity blocks, all user threads mapped to it stop progressing.", "hard"],
			["What does thread-local storage provide?", ["A separate instance of a variable for each thread", "A global variable shared by all processes", "A disk cache", "A common stack for every thread"], 0, "Each thread gets its own value for a thread-local variable.", "hard"],
			["Which memory area is normally private to each thread?", ["Stack", "Code segment", "Global data segment", "Heap shared by process"], 0, "Each thread maintains its own call stack for local variables and call frames.", "easy"],
			["Can two threads in the same process access shared global variables?", ["Yes", "No, never", "Only if they use different CPUs", "Only after process termination"], 0, "Threads share the process address space, including global variables.", "easy"],
			["What is parallelism?", ["Tasks literally execute at the same time on multiple processing units", "Tasks take turns on one CPU only", "A program has multiple files", "A process has no threads"], 0, "Parallel execution uses multiple cores or processors simultaneously.", "medium"],
			["What is concurrency?", ["Multiple tasks make progress during overlapping periods", "All tasks must execute at the exact same instant", "Only one thread exists", "A system has no scheduler"], 0, "Concurrency describes overlapping progress and does not require simultaneous execution.", "medium"],
			["What is false sharing?", ["Different threads modify separate variables that occupy the same cache line", "Two threads access the same function", "A process has no memory", "A file is copied twice"], 0, "Cache-coherence traffic can occur even when threads update different variables in one cache line.", "hard"],
			["Why can adding more threads make a program slower?", ["Scheduling, synchronization and contention overhead may exceed parallel benefits", "Threads always reduce cache size to zero", "The OS stops using memory", "Every thread must run sequentially"], 0, "More threads can increase context switching, lock contention and resource competition.", "hard"]
		],
		"cpu-scheduling": [
			["What does the FCFS scheduling abbreviation stand for?", ["FCFS", "SJF", "Round Robin", "Priority only"], 0, "First-Come, First-Served uses the order in which processes enter the ready queue.", "easy"],
			["Which scheduling algorithm assigns each process a fixed time slice?", ["Round Robin", "FCFS", "Non-preemptive SJF", "FIFO disk scheduling"], 0, "Round Robin preempts a process when its time quantum expires.", "easy"],
			["What is turnaround time?", ["Completion time minus arrival time", "First response time minus arrival time", "Waiting time only", "CPU burst minus waiting time"], 0, "Turnaround measures the total elapsed time from arrival to completion.", "medium"],
			["What is waiting time in CPU scheduling?", ["Total time spent in the ready queue", "Time spent executing on CPU", "Time from submission to first response only", "I/O service time"], 0, "Waiting time counts time a process is ready but not executing.", "medium"],
			["Why can a very small Round Robin quantum reduce performance?", ["It causes frequent context switches", "It eliminates preemption", "It guarantees starvation", "It makes all bursts equal"], 0, "A small quantum increases switching overhead relative to useful CPU execution.", "hard"],
			["Which scheduling algorithm can minimize average waiting time when all burst times are known and no preemption is used?", ["Shortest Job First", "FCFS", "Round Robin", "Random scheduling"], 0, "SJF orders processes by shortest CPU burst and is optimal for average waiting time under these assumptions.", "hard"],
			["Which scheduling policy is preemptive by design?", ["Round Robin", "FCFS", "Non-preemptive SJF", "Batch FIFO"], 0, "Round Robin interrupts a running process when its quantum ends.", "easy"],
			["What is response time?", ["Time from arrival until the process first gets CPU service", "Completion time minus arrival time", "Total CPU burst duration", "Total time in blocked state"], 0, "Response time measures how long a process waits before its first response or CPU allocation.", "easy"],
			["What is starvation in CPU scheduling?", ["A process waits indefinitely because others keep being selected", "Every process completes immediately", "The CPU has no ready process", "All processes have equal waiting time"], 0, "A scheduling policy may repeatedly favor other processes and indefinitely delay one process.", "medium"],
			["Which technique can reduce starvation in priority scheduling?", ["Aging", "Increasing context-switch frequency", "Disabling interrupts permanently", "Using only shortest job"], 0, "Aging gradually raises the priority of processes that have waited for a long time.", "medium"],
			["Three jobs arrive together with CPU bursts 2, 4 and 6. Under non-preemptive SJF, what is the average waiting time?", ["8/3", "10/3", "4", "6"], 0, "Waiting times are 0, 2 and 6, so the average is (0 + 2 + 6) / 3 = 8/3.", "hard"],
			["Why can preemptive priority scheduling cause starvation?", ["Low-priority processes may be repeatedly preempted by higher-priority arrivals", "It never switches processes", "It always selects the oldest process", "It disables I/O"], 0, "A continuing stream of higher-priority work can prevent low-priority jobs from running.", "hard"]
		],
		"process-synchronization": [
			["Why is process synchronization needed?", ["Coordinate access to shared resources", "Increase disk capacity", "Sort process IDs", "Replace the CPU scheduler"], 0, "Synchronization prevents conflicting operations on shared state.", "easy"],
			["What is a critical section?", ["Code that accesses shared data or resources", "A process that has terminated", "A disk partition", "A CPU scheduling queue"], 0, "The critical section is the part that needs controlled access to shared state.", "easy"],
			["Which requirement means only one process at a time may enter a particular critical section?", ["Mutual exclusion", "Progress", "Bounded waiting", "Starvation"], 0, "Mutual exclusion prevents simultaneous entry into the protected region.", "medium"],
			["What does bounded waiting guarantee?", ["A limit on how many times others can enter before a waiting process gets its turn", "A process never waits", "The CPU is always idle", "All critical sections are removed"], 0, "It prevents indefinite postponement by bounding the number of bypasses.", "medium"],
			["What is busy waiting?", ["Repeatedly checking a condition while consuming CPU cycles", "Sleeping until an interrupt", "Writing data to disk", "Waiting in a blocked state"], 0, "A spinning process continually checks a condition instead of blocking.", "hard"],
			["Why can disabling interrupts be unsuitable as a general user-level synchronization solution on multiprocessors?", ["It may affect only one CPU and does not prevent another CPU from entering", "It always disables every machine", "It removes shared memory", "It guarantees deadlock"], 0, "Disabling local interrupts does not provide mutual exclusion against execution on another processor.", "hard"],
			["What is a race condition caused by?", ["Unsynchronized concurrent access to shared data", "A sorted ready queue", "A process using virtual memory", "A context switch alone"], 0, "The final result depends on the timing of interleaved operations.", "easy"],
			["What is the purpose of a mutex?", ["Protect a critical section with mutual exclusion", "Schedule disk requests", "Allocate page frames", "Store process IDs"], 0, "A mutex allows one thread or process at a time to hold a lock.", "easy"],
			["Which property requires that the system make a decision about who enters the critical section when it is free and requests exist?", ["Progress", "Mutual exclusion", "Atomicity", "Durability"], 0, "Progress prevents unrelated processes from indefinitely delaying a decision.", "medium"],
			["What is a spinlock?", ["A lock where a waiting thread repeatedly checks until it becomes available", "A lock that stores files", "A semaphore with no counter", "A lock that always sleeps"], 0, "A spinlock uses busy waiting and can be useful for very short critical sections.", "medium"],
			["Why should a critical section generally be kept short?", ["It reduces contention and waiting for other participants", "It guarantees no race conditions anywhere", "It eliminates the need for locks", "It increases the number of shared variables"], 0, "Short critical sections reduce the time other threads are blocked from shared resources.", "hard"],
			["What is the difference between deadlock and starvation?", ["Deadlock is a circular waiting state; starvation is indefinite postponement", "They are identical", "Starvation always involves a cycle", "Deadlock affects only CPU scheduling"], 0, "Deadlocked participants cannot progress due to mutual waiting; starvation can occur even without a cycle.", "hard"]
		],
		"semaphores-mutex": [
			["What is a semaphore?", ["A synchronization variable accessed through atomic operations", "A CPU register only", "A file system", "A sorting algorithm"], 0, "Semaphores coordinate access using operations such as wait and signal.", "easy"],
			["What values can a binary semaphore take?", ["0 and 1", "Any floating-point value", "Only negative values", "Only values above 100"], 0, "A binary semaphore has two states, commonly used for signaling or mutual exclusion.", "easy"],
			["Which semaphore operation decreases the available count and may block?", ["wait (P)", "signal (V)", "unlock only", "fork"], 0, "Wait requests a resource and blocks when no permit is available.", "medium"],
			["Which semaphore operation signals that a resource or event is available?", ["signal (V)", "wait (P)", "sleep only", "join"], 0, "Signal increments the semaphore or wakes a waiting participant.", "medium"],
			["Which synchronization primitive can represent several available instances of a resource with its count?", ["A mutex has ownership semantics; a counting semaphore represents permits", "A mutex can store any number of permits", "A semaphore is always owned by one thread", "They are CPU schedulers"], 0, "Mutex ownership is normally tied to the locking thread, while a counting semaphore tracks available units.", "hard"],
			["What can happen if a semaphore signal is omitted after a resource is released?", ["Waiting processes may remain blocked indefinitely", "All processes become ready", "The CPU frequency doubles", "The resource is automatically duplicated"], 0, "Without the corresponding signal, the semaphore count may never indicate that the resource is available.", "hard"],
			["Which operation is commonly used to acquire a mutex?", ["Lock", "Signal only", "Fork", "Yield"], 0, "A thread locks the mutex before entering the protected critical section.", "easy"],
			["Which operation releases a mutex?", ["Unlock", "Wait", "Create", "Join"], 0, "Unlock makes the mutex available to another waiting thread.", "easy"],
			["What is a counting semaphore useful for?", ["Managing a pool of multiple identical resources", "Storing only one Boolean flag", "Sorting tasks by priority", "Detecting page faults"], 0, "Its count can represent the number of available resource instances.", "medium"],
			["What happens when a thread tries to lock a non-recursive mutex it already owns?", ["It may deadlock or exhibit undefined behavior depending on the mutex type", "The mutex always increments to two", "The OS creates a new process", "The lock is automatically transferred"], 0, "A non-recursive mutex cannot generally be locked again by its owner without a matching unlock.", "medium"],
			["Why must semaphore wait and signal operations be atomic?", ["To prevent races while updating the semaphore state", "To sort waiting threads alphabetically", "To avoid using memory", "To ensure all processes terminate"], 0, "Atomic updates prevent concurrent operations from corrupting the count or wake-up behavior.", "hard"],
			["Which synchronization primitive is generally intended to provide ownership-based mutual exclusion?", ["Mutex", "Counting semaphore", "Message queue", "Barrier only"], 0, "A mutex is specifically designed to be held by one owner at a time.", "hard"]
		],
		"deadlocks": [
			["Which situation describes circular waiting among processes that each hold resources?", ["A set of processes permanently waiting for resources held by one another", "A process that finishes", "A CPU cache miss", "A file that is empty"], 0, "Deadlock prevents involved processes from making progress due to resource dependencies.", "easy"],
			["Which is one of the four Coffman conditions for deadlock?", ["Circular wait", "Fast response", "Memory compaction", "Preemptive scheduling"], 0, "Circular wait is one of mutual exclusion, hold and wait, no preemption and circular wait.", "easy"],
			["What does hold and wait mean?", ["A process holds at least one resource while waiting for another", "A process releases all resources before waiting", "A process waits without holding any resource", "A process has completed"], 0, "A process retains allocated resources while requesting additional resources.", "medium"],
			["Which strategy prevents deadlock by ensuring at least one necessary condition cannot hold?", ["Deadlock prevention", "Deadlock detection only", "Paging", "Disk scheduling"], 0, "Prevention designs resource rules to break one of the necessary conditions.", "medium"],
			["What does Banker’s algorithm require to decide whether a request is safe?", ["Maximum resource demands and current allocation/availability", "Only process names", "Disk head position", "Page replacement history"], 0, "The algorithm uses maximum claims, allocations and available resources to test for a safe sequence.", "hard"],
			["What is a safe state?", ["A state in which some order of process completion can let every process obtain its remaining needs", "A state with no allocated resources", "A state where all processes are blocked", "A state with exactly one process"], 0, "A safe sequence demonstrates that processes can finish in some order without deadlock.", "hard"],
			["What does mutual exclusion mean as a deadlock condition?", ["At least one resource can be held by only one process at a time", "Every resource can be shared freely", "Processes never wait", "Resources are never allocated"], 0, "Some resources are non-shareable and can be used by only one process at a time.", "easy"],
			["What does no preemption mean in the Coffman conditions?", ["Resources cannot be forcibly taken away from a process", "Processes cannot be scheduled", "Every process must terminate", "The CPU cannot be interrupted"], 0, "A resource is released only voluntarily by the process holding it.", "easy"],
			["Which graph is used to model resource allocation and possible deadlock?", ["Resource-allocation graph", "B+ tree", "Trie", "Syntax tree"], 0, "The graph represents processes, resource types and request/allocation edges.", "medium"],
			["Which condition must be true for a cycle in a resource-allocation graph to imply deadlock?", ["Each resource type has a single instance", "All resources are shareable", "No process holds resources", "There are no request edges"], 0, "With one instance per resource type, a cycle is both necessary and sufficient for deadlock.", "medium"],
			["What is the main difference between deadlock avoidance and deadlock detection?", ["Avoidance checks requests before granting; detection allows deadlock and later identifies it", "They are identical", "Detection prevents every unsafe state", "Avoidance requires no resource information"], 0, "Avoidance keeps the system in safe states, while detection searches for existing deadlocks.", "hard"],
			["Why can imposing a global ordering on resource acquisition prevent circular wait?", ["All processes request resources in one consistent order", "It removes mutual exclusion", "It makes resources infinite", "It forces every process to terminate"], 0, "A consistent order prevents a cycle in which each process holds a later resource while waiting for an earlier one.", "hard"]
		],
		"memory-management": [
			["Which memory is directly used to hold currently executing programs and data?", ["RAM", "Optical disc", "USB archive only", "Printer paper"], 0, "Main memory provides working storage for active processes.", "easy"],
			["What is the purpose of memory management in an OS?", ["Allocate, track and protect process memory", "Schedule disk head movement", "Compile SQL", "Manage browser bookmarks"], 0, "Memory management controls allocation, address translation and protection.", "easy"],
			["What is internal fragmentation?", ["Wasted space inside an allocated memory block", "Free space between allocated blocks", "A CPU scheduling delay", "A page fault"], 0, "Internal fragmentation occurs when an allocated block is larger than the requested memory.", "medium"],
			["What is external fragmentation?", ["Free memory split into non-contiguous holes", "Unused bytes inside a fixed-size page", "A process with no memory", "A cache miss"], 0, "Total free memory may be sufficient but scattered into small separated regions.", "medium"],
			["What is compaction used for in contiguous memory allocation?", ["Combine scattered free holes into a larger contiguous block", "Reduce page size", "Increase CPU burst time", "Create more processes"], 0, "Moving allocated blocks can consolidate external free space.", "hard"],
			["What is the role of a Memory Management Unit (MMU)?", ["Translate and protect memory addresses", "Schedule CPU processes", "Manage SQL transactions", "Control disk rotation"], 0, "The MMU performs address translation and enforces memory access permissions.", "hard"],
			["What is a logical address?", ["An address generated by the CPU for a process", "A physical disk sector", "A file name", "A network MAC address"], 0, "The CPU generates logical or virtual addresses that are translated before physical memory access.", "easy"],
			["What is a physical address?", ["An actual location in main memory", "A source-code line number", "A process priority", "A virtual file name"], 0, "Physical addresses identify locations in RAM after address translation.", "easy"],
			["Which allocation strategy chooses the first free block large enough for a request?", ["First fit", "Best fit", "Worst fit", "Round Robin"], 0, "First fit scans free blocks and uses the first adequate block.", "medium"],
			["Which allocation strategy chooses the smallest free block that can satisfy a request?", ["Best fit", "First fit", "Worst fit", "FCFS"], 0, "Best fit selects the smallest adequate hole, though it can create tiny fragments.", "medium"],
			["Why is memory protection important between processes?", ["It prevents one process from improperly accessing another process’s memory", "It guarantees all programs are bug-free", "It removes address translation", "It eliminates the need for RAM"], 0, "Protection isolates address spaces and restricts unauthorized reads or writes.", "hard"],
			["What is swapping?", ["Moving a process or its memory image between RAM and secondary storage", "Sorting memory addresses", "Copying a file between folders only", "Changing CPU priority"], 0, "Swapping frees RAM by moving process memory to backing storage and may later restore it.", "hard"]
		],
		"paging-segmentation": [
			["Paging divides virtual memory into fixed-size blocks called:", ["Pages", "Segments", "Files", "Tracks"], 0, "Pages are fixed-size units of virtual memory.", "easy"],
			["Physical memory is divided into fixed-size blocks called:", ["Frames", "Segments", "Clusters only", "Directories"], 0, "Frames are physical-memory blocks with the same size as pages.", "easy"],
			["What does a page table map?", ["Virtual page numbers to physical frame numbers", "Files to users", "Processes to priorities", "CPU bursts to time slices"], 0, "The page table records the physical frame corresponding to each virtual page.", "medium"],
			["What is the page offset used for?", ["Identify the byte position within a page", "Identify the process ID", "Choose the disk algorithm", "Store the page-table root"], 0, "The offset is preserved during translation because pages and frames have equal size.", "medium"],
			["A system uses 4 KB pages. How many offset bits are required?", ["10", "12", "16", "20"], 1, "4 KB is 4096 bytes, equal to 2¹², so 12 bits select a byte within the page.", "hard"],
			["What is a key difference between paging and segmentation?", ["Paging uses fixed-size blocks; segmentation uses logical variable-size units", "Paging uses variable blocks; segmentation uses fixed blocks", "Both always use the same block size", "Segmentation has no addresses"], 0, "Paging divides memory uniformly, while segmentation reflects logical units such as code or data segments.", "hard"],
			["Does paging eliminate external fragmentation in physical memory allocation?", ["Yes, for fixed-size frames", "No, it increases it", "Only for disk scheduling", "Only when pages are variable size"], 0, "Fixed-size frames avoid external fragmentation when allocating physical memory, though internal fragmentation can remain.", "easy"],
			["What is a TLB?", ["A cache of recent address translations", "A disk scheduler", "A process control block", "A file allocation table"], 0, "The Translation Lookaside Buffer caches page-table entries to speed up translation.", "easy"],
			["What happens if a page-table entry is marked invalid and the process accesses that page?", ["A page fault or protection exception occurs", "The CPU sorts the page table", "The page is always zeroed silently", "The process gains kernel mode"], 0, "The OS must determine whether the access is valid and handle the fault or reject it.", "medium"],
			["What does segmentation use to identify a memory location?", ["Segment number and offset", "Only a fixed page number", "Disk cylinder and sector", "Process ID and priority"], 0, "A segmented address identifies a logical segment and a position within it.", "medium"],
			["For a 32-bit virtual address and 4 KB pages, how many virtual page-number bits remain after the offset?", ["12", "20", "24", "32"], 1, "The 12-bit offset leaves 32 - 12 = 20 bits for the virtual page number.", "hard"],
			["What is a potential disadvantage of segmentation?", ["External fragmentation due to variable-sized segments", "Every segment has exactly the same size", "It cannot represent logical program units", "It eliminates protection"], 0, "Variable-sized segments can leave scattered holes in physical memory.", "hard"]
		],
		"virtual-memory": [
			["What does virtual memory provide to a process?", ["A logical address space that can be larger than currently available RAM", "Unlimited physical RAM", "A CPU with no registers", "A disk without files"], 0, "Virtual memory separates a process’s address space from the amount of physical memory currently resident.", "easy"],
			["What does the operating system typically do when a valid virtual page is not currently resident in RAM?", ["An access that requires OS handling because the page is not currently available as needed", "A CPU scheduling algorithm", "A disk formatting error", "A successful TLB hit"], 0, "The OS checks the access and may load the page into RAM or report an invalid access.", "easy"],
			["Which page replacement algorithm removes the page that has not been used for the longest time in the past?", ["LRU", "FIFO", "Optimal", "Random only"], 0, "Least Recently Used approximates locality by evicting the least recently accessed page.", "medium"],
			["What does the working set of a process represent?", ["The pages actively used during a recent window of execution", "All files on disk", "Every page in virtual address space always", "Only pages in the TLB"], 0, "The working set approximates the pages a process currently needs to execute efficiently.", "medium"],
			["What is thrashing?", ["Excessive paging that leaves little time for useful execution", "A CPU instruction cache hit", "A process finishing early", "A disk scheduling policy"], 0, "When processes lack enough frames, frequent page faults and transfers dominate CPU work.", "hard"],
			["Why can the optimal page replacement algorithm not be implemented exactly in a normal online system?", ["It requires knowing future page references", "It requires no memory", "It always causes Belady’s anomaly", "It uses only a queue"], 0, "The algorithm needs the future next-use distance for each page, which is not known in advance.", "hard"],
			["What is demand paging?", ["Load a page into memory only when it is first needed", "Load every page at process startup", "Never load pages from disk", "Replace every process at each timer tick"], 0, "Demand paging delays loading until an access triggers a page fault.", "easy"],
			["What is the purpose of a page replacement algorithm?", ["Choose a page to evict when a needed page must be loaded and no free frame is available", "Choose which process logs in", "Sort files on disk", "Allocate CPU time slices"], 0, "It selects a victim page to make room for the incoming page.", "easy"],
			["Which page replacement algorithm can exhibit Belady’s anomaly?", ["FIFO", "LRU", "Optimal", "Stack algorithms only"], 0, "FIFO can experience more page faults after the number of frames is increased.", "medium"],
			["What is locality of reference?", ["Programs tend to access recently used or nearby memory locations", "Programs access every address equally", "Memory addresses are random by definition", "The CPU never reuses data"], 0, "Temporal and spatial locality explain why caching and virtual-memory working sets are effective.", "medium"],
			["What is the effective access time mainly affected by in a demand-paged system?", ["Page-fault rate and page-fault service time", "Number of file names", "CPU brand only", "Screen resolution"], 0, "Even a small page-fault probability can dominate average access time because fault service is expensive.", "hard"],
			["What is copy-on-write?", ["Share pages until a process attempts to modify them, then create a private copy", "Copy every page immediately", "Prevent all writes permanently", "Store pages only in the TLB"], 0, "Copy-on-write saves memory by delaying duplication until a write requires separation.", "hard"]
		],
		"file-systems": [
			["What does a file system manage?", ["Files, directories and their storage metadata", "CPU registers", "Thread priorities", "Network routes only"], 0, "A file system organizes persistent data and the information needed to locate it.", "easy"],
			["Which structure organizes files into a hierarchy?", ["Directory", "Page table", "PCB", "Semaphore"], 0, "Directories group names and provide paths to files and subdirectories.", "easy"],
			["What is a file descriptor?", ["A process-specific handle used to access an open file or I/O object", "A disk cylinder number", "A file’s contents", "A directory tree"], 0, "Operating systems use file descriptors or handles to refer to open resources.", "medium"],
			["What does an inode commonly store in a Unix-like file system?", ["File metadata and references to data blocks", "The displayed filename only", "The full directory path only", "The user’s login session"], 0, "An inode stores metadata and data-block pointers; directory entries map names to inode numbers.", "medium"],
			["Which file allocation method stores a file’s blocks in consecutive disk locations?", ["Contiguous allocation", "Linked allocation", "Indexed allocation", "Hashed allocation"], 0, "Contiguous allocation places a file in a continuous run of blocks.", "hard"],
			["What is a benefit of indexed allocation?", ["It supports direct access through an index of block pointers", "It requires all blocks to be contiguous", "It has no metadata overhead", "It prevents file growth"], 0, "An index block or structure points to a file’s data blocks, enabling direct access.", "hard"],
			["What is an absolute file path?", ["A path starting from the file-system root", "A path relative to the current directory", "A file extension", "A file descriptor number"], 0, "An absolute path specifies the location from the root of the file hierarchy.", "easy"],
			["What does a file extension commonly indicate?", ["A convention about file type or format", "The file’s physical disk address", "The owner process ID", "The file’s inode number"], 0, "Extensions are naming conventions that often suggest the file format.", "easy"],
			["Which permission typically allows a user to view a file’s contents?", ["Read", "Write", "Execute only", "Delete only"], 0, "Read permission allows the contents of a file to be read.", "medium"],
			["What is journaling in a file system?", ["Recording intended metadata or data changes in a log for recovery", "Compressing every file", "Sorting directory names", "Encrypting file extensions"], 0, "A journal helps restore file-system consistency after an unexpected interruption.", "medium"],
			["What is a hard link in a Unix-like file system?", ["Another directory entry referring to the same inode", "A shortcut file containing a URL", "A copy of all file contents", "A symbolic path string only"], 0, "Hard links are multiple names for the same underlying inode.", "hard"],
			["Why can linked allocation be inefficient for random access?", ["The system may need to follow pointers sequentially to reach a block", "Every block is always contiguous", "It requires binary search", "It stores no pointers"], 0, "Without an index, locating a later block may require traversing the chain from an earlier block.", "hard"]
		],
		"disk-scheduling": [
			["What is the main objective of disk scheduling?", ["Reduce seek time and improve I/O request service", "Allocate CPU registers", "Sort process IDs", "Manage virtual addresses"], 0, "Disk scheduling selects the order in which pending disk requests are serviced.", "easy"],
			["Which disk scheduling algorithm serves requests in arrival order?", ["FCFS", "SSTF", "SCAN", "C-SCAN"], 0, "First-Come, First-Served preserves request arrival order.", "easy"],
			["Which algorithm selects the pending request closest to the current disk head position?", ["SSTF", "FCFS", "C-SCAN", "LOOK only"], 0, "Shortest Seek Time First chooses the request with minimum seek distance from the current head.", "medium"],
			["What is the elevator algorithm for disk scheduling commonly called?", ["SCAN", "FCFS", "SSTF", "FIFO paging"], 0, "SCAN moves the head in one direction servicing requests, then reverses direction.", "medium"],
			["Which disk scheduling policy services requests in one direction and then returns to the beginning without servicing on the return?", ["C-SCAN", "SCAN", "SSTF", "FCFS"], 0, "Circular SCAN provides more uniform waiting times by servicing in one direction only.", "hard"],
			["Why can SSTF cause starvation?", ["A far request may be postponed by a continual stream of nearby requests", "It always services the oldest request", "It never moves the head", "It ignores seek distance"], 0, "Requests near the current head can repeatedly be selected ahead of a distant request.", "hard"],
			["What is seek time?", ["Time taken for the disk head to move to the required track or cylinder", "Time to transfer one byte", "Time to rotate one full disk revolution only", "Time to execute a CPU instruction"], 0, "Seek time measures mechanical head movement to the target track.", "easy"],
			["What is rotational latency?", ["Waiting for the desired sector to rotate under the read/write head", "Time to move the head between tracks", "Time to compile a file", "Time to allocate a process"], 0, "The disk waits for the platter rotation to bring the target sector into position.", "easy"],
			["What is the total disk access time commonly composed of?", ["Seek time, rotational latency and transfer time", "CPU time and context switch only", "Page size and frame count", "Read time only"], 0, "These components describe positioning the head and transferring the requested data.", "medium"],
			["What does LOOK do differently from SCAN?", ["It reverses at the last pending request rather than going to the physical end", "It always services requests in arrival order", "It never reverses direction", "It chooses random requests"], 0, "LOOK avoids unnecessary travel to the disk boundary when no requests remain beyond the last request.", "medium"],
			["A disk head is at cylinder 50 and requests are at 45 and 70. Under SSTF, which request is served next?", ["45", "70", "Both simultaneously", "Neither"], 0, "The distances are 5 and 20 cylinders, so 45 is closer.", "hard"],
			["Why can C-SCAN provide more uniform waiting times than SCAN?", ["It services requests in one direction, giving a more uniform sweep pattern", "It always chooses the nearest request", "It never wraps around", "It services only read requests"], 0, "The circular sweep reduces the variation caused by servicing requests in both directions.", "hard"]
		]
	}
};
for (const [subjectId, topicMap] of Object.entries(EXTRA_QUESTION_BANK)) {
	for (const [topicId, questions] of Object.entries(topicMap)) {
		const topic = QUESTION_BANK[subjectId].topics.find(item => item.id === topicId);
		if (!topic) throw new Error("Unknown topic in question bank: " + subjectId + "/" + topicId);
		topic.questions.push(...questions);
	}
}

function getSubjectBank(subjectId) {
	return QUESTION_BANK[subjectId] || null;
}