# Project Nexus SOC - Advanced CTF Challenge 🎯

Welcome to the **Nexus SOC** CTF Challenge. This is an advanced-level, black-box Capture The Flag scenario designed to test multiple cybersecurity disciplines.

## 📖 Backstory
Nexus Corp is developing a next-generation Security Operations Center (SOC) management panel. The system is currently in beta. Rumor has it that the developers were a bit sloppy during the initial deployment, leaving behind some critical footprints. 

Your objective is to fully compromise the Nexus SOC panel, gain Remote Code Execution (RCE), and retrieve the ultimate flag.

## 🚀 Deployment (Docker)

To host this challenge yourself, you only need Docker and Docker Compose installed.

1. Clone this repository.
2. Run the following command in the root directory:
   ```bash
   docker-compose up -d
   ```
3. The CTF will be accessible at: `http://localhost:8080`

## 🎯 Objectives
- Gain initial access or gather critical information.
- Escalate privileges to become a SOC Admin.
- Achieve Remote Code Execution (RCE) on the underlying server.
- The true flag is stored in the environment variables (accessible via RCE). Format: `CTF{...}`

*Note: There might be some fake flags lying around. Don't be fooled!*

## 🛠️ Built With
- Node.js (Express)
- Nunjucks
- JSON Web Tokens (JWT)
- Docker

## ⚠️ Warning
This application contains intentional and critical security vulnerabilities. **DO NOT** deploy this on a public-facing server without proper isolation (like a highly restricted network). It is designed solely for educational and CTF purposes.

Happy Hacking! 💻🐱‍💻
