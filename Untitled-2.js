document.getElementById("labelPeriodeStats").textContent =
        vuePeriode === "TOUS" ? "Tous les mois" : formatMoisFr(moisActif);

      const filtres = baux.filter(b => {
        if (vuePeriode === "MOIS" && b.mois !== moisActif) return false;
        if (filtreStatut !== "ALL" && b.statut !== filtreStatut) return false;
        if (recherche) {
          const hay = `${b.bien} ${b.locataire} ${b.mois}`.toLowerCase();
          if (!hay.includes(recherche)) return false;
        }
        return true;
      });

      let totalLoyers = 0, totalPayes = 0, totalAttente = 0;
      let totalElec = 0, totalElecLoc = 0, totalElecProp = 0;
      let totalEau = 0, totalEauLoc = 0, totalEauProp = 0;
      let totalPoubelle = 0, totalLocataires = 0;

      filtres.forEach(b => {
        const c = calculerLigne(b);
        totalLoyers += c.loyer;
        if (b.statut === "Payé") totalPayes += c.loyer;
        else totalAttente += c.loyer;
        totalElec += c.elec; totalElecLoc += c.elecLoc; totalElecProp += c.elecProp;
        totalEau += c.eau; totalEauLoc += c.eauLoc; totalEauProp += c.eauProp;
        totalPoubelle += c.poubelle; totalLocataires += c.totalLocataire;
      });

      const soldeNet = totalPayes - (totalElecProp + totalEauProp);
      document.getElementById("totalLoyers").textContent = `${totalLoyers.toFixed(2)} €`;
      document.getElementById("totalPayes").textContent = `${totalPayes.toFixed(2)} €`;
      document.getElementById("totalAttente").textContent = `${totalAttente.toFixed(2)} €`;
      document.getElementById("totalElec").textContent = `${totalElec.toFixed(2)} €`;
      document.getElementById("totalElecLoc").textContent = `${totalElecLoc.toFixed(2)} €`;
      document.getElementById("totalElecProp").textContent = `${totalElecProp.toFixed(2)} €`;
      document.getElementById("totalEau").textContent = `${totalEau.toFixed(2)} €`;
      document.getElementById("totalEauLoc").textContent = `${totalEauLoc.toFixed(2)} €`;
      document.getElementById("totalEauProp").textContent = `${totalEauProp.toFixed(2)} €`;
      document.getElementById("totalPoubelle").textContent = `${totalPoubelle.toFixed(2)} €`;
      document.getElementById("totalLocataires").textContent = `${totalLocataires.toFixed(2)} €`;
      document.getElementById("soldeNet").textContent = `${soldeNet.toFixed(2)} €`;

      const tbody = document.getElementById("listeBaux");
      if (filtres.length === 0) {
        tbody.innerHTML = `<tr><td colspan="10" class="empty-msg">Aucune ligne pour cette sélection.</td></tr>`;
        return;
      }

      tbody.innerHTML = filtres.map(b => {
        const c = calculerLigne(b);
        const badgeClass = b.statut === "Payé" ? "badge-paye" : "badge-attente";
        return `
          <tr data-id="${b.id}">
            <td><span class="badge-mois">${escapeHtml(formatMoisFr(b.mois))}</span><span class="sub">Éch. ${escapeHtml(formatDateFr(b.date))}</span></td>
            <td><strong>${escapeHtml(b.bien)}</strong></td>
            <td>${escapeHtml(b.locataire)}</td>
            <td><strong>${c.loyer.toFixed(2)} €</strong></td>
            <td>${c.elec.toFixed(2)} € <span class="sub">Loc (${c.partElec}%) : ${c.elecLoc.toFixed(2)} €</span></td>
            <td>${c.eau.toFixed(2)} € <span class="sub">Loc (${c.partEau}%) : ${c.eauLoc.toFixed(2)} €</span></td>
            <td>${c.poubelle.toFixed(2)} €</td>
            <td><strong>${c.totalLocataire.toFixed(2)} €</strong></td>
            <td><span class="${badgeClass}" data-action="toggle-statut" data-id="${b.id}">${escapeHtml(b.statut)}</span></td>
            <td>
              <div class="actions">
                <button type="button" class="btn-edit" data-action="edit" data-id="${b.id}">✏️</button>
                <button type="button" class="btn-quittance" data-action="quittance" data-id="${b.id}">📄 Quittance</button>
                <button type="button" class="btn-delete" data-action="delete" data-id="${b.id}">🗑️</button>
              </div>
            </td>
          </tr>
        `;
      }).join("");
    }