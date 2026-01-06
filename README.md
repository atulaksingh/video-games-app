# Video Games SPA

A responsive single-page application built with React and Tailwind CSS that displays a list of video games fetched from an external API.
The application supports client-side filtering, sorting, and pagination, implemented according to the assignment requirements.

---

#  Live Features

- Responsive UI for Desktop, Tablet, and Mobile
- Client-side filtering (name, minimum score)
- Client-side sorting (release date, score, name)
- Client-side pagination
- Asynchronous API data fetching with loading indicator
- Clean, reusable React components

---

## Tech Stack

- React (SPA & state management)
- Tailwind CSS (styling & responsive layout)
- Axios (API requests)
- JavaScript (ES6+)

---

## Pages

### 1 Video Games Page
- Fetches game data asynchronously on page load
- Displays games in a card-based layout
- Filters and sorting are applied without re-querying the API
- Pagination implemented using array slicing

### 2 Contact Page
- UI-only page as per the brief
- Responsive form layout (no backend submission required)

---

## Filtering & Pagination Approach

Although the API supports server-side filtering and pagination, this project intentionally implements client-side array manipulation to align with the assignment’s objective of testing JavaScript fundamentals.

- Data is fetched once
- Filters, sorting, and pagination are handled in React state
- Pagination uses JavaScript `slice()` for efficient page rendering





