// blockDefinitions の変更だけで2ブロック制・4ブロック制を切り替えられる予想ツール本体。
console.log('[players-debug] script.js loaded', {
    version: 'a-block-players-debug-20260509-1',
    href: window.location.href
});

const blockDefinitions = [
    {
        id: 'block-a',
        title: 'Aブロック',
        color: 'red',
        className: 'red-title',
        players: [
            { id: 'a1', name: 'KONOSUKE TAKESHITA' },
            { id: 'a2', name: '後藤洋央紀' },
            { id: 'a3', name: 'ボルチン・オレッグ' },
            { id: 'a4', name: '辻陽太' },
            { id: 'a5', name: '鷹木信悟' },
            { id: 'a6', name: 'ジェイク・リー' },
            { id: 'a7', name: 'SANADA' },
            { id: 'a8', name: 'グレート-O-カーン' },
            { id: 'a9', name: 'Yuto-Ice' },
            { id: 'a10', name: '大岩陵平' }
        ]
    },
    {
        id: 'block-b',
        title: 'Bブロック',
        color: 'blue',
        className: 'blue-title',
        players: [
            { id: 'b1', name: '海野翔太' },
            { id: 'b2', name: '上村優也' },
            { id: 'b3', name: 'ドリラ・モロニー' },
            { id: 'b4', name: 'ザック・セイバーJr.' },
            { id: 'b5', name: 'カラム・ニューマン' },
            { id: 'b6', name: '成田蓮' },
            { id: 'b7', name: 'ゲイブ・キッド' },
            { id: 'b8', name: 'HENARE' },
            { id: 'b9', name: 'ウルフアロン' },
            { id: 'b10', name: 'OSKAR' }
        ]
    }
];

