This project is a simple authentication system where users can signup and login using email. It uses OTP for verifying the user and JWT for keeping the session secure. The OTP is sent to user email using Nodemailer, and it expires in few minutes for safety. JWT token is used to protect routes and make sure only authorized users can access. Its easy to setup and good for learning how OTP and token based authentication works together.
I am using node-mailer package for email services .
you need to change your email and custom <app-password> in services->otp_service.js file
