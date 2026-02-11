# ReduxTICTACTOE

It is micro project of tic-tac-toe game, developed with React and Redux. UI developed with atomic design.

## Prerequisites
- nodejs && npm

## Installation and run:
```
npm install
npm start
```

## Files in project:
├── Readme.md </br>
├── package-lock.json </br>
├── package.json </br>
├── public </br>
│   └── index.html </br>
└── src </br>
    ├── App.js - main app component</br>
    ├── actions </br>
    │   └── boardActions.js - action creators</br>
    ├── components </br>
    │   ├── atoms </br>
    │   │   └── Button.jsx - button atom component</br>
    │   └── organisms </br>
    │       ├── Board.jsx - board component</br>
    │       ├── Field.jsx  - single figure component</br>
    │       ├── TimeLabel.jsx - label with time left</br>
    │       ├── TurnLabel.jsx - label with determining figure turn</br>
    │       └── WinnerLabel.jsx - label with winner description</br>
    ├── index.js - react main js file</br>
    ├── reducers </br>
    │   └── boardReducer.js - redux reducers and state definition - slice</br>
    ├── store.js -redux store</br>
    └── styles.css