// ---------------- INTRO E PLAYER SETUP ----------------
let maxPlayers = 4; // massimo
let playerCount = 4; // numero scelto
let playerData = [];
let gameOver = false;
let positionsPlayers = [];
let currentPlayer = 0;
let colors = [];




document.getElementById("start-btn").onclick = startGame;




// creazione div setup
const setupDiv = document.getElementById("player-setup");




// selezione numero squadre
const selectDiv = document.createElement("div");
selectDiv.style.marginBottom = "15px";
selectDiv.innerHTML = `
<label>Numero squadre: </label>
<select id="num-players">
    <option value="2">2</option>
    <option value="3">3</option>
    <option value="4" selected>4</option>
</select>
`;
setupDiv.appendChild(selectDiv);




document.getElementById("num-players").onchange = function() {
    playerCount = parseInt(this.value);
    setupGame();
};




// crea subito i campi giocatore
setupGame();




function setupGame(){
    playerData = [];
    positionsPlayers = Array(playerCount).fill(0);
    const existingOptions = document.querySelectorAll(".player-option");
    existingOptions.forEach(e=>e.remove());




    for(let i=0;i<playerCount;i++){
        const div = document.createElement("div");
        div.classList.add("player-option");
        div.innerHTML = `
            <input type="text" placeholder="Nome Giocatore ${i+1}" id="name${i}">
            <select class="color-select" id="color${i}">
                <option value="">Colore</option>
                <option value="red">Rosso</option>
                <option value="blue">Blu</option>
                <option value="green">Verde</option>
                <option value="yellow">Giallo</option>
            </select>`;
        setupDiv.appendChild(div);
    }
}




// ---------------- GAME SETUP ----------------
function startGame(){
    colors = [];
    playerData = [];
    for(let i=0;i<playerCount;i++){
        const name = document.getElementById("name"+i).value || "Giocatore "+(i+1);
        const color = document.getElementById("color"+i).value;
        if(colors.includes(color) || !color){
            alert("Scegli colori unici per ogni giocatore");
            return;
        }
        colors.push(color);
        playerData.push({name,color});
    }
    document.getElementById("intro-screen").style.display="none";
    document.getElementById("game-container").style.display="flex";
    createBoard();
    updatePlayers();
}




// ---------------- CELLE ----------------
const startCell = {name:"Partenza",img:"partenza.jpg",type:"normale"};
const endCell = {name:"Arrivo",img:"arrivo.jpg",type:"normale"};
const path = [
    startCell,
    {name:"Chiesa ottagonale",img:"chiesa_ottagonale.jpg",type:"normale"},
    {name:"San Michele",img:"san_michele.jpg",type:"normale"},
    {name:"Imprevisto",img:"imprevisto.jpg",type:"imprevisto"},
    {name:"San Michele",img:"san_michele.jpg",type:"normale"},
    {name:"Monte Castelletto",img:"monte_castelletto.jpg",type:"normale"},
    {name:"Chiesa ottagonale",img:"chiesa_ottagonale.jpg",type:"normale"},
    {name:"Bonus",img:"bonus.jpg",type:"bonus"},
    {name:"San Michele",img:"san_michele.jpg",type:"normale"},
    {name:"Imprevisto",img:"imprevisto.jpg",type:"imprevisto"},
    {name:"Chiesa ottagonale",img:"chiesa_ottagonale.jpg",type:"normale"},
    {name:"San Michele",img:"san_michele.jpg",type:"normale"},
    {name:"Monte Castelletto",img:"monte_castelletto.jpg",type:"normale"},
    {name:"Imprevisto",img:"imprevisto.jpg",type:"imprevisto"},
    {name:"Bonus",img:"bonus.jpg",type:"bonus"},
    {name:"San Michele",img:"san_michele.jpg",type:"normale"},
    {name:"Monte Castelletto",img:"monte_castelletto.jpg",type:"normale"},
    {name:"Imprevisto",img:"imprevisto.jpg",type:"imprevisto"},
    {name:"Chiesa ottagonale",img:"chiesa_ottagonale.jpg",type:"normale"},
    {name:"San Michele",img:"san_michele.jpg",type:"normale"},
    {name:"Imprevisto",img:"imprevisto.jpg",type:"imprevisto"},
    {name:"Monte Castelletto",img:"monte_castelletto.jpg",type:"normale"},
    endCell
];




