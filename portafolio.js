document.querySelector('#copy-brief').addEventListener('click', async () => {
  const brief = document.querySelector('#brief-text');
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText(brief.value);
    status.textContent = 'Consulta copiada.';
  } catch {
    brief.focus();
    brief.select();
    status.textContent = 'El texto quedó seleccionado para que lo copies.';
  }
});
const consultation = document.querySelector('#brief-text');
const whatsapp = document.querySelector('#send-whatsapp');
const mail = document.querySelector('#send-email');
const whatsappBase = whatsapp.href;
const mailBase = mail.href;
function updateContactLinks() {
  const message = encodeURIComponent(consultation.value.trim());
  whatsapp.href = message ? whatsappBase + '?text=' + message : whatsappBase;
  mail.href = mailBase + '&body=' + message;
}
consultation.addEventListener('input', updateContactLinks);
updateContactLinks();

let previousServiceIntro = '';
document.querySelectorAll('.offer-contact').forEach(link => {
  link.addEventListener('click', () => {
    const intro = 'Hola, Stiven. Me interesa este servicio: ' + link.dataset.service + '.\n';
    const details = 'Mi negocio o proyecto es [nombre]. Quiero lograr [resultado] para [fecha].';
    let current = consultation.value;
    if (previousServiceIntro && current.startsWith(previousServiceIntro)) {
      current = current.slice(previousServiceIntro.length);
    }
    consultation.value = intro + (current === consultation.defaultValue ? details : current.trim() || details);
    previousServiceIntro = intro;
    updateContactLinks();
  });
});

