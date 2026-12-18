const BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const COHORT = "/2610-ftb-ct-web-pt"; // Make sure to change this!
const RESOURCE = "/events";
const API = BASE + COHORT + RESOURCE;

// === State ===
let parties = [];
let selectedParty;

async function getParties() {
  try {
    const response = await fetch(API);

    const data = await response.json();
    parties = data.data;
    // console.log(data);
    // console.log(parties);
    render();
  } catch (error) {
    console.error(error);
  }
}

async function getParty(id) {
  try {
    const response = await fetch(API + "/" + id);
    console.log(response);
    const data = await response.json();
    selectedParty = data.data;
    // console.log("Fetching party with ID:" + id);
    // console.log("Fetched party:" + selectedParty);
  } catch (error) {
    console.error(error);
  }
}

function PartyList() {
  const $list = document.createElement("ul");
  parties.forEach((party) => {
    $list.appendChild(PartyListItem(party));
  });
  return $list;
}
function PartyListItem(party) {
  const $item = document.createElement("li");
  if (party.id === selectedParty?.id) {
    $item.classList.add("selected");
  }
  $item.innerHTML = `<a href="#selected">${party.name}</a>`;
  $item.addEventListener("click", () => getParty(party.id));
  return $item;
}

function PartyDetails() {
  if (!selectedParty) {
    const $details = document.createElement("p");
    $details.textContent = "Please select an event to learn more about it";
    return $details;
  }
  const $details = document.createElement("section");
  // $details.classList.add("party-section");
  $details.innerHTML = `
      <h3>${selectedParty.name}</h3>
      <p>${selectedParty.description}</p>
    <time datetime="${selectedParty.date}">${selectedParty.date.slice(0, 10)}</time>
      <address>${selectedParty.location}</address>`;
  return $details;
}

//** Render ===
function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Party Planner</h1>
    <main>
      <section>
        <h2>Parties</h2>
        <PartyList></PartyList>
      </section>
      <section id="selected">
        <h2>Party Details</h2>
        
        <PartyDetails></PartyDetails>
      </section>
    </main>
  `;
  $app.querySelector("PartyList").replaceWith(PartyList());
  $app.querySelector("PartyDetails").replaceWith(PartyDetails());
}
async function init() {
  await getParties();
  render();
}
init();
