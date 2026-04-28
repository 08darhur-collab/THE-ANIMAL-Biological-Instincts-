/**
 * THE ANIMAL VECTORS (Normalized 0 - 100)
 * AGG: Aggression (Combat, dominance, raw force)
 * VIG: Vigilance (Paranoia, environmental awareness, light sleeping)
 * APP: Appetite (Consumption, hedonism, craving satisfaction)
 * TER: Territoriality (Guarding space, possessiveness, boundaries)
 * NUR: Nurture (Pack loyalty, protective instinct, caretaking)
 * FER: Fear (Flight response, risk aversion, self-preservation)
 */

const questions = [
    { q: "I have a hard time sleeping in hotels or new places because my brain refuses to fully turn off the 'threat radar'.", e: { vig: 2, fer: 1 } },
    { q: "If someone disrespects a close friend in front of me, I will escalate the situation immediately, regardless of the consequences.", e: { nur: 2, agg: 1, fer: -1 } },
    { q: "When I find a food, song, or habit I like, I will consume it obsessively until I am completely sick of it.", e: { app: 2 } },
    { q: "I am highly possessive of my physical space; I feel a spike of anger when people touch my desk, my car, or my things without asking.", e: { ter: 2, agg: 1 } },
    { q: "If I hear a loud, unexpected noise outside at night, my first instinct is to lock the door and hide, not investigate.", e: { fer: 2, vig: 1, agg: -1 } },
    { q: "I enjoy the physical sensation of adrenaline. I like driving fast, taking risks, or doing things that scare normal people.", e: { agg: 1, fer: -2, app: 1 } },
    { q: "I will regularly sacrifice my own comfort—going hungry, losing sleep—to make sure the people I care about are taken care of.", e: { nur: 2, app: -1 } },
    { q: "When I walk into a crowded restaurant or public space, I subconsciously look for the exits and prefer to sit with my back to a solid wall.", e: { vig: 2, ter: 1 } },
    { q: "I have a very short fuse. When I get angry, my body physically reacts (heart racing, jaw clenching) before my brain has time to process.", e: { agg: 2, fer: -1 } },
    { q: "I am deeply uncomfortable sharing personal items, clothes, or food, even with people I have known for years.", e: { ter: 2, nur: -1 } },
    { q: "I have a strong tendency to overindulge in physical pleasures (food, drink, intimacy) as a way to cope with stress or boredom.", e: { app: 2, vig: -1 } },
    { q: "I am the designated 'mom/dad' of my friend group. I am the one holding the hair, making sure people get home safe, and carrying the water.", e: { nur: 2, vig: 1 } },
    { q: "If someone bumps into me hard on the street and doesn't apologize, I will turn around and aggressively confront them.", e: { agg: 2, ter: 1, fer: -2 } },
    { q: "I am extremely hesitant to try new, potentially dangerous activities because I constantly visualize myself getting severely injured.", e: { fer: 2, vig: 1, app: -1 } },
    { q: "When someone enters my home, I feel an immediate, primal need to establish that I am the one in charge of the space.", e: { ter: 2, agg: 1 } },
    { q: "I feel a deep, almost physical anxiety when my phone battery drops below 10% or I don't have my keys in my pocket.", e: { vig: 2, fer: 1 } },
    { q: "I view physical touch and affection as a strict biological necessity. I literally cannot function properly without it.", e: { app: 2, nur: 1 } },
    { q: "If a romantic partner talks to an ex or someone attractive, I feel an intense, immediate flash of physical jealousy.", e: { ter: 2, agg: 1 } },
    { q: "I avoid confrontation at almost any cost. I will let people walk over me if it keeps the peace and prevents shouting.", e: { fer: 2, agg: -2, ter: -1 } },
    { q: "If I see an animal or a small child in distress, I will immediately drop whatever I am doing to help them, even in traffic.", e: { nur: 2, fer: -1 } },
    { q: "I have a habit of 'hoarding' resources—saving more money than I need, stockpiling groceries, or keeping things 'just in case'.", e: { vig: 2, ter: 1, app: 1 } },
    { q: "I get a visceral thrill from dominating an opponent, whether it's in a physical sport, a video game, or a loud argument.", e: { agg: 2, app: 1 } },
    { q: "I am highly sensitive to changes in the 'vibe'; I can smell the tension in a room the second I walk through the door.", e: { vig: 2, nur: 1 } },
    { q: "I have a strict 'pack' mentality. I am fiercely loyal to my 3 or 4 people, and I genuinely do not care if anyone outside of that circle lives or dies.", e: { nur: 2, ter: 2, vig: 1 } },
    { q: "I rarely deny myself a craving. If I want something—a purchase, a meal, an experience—I get it immediately.", e: { app: 2, fer: -1 } },
    { q: "If someone is visibly angry and shouting in my vicinity, my heart rate spikes and my brain immediately looks for an escape route.", e: { fer: 2, vig: 1 } },
    { q: "I am fiercely protective of my routine and free time. If someone disrupts my schedule unannounced, I become deeply agitated.", e: { ter: 2, vig: 1 } },
    { q: "I enjoy physically demanding, exhausting tasks. I like the feeling of my muscles aching and my body being pushed to its absolute limit.", e: { agg: 1, app: -1, fer: -1 } },
    { q: "I find it difficult to throw things away, even trash or broken items, because I feel a weird, possessive attachment to them.", e: { ter: 2, vig: 1 } },
    { q: "I eat incredibly fast, hunched over my plate, almost like I'm subconsciously worried someone is going to take my food away from me.", e: { app: 2, vig: 1, ter: 1 } }
];

