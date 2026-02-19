<?php
// Start session
session_start();

// Include database connection
require_once('connect.php');

// Array to store validation errors
$errmsg_arr = array();
$errflag = false;

// Sanitize function
function clean($str) {
    return trim($str);
}

// Sanitize POST values
$login = isset($_POST['username']) ? clean($_POST['username']) : '';
$password = isset($_POST['password']) ? clean($_POST['password']) : '';

// Input validations
if ($login == '') {
    $errmsg_arr[] = 'Username missing';
    $errflag = true;
}
if ($password == '') {
    $errmsg_arr[] = 'Password missing';
    $errflag = true;
}

// If there are validation errors, redirect back to login
if ($errflag) {
    $_SESSION['ERRMSG_ARR'] = $errmsg_arr;
    session_write_close();
    header("location: index.php");
    exit();
}

// Query with prepared statements to prevent SQL injection
try {
    $stmt = $db->prepare("SELECT * FROM user WHERE username = :username AND password = :password");
    $stmt->execute([
        ':username' => $login,
        ':password' => $password
    ]);

    $member = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($member) {
        // Login successful
        session_regenerate_id(true);
        $_SESSION['SESS_MEMBER_ID'] = $member['id'];
        $_SESSION['SESS_FIRST_NAME'] = $member['name'];
        $_SESSION['SESS_LAST_NAME'] = $member['position'];
        $_SESSION['SESS_PRO_PIC'] = $member['profImage'];
        session_write_close();
        header("location: main/index.php");
        exit();
    } else {
        // Login failed
        $_SESSION['ERRMSG_ARR'] = ['Invalid username or password'];
        session_write_close();
        header("location: index.php");
        exit();
    }
} catch (PDOException $e) {
    die("Database error: " . $e->getMessage());
}
?>
