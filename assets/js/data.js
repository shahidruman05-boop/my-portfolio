/* =====================================================================
   EDIT THIS FILE to change contact details or add projects.
   Leave a CONFIG value as "" to hide it.
   ===================================================================== */
const CONFIG = {
  email:    "",   // e.g. "name@example.com"
  github:   "",   // e.g. "https://github.com/your-username"
  linkedin: "",   // e.g. "https://www.linkedin.com/in/your-name"
  cv:       "assets/Ruman-Shahid-CV.pdf"   // replace this file with your own CV (same name)
};

/* Projects, newest first. Add a screenshot to assets/ and copy an entry. */
const PROJECTS = [
  {
    id:"governance", title:"Governance Consistency Checker", date:"June 2026",
    course:"Knowledge Representation & Reasoning (AI3312)",
    topics:["AI & ML"], image:"assets/governance.jpg",
    imageAlt:"Knowledge graph with fifteen coloured clause nodes. Red, blue and green lines connect clauses that contradict, make exceptions to, or imply each other.",
    summary:"Reads university rules and flags where clauses contradict each other, create exceptions, or imply one another.",
    overview:"Universities keep hundreds of pages of regulations. Checking by hand whether a department policy conflicts with the charter can take weeks. This tool reads the documents, splits them into clauses, compares every relevant pair, and explains each finding.",
    does:[
      "A 16-stage language pipeline turns each clause into a structured record: who it applies to, what it requires or forbids, and any numbers in it.",
      "Sentence-BERT picks candidate pairs. A rule engine and a neural model (BART-MNLI) then label each pair as a contradiction, exception, entailment, redundancy or hierarchy violation.",
      "Every finding shows both clauses, a logic formula, a confidence score and the method used, so the reader can check the reasoning.",
      "A knowledge graph draws clauses as nodes and findings as links, and exports to RDF (Turtle) and Cypher."
    ],
    results:"18 of 20 gold-standard test cases correct (90% accuracy, 89.2% weighted F1). On the 15-clause sample file it found 2 contradictions, 4 exceptions and 2 entailments.",
    tech:["Python","Flask","spaCy","Sentence-BERT","BART-MNLI","NetworkX","RDF"],
    team:"With Zoha Hameed and Bareerah M. Ahmed. Supervisor: Dr. Muhammad Abdul Qadir.",
    role:"",
    links:[
      {label:"Read the report (PDF)", href:"reports/Governance-Consistency-Checker-Report.pdf"},
      {label:"Code and dataset (Google Drive)", href:"https://drive.google.com/drive/folders/19g3a8fZdS4CCivRr9hQN_JfhMSYi4Dbv?usp=drive_link"}
    ],
    works:[
      "Each finding shows confidence, similarity, method and both clauses side by side. The reader can check the system instead of trusting it (visibility of system status).",
      "The pipeline view marks every stage as modified or unchanged, so nothing happens out of sight."
    ],
    improve:[
      "Terms like polarity and modality are explained in the report but need plain-language help inside the tool for non-technical readers (match with the real world).",
      "Results are dense. A short plain summary at the top, such as “2 conflicts need attention”, would help busy readers (minimalist design)."
    ]
  },
  {
    id:"aegisweb", title:"AegisWeb", date:"January 2026",
    course:"Information Security (AI3712)",
    topics:["Security","Web apps","AI & ML"], image:"assets/aegisweb.jpg",
    imageAlt:"AegisWeb scanner page on a dark background with a URL field, a scan type menu, a permission checkbox and a Start Security Scan button.",
    summary:"A web security scanner with an AI assistant, built for learners: enter a site you’re allowed to test and get findings with fixes.",
    overview:"Security tools are powerful but hard to learn. AegisWeb wraps the OWASP ZAP scanner in a simple page and adds a chatbot that explains vulnerabilities and how to fix them.",
    does:[
      "Takes a website address, then crawls the site and runs passive and optional active scans through the ZAP API.",
      "Shows each alert with its name, risk level, description and recommended solution.",
      "Requires a tick-box confirming you own the site or have permission before it will scan.",
      "Includes a chatbot for questions on ethical hacking, secure coding, malware and phishing."
    ],
    results:"In the report’s demo, a fast scan finished with 7 alerts, including a missing anti-clickjacking header rated medium risk.",
    tech:["Python","Flask","OWASP ZAP API","JavaScript","HTML/CSS"],
    team:"With Zoha Hameed. Supervisor: Dr. Saif Ullah.",
    role:"",
    links:[{label:"Read the report (PDF)", href:"reports/AegisWeb-Report.pdf"}],
    works:[
      "The permission checkbox stops a scan before it starts unless the user confirms. That is error prevention built into the flow.",
      "Progress bars for crawling and scanning, and a clear “Scan complete” message, keep the user informed."
    ],
    improve:[
      "Results appear as one long list with risk written as a word. Colour plus an icon, and a filter by severity, would make scanning faster (recognition rather than recall).",
      "The chatbot’s text sits on a dark panel; checking contrast and offering a light theme would help readability."
    ]
  },
  {
    id:"mood-mirror", title:"Mood Mirror", date:"June 2025",
    course:"Programming for AI (AIGI 2822)",
    topics:["AI & ML","Web apps"], image:"assets/mood-mirror.jpg",
    imageAlt:"Mood Mirror web app on a background of emoji. A text box reads “I am so happy”. Below it the app says “You’re feeling: Joy” and lists scores for six emotions.",
    summary:"Tell the app how you feel by typing, speaking, uploading a photo or using the camera. It replies with a quote, images, music or a video that fits.",
    overview:"Most emotion tools use one kind of input and give one kind of answer. Mood Mirror accepts four kinds of input, works out the emotion, and offers four kinds of response.",
    does:[
      "Text: a BERT model fine-tuned on 16,000 labelled sentences across six emotions.",
      "Face: DeepFace reads emotion from an uploaded photo or a camera snapshot. Speech: the browser’s speech recognition fills the text box.",
      "Responses: a quote, an image gallery from Unsplash, a Spotify search for matching music, and an embedded YouTube video.",
      "The detected emotion and every score are always shown on screen."
    ],
    results:"The text model reached 94.13% validation accuracy after three training rounds, with training at 94.41%, so it generalised well.",
    tech:["Python","Flask","TensorFlow","Hugging Face","DeepFace","Unsplash API","Web Speech API"],
    team:"With Zoha Hameed. Supervisor: Dr. Saif Ullah.",
    role:"I built the Spotify and YouTube recommendation features, the image gallery that uses the Unsplash API, and the interface for those three pages.",
    links:[{label:"Read the report (PDF)", href:"reports/Mood-Mirror-Report.pdf"}],
    works:[
      "The result line (“You’re feeling: Joy”) and the score chips show what the system decided and how sure it is (visibility of system status).",
      "Four ways to give input suit different people and situations (flexibility and efficiency of use)."
    ],
    improve:[
      "The microphone, camera and attach buttons are icons only. Text labels would remove the guesswork (recognition rather than recall).",
      "The busy emoji background and very small score chips compete with the content. A calmer background and larger chips would help (aesthetic and minimalist design)."
    ]
  },
  {
    id:"sentiment", title:"Review Sentiment Analysis", date:"January 2025",
    course:"Artificial Intelligence (AI2812)",
    topics:["AI & ML","Web apps"], image:"assets/sentiment.jpg",
    imageAlt:"Sentiment Analysis Tool on a dark purple page. A review reads “This product is highly recommend. I really liked it.” The result says Predicted Sentiment POSITIVE, confidence 0.9999.",
    summary:"A web tool that reads a product review and says whether it’s positive, negative or neutral, with a confidence score.",
    overview:"Businesses collect more reviews than anyone can read. This project fine-tunes a language model on Amazon Fine Food reviews and puts it behind a simple web page.",
    does:[
      "Fine-tunes a pre-trained transformer from the BERT family with the Hugging Face Trainer.",
      "Classifies text into three labels: positive, negative or neutral.",
      "Provides a Flask page where anyone can paste text and see the result at once.",
      "Logs events and handles errors so failures are traceable."
    ],
    results:"On the three demo sentences the tool returned positive at 0.9999, negative at 0.9996 and neutral at 0.9496 confidence.",
    tech:["Python","Flask","PyTorch","Hugging Face","pandas"],
    team:"With Zoha Hameed and Hafsa Amjad Malik. Supervisor: Dr. Saif Ullah Saifi.",
    role:"",
    links:[{label:"Read the report (PDF)", href:"reports/Review-Sentiment-Analysis-Report.pdf"}],
    works:[
      "One input, one button and a large result with a confidence score. The task is obvious at a glance.",
      "Showing the confidence score tells users how much to trust each answer."
    ],
    improve:[
      "In the report screenshots the two emoji faces look the same for positive, negative and neutral results. Feedback should change with the result (visibility of system status).",
      "Mid-purple labels on a near-black background are hard to read. A lighter label colour would pass contrast checks."
    ]
  },
  {
    id:"shahi-dhaba", title:"Shahi Dhaba Ordering System", date:"January 2025",
    course:"Database Systems (AI2313)",
    topics:["Databases","Web apps"], image:"assets/shahi-dhaba.jpg",
    imageAlt:"Login page for the Shahi Dhaba restaurant system, with username and password fields on a translucent panel over a photo of a decorated restaurant interior.",
    summary:"A restaurant ordering site: browse a Breakfast, Lunch and Dinner menu, fill a cart, check out, and track orders.",
    overview:"A full restaurant system planned from requirements through design, prototype, build and testing, with a customer side and an admin side.",
    does:[
      "Customers register, log in, search and filter the menu, edit their cart, pick an address and a payment method (card or cash on delivery), and see their order history.",
      "Admins manage menu items, orders and users.",
      "Three layers: HTML, CSS and JavaScript on the front, PHP for logic, MySQL for data. Tables cover users, menu, cart, orders, checkout details and history.",
      "A prototype was shown to users first, and their feedback simplified the cart and checkout."
    ],
    results:"Unit, integration, system, acceptance, performance and security testing were planned. All five documented test cases (login, add to cart, checkout, update cart, logout) passed.",
    tech:["PHP","MySQL","JavaScript","HTML/CSS","Bootstrap","XAMPP"],
    team:"With Zoha Hameed and Hafsa Amjad Malik. Supervisor: Sir Muhammad Majid Zaman.",
    role:"",
    links:[{label:"Read the report (PDF)", href:"reports/Shahi-Dhaba-Report.pdf"}],
    works:[
      "The cart gives users control: change quantities, remove items or clear everything before paying (user control and freedom).",
      "Building a prototype and changing the design after user feedback is the HCI process in action."
    ],
    improve:[
      "The login fields sit on a translucent panel over a detailed photo, which lowers contrast. A solid panel would be easier to read.",
      "The requirements promise clear error messages; testing them with real users would confirm they explain how to recover (help users recover from errors)."
    ]
  }
];

