const tasks = [];
 
function fmt(n) {
  return n.toLocaleString('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}
 
function addTask() {
  const name  = document.getElementById('taskName').value.trim();
  const hours = parseFloat(document.getElementById('taskHours').value);
  const rate  = parseFloat(document.getElementById('taskRate').value);
 
  if (!name) {
    alert('Informe o nome da tarefa.');
    return;
  }
  if (isNaN(hours) || hours <= 0) {
    alert('Informe um número de horas válido.');
    return;
  }
  if (isNaN(rate) || rate < 0) {
    alert('Informe um custo por hora válido.');
    return;
  }
 
  tasks.push({ name, hours, rate, total: hours * rate });
 
  document.getElementById('taskName').value  = '';
  document.getElementById('taskHours').value = '';
  document.getElementById('taskRate').value  = '';
 
  renderTable();
  updateSummary();
}
 
function removeTask(idx) {
  tasks.splice(idx, 1);
  renderTable();
  updateSummary();
}
 
function renderTable() {
  const tbody = document.getElementById('taskBody');
  tbody.innerHTML = '';
 
  if (tasks.length === 0) {
    tbody.innerHTML =
      '<tr><td colspan="5" class="empty-msg">Nenhuma tarefa adicionada ainda.</td></tr>';
    return;
  }
 
  tasks.forEach((t, i) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${t.name}</td>
      <td>${t.hours.toLocaleString('pt-BR')}</td>
      <td>R$ ${fmt(t.rate)}</td>
      <td>R$ ${fmt(t.total)}</td>
      <td><button class="btn-del" onclick="removeTask(${i})">Excluir</button></td>
    `;
    tbody.appendChild(tr);
  });
}
 
function updateSummary() {
  const totalHours = tasks.reduce((s, t) => s + t.hours, 0);
  const gross      = tasks.reduce((s, t) => s + t.total, 0);
  const avgRate    = totalHours > 0 ? gross / totalHours : 0;
  const count      = tasks.length;
 
  const discount = parseFloat(document.getElementById('discount').value) || 0;
  const urgency  = parseInt(document.querySelector('input[name="urgency"]:checked').value);
 
  const afterDiscount = gross * (1 - discount / 100);
  const final         = afterDiscount * (1 + urgency / 100);
 
  document.getElementById('sumHours').textContent =
    totalHours.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' h';
  document.getElementById('sumAvg').textContent   = 'R$ ' + fmt(avgRate);
  document.getElementById('sumGross').textContent = 'R$ ' + fmt(gross);
  document.getElementById('sumCount').textContent = count;
  document.getElementById('sumFinal').textContent = 'R$ ' + fmt(final);
 
  let badge = '';
  if (discount > 0 && urgency > 0)
    badge = `Desconto ${discount}% aplicado · Urgência +${urgency}%`;
  else if (discount > 0)
    badge = `Desconto de ${discount}% aplicado`;
  else if (urgency > 0)
    badge = `Acréscimo de urgência: +${urgency}%`;
 
  document.getElementById('sumBadge').textContent = badge;
}