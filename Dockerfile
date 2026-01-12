# 1. Базовый образ
FROM node:20-alpine

# 2. Рабочая папка
WORKDIR /app

# 3. Копируем package файлы
COPY package*.json ./

# 4. Устанавливаем зависимости
RUN npm install

# 5. Копируем весь проект
COPY . .

# 6. Сборка NestJS
RUN npm run build

# 7. Открываем порт
EXPOSE 3000

# 8. Запуск приложения
CMD ["node", "dist/main.js"]
