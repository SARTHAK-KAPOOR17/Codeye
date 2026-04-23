export const mockReviewResults = {
  javascript: {
    bugs: [
      {
        severity: 'high',
        description: 'Potential null reference exception - accessing property on potentially undefined object',
        line: 15,
      },
      {
        severity: 'medium',
        description: 'Memory leak: Event listener not removed on component unmount',
        line: 28,
      },
      {
        severity: 'low',
        description: 'Unused variable `tempData` declared but never referenced',
        line: 42,
      },
    ],
    fixes: [
      {
        description: 'Add null check before accessing nested properties',
        code: 'if (user && user.profile) {\n  return user.profile.name;\n}',
      },
      {
        description: 'Clean up event listeners in useEffect cleanup function',
        code: 'useEffect(() => {\n  window.addEventListener("resize", handleResize);\n  return () => window.removeEventListener("resize", handleResize);\n}, []);',
      },
      {
        description: 'Remove unused variable or use it appropriately',
        code: '// Removed unused tempData variable',
      },
    ],
    optimizedCode: `// Optimized with better practices
const UserProfile = ({ userId }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchUser = async () => {
      try {
        const response = await fetch(\`/api/users/\${userId}\`);
        const data = await response.json();
        if (isMounted) setUser(data);
      } catch (error) {
        console.error('Failed to fetch user:', error);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchUser();
    return () => { isMounted = false; };
  }, [userId]);

  if (loading) return <Skeleton />;
  if (!user) return <ErrorState />;

  return (
    <div className="profile">
      <h2>{user.profile?.name || 'Anonymous'}</h2>
    </div>
  );
};`,
    explanation: `The code has been optimized with several key improvements:

1. **Race Condition Fix**: Added \`isMounted\` flag to prevent state updates after unmount, which was causing memory leaks and potential crashes.

2. **Error Handling**: Implemented proper try-catch blocks with user-friendly error states instead of silent failures.

3. **Optional Chaining**: Used optional chaining (\`?.\`) for safer property access, preventing null reference exceptions.

4. **Loading States**: Added explicit loading state management for better UX with skeleton loaders.

5. **Dependency Array**: Ensured all dependencies are properly listed in useEffect to prevent stale closures.`,
  },
  python: {
    bugs: [
      {
        severity: 'critical',
        description: 'SQL Injection vulnerability - user input directly concatenated into query',
        line: 23,
      },
      {
        severity: 'high',
        description: 'Unbounded recursion - no base case or depth limit',
        line: 45,
      },
      {
        severity: 'medium',
        description: 'Inefficient O(n²) algorithm - can be optimized with hash map',
        line: 12,
      },
    ],
    fixes: [
      {
        description: 'Use parameterized queries to prevent SQL injection',
        code: 'cursor.execute("SELECT * FROM users WHERE email = ?", (email,))',
      },
      {
        description: 'Add recursion depth limit and proper base case',
        code: '@lru_cache(maxsize=None)\ndef recursive_func(n, depth=0):\n    if depth > 1000:\n        raise RecursionError("Depth limit exceeded")\n    if n <= 1:\n            return n',
      },
      {
        description: 'Use dictionary for O(1) lookups instead of nested loops',
        code: 'seen = {}\nfor i, num in enumerate(nums):\n    if target - num in seen:\n        return [seen[target - num], i]\n    seen[num] = i',
      },
    ],
    optimizedCode: `from typing import List, Optional
from functools import lru_cache
import sqlite3

class UserService:
    def __init__(self, db_path: str):
        self.db_path = db_path

    def get_user_by_email(self, email: str) -> Optional[dict]:
        """Fetch user safely using parameterized query."""
        with sqlite3.connect(self.db_path) as conn:
            cursor = conn.execute(
                "SELECT * FROM users WHERE email = ?",
                (email.lower().strip(),)
            )
            row = cursor.fetchone()
            return dict(zip(['id', 'email', 'name'], row)) if row else None

    @lru_cache(maxsize=1024)
    def find_pair_sum(self, nums: tuple, target: int) -> List[int]:
        """Find two indices that sum to target - O(n) solution."""
        seen = {}
        for i, num in enumerate(nums):
            complement = target - num
            if complement in seen:
                return [seen[complement], i]
            seen[num] = i
        return []`,
    explanation: `Key optimizations applied:

1. **Security**: Replaced string concatenation with parameterized SQL queries using placeholders (?), completely preventing SQL injection attacks.

2. **Performance**: Changed O(n²) nested loop to O(n) single-pass algorithm using a hash map (dictionary) for constant-time lookups.

3. **Memoization**: Added @lru_cache decorator for expensive recursive functions, caching up to 1024 results.

4. **Type Hints**: Added proper type annotations for better IDE support and catching type-related bugs early.

5. **Context Managers**: Used \`with\` statement for database connections ensuring proper cleanup even on errors.

6. **Input Sanitization**: Added .lower().strip() for email normalization before database lookup.`,
  },
  java: {
    bugs: [
      {
        severity: 'high',
        description: 'NullPointerException risk - Optional not checked before get()',
        line: 34,
      },
      {
        severity: 'medium',
        description: 'Resource leak - Stream not properly closed',
        line: 18,
      },
      {
        severity: 'low',
        description: 'Inefficient string concatenation in loop',
        line: 52,
      },
    ],
    fixes: [
      {
        description: 'Use Optional.orElse() or isPresent() check',
        code: 'return userOptional.map(User::getName).orElse("Anonymous");',
      },
      {
        description: 'Use try-with-resources for AutoCloseable streams',
        code: 'try (Stream<String> lines = Files.lines(path)) {\n    return lines.collect(Collectors.toList());\n}',
      },
      {
        description: 'Use StringBuilder for string concatenation in loops',
        code: 'StringBuilder sb = new StringBuilder();\nfor (String item : items) {\n    sb.append(item).append(", ");\n}',
      },
    ],
    optimizedCode: `public class UserService {

    private final UserRepository repository;
    private static final int MAX_RETRIES = 3;

    public UserService(UserRepository repository) {
        this.repository = repository;
    }

    public Optional<User> findUserByEmail(String email) {
        if (email == null || email.isBlank()) {
            return Optional.empty();
        }
        return repository.findByEmail(email.toLowerCase().trim());
    }

    public List<String> processFileLines(Path filePath) throws IOException {
        try (Stream<String> lines = Files.lines(filePath)) {
            return lines
                .filter(line -> !line.isEmpty())
                .map(String::trim)
                .collect(Collectors.toList());
        }
    }

    public String buildCsv(List<String> items) {
        return items.stream()
            .filter(Objects::nonNull)
            .collect(Collectors.joining(", "));
    }
}`,
    explanation: `Improvements made to the Java code:

1. **Null Safety**: Added input validation with null/blank checks, returning Optional.empty() instead of risking NullPointerException.

2. **Resource Management**: Implemented try-with-resources pattern ensuring Stream is properly closed, preventing resource leaks.

3. **Modern Java Streams**: Replaced manual string concatenation with Collectors.joining() for cleaner, more efficient code.

4. **Dependency Injection**: Constructor injection for UserRepository improves testability and follows SOLID principles.

5. **Constants**: Extracted magic numbers to named constants for better maintainability.

6. **Method References**: Used String::trim and String::toLowerCase for cleaner functional code.`,
  },
  cpp: {
    bugs: [
      {
        severity: 'critical',
        description: 'Memory leak - allocated memory never freed',
        line: 25,
      },
      {
        severity: 'high',
        description: 'Buffer overflow - no bounds checking on array access',
        line: 38,
      },
      {
        severity: 'medium',
        description: 'Use of deprecated function gets()',
        line: 12,
      },
    ],
    fixes: [
      {
        description: 'Use smart pointers instead of raw new/delete',
        code: 'std::unique_ptr<Resource> resource = std::make_unique<Resource>();',
      },
      {
        description: 'Add bounds checking or use std::vector::at()',
        code: 'if (index < vec.size()) {\n    return vec.at(index);\n}',
      },
      {
        description: 'Replace gets() with std::getline()',
        code: 'std::string line;\nstd::getline(std::cin, line);',
      },
    ],
    optimizedCode: `#include <iostream>
#include <vector>
#include <memory>
#include <string>
#include <algorithm>

class DataProcessor {
private:
    std::vector<int> data;
    static constexpr size_t MAX_SIZE = 10000;

public:
    DataProcessor() : data() {
        data.reserve(1024);
    }

    void addData(int value) {
        if (data.size() < MAX_SIZE) {
            data.push_back(value);
        }
    }

    double calculateAverage() const {
        if (data.empty()) return 0.0;
        return static_cast<double>(std::accumulate(data.begin(), data.end(), 0)) / data.size();
    }

    std::vector<int> getSortedCopy() const {
        std::vector<int> sorted = data;
        std::sort(sorted.begin(), sorted.end());
        return sorted;
    }
};`,
    explanation: `C++ code optimizations:

1. **Memory Safety**: Replaced raw pointers with std::unique_ptr for automatic memory management, eliminating memory leaks.

2. **Bounds Safety**: Used std::vector with size checks and .at() method which throws on out-of-bounds access.

3. **Modern C++ Features**: Used std::accumulate, std::sort algorithms instead of manual loops.

4. **Performance**: Added reserve() to prevent unnecessary reallocations, constexpr for compile-time constants.

5. **RAII**: Resource Acquisition Is Initialization pattern ensures proper cleanup.

6. **Type Safety**: Used static_cast instead of C-style casts for explicit, safe conversions.`,
  },
};

export function generateMockReview(language, code) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const baseResult = mockReviewResults[language] || mockReviewResults.javascript;
      resolve({
        ...baseResult,
        id: Date.now().toString(),
        timestamp: new Date().toISOString(),
        language,
        codeLength: code.length,
      });
    }, 1500 + Math.random() * 1000);
  });
}

export function loadHistory() {
  const saved = localStorage.getItem('codeReviewHistory');
  return saved ? JSON.parse(saved) : [];
}

export function saveToHistory(item) {
  const history = loadHistory();
  history.unshift(item);
  if (history.length > 50) history.pop();
  localStorage.setItem('codeReviewHistory', JSON.stringify(history));
  return history;
}

export function deleteFromHistory(id) {
  const history = loadHistory().filter(item => item.id !== id);
  localStorage.setItem('codeReviewHistory', JSON.stringify(history));
  return history;
}
