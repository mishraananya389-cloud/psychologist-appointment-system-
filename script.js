const services = [
    "Cognitive Behavioural Therapy (CBT)",
    "General Counselling",
    "Relationship Counselling",
    "Anxiety Therapy",
    "Depression Management",
    "Stress Management"
];

const serviceList = document.getElementById("service-list");

services.forEach(service => {
    const li = document.createElement("li");
    li.textContent = service;
    serviceList.appendChild(li);
});
