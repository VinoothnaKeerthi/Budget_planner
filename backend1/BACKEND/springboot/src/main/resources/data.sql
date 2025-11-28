-- Insert sample data for users
INSERT INTO users (id, username, password, email) VALUES
(1, 'john_doe', 'password123', 'john@example.com'),
(2, 'jane_doe', 'password456', 'jane@example.com');

-- Insert sample data for expenses
INSERT INTO expenses (id, user_id, amount, description, date) VALUES
(1, 1, 50.00, 'Groceries', '2023-10-01'),
(2, 1, 20.00, 'Transport', '2023-10-02'),
(3, 2, 100.00, 'Utilities', '2023-10-03');