// ---------------- POSIZIONAMENTO CELLE ----------------
const cellSize = 100;
const spacing = 20;
let positions = [];




function createPositions(){
    positions=[];
    let x = 50, y = 50;
    for(let i=0;i<6;i++) positions.push({x:x+i*(cellSize+spacing),y:y});
    y += cellSize+spacing;
    positions.push({x:x+5*(cellSize+spacing), y:y});
    for(let i=1;i<=4;i++) positions.push({x:x+5*(cellSize+spacing), y:y+i*(cellSize+spacing)});
    x = x+5*(cellSize+spacing) - (cellSize+spacing);
    y = y+4*(cellSize+spacing);
    positions.push({x:x, y:y});
    for(let i=1;i<=5;i++) positions.push({x:x-i*(cellSize+spacing), y:y});
    y -= cellSize+spacing;
    positions.push({x:positions.at(-1).x, y:y});
    y -= cellSize+spacing;
    positions.push({x:positions.at(-1).x, y:y});
    x = positions.at(-1).x + cellSize+spacing;
    positions.push({x:x, y:y});
    x += cellSize+spacing;
    positions.push({x:x, y:y});




    while (positions.length < path.length) {
        const last = positions.at(-1);
        positions.push({ x: last.x + cellSize + spacing, y: last.y });
    }




    const boardWidth = 800, boardHeight = 600;
    const minX = Math.min(...positions.map(p=>p.x));
    const maxX = Math.max(...positions.map(p=>p.x));
    const minY = Math.min(...positions.map(p=>p.y));
    const maxY = Math.max(...positions.map(p=>p.y));
    const offsetX = (boardWidth - (maxX-minX+cellSize))/2 - minX;
    const offsetY = (boardHeight - (maxY-minY+cellSize))/2 - minY;
    positions = positions.map(p=>({x:p.x+offsetX, y:p.y+offsetY}));
}




// ---------------- CREA BOARD ----------------
const board = document.getElementById("board");
const victoryDiv = document.getElementById("victory-msg");




function showVictory(){
    gameOver = true;
    victoryDiv.classList.add("show");
    document.getElementById("roll-btn").disabled = true;
}




function createBoard(){
    createPositions();
    board.innerHTML="";
    path.forEach((cellInfo,i)=>{
        const cell=document.createElement("div");
        cell.classList.add("cell");
        if(cellInfo.type==="imprevisto") cell.classList.add("imprevisto");
        if(cellInfo.type==="bonus") cell.classList.add("bonus");
        cell.style.backgroundImage=`url('${cellInfo.img}')`;
        cell.style.left=positions[i].x+"px";
        cell.style.top=positions[i].y+"px";




        const numDiv=document.createElement("div");
        numDiv.classList.add("cell-number");
        numDiv.textContent=i+1;




        const nameDiv=document.createElement("div");
        nameDiv.classList.add("cell-name");
        nameDiv.textContent=cellInfo.name;




        cell.appendChild(numDiv);
        cell.appendChild(nameDiv);
        board.appendChild(cell);
    });
}




// ---------------- PEDINE ----------------
function updatePlayers(){
    document.querySelectorAll(".player").forEach(p=>p.remove());
    const playersOnCell={};




    for(let i=0;i<playerCount;i++){
        const pDiv=document.createElement("div");
        pDiv.classList.add("player");
        pDiv.style.backgroundColor=colors[i];
        const pos=positionsPlayers[i];
        if(!playersOnCell[pos]) playersOnCell[pos]=[];
        playersOnCell[pos].push(pDiv);
        board.appendChild(pDiv);
    }




    Object.keys(playersOnCell).forEach(pos=>{
        const pedine=playersOnCell[pos];
        const baseX=positions[pos].x;
        const baseY=positions[pos].y;
        const gap=30;
        const totalWidth=(pedine.length-1)*gap;
        pedine.forEach((pDiv,index)=>{
            pDiv.style.left=baseX-totalWidth/2 + index*gap +"px";
            pDiv.style.top=baseY+"px";
        });
    });
}




// ---------------- MOVIMENTO ----------------
function movePlayerStepByStep(playerIndex, steps){
    let step = 0;
    const interval = setInterval(()=>{
        if(step >= steps || positionsPlayers[playerIndex] >= path.length-1){
            clearInterval(interval);
            if(positionsPlayers[playerIndex] === path.length-1){
                showVictory();
            }
            return;
        }
        positionsPlayers[playerIndex]++;
        updatePlayers();
        step++;
    }, 350);
}




