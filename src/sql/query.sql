-- ======================
-- JOIN QUERY
-- ======================

SELECT
    e.employee_name AS "Employee Name",
    d.department_name AS "Department Name",
    s.spending_date AS "Spending Date",
    s.value AS "Spending Value"
FROM spendings s
JOIN employees e
    ON e.employee_id = s.employee_id
JOIN departments d
    ON d.department_id = e.department_id
ORDER BY s.value ASC;

-- ======================
-- REPORT 2020 - 2025
-- ======================

SELECT
    spending_date,
    value
FROM spendings
WHERE
    spending_date >= '2020-01-01'
    AND spending_date <= '2025-12-31'
ORDER BY spending_date;

-- ======================
-- REPORT WITH VALUE FILTER
-- ======================

SELECT
    spending_date,
    value
FROM spendings
WHERE
    spending_date >= '2020-01-01'
    AND spending_date <= '2025-12-31'
    AND value BETWEEN 10000 AND 300000
ORDER BY spending_date;