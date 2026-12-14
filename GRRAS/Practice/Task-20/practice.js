
// ============================================================================
// JavaScript Array Methods - સંપૂર્ણ માર્ગદર્શિકા (વિગતવાર સમજૂતી અને Output સાથે)
// ============================================================================


// ============================================================================
// 1. MOST IMPORTANT (રોજિંદા કોડિંગ અને React માં સૌથી વધુ વપરાતી)
// ============================================================================
// ખાસિયત: આ મેથડ્સ મૂળ (Original) 'nums' Array ને બદલતી નથી (Non-mutating),
// પરંતુ નવો Array અથવા સિંગલ વેલ્યુ આપે છે.

let nums = [10, 25, 40, 25];


// 1. map() — દરેક element બદલીને નવો Array બનાવે છે
// સમજૂતી: Array ના દરેક નંબર પર લૂપ ફેરવે છે અને દરેક નંબરને 2 વડે ગુણીને
//         તેટલી જ લંબાઈનો નવો Array બનાવે છે.
let doubled = nums.map(p => p * 2);
console.log("1. map():", doubled);
// Output: [20, 50, 80, 50]


// 2. filter() — શરત મુજબ ડેટા ચાળીને નવો Array બનાવે છે
// સમજૂતી: દરેક નંબર માટે (n > 20) ની શરત ચેક કરે છે.
//         જે નંબર 20 થી મોટા હોય ફક્ત તેને જ નવા Array માં રાખે છે.
let filtered = nums.filter(n => n > 20);
console.log("2. filter():", filtered);
// Output: [25, 40, 25]


// 3. reduce() — બધા elements નો સરવાળો કરીને એક જ કિંમત આપે છે
// સમજૂતી: અહીં acc (Accumulator) એટલે જમા થતો સરવાળો (શરૂઆતની કિંમત 0)
//         અને curr એટલે હાલનો નંબર. તે (0 + 10 + 25 + 40 + 25) કરીને એક જ આંકડો આપે છે.                   --------------------------------------------------------------------------------------
let sum = nums.reduce((acc, curr) => acc + curr, 0);
console.log("3. reduce():", sum);
// Output: 100


// 4. find() — શરત મુજબ પહેલો મળતો element આપે છે
// સમજૂતી: ડાબેથી શોધવાનું શરૂ કરે છે. 15 થી મોટા 25 અને 40 બંને છે,
//         પણ પહેલો 25 મળે છે એટલે ત્યાં જ અટકીને ફક્ત તે વેલ્યુ (Array નહીં) આપે છે.
let found = nums.find(n => n > 15);
console.log("4. find():", found);
// Output: 25


// 5. forEach() — દરેક element માટે એક-એક વાર loop ચલાવે છે
// સમજૂતી: આ કોઈ નવો Array પાછો (return) આપતું નથી,
//         ફક્ત દરેક નંબર માટે અંદરનો કોડ (console.log) ચલાવે છે.
console.log("5. forEach():");
nums.forEach(n => console.log("   ->", n));
// Output:
//    -> 10
//    -> 25
//    -> 40
//    -> 25


// 6. includes() — ડેટા Array માં છે કે નહીં તે ચેક કરે છે
// સમજૂતી: 'nums' માં 25 હાજર છે કે નહીં તે તપાસીને true અથવા false આપે છે.
console.log("6. includes(25):", nums.includes(25));
// Output: true


// ============================================================================
// 2. ADD / REMOVE & SLICE (ડેટા ઉમેરવા, કાઢવા અને કાપવા માટે)
// ============================================================================
// ખાસિયત: slice() સિવાયની નીચેની બધી મેથડ્સ મૂળ (Original) Array માં સીધો ફેરફાર કરે છે.

let arr = [10, 20, 30];


// 7. push() — છેલ્લે નવો ડેટા ઉમેરે છે (મૂળ Array બદલાય)
// સમજૂતી: 'arr' ના અંતમાં 40 ઉમેરશે.
arr.push(40);
console.log("7. push(40):", arr);
// Output: [10, 20, 30, 40]