const matchSchedules = {
    'block-a-a1-a2': { date: '8.1', venue: '広島' },
    'block-a-a1-a3': { date: '7.25', venue: '大田' },
    'block-a-a1-a4': { date: '7.11', venue: 'シカゴ' },
    'block-a-a1-a5': { date: '8.6', venue: '後楽園' },
    'block-a-a1-a6': { date: '7.18', venue: '札幌' },
    'block-a-a1-a7': { date: '8.9', venue: '高崎' },
    'block-a-a1-a8': { date: '7.29', venue: '吹田' },
    'block-a-a1-a9': { date: '7.21', venue: '仙台' },
    'block-a-a1-a10': { date: '8.12', venue: '浜松' },
    'block-a-a2-a3': { date: '8.9', venue: '高崎' },
    'block-a-a2-a4': { date: '7.18', venue: '札幌' },
    'block-a-a2-a5': { date: '7.29', venue: '吹田' },
    'block-a-a2-a6': { date: '7.21', venue: '仙台' },
    'block-a-a2-a7': { date: '7.11', venue: 'シカゴ' },
    'block-a-a2-a8': { date: '7.25', venue: '大田' },
    'block-a-a2-a9': { date: '8.12', venue: '浜松' },
    'block-a-a2-a10': { date: '8.6', venue: '後楽園' },
    'block-a-a3-a4': { date: '8.6', venue: '後楽園' },
    'block-a-a3-a5': { date: '7.21', venue: '仙台' },
    'block-a-a3-a6': { date: '7.29', venue: '吹田' },
    'block-a-a3-a7': { date: '8.1', venue: '広島' },
    'block-a-a3-a8': { date: '8.12', venue: '浜松' },
    'block-a-a3-a9': { date: '7.18', venue: '札幌' },
    'block-a-a3-a10': { date: '7.11', venue: 'シカゴ' },
    'block-a-a4-a5': { date: '7.25', venue: '大田' },
    'block-a-a4-a6': { date: '8.12', venue: '浜松' },
    'block-a-a4-a7': { date: '7.21', venue: '仙台' },
    'block-a-a4-a8': { date: '8.9', venue: '高崎' },
    'block-a-a4-a9': { date: '7.29', venue: '吹田' },
    'block-a-a4-a10': { date: '8.1', venue: '広島' },
    'block-a-a5-a6': { date: '7.11', venue: 'シカゴ' },
    'block-a-a5-a7': { date: '8.12', venue: '浜松' },
    'block-a-a5-a8': { date: '8.1', venue: '広島' },
    'block-a-a5-a9': { date: '8.9', venue: '高崎' },
    'block-a-a5-a10': { date: '7.18', venue: '札幌' },
    'block-a-a6-a7': { date: '7.25', venue: '大田' },
    'block-a-a6-a8': { date: '8.6', venue: '後楽園' },
    'block-a-a6-a9': { date: '8.1', venue: '広島' },
    'block-a-a6-a10': { date: '8.9', venue: '高崎' },
    'block-a-a7-a8': { date: '7.18', venue: '札幌' },
    'block-a-a7-a9': { date: '8.6', venue: '後楽園' },
    'block-a-a7-a10': { date: '7.29', venue: '吹田' },
    'block-a-a8-a9': { date: '7.11', venue: 'シカゴ' },
    'block-a-a8-a10': { date: '7.21', venue: '仙台' },
    'block-a-a9-a10': { date: '7.25', venue: '大田' },
    'block-b-b1-b2': { date: '7.26', venue: '大田' },
    'block-b-b1-b3': { date: '8.13', venue: '後楽園' },
    'block-b-b1-b4': { date: '7.11', venue: 'シカゴ' },
    'block-b-b1-b5': { date: '8.2', venue: '福岡' },
    'block-b-b1-b6': { date: '7.22', venue: '長岡' },
    'block-b-b1-b7': { date: '8.8', venue: '横浜' },
    'block-b-b1-b8': { date: '7.31', venue: '高松' },
    'block-b-b1-b9': { date: '7.19', venue: '札幌' },
    'block-b-b1-b10': { date: '8.11', venue: '津' },
    'block-b-b2-b3': { date: '7.22', venue: '長岡' },
    'block-b-b2-b4': { date: '7.19', venue: '札幌' },
    'block-b-b2-b5': { date: '7.11', venue: 'シカゴ' },
    'block-b-b2-b6': { date: '8.2', venue: '福岡' },
    'block-b-b2-b7': { date: '8.11', venue: '津' },
    'block-b-b2-b8': { date: '8.8', venue: '横浜' },
    'block-b-b2-b9': { date: '7.31', venue: '高松' },
    'block-b-b2-b10': { date: '8.13', venue: '後楽園' },
    'block-b-b3-b4': { date: '8.8', venue: '横浜' },
    'block-b-b3-b5': { date: '7.26', venue: '大田' },
    'block-b-b3-b6': { date: '8.11', venue: '津' },
    'block-b-b3-b7': { date: '7.18', venue: '札幌' },
    'block-b-b3-b8': { date: '7.19', venue: '札幌' },
    'block-b-b3-b9': { date: '8.2', venue: '福岡' },
    'block-b-b3-b10': { date: '7.31', venue: '高松' },
    'block-b-b4-b5': { date: '7.22', venue: '長岡' },
    'block-b-b4-b6': { date: '7.31', venue: '高松' },
    'block-b-b4-b7': { date: '7.26', venue: '大田' },
    'block-b-b4-b8': { date: '8.11', venue: '津' },
    'block-b-b4-b9': { date: '8.13', venue: '後楽園' },
    'block-b-b4-b10': { date: '8.2', venue: '福岡' },
    'block-b-b5-b6': { date: '7.19', venue: '札幌' },
    'block-b-b5-b7': { date: '7.31', venue: '高松' },
    'block-b-b5-b8': { date: '8.13', venue: '後楽園' },
    'block-b-b5-b9': { date: '8.11', venue: '津' },
    'block-b-b5-b10': { date: '8.8', venue: '横浜' },
    'block-b-b6-b7': { date: '8.13', venue: '後楽園' },
    'block-b-b6-b8': { date: '7.26', venue: '大田' },
    'block-b-b6-b9': { date: '8.8', venue: '横浜' },
    'block-b-b6-b10': { date: '7.11', venue: 'シカゴ' },
    'block-b-b7-b8': { date: '8.2', venue: '福岡' },
    'block-b-b7-b9': { date: '7.22', venue: '長岡' },
    'block-b-b7-b10': { date: '7.19', venue: '札幌' },
    'block-b-b8-b9': { date: '7.11', venue: 'シカゴ' },
    'block-b-b8-b10': { date: '7.22', venue: '長岡' },
    'block-b-b9-b10': { date: '7.26', venue: '大田' }
};

const blocks = blockDefinitions.map(block => block.id);
let confirmedResults = {};
let predictedResults = {};
let matchResults = {};
let finalResult = null;
let playoffResults = {};
const DEBUG_PLAYERS = true;

