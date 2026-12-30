import {
  ExamQuestion,
  ExamQuestionEvaluation,
  ExamSummary,
  ExamTrack,
  SkillLevel,
} from '../types/sql';

export const EXAM_QUESTIONS: ExamQuestion[] = [
  // =========================================================================
  // BEGINNER BAND
  // =========================================================================
  {
    id: 'exam-q1',
    number: 1,
    band: 'Beginner',
    topic: 'SELECT Columns',
    activeTables: ['customers'],
    expectedColumns: ['full_name', 'country'],
    prompt:
      'Retrieve full_name and country for all customers from the customers table, ordered by customer_id ASC.',
    starterQuery: `SELECT
  full_name
  -- Add , country on the next line
FROM customers
ORDER BY customer_id ASC;`,
    solutionQuery: `SELECT
  full_name,
  country
FROM customers
ORDER BY customer_id ASC;`,
  },
  {
    id: 'exam-q2',
    number: 2,
    band: 'Beginner',
    topic: 'WHERE Filtering',
    activeTables: ['products'],
    expectedColumns: ['title', 'category', 'price'],
    prompt:
      'Return title, category, and price from products where category = \'Fiction\', ordered by product_id ASC.',
    starterQuery: `SELECT title, category, price
FROM products
-- Add WHERE category = 'Fiction'
ORDER BY product_id ASC;`,
    solutionQuery: `SELECT title, category, price
FROM products
WHERE category = 'Fiction'
ORDER BY product_id ASC;`,
  },
  {
    id: 'exam-q3',
    number: 3,
    band: 'Beginner',
    topic: 'LIKE Pattern Matching',
    activeTables: ['products'],
    expectedColumns: ['title', 'author'],
    prompt:
      'Find all books whose author starts with \'Elena\' using LIKE. Return title and author, ordered by product_id ASC.',
    starterQuery: `SELECT title, author
FROM products
-- Add WHERE author LIKE 'Elena%'
ORDER BY product_id ASC;`,
    solutionQuery: `SELECT title, author
FROM products
WHERE author LIKE 'Elena%'
ORDER BY product_id ASC;`,
  },
  {
    id: 'exam-q4',
    number: 4,
    band: 'Beginner',
    topic: 'ORDER BY & LIMIT',
    activeTables: ['products'],
    expectedColumns: ['title', 'price'],
    prompt:
      'Return the 3 cheapest books from the products table. Show title and price, ordered by price ASC.',
    starterQuery: `SELECT title, price
FROM products
-- Add ORDER BY price ASC and LIMIT 3;`,
    solutionQuery: `SELECT title, price
FROM products
ORDER BY price ASC
LIMIT 3;`,
  },
  {
    id: 'exam-q5',
    number: 5,
    band: 'Beginner',
    topic: 'GROUP BY with COUNT',
    activeTables: ['employees'],
    expectedColumns: ['dept_id', 'headcount'],
    prompt:
      'Count how many employees work in each department. Return dept_id and COUNT(*) AS headcount from employees, grouped by dept_id and ordered by dept_id ASC.',
    starterQuery: `SELECT
  dept_id
  -- Add , COUNT(*) AS headcount
FROM employees
GROUP BY dept_id
ORDER BY dept_id ASC;`,
    solutionQuery: `SELECT
  dept_id,
  COUNT(*) AS headcount
FROM employees
GROUP BY dept_id
ORDER BY dept_id ASC;`,
  },

  // =========================================================================
  // INTERMEDIATE BAND
  // =========================================================================
  {
    id: 'exam-q6',
    number: 6,
    band: 'Intermediate',
    topic: 'INNER JOIN',
    activeTables: ['employees', 'departments'],
    expectedColumns: ['full_name', 'dept_name'],
    prompt:
      'Join employees (e) and departments (d) on e.dept_id = d.dept_id. Return e.full_name and d.dept_name, ordered by e.emp_id ASC.',
    starterQuery: `SELECT
  e.full_name
  -- Add , d.dept_name
FROM employees e
-- Add INNER JOIN departments d ON e.dept_id = d.dept_id
ORDER BY e.emp_id ASC;`,
    solutionQuery: `SELECT
  e.full_name,
  d.dept_name
FROM employees e
INNER JOIN departments d ON e.dept_id = d.dept_id
ORDER BY e.emp_id ASC;`,
  },
  {
    id: 'exam-q7',
    number: 7,
    band: 'Intermediate',
    topic: 'LEFT JOIN with IS NULL',
    activeTables: ['products', 'order_items'],
    expectedColumns: ['product_id', 'title'],
    prompt:
      'Find any products that have never been ordered by filtering for missing matches after the LEFT JOIN. Return p.product_id and p.title, ordered by p.product_id ASC.',
    starterQuery: `SELECT p.product_id, p.title
FROM products p
LEFT JOIN order_items oi ON p.product_id = oi.product_id
-- Add WHERE oi.item_id IS NULL
ORDER BY p.product_id ASC;`,
    solutionQuery: `SELECT p.product_id, p.title
FROM products p
LEFT JOIN order_items oi ON p.product_id = oi.product_id
WHERE oi.item_id IS NULL
ORDER BY p.product_id ASC;`,
  },
  {
    id: 'exam-q8',
    number: 8,
    band: 'Intermediate',
    topic: 'CASE WHEN',
    activeTables: ['products'],
    expectedColumns: ['title', 'price', 'price_label'],
    prompt:
      'Return title, price, and a price_label column from products: \'Affordable\' when price < 25 and \'Standard\' otherwise. Order by product_id ASC.',
    starterQuery: `SELECT
  title,
  price
  -- Add CASE WHEN price < 25 THEN 'Affordable' ELSE 'Standard' END AS price_label
FROM products
ORDER BY product_id ASC;`,
    solutionQuery: `SELECT
  title,
  price,
  CASE
    WHEN price < 25 THEN 'Affordable'
    ELSE 'Standard'
  END AS price_label
FROM products
ORDER BY product_id ASC;`,
  },
  {
    id: 'exam-q9',
    number: 9,
    band: 'Intermediate',
    topic: 'Scalar Subquery',
    activeTables: ['employees'],
    expectedColumns: ['full_name', 'salary'],
    prompt:
      'Find all employees whose salary is greater than (>) the average salary of all employees. Return full_name and salary, ordered by salary DESC.',
    starterQuery: `SELECT full_name, salary
FROM employees
-- Add WHERE salary > (SELECT AVG(salary) FROM employees)
ORDER BY salary DESC;`,
    solutionQuery: `SELECT full_name, salary
FROM employees
WHERE salary > (
  SELECT AVG(salary)
  FROM employees
)
ORDER BY salary DESC;`,
  },
  {
    id: 'exam-q10',
    number: 10,
    band: 'Intermediate',
    topic: 'Common Table Expression (WITH / CTE)',
    activeTables: ['order_items'],
    expectedColumns: ['order_id', 'line_items'],
    prompt:
      'Using the order_counts CTE provided, return order_id and line_items for orders with line_items >= 2, ordered by order_id ASC.',
    starterQuery: `WITH order_counts AS (
  SELECT
    order_id,
    COUNT(*) AS line_items
  FROM order_items
  GROUP BY order_id
)
SELECT
  order_id,
  line_items
FROM order_counts
-- Add WHERE line_items >= 2
ORDER BY order_id ASC;`,
    solutionQuery: `WITH order_counts AS (
  SELECT
    order_id,
    COUNT(*) AS line_items
  FROM order_items
  GROUP BY order_id
)
SELECT
  order_id,
  line_items
FROM order_counts
WHERE line_items >= 2
ORDER BY order_id ASC;`,
  },

  // =========================================================================
  // ADVANCED BAND
  // =========================================================================
  {
    id: 'exam-q11',
    number: 11,
    band: 'Advanced',
    topic: 'ROW_NUMBER Window Function',
    activeTables: ['products'],
    expectedColumns: ['title', 'price', 'price_rank'],
    prompt:
      'Number all books from most expensive to least expensive using ROW_NUMBER() OVER (ORDER BY price DESC) AS price_rank. Return title, price, and price_rank, ordered by price_rank ASC.',
    starterQuery: `SELECT
  title,
  price
  -- Add , ROW_NUMBER() OVER (ORDER BY price DESC) AS price_rank
FROM products
ORDER BY price DESC;`,
    solutionQuery: `SELECT
  title,
  price,
  ROW_NUMBER() OVER (ORDER BY price DESC) AS price_rank
FROM products
ORDER BY price_rank ASC;`,
  },
  {
    id: 'exam-q12',
    number: 12,
    band: 'Advanced',
    topic: 'Running Total (SUM OVER)',
    activeTables: ['orders', 'order_items'],
    expectedColumns: ['order_month', 'monthly_revenue', 'running_total'],
    prompt:
      'Using the monthly CTE provided, add a running_total column using SUM(monthly_revenue) OVER (ORDER BY order_month ASC). Return order_month, monthly_revenue, and running_total, ordered by order_month ASC.',
    starterQuery: `WITH monthly AS (
  SELECT
    substr(o.order_date, 1, 7) AS order_month,
    ROUND(SUM(oi.quantity * oi.unit_price), 2) AS monthly_revenue
  FROM orders o
  INNER JOIN order_items oi ON o.order_id = oi.order_id
  WHERE o.status = 'Completed'
  GROUP BY substr(o.order_date, 1, 7)
)
SELECT
  order_month,
  monthly_revenue
  -- Add , SUM(monthly_revenue) OVER (ORDER BY order_month ASC) AS running_total
FROM monthly
ORDER BY order_month ASC;`,
    solutionQuery: `WITH monthly AS (
  SELECT
    substr(o.order_date, 1, 7) AS order_month,
    ROUND(SUM(oi.quantity * oi.unit_price), 2) AS monthly_revenue
  FROM orders o
  INNER JOIN order_items oi ON o.order_id = oi.order_id
  WHERE o.status = 'Completed'
  GROUP BY substr(o.order_date, 1, 7)
)
SELECT
  order_month,
  monthly_revenue,
  SUM(monthly_revenue) OVER (ORDER BY order_month ASC) AS running_total
FROM monthly
ORDER BY order_month ASC;`,
  },
  {
    id: 'exam-q13',
    number: 13,
    band: 'Advanced',
    topic: 'Previous Row Comparison (LAG)',
    activeTables: ['orders', 'order_items'],
    expectedColumns: ['order_month', 'monthly_revenue', 'prev_month_revenue'],
    prompt:
      'Using the monthly CTE provided, add prev_month_revenue using LAG(monthly_revenue) OVER (ORDER BY order_month ASC). Return order_month, monthly_revenue, and prev_month_revenue, ordered by order_month ASC.',
    starterQuery: `WITH monthly AS (
  SELECT
    substr(o.order_date, 1, 7) AS order_month,
    ROUND(SUM(oi.quantity * oi.unit_price), 2) AS monthly_revenue
  FROM orders o
  INNER JOIN order_items oi ON o.order_id = oi.order_id
  WHERE o.status = 'Completed'
  GROUP BY substr(o.order_date, 1, 7)
)
SELECT
  order_month,
  monthly_revenue
  -- Add , LAG(monthly_revenue) OVER (ORDER BY order_month ASC) AS prev_month_revenue
FROM monthly
ORDER BY order_month ASC;`,
    solutionQuery: `WITH monthly AS (
  SELECT
    substr(o.order_date, 1, 7) AS order_month,
    ROUND(SUM(oi.quantity * oi.unit_price), 2) AS monthly_revenue
  FROM orders o
  INNER JOIN order_items oi ON o.order_id = oi.order_id
  WHERE o.status = 'Completed'
  GROUP BY substr(o.order_date, 1, 7)
)
SELECT
  order_month,
  monthly_revenue,
  LAG(monthly_revenue) OVER (ORDER BY order_month ASC) AS prev_month_revenue
FROM monthly
ORDER BY order_month ASC;`,
  },
  {
    id: 'exam-q14',
    number: 14,
    band: 'Advanced',
    topic: 'Correlated EXISTS Subquery',
    activeTables: ['customers', 'orders'],
    expectedColumns: ['customer_id', 'full_name'],
    prompt:
      'Use EXISTS to find all customers who have placed at least one order. Return c.customer_id and c.full_name, ordered by c.customer_id ASC.',
    starterQuery: `SELECT
  c.customer_id,
  c.full_name
FROM customers c
-- Add WHERE EXISTS (SELECT 1 FROM orders o WHERE o.customer_id = c.customer_id)
ORDER BY c.customer_id ASC;`,
    solutionQuery: `SELECT
  c.customer_id,
  c.full_name
FROM customers c
WHERE EXISTS (
  SELECT 1
  FROM orders o
  WHERE o.customer_id = c.customer_id
)
ORDER BY c.customer_id ASC;`,
  },
  {
    id: 'exam-q15',
    number: 15,
    band: 'Advanced',
    topic: 'CTE with Overall Window SUM',
    activeTables: ['employees'],
    expectedColumns: ['dept_id', 'total_salary', 'company_total'],
    prompt:
      'Using the dept_salaries CTE provided, return dept_id, total_salary, and SUM(total_salary) OVER () AS company_total, ordered by dept_id ASC.',
    starterQuery: `WITH dept_salaries AS (
  SELECT
    dept_id,
    SUM(salary) AS total_salary
  FROM employees
  GROUP BY dept_id
)
SELECT
  dept_id,
  total_salary
  -- Add , SUM(total_salary) OVER () AS company_total
FROM dept_salaries
ORDER BY dept_id ASC;`,
    solutionQuery: `WITH dept_salaries AS (
  SELECT
    dept_id,
    SUM(salary) AS total_salary
  FROM employees
  GROUP BY dept_id
)
SELECT
  dept_id,
  total_salary,
  SUM(total_salary) OVER () AS company_total
FROM dept_salaries
ORDER BY dept_id ASC;`,
  },
];

