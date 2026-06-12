DishLens AR — Smart Restaurant Menu Prototype

How to test on phone:
1. Extract this ZIP.
2. Upload the full folder contents to any HTTPS hosting/server folder.
   Example: https://yourdomain.com/dishlens-ar-prototype/
3. Open the URL on your phone.
4. Tap any dish card.
5. Rotate the 3D dish or tap View in AR if your device/browser supports it.

Best test environment:
- Android Chrome over HTTPS for AR mode.
- iPhone Safari will show the 3D preview in this prototype. For real iPhone AR Quick Look, add USDZ files and set ios-src on each model-viewer tag.

How to edit dishes:
- Open assets/js/app.js
- Edit the dishes array.
- You can change name, price, category, portion, spice, calories, ingredients, allergens, and bestWith.

How to replace 3D models:
- Add .glb files inside assets/models/
- Update the model path in assets/js/app.js

Prototype features included:
- Mobile-first landing page
- 3D dish previews
- WebAR-ready model-viewer setup
- Smart dish cards
- Portion size, spice level, calories, prep time
- Ingredients and allergy warnings
- Allergy/preference profile chips
- Best-with suggestions
- Dish comparison
- Table cart demo

Important:
Camera/AR features normally require HTTPS on mobile browsers. If you open this from a local file path, normal 3D preview may work but AR may not.
