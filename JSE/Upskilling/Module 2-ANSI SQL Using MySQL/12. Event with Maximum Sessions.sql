SELECT 
    e.event_id[cite: 6],
    e.title AS event_title[cite: 6],
    COUNT(s.session_id) AS session_count [cite: 8]
FROM Events e [cite: 6]
JOIN Sessions s ON e.event_id = s.event_id [cite: 6, 8]
GROUP BY e.event_id, e.title [cite: 6]
HAVING COUNT(s.session_id) = (
    SELECT COUNT(session_id) 
    FROM Sessions 
    GROUP BY event_id 
    ORDER BY COUNT(session_id) DESC 
    LIMIT 1
);