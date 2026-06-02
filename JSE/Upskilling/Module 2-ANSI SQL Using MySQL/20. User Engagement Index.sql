SELECT 
    u.user_id,
    u.full_name AS user_name,
    COALESCE(reg.reg_count, 0) AS events_registered,
    COALESCE(feed.feed_count, 0) AS feedback_submitted
FROM Users u
LEFT JOIN (
    SELECT user_id, COUNT(registration_id) AS reg_count 
    FROM Registrations 
    GROUP BY user_id
) reg ON u.user_id = reg.user_id
LEFT JOIN (
    SELECT user_id, COUNT(feedback_id) AS feed_count 
    FROM Feedback 
    GROUP BY user_id
) feed ON u.user_id = feed.user_id;