const groups = [
  { id: 'infantil', label: 'Infantil · 8 a 11 años', time: 'Mar. 4:00 p. m.', capacity: 4 },
  { id: 'juvenil', label: 'Juvenil · 12 a 16 años', time: 'Jue. 5:00 p. m.', capacity: 5 },
  { id: 'adultos', label: 'Adultos · 18+', time: 'Sáb. 8:00 a. m.', capacity: 3 }
];
const sampleRoster = [
  { person: 'Andrea M.', group: 'infantil' },
  { person: 'Mateo R.', group: 'juvenil' },
  { person: 'Isabel C.', group: 'juvenil' },
  { person: 'Samuel T.', group: 'adultos' }
];
const atlasForm = document.querySelector('#demo-form');
const atlasOptions = atlasForm.elements.group;
const atlasFilter = document.querySelector('#atlas-filter');
const atlasList = document.querySelector('#demo-list');
const atlasExport = document.querySelector('#atlas-export');
const atlasStatus = document.querySelector('#demo-status');
let roster = [...sampleRoster];
atlasFilter.add(new Option('Todas las categorías', ''));
groups.forEach(group => atlasFilter.add(new Option(group.label, group.id)));
function matchingRoster() {
  return roster.filter(item => !atlasFilter.value || item.group === atlasFilter.value);
}
function renderRoster() {
  const previousGroup = atlasOptions.value;
  atlasOptions.replaceChildren();
  groups.forEach(group => {
    const spots = group.capacity - roster.filter(item => item.group === group.id).length;
    const option = new Option(group.label + ' · ' + group.time + ' · ' + spots + ' libres', group.id);
    option.disabled = spots === 0;
    atlasOptions.add(option);
  });
  const available = [...atlasOptions.options].filter(option => !option.disabled);
  atlasOptions.value = (available.find(option => option.value === previousGroup) ?? available[0])?.value ?? '';
  const filtered = matchingRoster();
  const rows = filtered.map(item => {
    const row = document.createElement('li');
    const name = document.createElement('strong');
    name.textContent = item.person;
    const group = document.createElement('span');
    group.textContent = groups.find(entry => entry.id === item.group).label;
    row.append(name, group);
    return row;
  });
  if (!rows.length) {
    const empty = document.createElement('li');
    empty.textContent = 'Este grupo todavía no tiene participantes.';
    rows.push(empty);
  }
  atlasList.replaceChildren(...rows);
  atlasExport.disabled = !filtered.length;
  atlasForm.querySelector('[type=submit]').disabled = !atlasOptions.value;
}
renderRoster();
atlasFilter.addEventListener('change', renderRoster);
atlasForm.addEventListener('submit', event => {
  event.preventDefault();
  const person = atlasForm.elements.person.value.trim();
  const groupId = atlasOptions.value;
  const group = groups.find(item => item.id === groupId);
  if (!person || !group) {
    atlasStatus.textContent = 'Escribe un nombre ficticio y selecciona un grupo.';
    return;
  }
  if (roster.filter(item => item.group === groupId).length >= group.capacity) {
    atlasStatus.textContent = 'Ese grupo está lleno. Prueba otro horario.';
    return;
  }
  roster.push({ person, group: groupId });
  atlasFilter.value = '';
  renderRoster();
  atlasForm.elements.person.value = '';
  atlasStatus.textContent = 'La inscripción quedó en el registro.';
});
document.querySelector('#reset-demo').addEventListener('click', () => {
  roster = [...sampleRoster];
  atlasFilter.value = '';
  atlasForm.reset();
  renderRoster();
  atlasStatus.textContent = 'Registro de prueba restaurado.';
});
function csvValue(value) {
  const safe = /^[\s]*[=+\-@]/.test(value) ? "'" + value : value;
  return '"' + safe.replaceAll('"', '""') + '"';
}
atlasExport.addEventListener('click', () => {
  const values = matchingRoster().map(item => [item.person, groups.find(group => group.id === item.group).label]);
  const csv = [['Nombre ficticio', 'Categoría'], ...values].map(row => row.map(csvValue).join(';')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Academia_Atlas_Registro_Demo.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});

const campaignPiece = document.querySelector('#campaign-piece');
const campaignDownload = document.querySelector('#campaign-download');
const campaignNote = document.querySelector('#campaign-note');
document.querySelectorAll('input[name=campaign-format]').forEach(option => {
  option.addEventListener('change', () => {
    campaignPiece.src = option.dataset.src;
    campaignPiece.width = Number(option.dataset.width);
    campaignPiece.height = Number(option.dataset.height);
    campaignPiece.alt = option.dataset.alt;
    campaignDownload.href = option.dataset.src;
    campaignDownload.download = option.dataset.filename;
    campaignNote.textContent = option.dataset.note;
  });
});

const ticketSamples = [
  { id:'NX-104', title:'Proyector sin señal', site:'Sede Norte', owner:'Soporte técnico', priority:'Alta', state:0, desc:'El aula necesita revisar la conexión del proyector antes de la siguiente presentación.' },
  { id:'NX-105', title:'Acceso al inventario', site:'Sede Centro', owner:'Operaciones', priority:'Media', state:1, desc:'El equipo de operaciones necesita consultar el registro de entradas y préstamos.' },
  { id:'NX-106', title:'Ajuste de horario', site:'Sede Norte', owner:'Coordinación', priority:'Normal', state:2, desc:'Se corrigió la franja que aparecía en el calendario del equipo.' },
  { id:'NX-107', title:'Actualizar directorio', site:'Sede Sur', owner:'Administración', priority:'Normal', state:0, desc:'Actualizar los contactos internos que figuran en la guía de bienvenida.' },
  { id:'NX-108', title:'Equipo sin conexión', site:'Sede Centro', owner:'Soporte técnico', priority:'Alta', state:1, desc:'Verificar la conexión de un equipo utilizado para registrar solicitudes.' }
];
const ticketStates = ['Recibida', 'En curso', 'Resuelta'];
const nextLabels = ['Iniciar atención', 'Marcar resuelta', 'Caso cerrado'];
const ticketQuery = document.querySelector('#nexo-query');
const ticketFilter = document.querySelector('#nexo-filter');
const ticketList = document.querySelector('#nexo-list');
const ticketNext = document.querySelector('#nexo-next');
const ticketStatus = document.querySelector('#nexo-status');
const counters = ['nexo-new','nexo-active','nexo-done'].map(id => document.getElementById(id));
let tickets = [];
let activeTicket = null;
function showTicket(item) {
  document.querySelector('#nexo-reference').textContent = item ? item.id + ' · Prioridad ' + item.priority : '';
  document.querySelector('#nexo-title').textContent = item?.title ?? 'Sin coincidencias';
  document.querySelector('#nexo-meta').textContent = item ? [item.site, item.owner, ticketStates[item.state]].join(' · ') : '';
  document.querySelector('#nexo-description').textContent = item?.desc ?? 'Cambia la búsqueda o el filtro para ver otros casos.';
  ticketNext.textContent = item ? nextLabels[item.state] : '';
  ticketNext.hidden = !item;
  ticketNext.disabled = !item || item.state === 2;
  document.querySelector('#nexo-history').replaceChildren(...(item?.history ?? []).map(entry => {
    const row = document.createElement('li');
    row.textContent = entry;
    return row;
  }));
}
function renderTickets() {
  const query = ticketQuery.value.trim().toLocaleLowerCase('es');
  const filter = ticketFilter.value;
  const matches = tickets.filter(item =>
    (filter === '' || item.state === Number(filter)) &&
    [item.id, item.title, item.site].join(' ').toLocaleLowerCase('es').includes(query)
  );
  const selected = matches.find(item => item.id === activeTicket) ?? matches[0];
  activeTicket = selected?.id ?? null;
  ticketList.replaceChildren(...matches.map(item => {
    const row = document.createElement('li');
    const button = document.createElement('button');
    const title = document.createElement('strong');
    const meta = document.createElement('span');
    button.type = 'button';
    button.dataset.ticket = item.id;
    button.setAttribute('aria-pressed', String(item.id === activeTicket));
    title.textContent = item.title;
    meta.textContent = [item.id, item.site, ticketStates[item.state]].join(' · ');
    button.append(title, meta);
    row.append(button);
    return row;
  }));
  counters.forEach((counter, index) => { counter.textContent = tickets.filter(item => item.state === index).length; });
  showTicket(selected);
}
function resetTickets() {
  tickets = ticketSamples.map(item => ({ ...item, history: ticketStates.slice(0, item.state + 1) }));
  activeTicket = null;
  ticketFilter.value = '';
  ticketQuery.value = '';
  renderTickets();
}
resetTickets();
ticketQuery.addEventListener('input', renderTickets);
ticketFilter.addEventListener('change', renderTickets);
ticketList.addEventListener('click', event => {
  const button = event.target.closest('button[data-ticket]');
  if (!button) return;
  activeTicket = button.dataset.ticket;
  ticketStatus.textContent = '';
  renderTickets();
  ticketList.querySelector('[aria-pressed=true]')?.focus();
});
ticketNext.addEventListener('click', () => {
  const item = tickets.find(entry => entry.id === activeTicket);
  if (!item || item.state >= 2) return;
  item.state++;
  item.history.push(ticketStates[item.state]);
  renderTickets();
  ticketStatus.textContent = item.id + ' · Estado: ' + ticketStates[item.state] + '.';
  if (ticketNext.disabled || ticketNext.hidden) ticketQuery.focus();
});
document.querySelector('#reset-nexo').addEventListener('click', () => {
  resetTickets();
  ticketStatus.textContent = 'Casos de ejemplo restaurados.';
});
