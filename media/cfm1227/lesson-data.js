// All readings are in the page bundle so no connection is needed during class.
// Public-domain King James Version. The final field is the first verse number.
const readings = {
  zechariah: ['Zechariah 9:11–12', 'ot/zech/9', [
    'As for thee also, by the blood of thy covenant I have sent forth thy prisoners out of the pit wherein is no water.',
    'Turn you to the strong hold, ye prisoners of hope: even to day do I declare that I will render double unto thee;'
  ], 11],
  promise: ['Isaiah 25:8–9', 'ot/isa/25', [
    'He will swallow up death in victory; and the Lord GOD will wipe away tears from off all faces; and the rebuke of his people shall he take away from off all the earth: for the LORD hath spoken it.',
    'And it shall be said in that day, Lo, this is our God; we have waited for him, and he will save us: this is the LORD; we have waited for him, we will be glad and rejoice in his salvation.'
  ], 8],
  redeemed: ['Isaiah 44:22', 'ot/isa/44', [
    'I have blotted out, as a thick cloud, thy transgressions, and, as a cloud, thy sins: return unto me; for I have redeemed thee.'
  ], 22],
  child: ['Isaiah 9:6', 'ot/isa/9', [
    'For unto us a child is born, unto us a son is given: and the government shall be upon his shoulder: and his name shall be called Wonderful, Counsellor, The mighty God, The everlasting Father, The Prince of Peace.'
  ], 6],
  matthew: ['Matthew 1:23', 'nt/matt/1', [
    'Behold, a virgin shall be with child, and shall bring forth a son, and they shall call his name Emmanuel, which being interpreted is, God with us.'
  ], 23]
};

// The right arrow follows the teaching order. A scripture reference can
// also be opened on its own, then closed to return to the same picture.
const chapters = [
  {
    id:'hope', title:'Prisoners of Hope', time:'0–3', art:'simeon',
    alt:'Simeon holds the infant Jesus close to his face in the temple.',
    steps:[
      {kind:'cover', label:'Come, Follow Me <b>✦</b> Christmas', text:'We Have Waited<br> for Him, <em>and He Will Save Us</em>', credit:'Isaiah 25:9'},
      {kind:'opening', label:'Last week’s invitation', text:'Prisoners<br> <em>of Hope</em>', ref:'zechariah',
        art:'cistern', alt:'A rope hangs from a sunlit opening in the stone of a dry cistern.'}
    ],
    notes:[
      ['cue','Read the title over the picture of Simeon holding Jesus. Advance once.'],
      ['say','“When we last met, I asked you to think about three words. <em>Prisoners of hope.</em>”'],
      ['ask','“What did you make of that phrase?”'],
      ['cue','Give them a few seconds. Hear one or two thoughts.']
    ]
  },
  {
    id:'isaiah', title:'I rejoice in my Redeemer', time:'3–10', art:'bethlehem',
    alt:'A single star shines over the hillside homes of Bethlehem.',
    steps:[
      {read:'promise'},
      {read:'redeemed', highlight:'return unto me; for I have redeemed thee'},
      {kind:'question', label:'I rejoice in my Redeemer', text:'Which of those promises means the most to you <em>right now?</em>'}
    ],
    notes:[
      ['say','“I keep thinking about that baby in Simeon’s arms. That’s who they’d been waiting for. Listen to what Isaiah says He’ll do for us.”'],
      ['cue','Invite someone to read Isaiah 25:8–9. Read Isaiah 44:22 aloud yourself.'],
      ['ask','“Which of those promises means the most to you right now?”'],
      ['cue','Give this conversation time. Then read the last few words of Isaiah 44:22 again.'],
      ['say','“Return unto me; for I have redeemed thee.”']
    ]
  },
  {
    id:'mercy', title:'God and sinners reconciled', time:'10–15', art:'shepherd',
    alt:'A shepherd walks beside his flock through the hills in the morning light.',
    steps:[
      {kind:'carol', label:'Hark! The Herald Angels Sing', text:'“peace on earth, and mercy mild,<br> <em>God and sinners reconciled!”</em>',
        art:'bethlehem', alt:'The star above Bethlehem against a deep blue sky.'},
      {kind:'pasture', text:'“Return <em>unto me.</em>”', ref:'redeemed'}
    ],
    notes:[
      ['say','“I’ve been listening to ‘Hark! The Herald Angels Sing’ this week. I keep coming back to this line.”'],
      ['say','“peace on earth, and mercy mild, <em>God and sinners reconciled!</em>”'],
      ['say','“I’m one of the sinners in that line. Jesus Christ came to bring us back to God.”'],
      ['cue','Advance to the Good Shepherd. Read the invitation slowly, then let the room go quiet.'],
      ['say','“Return unto me.”']
    ]
  },
  {
    id:'names', title:'A name for the coming year', time:'15–18', art:'olive',
    alt:'A slender olive branch in gold and sage against warm ivory.',
    steps:[
      {kind:'titles', text:'Wonderful,<br>Counsellor,<br>The mighty God,<br>The everlasting Father,<br><em>The Prince of Peace.</em>', ref:'child'}
    ],
    notes:[
      ['say','“The hymn says ‘peace on earth.’ Listen to what Isaiah calls that little boy.”'],
      ['cue','Read the names in Isaiah 9:6 slowly. Leave them on the screen.'],
      ['ask','“Which of these names would you like to take into the new year?”'],
      ['cue','Give everyone a quiet moment to write one down.']
    ]
  },
  {
    id:'emmanuel', title:'Emmanuel', time:'18–20', art:'emmanuel',
    alt:'Mary rests her face against her sleeping newborn, Jesus.',
    steps:[
      {kind:'mercy', label:'God and sinners reconciled', text:'We are all in<br><em>His mercy.</em>'},
      {kind:'closing', text:'Emmanuel<br><em>God with us</em>', ref:'matthew'}
    ],
    notes:[
      ['say','“Last time I left you with three words. <em>Prisoners of hope.</em> Today I’d like to leave you with four more. <em>God and sinners reconciled.</em>”'],
      ['say','“We are all in His mercy.”'],
      ['cue','Pause. Advance once to Emmanuel, “God with us.” Close with your own testimony of Jesus Christ.']
    ]
  }
];