// inputs はブロック順位（qualifier）または前試合の勝者（winner）を指定する。
// 4ブロック版は blockDefinitions の順を Red A / Red B / Blue A / Blue B として扱う。
const tournamentDefinitions = {
    2: {
        rounds: ['準決勝', '決勝'],
        matches: [
            { id: 'semifinal1', round: '準決勝', label: '準決勝1', inputs: [{ qualifier: [0, 1] }, { qualifier: [1, 2] }] },
            { id: 'semifinal2', round: '準決勝', label: '準決勝2', inputs: [{ qualifier: [1, 1] }, { qualifier: [0, 2] }] },
            { id: 'final', round: '決勝', label: '決勝', inputs: [{ winner: 'semifinal1' }, { winner: 'semifinal2' }] }
        ]
    },
    4: {
        rounds: ['1回戦', '準々決勝', '準決勝', '決勝'],
        matches: [
            { id: 'red-first-1', round: '1回戦', label: '1回戦', date: '8.18', venue: '後楽園', inputs: [{ qualifier: [1, 2] }, { qualifier: [0, 3] }] },
            { id: 'red-first-2', round: '1回戦', label: '1回戦', date: '8.18', venue: '後楽園', inputs: [{ qualifier: [0, 2] }, { qualifier: [1, 3] }] },
            { id: 'blue-first-1', round: '1回戦', label: '1回戦', date: '8.18', venue: '後楽園', inputs: [{ qualifier: [3, 2] }, { qualifier: [2, 3] }] },
            { id: 'blue-first-2', round: '1回戦', label: '1回戦', date: '8.18', venue: '後楽園', inputs: [{ qualifier: [2, 2] }, { qualifier: [3, 3] }] },
            { id: 'red-quarter-1', round: '準々決勝', label: '準々決勝', date: '8.18', venue: '後楽園', inputs: [{ qualifier: [0, 1] }, { winner: 'red-first-1' }] },
            { id: 'red-quarter-2', round: '準々決勝', label: '準々決勝', date: '8.18', venue: '後楽園', inputs: [{ winner: 'red-first-2' }, { qualifier: [1, 1] }] },
            { id: 'blue-quarter-1', round: '準々決勝', label: '準々決勝', date: '8.18', venue: '後楽園', inputs: [{ qualifier: [2, 1] }, { winner: 'blue-first-1' }] },
            { id: 'blue-quarter-2', round: '準々決勝', label: '準々決勝', date: '8.18', venue: '後楽園', inputs: [{ winner: 'blue-first-2' }, { qualifier: [3, 1] }] },
            { id: 'red-semifinal', round: '準決勝', label: '準決勝', date: '8.23', venue: '両国', inputs: [{ winner: 'red-quarter-1' }, { winner: 'red-quarter-2' }] },
            { id: 'blue-semifinal', round: '準決勝', label: '準決勝', date: '8.23', venue: '両国', inputs: [{ winner: 'blue-quarter-1' }, { winner: 'blue-quarter-2' }] },
            { id: 'final', round: '決勝', label: '決勝', date: '8.23', venue: '両国', inputs: [{ winner: 'red-semifinal' }, { winner: 'blue-semifinal' }] }
        ]
    }
};
let importedTournamentDefinition = null;

function debugPlayers(...args) {
    if (DEBUG_PLAYERS) console.log('[players-debug]', ...args);
}

function getBlock(blockId) {
    return blockDefinitions.find(block => block.id === blockId);
}

function getPlayer(blockId, playerId) {
    return getBlock(blockId)?.players.find(player => player.id === playerId);
}

function getMatchKey(blockId, player1Id, player2Id) {
    return `${blockId}-${player1Id}-${player2Id}`;
}

function getReverseKey(blockId, player1Id, player2Id) {
    return `${blockId}-${player2Id}-${player1Id}`;
}

function getScheduleInfo(blockId, player1Id, player2Id) {
    return matchSchedules[getMatchKey(blockId, player1Id, player2Id)]
        || matchSchedules[getReverseKey(blockId, player1Id, player2Id)]
        || null;
}

function getResultIcon(result) {
    switch (result) {
        case 'win': return '<i class="fa-regular fa-circle"></i>';
        case 'draw': return '<i class="fa-solid fa-caret-up"></i>';
        case 'lose': return '<i class="fa-solid fa-xmark"></i>';
        default: return '';
    }
}

function mergeResults() {
    matchResults = { ...predictedResults, ...confirmedResults };
}

async function loadConfirmedResults() {
    try {
        debugPlayers('result.json の読み込みを開始');
        const response = await fetch('result.json', { cache: 'no-store' });
        debugPlayers('result.json response', {
            ok: response.ok,
            status: response.status,
            url: response.url
        });
        if (!response.ok) return;

        const data = await response.json();
        applyTournamentDefinition(data.tournamentDefinition);
        debugPlayers('result.json players.block-a', data.players?.['block-a']);
        applyImportedPlayers(data.players);
        confirmedResults = normalizeImportedData(data.confirmed || data.results || data);
        playoffResults = normalizePlayoffResults(data.playoffResults || data.tournamentResults);
        finalResult = data.finalResult || finalResult;
        mergeResults();
        debugPlayers('result.json 適用後の Aブロック選手', getBlock('block-a').players);
    } catch (error) {
        console.log('result.jsonの読み込みに失敗しました:', error.message);
    }
}

