window.FS = window.FS || {};

window.FS.config = {
  POSITIONS:      ['QB', 'RB', 'FB', 'WR', 'TE', 'OL', 'DL', 'LB', 'DB', 'K', 'P', 'LS'],
  UNITS:          ['offense', 'defense', 'special'],
  LOCATIONS:      ['Home', 'Away', 'Neutral'],
  GAME_TYPES:     ['Regular', 'Playoff'],
  MODES:          ['live', 'film'],
  QUARTER_LENGTHS:[10, 12, 15],
  DRIVE_SIDES:    ['own', 'opp', 'mid'],

  // Sack and Scramble are first-class play types for direct button entry.
  // The sack: true flag on Play still exists for edge-case tagging.
  PLAY_TYPES: [
    'Run', 'Pass', 'Sack', 'Scramble',
    'Punt', 'Kickoff', 'PAT', '2PT', 'FG',
    'Penalty', 'Timeout', 'Kneel', 'Spike', 'No Play',
  ],

  PLAY_RESULTS: {
    Run:      ['Gain', 'Loss', 'Touchdown', 'Fumble'],
    Pass:     ['Complete', 'Incomplete', 'Interception', 'Touchdown', 'Fumble'],
    Sack:     ['Sack', 'Fumble', 'Safety'],
    Scramble: ['Gain', 'Loss', 'Touchdown', 'Out of Bounds'],
    Punt:     ['Fair Catch', 'Return', 'Touchback', 'Blocked', 'Out of Bounds'],
    Kickoff:  ['Touchback', 'Return', 'Onside Recovered', 'Onside Lost'],
    PAT:      ['Good', 'No Good', 'Blocked'],
    '2PT':    ['Good', 'No Good'],
    FG:       ['Good', 'No Good', 'Blocked'],
    Penalty:  ['Accepted', 'Declined', 'Offset'],
    Timeout:  ['Offense', 'Defense', 'Official'],
    Kneel:    ['Kneel'],
    Spike:    ['Spike'],
    'No Play':['Penalty', 'False Start', 'Delay of Game'],
  },

  DRIVE_RESULTS: [
    'Touchdown', 'Field Goal', 'Punt', 'Turnover', 'Turnover on Downs', 'Missed FG',
    'End of Half', 'End of Game', 'Safety',
  ],
};
