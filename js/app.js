// Neighbourly events app
// v0.3 - last updated by contractor


// Removed unused demo API key and console logging to avoid exposing credentials in client-side code.


var events = [];
var rsvps = [];

// Offline-friendly events feature

function showOfflineMessage(message) {
  var offlineMessage = document.getElementById('offline-message');

  offlineMessage.textContent = message;
  offlineMessage.hidden = false;
}

function hideOfflineMessage() {
  var offlineMessage = document.getElementById('offline-message');

  offlineMessage.textContent = '';
  offlineMessage.hidden = true;
}

function loadEvents() {

  fetch('data/events.json')
    .then(function (response) {

      if (!response.ok) {
        throw new Error('Unable to load events');
      }

      return response.json();
    })
    .then(function (data) {

      // Save the latest events for offline use
      localStorage.setItem('savedEvents', JSON.stringify(data));

      events = data;

      sortEvents();
      renderEvents(events);
      fillEventSelect();

      hideOfflineMessage();

      console.log('Events loaded successfully');

    })
    .catch(function (error) {

      console.log('Unable to fetch events:', error);

      // Retrieve previously saved events
      var savedEvents = localStorage.getItem('savedEvents');

      if (savedEvents) {

        try {
          events = JSON.parse(savedEvents);

          if (!Array.isArray(events)) {
            throw new Error('Invalid saved events');
          }

          sortEvents();
          renderEvents(events);
          fillEventSelect();

          showOfflineMessage(
            'You are offline or unable to connect. Showing previously saved events.'
          );

        } catch (storageError) {

          showOfflineMessage(
            'Unable to load saved events.'
          );

        }

      } else {

        showOfflineMessage(
          'Unable to load events. No saved events are available.'
        );

      }

    });
}

function sortEvents() {
  events.sort(function (a, b) {
    if (a.date > b.date) return 1;
    return -1;
  });
}

function renderEvents(list) {
  var container = document.getElementById('events');
  container.innerHTML = '';
  for (var i = 0; i < list.length; i++) {
    var ev = list[i];
    var status;
   if (ev.spotsLeft === 0) {
      status = 'Full';
    } else {
      status = ev.spotsLeft + ' spots left';
    }
    container.innerHTML += `
      <div class="card">
        <h3>${ev.title}</h3>
        <div class="event-meta">${ev.date} &middot; ${ev.location} &middot; ${ev.category}</div>
        <p class="event-desc">${ev.description}</p>
        <div class="spots">${status}</div>
        <div class="rsvp-btn" onclick="goToRsvp(${ev.id})">RSVP</div>
        <button type="button"class="view-details-btn"data-event-id="${ev.id}">View Details</button>`;
  }
}

// Event Details Popup Feature

function showEventDetails(eventId) {

  var selectedEvent = events.find(function (event) {
    return String(event.id) === String(eventId);
  });

  if (!selectedEvent) {
    console.error('Event not found');
    return;
  }

  document.getElementById('dialog-title').textContent =
    selectedEvent.title;

  document.getElementById('dialog-date').textContent =
    selectedEvent.date;

  document.getElementById('dialog-location').textContent =
    selectedEvent.location;

  document.getElementById('dialog-category').textContent =
    selectedEvent.category;

  document.getElementById('dialog-spots').textContent =
    Number(selectedEvent.spotsLeft) === 0
      ? 'Full'
      : selectedEvent.spotsLeft + ' spots left';

  document.getElementById('dialog-description').textContent =
    selectedEvent.description;

  document.getElementById('event-dialog').showModal();
}


// Handle clicks on dynamically created buttons
document.getElementById('events').addEventListener('click', function (e) {

  var button = e.target.closest('.view-details-btn');

  if (button) {
    showEventDetails(button.dataset.eventId);
  }

});


// Close the popup
document.getElementById('close-dialog').addEventListener('click', function () {

  document.getElementById('event-dialog').close();

});

function fillEventSelect() {
  var select = document.getElementById('event-select');
  for (var i = 0; i < events.length; i++) {
    select.innerHTML += '<option value="' + events[i].id + '">' + events[i].title + '</option>';
  }
}

function goToRsvp(id) {
  document.getElementById('event-select').value = id;
  location.href = '#rsvp';
}

// search
document.getElementById('search').addEventListener('input', function () {
  var term = document.getElementById('search').value.toLowerCase();
  var results = [];

  for (var i = 0; i < events.length; i++) {
    //added toLowercase so that the search is not case sensitive
    // Search events by title or description
    if (
      events[i].title.toLowerCase().includes(term) ||
      events[i].description.toLowerCase().includes(term)
    ) {
    results.push(events[i]);
}

  }

  renderEvents(results);
});
// category filter
var buttons = document.querySelectorAll('.filter-btn');
for (var b = 0; b < buttons.length; b++) {
  buttons[b].addEventListener('click', function (e) {
    // Use currentTarget so clicking the button text also works
    var category = e.currentTarget.dataset.category;
    if (category == 'all') {
      renderEvents(events);
      return;
    }
    var results = [];
    for (var i = 0; i < events.length; i++) {
      if (events[i].category == category) {
        results.push(events[i]);
      }
    }
    renderEvents(results);
  });
}

// weather for the centre (Toronto)
function loadWeather() {
  fetch('https://api.open-meteo.com/v1/forecast?latitude=43.65&longitude=-79.38&current=temperature_2m')
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      document.getElementById('weather').innerHTML =
        'Today at the centre: ' + data.current.temperature_2m + '&deg;C';
    });
}

// RSVP form
document.getElementById('rsvp-form').addEventListener('submit', function (e) {
  e.preventDefault();
 //added .trim and alret validation for name and email
  var name = document.getElementById('name').value.trim();
  var email = document.getElementById('email').value.trim();
  var eventId = document.getElementById('event-select').value;

  if (name == '') {
    alert('Please enter your name');
    return;
  }

  if (email == '') {
    alert('Please enter your email');
    return;
  }

  var ev;
  for (var i = 0; i < events.length; i++) {
    if (events[i].id == eventId) ev = events[i];
  }

  rsvps.push({ name: name, email: email, event: ev.title });
  // Store RSVP data as JSON so it can be parsed correctly
  localStorage.setItem('rsvps', JSON.stringify(rsvps));

  //inner html is changed to textcontent for rendering
  document.getElementById('success').textContent =
  'Thanks ' + name + ', see you there!';
  renderRecent();
});

function renderRecent() {
  rsvps = JSON.parse(localStorage.getItem('rsvps')) || [];
  var list = document.getElementById('recent-list');
  list.innerHTML = '';

  for (var i = 0; i < rsvps.length; i++) {
    var li = document.createElement('li');
    
    //list.innerHTML rendering is changed to textcontent
    li.textContent =
      rsvps[i].name + ' is going to ' + rsvps[i].event;

    list.appendChild(li);
  }
}

function init() {
  loadEvents();
  loadWeather();
  renderRecent();
}

init();
