KRINA'S NEW YEAR LOVE WEBSITE
==============================

The website is now split into simple files so it is easier to understand.

MAIN FILES
----------
index.html
  The page content: headings, paragraphs, cards, buttons and sections.
  Start here when you want to change the words shown on the website.

assets/css/style.css
  All colours, fonts, spacing, layout, animations and mobile/iPad styling.
  Change this file when you want to change how the website looks.

assets/js/main.js
  The interactive parts: navigation, scroll effects, unique card messages,
  photo gallery, full-screen photo viewer and music button.
  Change this file when you want to change how the website behaves.

PHOTOS
------
Keep the six images inside the picture folder with these exact names:
  memory-01.png
  memory-02.png
  memory-03.png
  memory-04.png
  memory-05.png
  memory-06.png

The gallery list is near the top of the PHOTO GALLERY section in:
  assets/js/main.js

If you replace a photo, keep the same filename and put the new image in picture.

MUSIC
-----
Keep music.mp3 in the main folder, beside index.html.

PROJECT FOLDER
--------------
New_Year_Experience/
  index.html
  music.mp3
  README.txt
  picture/
    memory-01.png ... memory-06.png
  assets/
    css/
      style.css
    js/
      main.js

HOW TO OPEN
-----------
Double-click index.html to preview the website on your computer.

HOW TO PUBLISH
--------------
Upload the complete New_Year_Experience folder to Netlify.
Do not upload only index.html. The assets and picture folders are needed too.


PHOTO CAPTION READABILITY FIX
-----------------------------
The text under each photo is styled in:
  assets/css/style.css

Find the rule:
  .photo figcaption

You can adjust:
  color: #64223e;       (caption text colour)
  font-size: 14px;      (caption size)
  line-height: 1.5;     (space between lines)
  font-weight: 600;     (text thickness)

The mobile settings are in the @media (max-width: 600px) section.


NEW ROMANTIC DETAILS
--------------------
Floating heart balloons:
  The upward floating heart effect is styled in assets/css/style.css.
  Its creation and timing are handled in assets/js/main.js.
  The hearts are decorative and do not block taps or scrolling.

Music instruction:
  A visible "Tap ♫ to play our song ♡" label appears beside the music button.
  It disappears while music is playing and returns when music is paused.
  Edit its wording in index.html (search for music-hint).
