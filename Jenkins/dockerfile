
# Use Node.js 22 as the base image
FROM node:22-alpine

# Set working directory inside container
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install --omit=dev

# Copy application files
COPY . .

# Application port
EXPOSE 3000

# Start the application
CMD ["npm", "start"]
