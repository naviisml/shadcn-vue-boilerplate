# Use official Node image
FROM node:20

# Set working directory
WORKDIR /var/www

# Copy project files
COPY . .

# Install dependencies
RUN npm update

# Expose dev server port
EXPOSE 5173

# Run Vue dev server
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
