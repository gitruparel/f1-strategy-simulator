<?php
require_once 'db.php';
header('Content-Type: application/json');

try {
    // Get top 5 fastest strategies
    $stmt = $pdo->query("SELECT username, tire_type, pit_lap, weather, total_time, created_at FROM strategies ORDER BY total_time ASC LIMIT 5");
    $leaderboard = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode(["status" => "success", "data" => $leaderboard]);
} catch (PDOException $e) {
    echo json_encode(["status" => "error", "message" => "Database error: " . $e->getMessage()]);
}
?>