const archetypes = [
    {
        name: "The Silverback",
        quote: "This is my house. You are just a guest.",
        stats: { agg: 80, vig: 60, app: 50, ter: 100, nur: 80, fer: 10 },
        desc: "You are the undisputed apex of your territory. You are highly protective of your pack and fiercely defensive of your space. You don't go out looking for fights, but if a threat enters your perimeter, you will crush it with overwhelming, terrifying force. You demand absolute respect."
    },
    {
        name: "The Honey Badger",
        quote: "I am not in danger. I am the danger.",
        stats: { agg: 100, vig: 40, app: 80, ter: 50, nur: 10, fer: 0 },
        desc: "You are a biological menace. You possess maximum aggression, massive appetite, and absolutely zero fear. You do not care how big the opponent is or how bad the odds are; you will fight a lion for a snack. You are reckless, hedonistic, and incredibly difficult to kill."
    },
    {
        name: "The Jackrabbit",
        quote: "Did you hear that? I heard something.",
        stats: { agg: 0, vig: 100, app: 40, ter: 20, nur: 30, fer: 100 },
        desc: "Your nervous system is a live wire. You are running on pure fear and hyper-vigilance. You hate loud noises, you hate confrontation, and you always know where the exits are. You survive not by fighting, but by being faster, quieter, and more paranoid than whatever is hunting you."
    },
    {
        name: "The Den Mother",
        quote: "Touch them and I will bite your face off.",
        stats: { agg: 60, vig: 70, app: 40, ter: 90, nur: 100, fer: 20 },
        desc: "You are the ultimate caretaker, but your nurture is weaponized. You will sacrifice anything to feed and protect your pack. You are warm and loving to your own, but if a stranger threatens your circle, your maternal/paternal instinct turns instantly into lethal, cold-blooded aggression."
    },
    {
        name: "The Tapeworm",
        quote: "More. I just need more.",
        stats: { agg: 20, vig: 10, app: 100, ter: 40, nur: 0, fer: 30 },
        desc: "You are a creature of pure, unfiltered consumption. You have no desire to fight, guard territory, or protect a pack. You just want to eat, drink, sleep, and experience pleasure. You will quietly drain the resources of whatever environment you are in until you are satiated."
    },
    {
        name: "The Cornered Rat",
        quote: "Don't come any closer. I swear to god.",
        stats: { agg: 90, vig: 80, app: 30, ter: 60, nur: 10, fer: 90 },
        desc: "You are highly aggressive, but your aggression is entirely driven by terror. You don't want to fight, but you feel constantly threatened by the world. When pushed, you lash out wildly and unpredictably. You are dangerous not because you are brave, but because you are absolutely terrified."
    },
    {
        name: "The Golden Retriever",
        quote: "Hi! Did you bring snacks?",
        stats: { agg: 0, vig: 10, app: 80, ter: 0, nur: 90, fer: 10 },
        desc: "You lack all survival instincts. You have zero aggression, zero territory, and zero paranoia. You love food, you love physical touch, and you love everyone you meet. In the wild, you would be eaten in 45 seconds. Thankfully, you live in modern society where people protect you."
    },
    {
        name: "The Lone Wolf",
        quote: "I don't need a pack. Stay out of my woods.",
        stats: { agg: 60, vig: 90, app: 40, ter: 90, nur: 0, fer: 20 },
        desc: "You are deeply territorial, highly vigilant, and fiercely independent. You do not want to nurture anyone, and you do not want anyone to nurture you. You survive by isolating yourself, patrolling your borders, and ensuring nobody gets close enough to be a threat."
    },
    {
        name: "The Grizzly",
        quote: "Do not wake me up.",
        stats: { agg: 80, vig: 30, app: 90, ter: 80, nur: 40, fer: 10 },
        desc: "You are massive, slow-moving, and driven primarily by your stomach. You mostly want to be left alone to eat and sleep. However, if someone touches your food or enters your space, you go from completely dormant to an unstoppable force of brutal destruction in three seconds."
    },
    {
        name: "The Raccoon",
        quote: "I operate entirely on anxiety and garbage.",
        stats: { agg: 20, vig: 80, app: 90, ter: 30, nur: 40, fer: 60 },
        desc: "You are a nocturnal scavenger. You are highly vigilant, easily spooked, but your insatiable appetite constantly forces you to take risks. You hoard weird items, eat terrible food at 3 AM, and survive purely on opportunistic scavenging and sheer nervous energy."
    },
    {
        name: "The Viper",
        quote: "Step carefully.",
        stats: { agg: 80, vig: 90, app: 20, ter: 50, nur: 0, fer: 20 },
        desc: "You are cold-blooded. You do not waste energy on meaningless posturing or pack dynamics. You are hyper-vigilant, tracking every movement in the room. When you do strike, it is not out of fear or blind rage—it is fast, lethal, and perfectly calculated."
    },
    {
        name: "The Sloth",
        quote: "If I don't move, maybe the problem will go away.",
        stats: { agg: 0, vig: 20, app: 30, ter: 10, nur: 20, fer: 40 },
        desc: "You suffer from biological apathy. You have extremely low drives across all evolutionary vectors. You don't fight, you don't guard territory, and you barely scavenge. Your primary survival mechanism is simply conserving energy by doing absolutely nothing."
    },
    {
        name: "The Dragon",
        quote: "Mine.",
        stats: { agg: 60, vig: 80, app: 70, ter: 100, nur: 10, fer: 10 },
        desc: "You are the ultimate hoarder. Your entire biological drive is centered around acquiring resources and violently guarding them. You are deeply possessive of your space, your money, and your things. You sit on your pile of gold and watch the exits with paranoid, glowing eyes."
    },
    {
        name: "The Watchdog",
        quote: "I sleep with one eye open so you can close both.",
        stats: { agg: 50, vig: 100, app: 30, ter: 80, nur: 80, fer: 30 },
        desc: "You are the sentinel of the pack. You are hyper-vigilant and highly territorial, but all of this energy is directed toward protecting others. You patrol the perimeter, check the locks three times, and lie awake at night listening to the wind. You cannot relax until everyone is safe."
    },
    {
        name: "The Possum",
        quote: "I am literally playing dead right now.",
        stats: { agg: 0, vig: 60, app: 50, ter: 10, nur: 30, fer: 100 },
        desc: "Your flight response is broken; your only defense mechanism is a total system shutdown. When confronted with aggression, stress, or danger, you freeze completely, disassociate, and hope the predator loses interest. It is pathetic, but historically, it works."
    },
    {
        name: "The Chimera",
        quote: "I am a slave to my own biology.",
        stats: { agg: 90, vig: 90, app: 90, ter: 90, nur: 90, fer: 90 },
        desc: "Your nervous system is completely redlined. You possess maximum drives across every single vector. You are fiercely aggressive, terrified, hungry, protective, and paranoid all at the exact same time. You are a biological paradox, constantly at war with your own contradictory instincts."
    }
];

