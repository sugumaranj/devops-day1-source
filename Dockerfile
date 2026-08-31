# Day 1 - Module 4: Dockerfile for Static HTML/CSS/JS Application

# Use lightweight Nginx web server base image
FROM nginx:alpine

# Copy static web asset files to Nginx default html web root directory
COPY index.html /usr/share/nginx/html/index.html
COPY styles.css /usr/share/nginx/html/styles.css
COPY app.js /usr/share/nginx/html/app.js

# Expose HTTP port 80
EXPOSE 80

# Start Nginx web server in foreground
CMD ["nginx", "-g", "daemon off;"]
