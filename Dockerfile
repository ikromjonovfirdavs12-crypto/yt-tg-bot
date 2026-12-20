FROM node:22-slim

# Install ffmpeg, python3, pip, curl, ca-certificates, and latest yt-dlp[default] (includes yt-dlp-ejs!)
RUN apt-get update && apt-get install -y --no-install-recommends \
    ffmpeg \
    python3 \
    python3-pip \
    curl \
    ca-certificates \
    && pip3 install --no-cache-dir --break-system-packages -U "yt-dlp[default]" \
    && yt-dlp --version \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json bot.mjs bot_avatar.png ./

ENV KEEP_FILES=false
ENV NODE_ENV=production

CMD ["node", "bot.mjs"]
