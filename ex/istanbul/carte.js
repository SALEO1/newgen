// Plats et prix de l'exemple Snack Istanbul, arabe et francais : lus par le menu du telephone (index.html) et le menu papier.
// Exemple : a remplacer par le vrai menu du snack.  [photo, nom, description, prix, taille, nom fr, description fr]
const CARTE=[
 {id:'donir',nom:'الدونر',mot:'مقطع من السيخ',fr:'Doner',motfr:'Coupé à la broche',plats:[
  ['iskender','إسكندر','لحم الدونر، صوص مطيشة وياغورت',65,'g','Iskender','Viande doner, sauce tomate, yaourt'],
  ['donir-djaj','ساندويتش دونر دجاج','خس، مطيشة وصوص',30,'p','Sandwich doner poulet','Salade, tomate, sauce'],
  ['dorom','دورم لحم','لحم الدونر فخبز رقيق',40,'p','Dürüm viande','Viande doner, galette fine']]},
 {id:'chawarma',nom:'الشاورما',mot:'ملفوفة ومحمّرة',fr:'Chawarma',motfr:'Roulé et grillé',plats:[
  ['chawarma-djaj','شاورما دجاج','دجاج، كرنب وصوص بيضا',28,'g','Chawarma poulet','Poulet, chou, sauce blanche'],
  ['chawarma-frit','شاورما بالفريت','مقطعة، مع الصوص والفريت',42,'p','Chawarma frites','En morceaux, sauce et frites'],
  ['chawarma-l7em','شاورما لحم','لحم، فلفل وصوص حارة',38,'p','Chawarma viande','Viande, poivron, sauce piquante']]},
 {id:'tacos',nom:'التاكوس',mot:'مطبوع سخون، مع الفريت',fr:'Tacos',motfr:'Grillés, avec des frites',plats:[
  ['tacos-l7em','تاكوس لحم وشيدر','لحم، شيدر وخس',45,'g','Tacos viande cheddar','Viande, cheddar, salade'],
  ['tacos-djaj','تاكوس دجاج','دجاج وصوص ديال الدار',35,'p','Tacos poulet','Poulet, sauce maison'],
  ['tacos-kefta','تاكوس كفتة','كفتة وفروماج',38,'p','Tacos viande hachée','Viande hachée, fromage']]},
 {id:'tbasel',nom:'الطباسل',mot:'من المطبخ التركي',fr:'Plats',motfr:'De la cuisine turque',plats:[
  ['kebab-yaourt','كباب بالياغورت','كفتة مشوية، مطيشة وياغورت',60,'g','Kebab au yaourt','Viande hachée, tomate, yaourt'],
  ['adana','كباب أضنة','كفتة حارة مشوية',55,'p','Kebab Adana','Viande hachée épicée, grillée'],
  ['lahmacun','لحم بعجين','خبز رقيق، كفتة وخضرة',25,'p','Lahmacun','Pâte fine, viande hachée, légumes'],
  ['pide','بيدا بالكفتة','عجينة مفرنة، كفتة ومعدنوس',45,'l','Pide viande hachée','Pâte au four, viande hachée, persil']]},
 {id:'7lw',nom:'حلو ومشروب',mot:'باش تكمل القعدة',fr:'Desserts\net boissons',motfr:'Pour bien finir',plats:[
  ['baklawa','بقلاوة','مورقة، بالعسل والبيسطاش',25,'g','Baklava','Feuilleté, miel et pistache'],
  ['atay','أتاي تركي','فكاس تركي',8,'p','Thé turc','Dans son verre turc'],
  ['ayran','عيران','ياغورت بارد ومملح',10,'p','Ayran','Yaourt froid et salé'],
  ['limonada','عصير الحامض','حامض ونعناع',15,'l','Citronnade','Citron et menthe']]}];
if(typeof module!=='undefined')module.exports=CARTE;
