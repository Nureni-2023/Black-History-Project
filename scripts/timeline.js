// Timeline data
const events = [
  { year: "1865", event: "End of the Civil War and Slavery Abolished." },
  { year: "1964", event: "Civil Rights Act Passed." },
  { year: "2008", event: "Barack Obama Elected as the First Black President." },
];

// Populate Timeline
const timelineContainer = document.getElementById("timeline-container");
events.forEach(({ year, event }) => {
  const eventEl = document.createElement("div");
  eventEl.innerHTML = `<strong>${year}</strong>: ${event}`;
  timelineContainer.appendChild(eventEl);
});