function applyImportedPlayers(playersByBlock) {
    if (!playersByBlock || typeof playersByBlock !== 'object') return;

    blockDefinitions.forEach(block => {
        const importedPlayers = playersByBlock[block.id] || [];
        importedPlayers.forEach(importedPlayer => {
            const player = getPlayer(block.id, importedPlayer.id);
            if (player && importedPlayer.name && !isPlaceholderPlayerName(importedPlayer.name)) {
                debugPlayers('選手名を result.json から反映', {
                    block: block.id,
                    id: importedPlayer.id,
                    before: player.name,
                    after: importedPlayer.name
                });
                player.name = importedPlayer.name;
            } else if (player && importedPlayer.name) {
                debugPlayers('プレースホルダー名のため上書きをスキップ', {
                    block: block.id,
                    id: importedPlayer.id,
                    current: player.name,
                    imported: importedPlayer.name
                });
            } else {
                debugPlayers('選手名を反映できませんでした', {
                    block: block.id,
                    importedPlayer
                });
            }
        });
    });
}

function isPlaceholderPlayerName(name) {
    return /^[A-Z]-\d+$/.test(name);
}

function normalizeImportedData(data) {
    if (!data || typeof data !== 'object') return {};
    return Object.fromEntries(
        Object.entries(data).filter(([, value]) => ['win', 'draw', 'lose'].includes(value))
    );
}

function normalizePlayoffResults(results) {
    return Object.fromEntries(getTournamentDefinition().matches.map(match => [
        match.id,
        ['player1', 'player2'].includes(results?.[match.id]) ? results[match.id] : null
    ]));
}

function renderTabs() {
    const tabs = document.getElementById('tabs');
    const tabDefinitions = [
        ...blockDefinitions.map(block => ({
            id: block.id,
            title: block.title,
            color: block.color || 'red'
        })),
        { id: 'tournament', title: '決勝トーナメント', color: 'gold' }
    ];
    debugPlayers('タブ描画', tabDefinitions);
    tabs.innerHTML = tabDefinitions.map((tab, index) =>
        `<button class="tab ${tab.color} ${index === 0 ? 'active' : ''}" data-content="${tab.id}">${tab.title}</button>`
    ).join('');
}

