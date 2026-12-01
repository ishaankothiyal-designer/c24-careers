// Curated from the existing Life source archive and support programme records.
// Missing workshop and inclusion stories are tracked in docs/life-galleries-2026-11-30.md.
export const lifeGalleries = [
  {id:'thriving',title:'Thriving',stories:[
    {id:'academy',title:'Learning at Jakkur',caption:'Colleagues at the opening of the Cars24 Training Academy in Jakkur.',date:'October 2026',src:'/img/life/academy-02.webp',width:1800,height:1202,alt:'Colleagues gathered outside the Cars24 Training Academy in Jakkur'},
    {id:'ubuntu',title:'Ubuntu',caption:'Builders and their families coming together at the November celebration.',date:'November 2026',src:'/img/life/ubuntu-november.webp',width:1800,height:1200,alt:'Builders and families at the November Ubuntu celebration'},
    {id:'recognition',title:'Founders’ Awards',caption:'Recognising the people behind the work at the 2025 Founders’ Awards.',date:'August 2025',src:'/img/life/founders-DSC01900.webp',width:1800,height:1200,alt:'An award presentation at the 2025 Founders’ Awards'},
  ]},
  {id:'wellbeing',title:'Wellbeing',stories:[
    {id:'badminton',title:'Time on the court',caption:'Colleagues making time to play badminton together.',src:'/img/support/photos/wellbeing-01.jpg',width:1280,height:720,alt:'Cars24 colleagues playing badminton'},
    {id:'running',title:'Running together',caption:'Cars24 colleagues together at a running event.',date:'September 2025',src:'/img/life/running-2025.webp',width:1800,height:1350,alt:'Cars24 colleagues together at a running event'},
    {id:'cricket',title:'A shared love of cricket',caption:'Two Cars24 players celebrating together on the court.',date:'September 2025',src:'/img/life/cricket-01.webp',width:720,height:1280,alt:'Two Cars24 cricket players holding a trophy on the court'},
  ]},
  {id:'inclusion',title:'Diversity, Inclusivity & Equity',stories:[
    {id:'careher',title:'CareHer',src:'/img/life/inclusion-higgsfield-2026-12-01.webp',width:1600,height:905,alt:'AI-generated editorial image of a fictional group collaborating in an accessible workplace',imageCredit:'Illustrative image · AI-generated',caption:'Developed with women at Cars24, CareHer brings support around maternity and the return to work into the conversation about a long-term career.',detail:'Your People partner can explain the current policy, eligibility and support available to you.'},
  ]},
];
export const lifeGallery = id => lifeGalleries.find(gallery=>gallery.id===id);
