Stopwatch Application

A simple and functional stopwatch web application built with HTML, CSS, and JavaScript.

PROJECT STRUCTURE

The project consists of three main files:
- index.html: Contains the HTML structure of the stopwatch application
- style.css: Contains all styling and responsive design rules
- script.js: Contains all JavaScript functionality for the stopwatch

FEATURES

Start Functionality
Click the Start button to begin the stopwatch timer. The button will be disabled while the timer is running to prevent multiple starts. The Lap button becomes enabled when the stopwatch is running.

Stop Functionality
Click the Stop button to pause the running timer. The elapsed time is preserved and can be resumed by clicking Start again. The Lap button is disabled when the stopwatch is stopped.

Reset Functionality
Click the Reset button to clear the timer and return it to 00:00:00:00. This action stops any running timer, resets all values, and clears all recorded laps.

Lap Functionality
Click the Lap button while the stopwatch is running to record a lap time. Each lap time shows the duration elapsed since the previous lap button press. For the first lap, it shows the time from when the stopwatch started. The stopwatch continues running after recording a lap. All recorded laps are displayed in a scrollable list below the controls, with the most recent lap shown at the top. The lap list is automatically cleared when the Reset button is pressed.

Milliseconds Display
The stopwatch displays time with millisecond precision in HH:MM:SS:MS format, where MS represents centiseconds (00-99) for accurate time tracking.

Loading States
All buttons include loading indicators that activate when clicked to prevent double-clicking and provide visual feedback during processing. Each button shows a loading state for 300 milliseconds to ensure smooth user experience.

Responsive Design
The application is fully responsive and works on all screen sizes including mobile devices, tablets, and desktop computers. The lap list adapts to different screen sizes with appropriate scrolling and font sizes.

HOW TO RUN

1. Open the stopwatch folder in your project directory
2. Open index.html in a web browser
3. Use the Start, Stop, Lap, and Reset buttons to control the stopwatch
4. Record lap times by clicking the Lap button while the stopwatch is running
5. View all recorded laps in the list below the control buttons

TECHNICAL DETAILS

Time Format
The stopwatch displays time in HH:MM:SS:MS format, starting from 00:00:00:00. The MS component represents centiseconds (hundredths of a second) ranging from 00 to 99, providing millisecond-level precision for accurate time measurement.

Update Interval
The display updates every 10 milliseconds for smooth millisecond tracking and accurate time display.

Lap Time Calculation
Each lap time is calculated as the difference between the current total elapsed time and the previous lap's total elapsed time. The first lap shows the time from when the stopwatch started. Subsequent laps show the duration between consecutive lap button presses.

Button States
Buttons are automatically enabled and disabled based on the stopwatch state to prevent invalid operations. The Start button is disabled when running, the Stop and Lap buttons are disabled when stopped, and the Reset button is always available.

Lap List Display
Recorded laps are displayed in reverse chronological order with the most recent lap at the top. Each lap entry shows the lap number and the lap duration. The lap list container has a maximum height with scrolling enabled when there are many laps recorded.

Browser Compatibility
The application works in all modern web browsers that support ES6 JavaScript features including arrow functions, const and let declarations, and modern DOM manipulation methods.

SCREENSHOT
<img width="1031" height="659" alt="image" src="https://github.com/user-attachments/assets/28419c05-98be-48ef-991e-35bdbf2d8dbc" />

