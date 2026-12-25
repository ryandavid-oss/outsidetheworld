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
  romans: ['Romans 5:8', 'nt/rom/5', [
    'But God commendeth his love toward us, in that, while we were yet sinners, Christ died for us.'
  ], 8],
  reconciled: ['Romans 5:10–11', 'nt/rom/5', [
    'For if, when we were enemies, we were reconciled to God by the death of his Son, much more, being reconciled, we shall be saved by his life.',
    'And not only so, but we also joy in God through our Lord Jesus Christ, by whom we have now received the atonement.'
  ], 10],
  grief: ['Isaiah 53:4–5', 'ot/isa/53', [
    'Surely he hath borne our griefs, and carried our sorrows: yet we did esteem him stricken, smitten of God, and afflicted.',
    'But he was wounded for our transgressions, he was bruised for our iniquities: the chastisement of our peace was upon him; and with his stripes we are healed.'
  ], 4],
  luke: ['Luke 2:25–32', 'nt/luke/2', [
    'And, behold, there was a man in Jerusalem, whose name was Simeon; and the same man was just and devout, waiting for the consolation of Israel: and the Holy Ghost was upon him.',
    'And it was revealed unto him by the Holy Ghost, that he should not see death, before he had seen the Lord’s Christ.',
    'And he came by the Spirit into the temple: and when the parents brought in the child Jesus, to do for him after the custom of the law,',
    'Then took he him up in his arms, and blessed God, and said,',
    'Lord, now lettest thou thy servant depart in peace, according to thy word:',
    'For mine eyes have seen thy salvation,',
    'Which thou hast prepared before the face of all people;',
    'A light to lighten the Gentiles, and the glory of thy people Israel.'
  ], 25],
  psalm: ['Psalm 23:1–4', 'ot/ps/23', [
    'The LORD is my shepherd; I shall not want.',
    'He maketh me to lie down in green pastures: he leadeth me beside the still waters.',
    'He restoreth my soul: he leadeth me in the paths of righteousness for his name’s sake.',
    'Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me; thy rod and thy staff they comfort me.'
  ], 1],
  john: ['John 10:11', 'nt/john/10', [
    'I am the good shepherd: the good shepherd giveth his life for the sheep.'
  ], 11],
  jeremiah: ['Jeremiah 38:11–13', 'ot/jer/38', [
    'So Ebed-melech took the men with him, and went into the house of the king under the treasury, and took thence old cast clouts and old rotten rags, and let them down by cords into the dungeon to Jeremiah.',
    'And Ebed-melech the Ethiopian said unto Jeremiah, Put now these old cast clouts and rotten rags under thine armholes under the cords. And Jeremiah did so.',
    'So they drew up Jeremiah with cords, and took him up out of the dungeon: and Jeremiah remained in the court of the prison.'
  ], 11],
  child: ['Isaiah 9:6', 'ot/isa/9', [
    'For unto us a child is born, unto us a son is given: and the government shall be upon his shoulder: and his name shall be called Wonderful, Counsellor, The mighty God, The everlasting Father, The Prince of Peace.'
  ], 6],
  matthew: ['Matthew 1:23', 'nt/matt/1', [
    'Behold, a virgin shall be with child, and shall bring forth a son, and they shall call his name Emmanuel, which being interpreted is, God with us.'
  ], 23]
};

