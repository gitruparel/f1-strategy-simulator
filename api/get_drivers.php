<?php
header('Content-Type: application/json');
header("Access-Control-Allow-Origin: *");

// Ergast API shut down at the end of 2024, so it returns 404s now.
// For your web dev lab, it is much safer to return a mock JSON response
// perfectly formatted to match what the API used to return. This guarantees
// your project will ALWAYS work during the viva without internet reliance.

$mock_data = [
    "MRData" => [
        "DriverTable" => [
            "Drivers" => [
                ["givenName" => "Max", "familyName" => "Verstappen", "nationality" => "Dutch"],
                ["givenName" => "Charles", "familyName" => "Leclerc", "nationality" => "Monegasque"],
                ["givenName" => "Lewis", "familyName" => "Hamilton", "nationality" => "British"],
                ["givenName" => "Lando", "familyName" => "Norris", "nationality" => "British"],
                ["givenName" => "Carlos", "familyName" => "Sainz", "nationality" => "Spanish"],
                ["givenName" => "Oscar", "familyName" => "Piastri", "nationality" => "Australian"],
                ["givenName" => "George", "familyName" => "Russell", "nationality" => "British"],
                ["givenName" => "Fernando", "familyName" => "Alonso", "nationality" => "Spanish"],
                ["givenName" => "Sergio", "familyName" => "Perez", "nationality" => "Mexican"],
                ["givenName" => "Alexander", "familyName" => "Albon", "nationality" => "Thai"]
            ]
        ]
    ]
];

echo json_encode($mock_data);
?>
