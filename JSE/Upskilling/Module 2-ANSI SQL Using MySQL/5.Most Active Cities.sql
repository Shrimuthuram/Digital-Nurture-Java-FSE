SELECT 
    u.city,
    COUNT(DISTINCT r.registration_id) AS total_distinct_registrations
FROM Users u
JOIN Registrations r ON u.user_id = r.user_id
GROUP BY u.city
ORDER BY total_distinct_registrations DESC
LIMIT 5;