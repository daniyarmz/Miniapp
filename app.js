let balance = 12500000;

function showPage(page) {
  const content = document.getElementById('content');
  content.innerHTML = '';

  if(page === 'home'){
    content.innerHTML = `
      <div class="card">
        <h3>Быстрое действие</h3>
        <button class="btn" onclick="addIncome()">Добавить доход ➕</button>
        <button class="btn red" onclick="addExpense()">Добавить расход ❌</button>
      </div>
      <div class="card">
        <h3>Последние операции</h3>
        <ul id="history"></ul>
      </div>`;
    renderHistory();
  }

  if(page === 'stats'){
    content.innerHTML = `
      <div class="card">
        <h3>📊 Расходы по категориям</h3>
        <canvas id="pieChart"></canvas>
      </div>
      <div class="card">
        <h3>📈 Доходы/расходы по месяцам</h3>
        <canvas id="lineChart"></canvas>
      </div>`;
    drawCharts();
  }

  if(page === 'goals'){
    content.innerHTML = `
      <div class="card">
        <h3>🎯 Цель</h3>
        <p>Накопить 50 000 000 сум</p>
        <div class="progress"><div class="progress-fill" id="progress"></div></div>
      </div>`;
    setTimeout(()=> { document.getElementById("progress").style.width = "25%"; }, 200);
  }

  if(page === 'budget'){
    content.innerHTML = `
      <div class="card">
        <h3>💵 Месячный бюджет</h3>
        <p>Лимит: 10 000 000 сум</p>
        <div class="progress"><div class="progress-fill" style="width:70%"></div></div>
      </div>`;
  }

  if(page === 'settings'){
    content.innerHTML = `
      <div class="card">
        <h3>⚙️ Настройки</h3>
        <p>Валюта: <b>UZS</b></p>
        <p>Тема: светлая 🌞</p>
        <button class="btn">Экспорт в Excel 📂</button>
      </div>`;
  }

  document.querySelectorAll('nav button').forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
}

// ===== История операций =====
let history = [
  { type:"Расход", amount:50000, category:"Еда"},
  { type:"Доход", amount:200000, category:"Фриланс"},
];

function renderHistory(){
  const list = document.getElementById('history');
  if(!list) return;
  list.innerHTML = history.map(h => 
    `<li>${h.type}: <b>${h.amount}</b> (${h.category})</li>`
  ).join("");
}

function addIncome(){
  balance += 100000;
  history.unshift({type:"Доход", amount:100000, category:"Прочее"});
  document.getElementById("balance").innerText = balance + " сум";
  renderHistory();
}

function addExpense(){
  balance -= 50000;
  history.unshift({type:"Расход", amount:50000, category:"Еда"});
  document.getElementById("balance").innerText = balance + " сум";
  renderHistory();
}

// ===== Графики =====
function drawCharts(){
  new Chart(document.getElementById('pieChart'), {
    type: 'doughnut',
    data: {
      labels: ['Еда','Транспорт','Развлечения'],
      datasets: [{ data: [40,25,35], backgroundColor: ['#2270E2','#59C3F9','#f77062'] }]
    }
  });

  new Chart(document.getElementById('lineChart'), {
    type: 'line',
    data: {
      labels: ['Янв','Фев','Мар','Апр'],
      datasets: [
        { label:'Доход', data:[200,250,300,280], borderColor:'#2270E2', fill:false },
        { label:'Расход', data:[150,180,200,170], borderColor:'#f77062', fill:false }
      ]
    }
  });
}

// При загрузке открываем домашнюю
showPage('home');
