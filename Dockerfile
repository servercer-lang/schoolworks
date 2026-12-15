FROM node:20-slim

# Create non-root user (UID 1000) required by Hugging Face Spaces
RUN useradd -m -u 1000 user

WORKDIR /app

# Install production dependencies first (cached layer)
COPY --chown=user:user package*.json ./
RUN npm install --omit=dev

# Copy the rest of your app
COPY --chown=user:user . .

USER user
ENV HOME=/home/user
ENV NODE_ENV=production
ENV PORT=7860

EXPOSE 7860

CMD ["npm", "start"]