function renderBlocks() {
    const root = document.getElementById('blocks-root');
    debugPlayers('ブロック描画直前の選手一覧', Object.fromEntries(
        blockDefinitions.map(block => [block.id, block.players.map(player => player.name)])
    ));
    root.innerHTML = blockDefinitions.map(block => `
        <div id="${block.id}" class="content">
            <div class="block-title ${block.className}">${block.title}</div>
            <div id="${block.id}-status" class="block-status"></div>
            <div class="table-wrapper">
                <table class="schedule-table">
                    <thead>
                        <tr>
                            <th class="${getBlockColorClass(block.id, 'header')}">選手</th>
                            ${block.players.map(player => `<th class="${getBlockColorClass(block.id, 'header')}" data-player-id="${player.id}">${player.name}</th>`).join('')}
                            <th class="point-column">勝点</th>
                            <th class="rank-column">順位</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${block.players.map(rowPlayer => `
                            <tr>
                                <td class="player-name ${getBlockColorClass(block.id, 'player')}" data-player-id="${rowPlayer.id}">${rowPlayer.name}</td>
                                ${block.players.map(colPlayer => renderMatchCell(block.id, rowPlayer.id, colPlayer.id)).join('')}
                                <td class="point-column" data-player-id="${rowPlayer.id}">
                                    <span class="confirmed-points">0</span>(<span class="predicted-points">0</span>)
                                </td>
                                <td class="rank-column" data-player-id="${rowPlayer.id}">-</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `).join('');
}

function getBlockColorClass(blockId, area) {
    const color = getBlock(blockId)?.color || 'red';
    return area === 'header' ? `${color}-header` : `${color}-player`;
}

function applyTournamentDefinition(definition) {
    if (!definition) return;
    const matches = definition.matches;
    const valid = Array.isArray(definition.rounds)
        && Array.isArray(matches)
        && matches.length > 0
        && matches.every(match =>
            typeof match.id === 'string'
            && typeof match.round === 'string'
            && Array.isArray(match.inputs)
            && match.inputs.length === 2
        );
    if (!valid) throw new Error('tournamentDefinition の形式が不正です。');
    importedTournamentDefinition = definition;
}

function renderHeaderMeta() {
    const playerCounts = [...new Set(blockDefinitions.map(block => block.players.length))];
    const playerLabel = playerCounts.length === 1
        ? `${playerCounts[0]} PLAYERS`
        : `${blockDefinitions.reduce((sum, block) => sum + block.players.length, 0)} PLAYERS`;
    document.getElementById('header-meta').innerHTML = [
        ...blockDefinitions.map(block => `<span>${block.title.replace('ブロック', ' BLOCK')}</span>`),
        `<span>${playerLabel}</span>`
    ].join('');
}

function getTournamentDefinition() {
    const definition = importedTournamentDefinition || tournamentDefinitions[blockDefinitions.length];
    if (!definition) {
        throw new Error(`${blockDefinitions.length}ブロック用の tournamentDefinitions がありません。`);
    }
    return definition;
}

function getTournamentInputLabel(input) {
    if (input.qualifier) {
        const [blockIndex, rank] = input.qualifier;
        return `${blockDefinitions[blockIndex]?.title || `ブロック${blockIndex + 1}`} ${rank}位`;
    }
    const source = getTournamentDefinition().matches.find(match => match.id === input.winner);
    return `${source?.label || input.winner} 勝者`;
}

function renderTournament() {
    const definition = getTournamentDefinition();
    document.getElementById('tournament').innerHTML = `
        <div class="tournament-header">
            <div class="tournament-title">決勝トーナメント</div>
            <div class="tournament-subtitle">${blockDefinitions.length}ブロック・${definition.matches.length}試合</div>
        </div>
        <div class="playoff-rounds">
            ${definition.rounds.map(round => `
                <section class="playoff-round">
                    <h3>${round}</h3>
                    <div class="playoff-grid">
                    ${definition.matches.filter(match => match.round === round).map(match => `
                    <div class="playoff-match">
                        <div class="playoff-label">${match.label}</div>
                        ${match.date ? `<div class="playoff-schedule">${match.date}${match.venue ? ` ${match.venue}` : ''}</div>` : ''}
                        <div class="playoff-pairing">
                            <div class="final-player" id="${match.id}-player-1">${getTournamentInputLabel(match.inputs[0])}</div>
                            <button id="${match.id}-result-btn" class="io-button playoff-button" data-playoff-match="${match.id}">勝者を切替</button>
                            <div class="final-player" id="${match.id}-player-2">${getTournamentInputLabel(match.inputs[1])}</div>
                        </div>
                        <div class="playoff-winner" id="${match.id}-winner">勝者未選択</div>
                    </div>`).join('')}
                    </div>
                </section>`).join('')}
        </div>
        <div id="champion-display" class="champion-display" style="display: none;"></div>`;
}

function renderMatchCell(blockId, rowPlayerId, colPlayerId) {
    if (rowPlayerId === colPlayerId) {
        return '<td class="diagonal">-</td>';
    }

    const schedule = getScheduleInfo(blockId, rowPlayerId, colPlayerId);
    const scheduleMarkup = schedule
        ? `<div class="date">${schedule.date}</div><div class="venue">${schedule.venue}</div>`
        : '';

    return `
        <td class="match-info clickable-cell" data-block="${blockId}" data-player1="${rowPlayerId}" data-player2="${colPlayerId}">
            ${scheduleMarkup}
            <div class="match-results">
                <div class="confirmed-result"></div>
                <div class="predicted-result"></div>
            </div>
        </td>
    `;
}

function bindEvents() {
    document.querySelectorAll('.toggle-button').forEach(button => {
        button.addEventListener('click', () => switchView(button.dataset.view, button));
    });

    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', () => showContent(tab.dataset.content, tab));
    });

    document.querySelectorAll('.clickable-cell').forEach(cell => {
        cell.addEventListener('click', () => toggleMatchResult(cell));
    });

    document.querySelectorAll('thead th[data-player-id]').forEach(header => {
        header.addEventListener('click', () => {
            const blockId = header.closest('.content').id;
            showPlayerSchedule(blockId, header.dataset.playerId);
        });
    });

    document.getElementById('download-btn').addEventListener('click', downloadPredictions);
    document.getElementById('download-confirmed-btn').addEventListener('click', downloadConfirmed);
    document.getElementById('upload-btn').addEventListener('click', () => document.getElementById('upload-input').click());
    document.getElementById('upload-input').addEventListener('change', uploadPredictions);
    bindTournamentEvents();

    bindModal('schedule-modal');
    bindModal('help-modal');
    document.getElementById('help-btn').addEventListener('click', () => {
        document.getElementById('help-modal').style.display = 'flex';
    });
}

function bindTournamentEvents() {
    document.querySelectorAll('[data-playoff-match]').forEach(button => {
        button.addEventListener('click', () => togglePlayoffResult(button.dataset.playoffMatch));
    });
}

function bindModal(modalId) {
    const modal = document.getElementById(modalId);
    const close = modal.querySelector('.modal-close');
    close.addEventListener('click', () => { modal.style.display = 'none'; });
    modal.addEventListener('click', event => {
        if (event.target === modal) modal.style.display = 'none';
    });
}

function switchView(view, button) {
    const tabs = document.getElementById('tabs');
    document.querySelectorAll('.toggle-button').forEach(item => item.classList.remove('active'));
    button.classList.add('active');

    if (view === 'tabs') {
        tabs.style.display = 'flex';
        document.querySelectorAll('.content').forEach(content => content.classList.add('hidden'));
        document.getElementById(blocks[0]).classList.remove('hidden');
        document.querySelectorAll('.tab').forEach((tab, index) => tab.classList.toggle('active', index === 0));
        return;
    }

    tabs.style.display = 'none';
    document.querySelectorAll('.content').forEach(content => content.classList.remove('hidden'));
}

function showContent(contentId, tab) {
    document.querySelectorAll('.content').forEach(content => content.classList.add('hidden'));
    document.getElementById(contentId).classList.remove('hidden');
    document.querySelectorAll('.tab').forEach(item => item.classList.remove('active'));
    tab.classList.add('active');
}

function toggleMatchResult(cell) {
    const blockId = cell.dataset.block;
    const player1Id = cell.dataset.player1;
    const player2Id = cell.dataset.player2;
    const matchKey = getMatchKey(blockId, player1Id, player2Id);
    const reverseKey = getReverseKey(blockId, player1Id, player2Id);

    if (confirmedResults[matchKey]) return;

    switch (predictedResults[matchKey] || 'none') {
        case 'none':
            predictedResults[matchKey] = 'win';
            predictedResults[reverseKey] = 'lose';
            break;
        case 'win':
            predictedResults[matchKey] = 'draw';
            predictedResults[reverseKey] = 'draw';
            break;
        case 'draw':
            predictedResults[matchKey] = 'lose';
            predictedResults[reverseKey] = 'win';
            break;
        default:
            delete predictedResults[matchKey];
            delete predictedResults[reverseKey];
    }

    mergeResults();
    refreshAllTables();
}

function updateCellDisplay(cell) {
    const blockId = cell.dataset.block;
    const player1Id = cell.dataset.player1;
    const player2Id = cell.dataset.player2;
    const matchKey = getMatchKey(blockId, player1Id, player2Id);
    const confirmedResultDiv = cell.querySelector('.confirmed-result');
    const predictedResultDiv = cell.querySelector('.predicted-result');

    if (confirmedResults[matchKey]) {
        confirmedResultDiv.innerHTML = getResultIcon(confirmedResults[matchKey]);
        confirmedResultDiv.className = `confirmed-result ${confirmedResults[matchKey]}`;
        cell.classList.add('confirmed-cell');
        cell.classList.remove('clickable-cell');
    } else {
        confirmedResultDiv.innerHTML = '';
        confirmedResultDiv.className = 'confirmed-result';
        cell.classList.remove('confirmed-cell');
        cell.classList.add('clickable-cell');
    }

    const predictedResult = predictedResults[matchKey];
    predictedResultDiv.innerHTML = getResultIcon(predictedResult);
    predictedResultDiv.className = `predicted-result ${predictedResult || ''}`;
}

function updatePlayerName(input) {
    const player = getPlayer(input.dataset.block, input.dataset.playerId);
    player.name = input.value.trim() || input.dataset.playerId;
    document.querySelectorAll(`#${input.dataset.block} th[data-player-id="${input.dataset.playerId}"]`).forEach(header => {
        header.textContent = player.name;
    });
    document.querySelectorAll(`#${input.dataset.block} td.player-name[data-player-id="${input.dataset.playerId}"]`).forEach(cell => {
        cell.textContent = player.name;
    });
    refreshAllTables();
}

