FROM node:18-alpine

WORKDIR /app

COPY src/package*.json ./
RUN npm install

COPY src/ .

# The flag is provided via docker-compose environment variable
# But we also put a fake flag to troll them if they get local file read but not RCE
RUN echo "CTF{n0p3_th1s_1s_th3_f4k3_fl4g_try_rc3}" > /flag.txt

EXPOSE 3000

CMD ["node", "app.js"]
