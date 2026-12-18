# Neighbourly Events - Reflection

## 1. What was the most difficult bug you encountered, and how did you solve it?

One of the most challenging issues was handling event data when the network request failed. Initially, the website depended on fetching events from the JSON file, so users could not view event information if the request failed.

I solved this by using localStorage to save event data after a successful fetch. When a later request fails, the application retrieves the previously saved events and displays an offline message.

This helped me understand error handling, asynchronous JavaScript, and how to provide a better user experience during network problems.

## 2. Did you use AI? If so, share the prompt you used and explain why you chose the code it generated over a manual solution.

Yes, I used Microsoft Copilot to help understand the layout shift issue identified during my Lighthouse audit.

One example prompt was:
"How can I reduce layout shifts when event cards load dynamically on my website?"

Copilot suggested reserving space for the event container so the page layout would not move as much when the event cards appeared.

I chose to explore this approach because it was a simple CSS improvement that could work with my existing code without requiring major changes.

I reviewed the suggestion and used Lighthouse to evaluate the website's performance.


## 3. What is one part of your code you still feel shaky about, and how would you improve it with more time?

I still want to improve my understanding of asynchronous requests and offline caching. My `loadEvents()` function saves event data after a successful fetch and retrieves the saved copy if a later request fails. However, this only helps when the application is already open; it does not guarantee that the whole site can reopen without internet access.

With more time, I would learn how to use a Service Worker and the Cache Storage API to cache the HTML, CSS, JavaScript, and other necessary files. I would also test the loading, error, and recovery states more thoroughly.

## 4. Reflection on the Improvements

The Lighthouse audit gave me a clearer way to identify problems instead of guessing what needed to change. My scores improved as follows:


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

The accessibility work was especially useful. I added labels to RSVP fields and restored a visible keyboard focus indicator. I also fixed the form-field widths and added a meta description for SEO.

The new Event Details popup helped me learn how to use the native HTML `<dialog>` element rather than building a custom modal from scratch. The offline-friendly event fallback taught me to plan for network failures and explain clearly what a feature can and cannot do.

Overall, I became more comfortable using Developer Tools, reading error messages, testing edge cases, and documenting both the problem and the reason for each fix. I still have more to learn, but the website is more usable and reliable than it was at the start of the audit.

