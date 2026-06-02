SELECT 
    speaker_name,
    COUNT(session_id) AS total_sessions_conducted
FROM Sessions
GROUP BY speaker_name
HAVING COUNT(session_id) > 1;