window.app = (function() {
    let currentQ = 0;
    let scores = { agg: 0, vig: 0, app: 0, ter: 0, nur: 0, fer: 0 };
    let maxScores = { agg: 0, vig: 0, app: 0, ter: 0, nur: 0, fer: 0 };

    function init() {
        document.getElementById('start-btn').addEventListener('click', startSequence);
        document.getElementById('restart-btn').addEventListener('click', () => location.reload());

        questions.forEach(q => {
            Object.keys(q.e).forEach(k => { maxScores[k] += Math.abs(q.e[k]); });
        });
    }

    function startSequence() {
        document.getElementById('landing-page').classList.remove('active');
        document.getElementById('quiz-page').classList.add('active');
        renderQuestion();
    }

    function vote(multiplier) {
        const effects = questions[currentQ].e;
        Object.keys(effects).forEach(k => {
            scores[k] += effects[k] * multiplier;
        });

        currentQ++;
        if (currentQ < questions.length) {
            renderQuestion();
        } else {
            generateProfile();
        }
    }

    function renderQuestion() {
        document.getElementById('question-number').innerText = `STIMULUS ${currentQ + 1} OF ${questions.length}`;
        document.getElementById('question-text').innerText = `"${questions[currentQ].q}"`;
        let progress = (currentQ / questions.length) * 100;
        document.getElementById('progress-fill').style.width = `${progress}%`;
    }

    function generateProfile() {
        // Normalize 0 - 100
        let finalScores = {};
        Object.keys(scores).forEach(k => {
            let normalized = maxScores[k] === 0 ? 50 : ((scores[k] + maxScores[k]) / (2 * maxScores[k])) * 100;
            finalScores[k] = Math.round(normalized);
        });

        // Euclidean Match
        let bestMatch = archetypes[0];
        let minDistance = Infinity;

        archetypes.forEach(arc => {
            let dist = Math.sqrt(
                Math.pow(finalScores.agg - arc.stats.agg, 2) +
                Math.pow(finalScores.vig - arc.stats.vig, 2) +
                Math.pow(finalScores.app - arc.stats.app, 2) +
                Math.pow(finalScores.ter - arc.stats.ter, 2) +
                Math.pow(finalScores.nur - arc.stats.nur, 2) +
                Math.pow(finalScores.fer - arc.stats.fer, 2)
            );
            if(dist < minDistance) { minDistance = dist; bestMatch = arc; }
        });

        // Update UI
        document.getElementById('res-arch').innerText = bestMatch.name;
        document.getElementById('res-quote').innerText = `> ${bestMatch.quote}`;
        document.getElementById('res-desc').innerText = bestMatch.desc;

        // Build Bars
        const labels = { agg: "AGGRESSION", vig: "VIGILANCE", app: "APPETITE", ter: "TERRITORY", nur: "NURTURE", fer: "FEAR" };
        let barHtml = "";
        Object.keys(labels).forEach(k => {
            barHtml += `
            <div class="v-row">
                <div class="v-label">${labels[k]}</div>
                <div class="v-bar-bg"><div class="v-bar-fill" style="width: ${finalScores[k]}%"></div></div>
                <div class="v-score">${finalScores[k]}</div>
            </div>`;
        });
        document.getElementById('bar-container').innerHTML = barHtml;

        document.getElementById('quiz-page').classList.remove('active');
        document.getElementById('results-page').classList.add('active');

        drawOrganicRadar(finalScores);
    }

    function drawOrganicRadar(s) {
        const canvas = document.getElementById('animal-canvas');
        const ctx = canvas.getContext('2d');
        const cx = canvas.width / 2;
        const cy = canvas.height / 2;
        const radius = 110;

        const keys = ['agg', 'vig', 'app', 'ter', 'nur', 'fer'];
        const labels = ['AGGRESSION', 'VIGILANCE', 'APPETITE', 'TERRITORY', 'NURTURE', 'FEAR'];

        ctx.clearRect(0,0, canvas.width, canvas.height);

        // Draw Vein Web
        ctx.strokeStyle = '#2b0c0c';
        ctx.lineWidth = 1;
        for(let level=1; level<=4; level++) {
            let r = radius * (level/4);
            ctx.beginPath();
            for(let i=0; i<6; i++) {
                let angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
                ctx.lineTo(cx + r * Math.cos(angle), cy + r * Math.sin(angle));
            }
            ctx.closePath();
            ctx.stroke();
        }

        // Draw Axes & Labels
        ctx.fillStyle = '#8c7a7a';
        ctx.font = "11px 'Space Mono'";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        for(let i=0; i<6; i++) {
            let angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + radius * Math.cos(angle), cy + radius * Math.sin(angle));
            ctx.stroke();

            let lx = cx + (radius + 28) * Math.cos(angle);
            let ly = cy + (radius + 25) * Math.sin(angle);
            ctx.fillText(labels[i], lx, ly);
        }

        // Draw User Shape (Blood)
        ctx.beginPath();
        for(let i=0; i<6; i++) {
            let angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
            // Add a little organic variance
            let val = Math.max(0.05, s[keys[i]] / 100); 
            let x = cx + (radius * val) * Math.cos(angle);
            let y = cy + (radius * val) * Math.sin(angle);
            
            // Curved lines for organic feel
            if(i===0) {
                ctx.moveTo(x,y);
            } else {
                let prevAngle = (Math.PI * 2 * (i-1)) / 6 - Math.PI / 2;
                let prevVal = Math.max(0.05, s[keys[i-1]] / 100);
                let px = cx + (radius * prevVal) * Math.cos(prevAngle);
                let py = cy + (radius * prevVal) * Math.sin(prevAngle);
                
                let cpX = (px + x) / 2 + (Math.random() * 10 - 5);
                let cpY = (py + y) / 2 + (Math.random() * 10 - 5);
                ctx.quadraticCurveTo(cpX, cpY, x, y);
            }
        }
        
        // Close organic curve
        let firstAngle = -Math.PI / 2;
        let firstVal = Math.max(0.05, s[keys[0]] / 100);
        let firstX = cx + (radius * firstVal) * Math.cos(firstAngle);
        let firstY = cy + (radius * firstVal) * Math.sin(firstAngle);
        
        let lastAngle = (Math.PI * 2 * 5) / 6 - Math.PI / 2;
        let lastVal = Math.max(0.05, s[keys[5]] / 100);
        let lastX = cx + (radius * lastVal) * Math.cos(lastAngle);
        let lastY = cy + (radius * lastVal) * Math.sin(lastAngle);
        
        let cpX = (lastX + firstX) / 2 + (Math.random() * 10 - 5);
        let cpY = (lastY + firstY) / 2 + (Math.random() * 10 - 5);
        ctx.quadraticCurveTo(cpX, cpY, firstX, firstY);

        ctx.strokeStyle = '#d90429';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.fillStyle = 'rgba(217, 4, 41, 0.25)';
        ctx.fill();
        
        // Draw Nodes
        for(let i=0; i<6; i++) {
            let angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
            let val = Math.max(0.05, s[keys[i]] / 100); 
            let x = cx + (radius * val) * Math.cos(angle);
            let y = cy + (radius * val) * Math.sin(angle);
            
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI*2);
            ctx.fillStyle = '#e8e4d9';
            ctx.fill();
            ctx.shadowBlur = 10;
            ctx.shadowColor = '#d90429';
        }
    }

    return { init, vote };
})();

document.addEventListener("DOMContentLoaded", app.init);