-- F1 Race Strategy Simulator Database Init
CREATE DATABASE IF NOT EXISTS f1_simulator;
USE f1_simulator;

CREATE TABLE IF NOT EXISTS strategies (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(255) NOT NULL,
    tire_type VARCHAR(50) NOT NULL,
    pit_lap INT NOT NULL,
    weather VARCHAR(50) NOT NULL,
    total_time FLOAT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
