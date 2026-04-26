<?php
require_once 'db.php';
header('Content-Type: application/json');

// Get POST data
$username = $_POST['username'] ?? '';
$tire_type = $_POST['tire_type'] ?? '';
$pit_lap = $_POST['pit_lap'] ?? 0;
$weather = $_POST['weather'] ?? '';
$total_time = $_POST['total_time'] ?? 0;

// Simple validation
if (empty($username) || empty($tire_type) || empty($weather) || $pit_lap <= 0 || $total_time <= 0) {
    echo json_encode(["status" => "error", "message" => "Invalid input data."]);
    exit;
}

try {
    $stmt = $pdo->prepare("INSERT INTO strategies (username, tire_type, pit_lap, weather, total_time) VALUES (:username, :tire_type, :pit_lap, :weather, :total_time)");
    $stmt->execute([
        ':username' => htmlspecialchars($username),
        ':tire_type' => htmlspecialchars($tire_type),
        ':pit_lap' => htmlspecialchars($pit_lap),
        ':weather' => htmlspecialchars($weather),
        ':total_time' => (float)$total_time
    ]);

    echo json_encode(["status" => "success", "message" => "Strategy saved successfully!"]);
} catch (PDOException $e) {
    echo json_encode(["status" => "error", "message" => "Database error: " . $e->getMessage()]);
}
?>