const TOPICS = ["All projects","AI & ML","Web apps","Security","Databases"];

const HEURISTICS = [
 ["Visibility of system status","The menu marks the page you’re on. The project list says how many projects match. The contact form tells you what happened after you press the button.","projects.html","Try the filters"],
 ["Match between system and the real world","Plain labels (Projects, About, CV, Contact), dates written as people write them, and jargon explained.",null],
 ["User control and freedom","Every filter can be undone with “All projects”. You choose text size and theme. Every project page has a clear way back.","projects.html","Open Projects"],
 ["Consistency and standards","One button style, one card layout, underlined links, and the same header and footer on every page.",null],
 ["Error prevention","Each form field says what it needs, and the form checks them before it opens your email app.","contact.html","See the form"],
 ["Recognition rather than recall","The menu is always visible. Cards show date, course and topics up front. Project pages show a breadcrumb and next and previous links.",null],
 ["Flexibility and efficiency of use","A skip link for keyboard users, filters for quick scanning, and resizable text.",null],
 ["Aesthetic and minimalist design","A soft palette with one accent colour, two typefaces and no auto-playing motion. Screenshots are the only photos, because they are the evidence.",null],
 ["Help users recognize, diagnose and recover from errors","Form errors name the field, say how to fix it and move focus to the first problem. They never rely on colour alone.","contact.html","Submit an empty form"],
 ["Help and documentation","The guide below explains every control in a few lines.","#guide","Open the guide"]
];