// ---------------- DADO ----------------
document.getElementById("roll-btn").onclick = function(){
    if(gameOver) return;

  if(playerData[currentPlayer].skipNext){
        const diceResultDiv = document.getElementById("dice-result");
        diceResultDiv.textContent = `${playerData[currentPlayer].name} salta il turno! ⏳`;
        playerData[currentPlayer].skipNext = false; // resettalo
        currentPlayer = (currentPlayer + 1) % playerCount;
        return;
    }

    const diceResultDiv = document.getElementById("dice-result");
    let steps=0;
    const diceRolls=[];
    while(steps<10){ diceRolls.push(Math.floor(Math.random()*6)+1); steps++; }




    let i=0;
    const interval=setInterval(()=>{
        diceResultDiv.textContent=`${playerData[currentPlayer].name} sta tirando... 🎲 ${diceRolls[i]}`;
        i++;
        if(i>=diceRolls.length){
            clearInterval(interval);
            const finalDice=Math.floor(Math.random()*6)+1;
            diceResultDiv.textContent=`${playerData[currentPlayer].name} ha tirato ${finalDice}`;
            movePlayerStepByStep(currentPlayer, finalDice);
            currentPlayer=(currentPlayer+1)%playerCount;
        }
    },80);
};


// ---------------- DOMANDE ----------------
const questions = {
    "Chiesa ottagonale": [
        {
            type: "multiple",
            question: "Quale parte della chiesa ottagonale è ancora visibile oggi dall’interno del San Michele?",
            options: ["Campanile", "Abside", "Facciata", "Torre di guardia"],
            answer: 1
        },
        {
            type: "open",
            question: "Cosa si pensa ci sia sotto la chiesa ottagonale?",
            answer: ["Tombe","Cripta","Resti sepolcrali","Delle tombe","Un cimitero","Cimitero"]
        },
        {
            type: "multiple",
            question: "La chiesa ottagonale probabilmente era collegata a:",
            options: ["Dei mercati", "Un Fiumi", "Un insediamento", "Alcune strade militari"],
            answer: 2
        },
        {
            type: "multiple",
            question: "Qual era la funzione originale della chiesa ottagonale?",
            options: ["Luogo di culto","Fortezza","Magazzino","Rifugio"],
            answer: 0
        },
        {
            type: "multiple",
            question: "Come è cambiata la chiesa ottagonale nel tempo?",
            options: ["Ricostruzioni e modifiche","Non è cambiata","È stata demolita completamente","È diventata una torre"],
            answer: 0
        },
        {
            type: "multiple",
            question: "Cosa è presente all’interno della chiesa ottagonale?",
            options: ["Un monumento funebre","Un altare moderno","Una biblioteca e quadri","Resti murari e pavimentazione originale"],
            answer: 3
        }
    ],
    "San Michele": [
        {
            type: "multiple",
            question: "Perché molti santuari dedicati a San Michele sorgono in luoghi elevati?",
            options: ["Per motivi religiosi","Per la vista panoramica","Per scopi agricoli","Per ragioni estetiche"],
            answer: 0
        },
        {
            type: "open",
            question: "Cosa è presente sotto l’altare dell’attuale chiesa di San Michele?",
            answer: ["Cripta","Abside","Pavimentazione originale", "Chiesa precedente","Chiesa ottagonale","La chiesa ottagonale","La chiesa precedente"]
        },
        {
            type: "open",
            question: "Perché la chiesa di San Michele è incompleta?",
            answer: ["Lavori interrotti","Soldi insufficienti","Progetti non completati","Mancanza di fondi","Mancanza di soldi","Soldi finiti"]
        },
        {
            type: "multiple",
            question: "Quali elementi permettono di capire la funzione della chiesa di San Michele?",
            options: ["La posizione elevata","Solo l’altare","Altare e documenti storici","Solo il campanile"],
            answer: 2
        },
        {
            type: "multiple",
            question: "Come si è sviluppato il culto di San Michele nella zona?",
            options: ["Diffusione popolare, costruzione di santuari","Solamente attraverso costruzione di edifici religiosi","Solo attraverso leggende","Grazie a dei estival"],
            answer: 0
        },
        {
            type: "multiple",
            question: "Quale evidenza indica che la chiesa era anche un punto di controllo o protezione?",
            options: ["Documenti","Posizione elevata","Vicinanza a fonti d’acqua","Campanile"],
            answer: 1
        },
        {
            type: "multiple",
            question: "Attualmente è completamente inutilizzata?",
            options: ["Vero","Falso"],
            answer: 1
        },
        {
            type: "multiple",
            question: "Quali studi o tecniche hanno permesso di datare la chiesa di San Michele?",
            options: ["Analisi archeologiche e documenti storici","Foto storiche","Interviste","Mappe moderne"],
            answer: 0
        }
    ],
    "Monte Castelletto": [
        {
            type: "multiple",
            question: "Perché Monte Castelletto era considerato un luogo strategico?",
            options: ["Perché era un centro religioso minore","Perché era vicino a fiumi navigabili","Perché ospitava mercati","Per la sua posizione elevata"],
            answer: 3
        },
        {
            type: "multiple",
            question: "Quale funzione aveva Monte Castelletto in epoca medievale?",
            options: ["Luogo di Pellegrinaggio","Posto di controllo e difesa","Area agricola","Residenza reale"],
            answer: 1
        },
        {
            type: "open",
            question: "In seguito a cosa hanno iniziato gli scavi di Monte Castelletto?",
            answer: ["Un racconto","Un racconto di una persona dell paese","Una storia raccontata","Una storia",]
        },
        {
            type: "multiple",
            question: "Dall’alto di Monte Castelletto si aveva un senso di controllo e protezione grazie a:",
            options: ["Posizione panoramica e fortificazione naturale","Presenza di torri medievali","Vicinanza a strade commerciali","Collegamento con luoghi religiosi"],
            answer: 0
        },
        {
            type: "multiple",
            question: "Quali reperti archeologici sono stati trovati a Monte Castelletto?",
            options: ["Delle monete romane","Dei fossili preistorici","Dei resti di mura e armi","Delle statue greche"],
            answer: 2
        },
        {
            type: "multiple",
            question: "Che tipo di attività avveniva principalmente a Monte Castelletto nel Medioevo?",
            options: ["Produzione artistica","Commercio internazionale","Difesa e controllo del territorio","Attività teatrale"],
            answer: 2
        }
    ]
};


