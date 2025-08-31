
let itens = [];

function addItem() {
  const produto = prompt('Nome do produto/serviço:');
  const quantidade = parseFloat(prompt('Quantidade:'));
  const valor = parseFloat(prompt('Valor unitário:'));
  if (!produto || isNaN(quantidade) || isNaN(valor)) return alert('Dados inválidos!');
  itens.push({produto, quantidade, valor, subtotal: quantidade * valor});
  renderTable();
}

function renderTable() {
  const tbody = document.getElementById('itensTable');
  tbody.innerHTML = '';
  let total = 0;
  itens.forEach((item, i) => {
    total += item.subtotal;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td class="border p-2">${item.produto}</td>
      <td class="border p-2">${item.quantidade}</td>
      <td class="border p-2">${item.valor.toFixed(2)}</td>
      <td class="border p-2">${item.subtotal.toFixed(2)}</td>
    `;
    tbody.appendChild(tr);
  });
  document.getElementById('total').innerText = total.toFixed(2);
}

function gerarPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  const cliente = document.getElementById('cliente').value;
  const data = document.getElementById('data').value;
  const descricao = document.getElementById('descricao').value;
  if (!cliente || !data || itens.length === 0) return alert('Preencha os dados e adicione pelo menos um item!');

  doc.setFontSize(18);
  doc.text('Orçamento - Inovatech Gráfica Rápida', 20, 20);
  doc.setFontSize(12);
  doc.text(`Cliente: ${cliente}`, 20, 30);
  doc.text(`Data: ${data}`, 150, 30);
  doc.text('Itens:', 20, 40);
  let y = 50;
  let total = 0;
  itens.forEach(item => {
    doc.text(`${item.produto} | Qtd: ${item.quantidade} | Valor: R$${item.valor.toFixed(2)} | Subtotal: R$${item.subtotal.toFixed(2)}`, 20, y);
    y += 10;
    total += item.subtotal;
  });
  doc.text(`Total: R$ ${total.toFixed(2)}`, 20, y + 10);
  if (descricao) doc.text(`Observações: ${descricao}`, 20, y + 20);
  doc.save(`Orcamento-${cliente}.pdf`);
}