// 8. pop() — છેલ્લો ડેટા કાઢી નાખે છે (મૂળ Array બદલાય)
// સમજૂતી: હમણાં ઉમેરેલો છેલ્લો element (40) કાઢી નાખશે.
arr.pop();
console.log("8. pop():", arr);
// Output: [10, 20, 30]


// 9. unshift() — શરૂઆતમાં નવો ડેટા ઉમેરે છે (મૂળ Array બદલાય)
// સમજૂતી: 0 નંબરના index પર 5 ઉમેરશે અને બાકીના elements ને પાછળ ખસેડશે.
arr.unshift(5);
console.log("9. unshift(5):", arr);
// Output: [5, 10, 20, 30]


// 10. shift() — શરૂઆતનો પહેલો ડેટા કાઢી નાખે છે (મૂળ Array બદલાય)
// સમજૂતી: પહેલો element (5) કાઢી નાખશે.
arr.shift();
console.log("10. shift():", arr);
// Output: [10, 20, 30]


// 11. slice(start, end) — અમુક ભાગ કાપીને નવો Array આપે છે (મૂળ Array ન બદલાય)
// સમજૂતી: Index 0 થી શરૂ કરીને Index 2 પહેલાં (એટલે કે Index 0 અને 1) સુધીનો ભાગ કાપીને
//         નવો Array આપશે. મૂળ 'arr' હજુ પણ [10, 20, 30] જ રહેશે.
let sliced = arr.slice(0, 2);
console.log("11. slice(0, 2):", sliced);
// Output: [10, 20]
console.log("    Original arr:", arr);
// Output: [10, 20, 30]


// 12. splice(start, deleteCount, newItem) — વચ્ચેથી કાઢવા કે નવા ઉમેરવા (મૂળ Array બદલાય)
// સમજૂતી: Index 1 ("Green") થી શરૂ કરીને 2 elements ("Green" અને "Blue") કાઢી નાખશે
//         અને તેની જગ્યાએ "Black" ઉમેરી દેશે.
let colors = ["Red", "Green", "Blue", "Yellow"];
colors.splice(1, 2, "Black");
console.log("12. splice():", colors);
// Output: ["Red", "Black", "Yellow"]


// ============================================================================
// 3. SORTING, JOINING & SEARCHING (ગોઠવવા, જોડવા અને શોધવા માટે)
// ============================================================================

let unsorted = [40, 100, 1, 5];


// 13. sort() — Numbers ને ચઢતા ક્રમમાં (Ascending) ગોઠવે છે (મૂળ Array બદલાય)
// સમજૂતી: (x, y) => x - y લખવાથી નાની સંખ્યાથી મોટી સંખ્યા તરફ ગોઠવાય છે.
//         (ઉતરતા ક્રમ માટે y - x વાપરવું).
unsorted.sort((x, y) => x - y);
console.log("13. sort() Ascending:", unsorted);
// Output: [1, 5, 40, 100]


// 14. reverse() — આખા Array ને ઊંધા ક્રમમાં ફેરવે છે (મૂળ Array બદલાય)
// સમજૂતી: ઉપર ગોઠવાયેલા [1, 5, 40, 100] ને ઊંધો કરી દેશે.
unsorted.reverse();
console.log("14. reverse():", unsorted);
// Output: [100, 40, 5, 1]


// 15. join() — Array ના elements જોડીને String બનાવે છે
// સમજૂતી: 'words' ના બંને શબ્દો વચ્ચે સ્પેસ (" ") મૂકીને એક વાક્ય બનાવી દેશે.
let words = ["Hello", "World"];
console.log("15. join(' '):", words.join(" "));
// Output: "Hello World"


// 16. concat() — બે Array ને જોડીને નવો Array બનાવે છે
// સમજૂતી: a = [1, 2] અને b = [3, 4] ને ભેગા કરીને ત્રીજો નવો Array બનાવે છે.
let a = [1, 2];
let b = [3, 4];
console.log("16. concat():", a.concat(b));
// Output: [1, 2, 3, 4]


