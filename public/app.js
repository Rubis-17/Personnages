async function chargerPersonnages() {
    const response = await fetch('/characters');
    const personnages = await response.json();
  
    const ul = document.getElementById('liste-personnages');
    ul.innerHTML = '';
  
    personnages.forEach(p => {
      const li = document.createElement('li');
  
      const infoDiv = document.createElement('div');
      infoDiv.className = 'info';
      infoDiv.textContent = `ID: ${p.id}, Nom: ${p.nom}, Classe: ${p.classe}`;
  
      const deleteBtn = document.createElement('button');
      deleteBtn.textContent = 'Supprimer';
      deleteBtn.className = 'delete-btn';
      deleteBtn.onclick = async () => {
        if (confirm(`Supprimer ${p.nom} ?`)) {
          const res = await fetch(`/characters/${p.id}`, {
            method: 'DELETE'
          });
  
          if (res.status === 204) {
            chargerPersonnages();
          } else {
            alert("Erreur lors de la suppression !");
          }
        }
      };
  
      li.appendChild(infoDiv);
      li.appendChild(deleteBtn);
      ul.appendChild(li);
    });
  }
  
  document.getElementById('form-ajout').addEventListener('submit', async function (e) {
    e.preventDefault();
  
    const nom = document.getElementById('nom').value;
    const classe = document.getElementById('classe').value;
  
    const response = await fetch('/characters', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nom, classe })
    });
  
    if (response.ok) {
      document.getElementById('form-ajout').reset();
      chargerPersonnages();
    } else {
      alert("Erreur lors de l'ajout !");
    }
  });
  
  window.onload = chargerPersonnages;
  