// In class the arrow keys follow the exact sequence below. The teacher's
// companion follows the same seven section IDs and groups the cues by time.
const chapters = [
  {
    id:'hope', title:'Prisoners of Hope', time:'0–3', art:'cistern',
    alt:'A rope hangs from a sunlit opening in the stone of a dry cistern.',
    steps:[
      {kind:'opening', text:'Prisoners<br><em>of Hope</em>', ref:'zechariah'},
      {kind:'question', label:'Prisoners of hope', text:'What stayed with you about <em>those three words?</em>'},
      {read:'zechariah'}
    ],
    notes:[
      ['say','“When we last met, I left you with three words I think are among the most beautiful in the Old Testament.”'],
      ['ask','“What stayed with you about those three words?”'],
      ['cue','Give the class ten seconds. Welcome one or two voices, then invite someone to read Zechariah 9:11–12. If it’s quiet, ask what the Lord says about His covenant in verse 11.'],
      ['say','“He still calls them prisoners. What gives them hope? I think Isaiah gives us an answer in this week’s Christmas lesson.”']
    ]
  },
  {
    id:'isaiah', title:'We have waited for Him', time:'3–7', art:'bethlehem',
    alt:'A single star shines over the hillside homes of Bethlehem.',
    steps:[
      {kind:'promise', text:'“We have waited for him,<br> <em>and he will save us”</em>', ref:'promise'},
      {read:'promise'},
      {kind:'question', label:'Isaiah 25:8', text:'Why does Isaiah put <em>overcoming death</em> and <em>wiping away tears</em> in the same verse?'},
      {read:'redeemed', highlight:'for I have redeemed thee', extra:'grief'}
    ],
    notes:[
      ['cue','Invite someone to read Isaiah 25:8–9. Listen in verse 8 for what gives the people reason to rejoice in verse 9.'],
      ['ask','“Why does Isaiah put overcoming death and wiping away tears in the same verse?”'],
      ['cue','Read Isaiah 44:22. “What reason does He give us to come back? Listen to the order. ‘Return unto me; for I have redeemed thee.’” If grief comes up, Isaiah 53:4–5 is available here too.'],
      ['say','“Two days ago we celebrated the birth of that Deliverer. I’d like to spend a minute with someone who got to hold Him.”']
    ]
  },
  {
    id:'simeon', title:'Simeon in the temple', time:'7–10', art:'simeon',
    alt:'Simeon holds the sleeping Christ child close to his face in the temple.',
    steps:[
      {kind:'temple', text:'“For mine eyes<br>have seen<br><em>thy salvation”</em>', ref:'luke'},
      {read:'luke'},
      {kind:'question', label:'Luke 2:30', text:'Jesus still had His whole ministry ahead of Him. How could Simeon already say he’d <em>seen salvation?</em>'}
    ],
    notes:[
      ['cue','Let the picture sit for a moment. Read Luke 2:25–32 slowly. The Holy Ghost had promised Simeon he would see the Christ before he died.'],
      ['say','“What had Simeon actually seen?” Let “a baby” be enough.'],
      ['ask','“Jesus still had His whole ministry ahead of Him. How could Simeon already say he’d seen salvation?”'],
      ['cue','Notice what the Spirit does in verses 25–27. After one or two comments, ask what picture of the Savior Israel knew long before Bethlehem.']
    ]
  },
  {
    id:'shepherd', title:'The Good Shepherd', time:'10–14', art:'shepherd',
    alt:'A shepherd walks beside his flock through the hills in the early light.',
    steps:[
      {kind:'pasture', text:'“The Lord is <em>my shepherd”</em>', ref:'psalm'},
      {read:'psalm'},
      {kind:'pair', text:'<span>“<em>He</em> leadeth me”</span><span>“<em>Thou</em> art with me”</span>', label:'Psalm 23:2, 4'},
      {kind:'question', label:'Psalm 23', text:'Why might the psalmist start talking <em>directly to the Shepherd</em> as he enters the valley?'},
      {read:'john'},
      {kind:'memory', text:'Which Old Testament story helped you<br> <em>know Jesus Christ better</em> this year?', extra:'jeremiah'}
    ],
    notes:[
      ['cue','Invite a reader for Psalm 23:1–4. Ask the class to listen for a change in the way the psalmist speaks. Pause on the two phrases.'],
      ['say','“In the pasture he tells us about the Shepherd. ‘He leadeth me.’ In the valley, ‘thou art with me.’”'],
      ['ask','“Why might he start talking directly to the Shepherd as he enters the valley?”'],
      ['cue','Read John 10:11. Invite one Old Testament memory of Christ from this year. If needed, recall the rags Ebed-melech lowered to protect Jeremiah’s arms from the ropes. At minute 14, press 5 for the hymn.']
    ]
  },
  {
    id:'mercy', title:'God and sinners reconciled', time:'14–20', art:'bethlehem',
    alt:'The star above Bethlehem against a deep blue sky.',
    steps:[
      {kind:'carol', label:'Hark! The Herald Angels Sing', text:'“peace on earth, and mercy mild,<br> <em>God and sinners reconciled!”</em>'},
      {read:'romans', highlight:'while we were yet sinners'},
      {kind:'word', label:'A Greek verb related to “sinners”', text:'When I miss the mark,<br> <em>where do I turn?</em>', gloss:'<span lang="grc">ἁμαρτάνω</span> &nbsp;·&nbsp; <i>hamartanō</i>', foot:'To miss the mark, to do wrong, to sin'},
      {kind:'word', label:'Romans 5:11', text:'“we have now <em>received</em><br> the atonement.”', gloss:'<span lang="grc">καταλλαγή</span> &nbsp;·&nbsp; <i>katallagē</i><span class="meaning">reconciliation</span>', ref:'reconciled'},
      {kind:'question', label:'We are all in His mercy', text:'How does it change the way I repent<br> to know that <em>He already loves me?</em>'}
    ],
    notes:[
      ['say','“We started with three words. This week I’ve been listening to ‘Hark! The Herald Angels Sing,’ and four more have stayed with me.”'],
      ['say','“peace on earth, and mercy mild, <em>God and sinners reconciled!</em>”'],
      ['say','“I think we overcomplicate the gospel sometimes. Who are the sinners in that line?” Read Romans 5:8. “Paul says <em>we</em>. When did Christ die for us? <em>While</em> we were still sinners.”'],
      ['cue','The related Greek verb hamartanō can mean to sin or to miss the mark. “When I miss the mark, where do I turn? Remember Isaiah. ‘Return unto me; for I have redeemed thee.’”'],
      ['say','“In Romans 5:11 the Greek word translated ‘atonement’ means reconciliation. What does Paul say we did? We <em>received</em> it. Jesus Christ brings us back to God.”'],
      ['ask','“We are all in His mercy. How does it change the way I repent to know that He already loves me?”'],
      ['cue','Give them a moment. If it helps, offer an example. “If I’ve hurt someone, I can pray for help with the very apology I owe.”']
    ]
  },
  {
    id:'names', title:'A name for the coming year', time:'20–23', art:'olive',
    alt:'A slender olive branch in gold and sage against warm ivory.',
    steps:[
      {kind:'titles',text:'Wonderful,<br>Counsellor,<br>The mighty God,<br>The everlasting Father,<br><em>The Prince of Peace.</em>', ref:'child'},
      {read:'child'},
      {kind:'question', label:'A quiet invitation', text:'Which name of Jesus Christ would you like to <em>keep close</em> next year?'}
    ],
    notes:[
      ['cue','Let the hymn lead into Isaiah 9:6. “We just heard ‘peace on earth.’ Listen for the name Isaiah gives the child.” Read slowly.'],
      ['ask','“Which name of Jesus Christ would you like to keep close next year?”'],
      ['cue','Allow thirty seconds to write a name down. Invite anyone who wishes to say just the name aloud. Let each one stand.'],
      ['say','“As we read the New Testament, look for a story that shows why that name fits Him. Jot the reference beside it.”'],
      ['cue','At minute 23, read one more name together in Matthew 1:23.']
    ]
  },
  {
    id:'emmanuel', title:'Emmanuel', time:'23–25', art:'emmanuel',
    alt:'Mary rests her face against her sleeping newborn, Jesus.',
    steps:[
      {read:'matthew'},
      {kind:'mercy', label:'God and sinners reconciled', text:'We are all in<br><em>His mercy.</em>'},
      {kind:'closing', text:'Emmanuel<br><em>God with us</em>', ref:'matthew'}
    ],
    notes:[
      ['cue','Read Matthew 1:23. Advance to the words about mercy and let the room go quiet.'],
      ['say','“Do you remember what the psalmist said in the valley? ‘Thou art with me.’ And what does Matthew tell us Emmanuel means? ‘God with us.’”'],
      ['say','“Some of us will carry the same prayer into January that we brought with us last January. I think there’s room for us in those words, ‘prisoners of hope.’”'],
      ['say','“Last time I asked you to remember ‘prisoners of hope.’ Today I’d like to leave you with four more words. God and sinners reconciled. We are all in His mercy.”'],
      ['cue','Advance to Emmanuel. Close with your own witness of Jesus Christ.']
    ]
  }
];
