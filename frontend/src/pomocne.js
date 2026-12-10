export const statusiNekretnine = {
  dostupna: 'Dostupna',
  prodata: 'Prodata'
};

export function formatirajCenu(cena) {
  return cena.toLocaleString('sr-RS') + ' €';
}
