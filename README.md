<img width="1871" height="795" alt="image" src="https://github.com/user-attachments/assets/de125bfe-cfe5-4a83-9b8b-95acf33e61a6" />
Setup  
stored the API key and took the important elements from the page such ass  the form, the input box, the weather display area, and the icon container.

Form Handling  
When  typed a city name and hit Search, the script stops the page from reloading. It then takes the city name I entered and calls my fetchWeather function.

 Data fetch
Inside fetchWeather, its build a request URL using the city name, the API key. this request  is sent to OpenWeatherMap and wait for the response. If the city doesn’t exist, It will show an error.

Processing the Response  
Once the data comes back, It will take out the useful information such as  temperature, feels like, humidity, wind speed, description, and the icon code.

Updating the Page  
It will then update the page with the temperature, description, and weather icon. It also show extra details like humidity and wind speed in small boxes.

Error Handling  
If something goes wrong for example wrong city name , it will clear the display and show “Oops Error!” so the app doesn’t break.
