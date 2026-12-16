# Neighbourly Events

## 1. About the Project

Neighbourly is a community events website that helps users discover upcoming events at their local community centre. Users can browse events, search by event name, filter by category, check current weather information, and RSVP for events.

The website is built with HTML, CSS, and JavaScript.

## 2. How to Run Locally

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Install the **Live Server** extension if needed.
4. Right-click `index.html` and select **Open with Live Server**.
5. The website opens in your browser.

### Technologies Used

- HTML5
- CSS3
- JavaScript
- JSON event data
- Open-Meteo Weather API
- Browser `localStorage`

## 3. Lighthouse Audit Results

I used Lighthouse to review the website's performance, accessibility, best practices, and SEO.

### Before Improvements

- **Performance:** 81
- **Accessibility:** 56
- **Best Practices:** 73
- **SEO:** 82

### After Improvements

- **Performance:** 
- **Accessibility:** 
- **Best Practices:** 
- **SEO:** 


### Audit Improvements

The audit identified issues related to form validation, accessibility, JavaScript errors, weather API requests, search behavior, safe rendering of user input, and SEO. I worked through the issues individually and documented them in `AUDIT.md`.

## 4. New Features

### Feature 1: Event Details Popup

I chose an Event Details popup using JavaScript. The planned interaction is for users to click **View Details** on an event card to see:

- Event title
- Full description
- Date
- Location
- Category
- Available spots

**Why I chose it:** I wanted to keep event cards simple while letting users view complete event information without leaving the page. This can help users decide whether to RSVP.

**Implementation status:** [Confirm implemented and tested before submission. If not complete, describe this as a planned feature.]

### Feature 2 / Constraint: Offline-Friendly Events

I added an offline-friendly event-data fallback using `localStorage`. After events load successfully, the website saves a copy of the data in the browser. If a later event-data request fails, the application can show the previously saved events with a message explaining that the displayed information may not be current.

**Why I chose it:** I wanted visitors to continue seeing previously loaded event information during temporary network problems.

**Limitation:** Saving event data in `localStorage` does not by itself guarantee that the entire website can be reopened or refreshed while fully offline. That would also require caching the application files.

## 7. Project Status

The project includes an audit of the original website, bug-fix work, and feature improvements. Findings are tracked in `AUDIT.md`. 


