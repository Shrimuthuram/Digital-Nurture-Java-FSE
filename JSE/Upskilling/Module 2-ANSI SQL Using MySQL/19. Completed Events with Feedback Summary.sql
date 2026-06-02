SELECT 
    e.event_id,
    e.title AS event_title,
    (SELECT COUNT(r.registration_id) 
     FROM Registrations r 
     WHERE r.event_id = e.event_id) AS total_registrations,
    (SELECT ROUND(AVG(f.rating), 2) 
     FROM Feedback f 
     WHERE f.event_id = e.event_id) AS average_feedback_rating
FROM Events e
WHERE e.status = 'completed';