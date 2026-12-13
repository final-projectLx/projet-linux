
# Use the official PHP image with Apache
FROM php:8.4-apache

# Copy website source files into Apache's document root so Apache can serve them to visitors
COPY site/ /var/www/html/

# Expose Apache port
EXPOSE 80
