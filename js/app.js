// Needed so the single button controls all 3 carousel project cards
let projectCarousels = [
    new bootstrap.Carousel('#carouselLeft', { interval: false }),
    new bootstrap.Carousel('#carouselCenter', { interval: false }),
    new bootstrap.Carousel('#carouselRight', { interval: false })
];

document.getElementById('projectNext').addEventListener('click', function () {
    projectCarousels.forEach(function (carousel) {
        carousel.next();
    });
});

document.getElementById('projectPrev').addEventListener('click', function () {
    projectCarousels.forEach(function (carousel) {
        carousel.prev();
    });
});


document.getElementById('contactForm').addEventListener('submit', function (event) {
    event.preventDefault();
    document.getElementById('formSuccess').classList.remove('d-none');
    this.reset();
});

let textElements = document.querySelectorAll('[data-language]');


function setLanguage(lang) {
    textElements.forEach(function (element) {
        let textKey = element.dataset.language;
        element.textContent = translations[lang][textKey];

    });
    document.documentElement.lang = lang;
    document.getElementById('currentLang').textContent = lang.toUpperCase();
}

// Language selection Buttons
document.querySelectorAll('[data-lang]').forEach(function (button) {
    button.addEventListener('click', function () {
        setLanguage(button.dataset.lang);
    });
});