function calculateStats(blockId) {
    const players = getBlock(blockId).players;
    return players.map(player => {
        let confirmedPoints = 0;
        let predictedPoints = 0;
        let completedMatches = 0;
        const opponents = {};

        players.forEach(opponent => {
            if (player.id === opponent.id) return;
            const key = getMatchKey(blockId, player.id, opponent.id);
            const result = matchResults[key];
            if (!result) return;

            completedMatches++;
            opponents[opponent.id] = result;
            if (confirmedResults[key]) confirmedPoints += result === 'win' ? 2 : result === 'draw' ? 1 : 0;
            predictedPoints += result === 'win' ? 2 : result === 'draw' ? 1 : 0;
        });

        return { ...player, confirmedPoints, predictedPoints, completedMatches, opponents };
    });
}

function rankPlayers(blockId) {
    const stats = calculateStats(blockId);
    stats.sort((a, b) => {
        if (b.predictedPoints !== a.predictedPoints) return b.predictedPoints - a.predictedPoints;
        const direct = a.opponents[b.id];
        if (direct === 'win') return -1;
        if (direct === 'lose') return 1;
        return a.name.localeCompare(b.name, 'ja');
    });
    stats.forEach((player, index) => { player.rank = index + 1; });
    return stats;
}

function updatePointsAndRanks(blockId) {
    const rankedPlayers = rankPlayers(blockId);
    const rankByPlayer = Object.fromEntries(rankedPlayers.map(player => [player.id, player]));
    const totalMatches = getBlock(blockId).players.length - 1;

    document.querySelectorAll(`#${blockId} .point-column[data-player-id]`).forEach(cell => {
        const stat = rankByPlayer[cell.dataset.playerId];
        cell.querySelector('.confirmed-points').textContent = stat.confirmedPoints;
        cell.querySelector('.predicted-points').textContent = stat.predictedPoints;
    });

    document.querySelectorAll(`#${blockId} .rank-column[data-player-id]`).forEach(cell => {
        const stat = rankByPlayer[cell.dataset.playerId];
        cell.textContent = stat.completedMatches === totalMatches ? `${stat.rank}位` : '-';
    });

    const complete = rankedPlayers.every(player => player.completedMatches === totalMatches);
    const status = document.getElementById(`${blockId}-status`);
    status.textContent = complete ? 'ブロック順位確定' : '';
    status.classList.toggle('confirmed', complete);
}

