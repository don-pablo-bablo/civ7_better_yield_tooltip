// A reference set: every panel the tooltip drew in one game, kept for the mock.
//
// Game: Napoleon (Han), Antiquity, turn 20, 2 settlements: Chang'an and Huaiyang. One reading per
// tile, from build byt-18 / panel-15. 44 panels and 127 yield rows, none Unattributed and no
// guesses.
//
// Covers three Great Walls, a civ's unique improvement: one over a Woodcutter and two over a Mine.
// Also many rural improvements, fishing boats and a harbour.
export const FIXTURES = [
 {
  "label": "Chang'an (19,36)",
  "cityName": "Chang'an",
  "loc": {
   "x": 19,
   "y": 36
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Base Tile",
    "isPlot": true,
    "icon": null,
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_GOLD",
      "name": "Gold",
      "icon": "url('blp:Yield_Gold')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "label": "Fenghuo I",
        "value": 2,
        "kind": "bonus",
        "sourceIcon": "url('blp:icon_tradition')",
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": [
       {
        "name": "Fenghuo I",
        "amount": 2,
        "icon": "url('blp:Yield_Gold')",
        "sourceIcon": "url('blp:icon_tradition')",
        "sourceIcons": null
       }
      ]
     },
     {
      "type": "YIELD_CULTURE",
      "name": "Culture",
      "icon": "url('blp:Yield_Culture')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Goddess of Festivals",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": "url('blp:pant_festivals')",
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": [
       {
        "name": "Goddess of Festivals",
        "amount": 1,
        "icon": "url('blp:Yield_Culture')",
        "sourceIcon": "url('blp:pant_festivals')",
        "sourceIcons": null
       }
      ]
     }
    ]
   },
   {
    "name": "Granary",
    "isPlot": false,
    "icon": "url('blp:buildicon_granary')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   },
   {
    "name": "Palace",
    "isPlot": false,
    "icon": "url('fs://game/buildicon_palace')",
    "countsAs": null,
    "specialists": null,
    "slots": [
     {
      "name": "Codex",
      "image": "url(\"fs://game/gw_tablet2.png\")",
      "empty": false
     }
    ],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 5,
      "gap": 0,
      "parts": [
       {
        "amount": 5,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 6,
      "gap": 0,
      "parts": [
       {
        "amount": 5,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "label": "Tool Making",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": "url('blp:icon_policy')",
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": [
       {
        "name": "Tool Making",
        "amount": 1,
        "icon": "url('blp:Yield_Production')",
        "sourceIcon": "url('blp:icon_policy')",
        "sourceIcons": null
       }
      ]
     },
     {
      "type": "YIELD_SCIENCE",
      "name": "Science",
      "icon": "url('blp:Yield_Science')",
      "total": 5,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Adjacency",
        "kind": "adjacency",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "amount": 2,
        "term": "Great Works",
        "kind": "greatWorks",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "label": "Tool Making",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": "url('blp:icon_policy')",
        "sourceIcons": null,
        "candidates": null
       },
       {
        "label": "Scientific Attribute Skills",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": "url('fs://game/att_scientific')",
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": [
       {
        "name": "Tool Making",
        "amount": 1,
        "icon": "url('blp:Yield_Science')",
        "sourceIcon": "url('blp:icon_policy')",
        "sourceIcons": null
       },
       {
        "name": "Scientific Attribute Skills",
        "amount": 1,
        "icon": "url('blp:Yield_Science')",
        "sourceIcon": "url('fs://game/att_scientific')",
        "sourceIcons": null
       }
      ]
     },
     {
      "type": "YIELD_CULTURE",
      "name": "Culture",
      "icon": "url('blp:Yield_Culture')",
      "total": 3,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Adjacency",
        "kind": "adjacency",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "label": "Charismatic Leader",
        "value": 2,
        "kind": "bonus",
        "sourceIcon": "url('blp:icon_policy')",
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": [
       {
        "name": "Charismatic Leader",
        "amount": 2,
        "icon": "url('blp:Yield_Culture')",
        "sourceIcon": "url('blp:icon_policy')",
        "sourceIcons": null
       }
      ]
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 5,
      "gap": 0,
      "parts": [
       {
        "amount": 5,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_DIPLOMACY",
      "name": "Influence",
      "icon": "url('blp:yield_influence')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Diplomatic Attribute Skills",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": "url('fs://game/att_political')",
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": [
       {
        "name": "Diplomatic Attribute Skills",
        "amount": 1,
        "icon": "url('blp:yield_influence')",
        "sourceIcon": "url('fs://game/att_political')",
        "sourceIcons": null
       }
      ]
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (19,37)",
  "cityName": "Chang'an",
  "loc": {
   "x": 19,
   "y": 37
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Altar",
    "isPlot": false,
    "icon": "url('blp:buildicon_altar')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "label": "Xumin Zhao",
        "value": 2,
        "kind": "bonus",
        "sourceIcon": "url('blp:icon_tradition')",
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": [
       {
        "name": "Xumin Zhao",
        "amount": 2,
        "icon": "url('blp:Yield_Food')",
        "sourceIcon": "url('blp:icon_tradition')",
        "sourceIcons": null
       }
      ]
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 3,
      "gap": 0,
      "parts": [
       {
        "amount": 3,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (18,36)",
  "cityName": "Chang'an",
  "loc": {
   "x": 18,
   "y": 36
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Woodcutter",
    "isPlot": false,
    "icon": "url('blp:impicon_woodcutter')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 2,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "amount": 1,
        "term": "Warehouse",
        "kind": "warehouse",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Appeal Bonus",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (19,35)",
  "cityName": "Chang'an",
  "loc": {
   "x": 19,
   "y": 35
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Quarry",
    "isPlot": false,
    "icon": "url('blp:impicon_quarry')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_SCIENCE",
      "name": "Science",
      "icon": "url('blp:Yield_Science')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "From Resources",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (18,35)",
  "cityName": "Chang'an",
  "loc": {
   "x": 18,
   "y": 35
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Mine",
    "isPlot": false,
    "icon": "url('blp:impicon_mine')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Appeal Bonus",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (20,36)",
  "cityName": "Chang'an",
  "loc": {
   "x": 20,
   "y": 36
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Base Tile",
    "isPlot": true,
    "icon": null,
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_CULTURE",
      "name": "Culture",
      "icon": "url('blp:Yield_Culture')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Goddess of Festivals",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": "url('blp:pant_festivals')",
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": [
       {
        "name": "Goddess of Festivals",
        "amount": 1,
        "icon": "url('blp:Yield_Culture')",
        "sourceIcon": "url('blp:pant_festivals')",
        "sourceIcons": null
       }
      ]
     }
    ]
   },
   {
    "name": "Library",
    "isPlot": false,
    "icon": "url('blp:buildicon_library')",
    "countsAs": null,
    "specialists": null,
    "slots": [
     {
      "name": "Codex",
      "image": "url(\"fs://game/gw_horizontalscroll.png\")",
      "empty": false
     },
     {
      "name": "Codex",
      "image": "url(\"fs://game/gw_horizontalscroll.png\")",
      "empty": false
     }
    ],
    "yields": [
     {
      "type": "YIELD_SCIENCE",
      "name": "Science",
      "icon": "url('blp:Yield_Science')",
      "total": 12,
      "gap": 0,
      "parts": [
       {
        "amount": 5,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "amount": 3,
        "term": "Adjacency",
        "kind": "adjacency",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "amount": 4,
        "term": "Great Works",
        "kind": "greatWorks",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": [
       {
        "name": "Philosopher's Circle",
        "amount": 2,
        "icon": "url('blp:Yield_Science')",
        "sourceIcon": "url('blp:bonustype_scientific.png')",
        "sourceIcons": null
       }
      ]
     }
    ]
   },
   {
    "name": "Saw Pit",
    "isPlot": false,
    "icon": "url('blp:buildicon_sawpit')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (18,37)",
  "cityName": "Chang'an",
  "loc": {
   "x": 18,
   "y": 37
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Bath",
    "isPlot": false,
    "icon": "url('blp:buildicon_bath')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 4,
      "gap": 0,
      "parts": [
       {
        "amount": 4,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (20,37)",
  "cityName": "Chang'an",
  "loc": {
   "x": 20,
   "y": 37
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Quarry",
    "isPlot": false,
    "icon": "url('blp:impicon_quarry')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 3,
      "gap": 0,
      "parts": [
       {
        "amount": 2,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "label": "From Resources",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (20,35)",
  "cityName": "Chang'an",
  "loc": {
   "x": 20,
   "y": 35
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Great Wall",
    "isPlot": false,
    "icon": "url('blp:impicon_greatwall')",
    "countsAs": {
     "name": "Woodcutter",
     "icon": "url('blp:impicon_woodcutter')"
    },
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "amount": 1,
        "term": "Warehouse",
        "kind": "warehouse",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_GOLD",
      "name": "Gold",
      "icon": "url('blp:Yield_Gold')",
      "total": 3,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "label": "Additions",
        "value": 2,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_CULTURE",
      "name": "Culture",
      "icon": "url('blp:Yield_Culture')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "amount": 2,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Adjacency",
        "kind": "adjacency",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "label": "Appeal Bonus",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (21,36)",
  "cityName": "Chang'an",
  "loc": {
   "x": 21,
   "y": 36
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Woodcutter",
    "isPlot": false,
    "icon": "url('blp:impicon_woodcutter')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 2,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "amount": 1,
        "term": "Warehouse",
        "kind": "warehouse",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Appeal Bonus",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (19,38)",
  "cityName": "Chang'an",
  "loc": {
   "x": 19,
   "y": 38
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Garden",
    "isPlot": false,
    "icon": "url('blp:buildicon_garden')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 6,
      "gap": 0,
      "parts": [
       {
        "amount": 3,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "amount": 1,
        "term": "Adjacency",
        "kind": "adjacency",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "label": "Xumin Zhao",
        "value": 2,
        "kind": "bonus",
        "sourceIcon": "url('blp:icon_tradition')",
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": [
       {
        "name": "Xumin Zhao",
        "amount": 2,
        "icon": "url('blp:Yield_Food')",
        "sourceIcon": "url('blp:icon_tradition')",
        "sourceIcons": null
       }
      ]
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "amount": 2,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (17,37)",
  "cityName": "Chang'an",
  "loc": {
   "x": 17,
   "y": 37
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Camp",
    "isPlot": false,
    "icon": "url('blp:impicon_camp')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 2,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Warehouse",
        "kind": "warehouse",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_CULTURE",
      "name": "Culture",
      "icon": "url('blp:Yield_Culture')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "From Resources",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Appeal Bonus",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (18,38)",
  "cityName": "Chang'an",
  "loc": {
   "x": 18,
   "y": 38
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Monument",
    "isPlot": false,
    "icon": "url('blp:buildicon_monument')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_CULTURE",
      "name": "Culture",
      "icon": "url('blp:Yield_Culture')",
      "total": 3,
      "gap": 0,
      "parts": [
       {
        "amount": 3,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_DIPLOMACY",
      "name": "Influence",
      "icon": "url('blp:yield_influence')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "amount": 2,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (21,37)",
  "cityName": "Chang'an",
  "loc": {
   "x": 21,
   "y": 37
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Mine",
    "isPlot": false,
    "icon": "url('blp:impicon_mine')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "label": "From Resources",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (20,38)",
  "cityName": "Chang'an",
  "loc": {
   "x": 20,
   "y": 38
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Camp",
    "isPlot": false,
    "icon": "url('blp:impicon_camp')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "label": "From Resources",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Warehouse",
        "kind": "warehouse",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (19,39)",
  "cityName": "Chang'an",
  "loc": {
   "x": 19,
   "y": 39
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Camp",
    "isPlot": false,
    "icon": "url('blp:impicon_camp')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 3,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "amount": 1,
        "term": "Warehouse",
        "kind": "warehouse",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "label": "From Resources",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_CULTURE",
      "name": "Culture",
      "icon": "url('blp:Yield_Culture')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Appeal Bonus",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (17,36)",
  "cityName": "Chang'an",
  "loc": {
   "x": 17,
   "y": 36
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Fishing Boat",
    "isPlot": false,
    "icon": "url('blp:impicon_fishing')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "amount": 1,
        "term": "Warehouse",
        "kind": "warehouse",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Warehouse",
        "kind": "warehouse",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_GOLD",
      "name": "Gold",
      "icon": "url('blp:Yield_Gold')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (17,35)",
  "cityName": "Chang'an",
  "loc": {
   "x": 17,
   "y": 35
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Woodcutter",
    "isPlot": false,
    "icon": "url('blp:impicon_woodcutter')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 2,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "amount": 1,
        "term": "Warehouse",
        "kind": "warehouse",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Appeal Bonus",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (19,34)",
  "cityName": "Chang'an",
  "loc": {
   "x": 19,
   "y": 34
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Mine",
    "isPlot": false,
    "icon": "url('blp:impicon_mine')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Appeal Bonus",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (18,34)",
  "cityName": "Chang'an",
  "loc": {
   "x": 18,
   "y": 34
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Woodcutter",
    "isPlot": false,
    "icon": "url('blp:impicon_woodcutter')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 2,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "amount": 1,
        "term": "Warehouse",
        "kind": "warehouse",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (20,34)",
  "cityName": "Chang'an",
  "loc": {
   "x": 20,
   "y": 34
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Mine",
    "isPlot": false,
    "icon": "url('blp:impicon_mine')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "From Resources",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_GOLD",
      "name": "Gold",
      "icon": "url('blp:Yield_Gold')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (21,34)",
  "cityName": "Chang'an",
  "loc": {
   "x": 21,
   "y": 34
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Great Wall",
    "isPlot": false,
    "icon": "url('blp:impicon_greatwall')",
    "countsAs": {
     "name": "Mine",
     "icon": "url('blp:impicon_mine')"
    },
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_GOLD",
      "name": "Gold",
      "icon": "url('blp:Yield_Gold')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "label": "Additions",
        "value": 2,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_CULTURE",
      "name": "Culture",
      "icon": "url('blp:Yield_Culture')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "amount": 2,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 3,
      "gap": 0,
      "parts": [
       {
        "amount": 2,
        "term": "Adjacency",
        "kind": "adjacency",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "label": "Appeal Bonus",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (21,35)",
  "cityName": "Chang'an",
  "loc": {
   "x": 21,
   "y": 35
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Woodcutter",
    "isPlot": false,
    "icon": "url('blp:impicon_woodcutter')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 2,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "amount": 1,
        "term": "Warehouse",
        "kind": "warehouse",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Appeal Bonus",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (22,36)",
  "cityName": "Chang'an",
  "loc": {
   "x": 22,
   "y": 36
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Camp",
    "isPlot": false,
    "icon": "url('blp:impicon_camp')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 2,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Warehouse",
        "kind": "warehouse",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_CULTURE",
      "name": "Culture",
      "icon": "url('blp:Yield_Culture')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "From Resources",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (17,38)",
  "cityName": "Chang'an",
  "loc": {
   "x": 17,
   "y": 38
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Farm",
    "isPlot": false,
    "icon": "url('blp:impicon_farm')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 3,
      "gap": 0,
      "parts": [
       {
        "amount": 2,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "amount": 1,
        "term": "Warehouse",
        "kind": "warehouse",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "label": "Appeal Bonus",
        "value": 2,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (17,39)",
  "cityName": "Chang'an",
  "loc": {
   "x": 17,
   "y": 39
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Base Tile",
    "isPlot": true,
    "icon": null,
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_CULTURE",
      "name": "Culture",
      "icon": "url('blp:Yield_Culture')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Goddess of Festivals",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": "url('blp:pant_festivals')",
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": [
       {
        "name": "Goddess of Festivals",
        "amount": 1,
        "icon": "url('blp:Yield_Culture')",
        "sourceIcon": "url('blp:pant_festivals')",
        "sourceIcons": null
       }
      ]
     }
    ]
   },
   {
    "name": "Fishing Quay",
    "isPlot": false,
    "icon": "url('blp:buildicon_fishingquay')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   },
   {
    "name": "Harbor",
    "isPlot": false,
    "icon": "url('blp:buildicon_harbor')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (18,39)",
  "cityName": "Chang'an",
  "loc": {
   "x": 18,
   "y": 39
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Fishing Boat",
    "isPlot": false,
    "icon": "url('blp:impicon_fishing')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 3,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "amount": 1,
        "term": "Warehouse",
        "kind": "warehouse",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "label": "From Resources",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Warehouse",
        "kind": "warehouse",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_GOLD",
      "name": "Gold",
      "icon": "url('blp:Yield_Gold')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (17,34)",
  "cityName": "Chang'an",
  "loc": {
   "x": 17,
   "y": 34
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Plantation",
    "isPlot": false,
    "icon": "url('blp:impicon_plant')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Warehouse",
        "kind": "warehouse",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "label": "From Resources",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_GOLD",
      "name": "Gold",
      "icon": "url('blp:Yield_Gold')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Appeal Bonus",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Chang'an (20,33)",
  "cityName": "Chang'an",
  "loc": {
   "x": 20,
   "y": 33
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Great Wall",
    "isPlot": false,
    "icon": "url('blp:impicon_greatwall')",
    "countsAs": {
     "name": "Mine",
     "icon": "url('blp:impicon_mine')"
    },
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_GOLD",
      "name": "Gold",
      "icon": "url('blp:Yield_Gold')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "label": "Additions",
        "value": 2,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_CULTURE",
      "name": "Culture",
      "icon": "url('blp:Yield_Culture')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "amount": 2,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Adjacency",
        "kind": "adjacency",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Huaiyang (18,28)",
  "cityName": "Huaiyang",
  "loc": {
   "x": 18,
   "y": 28
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "City Hall",
    "isPlot": false,
    "icon": "url('fs://game/buildicon_cityhall')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 3,
      "gap": 0,
      "parts": [
       {
        "amount": 3,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_SCIENCE",
      "name": "Science",
      "icon": "url('blp:Yield_Science')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Scientific Attribute Skills",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": "url('fs://game/att_scientific')",
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": [
       {
        "name": "Scientific Attribute Skills",
        "amount": 1,
        "icon": "url('blp:Yield_Science')",
        "sourceIcon": "url('fs://game/att_scientific')",
        "sourceIcons": null
       }
      ]
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 3,
      "gap": 0,
      "parts": [
       {
        "amount": 3,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Huaiyang (18,29)",
  "cityName": "Huaiyang",
  "loc": {
   "x": 18,
   "y": 29
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Fishing Boat",
    "isPlot": false,
    "icon": "url('blp:impicon_fishing')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_GOLD",
      "name": "Gold",
      "icon": "url('blp:Yield_Gold')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Huaiyang (18,27)",
  "cityName": "Huaiyang",
  "loc": {
   "x": 18,
   "y": 27
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Fishing Boat",
    "isPlot": false,
    "icon": "url('blp:impicon_fishing')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_SCIENCE",
      "name": "Science",
      "icon": "url('blp:Yield_Science')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Huaiyang (17,27)",
  "cityName": "Huaiyang",
  "loc": {
   "x": 17,
   "y": 27
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Farm",
    "isPlot": false,
    "icon": "url('blp:impicon_farm')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_SCIENCE",
      "name": "Science",
      "icon": "url('blp:Yield_Science')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Appeal Bonus",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Huaiyang (19,28)",
  "cityName": "Huaiyang",
  "loc": {
   "x": 19,
   "y": 28
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Farm",
    "isPlot": false,
    "icon": "url('blp:impicon_farm')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "label": "Appeal Bonus",
        "value": 2,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Huaiyang (17,29)",
  "cityName": "Huaiyang",
  "loc": {
   "x": 17,
   "y": 29
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Fishing Boat",
    "isPlot": false,
    "icon": "url('blp:impicon_fishing')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_GOLD",
      "name": "Gold",
      "icon": "url('blp:Yield_Gold')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Huaiyang (20,28)",
  "cityName": "Huaiyang",
  "loc": {
   "x": 20,
   "y": 28
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Expedition Base",
    "isPlot": false,
    "icon": "url('blp:impicon_expeditionbase')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 2,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 4,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 4,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Huaiyang (20,29)",
  "cityName": "Huaiyang",
  "loc": {
   "x": 20,
   "y": 29
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Expedition Base",
    "isPlot": false,
    "icon": "url('blp:impicon_expeditionbase')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 2,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 4,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 4,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Huaiyang (20,27)",
  "cityName": "Huaiyang",
  "loc": {
   "x": 20,
   "y": 27
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Mine",
    "isPlot": false,
    "icon": "url('blp:impicon_mine')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "label": "From Resources",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "label": "Appeal Bonus",
        "value": 2,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Huaiyang (21,28)",
  "cityName": "Huaiyang",
  "loc": {
   "x": 21,
   "y": 28
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Expedition Base",
    "isPlot": false,
    "icon": "url('blp:impicon_expeditionbase')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 2,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 4,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 4,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Huaiyang (20,30)",
  "cityName": "Huaiyang",
  "loc": {
   "x": 20,
   "y": 30
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Fishing Boat",
    "isPlot": false,
    "icon": "url('blp:impicon_fishing')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_GOLD",
      "name": "Gold",
      "icon": "url('blp:Yield_Gold')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "label": "Appeal Bonus",
        "value": 2,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Huaiyang (19,30)",
  "cityName": "Huaiyang",
  "loc": {
   "x": 19,
   "y": 30
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Fishing Boat",
    "isPlot": false,
    "icon": "url('blp:impicon_fishing')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 2,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_CULTURE",
      "name": "Culture",
      "icon": "url('blp:Yield_Culture')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Huaiyang (19,31)",
  "cityName": "Huaiyang",
  "loc": {
   "x": 19,
   "y": 31
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Farm",
    "isPlot": false,
    "icon": "url('blp:impicon_farm')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_PRODUCTION",
      "name": "Production",
      "icon": "url('blp:Yield_Production')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_HAPPINESS",
      "name": "Happiness",
      "icon": "url('blp:Yield_Happiness')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Appeal Bonus",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Huaiyang (17,30)",
  "cityName": "Huaiyang",
  "loc": {
   "x": 17,
   "y": 30
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Fishing Boat",
    "isPlot": false,
    "icon": "url('blp:impicon_fishing')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_GOLD",
      "name": "Gold",
      "icon": "url('blp:Yield_Gold')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 },
 {
  "label": "Huaiyang (16,30)",
  "cityName": "Huaiyang",
  "loc": {
   "x": 16,
   "y": 30
  },
  "emptyMessage": "Nothing on this tile is producing a yield the city accounts for.",
  "groups": [
   {
    "name": "Fishing Boat",
    "isPlot": false,
    "icon": "url('blp:impicon_fishing')",
    "countsAs": null,
    "specialists": null,
    "slots": [],
    "yields": [
     {
      "type": "YIELD_FOOD",
      "name": "Food",
      "icon": "url('blp:Yield_Food')",
      "total": 2,
      "gap": 0,
      "parts": [
       {
        "amount": 1,
        "term": "Base Yield",
        "kind": "base",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       },
       {
        "label": "From Resources",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     },
     {
      "type": "YIELD_GOLD",
      "name": "Gold",
      "icon": "url('blp:Yield_Gold')",
      "total": 1,
      "gap": 0,
      "parts": [
       {
        "label": "Natural Yield",
        "value": 1,
        "kind": "bonus",
        "sourceIcon": null,
        "sourceIcons": null,
        "candidates": null
       }
      ],
      "abilities": []
     }
    ]
   }
  ]
 }
];
