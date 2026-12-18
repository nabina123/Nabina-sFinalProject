# Project Audit

## Lighthouse Audit Results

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


## Issues
# Project Audit

## Issue 1: Weather Not Loading

**What:** The weather information does not load and the page continues to display "Loading weather…".

**Where:** `js/app.js`, `loadWeather()` function and the `#weather` element in `index.html`.

**Evidence:** The weather section remains on the loading message instead of displaying the current temperature.

**Who it affects:** All users trying to view the current weather information.

**Root cause:** The weather feature has problems with the API request and response handling. The deployed HTTPS site also attempts to call the weather API using HTTP.

**Severity:** low

-------------------------------------------

## Issue 2: Search Is Case-Sensitive

**What:** Searching for "pottery" returns no results, while "Pottery" returns the expected event.

**Where:** `js/app.js`, search input listener.

**Evidence:** Searching with lowercase "pottery" displays no matching event, while "Pottery" works.

**Who it affects:** Users who enter search terms using different capitalization from the event title.

**Root cause:** `includes()` performs a case-sensitive comparison, and the event title and search term are not converted to the same case before comparison.

**Severity:** Medium

-------------------------------------------

## Issue 3: Form Fields Do Not Have Labels

**What:** The RSVP form uses placeholders but does not provide labels for its input fields.

**Where:** `index.html`, RSVP form.

**Evidence:** The Name, Email and other form controls have no associated `<label>` elements.

**Who it affects:** Users who rely on clear form labels, including users of assistive technologies.

**Root cause:** Labels were not added and associated with the form controls.

**Severity:** low

-------------------------------------------

## Issue 4: Form Fields Are Not Required

**What:** The RSVP form can be submitted without completing necessary fields.

**Where:** `index.html`, RSVP form, and `js/app.js`, form submission handler.

**Evidence:** The form input elements do not use the `required` attribute, and not all fields are validated before processing.

**Who it affects:** Users submitting the RSVP form and anyone relying on the submitted RSVP information.

**Root cause:** Required-field validation has not been implemented consistently.

**Severity:** High

-------------------------------------------

## Issue 5: Form Fields Accept Only Spaces

**What:** Form fields accept whitespace-only values as valid input.

**Where:** `js/app.js`, RSVP form submission handler.

**Evidence:** Entering only spaces can pass the current empty-string check because a string containing spaces is not equal to an empty string.

**Who it affects:** Users submitting RSVP information and the quality of stored RSVP data.

**Root cause:** Input values are not trimmed before validation.

**Severity:** High

-------------------------------------------

## Issue 6: Search Does Not Include Event Description

**What:** Searching for a word that appears in an event description does not return the event.

**Where:** `js/app.js`, search input listener.

**Evidence:** The search logic checks `events[i].title.includes(term)` but does not check `events[i].description`.

**Who it affects:** Users trying to find events using words from event descriptions.

**Root cause:** The search logic only searches the event title.

**Severity:** Medium

-------------------------------------------

## Issue 7: Mixed Content on Deployed Website

**What:** The deployed HTTPS website attempts to request weather information from an HTTP URL.

**Where:** `js/app.js`, `loadWeather()` function.

**Evidence:** The browser Console reports a Mixed Content error and blocks the weather API request on the deployed HTTPS site.

**Who it affects:** Users accessing the deployed version of the website.

**Root cause:** The weather API URL starts with `http://` while the deployed website uses HTTPS.

**Severity:** medium

-------------------------------------------

## Issue 8: RSVP Data Causes Invalid JSON Error

**What:** Loading stored RSVP data produces the Console error `"[object Object]" is not valid JSON`.

**Where:** `js/app.js`, RSVP storage and `renderRecent()`.

**Evidence:** RSVP data is saved using `localStorage.setItem('rsvps', rsvps)` but later retrieved using `JSON.parse()`.

**Who it affects:** Users submitting RSVPs or viewing recent RSVP information.

**Root cause:** The RSVP array is stored directly instead of being converted to a JSON string before being saved to localStorage.

**Severity:** High

-------------------------------------------

## Issue 9: Dropdown Width Is Inconsistent with Other Form Fields

**What:** The event dropdown does not visually match the width of the other RSVP form fields.

**Where:** `css/style.css`, RSVP form field styles.

**Evidence:** The dropdown appears narrower than the Name, Email and message fields even though the controls share the same CSS width declaration.

**Who it affects:** All users viewing the RSVP form.

**Root cause:** Different form control box-sizing/default browser rendering causes the select element to display differently from the other controls.

**Severity:** Medium

-------------------------------------------

## Issue 10: User Input Is Rendered as HTML

**What:** User-provided form input can be interpreted as HTML when it is displayed on the page.

**Where:** `js/app.js`, RSVP success message and recent RSVP rendering.

**Evidence:** User-controlled values such as `name` are concatenated into content assigned using `innerHTML`.

**Who it affects:** Users viewing dynamically rendered RSVP content.

