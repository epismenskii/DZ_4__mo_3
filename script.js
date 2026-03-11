/* 1) Создайте массив из 5 чисел. Выполните с ним следующие операции:

- Добавьте число в конец массива.

- Удалите число из начала массива.

- Отфильтруйте только чётные числа.
- Создайте новый массив, где каждое число умножено на 5.
- Найдите среднее арифметическое всех чисел ( изучите метод reduce )

- Отсортируйте массив по возрастанию.
 

2) Создайте массив из 10 знаменитостей (объектов). У каждой знаменитости должны быть ключи name, age, role ( роль знаменитости, например “singer” если это Майкл Джексон). Знаменитостей подберите на своё усмотрение и выполните с массивом текущие действия:
- Выведите массив, состоящий только из имён знаменитостей.
- Создайте массив строк в формате: "Michael Jackson is a singer".
- Найдите самого старшего и самого младшего знаменитостей и вычислите разницу в возрасте между ними ( изучите метод reduce )
- Проверьте есть ли среди них несовершеннолетний.
- Выведите знаменитостей которым больше 20.
 

После каждого действия выведите результат в консоли, обязательно используйте методы массива. */

const num = [18, 47, 33, 5, 22]

console.log("1)")

console.log("Добавлено число в конец массива:")
num.push(12)
console.log(num)

console.log("Удалено число вначале массива:")
num.shift(0)
console.log(num)

console.log("Только четные числа:")
console.log(
    num.filter((item) => {
    return item %2 == 0;
}))

const multiplNumbers = [35, 96, 2, 43, 17]

console.log("Каждое число нового массива умножено на 5:")
console.log(
    multiplNumbers.map((item) => {
    return item * 5
    }));


console.log("Среднеарифметическое число из массива:")
const sum =  multiplNumbers.reduce((accumulator, item) => {
        return accumulator + item;}, 0)
console.log(sum / multiplNumbers.length)

console.log("-----------------");
console.log("2)");

const celebrities = [
    { name: "Taylor Swift", age: 35, role: "singer" },
    { name: "Leonardo DiCaprio", age: 51, role: "actor" },
    { name: "Cristiano Ronaldo", age: 41, role: "player" },
    { name: "Dwayne Johnson", age: 53, role: "actor" },
    { name: "Ariana Grande", age: 32, role: "singer" },
    { name: "Tom Holland", age: 29, role: "actor" },
    { name: "Billie Eilish", age: 24, role: "singer" },
    { name: "Angelina Jolie", age: 50, role: "actress" },
    { name: "Keanu Reeves", age: 61, role: "actor" } ,
    { name: "Emma Watson", age: 19, role: "actress" },
]

console.log("Только имена:")
console.log(
    
    celebrities.map((item, index) => {
    return item.name;
}))

console.log("Who is who:")
console.log(
    
    celebrities.map((item, index) => {
    return item.name + " is a(n) " + item.role;
}))

    
    const result = celebrities.reduce((acc, current) => {
    if (current.age > acc.oldest.age) {
        acc.oldest = current
    }

    if (current.age < acc.youngest.age) {
        acc.youngest = current
    }

    return acc
}, {
    oldest: celebrities[0],
    youngest: celebrities[0]
})

const diff = result.oldest.age - result.youngest.age;

console.log("Самый старший: ", result.oldest);
console.log("Самый младший: ", result.youngest);
console.log("Самый младший: ", diff);


console.log("Проверка на несовершеннолетнего")
console.log(
    celebrities.some((item) => {
    return item.age < 18;
}))

console.log("Знаменитости которым больше 20 лет:")
console.log(
    celebrities.filter((item) => {
    return item.age > 20;
}))
