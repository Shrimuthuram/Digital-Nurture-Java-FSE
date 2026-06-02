SELECT 
    user_id,
    full_name,
    email,
    registration_date
FROM Users
WHERE registration_date >= CURDATE() - INTERVAL 30 DAY
  AND NOT EXISTS (
      SELECT 1 
      FROM Registrations 
      WHERE Registrations.user_id = Users.user_id
  );