
# Use the official PHP image with Apache
FROM php:8.4-apache

# Copy website files into Apache's public directory
COPY site/ /var/www/html/

# Expose Apache port
EXPOSE 80
