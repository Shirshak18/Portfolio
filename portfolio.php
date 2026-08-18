
<?php
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $fromEmail = $_POST['user_email'];
    $message = $_POST['user_message'];

    $to = "shirshakofficial18@gmail.com.com";       // <-- Change this to your email
    $subject = "New message from your website";
    $headers = "From: " . $fromEmail;

    mail($to, $subject, $message, $headers);

    echo "Your message has been sent!";
}
?>
