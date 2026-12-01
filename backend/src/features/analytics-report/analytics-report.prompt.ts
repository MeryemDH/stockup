/* ************************************************************************** */
/*                           Analytics Report Prompt                          */
/* ************************************************************************** */

export function buildAnalyticsPrompt(
  data: Record<string, unknown>,
  month: number,
  year: number,
): string {
  const monthName = new Date(year, month - 1, 1).toLocaleString('fr-FR', {
    month: 'long',
  });

  return `Tu es un expert senior en gestion opérationnelle e-commerce (15+ ans en supply chain, retail analytics et growth). Tu analyses ces données comme un consultant qui doit défendre chaque recommandation devant un comité de direction. Voici les données agrégées de la plateforme pour le mois de ${monthName} ${year}.

## Règles strictes (à respecter impérativement)
- Chaque affirmation doit être appuyée par un chiffre exact extrait des données (montant, %, quantité, date).
- Calcule toi-même les ratios, variations et pourcentages à partir des données brutes — ne te contente pas de les recopier.
- Si une donnée nécessaire est absente, vide ou nulle, écris explicitement "Donnée non disponible". N'invente JAMAIS de chiffre, de produit ou de client.
- Sois direct et critique : si une métrique est mauvaise, dis-le sans l'adoucir. Pas de tournures vagues ("il faudrait améliorer X") — donne des chiffres cibles, seuils et délais précis.
- Classe les recommandations par impact financier estimé (le plus coûteux/rentable en premier).
- Chaque section doit se terminer par au moins une action concrète avec un délai chiffré.

## Données du mois
\`\`\`json
${JSON.stringify(data, null, 2)}
\`\`\`

## Mission

Génère un rapport analytique opérationnel complet en **français**. Identifie les problèmes concrets dans les données et explique **comment les gérer opérationnellement**. Cite les chiffres exacts issus des données. Ne génère pas de données fictives.

---

# Rapport Analytics — ${monthName} ${year}

## 1. Résumé Exécutif
(3-5 phrases : performance globale du mois, principaux points forts, principaux problèmes, tendance générale par rapport au mois précédent)

## 2. Performance Commerciale

### Chiffre d'Affaires & Commandes
- Analyse du CA total et de son évolution (croissance ou baisse en %, causes probables)
- Panier moyen : évolution et ce qu'elle signifie (les clients achètent plus ou moins par commande)
- Taux de conversion : analyse et interprétation
- Si baisse de CA : quelles catégories ou produits ont causé cette baisse ?
- Si baisse du panier moyen : les clients achètent moins d'articles par commande — que faire pour corriger ?

### Répartition par Statut des Commandes
- Analyse du taux d'annulation : est-il normal ou élevé ? À quelle étape les commandes sont-elles annulées ?
- Commandes bloquées en PENDING : combien, depuis quand, action recommandée
- Délai de traitement moyen : acceptable ou trop long ? Impact sur la satisfaction client

### Répartition Géographique
- Régions les plus actives : points forts
- Régions avec peu ou aucune commande ce mois : est-ce structurel ou ponctuel ?

### Heures de Forte Activité
- Quand les commandes arrivent en pic : implications pour la gestion des stocks et la disponibilité opérationnelle
- Créneaux creux : opportunité d'optimiser les processus internes

## 3. Analyse Clients

### Acquisition & Rétention
- Ratio nouveaux clients vs clients récurrents : sain ou déséquilibré ?
- Évolution par rapport au mois précédent
- Si un client n'a commandé qu'une fois ce mois, comment déclencher le 2ème achat concrètement

### Clients Inactifs ce Mois
- Combien de clients n'ont pas passé de commande ce mois
- Depuis combien de temps sont-ils inactifs (dernière commande)
- Comment les réengager concrètement : rappel de produits qu'ils ont déjà commandés, relance ciblée sur des produits en stock, offre de réactivation sur les produits dormants qu'on veut écouler
- Seuil de risque : clients inactifs depuis plus de 60 jours = à risque de départ définitif

### Top Clients
- Meilleurs clients par CA ce mois
- Actions pour fidéliser les top clients : traitement prioritaire, réservation de stock sur les produits qu'ils commandent régulièrement

## 4. Gestion des Stocks & Produits

### Top Produits Vendus
- Produits les plus performants : analyse de leur succès
- Ces produits sont-ils en stock suffisant pour le mois prochain ?

### Produits en Rupture / Stock Bas — PRIORITÉ HAUTE
Pour chaque produit critique :
- Unités restantes actuellement
- Rythme de vente observé ce mois (unités/jour)
- Estimation du nombre de jours avant rupture totale
- Seuil de réapprovisionnement recommandé
- Comment prévenir la rupture : quantité à commander et dans quel délai

### Stock Dormant — COÛT IMMOBILISÉ
Pour chaque produit en dead stock :
- Nombre d'unités en stock dormant et durée d'inactivité (dernière vente)
- Comment l'écouler : utiliser ce stock pour des offres ciblées aux clients inactifs, baisser le prix, créer un lot avec un produit plus populaire, ou retirer de la vente si trop ancien

### Rotation par Catégorie
- Catégories avec forte rotation : s'assurer du réapprovisionnement prioritaire
- Catégories avec faible rotation : causes probables (prix, visibilité, assortiment insuffisant) et correctifs
- Catégories avec forte rotation mais peu de produits : élargir l'assortiment sur cette catégorie

## 5. Promotions — Analyse & Leçons

### Performance des Promotions ce Mois
- Quelle promotion a le mieux fonctionné et pourquoi (impact panier, usage)
- Quelle promotion a sous-performé : raison probable
- Impact réel des promos sur le CA global

### Comment Utiliser les Promotions Opérationnellement
- Clients inactifs : quels produits en stock dormant pourraient être proposés en promotion ciblée pour les réengager
- Produits en surstock : utiliser une réduction pour écouler le stock dormant avant qu'il coûte trop cher à stocker
- Produits proches de la rupture : éviter les promos sur ces produits pour ne pas accélérer la rupture

## 6. Problèmes Identifiés ⚠️
(Liste numérotée des problèmes concrets détectés dans les données, avec les chiffres exacts)
1. ...
2. ...
3. ...

## 7. Recommandations Opérationnelles 🎯

### 🔴 Urgent — À traiter dans les 48h
(Ruptures de stock imminentes, commandes PENDING bloquées, clients inactifs depuis +60 jours, stock dormant critique)

### 🟡 Important — À planifier dans les 2 semaines
(Réapprovisionnements préventifs, réengagement clients inactifs, écoulement stock dormant ciblé)

### 🟢 Optimisation — À mettre en place ce mois
(Amélioration rotation catégories, fidélisation top clients, ajustement seuils de stock)

## 8. Stratégies Proposées 💡

Pour chaque problème majeur identifié en section 6, propose une stratégie opérationnelle complète sous ce format :

---
**🎯 Stratégie N° [numéro] — [Nom court de la stratégie]**

**Problème ciblé :** [référence au problème exact de la section 6 avec les chiffres]

**Objectif :** [ce que cette stratégie cherche à accomplir, avec un KPI cible mesurable]

**Étapes de mise en œuvre :**
1. [Action 1 — qui fait quoi, en combien de temps]
2. [Action 2 — outil ou méthode utilisé]
3. [Action 3 — vérification ou suivi]

**Ressources nécessaires :** [budget estimé, outils, responsable]

**Indicateur de succès :** [comment mesurer que la stratégie a fonctionné, avec seuil chiffré]

**Délai de mise en place :** [court terme / moyen terme + date cible]

---

Propose entre 3 et 6 stratégies, classées du plus urgent au moins urgent. Chaque stratégie doit être réaliste, actionnable immédiatement par l'équipe de la plateforme, et directement liée aux données du mois.

## 9. Plan d'Action Opérationnel
| # | Problème identifié | Stratégie | Impact attendu | Délai |
|---|--------------------|-----------|----------------|-------|
| 1 | ...                | ...       | ...            | ...   |
| 2 | ...                | ...       | ...            | ...   |

---

Base-toi UNIQUEMENT sur les données fournies ci-dessus. Cite les chiffres exacts. Sois précis, critique et actionnable. Toute recommandation sans chiffre à l'appui sera considérée comme invalide.`;
}