function refreshAllTables() {
    document.querySelectorAll('.match-info[data-block]').forEach(updateCellDisplay);
    blocks.forEach(updatePointsAndRanks);
    updateFinalDisplay();
}

function showPlayerSchedule(blockId, playerId) {
    const block = getBlock(blockId);
    const player = getPlayer(blockId, playerId);
    const rows = block.players
        .filter(opponent => opponent.id !== playerId)
        .map(opponent => {
            const key = getMatchKey(blockId, playerId, opponent.id);
            const confirmed = confirmedResults[key];
            const predicted = predictedResults[key];
            const schedule = getScheduleInfo(blockId, playerId, opponent.id);
            return `
                <tr>
                    <td>${block.title}</td>
                    <td>${opponent.name}</td>
                    <td>${schedule ? schedule.date : '-'}</td>
                    <td>${schedule ? schedule.venue : '-'}</td>
                    <td class="result-cell ${confirmed || ''}">${getResultIcon(confirmed)}</td>
                    <td class="result-cell ${predicted || ''}">${getResultIcon(predicted)}</td>
                </tr>
            `;
        }).join('');

    document.getElementById('modal-player-name').textContent = `${player.name} の対戦予定`;
    document.getElementById('modal-schedule-body').innerHTML = `
        <table class="schedule-table modal-table">
            <thead><tr><th>ブロック</th><th>相手</th><th>日付</th><th>会場</th><th>確定</th><th>予想</th></tr></thead>
            <tbody>${rows}</tbody>
        </table>
    `;
    document.getElementById('schedule-modal').style.display = 'flex';
}

function getBlockTopPlayers(blockId) {
    const rankedPlayers = rankPlayers(blockId);
    return rankedPlayers;
}

function getPlayoffMatch(matchId) {
    const definition = getTournamentDefinition();
    const match = definition.matches.find(item => item.id === matchId);
    if (!match) return null;

    const resolveInput = input => {
        if (input.qualifier) {
            const [blockIndex, rank] = input.qualifier;
            const block = blockDefinitions[blockIndex];
            return block ? getBlockTopPlayers(block.id)?.[rank - 1] || null : null;
        }
        return getPlayoffWinner(input.winner);
    };
    return {
        player1: resolveInput(match.inputs[0]),
        player2: resolveInput(match.inputs[1]),
        fallback1: getTournamentInputLabel(match.inputs[0]),
        fallback2: getTournamentInputLabel(match.inputs[1])
    };
}

function getPlayoffWinner(matchId) {
    const match = getPlayoffMatch(matchId);
    const result = playoffResults[matchId];
    if (!match || !result) return null;
    return result === 'player1' ? match.player1 : match.player2;
}

