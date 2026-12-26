// Plats et prix du modele Snack Istanbul : lus par le menu du telephone (index.html) et le menu papier (../papier/faire.mjs).
// TOUT EST INVENTE POUR L'EXEMPLE : a remplacer par le vrai menu du snack.  [photo, nom, description, prix, taille]
const CARTE=[
 {id:'donir',nom:'الدونر',mot:'مقطع من السيخ',plats:[
  ['iskender','إسكندر','لحم الدونر، صوص مطيشة وياغورت',65,'g'],
  ['donir-djaj','ساندويتش دونر دجاج','خس، مطيشة وصوص',30,'p'],
  ['dorom','دورم لحم','لحم الدونر فخبز رقيق',40,'p']]},
 {id:'chawarma',nom:'الشاورما',mot:'ملفوفة ومحمّرة',plats:[
  ['chawarma-djaj','شاورما دجاج','دجاج، كرنب وصوص بيضا',28,'g'],
  ['chawarma-frit','شاورما بالفريت','مقطعة، مع الصوص والفريت',42,'p'],
  ['chawarma-l7em','شاورما لحم','لحم، فلفل وصوص حارة',38,'p']]},
 {id:'tacos',nom:'التاكوس',mot:'مطبوع سخون، مع الفريت',plats:[
  ['tacos-l7em','تاكوس لحم وشيدر','لحم، شيدر وخس',45,'g'],
  ['tacos-djaj','تاكوس دجاج','دجاج وصوص ديال الدار',35,'p'],
  ['tacos-kefta','تاكوس كفتة','كفتة وفروماج',38,'p']]},
 {id:'tbasel',nom:'الطباسل',mot:'من المطبخ التركي',plats:[
  ['kebab-yaourt','كباب بالياغورت','كفتة مشوية، صوص مطيشة وياغورت',60,'g'],
  ['adana','كباب أضنة','كفتة حارة مشوية',55,'p'],
  ['lahmacun','لحم بعجين','خبز رقيق، كفتة وخضرة',25,'p'],
  ['pide','بيدا بالكفتة','عجينة مفرنة، كفتة ومعدنوس',45,'l']]},
 {id:'7lw',nom:'حلو ومشروب',mot:'باش تكمل القعدة',plats:[
  ['baklawa','بقلاوة','مورقة، بالعسل والبيسطاش',25,'g'],
  ['atay','أتاي تركي','فكاس تركي',8,'p'],
  ['ayran','عيران','ياغورت بارد ومملح',10,'p'],
  ['limonada','عصير الحامض','حامض ونعناع',15,'l']]}];
if(typeof module!=='undefined')module.exports=CARTE;
