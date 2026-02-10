// let rows = 5;

// for (let i = 1; i <= rows; i++) {
//   let str = '';
//   for (let j = 0; j <= rows - 1 - i; j++) {
//     str += 'a';
//   }
//   for (let k = 0; k < i; k++) {
//     str += '* ';
//   }
//   console.log(str);
// }

import { Sorter } from './Sorter';
import { NumbersCollection } from './NumbersCollection';
import { CharactersCollection } from './CharactersCollection';
import { LinkedList } from './LinkedList';

const numbersCollection = new NumbersCollection([1, -1, 5, 0]);
numbersCollection.sort();
console.log(numbersCollection.data);

const charactersCollection = new CharactersCollection('Xaaybc');
charactersCollection.sort();
console.log(charactersCollection.data);

const linkedList = new LinkedList();
linkedList.add(500);
linkedList.add(-10);
linkedList.add(-3);
linkedList.add(4);
linkedList.sort();
linkedList.print();