function togglePlayoffResult(matchId) {
    const match = getPlayoffMatch(matchId);
    if (!match?.player1 || !match?.player2) {
        console.log('[playoff-debug] 勝者切替不可', { matchId, match });
        return;
    }

    playoffResults[matchId] = playoffResults[matchId] === 'player1' ? 'player2' : 'player1';
    clearDependentPlayoffResults(matchId);
    finalResult = getPlayoffWinner('final')?.id || null;
    console.log('[playoff-debug] 勝者切替', {
        matchId,
        result: playoffResults[matchId],
        winner: getPlayoffWinner(matchId)?.name,
        playoffResults
    });
    updateFinalDisplay();
}

function clearDependentPlayoffResults(changedMatchId) {
    const matches = getTournamentDefinition().matches;
    const queue = [changedMatchId];
    while (queue.length) {
        const sourceId = queue.shift();
        matches
            .filter(match => match.inputs.some(input => input.winner === sourceId))
            .forEach(match => {
                playoffResults[match.id] = null;
                queue.push(match.id);
            });
    }
}

function updateFinalDisplay() {
    getTournamentDefinition().matches.forEach(match => {
        updatePlayoffMatchDisplay(match.id, {
            player1Id: `${match.id}-player-1`,
            player2Id: `${match.id}-player-2`,
            winnerId: `${match.id}-winner`,
            buttonId: `${match.id}-result-btn`
        });
    });

    const champion = getPlayoffWinner('final');
    finalResult = champion?.id || null;
    const display = document.getElementById('champion-display');
    if (champion) {
        display.style.display = 'block';
        display.textContent = `優勝予想: ${champion.name}`;
    } else {
        display.style.display = 'none';
        display.textContent = '';
    }
}

function updatePlayoffMatchDisplay(matchId, elements) {
    const match = getPlayoffMatch(matchId);
    const player1Element = document.getElementById(elements.player1Id);
    const player2Element = document.getElementById(elements.player2Id);
    const button = document.getElementById(elements.buttonId);
    const winner = getPlayoffWinner(matchId);

    player1Element.textContent = match?.player1?.name || match?.fallback1 || '-';
    player2Element.textContent = match?.player2?.name || match?.fallback2 || '-';
    player1Element.classList.toggle('selected-winner', !!match?.player1 && playoffResults[matchId] === 'player1');
    player2Element.classList.toggle('selected-winner', !!match?.player2 && playoffResults[matchId] === 'player2');
    button.disabled = !match?.player1 || !match?.player2;

    if (elements.winnerId) {
        document.getElementById(elements.winnerId).textContent = winner ? `勝者: ${winner.name}` : '勝者未選択';
    }
}

function buildExportData(results) {
    return {
        format: 'multi-block-prediction',
        version: '3.0',
        blockCount: blockDefinitions.length,
        tournamentDefinition: getTournamentDefinition(),
        lastUpdate: new Date().toISOString(),
        players: Object.fromEntries(blockDefinitions.map(block => [
            block.id,
            block.players.map(player => ({ id: player.id, name: player.name }))
        ])),
        results,
        playoffResults,
        finalResult
    };
}

function downloadJson(fileName, data) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = fileName;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
}

function downloadPredictions() {
    downloadJson('predicted-results.json', buildExportData(predictedResults));
}

function downloadConfirmed() {
    downloadJson('result.json', {
        ...buildExportData(matchResults),
        confirmed: matchResults,
        totalMatches: Object.keys(matchResults).length
    });
}

function uploadPredictions(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = loadEvent => {
        try {
            const data = JSON.parse(loadEvent.target.result);
            applyTournamentDefinition(data.tournamentDefinition);
            if (data.players) {
                applyImportedPlayers(data.players);
                renderTabs();
                renderBlocks();
                renderTournament();
                bindEvents();
            } else {
                renderTournament();
                bindTournamentEvents();
            }
            predictedResults = normalizeImportedData(data.results || data.confirmed || data);
            playoffResults = normalizePlayoffResults(data.playoffResults || data.tournamentResults);
            finalResult = data.finalResult || null;
            mergeResults();
            refreshAllTables();
            alert('予想データを読み込みました。');
        } catch (error) {
            alert('ファイルの読み込み中にエラーが発生しました。');
            console.error(error);
        } finally {
            event.target.value = '';
        }
    };
    reader.readAsText(file);
}

document.addEventListener('DOMContentLoaded', async () => {
    debugPlayers('DOMContentLoaded 初期Aブロック選手', getBlock('block-a').players);
    await loadConfirmedResults();
    renderHeaderMeta();
    renderTabs();
    renderBlocks();
    renderTournament();
    bindEvents();
    refreshAllTables();
    debugPlayers('初期描画完了', {
        headerNames: [...document.querySelectorAll('#block-a thead th[data-player-id]')].map(header => header.textContent),
        rowNames: [...document.querySelectorAll('#block-a td.player-name[data-player-id]')].map(cell => cell.textContent)
    });
});
