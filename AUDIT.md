# Project Audit

## Lighthouse Audit Results

- **Performance:** 81
- **Accessibility:** 56
- **Best Practices:** 73
- **SEO:** 82

## Issues
## Issue 1: Weather Not Loading

**Severity:** Low  
**Area:** Weather

### Issue Body: Steps to Reproduce
1. Open the application.
2. Go to the section where the weather information is displayed.
3. Wait for the weather information to load.
4. Observe that the weather information does not appear and the loading text remains on the screen.

### Expected Result
The weather information should load and display on the page.

### Actual Result
The weather information does not load and only the loading text is displayed.

----------------------------------------------------------------------------
## Issue 2: Searching for "pottery" Returns No Result; "Pottery" Works

**Severity:** Medium  
**Area:** JavaScript

### Issue Body: Steps to Reproduce
1. Open the application.
2. Go to the search field.
3. Enter "pottery".
4. Observe that no results are displayed.
5. Change the search term to "Pottery".
6. Observe that the expected result is displayed.

### Expected Result
The search should be case-insensitive, so both "pottery" and "Pottery" should return the same result.

### Actual Result
"pottery" returns no result, while "Pottery" returns the expected result.

### Recommendation
Update the JavaScript search logic to perform a case-insensitive comparison.
----------------------------------------------------------------------------
## Issue 3: No Labels in Textboxes

**Severity:** Low  
**Area:** HTML

### Issue Body: Steps to Reproduce
1. Open the application.
2. Go to the form section.
3. Observe the textboxes.
4. Notice that the textboxes do not have labels.

### Expected Result
Each textbox should have a clear label describing what information the user should enter.

### Actual Result
The textboxes do not have labels.

### Recommendation
Add labels to each textbox and associate them with the corresponding input fields.
----------------------------------------------------------------------------
## Issue 4: Form Fields Are Not Required

**Severity:** Medium  
**Area:** HTML

### Issue Body: Steps to Reproduce
1. Open the application.
2. Go to the form section.
3. Leave the input fields empty.
4. Click the submit button.
5. Observe that the form can be submitted without completing the fields.

### Expected Result
Required fields should be completed before the form can be submitted.

### Actual Result
The form can be submitted with empty fields.

### Recommendation
Add required validation to the necessary form fields.
-------------------------------------------------------------------------
## Issue 5: Form Fields Accept Only Spaces

**Severity:** Medium  
**Area:** JavaScript / Form Validation

### Issue Body: Steps to Reproduce
1. Open the application.
2. Go to the form section.
3. Enter only spaces in the input fields.
4. Click the submit button.
5. Observe that the form accepts the input.

### Expected Result
The form should reject input that contains only spaces.

### Actual Result
The form accepts fields containing only spaces as valid input.

### Recommendation
Trim the input values and validate that they contain actual text before allowing the form to be submitted.
-------------------------------------------------------------------------
## Issue 6: Search Does Not Work Through Project Description

**Severity:** Medium  
**Area:** JavaScript

### Issue Body: Steps to Reproduce
1. Open the application.
2. Go to the project search field.
3. Enter a word that appears only in a project's description.
4. Observe that the matching project is not displayed.

### Expected Result
The search should return projects when the search term matches the project title, category, or description.

### Actual Result
Projects cannot be found by searching for text contained in their descriptions.

### Recommendation
Update the JavaScript search logic to include the project description when filtering projects.

-------------------------------------------------------------------------
## Issue 7: Mixed Content on Deployed Website (usees HTTP instaed of HTTPS)

**Severity:** High  
**Area:** Security / API

### Issue Body: Steps to Reproduce
1. Open the deployed application.
2. Open the browser Developer Tools.
3. Go to the Console.
4. Observe the Mixed Content error related to the weather API.

### Expected Result
The deployed HTTPS website should request the weather API using HTTPS.

### Actual Result
The HTTPS website attempts to request the weather API using HTTP, and the browser blocks the request.

### Recommendation
Change the weather API URL from HTTP to HTTPS.

-------------------------------------------------------------------------
## Issue 8: RSVP Data Causes Invalid JSON Error

**Severity:** High  
**Area:** JavaScript / Local Storage

