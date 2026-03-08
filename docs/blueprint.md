# **App Name**: ATM SecureNet

## Core Features:

- Secure Login Interface: User interface for entering 16-digit card number and 4-digit PIN with real-time client-side validation and masked input for PIN. Integrates with Next.js API routes for secure backend communication.
- Backend Authentication API: Next.js API endpoint to securely validate provided card number and hashed PIN against a MySQL database. Utilizes parameterized queries to prevent SQL injection.
- Intelligent OTP Generation: Upon successful login, a generative AI tool creates a unique, 6-digit One-Time Password (OTP). For MVP, this OTP can be displayed to the user for demonstration, with a future goal of integration with a messaging service for delivery.
- OTP Verification: A dedicated page and Next.js API endpoint for users to enter and verify the generated 6-digit OTP, ensuring an additional layer of security before full system access.
- Session Management: Backend handling of user sessions after successful OTP verification, securing authenticated access to the ATM dashboard.
- Account Security Measures: System to track failed login attempts per account. Displays error messages for invalid credentials and automatically locks an account after 3 failed attempts, updating its status in the MySQL database.

## Style Guidelines:

- Color Palette based on concepts of security, reliability, and professionalism. The scheme is dark to convey a modern, robust feel. Primary interactive elements will use a sophisticated blue. (Primary: #4D7BDB, Background: #181A1D, Accent: #994DBB).
- Body and headline font: 'Inter' (sans-serif) for its modern, clean, and highly readable characteristics, suitable for conveying clarity and information efficiently in a functional application.
- Utilize clear and recognizable security-focused icons for feedback, such as lock icons for account status, checkmarks for success, and 'X' symbols for errors.
- Minimalistic and focused layouts for forms and verification steps, prioritizing clarity and ease of use, with central alignment and sufficient whitespace to avoid visual clutter.
- Subtle visual feedback animations for input validation, form submission states, and successful redirection, ensuring a smooth and responsive user experience without distraction.