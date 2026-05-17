# Developer Manual

## Overview

Music Trends Dashboard is a web application that allows users to explore trending music data using the OpenWhyd API. Users can view trending tracks, search and browse tracks, and save tracks into a database for later viewing.

---

## Installation

### Clone the Repository

```bash
git clone https://github.com/Gabby-Malagari/INST377-Final-Project.git
```

### Navigate into the Project Directory

```bash
cd INST377-Final-Project
```

### Install Dependencies

```bash
npm install
```

---

## Running the Application

Start the local server:

```bash
npm start
```

OR

```bash
node index.js
```

The application should run locally on:

```text
http://localhost:3000
```

---

## Running Tests

Currently, no automated tests have been implemented for this project.

---

## API Endpoints

### GET /api/trending

Returns trending music data retrieved from the OpenWhyd API.

**Data returned:**

- Track title
- Username
- Track image
- Source platform
- Play/Repost counts

**Used for:**

- Home dashboard page
- Track search page

---

### GET /api/saved-tracks

Returns all saved tracks stored in the Supabase database.

**Data returned:**

- Track title
- Username
- Track image
- Source platform
- Date saved

**Used for:**

- Saved tracks section

---

### POST /api/saved-tracks

Stores a selected track in the Supabase database.

**Request body example:**

```json
{
  "name": "Track Name",
  "username": "Artist/User",
  "image": "imageURL",
  "source": "Source Platform"
}
```

**Used for:**

- Save Track functionality

---

## Known Bugs

- Some images may fail to load if the external API is unavailable.
- Duplicate tracks may occasionally appear in saved tracks.
- User search currently loads trending data rather than performing a true OpenWhyd user search.
- Mobile responsiveness may require additional adjustments on very small screens.

---

## Roadmap for Future Development

- Add true user profile search functionality
- Add delete saved track functionality
- Add playlist functionality
- Improve mobile responsiveness
- Add filtering by music genre
- Add real-time trending updates
- Add user authentication