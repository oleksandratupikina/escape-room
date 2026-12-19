const showPage = (pageId) => {
    const pages = document.getElementsByClassName('page');
    for (var i = 0; i < pages.length; i++) {
        pages[i].classList.remove('active'); 
    }
    const page = document.getElementById(pageId);
    page.classList.add('active');
}

const updateDomWithTasks = (gameTasks) => {
    const gameGrid = document.getElementById('game-grid');
    const exitButton = document.getElementById('exit-door');
    const gameHTMLObjs = gameTasks.map((task) => {
        const buttonTag = document.createElement('button');
        buttonTag.className = 'object';
        buttonTag.dataset.taskId = task.id;
        buttonTag.dataset.question = task.question;
        const iconSpan = document.createElement('span');
        iconSpan.textContent = task.icon;
        iconSpan.className = 'object-icon';
        const labelSpan = document.createElement('span');
        labelSpan.textContent = task.label;
        labelSpan.className = 'object-label';
        buttonTag.append(iconSpan, labelSpan);
        return buttonTag;
    });
    gameGrid.replaceChildren(
        ...gameHTMLObjs,
        exitButton,
    );
};

const loadGame = async () => {
    // 1. Load data from backend
    const resp = await fetch('/api/game/new');
    // 2. Parse returned data or error
    if (!resp.ok) {
        const err = await resp.json();
        const errorContent = document.getElementById('start-error');
        errorContent.textContent = err.detail || 'The game cannot be loaded. Please try again later.';
        return;
    }
    const gameTasks = await resp.json();
    // 3. Update html with parsed data
    updateDomWithTasks(gameTasks.tasks);
    // 4. Show game screen section 
    showPage('game-screen');
};

const btnStart = document.getElementById('btn-start');
btnStart.addEventListener('click', loadGame);