export function generateCertificateId(): string {
  const year = new Date().getFullYear();
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let part1 = '';
  let part2 = '';
  for (let i = 0; i < 4; i += 1) {
    part1 += alphabet[Math.floor(Math.random() * alphabet.length)];
    part2 += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `SQLP-${year}-${part1}-${part2}`;
}

export function gradeExamEvaluations(
  evaluations: ExamQuestionEvaluation[],
  learnerName: string,
  examTrack: ExamTrack = 'full'
): ExamSummary {
  const beginnerScore = evaluations.filter(
    (e) => e.band === 'Beginner' && e.passed
  ).length;
  const intermediateScore = evaluations.filter(
    (e) => e.band === 'Intermediate' && e.passed
  ).length;
  const advancedScore = evaluations.filter(
    (e) => e.band === 'Advanced' && e.passed
  ).length;

  let beginnerPassed = false;
  let intermediatePassed = false;
  let advancedPassed = false;
  let awardedLevel: SkillLevel | null = null;

  if (examTrack === 'full') {
    beginnerPassed = beginnerScore >= 4;
    intermediatePassed = beginnerPassed && intermediateScore >= 4;
    advancedPassed = intermediatePassed && advancedScore >= 4;

    if (advancedPassed) {
      awardedLevel = 'Advanced';
    } else if (intermediatePassed) {
      awardedLevel = 'Intermediate';
    } else if (beginnerPassed) {
      awardedLevel = 'Beginner';
    }
  } else if (examTrack === 'Beginner') {
    beginnerPassed = beginnerScore >= 4;
    awardedLevel = beginnerPassed ? 'Beginner' : null;
  } else if (examTrack === 'Intermediate') {
    intermediatePassed = intermediateScore >= 4;
    awardedLevel = intermediatePassed ? 'Intermediate' : null;
  } else if (examTrack === 'Advanced') {
    advancedPassed = advancedScore >= 4;
    awardedLevel = advancedPassed ? 'Advanced' : null;
  }

  return {
    completedAt: new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }),
    certificateId: generateCertificateId(),
    learnerName: learnerName.trim(),
    examTrack,
    beginnerScore,
    intermediateScore,
    advancedScore,
    beginnerPassed,
    intermediatePassed,
    advancedPassed,
    awardedLevel,
    evaluations,
  };
}