### Issue Body: Steps to Reproduce
1. Open the application.
2. Submit an RSVP.
3. Open the browser Developer Tools.
4. Go to the Console.
5. Observe the error: `"[object Object]" is not valid JSON`.

### Expected Result
The RSVP data should be stored and retrieved correctly without any console errors.

### Actual Result
The RSVP data is stored incorrectly, causing a JSON parsing error when the application tries to retrieve it.

### Recommendation
Convert the RSVP array to a JSON string using `JSON.stringify()` before saving it to localStorage.

---------------------------------------------------------
## Issue 9: Dropdown Width Is Inconsistent with Other Form Fields

**Severity:** Low  
**Area:** CSS / UI

### Issue Body: Steps to Reproduce
1. Open the application.
2. Go to the RSVP form.
3. Compare the width of the event dropdown with the Name, Email, and message fields.
4. Observe that the dropdown has a different width from the other form fields.

### Expected Result
All form fields should have a consistent width and alignment.

### Actual Result
The event dropdown is narrower than the other form fields.

### Recommendation
Update the CSS so the dropdown and other form fields have consistent widths.

--------------------------------------------------
## Issue 10: User Input Is Rendered as HTML

**Severity:** High  
**Area:** JavaScript / Security

### Issue Body: Steps to Reproduce
1. Open the application.
2. Go to the RSVP form.
3. Enter HTML markup into a text field.
4. Submit the form.
5. Observe that the application interprets the input as HTML instead of displaying it as plain text.

### Expected Result
User input should be displayed as plain text and should not be interpreted as HTML.

### Actual Result
HTML entered by the user is interpreted and rendered by the application.

### Recommendation
Avoid inserting user-provided input using `innerHTML`. Handle user input as plain text and apply appropriate validation and output encoding.

-------------------------------------------------------
## Issue 11: API Key Is Exposed in Client-Side JavaScript

**Severity:** High  
**Area:** Security / JavaScript

### Issue Body: Steps to Reproduce
1. Open the application.
2. Open Developer Tools.
3. View the JavaScript source or Console.
4. Observe that the newsletter API key is visible.

### Expected Result
Sensitive API keys should not be exposed in client-side JavaScript or logged to the browser Console.

### Actual Result
The newsletter API key is stored directly in `app.js` and logged to the Console.

### Recommendation
Remove sensitive credentials from client-side JavaScript and do not log them to the browser Console.

---------------------------------------
## Issue 12: No Keyboard Focus Indicator in the form

**Severity:** medium  
**Area:** Accessibility / CSS

### Issue Body: Steps to Reproduce
1. Open the application.
2. Use the Tab key to navigate through interactive elements.
3. Observe the focused buttons and form controls.
4. Notice that there is no visible focus outline.

### Expected Result
Keyboard users should be able to clearly identify which interactive element currently has focus.

### Actual Result
The CSS removes the focus outline from all elements.

### Recommendation
Provide a clearly visible focus style for keyboard navigation instead of removing the focus indicator.

--------------------------------------------------
## Issue 13: Document Does Not Have a Meta Description

**Severity:** Low  
**Area:** SEO / HTML

### Issue Body: Steps to Reproduce
1. Open the application.
2. Open Developer Tools.
3. Run a Lighthouse audit.
4. Go to the SEO section.
5. Observe that Lighthouse reports "Document does not have a meta description."

### Expected Result
The page should include a meta description that summarizes the content of the website.

### Actual Result
The document does not contain a meta description.

### Recommendation
Add a clear and concise meta description inside the `<head>` section of the HTML document.


-----------------------------------
## Issue 14: Layout Shift When Event Content Loads

**Severity:** Medium  
**Area:** Performance / JavaScript / CSS

### Issue Body: Steps to Reproduce
1. Open the application.
2. Open Developer Tools.
3. Run a Lighthouse audit.
4. Review the Performance results.
5. Observe that Lighthouse reports layout shifts during page load.
6. Observe that the events container is initially empty and event cards are dynamically added after the event data loads.

### Expected Result
The page layout should remain stable while event content is loading.

### Actual Result
Lighthouse reports layout shifts during page load, and the events section dynamically adds content after the initial page render.

### Recommendation
Investigate the dynamically loaded events section as a possible layout shift contributor and reserve appropriate layout space while event content is loading.
