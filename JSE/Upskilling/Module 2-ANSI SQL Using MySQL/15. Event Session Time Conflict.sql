SELECT 
    s1.event_id[cite: 8],
    s1.session_id AS session_id_a[cite: 8],
    s1.title AS session_title_a[cite: 8],
    s2.session_id AS session_id_b[cite: 8],
    s2.title AS session_title_b[cite: 8],
    s1.start_time AS start_a[cite: 8],
    s1.end_time AS end_a[cite: 8],
    s2.start_time AS start_b[cite: 8],
    s2.end_time AS end_b [cite: 8]
FROM Sessions s1 [cite: 8]
JOIN Sessions s2 ON s1.event_id = s2.event_id [cite: 8] 
  AND s1.session_id < s2.session_id [cite: 8]
WHERE s1.start_time < s2.end_time 
  AND s1.end_time > s2.start_time;