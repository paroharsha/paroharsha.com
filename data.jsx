// data.jsx — pieces shown across the site
// Real titles from Paro's site + a few invented neighbors for constellation density.
// Each piece has a "story" (full text) for ones with writing; others are art-only.

const PIECES = [
  {
    id: "five-years",
    title: "Five years",
    date: "Nov 17, 2026",
    read: "1 min",
    palette: ["#4ad15c", "#5b4b9a"],
    glyph: "serpent",
    pos: { x: 0.78, y: 0.18 },
    image: "assets/five-years.webp",
    excerpt: "But life is not linear.",
    story: [
      "November 5th was my wedding anniversary. I have been married to Kartik for five, whole years. Anniversaries and birthdays have a way of making you feel like time is linear. Another year has gone by, time marches on ever forward in a straight line. The world is moving forward in time. History might repeat itself but time cannot be regained once lost. I’ll never experience my fifth wedding anniversary again.",
      "But life is not linear. It moves forward and backwards, up and down, doubling back on itself when you change your mind about something or standing still when you don’t. It curves around this linear timeline like a planet in irregular motion around the sun. The moment I inhabited that day, when I wished my husband a happy anniversary, will return. It will be a different time and a different world and maybe a different place. But it will be the same moment, I’m sure of that. I will come back to myself year after year to find that very same moment though time keeps pushing me in a seemingly linear trajectory that should make it impossible. Each year as I come back to this moment, I will not have rotted. Thanks to my partner, I will have bloomed.",
    ],
  },
  {
    id: "sun-bear",
    title: "Sun Bear",
    date: "Oct 2, 2026",
    read: "3 min",
    palette: ["#ffe100", "#5b6fb5"],
    glyph: "bear",
    pos: { x: 0.16, y: 0.24 },
    image: "assets/sun-bear.webp",
    excerpt: "On a question, a verdict, and a shared enemy",
    story: [
      "After several thousand years of systemic oppression and violence directed at women and queer people, the discourse has been reduced to one inane question, circulated online: *would you rather be alone in the woods with a man or a bear?*",
      "The answer, given by women and queer people in overwhelming numbers, was the bear.",
      "The choice is not sentimental. It is empirical. A bear is appetite and instinct. It does not interrogate what a woman was wearing, retain counsel, convene a panel of inquiry, or suggest that she has misremembered. A bear has never induced in its victim a doubt about her own testimony. Women and queer people have been asked to choose between two kinds of danger, and they have chosen the one they can read. One would take even the bear of *Annihilation*, who at least reflects one's own pain. Any bear will do: the sloth bear, the grizzly, the Himalayan brown bear, the sun bear with the crescent on his chest, holding the very light in his claws.",
      "The evidence for this preference is not abstract. In Delhi, a city long associated with rape culture, three men allegedly impersonated police officers in order to reach a seventeen-year-old girl in a public park. They addressed her in the language of the law, and the law became the disguise. The municipal response was to restrict access to parks after sunset: a measure that constrains the movements of girls rather than the conduct of men.",
      "At Cornell, an institution in which women are presumed to be safe, in a nation we are taught to call \"developed,\" a young woman alleges that she was assaulted by seven men. The university's response, according to her complaint, consisted largely of suspensions and written assignments. The geography differs, but the sequence holds: the harm, then the doubt, then the lesson that safety is a woman's or a queer person's own responsibility, to be secured by returning home earlier, speaking more quietly, and occupying less space.",
      "This is oppression without reparation.",
      "We are told that the question is unfair to men, that it is hysterical, a joke, a trap. What is seldom asked is why, across all of recorded history, so many women and queer people have answered it identically. That men are aggrieved by the demand for capital punishment for what ought to be a capital crime is, in this context, less a paradox than a symptom.",
      "It must be stated, however, that the two parties to this argument are not adversaries, whatever the elite would have them believe.",
      "Men are instructed to be providers; women can provide. Men are instructed to hold respectable employment; women can do so too. Men are told that a wife should not work, and are then required to purchase a home in an economy that presupposes a dual income. Men are told that they must never require care, while every person, without exception, requires it at some point in a life. Patriarchy is not merely ruinous to women and queer people. It is ruinous to the men it claims to reward.",
      "No one distributes prizes for compliance any longer. The aspiration to become Elon Musk is foreclosed, and foreclosed by Elon Musk. The aspiration to become the next Adani is likewise denied, though the prospect is held out like a carrot, and the faithful are encouraged to believe in it.",
      "The historical record is consistent on this point: the more men turn upon women, the worse their own position becomes. The average man's enemy is not the average woman, or the average queer person.",
      "Until every man can see that, the sun bear is our chosen chaperone through the deep dark woods.",
    ],
  },
  {
    id: "the-apples",
    title: "The apples",
    date: "Sep 19, 2026",
    read: "2 min",
    palette: ["#2a9d7c", "#d8402a"],
    glyph: "apple",
    pos: { x: 0.6, y: 0.62 },
    image: "assets/the-apples.jpg",
    excerpt: "The apples have been there the whole time.",
    story: [
      "The apples have been there the whole time. Three of them, red and whole, within easy reach.",
      "Every study, every statistic, every last news piece tells him he is wrong. He won’t take a bite. Fuck the statistics.",
      "Those are just numbers. He has something better: his experience and, above all, his feelings.",
      "And his feelings say the problem is girls.",
      "They don’t listen. They don’t do what he says. They ride bikes now. They cut their hair short and wear blazers, and soon they’ll be doing everything a man can do.",
      "That is the injustice. They were supposed to be available, not individuals.",
      "Not independent.",
      "Poor boy. So smart, the smartest guy in the world. He works so hard. The women keep going on about how often they are raped, how often they are murdered. But he has a real problem: nobody will sleep with him.",
      "She looks at him, and she isn’t angry. She has seen him before.",
      "What he doesn’t see is behind him: the rich boys laughing, and the old men who call him a cockroach while they take his money, and then his agency, policy by policy. There are no fast cars or big houses for him, only the long drudgery of carrying another big man’s bags. They are using him up, and he thanks them for it.",
      "He could work it out. The apples are right there. Instead he blames the woman who offered them and walks away hungry.",
      "He will die never knowing.",
    ],
  },
  {
    id: "enid",
    title: "Enid",
    date: "Jul 30, 2026",
    read: "4 min",
    palette: ["#6d9a4f", "#7cc0dd"],
    glyph: "leaf-oak",
    pos: { x: 0.38, y: 0.72 },
    image: "assets/enid-1.jpg",
    images: ["assets/enid-1.jpg", "assets/enid-2.jpg", "assets/enid-3.jpg"],
    excerpt: "Just me, accepting solace wherever it is offered — with Enid.",
    story: [
      "My favourite author — one of the first authors I ever read as a child — was beloved Enid Blyton. Her scrawling signature at the top of every book was a promise of a new land at the top of the faraway tree.",
      "I was 5–6 years old when I read the first one, “The Magic Faraway Tree” (I read The Enchanted Wood only later), and I went crazy for it. This beautiful countryside setting, serene woods and magic — balm to the overactive imagination of a creative child.",
      "I was a voracious reader. We weren’t allowed TV and video games as kids, so reading was our only choice most days. Enid Blyton was an easy escape from the cruelty of childhood. Let’s admit that children are quite terrible to each other for the most part. I was a child that got bullied. My little sister protected me from how much ever she could — but bullies will find you if you’re even a little different.",
      "I had friends, but I had bullies too. Sometimes my bullies were my friends. Enid Blyton is no stranger to bullying. She was apparently not the greatest mother, reinforced a lot of racial stereotypes, and even may have promoted outdated gender roles. But what did we know at age 6? She offered peace and I took it. Books were a great refuge all along. It all started with Enid. This happens to all of us who read The Magic Faraway Tree, Harry Potter, the Secret Seven and Famous Five. Nancy Drew and the Hardy Boys too! Secret worlds, conspiracies waiting to be unearthed. I can’t tell you how often I have play-acted as detective and magical creature alternately. One rational and logical character, one whimsical and fantastic character. Me, finding solace wherever it was offered.",
      "As I grew older I found more exciting heroes — Sherlock Holmes and Hercule Poirot were my favourite detectives, and still are. Oscar Wilde, Shirley Jackson, Gabriel García Márquez, Amitav Ghosh and Chimamanda Ngozi Adichie have given me safe spaces when I believed there were none. I even took shelter under the wing of Eragon’s dragon, met a vampire and a werewolf, lived in a Greek demigods’ camp, and had many more unlikely companions along the way. I loved the creatures from “Where the Wild Things Are” as if I knew them myself. Carol was my favourite.",
      "Enid, however, was special. It was the first time I was scared. The first time I was brave. The first time I fully imagined myself as a person.",
      "What would they find in the enchanted wood? What if it was a fire-breathing monster like in The Minpins? What if they didn’t make it back in time and got stuck at the top of the faraway tree?",
      "I had so many worries and concerns. I knew that they had to do whatever it took to save each other and get back home in time for dinner. Any monster could be faced if you loved hard enough.",
      "On my trip to Cambridge this year, I found out that Enid was not just mine. I was nervous because I was meeting my future classmates and colleagues at a university that I have only dreamed of. Would I fit in? I haven’t had the kind of worldly exposure that I imagine is required to breeze through these situations.",
      "But I stood in a circle of people from Saudi, England, China, Pakistan, USA, Bangladesh, Nigeria and Germany — guess what we all had in common?",
      "That’s right. Enid.",
      "We all read Enid as children and grew up with Moonface at the top of the faraway tree. We all play-acted as creatures of the enchanted wood. It was a serendipitous moment at which I realised that I am right where I am meant to be. Just me, accepting solace wherever it is offered — with Enid.",
    ],
  },
  {
    id: "bobo-robinson",
    title: "Bobo Robinson",
    date: "Jul 8, 2026",
    read: "4 min",
    palette: ["#5a97b0", "#b98a4e"],
    glyph: "paw-star",
    pos: { x: 0.34, y: 0.3 },
    image: "assets/bobo-robinson.jpeg",
    excerpt: "He will be waiting for us. Just across the bridge.",
    story: [
      "It has been a couple of months now since Blacky passed away and I am finally ready to process this loss. I didn't know how long it would take to get here. I don't know if I'm actually even here. I wonder sometimes, because we found each other in such an unlikely way.",
      "The first time I saw him on Kartik's aunt's farm I thought \"I wish he was my dog\". He was so handsome and magnificent but beyond his good looks, he was an amazing personality. He was gentle with puppies, strong with other males and a total ladies man. He would come and cuddle up in bed with us when we went to stay on the farm — I still have old pictures of our first cuddles. I wished he could come live with me. But he had such a great life there at the time, it would have been cruel to take him away from it.",
      "He would walk to the beach with Arun uncle or Kabir everyday in the evenings. He loved the beach and the ocean water. All the neighbourhood dogs would bark when he passed by but he never paid any attention to this. He would amble — that's the best word for Blacky's walking style — to the local bakery and settle down on the front steps. He wouldn't leave till he had been fed Parle G. Arun uncle would have to go pay for all the biscuits he had eaten. He would even sit in people's houses sometimes and demand to be fed!",
      "He was tempted into an auto and kidnapped once too. Luckily Arun uncle managed to buy him back from the people he was sold to for the princely sum of 5,000 Rs.",
      "Before he was neutered, he was the man about town. He fathered many a black pup in Ullal. I couldn't take him away from all that!",
      "Unfortunately, my family moved away from Mangalore and that's when Kartik decided Blacky would come live with us. I couldn't believe my luck — my dream boy!",
      "He moved in February 2022 — Kartik and Ruth aunty brought him over from Mangalore with our trusted driver Kaliyappan, who is the best on the ghats. Sweet boy waited for the car to stop before he puked from car sickness and he didn't do it in the car! My boy was so smart and wonderful. We met him in Cubbon park with Nina and we all went home together.",
      "The beautiful spring days were spent revitalising our garden for him, learning his ways and healing his ailments. He loved the sunshine. He wanted to spend hours in the garden and we hadn't done much to the garden at that time, but we started for him. We hired a gardener and got to work. Soon enough, he was spending his sunny days lolling on the grass beneath the curry leaf tree.",
      "Things with Nina were always tense, they never fully got along and even had a couple of fights. Blacky would always give Nina space unless it was about food. Food was different — worth fighting for.",
      "Then his BFF entered the picture — July 2022 Kulfi arrived and never left anyone in peace after that. Blacky was so gentle and wonderful with her till the end of his days. He would get cross sometimes but he never hurt her. They were great friends. She loved invading his personal space and he in turn was patient and tolerant. He got along well with Terry too. She wasn't too keen on him but he enjoyed her quiet company in the living room during the afternoon lulls.",
      "Since his passing, I have felt his presence many times around the house. His little face looking up at me, wondering what I am doing and if he can help (my tasks usually need zero dogs). His honking, rasping \"Bork Bork\" that was obviously necessary for keeping thieves and marauders away. The weight of his paw on my stomach or his head on my arm. It's not just me, it is everyone at home. We dream of him, hear him in the wind and see him in our mind's eye.",
      "He will be with us always. I'm sure of that. It is hard to imagine anyone else in his place. He will be waiting for us. I'm sure of that too. Just across the bridge. We will see you someday B. Robinson. Enjoy the water's edge 🌊",
    ],
  },
  {
    id: "lingnan-tiandi",
    title: "Lingnan Tiandi",
    date: "Jun 19, 2026",
    read: "7 min",
    palette: ["#c14a2b", "#6d9450"],
    glyph: "leaf-maple",
    pos: { x: 0.68, y: 0.42 },
    image: "assets/lingnan-tiandi.jpg",
    excerpt: "A name that translates, beautifully, to land south of the mountains.",
    story: [
      "The day began with excitement. We completed the last of our shopping and we were ready to go home. Home! After a week in Foshan. Yes we were happy, but not without a hint of sadness. Can a city in a country famous for its xenophobia really make you sad to leave?",
      "We went to a restaurant on our first night there because lil sis was so excited that we were out and about together. After a little rest, I was too. There was a lovely Michelin Bib awarded restaurant in the historic area of Lingnan Tiandi — a name that translates, beautifully, to land south of the mountains. Foshan sits at the heart of Lingnan culture, that distinct civilisation of the Pearl River Delta that has always been a little apart from the China of the north. The area we were staying in had been carefully preserved — Qing and Republican-era shophouses and ancestral halls restored and breathing again, arranged around slow canals. Foshan itself is one of China's four great ancient towns, famous for centuries for its ceramics, its silk, its iron casting, and for something more visceral: its martial arts. This is the city that gave the world Ip Man. That gave the world Wing Chun. That gave the world, by blood if not by birth, Bruce Lee. There is something in the air here — a kind of quiet, grounded pride. You feel it in the architecture. You feel it in the people.",
      "We ate with all the gusto of people discovering a new culture and a new cuisine — because let's face it, what we eat back home isn't Chinese food really. The waitress, who did not know a lick of English, managed to make friends with us and loved that we ate with chopsticks and drank Chinese tea before our meal. On our way out, for lack of words, she blew us a flying kiss. We got a finger heart from the ice cream vendor girl. The salesgirl at Anta took a picture with us.",
      "The people of Foshan are kind and wonderful. They are accommodating and welcoming. I have certainly felt much more racism in the west than I have in the east. More unwelcome in certain parts of my own country — even my own city. Indian men love to make you feel uncomfortable.",
      "So how much of this xenophobia is real and how much is propaganda?",
      "I think both things are true, and I think we need to hold them separately. There is state-level xenophobia in China that is very real — the treatment of Uyghurs and Tibetans, the historical hostility toward African students in Guangzhou, the machinery of a surveillance state that has crushed dissent with quiet efficiency. These are not fabrications. But there is also the interpersonal warmth of ordinary people — people who are not their government, who have not personally endorsed any of it, who are mostly just living their lives and, as it turns out, deeply charmed by two Indian women who eat with chopsticks. American and Indian media both have strong incentives to flatten China into a monolith of hostility. That flattening erases the actual humanity of 1.4 billion people. It also conveniently forgets that India and China have a long and layered history that is not simply one of antagonism.",
      "We have traded with each other along the Silk Road. Chinese Buddhist pilgrims — Faxian, Xuanzang — made the arduous journey to India to study at Nalanda, to walk in the footsteps of the Buddha. These were not the journeys of enemies. They were the journeys of seekers. And yet — 1962 happened. The war that India does not talk about enough, the war that shattered Nehru and reoriented our foreign policy for decades. Doklam happened. Galwan happened, and twenty of our soldiers came home in casings. The border remains unresolved, the relationship remains complicated, and it is right that we hold our governments to account for that. But a government's choices and a people's warmth are not the same thing. I will not make the people of Foshan answer for Beijing, any more than I would ask the people of Kerala to answer for New Delhi.",
      "Let me take my hat off to the Chinese men of Foshan too. We found only respect and chivalry from every man we came across. Lil sis and I felt perfectly safe walking around alone at night, wearing our shorts and strappy tops. Now I'm not under the impression that all of China is this safe, or that it is perfect. But can this really be said for any Indian city? Can I tell any woman to walk alone at night in Bengaluru — my own city — with impunity, wearing whatever she wants? I cannot.",
      "I have my problems with mainland China — chiefly the cruelty and testing on animals, and a government whose relationship with freedom and truth I find deeply troubling. But I can't throw stones.",
      "Which brings me to the question I keep turning over.",
      "Rousseau wrote that man is born free and everywhere he is in chains. But the chains, he argued, can be legitimate — when we enter into a social contract, we surrender certain freedoms to the collective, and in exchange, the collective owes us something back. Safety. Infrastructure. The conditions for a decent life. The question isn't whether we give things up. It's whether the exchange is honest.",
      "Do I have to compromise my personal freedoms to live in my country? Yes. Do I pay my taxes like a good girl? Yes. Like an upstanding, thoroughly middle-class citizen.",
      "What do I get in return?",
      "Not much. Not compared to what the average resident of Foshan seems to get for their considerably larger compromises. The Chinese state demands more — political conformity, surveillance, the absence of certain freedoms that are invisible to me as a visitor but very visible to a dissident, a journalist, a minority. And yet for the ordinary urban citizen, it delivers more too. Safety. Order. Functional cities that work.",
      "India extracts its costs quietly. The taxes. The ambient toll of being a woman in public space. The exhausting unreliability of institutions that were supposed to serve you. And then it returns to you — what, exactly?",
      "Stiglitz wrote about this — the social contract as economic arrangement, what markets owe to people, what inequality costs a society. But I keep coming back to Rousseau's simpler, older question. What do we surrender to the collective? And what does the collective owe us back?",
      "I'm still searching for an answer.",
    ],
  },
  {
    id: "hima",
    title: "Hima",
    date: "Jun 4, 2026",
    read: "2 min",
    palette: ["#6fb0cb", "#5a9152"],
    glyph: "head-cosmos",
    pos: { x: 0.2, y: 0.58 },
    image: "assets/hima.jpg",
    excerpt: "Do not fear. Nothing can happen to them here.",
    story: [
      "Night descends slowly on the valley. The rays of the setting sun cast long streaking shadows and light for hours — finding gaps in the surrounding mountains. “Golden gates” the pups call them.",
      "Hima has five puppies. Her pack lives on the other side of the mountains. But when they want to play, Hima brings her puppies to the golden valley.",
      "It is a safe place. All the creatures here are suffused with a slowness that speaks of no predators. It is an ancient and sacred place. The wolves themselves never come here to hunt.",
      "There is a clearing right in the middle where the puppies play while Hima sleeps or rolls in the grass, her white fur tinted green.",
      "The night eventually comes, bringing coolness. The puppies gather around her for warmth and cuddle up, lying on their backs beneath billions of stars. Hima teaches them the lupine constellations, just the way her mother taught her. Tomorrow they will return to the pack, through one of the golden gates, but for now they have not a care in the world.",
      "Did you feel a sense of fear or dread as I described their peace? Do not fear. Nothing can happen to them here.",
      "## The Wild Woman & the Wolf",
      "The most resonant relationship between woman and wolf, and the one Clarissa Pinkola Estés famously explored in Women Who Run With the Wolves (1992) — which draws on Jungian analysis of folklore to argue that the wolf represents the instinctual, creative, deep-knowing self in women, systematically domesticated out of them.",
      "Her key folklore texts include La Llorona (Latin America), a grieving mother whose wailing in the wilderness marks her as both dangerous and tragic; Bluebeard, the predator wolf in human clothing, teaching women discernment; and The Skeleton Woman (Inuit), about retrieving the wild self from the depths.",
      "Whether or not you buy the Jungian framework, she's documenting something real: across many traditions, the wolf-woman is the one who refuses containment. She will take her peace from you and find her peace in spite of you.",
    ],
  },
  {
    id: "enki-alam-zu",
    title: "Enki & Alam Zu",
    date: "Jun 2, 2026",
    read: "1 min",
    palette: ["#3f8a5b", "#5b97ab"],
    glyph: "head-daisy",
    pos: { x: 0.5, y: 0.2 },
    image: "assets/enki-alam-zu.jpg",
    excerpt: "Enki is rare. Somehow, in all this miasma, I have found him.",
    story: [
      "In Sumerian mythology, there is an entity Alam-zu. You see him in everyone around you. You feel like it is a burden to even be witness to their unhappy fumbling in the dark depths of their ignorance. Hilarious and tragic.",
      "Enki is rare. Somehow, in all this miasma, I have found him."
    ],
  },
  {
    id: "the-gates",
    title: "The gates",
    date: "Jun 2, 2026",
    read: "5 min",
    palette: ["#1f7a5b", "#e3b047"],
    glyph: "leaf-ginkgo",
    pos: { x: 0.84, y: 0.80 },
    image: "assets/the-gates.jpg",
    excerpt: "There is a gate at the edge of every world.",
    story: [
      "There is a gate at the edge of every world. The Sumerians knew this with the kind of certainty that doesn't require argument - it was simply woven into the fabric of how they understood existence to be organised. The great below had seven gates, each with a keeper, each demanding something of the one who wished to pass. Neti stood watch. Ereshkigal, dark and sovereign, waited at the centre. And the gates themselves were not passive things, not mere stone and bar and bolt. They were instruments of transformation. To pass through was to be altered. To arrive on the other side was to have already lost something - a crown, a robe, a name - and to have become, by that loss, more essentially yourself.",
      "I think about this when I look at old arches. The kind that have shed most of what they were built to hold up, that have lost their walls to time and their purpose to entropy, and yet remain - curved and patient and draped in whatever the vines have chosen to offer them. There is a stone arch I keep returning to, in imagination if not always in body, that stands alone in a field of long grass. It holds nothing up. It keeps nothing out. It is, by any practical measure, a failure of architecture. And yet it is perhaps the most powerful structure I know, because it has crossed over from the category of wall into the category of threshold - and thresholds, once they exist, are very difficult to unmake. The Sumerians would have recognised it. They would have known that such a place requires tending.",
      "The creature that tends it is small and green and very old.",
      "Not old as in ancient, though perhaps that too. Old as in prior - as if it existed before the concept of urgency was introduced into the world and simply never adopted it. It sits in the grass before the arch with the particular stillness of something that understands waiting as a practice rather than an inconvenience. Its back is to you. It faces the light. And what a light it is - not sunlight, not quite, but the specific luminosity that seems to exist only at the edge of comprehension, that quality of elsewhere that you find at the border of forests, at the surface of very deep water, in the moment just before sleep delivers you somewhere you did not expect to go. The light does not explain itself. It doesn't need to.",
      "The creature - the frog, let us call it what it is - is a threshold being by nature. It was made for in-between places. It breathes through its skin, which means it is always, at the level of biology, in conversation with the world around it. It belongs to water and land both and therefore fully to neither. It knows the mud at the bottom of things and the open air at the top of things and it moves between them without drama, without ceremony, without any apparent sense that this is remarkable. When it sits before the gate, then, it is not waiting the way that you or I might wait - with impatience coiled underneath the stillness, with one eye on the clock, with the future tugging at the sleeve of the present. It waits the way stone waits. The way moss waits. The way the arch itself waits, year after year, for whatever the light is going to do next.",
      "Inanna descended to the Kur with ears open to the great below. That phrase - ears open - has stayed with me for years. It suggests not just willingness but a quality of active, directed receptivity. She was not resigned to the crossing. She was listening to it. Attending to it with every faculty available to her before the gates began their work of undoing. There must have been a moment, standing before the first gate, before Neti's hand moved to the bolt, when she simply stood and breathed and looked at the light. Not the light of the world she was leaving. The other light. The strange one.",
      "The frog already knows what she learned.",
      "It has been sitting at this gate long before you arrived, and it will be sitting here long after. It is not guarding anything, not exactly - or if it is, it guards it the way certain presences guard sacred sites, not by keeping things out but by maintaining the quality of attention that a place requires in order to remain what it is. A gate unattended becomes simply a gap in a wall. A gate with a keeper is a gate with a purpose, even if that purpose is only this: to mark the place where one kind of world ends and another begins. To hold space for the crossing. To bear witness, with its ancient and unhurried patience, to the moment when something - or someone - gathers itself at last and steps through.",
      "The light waits on the other side.",
      "It always has."
    ],
  },
];

// Four-point star (sparkle) — a nod to the printed mascot; inherits currentColor.
function Star({ size=13, color="currentColor", style }){
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} aria-hidden="true"
      style={{ display:"inline-block", verticalAlign:"-0.12em", marginRight:"0.5em", ...style }}>
      <path d="M12 0.5 L14.4 9.6 L23.5 12 L14.4 14.4 L12 23.5 L9.6 14.4 L0.5 12 L9.6 9.6 Z"/>
    </svg>
  );
}

// Gold-foil ornaments (hand-painted scans) — decorative only, never carry meaning.
const ORNAMENTS = {
  starNine:  "assets/ornaments/star-nine.webp",
  starEight: "assets/ornaments/star-eight.webp",
  moon:      "assets/ornaments/moon.webp",
  burst:     "assets/ornaments/starburst.webp",
};
function Ornament({ kind="starEight", size=24, className, style }){
  return (
    <img src={ORNAMENTS[kind]} alt="" aria-hidden="true" draggable={false} className={className}
      style={{ display:"inline-block", width:size, height:"auto", verticalAlign:"-0.15em",
               pointerEvents:"none", userSelect:"none", ...style }}/>
  );
}

window.PIECES = PIECES;
window.Star = Star;
window.Ornament = Ornament;
