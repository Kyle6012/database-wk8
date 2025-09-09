-- techpm.sql
-- Project Management Database Schema

CREATE DATABASE IF NOT EXISTS techpm_db CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE techpm_db;

-- Users
CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    role ENUM('developer','manager','admin') DEFAULT 'developer',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Projects
CREATE TABLE IF NOT EXISTS projects (
    project_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    start_date DATE,
    end_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- project members Many-to-Many between users and projects
CREATE TABLE IF NOT EXISTS project_members (
    user_id INT NOT NULL,
    project_id INT NOT NULL,
    role_in_project ENUM('contributor','lead','reviewer') DEFAULT 'contributor',
    PRIMARY KEY (user_id, project_id),
    FOREIGN KEY (user_id) REFERENCES users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (project_id) REFERENCES projects(project_id) ON DELETE CASCADE
);

-- Tasks
CREATE TABLE IF NOT EXISTS tasks (
    task_id INT AUTO_INCREMENT PRIMARY KEY,
    project_id INT NOT NULL,
    assigned_to INT,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    status ENUM('todo','in_progress','done','blocked') DEFAULT 'todo',
    priority ENUM('low','medium','high') DEFAULT 'medium',
    due_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (project_id) REFERENCES projects(project_id) ON DELETE CASCADE,
    FOREIGN KEY (assigned_to) REFERENCES users(user_id) ON DELETE SET NULL
);

-- data
INSERT INTO users (name, email, role) VALUES
('Meshack Bahati', 'baha@techpm.com', 'manager'),
('Kyle Baraka', 'kyle@techpm.com', 'developer')
ON DUPLICATE KEY UPDATE email=email;

INSERT INTO projects (name, description, start_date) VALUES
('AI Research Tool', 'Developing ML pipeline', '2025-09-01'),
('DevOps Dashboard', 'Automating CI/CD workflows', '2025-09-05')
ON DUPLICATE KEY UPDATE name=name;