// 17. indexOf() & lastIndexOf() — ડેટા કયા index પર છે તે આપે છે
// સમજૂતી: nums = [10, 25, 40, 25] માં 25 બે વાર છે.
//         indexOf પહેલો 25 ક્યાં છે તે કહેશે, અને lastIndexOf છેલ્લો 25 ક્યાં છે તે કહેશે.
console.log("17a. indexOf(25):", nums.indexOf(25));
// Output: 1
console.log("17b. lastIndexOf(25):", nums.lastIndexOf(25));
// Output: 3


// 18. findIndex() — શરત મુજબ પહેલા મળતા element નો index આપે છે
// સમજૂતી: 15 થી મોટો પહેલો નંબર 25 છે, જેનો Index 1 છે.
console.log("18. findIndex(n > 15):", nums.findIndex(n => n > 15));
// Output: 1


// 19. some() & every() — શરત મુજબ true કે false આપે છે
// સમજૂતી: some ચેક કરે છે કે શું ઓછામાં ઓછો એક નંબર 35 થી મોટો છે? (40 છે, એટલે true).
//         every ચેક કરે છે કે શું બધા જ નંબર 5 થી મોટા છે? (હા, એટલે true).
console.log("19a. some(n > 35):", nums.some(n => n > 35));
// Output: true
console.log("19b. every(n > 5):", nums.every(n => n > 5));
// Output: true


// ============================================================================
// 4. OTHER USEFUL METHODS (અન્ય ઉપયોગી મેથડ્સ)
// ============================================================================


// 20. at() — Negative index વાપરીને પાછળથી element આપે છે
// સમજૂતી: arr = [10, 20, 30] માં -1 લખવાથી છેલ્લો element મળશે.
console.log("20. at(-1):", arr.at(-1));
// Output: 30


// 21. flat() — અંદર રહેલા nested Arrays ને સીધા કરે છે
// સમજૂતી: nested = [1, [2, [3, 4]]] માં 2 લેવલ સુધી અંદર રહેલા કૌંસ ખોલીને
//         એક જ લેવલનો Array બનાવે છે.
let nested = [1, [2, [3, 4]]];
console.log("21. flat(2):", nested.flat(2));
// Output: [1, 2, 3, 4]


// 22. flatMap() — પહેલા map કરે છે અને પછી પરિણામને flat (સીધું) કરે છે
// સમજૂતી: દરેક વાક્યને સ્પેસથી તોડીને અલગ Array બનાવવાને બદલે
//         સીધા એક જ Array માં બધા શબ્દો ગોઠવી દે છે.
let sentences = ["Hello world", "JavaScript code"];
console.log("22. flatMap():", sentences.flatMap(s => s.split(" ")));
// Output: ["Hello", "world", "JavaScript", "code"]


// 23. Array.isArray() — વેરીએબલ Array છે કે નહીં તે તપાસે છે
// સમજૂતી: 'arr' ખરેખર Array છે કે નહીં તે ચકાસીને true કે false આપે છે.
console.log("23. Array.isArray(arr):", Array.isArray(arr));
// Output: true


// 24. Array.from() — String માંથી નવો Array બનાવે છે
// સમજૂતી: "ABC" ના દરેક અક્ષરને અલગ કરીને Array ના elements બનાવી દે છે.
console.log("24. Array.from('ABC'):", Array.from("ABC"));
// Output: ["A", "B", "C"]


// 25. fill() — ખાલી Array બનાવી બધી જગ્યાએ ચોક્કસ કિંમત ભરે છે
// સમજૂતી: new Array(3) થી 3 ખાના બનશે અને .fill(0) થી ત્રણેય ખાનામાં 0 ભરાઈ જશે.
let filled = new Array(3).fill(0);
console.log("25. fill(0):", filled);
// Output: [0, 0, 0]