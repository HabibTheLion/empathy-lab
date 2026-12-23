/* Workshop configuration: catalogue facts, clues and requested order stay separate from rendering. */
window.A11Y_VISION2_CONTENT = {
  title: 'The four-color order',
  persona:
    'You are Alex, a travel coordinator who has tritanopia. You are preparing the luggage for a team trip.',
  request:
    'Order one yellow suitcase for the presentation equipment and one blue suitcase for the documents. Assign each suitcase to the correct purpose.',
  products: [
    { id: 'V17', shell: 'Rigid', wheels: 4, color: 'Pink', paint: '#be4277' },
    { id: 'V31', shell: 'Rigid', wheels: 2, color: 'Blue', paint: '#184ca8' },
    { id: 'V42', shell: 'Soft', wheels: 4, color: 'Yellow', paint: '#f7d74a' },
    { id: 'V24', shell: 'Soft', wheels: 2, color: 'Green', paint: '#95d7a0' },
  ],
  collectionClues: [
    'The pink suitcase has a rigid shell.',
    'The yellow suitcase has four wheels.',
    'The blue suitcase has two wheels.',
    'The green suitcase has a soft shell.',
  ],
  supplierMessage:
    'The pink model was listed before the blue model. Reference numbers follow the order in which models were added: V17 came before V24, then V31, then V42. Each of the four colors belongs to exactly one reference.',
  hint: 'Start with two possibilities for the pink suitcase. Try each one, assign the other colors, then check whether pink was listed before blue.',
  tasks: [
    { id: 'equipment', label: 'Presentation equipment', color: 'Yellow' },
    { id: 'documents', label: 'Documents', color: 'Blue' },
  ],
};
window.A11Y_EXPERIENCES.push({
  id: 'vision2',
  label: 'VISION #2',
  topic: 'COLOR BLINDNESS · THE FOUR-COLOR ORDER',
  eyebrow: 'USE CASE',
  icon: 'eye',
  button: 'START USER TEST',
  internal: '#/vision2/test',
});
