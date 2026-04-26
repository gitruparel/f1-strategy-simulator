<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

$host = 'localhost';
$dbname = 'f1_simulator';
$username = 'root'; // default for local xampp/wamp
$password = ''; // default for local xampp/wamp

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
    // Set the PDO error mode to exception
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch(PDOException $e) {
    if ($e->getCode() == 1049) {
        // DB does NOT exist, handle gracefully or let the user know
        die(json_encode(["status" => "error", "message" => "Database 'f1_simulator' not found. Please import database.sql."]));
    }
    die(json_encode(["status" => "error", "message" => "Connection failed: " . $e->getMessage()]));
}
?>
