# Neighbourly Events

## 1. About the Project

Neighbourly is a community events website that helps users discover upcoming events at their local community centre. Users can browse events, search by event title or description, filter by category, check current weather information, view event details, and RSVP for events.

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
- Native HTML `<dialog>` element

## 3. Lighthouse Audit Results

I used Lighthouse to review the website's performance, accessibility, best practices, and SEO.

### Before Improvements

- **Performance:** 81
- **Accessibility:** 56
- **Best Practices:** 73
- **SEO:** 82

### After Improvements

- **Performance:** 100
- **Accessibility:** 91
- **Best Practices:** 100
- **SEO:** 100

### Audit Improvements

The audit identified issues related to form validation, accessibility, JavaScript errors, weather API requests, search behaviour, event availability, and SEO. I worked through the issues individually and documented them in `AUDIT.md`.

Improvements included:

- Adding labels to RSVP form fields and improving keyboard focus visibility.
- Fixing event availability by replacing an assignment operator with a comparison.
- Extending search to include event descriptions.
- Fixing category filter clicks on button text.
- Adding a meta description for SEO.
- Aligning RSVP form field widths.
- Correcting RSVP data storage and retrieval.

## 4. New Features

### Feature 1: Event Details Popup

I implemented an Event Details popup using the native HTML `<dialog>` element and JavaScript. Users can click **View Details** on an event card to see:

- Event title
- Full description
- Date
- Location
- Category
- Available spots

**Why I chose it:** I wanted to keep event cards simple while letting users view complete information without leaving the page. The native dialog also reduced the amount of custom modal code needed.

**Implementation status:** Implemented.

### Feature 2: Offline-Friendly Events

I added an event-data fallback using `localStorage`. When event data loads successfully, the website saves a copy in the browser. If a later request fails, the application can retrieve previously saved events and display an offline message explaining that the information may not be current.

**Why I chose it:** I wanted visitors to continue seeing previously loaded events during temporary network problems.

**Limitation:** Saving event data in `localStorage` does not mean the entire website can be reopened offline. Full offline loading would also require caching application files, for example with a Service Worker and Cache Storage API.

## 5. Decision Log

### Decision 1: Using the Native HTML Dialog Element

**Options considered:**
- Displaying all event details on the cards.
- Building a custom modal with HTML, CSS, and JavaScript.
- Using the native HTML `<dialog>` element.

**My decision:** I chose `<dialog>` because it provides built-in modal behaviour through `showModal()` and `close()`. It lets users see more details without leaving the page and requires less custom code.

### Decision 2: Using localStorage for Offline Event Data

**Options considered:**
- Fetching event data every time without a fallback.
- Saving previously loaded events in `localStorage`.
- Using a Service Worker with the Cache Storage API.

**My decision:** I chose `localStorage` because the event data is relatively small, can be saved as JSON, and was manageable within the project timeline. A Service Worker could support more complete offline functionality, but would require additional work.

### Decision 3: Fixing RSVP Data Storage

**Options considered:**
- Keeping RSVP information only in a JavaScript array.
- Using `localStorage` with `JSON.stringify()` and `JSON.parse()`.
- Using a database.

**My decision:** I chose JSON serialization with `localStorage` because the original implementation caused a parsing error when retrieving RSVP data. Converting the array to a JSON string when saving and parsing it when reading fixed the issue without needing a backend database.

## 6. Challenges & Solutions

### Challenge 1: RSVP Data Storage Error

**Problem:** The RSVP feature caused a JSON parsing error when retrieving saved information.

**Solution:** I used `JSON.stringify()` when saving the RSVP array and `JSON.parse()` when retrieving it.

**What I learned:** `localStorage` stores strings, so arrays and objects need to be serialized before saving.

### Challenge 2: Incorrect Event Availability

**Problem:** Available spots were displayed incorrectly because the code assigned zero instead of checking for zero.

**Solution:** I replaced `=` with `===` in the availability condition.

**What I learned:** A small operator mistake can change data and affect what users see.

### Challenge 3: Category Filter Click Issue

**Problem:** Clicking the category button area worked, but clicking its text did not always work.

**Solution:** I used `event.currentTarget` instead of `event.target` to read the category from the button with the listener.

**What I learned:** The clicked child element and the element handling the event can be different.

### Challenge 4: Search by Description

**Problem:** Searching for words found only in event descriptions did not return matching events.

**Solution:** I updated the search condition to check both the title and description using `||`, with lowercase comparisons.

**What I learned:** Combining conditions makes search more flexible.

### Challenge 5: Keyboard Focus Visibility

**Problem:** A global CSS rule removed focus outlines, making keyboard navigation difficult to follow.

**Solution:** I removed the rule and added a visible `:focus-visible` outline.

**What I learned:** Interactive elements need a clear focus indicator for keyboard accessibility.

### Challenge 6: Offline Event Loading

**Problem:** A failed event-data request could leave users without current event information.

**Solution:** I saved successfully loaded events in `localStorage` and added a fallback that retrieves those events and shows an offline message if a later request fails.

**What I learned:** Handling network failures can keep previously loaded information available, even though it does not make the entire site offline-ready.

## 7. Project Status

The project includes an audit of the original website, bug fixes, accessibility improvements, and new features. Lighthouse scores improved from 81 to 100 for Performance, 56 to 91 for Accessibility, 73 to 100 for Best Practices, and 82 to 100 for SEO.

Findings and fixes are documented in `AUDIT.md`. A separate `REFLECTION.md` describes the challenges, lessons learned, and areas for future improvement.
