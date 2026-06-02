SELECT 
    e.event_id[cite: 6],
    e.title AS event_title[cite: 6],
    COUNT(r.registration_id) AS total_registrations [cite: 10]
FROM Events e [cite: 6]
JOIN Registrations r ON e.event_id = r.event_id [cite: 6, 10]
GROUP BY e.event_id, e.title [cite: 6]
ORDER BY total_registrations DESC
LIMIT 3;