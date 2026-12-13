

const button = document.getElementById("findAdventure");
const resultDiv = document.getElementById("result");
const nameInput = document.getElementById("nameInput");
const numOfPlacesInput = document.getElementById("numOfPlaces");
const numOfTravelersInput = document.getElementById("numOfTravelers");  

const activitySelect = document.getElementById("activity");
const seasonSelect = document.getElementById("season");
// fix deleted unnecessary variable declarations. have to break old py. habbits!
button.addEventListener("click", () => 
    getAdventure()
  );
function greetUser(nameInput) {
        let name = nameInput.trim().split(/\s+/)
        .map(word => word.charAt(0)
        .toUpperCase() + word.slice(1)).join(" ");
      if (name === "") {
        errorMessage("Please enter a valid name.");
        return;
      }
      const greeting = document.createElement("p");
    
    greeting.textContent = `Hello, ${name}! Let's find your perfect interstellar adventure.`;
    resultDiv.appendChild(greeting);
  };

function randAdventureGenerator() {
  const destinations = ["XZZZZTLLK", "Ioo9999", "Beetlebung", "Ngungallaga"];
  //fix simplified random destination selection
  return [destinations[Math.floor(Math.random() * destinations.length)]];

}
function getAdventure() {
  resultDiv.replaceChildren();
  resultDiv.style.backgroundColor = "";
  resultDiv.style.color = "";
  resultDiv.classList.remove("error");
  document.body.classList.remove("error-message");

  const seasonColor = {
    "warming": "yellow",
    "cooling": "lightblue",
    "cold": "white",
    "hot": "lightcoral"
  };
  const name = nameInput.value.trim();
  const numOfPlaces = Number(numOfPlacesInput.value);
  const numOfTravelers = Number(numOfTravelersInput.value);
  const activity = activitySelect.value;
  const season = seasonSelect.value;
  const warpFactor = 9;
  const grouppBonus = 334;
  const perkPointsPerWarpUnit = 120;
  const distanceTraveled = (numOfPlaces * perkPointsPerWarpUnit) / warpFactor;
  const rewardsPts = grouppBonus * (numOfTravelers * numOfPlaces) * 24.75;
  const isValidName = /^[A-Za-z]+(?:[\s'-]+[A-Za-z]+)*$/.test(name);

  if (!isValidName) {
    errorMessage("Please enter a valid name.");
    return;
  }
  if (!Number.isInteger(numOfPlaces) || !Number.isInteger(numOfTravelers)) {
    errorMessage("Please enter valid integer numbers for places and travelers.");
    return;
  }
  if (!nameInput.value.trim() ||
      numOfPlacesInput.value.trim() === "" ||
      numOfTravelersInput.value.trim() === "" ||
      !Number.isFinite(numOfPlaces) ||
      !Number.isFinite(numOfTravelers) ||
      !activity ||
      !season) {
    errorMessage("Please fill in all fields to find your adventure.");
    return;
  }
  if (numOfPlaces < 1 || numOfPlaces > 4 || numOfTravelers < 1 || numOfTravelers > 10) {
    numCap(numOfPlaces, numOfTravelers);
    return;
  }
  greetUser(nameInput.value);
  for (let i = 1; i <= numOfPlaces; i++) {
    const [randomDestination] = randAdventureGenerator();
    const adventureParagraph = document.createElement("p");
    adventureParagraph.textContent = `Adventure ${i}: ${activity} at ${randomDestination} during the ${season} season.`;
    resultDiv.appendChild(adventureParagraph);
    adventureParagraph.style.backgroundColor = seasonColor[season];
    additionalInfo(randomDestination, activity);
    addImage(randomDestination);
  }
  const summary = document.createElement("p");
  summary.textContent =
    `you will travel to ${numOfPlaces} destination(s) a distance of ${distanceTraveled} warp units with ${numOfTravelers} traveler(s). You will earn ${rewardsPts} many credits!`;
  resultDiv.appendChild(summary);
  const resetButton = document.createElement("button");
  resetButton.id = "resetButton";
  resetButton.type = "button";
  resetButton.textContent = "Reset";
  resetButton.addEventListener("click", () => { resetPage(); });
  resultDiv.appendChild(resetButton);
}

function numCap(numOfPlaces, numOfTravelers) {
  if (numOfPlaces < 1 || numOfPlaces > 4) {
    errorMessage("Please enter a number of places between 1 and 4.");
  }
  else if (numOfTravelers < 1 || numOfTravelers > 10) {
    errorMessage("Please enter a number of travelers between 1 and 10.");
  }
}

function addImage(randomDestination) {
    if (randomDestination === "XZZZZTLLK") {
      const image = document.createElement("img");
      image.src = "images/Xzzztl.png";
      image.alt = "XZZZZTLLK";
      resultDiv.appendChild(image);
    } else if (randomDestination   === "Ioo9999") {
      const image = document.createElement("img");
      image.src = "images/neon-ioo.png";
      image.alt = "Ioo9999";
      // fix: ensure the image source matches the destination name correctly always check the spelling and file path!!!
      // fix: no spaces in the file name and ensure it matches the destination name exactly.
      resultDiv.appendChild(image);
    } else if (randomDestination === "Beetlebung") {
      const image = document.createElement("img");
      image.src = "images/foggy-beetlebung.png";
      image.alt = "Beetlebung";
      resultDiv.appendChild(image);
    } else if (randomDestination === "Ngungallaga") {
      const image = document.createElement("img");
      image.src = "images/desert-city.png";
      image.alt = "Ngungallaga";
      resultDiv.appendChild(image);
    } else {
      const image = document.createElement("img");
      image.src = "images/default-img.png";
      image.alt = "Default Destination";
      resultDiv.appendChild(image);
    }
  }

    function errorMessage(message) {
      if (message) {
        const errorPara = document.createElement("p");
        errorPara.textContent = message;
        resultDiv.appendChild(errorPara);
      }
      const resetButton = document.createElement("button");
      resetButton.classList.add("reset-button");
      resetButton.id = "resetButton";
      resetButton.type = "button";
      resetButton.textContent = "Try Again";
      resetButton.addEventListener("click", () => { resetPage(); });
      resultDiv.appendChild(resetButton);
      if (message) {
        const errorMessage = document.createElement("p");
        errorMessage.id = "error-message";
        errorMessage.textContent = "WARNING: Redirecting to Beetlebung... Please correct the errors and try again.";
        resultDiv.appendChild(errorMessage);
        const errorImage = document.createElement("img");
        errorImage.id = "errorImage";
        errorImage.src = "images/foggy-beetlebung.png";
        errorImage.alt = "Beetlebung";
        resultDiv.appendChild(errorImage);
        document.body.classList.add("error-message");
      }
    }
    function additionalInfo(randomDestination,activity) {
      if (randomDestination === "XZZZZTLLK") {
        const xzzzzttl = document.createElement("p");
        xzzzzttl.textContent = "XZZZZTLLK is known for its tropical paradise and beautiful beaches.";
        resultDiv.appendChild(xzzzzttl);
        if (activity === "relaxing") {
          const beachInfo = document.createElement("p");
          beachInfo.textContent = "XZZZZTLLK offers the best beaches for sunbathing and water sports.";
          resultDiv.appendChild(beachInfo);
        } 
        else if (activity === "hiking") {
          const hikingInfo = document.createElement("p");
          hikingInfo.textContent = "XZZZZTLLK has scenic shoreline hiking trails for adventure enthusiasts.";
          resultDiv.appendChild(hikingInfo);
        }
        else if (activity === "shopping") {
          const shoppingInfo = document.createElement("p");
          shoppingInfo.textContent = "XZZZZTLLK has local markets and shopping streets for unique finds.";
          resultDiv.appendChild(shoppingInfo);
        }
        else if (activity === "cultural") {
          const culturalInfo = document.createElement("p");
          culturalInfo.textContent = "XZZZZTLLK has many rich cultural festivals and local traditions to explore.";
          resultDiv.appendChild(culturalInfo);
        }
        else if (activity === "hiding") {
          const hidingInfo = document.createElement("p");
          hidingInfo.textContent = "XZZZZTLLK has hidden spots and secret islands for those who are looking for solitude.";
          resultDiv.appendChild(hidingInfo);
        }
        else {
          const defaultInfo = document.createElement("p");
          defaultInfo.textContent = "XZZZZTLLK has beaches and coastal activities for all types of travelers.";
          resultDiv.appendChild(defaultInfo);
        }
      }
      else if (randomDestination === "Ioo9999") {
        const ioo9999 = document.createElement("p");
        ioo9999.textContent = "Ioo9999 is famous for its endless shopping malls and vibrant nightlife.";
        resultDiv.appendChild(ioo9999);
        if (activity === "relaxing") {
          const relaxingInfo = document.createElement("p");
          relaxingInfo.textContent = "Ioo9999 has luxurious spas for the ultimate relaxation.";
          resultDiv.appendChild(relaxingInfo);
        } 
        else if (activity === "hiking") {
          const hikingInfo = document.createElement("p");
          hikingInfo.textContent = "Ioo9999 has scenic hiking trail simulators for adventure enthusiasts.";
          resultDiv.appendChild(hikingInfo);
        }
        else if (activity === "shopping") {
          const shoppingInfo = document.createElement("p");
          shoppingInfo.textContent = "Ioo9999 has endless shopping malls where you can find the latest fashion and once-in-a-lifetime deals.";
          resultDiv.appendChild(shoppingInfo);
        }
        else if (activity === "cultural") {
          const culturalInfo = document.createElement("p");
          culturalInfo.textContent = "Ioo9999 is a hub for cultural experiences, offering the most modern attractions and cutting-edge events.";
          resultDiv.appendChild(culturalInfo);
        }
        else if (activity === "hiding") {
          const hidingInfo = document.createElement("p");
          hidingInfo.textContent = "Ioo9999 has hidden alleys and secret passages for those seeking a break from the crowds.";
          resultDiv.appendChild(hidingInfo);
        }
        else {
          const defaultInfo = document.createElement("p");
          defaultInfo.textContent = "Ioo9999 has a shopping paradise to offer for all types of travelers.";
          resultDiv.appendChild(defaultInfo);
        }
      }
      else if (randomDestination === "Beetlebung") {
        const beetlebung = document.createElement("p");
        beetlebung.textContent = "Beetlebung is known for its mysterious fog and... No one really knows what else. It's a place of intrigue and adventure.";
        resultDiv.appendChild(beetlebung);
        if (activity === "relaxing") {
          const relaxingInfo = document.createElement("p");
          relaxingInfo.textContent = "Beetlebung has serene spots for relaxation amidst the mysterious fog. Just use your imagination to enjoy them.";
          resultDiv.appendChild(relaxingInfo);
        }
        else if (activity === "hiking") {
          const hikingInfo = document.createElement("p");
          hikingInfo.textContent = "Beetlebung offers adventurous hiking trails shrouded in fog... Well, if you can find them.";
          resultDiv.appendChild(hikingInfo);
        }
        else if (activity === "shopping") {
          const shoppingInfo = document.createElement("p");
          shoppingInfo.textContent = "Beetlebung has quaint markets and unique shops for curious travelers. Just be prepared for the foggy ambiance and shopping by feel.";
          resultDiv.appendChild(shoppingInfo);
        }
        else if (activity === "cultural") {
          const culturalInfo = document.createElement("p");
          culturalInfo.textContent = "Beetlebung has a rich local culture waiting to be discovered. Not everything is visible at first glance, so take your time to explore.";
          resultDiv.appendChild(culturalInfo);
        }
        else if (activity === "hiding") {
          const hidingInfo = document.createElement("p");
          hidingInfo.textContent = "Beetlebung is perfect for those seeking solitude. Only the fog will keep you company. Embrace the quiet and let the mysterious atmosphere envelop you, " +
          "and lose yourself in the experience. maybe permanently.";
          resultDiv.appendChild(hidingInfo);
        }
        else {
          const defaultInfo = document.createElement("p");
          defaultInfo.textContent = "Beetlebung might surprise you with hidden gems and unexpected experiences. you just have to explore and find them.";
          resultDiv.appendChild(defaultInfo);
        }
      }
      else if (randomDestination === "Ngungallaga") {
        const ngungallaga = document.createElement("p");
        ngungallaga.textContent = "Ngungallaga is famous for its vast desert landscapes and rich cultural heritage.";
        resultDiv.appendChild(ngungallaga);
        if (activity === "hiking") {
          const hikingInfo = document.createElement("p");
          hikingInfo.textContent = "Ngungallaga offers challenging hiking trails across desert landscapes and arid cliffs. Trails lead to breathtaking ancient ruins hidden deep within the desert.";
          resultDiv.appendChild(hikingInfo);
        }
        else if (activity === "cultural") {
          const culturalInfo = document.createElement("p");
          culturalInfo.textContent = "Ngungallaga has a rich cultural heritage with ancient sites and local customs to explore. seek out the wisdom of the ancestors and immerse yourself in the traditions.";
          resultDiv.appendChild(culturalInfo);
        }
        else if (activity === "shopping") {
          const shoppingInfo = document.createElement("p");
          shoppingInfo.textContent = "Ngungallaga has unique local markets and vibrant shops where you can find traditional crafts and souvenirs.";
          resultDiv.appendChild(shoppingInfo);
        }
        else if (activity === "relaxing") {
          const relaxingInfo = document.createElement("p");
          relaxingInfo.textContent = "Ngungallaga also offers lush oases for relaxation amidst the desert beauty. you can camp by the water and enjoy the starry nights.";
          resultDiv.appendChild(relaxingInfo);
        }
        else if (activity === "hiding") {
          const hidingInfo = document.createElement("p");
          hidingInfo.textContent = "Ngungallaga has secluded caves and hidden alcoves scattered throughout the desert, offering tranquil retreats " +
          "perfect for hiding away from the world. Embrace the solitude and let the desert's quietude envelop you.";
          resultDiv.appendChild(hidingInfo);
        }
        else {
          const defaultInfo = document.createElement("p");
          defaultInfo.textContent = "Ngungallaga has a variety of experiences to offer, whether you're seeking adventure, culture, or relaxation.";
          resultDiv.appendChild(defaultInfo);
        }
      }
      else {
        const explore = document.createElement("p");
        explore.textContent = "Explore the wonders of the universe and discover new adventures!";
        resultDiv.appendChild(explore);
        const defaultExplore = document.createElement("p");
        defaultExplore.textContent = "Whether you prefer exploring distant planets or hidden corners of the universe, there's always something new to discover.";
        resultDiv.appendChild(defaultExplore);
      }
      
      const info = document.createElement("p");
      info.textContent = "Blog: Discover more about " + randomDestination + " and plan your adventure accordingly.";
      resultDiv.appendChild(info);
    }

    function resetPage() {
      nameInput.value = "";
      numOfPlacesInput.value = "";
      numOfTravelersInput.value = "";
      activitySelect.value = "";
      seasonSelect.value = "";
      resultDiv.replaceChildren();
      resultDiv.classList.remove("error");
      document.body.classList.remove("error-message");
    }