**Root cause:** User-controlled input is inserted into the DOM using `innerHTML` rather than being handled strictly as text.

**Severity:** High

-------------------------------------------

## Issue 11: API Key Is Exposed in Client-Side JavaScript

**What:** A newsletter API key variable is visible in the JavaScript source and is also logged to the browser Console.

**Where:** `js/app.js`, beginning of the file.

**Evidence:** The code contains `NEWSLETTER_API_KEY` and logs its value using `console.log()`.

**Who it affects:** The application owner if a real sensitive credential is stored this way.

**Root cause:** A credential-like value is stored directly in client-side JavaScript and logged to the Console.

**Severity:** High

**Note:** The current value is labelled `DEMO-KEY-not-real-123`, so the demonstrated key appears to be a non-real/demo value. The security concern applies if a real credential is stored this way.

-------------------------------------------

## Issue 12: No Keyboard Focus Indicator

**What:** Keyboard users cannot clearly see which interactive element currently has focus.

**Where:** `css/style.css`, global focus rule.

**Evidence:** The stylesheet contains `*:focus { outline: none; }`, which removes the default focus outline.

**Who it affects:** Keyboard users navigating through links, buttons and form controls.

**Root cause:** The global CSS removes focus outlines without providing a replacement visible focus style.

**Severity:** Medium

-------------------------------------------

## Issue 13: Document Does Not Have a Meta Description

**What:** The webpage does not contain a meta description.

**Where:** `index.html`, `<head>` section.

**Evidence:** Lighthouse reports "Document does not have a meta description," and the `<head>` does not contain a `<meta name="description">` element.

**Who it affects:** Search visibility and users viewing the page through search-engine results.

**Root cause:** A meta description was not included in the document's `<head>`.

**Severity:** Low

-------------------------------------------

## Issue 14: Layout Shifts Occur During Page Load

**What:** Lighthouse reports layout shifts while the page is loading.

**Where:** Page layout and dynamically loaded content, particularly the event-loading area in `index.html` and `js/app.js`.

**Evidence:** Lighthouse reports a layout-shift insight. The `#events` container starts empty, and `loadEvents()` later inserts event cards after `data/events.json` loads.

**Who it affects:** Users viewing the page while content is initially loading.

**Root cause:** The exact layout-shift culprit has not yet been confirmed. Dynamically inserted event content is a possible contributor because the events container changes after the initial page render.

**Severity:** Medium
-------------------------------------------

## Issue  15: Email Field Does Not Validate Input Type

**What:** The email field accepts text that is not a valid email address.

**Where:** `index.html`, RSVP form email input.

**Evidence:** The email field uses `type="text"`, so users can enter values that are not in an email format.

**Who it affects:** Users submitting the RSVP form and the quality of the RSVP information collected.

**Root cause:** The email input is defined as a text field and no email-format validation is implemented.

**Severity:** Medium
-------------------------------------------
## Issue 16: Logo Image Missing Alt Attribute

**What:** The website logo does not have an alt attribute.

**Where:** `index.html`, header section.

**Evidence:** The logo image is defined as:
`<img src="img/logo.svg" class="logo">`

**Who it affects:** Users who rely on screen readers to understand image content.

**Root cause:** The alt attribute was not included in the image element.

**Severity:** Medium
-------------------------------------------
## Issue 17: HTML Element Missing Language Attribute

**What:** The HTML document does not specify the language of the website.

**Where:** `index.html`, opening `<html>` tag.

**Evidence:** Lighthouse reports that the `<html>` element does not have a `[lang]` attribute. The code currently uses `<html>` instead of `<html lang="en">`.

**Who it affects:** Users who rely on screen readers and other assistive technologies.

**Root cause:** The `lang` attribute was not added to the HTML element.

**Severity:** Medium
-------------------------------------------
## Issue 18: Incorrect Event Availability Due to Assignment Operator

**What:** The event availability is displayed incorrectly because the number of available spots is changed to 0 instead of being checked.

**Where:** `js/app.js`, `renderEvents()` function.

**Evidence:** The code uses `if (ev.spotsLeft = 0)` instead of `if (ev.spotsLeft === 0)`.

**Who it affects:** Users checking event availability before deciding to RSVP.

**Root cause:** The assignment operator (`=`) is used instead of the strict equality operator (`===`). This changes the value of `spotsLeft` to 0 and causes incorrect availability information.

**Severity:** High
-------------------------------------------

## Issue 19: Incorrect Event Availability Due to Assignment Operator

**What:** The event availability is displayed incorrectly because the available spots value is set to 0 instead of being compared with 0.

**Where:** `js/app.js`, `renderEvents()` function.

**Evidence:** The code uses `if (ev.spotsLeft = 0)` instead of `if (ev.spotsLeft === 0)`, causing events to incorrectly display "0 spots left".

**Who it affects:** Users checking event availability before deciding to RSVP.

**Root cause:** The assignment operator (`=`) is used instead of the strict equality operator (`===`). This changes the `spotsLeft` value to 0 and causes incorrect availability information.

**Severity:** High