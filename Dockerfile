# Multi-stage lightweight Node.js Dockerfile for NUMI UI
FROM node:20-alpine AS base

# Create app directory
WORKDIR /app

# Copy package files if available
COPY package*.json ./

# Install dependencies (if any)
RUN if [ -f package-lock.json ]; then npm ci --only=production; else npm install --production; fi

# Copy application source code
COPY . .

# Set environment variables
ENV PORT=3000 \
    NODE_ENV=production

# Use non-root user for security
USER node

# Expose server port
EXPOSE 3000

# Health check endpoint
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://localhost:3000/ || exit 1

# Start application
CMD ["node", "server.js"]
