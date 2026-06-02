SELECT 
    e.city AS event_city[cite: 6],
    ROUND(AVG(f.rating), 2) AS average_rating[cite: 11],
    COUNT(f.feedback_id) AS total_feedback_submissions [cite: 11]
FROM Events e [cite: 6]
JOIN Feedback f ON e.event_id = f.event_id [cite: 6, 11]
GROUP BY e.city[cite: 6];