// ---------------- MODALE GRAFICO ----------------
const overlay = document.createElement("div");
overlay.style.cssText = `
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.6);
    display: none;
    align-items: center;
    justify-content: center;
    z-index: 1000;
`;
document.body.appendChild(overlay);


const modal = document.createElement("div");
modal.style.cssText = `
    background: #fff;
    border-radius: 20px;
    padding: 25px;
    width: 450px;
    text-align: center;
    box-shadow: 0 0 25px rgba(0,0,0,0.5);
    animation: pop 0.3s ease;
`;
overlay.appendChild(modal);


const style = document.createElement("style");
style.innerHTML = `
@keyframes pop {
    from { transform: scale(0.8); opacity:0; }
    to { transform: scale(1); opacity:1; }
}
.modal-btn {
    margin: 6px;
    padding: 8px 14px;
    border-radius: 12px;
    border: none;
    cursor: pointer;
    background: #eee;
    font-size: 14px;
}
.modal-btn:hover { background:#cde; }
.hint {
    font-size: 12px;
    color: #555;
    margin-top: 10px;
}
`;
document.head.appendChild(style);


function closeModal(){
    overlay.style.display = "none";
}


// ---------------- DOMANDE ----------------
function showQuestion(cellName, playerIndex){
    const qs = questions[cellName];
    if(!qs) return;


    const q = qs[Math.floor(Math.random()*qs.length)];
    modal.innerHTML = `<h2>${cellName}</h2><p>${q.question}</p>`;


    if(q.type === "multiple"){
        q.options.forEach((opt,i)=>{
            const btn = document.createElement("button");
            btn.className = "modal-btn";
            btn.textContent = opt;
            btn.onclick = ()=>{
                if(i === q.answer){
                    modal.innerHTML += `<p style="color:green;">✔ Risposta corretta!</p>`;
                } else {
                    modal.innerHTML += `<p style="color:red;">✖ Risposta sbagliata</p>`;
                    positionsPlayers[playerIndex] = Math.max(0, positionsPlayers[playerIndex]-1);
                    updatePlayers();
                }
                setTimeout(closeModal,1200);
            };
            modal.appendChild(btn);
        });
    }


    if(q.type === "open"){
        const input = document.createElement("input");
        input.style.width="90%";
        input.placeholder="Scrivi la risposta...";
        const send = document.createElement("button");
        send.textContent="Invia";
        send.className="modal-btn";


        const hint = document.createElement("div");
        hint.className="hint";
        hint.textContent="Suggerimento: parole chiave accettate";


        send.onclick = ()=>{
            const value = input.value.toLowerCase();
            const ok = q.answer.some(a => value.includes(a));
            if(ok){
                modal.innerHTML += `<p style="color:green;">✔ Risposta corretta!</p>`;
            } else {
                modal.innerHTML += `<p style="color:red;">✖ Risposta sbagliata</p>`;
                positionsPlayers[playerIndex] = Math.max(0, positionsPlayers[playerIndex]-1);
                updatePlayers();
            }
            setTimeout(closeModal,1200);
        };


        modal.appendChild(input);
        modal.appendChild(send);
        modal.appendChild(hint);
    }


    overlay.style.display="flex";
}


