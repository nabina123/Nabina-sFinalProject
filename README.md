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

## 5. Decision Log

### Decision 1: Event Details Presentation

**Options considered:**
- Display every detail directly on each event card.
- Display additional information in a JavaScript popup.

**Decision:** Use an Event Details popup.

**Why:** A popup keeps the event cards less crowded while allowing users to view more information on demand.

### Decision 2: Offline Event Storage

**Options considered:**
- Fetch events each time without storing a copy.
- Save successfully loaded event data using `localStorage`.

**Decision:** Save a copy of the events using `localStorage`.

**Why:** Previously loaded events remain available to the running application when a later network request fails.

### Decision 3: Handling a Failed Event Request

**Options considered:**
- Show only an error message when the request fails.
- Show saved events together with a clear offline/fallback message.

**Decision:** Display saved events with a message explaining that current data could not be loaded.

**Why:** Visitors can still browse event information while understanding that it may be outdated.

## 6. Challenges & Solutions

### Challenge 1: Offline Event Access

**Challenge:** The events list originally depended on successfully fetching `data/events.json`. If the request failed, the application could not load the event list from that request.

**Solution:** I added a `localStorage` fallback to save events after a successful load and retrieve the saved copy if a later fetch fails. The page also displays an explanatory message.

### Challenge 2: RSVP Data Storage Error

**Challenge:** The Console showed `"[object Object]" is not valid JSON` when the application tried to read RSVP information from `localStorage`.

**Solution:** I changed the saving code to use `JSON.stringify(rsvps)` so the stored array can be read with `JSON.parse()`. Previously stored invalid values may need to be cleared from the browser.

### Challenge 3: Case-Sensitive Event Search

**Challenge:** Searching for `pottery` did not return the same result as searching for `Pottery`.

**Solution:** I updated the search comparison to convert both the search term and event title to lowercase before checking for a match.

## 7. Project Status

The project includes an audit of the original website, bug-fix work, and feature improvements. Findings are tracked in `AUDIT.md`. 


