// Preise in Euro. null = noch nicht festgelegt, die Seite zeigt dann "[PREIS] €".
// Beispiel: paket: 19  oder  paket: 19.9
window.SHOP = {
  paket: null,
  bumps: [
    { id: 'bump1', preis: null, titel: 'Rätsel-Baustelle', text: '48 Rätsel rund um Kran und Bagger, in 3 Stufen und mit allen Lösungen. 56 Seiten.' },
    { id: 'bump2', preis: null, titel: 'Die Papp-Stadt', text: '18 Gebäude zum Ausschneiden und Falten, dazu Straßen, Schilder, Figuren und Bäume. 47 Seiten.' },
    { id: 'bump3', preis: null, titel: 'Brettspiele-Werkstatt', text: '14 Spiele zum Ausdrucken mit Spielplänen, Karten, Figuren und Würfel. 40 Seiten.' },
    { id: 'bump4', preis: null, titel: 'Kugelbahn-Werkstatt', text: '12 Murmelbahnen aus Pappe, vom Zickzack bis zur Mega-Bahn, mit Schablonen. 47 Seiten.' },
    { id: 'bump5', preis: null, titel: 'Draußen-Abenteuer', text: '12 Projekte für Garten, Park und Balkon: Insektenhotel, Flugdrachen, Sonnenofen. 52 Seiten.' }
  ],
  upsells: [
    {
      id: 'upsell1', preis: 24, preisDown: 13, farbe: '#0E9488', titel: 'Robotik-Werkstatt',
      headline: 'Und jetzt mit echtem Motor: die Robotik-Werkstatt',
      text: '14 Roboter aus Pappe, die von allein zittern, kritzeln, fegen und fahren. Mit einem Schaltplan, den Kinder lesen können.',
      punkte: ['14 Roboter mit Motor, zum Beispiel Kritzel-Bot und Sumo-Bots', 'Schablonen in Originalgröße', 'Läuft nur mit AA-Batterien', '60 Seiten als PDF']
    },
    {
      id: 'upsell2', preis: 17, preisDown: 9, farbe: '#F5B400', titel: 'Experimente-Labor',
      headline: 'Für Regentage: das Experimente-Labor',
      text: '24 Experimente mit Dingen aus der Küche. Zu jedem Versuch gibt es ein Forscherblatt zum Ausfüllen.',
      punkte: ['Vulkan aus Pappe, Lavalampe ohne Strom, tanzende Rosinen', 'Ab 5 Jahren', 'Mit Quiz und Forscher-Urkunde', '62 Seiten als PDF']
    },
    {
      id: 'upsell3', preis: 15, preisDown: 8, farbe: '#D64533', titel: 'Verkleiden & Theater',
      headline: 'Vorhang auf: Verkleiden & Theater',
      text: '14 Kostüme und Bühnen aus Pappe, dazu 3 fertige Theaterstücke zum Nachspielen.',
      punkte: ['Ritterhelm, Drachenkopf, Düsenrucksack, Puppentheater', 'Schablonen und Skizzen', 'Plakat und Eintrittskarten zum Ausdrucken', '60 Seiten als PDF']
    }
  ]
};