// ---------------- BONUS & IMPREVISTI CREATIVI ----------------
function showEvent(text, action){
    modal.innerHTML = `<h2>Evento</h2><p>${text}</p>`;
    const ok = document.createElement("button");
    ok.textContent="Ok";
    ok.className="modal-btn";
    ok.onclick = ()=>{
        action();
        closeModal();
    };
    modal.appendChild(ok);
    overlay.style.display="flex";
}

// Lista di eventi bonus creativi
const bonusEvents = [
    {text:"🎁 Hai trovato un passaggio segreto! Avanza di 2 caselle.", action:(player)=>{
        positionsPlayers[player] = Math.min(positionsPlayers[player]+2, path.length-1);
        updatePlayers();
    }},
    {text:"✨ Fortuna! Avanzi di 1 casella extra.", action:(player)=>{
        positionsPlayers[player] = Math.min(positionsPlayers[player]+1, path.length-1);
        updatePlayers();
    }},
    {text:"💡 Scopri un indizio magico: puoi lanciare di nuovo il dado.", action:(player)=>{
        // Blocca il turno corrente finché il dado non viene rilanciato
        setTimeout(()=>{
            // Riabilita il pulsante del dado per lo stesso giocatore
            document.getElementById("roll-btn").disabled = false;
        }, 100);
    }}
];

// Lista di eventi imprevisto creativi
const imprevistoEvents = [
    {text:"🌲 Ti sei perso nel bosco! Salta un turno.", action:(player)=>{
        playerData[player].skipNext = true;
    }},
    {text:"⚡ Fulmine! Torni indietro di 2 caselle.", action:(player)=>{
        positionsPlayers[player] = Math.max(0, positionsPlayers[player]-2);
        updatePlayers();
    }},
    {text:"🌧 Piove a dirotto, resta fermo un turno.", action:(player)=>{
        playerData[player].skipNext = true;
    }},
    {text:"😵 Sei confuso! Torni indietro di 1 casella.", action:(player)=>{
        positionsPlayers[player] = Math.max(0, positionsPlayers[player]-1);
        updatePlayers();
    }},
    {text:"🕸 Ti sei impigliato in un ramo! Salta un turno.", action:(player)=>{
        playerData[player].skipNext = true;
    }}
];


// ---------------- OVERRIDE MOVIMENTO CON BONUS & IMPREVISTI ----------------
const originalMove = movePlayerStepByStep;
movePlayerStepByStep = function(playerIndex, steps){
    let step = 0;
    const interval = setInterval(()=>{
        if(step >= steps || positionsPlayers[playerIndex] >= path.length-1){
            clearInterval(interval);
            const cell = path[positionsPlayers[playerIndex]];

            if(positionsPlayers[playerIndex] === path.length-1){
                showVictory();
                return;
            }

            // Normale: mostra domanda
            if(cell.type === "normale"){
                showQuestion(cell.name, playerIndex);
            }

            // Bonus: scegli casualmente un evento bonus
            if(cell.type === "bonus"){
                const evt = bonusEvents[Math.floor(Math.random()*bonusEvents.length)];
                showEvent(evt.text, ()=>evt.action(playerIndex));
            }

            // Imprevisto: scegli casualmente un evento imprevisto
            if(cell.type === "imprevisto"){
                const evt = imprevistoEvents[Math.floor(Math.random()*imprevistoEvents.length)];
                showEvent(evt.text, ()=>evt.action(playerIndex));
            }

            return;
        }

        positionsPlayers[playerIndex]++;
        updatePlayers();
        step++;
    },350);
};
