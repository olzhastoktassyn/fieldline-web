// Reference cards. Not yet reviewed by a field agronomist: see REVIEW_STATUS.
export const REVIEW_STATUS = "These cards have not yet been reviewed by a field agronomist.";

// Other names a grower may use for a crop.
export const CROP_ALIASES = {
  "corn": "maize",
  "potatoes": "potato",
  "tomatoes": "tomato",
  "cucumbers": "cucumber",
  "peppers": "pepper",
  "grapes": "grape",
  "onions": "onion",
  "soybeans": "soybean",
  "apples": "apple",
  "pears": "pear"
};

export const CARDS = [
  {
    "id": "nitrogen-deficiency",
    "name": "nitrogen deficiency",
    "crops": [
      "barley",
      "maize",
      "rice",
      "wheat"
    ],
    "keywords": [
      "yellow",
      "yellowing",
      "pale",
      "older",
      "lower",
      "bottom"
    ],
    "check": "See whether the older, lower leaves are yellow first while new leaves stay greener.",
    "next": "If so, get a soil or leaf test before adding fertiliser."
  },
  {
    "id": "rust-a-fungal-disease",
    "name": "rust, a fungal disease",
    "crops": [
      "barley",
      "wheat"
    ],
    "keywords": [
      "orange",
      "rust",
      "rusty",
      "powder",
      "pustules",
      "stripes"
    ],
    "check": "Rub a leaf and see whether orange or brown powder comes off on your fingers.",
    "next": "If it does, contact a local agronomist quickly, because rust can spread fast."
  },
  {
    "id": "powdery-mildew",
    "name": "powdery mildew",
    "crops": [
      "barley",
      "cucumber",
      "grape",
      "wheat"
    ],
    "keywords": [
      "white",
      "powdery",
      "mildew",
      "flour",
      "dust"
    ],
    "check": "See whether the white coating wipes off the leaf.",
    "next": "If it does, check the dense, shaded parts of the field and ask an agronomist about treatment."
  },
  {
    "id": "late-blight",
    "name": "late blight",
    "crops": [
      "potato",
      "tomato"
    ],
    "keywords": [
      "dark",
      "brown",
      "black",
      "wet",
      "rotting",
      "blight",
      "spots",
      "patches"
    ],
    "check": "In the early morning, look under the leaves for white fuzzy growth at the edge of the dark patches.",
    "next": "If you see it, act today and call a local agronomist, because blight can destroy a crop within days."
  },
  {
    "id": "colorado-potato-beetle",
    "name": "Colorado potato beetle",
    "crops": [
      "potato"
    ],
    "keywords": [
      "beetle",
      "beetles",
      "striped",
      "larvae",
      "holes",
      "eaten",
      "eating"
    ],
    "check": "Look under the leaves for clusters of orange eggs and for reddish larvae.",
    "next": "In a small plot, remove them by hand; for a larger field, ask an agronomist about control options."
  },
  {
    "id": "fall-armyworm-or-another-caterpillar",
    "name": "fall armyworm or another caterpillar",
    "crops": [
      "maize"
    ],
    "keywords": [
      "holes",
      "ragged",
      "caterpillar",
      "caterpillars",
      "worm",
      "worms",
      "eaten",
      "sawdust"
    ],
    "check": "Open the centre of the plant and look for caterpillars or droppings that look like wet sawdust.",
    "next": "Count how many plants out of twenty are affected and give that number to your extension officer."
  },
  {
    "id": "water-stress",
    "name": "water stress",
    "crops": [
      "barley",
      "cotton",
      "maize",
      "potato",
      "tomato",
      "wheat"
    ],
    "keywords": [
      "wilting",
      "wilted",
      "drooping",
      "curling",
      "rolled",
      "dry",
      "thirsty"
    ],
    "check": "Dig a hand deep near the roots and feel the soil; also check whether the plants recover overnight.",
    "next": "If the soil is dry, irrigate in the cool part of the day; if it is wet, suspect a root problem instead."
  },
  {
    "id": "weed-competition",
    "name": "weed competition",
    "crops": [
      "barley",
      "cotton",
      "maize",
      "wheat"
    ],
    "keywords": [
      "weed",
      "weeds",
      "grass",
      "thistle"
    ],
    "check": "Count the weeds in five one metre squares across the field and note whether they are broadleaf or grassy.",
    "next": "Give the counts and the crop growth stage to an agronomist, because timing decides which control works."
  },
  {
    "id": "aphids",
    "name": "aphids",
    "crops": [
      "barley",
      "cabbage",
      "cotton",
      "cucumber",
      "pepper",
      "wheat"
    ],
    "keywords": [
      "aphid",
      "aphids",
      "sticky",
      "curling",
      "curled",
      "insects",
      "bugs"
    ],
    "check": "Look under the young leaves for clusters of small soft insects and a sticky coating.",
    "next": "Count how many plants out of twenty have them, note any ladybirds, and ask an agronomist before spraying."
  },
  {
    "id": "spider-mites",
    "name": "spider mites",
    "crops": [
      "cotton",
      "cucumber",
      "soybean",
      "tomato"
    ],
    "keywords": [
      "web",
      "webs",
      "webbing",
      "speckled",
      "dots",
      "bronze",
      "mites"
    ],
    "check": "Tap a leaf over white paper and look for tiny moving specks.",
    "next": "Check the dry and dusty edges of the field first, and show an agronomist a leaf sample."
  },
  {
    "id": "downy-mildew",
    "name": "downy mildew",
    "crops": [
      "cucumber",
      "grape",
      "onion"
    ],
    "keywords": [
      "mildew",
      "fuzz",
      "fuzzy",
      "patches",
      "purple",
      "grey",
      "gray"
    ],
    "check": "In the early morning, look under the yellow patches for grey or purple fuzz.",
    "next": "If you see it, avoid wetting the leaves and contact an agronomist soon, because it spreads in damp weather."
  },
  {
    "id": "blossom-end-rot",
    "name": "blossom end rot",
    "crops": [
      "pepper",
      "tomato"
    ],
    "keywords": [
      "fruit",
      "fruits",
      "sunken",
      "rot",
      "rotten",
      "end"
    ],
    "check": "See whether the dark sunken patch is only on the bottom end of the fruit, away from the stem.",
    "next": "If so, it is usually linked to uneven watering, so keep the soil evenly moist."
  },
  {
    "id": "potassium-deficiency",
    "name": "potassium deficiency",
    "crops": [
      "cotton",
      "maize",
      "potato",
      "soybean"
    ],
    "keywords": [
      "edges",
      "edge",
      "margins",
      "scorched",
      "burnt",
      "burned"
    ],
    "check": "See whether the edges of the older leaves turn yellow or brown while the middle stays green.",
    "next": "If so, get a soil or leaf test before adding fertiliser."
  },
  {
    "id": "iron-chlorosis",
    "name": "iron chlorosis",
    "crops": [
      "apple",
      "grape",
      "soybean"
    ],
    "keywords": [
      "yellow",
      "yellowing",
      "young",
      "new",
      "top",
      "veins"
    ],
    "check": "See whether the youngest leaves are yellow while their veins stay green.",
    "next": "If so, ask for a soil pH test, because this is common in soils with a high pH."
  },
  {
    "id": "locusts-or-grasshoppers",
    "name": "locusts or grasshoppers",
    "crops": [
      "alfalfa",
      "barley",
      "cotton",
      "maize",
      "wheat"
    ],
    "keywords": [
      "locust",
      "locusts",
      "grasshopper",
      "grasshoppers",
      "swarm",
      "jumping"
    ],
    "check": "Walk along the field edge and note how many jump up in each square metre.",
    "next": "If there are many, report it to the local plant protection service today, because control usually has to cover the whole area."
  },
  {
    "id": "salt-stress",
    "name": "salt stress",
    "crops": [
      "alfalfa",
      "barley",
      "cotton",
      "maize",
      "rice",
      "wheat"
    ],
    "keywords": [
      "salt",
      "salty",
      "crust",
      "bare",
      "stunted"
    ],
    "check": "Look for a white crust on the soil, especially in the low or bare parts of the field.",
    "next": "If you find it, ask for a soil salinity test before changing irrigation or fertiliser."
  },
  {
    "id": "fire-blight",
    "name": "fire blight",
    "crops": [
      "apple",
      "pear"
    ],
    "keywords": [
      "burnt",
      "burned",
      "black",
      "blackened",
      "blossom",
      "blossoms",
      "shoots",
      "hooked",
      "scorched"
    ],
    "check": "Look for blackened shoots with the tip bent like a hook and dead leaves still attached.",
    "next": "Do not move cuttings or tools to other trees, and call the plant protection service, because it spreads quickly."
  }
];