let translations = {

    en: {
        // Navigation
        "nav.about": "About Me",
        "nav.education": "Education",
        "nav.work": "Work Experience",
        "nav.projects": "Projects",
        "nav.skills": "Skills",
        "nav.hobbies": "Hobbies",
        "nav.contact": "Contact Me",

        // Hero
        "hero.title": "Computing Student at TU Dublin",
        "hero.text": "24, Italian, Software Developer in Training",
        "hero.cv": "Download CV",

        // About
        "about.title": "About Me",
        "about.text": "Born and raised in South Tyrol, a small region in northern Italy. I always liked working with computers, so I attended a high school where I could study IT. Later I decided to move to Ireland to further my studies in computing.",
        "about.more": "After my studies in Ireland, I plan to move to another country to experience a new culture and complete a Master's in Cyber Security.",
        "about.facts": "Quick Facts",
        "about.fact1": "Lives in Dublin, Ireland",
        "about.fact2": "From Northern Italy",
        "about.fact4": "German, Italian, English",

        // Education
        "edu.title": "Education",
        "edu.grades": "Grades",
        "edu.course": "View Course",
        "edu.tud.course": "BSc Computing with Machine Learning and AI",
        "edu.tud.dates": "2023 - 2027",
        "edu.tud.text": "Computing degree that builds from programming fundamentals, databases and web development to a specialisation in Machine Learning and AI, covering a range of frameworks and the theory behind the models.",
        "edu.nova.course": "Data Science - Erasmus",
        "edu.nova.dates": "Spring 2026",
        "edu.nova.text": "My Erasmus semester abroad in Lisbon, where I connected with people from many different nationalities and cultures across Europe. My modules covered Data Science, Software Development and Cybersecurity.",
        "edu.nova.scale": "Portuguese grading scale: 0 - 20",
        "edu.tfo.course": "Matura with focus on IT",
        "edu.tfo.dates": "2016 - 2021",
        "edu.tfo.text": "German-language secondary school. The first two years covered general education across the sciences, followed by three years focused on computer science.",
        "grades.semester": "Semester",
        "grades.module": "Module",
        "grades.grade": "Grade",

        // Work
        "work.title": "Work Experience",
        "work.duties": "Duties included:",
        "work.website": "Visit Website",
        "work.lobis.role": "IT Specialist",
        "work.lobis.date1": "Part-Time: September 2023 - December 2025",
        "work.lobis.date2": "Full-Time: January 2022 - September 2023",
        "work.lobis.duty1": "Provide software and hardware support",
        "work.lobis.duty2": "Help design ERP adjustments and add-ons",
        "work.lobis.duty3": "Acquire and set up new hardware",
        "work.ws.role": "Summer Internship Office",
        "work.ws.date": "Full-Time: July 2019 - August 2019",
        "work.ws.duty1": "Populate Excel tables and create a network access point map",
        "work.ws.duty2": "Assist the IT admin",
        "work.ta.role": "Summer Internship Production",
        "work.ta.date": "Full-Time: July 2018 - August 2018",
        "work.duty.duty1": "Assembling smaller valve parts",
        "work.ta.duty2": "Assembling the exterior of snow cannons",

        // Projects
        "proj.title": "Projects",
        "proj.year": "Year",
        "proj.view": "View Project",
        "proj.jerseys": "An online jersey shop built with Django. Browse the jerseys of your favourite football, basketball or baseball teams, add them to the cart and complete the payment with Stripe.",
        "proj.musical": "A website for booking musical tickets. It featured a diverse catalogue where you could select your preferred time slot and then book your seats. It included cart functionality with Stripe payment.",
        "proj.event": "An Android app where you could register as a user and then sign up for various events. Each event could only have a certain number of participants. We also had to create a secondary UI for an administrator, who could create, edit and delete events and participations.",
        "proj.tastify": "A recipe/fridge scanner app mockup designed in Figma for mobile, plus a recipe website also designed in Figma. For this project we went through the whole design pipeline, starting with sketches, storyboards and customer interviews and ending with a prototype and usability testing videos.",

        // Skills
        "skills.title": "Skills and Certificates",
        "skills.prog": "Programming",
        "skills.web": "Web Development",
        "skills.data": "Data and AI",
        "skills.statistics": "Statistics",
        "skills.lang": "Languages",
        "skills.german": "German",
        "skills.italian": "Italian",
        "skills.english": "English",
        "skills.certificates": "Certificates",
        "skills.cert1": "English Language Certificate CA1",
        "skills.cert2": "Work Safety Certificate",

        // Hobbies
        "hobbies.title": "Hobbies",
        "hobbies.reading": "Reading",
        "hobbies.volleyball.text": "I always enjoyed the sport, but fell in love with it during my Erasmus in Lisbon. I met a lot of wonderful people and built amazing friendships while playing volleyball.",
        "hobbies.esports.text": "Following esports is a passion of mine, and in the future I want to attend more events. The two titles I mainly follow are League of Legends and Counter-Strike.",
        "hobbies.reading.text": "I love reading books and losing myself in beautifully crafted worlds, mostly fantasy. My favourite book is The Lies of Locke Lamora.",

        // Contact
        "contact.title": "Contact Me",
        "contact.intro": "Feel free to get in touch with me!",
        "contact.phone": "Phone",
        "contact.name": "Name",
        "contact.message": "Message",
        "contact.send": "Send",
        "contact.success": "Thank you! Your message has been sent."
    },

    de: {
        // Navigation
        "nav.about": "Über mich",
        "nav.education": "Ausbildung",
        "nav.work": "Berufserfahrung",
        "nav.projects": "Projekte",
        "nav.skills": "Fertigkeiten",
        "nav.hobbies": "Hobbys",
        "nav.contact": "Kontakt",

        // Hero
        "hero.title": "Informatikstudent an der TU Dublin",
        "hero.text": "24, Italiener, Softwareentwickler in Ausbildung",
        "hero.cv": "Lebenslauf herunterladen",

        // About
        "about.title": "Über mich",
        "about.text": "Geboren und aufgewachsen in Südtirol, einer kleinen Region in Norditalien. Ich habe schon immer gerne mit Computern gearbeitet und deshalb eine Oberschule mit Schwerpunkt Informatik besucht. Später habe ich mich entschieden, nach Irland zu ziehen, um dort mein Informatikstudium fortzusetzen.",
        "about.more": "Nach meinem Studium in Irland möchte ich in ein anderes Land ziehen, um eine neue Kultur kennenzulernen und einen Master in Cyber Security zu machen.",
        "about.facts": "Kurz-Infos",
        "about.fact1": "Wohnt in Dublin, Irland",
        "about.fact2": "Aus Norditalien",
        "about.fact4": "Deutsch, Italienisch, Englisch",

        // Education
        "edu.title": "Ausbildung",
        "edu.grades": "Noten",
        "edu.course": "Zum Studiengang",
        "edu.tud.course": "BSc Informatik mit Machine Learning und KI",
        "edu.tud.dates": "2023 - 2027",
        "edu.tud.text": "Informatikstudium, das von den Grundlagen der Programmierung, Datenbanken und Webentwicklung bis zu einer Spezialisierung in Machine Learning und KI führt, inklusive verschiedener Frameworks und der Theorie hinter den Modellen.",
        "edu.nova.course": "Data Science - Erasmus",
        "edu.nova.dates": "Frühjahr 2026",
        "edu.nova.text": "Mein Erasmus-Semester in Lissabon, wo ich Menschen vieler verschiedener Nationalitäten und Kulturen aus ganz Europa kennengelernt habe. Meine Module umfassten Data Science, Softwareentwicklung und Cybersecurity.",
        "edu.nova.scale": "Portugiesisches Notensystem: 0 - 20",
        "edu.tfo.course": "Matura mit Schwerpunkt Informatik",
        "edu.tfo.dates": "2016 - 2021",
        "edu.tfo.text": "Deutschsprachige Oberschule. Die ersten zwei Jahre umfassten eine allgemeine Ausbildung in den Naturwissenschaften, die folgenden drei Jahre lag der Schwerpunkt auf Informatik.",
        "grades.semester": "Semester",
        "grades.module": "Modul",
        "grades.grade": "Note",

        // Work
        "work.title": "Berufserfahrung",
        "work.duties": "Aufgaben:",
        "work.website": "Website besuchen",
        "work.lobis.role": "IT-Spezialist",
        "work.lobis.date1": "Teilzeit: September 2023 - Dezember 2025",
        "work.lobis.date2": "Vollzeit: Januar 2022 - September 2023",
        "work.lobis.duty1": "Software- und Hardware-Support",
        "work.lobis.duty2": "Mitdesign an ERP-Anpassungen und Erweiterungen",
        "work.lobis.duty3": "Beschaffung und Einrichtung neuer Hardware",
        "work.ws.role": "Sommerpraktikum Büro",
        "work.ws.date": "Vollzeit: Juli 2019 - August 2019",
        "work.ws.duty1": "Excel-Tabellen befüllen und eine Karte der Netzwerk-Access-Points erstellen",
        "work.ws.duty2": "Unterstützung des IT-Administrators",
        "work.ta.role": "Sommerpraktikum Produktion",
        "work.ta.date": "Vollzeit: Juli 2018 - August 2018",
        "work.ta.duty1": "Zusammenbau von kleineren Ventilteilen",
        "work.ta.duty2": "Montage der Außenverkleidung von Schneekanonen",

        // Projects
        "proj.title": "Projekte",
        "proj.year": "Jahr",
        "proj.view": "Projekt ansehen",
        "proj.jerseys": "Ein Online-Shop für Trikots, gebaut mit Django. Stöbere durch die Trikots deiner Lieblingsteams aus Fußball, Basketball oder Baseball, lege sie in den Warenkorb und bezahle mit Stripe.",
        "proj.musical": "Eine Website zum Buchen von Musical-Tickets. Sie bot einen vielfältigen Katalog, in dem man das gewünschte Datum auswählen und dann seine Plätze buchen konnte, inklusive Warenkorb und Bezahlung mit Stripe.",
        "proj.event": "Eine Android-App, in der man sich als Nutzer registrieren und dann für verschiedene Events anmelden konnte. Jedes Event hatte nur eine begrenzte Anzahl an Plätzen. Zusätzlich mussten wir eine eigene Oberfläche für Administratoren erstellen, mit der Events und Anmeldungen erstellt, bearbeitet und gelöscht werden konnten.",
        "proj.tastify": "Ein in Figma gestaltetes Mockup einer Rezept- und Kühlschrank-Scanner-App für das Handy, plus eine ebenfalls in Figma gestaltete Rezept-Website. Dabei haben wir den gesamten Designprozess durchlaufen: von Skizzen, Storyboards und Kundeninterviews bis zum Prototyp und Videos von Usability-Tests.",

        // Skills
        "skills.title": "Fähigkeiten und Zertifikate",
        "skills.prog": "Programmierung",
        "skills.web": "Webentwicklung",
        "skills.data": "Daten und KI",
        "skills.statistics": "Statistik",
        "skills.lang": "Sprachen",
        "skills.german": "Deutsch",
        "skills.italian": "Italienisch",
        "skills.english": "Englisch",
        "skills.certificates": "Zertifikate",
        "skills.cert1": "Englisch-Sprachzertifikat CA1",
        "skills.cert2": "Zertifikat Arbeitssicherheit",

        // Hobbies
        "hobbies.title": "Hobbys",
        "hobbies.reading": "Lesen",
        "hobbies.volleyball.text": "Ich mochte den Sport schon immer, aber während meines Erasmus in Lissabon habe ich mich richtig in ihn verliebt. Beim Volleyball habe ich viele wunderbare Menschen kennengelernt und tolle Freundschaften geschlossen.",
        "hobbies.esports.text": "Esports zu verfolgen ist eine Leidenschaft von mir, und in Zukunft möchte ich mehr Events besuchen. Die zwei Titel, die ich hauptsächlich verfolge, sind League of Legends und Counter-Strike.",
        "hobbies.reading.text": "Ich lese sehr gerne und tauche dabei in wunderschön gestaltete Welten ein, meistens Fantasy. Mein Lieblingsbuch ist The Lies of Locke Lamora.",

        // Contact
        "contact.title": "Kontakt",
        "contact.intro": "Melde dich gerne bei mir!",
        "contact.phone": "Telefon",
        "contact.name": "Name",
        "contact.message": "Nachricht",
        "contact.send": "Senden",
        "contact.success": "Danke! Deine Nachricht wurde gesendet."
    },

    it: {
        // Navigation
        "nav.about": "Chi sono",
        "nav.education": "Educazione",
        "nav.work": "Lavoro",
        "nav.projects": "Progetti",
        "nav.skills": "Competenze",
        "nav.hobbies": "Hobby",
        "nav.contact": "Contatto",

        // Hero
        "hero.title": "Studente di informatica alla TU Dublin",
        "hero.text": "24 anni, italiano, sviluppatore software in formazione",
        "hero.cv": "Scarica il CV",

        // About
        "about.title": "Chi sono",
        "about.text": "Nato e cresciuto in Alto Adige, una piccola regione nel nord del'Italia. Mi è sempre piaciuto lavorare con i computer e per questo ho frequentato una scuola superiore con specializzazione in informatico. In seguito ho deciso di trasferirmi in Irlanda per proseguire gli studi in informatica.",
        "about.more": "Dopo gli studi in Irlanda vorrei trasferirmi in un altro paese per conoscere una nuova cultura e conseguire un master in Cyber Security.",
        "about.facts": "Fatti in breve",
        "about.fact1": "Vive a Dublino, Irlanda",
        "about.fact2": "Dal nord Italia",
        "about.fact4": "Tedesco, italiano, inglese",

        // Education
        "edu.title": "Educazione",
        "edu.grades": "Voti",
        "edu.course": "Vai al corso",
        "edu.tud.course": "BSc Informatica con Machine Learning e IA",
        "edu.tud.dates": "2023 - 2027",
        "edu.tud.text": "Corso di laurea in informatica che parte dalle basi della programmazione, dei database e dello sviluppo web fino a una specializzazione in Machine Learning e IA, con diversi framework e la teoria alla base dei modelli.",
        "edu.nova.course": "Data Science - Erasmus",
        "edu.nova.dates": "Primavera 2026",
        "edu.nova.text": "Il mio semestre Erasmus a Lisbona, dove ho conosciuto persone di tante nazionalità e culture diverse da tutta Europa. I miei corsi spaziavano tra Data Science, sviluppo software e cybersecurity.",
        "edu.nova.scale": "Sistema di voto portoghese: 0 - 20",
        "edu.tfo.course": "Maturità con indirizzo informatico",
        "edu.tfo.dates": "2016 - 2021",
        "edu.tfo.text": "Scuola superiore in lingua tedesca. I primi due anni hanno offerto una formazione generale nelle materie scientifiche, mentre i tre anni successivi si sono concentrati sull'informatica.",
        "grades.semester": "Semestre",
        "grades.module": "Modulo",
        "grades.grade": "Voto",

        // Work
        "work.title": "Esperienza lavorativa",
        "work.duties": "Funzioni:",
        "work.website": "Visita il sito",
        "work.lobis.role": "Specialista IT",
        "work.lobis.date1": "Part-time: settembre 2023 - dicembre 2025",
        "work.lobis.date2": "Tempo pieno: gennaio 2022 - settembre 2023",
        "work.lobis.duty1": "Supporto software e hardware",
        "work.lobis.duty2": "Collaborazione su modifiche ed estensioni ERP",
        "work.lobis.duty3": "Acquisto e configurazione di nuovo hardware",
        "work.ws.role": "Tirocinio estivo in ufficio",
        "work.ws.date": "Tempo pieno: luglio 2019 - agosto 2019",
        "work.ws.duty1": "Compilare tabelle Excel e creare una mappa degli access point di rete",
        "work.ws.duty2": "Supporto all'amministratore IT",
        "work.ta.role": "Tirocinio estivo in produzione",
        "work.ta.date": "Tempo pieno: luglio 2018 - agosto 2018",
        "work.ta.duty1": "Montaggio di piccole parti di valvole",
        "work.ta.duty2": "Montaggio della carrozzeria esterna dei cannoni da neve",

        // Projects
        "proj.title": "Progetti",
        "proj.year": "Anno",
        "proj.view": "Vedi progetto",
        "proj.jerseys": "Un negozio online di maglie sportive realizzato con Django. Sfoglia le maglie delle tue squadre preferite di calcio, basket o baseball, aggiungile al carrello e paga con Stripe.",
        "proj.musical": "Un sito per prenotare biglietti per musical. Offriva un catalogo vario in cui scegliere l'orario preferito e poi prenotare i posti, con carrello e pagamento tramite Stripe.",
        "proj.event": "Un'app Android in cui ci si poteva registrare come utente e poi iscriversi a vari eventi. Ogni evento aveva un numero limitato di posti. Abbiamo inoltre dovuto creare un'interfaccia separata per l'amministratore, che poteva creare, modificare ed eliminare eventi e iscrizioni.",
        "proj.tastify": "Il mockup di un'app mobile per ricette e scansione del frigorifero, progettata in Figma, più un sito di ricette anch'esso progettato in Figma. Abbiamo seguito l'intero processo di design: da schizzi, storyboard e interviste ai clienti fino al prototipo e ai video dei test di usabilità.",

        // Skills
        "skills.title": "Competenze e certificati",
        "skills.prog": "Programmazione",
        "skills.web": "Sviluppo web",
        "skills.data": "Dati e IA",
        "skills.statistics": "Statistica",
        "skills.lang": "Lingue",
        "skills.german": "Tedesco",
        "skills.italian": "Italiano",
        "skills.english": "Inglese",
        "skills.certificates": "Certificati",
        "skills.cert1": "Certificato di lingua inglese CA1",
        "skills.cert2": "Certificato di sicurezza sul lavoro",

        // Hobbies
        "hobbies.title": "Hobby",
        "hobbies.reading": "Lettura",
        "hobbies.volleyball.text": "Lo sport mi è sempre piaciuto, ma me ne sono innamorato durante l'Erasmus a Lisbona. Giocando a pallavolo ho conosciuto tante persone meravigliose e stretto amicizie fantastiche.",
        "hobbies.esports.text": "Seguire gli esports è una mia passione e in futuro voglio partecipare a più eventi. I due titoli che seguo di più sono League of Legends e Counter-Strike.",
        "hobbies.reading.text": "Amo leggere e perdermi in mondi costruiti con cura, soprattutto fantasy. Il mio libro preferito è The Lies of Locke Lamora.",

        // Contact
        "contact.title": "Contatti",
        "contact.intro": "Contattami pure!",
        "contact.phone": "Telefono",
        "contact.name": "Nome",
        "contact.message": "Messaggio",
        "contact.send": "Invia",
        "contact.success": "Grazie! Il tuo messaggio è stato inviato."
    }
};