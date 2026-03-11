
FROM node:20-alpine
RUN apk add --no-cache \
    bash \
    git \
    python3 \
    make \
    g++

WORKDIR /app

COPY package*.json ./
RUN npm install


COPY . .

EXPOSE 8081

CMD ["npx", "react-native", "start", \
     "--host", "0.0.0.0", \
     "--port", "8081", \
     "--reset-cache"]