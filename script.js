// ########################################################
// Leaflet.js MAP

  var map = L.map('map').setView([43.55068998434901, 7.0145932561694], 15);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

var marker = L.marker([43.55068998434901, 7.0145932561694]).addTo(map);

marker.bindPopup("<b>Hello Visitors!</b><br>We are located here.<br><img class='h-[10vh] zodiak w-full' src='./Image/1.jpg'>").openPopup();

var circle = L.circle([43.55068998434901, 7.0145932561694], {
    color: 'red',
    fillColor: '#f03',
    fillOpacity: 0.5,
    radius: 50
}).addTo(map);


