# 🌱 Organick – Full-Stack E-Commerce Application

## Overview

Organick is a full-stack e-commerce web application focused on organic and agricultural products. It combines a React frontend with a Django backend to provide an interactive online shopping experience.

## Features

Shopping & Product Management

Dynamic product catalog powered by a REST API

Detailed product pages

Product filtering

Product ratings

Product pagination

Shopping cart functionality

Add and remove products from favorites (wishlist)

Checkout and delivery interface

User Authentication

User registration

User login and logout

User account interface

Additional Features

Blog section

Blog creation

Recipe catalog and recipe details

Contact page

Team and service pages

Responsive design for desktop and mobile devices

Backend Features

Django REST API

SQLite database integration

Django administration panel

Product and media management

Environment variable configuration for sensitive credentials

Redux state management on the frontend
## Getting Started

Clone the repository:

```bash
git clone https://github.com/aitajmammadova/Agriculture.git
cd Agriculture
```

### Backend Setup

```bash
python -m venv venv
```

Activate the virtual environment on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file in the root directory:

```env
SECRET_KEY=your_django_secret_key
```

Run database migrations and start the server:

```bash
python manage.py migrate
python manage.py runserver 1313
```

### Frontend Setup

Open a separate terminal:

```bash
npm install
npm run dev
```

## Local Development

- Frontend: http://localhost:5173
- Backend: http://localhost:1313

## Project Status

Currently under development and being prepared for online deployment.

## Author

GitHub: [aitajmammadova](https://github.com/aitajmammadova)