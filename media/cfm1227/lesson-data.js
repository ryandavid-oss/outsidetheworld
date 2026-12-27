// All readings are in the page bundle so no connection is needed during class.
// Public-domain King James Version. The final field is the first verse number.
const readings = {
  zechariah: ['Zechariah 9:11–12', 'ot/zech/9', [
    'As for thee also, by the blood of thy covenant I have sent forth thy prisoners out of the pit wherein is no water.',
    'Turn you to the strong hold, ye prisoners of hope: even to day do I declare that I will render double unto thee;'
  ], 11],
  promise: ['Isaiah 25:8', 'ot/isa/25', [
    'He will swallow up death in victory; and the Lord GOD will wipe away tears from off all faces; and the rebuke of his people shall he take away from off all the earth: for the LORD hath spoken it.'
  ], 8],
  promiseSingle: ['Isaiah 25:9', 'ot/isa/25', [
    'And it shall be said in that day, Lo, this is our God; we have waited for him, and he will save us: this is the LORD; we have waited for him, we will be glad and rejoice in his salvation.'
  ], 9],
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
    ]
  },
  {
    id:'isaiah', title:'I rejoice in my Redeemer', time:'3–10', art:'bethlehem',
    alt:'A single star shines over the hillside homes of Bethlehem.',
    steps:[
      {read:'promise'},
      {read:'promiseSingle', hash:'isaiah-9'},
      {read:'redeemed', hash:'isaiah-2', highlight:'return unto me; for I have redeemed thee'},
      {kind:'question', hash:'isaiah-3', label:'I rejoice in my Redeemer', text:'Which of those promises means the most to you <em>right now?</em>'}
    ]
  },
  {
    id:'mercy', title:'God and sinners reconciled', time:'10–15', art:'shepherd',
    alt:'A shepherd walks beside his flock through the hills in the morning light.',
    steps:[
      {kind:'carol', label:'Hark! The Herald Angels Sing', text:'“peace on earth, and mercy mild,<br> <em>God and sinners reconciled!”</em>',
        art:'bethlehem', alt:'The star above Bethlehem against a deep blue sky.'},
      {kind:'pasture', text:'“Return <em>unto me.</em>”', ref:'redeemed'}
    ]
  },
  {
    id:'names', title:'A name for the coming year', time:'15–18', art:'olive',
    alt:'A slender olive branch in gold and sage against warm ivory.',
    steps:[
      {kind:'titles', text:'Wonderful,<br>Counsellor,<br>The mighty God,<br>The everlasting Father,<br><em>The Prince of Peace.</em>', ref:'child'}
    ]
  },
  {
    id:'emmanuel', title:'Emmanuel', time:'18–20', art:'emmanuel',
    alt:'Mary rests her face against her sleeping newborn, Jesus.',
    steps:[
      {kind:'mercy', label:'God and sinners reconciled', text:'We are all in<br><em>His mercy.</em>'},
      {kind:'closing', text:'Emmanuel<br><em>God with us</em>', ref:'matthew'}
    ]
  }
];
