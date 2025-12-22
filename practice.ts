const num: number = 1
const array: string[] = ["Cat", "Dog", "Bird"]
// type User = {
//     id:number,
//     name:string,
//     year:number
// }
// const user : User = {
//     id:1,
//     name:"Sophia",
//     year:15
// }
type Language = "english"
// type Settings = "light" | "dark" | "grey"
//Правило хорошого тону: виносимо типізацію на верх файлу або окремий файл та імпортуємо з нього 
//Тип даних any 
let someData: any = 12345
someData = "b"
//Тип даних any використовується в ситуаціях коли ми бажаємо отримати в зімнні в будь-який тип ; дозволяє переписати на інший тип

//any зручний для тестування коду , наприклад якщо немає часу на типізацію 
//!! НЕ РЕКОМЕНДОВАНИЙ , БО ВТРАЧАЄТЬСЯ СУТНІСТЬ TYPESCRIPT


//тип unknown
let some: unknown = 34.2234
// some.toFixed(3) //Помилка
//Тип unknown це невідомий тип , який схожий на any ігнорує перевірку типів , але при  змінні значення надає помилку

//Тип enum 
//Тип enum може більше конкретизувати значення і дозволяє не хардкорити(робити ці значення динамічними)
//Перший спосіб типізацї
// type Settings = "light" | "dark" | "grey"
// const button: Settings = "dark"
// const button2: Settings = "red" // буде помилка , бо такого значення не зарезервовано
//Другий спосіб 
enum Settings {
  light = "light",
  dark = "dark",
  grey = "grey"

}
const button3: Settings = Settings.dark
//13.12.25
//Типізаця функцій
//Функції можемо типізувати параметри та значення функцій
//У функції можемо типізувати функції які повертаються з return
//У функції можемо типізувати які повертаються з return для цього , після параметрів : і пишемо який тип має повернути функція
// function msg(a:number,b:number): string{
//  return `Сума чисел : ${a + b}`
// }
// msg(3, 4)
// msg(1, 2)
//Що коли функція нічого не повертає. Тоді вказуємо void
function msg(a: number, b: number): void {
  console.log(`Сума чисел : ${a + b}`)
}
msg(3, 4)
msg(1, 2)
//Якщо функція повертає складний тип даних , то можемо під нього зробити окремий тип
type UserType = {
  name: string,
  age: number,
  isLogged: boolean
}
// const createFunction = (user:UserType) => {
// console.log(user)
// }
// const user : UserType = {
//   name:"Sophia",
//   age:12,
//   isLogged:false
// }
// // createFunction(user)
// const logins:string[] = ["cat" , "meow" , "dog"]
//  function isUser(login:string):void  {
//   if(logins.includes(login)){
//    console.log(`Користувач знайдений ${login}`)
//   } else {
//     console.log(`Користувача не знайдено ${login}`)
//   }
// }

//14.12.25
// type User = {
//   name: string,
//   age: number
// }
// const user: User[] = [
//   { name: "Alex", age: 16 },
//   { name: "Viki", age: 21 },
//   { name: "John", age: 20 }
// ]
// const isUserEighteen = () => {
//   const userArray: User[] = user.filter(u => u.age > 18)
//   console.log(userArray)
// }
// isUserEighteen()
//Зробити статистику всіх тегів. Назву тега потрібно зробити ключем, значення якого буде кількістьповторень тегів в масиві. Якщо властивість з ключем tag є, збільшуємо його значення на 1 якщо властивості немає с таким ключем що в tag, створити і записати 1
const tweets = [
  { id: '000', likes: 5, tags: ['js', 'nodejs'] },
  { id: '001', likes: 2, tags: ['html', 'css'] },
  { id: '002', likes: 17, tags: ['html', 'js', 'nodejs'] },
  { id: '003', likes: 8, tags: ['css', 'react'] },
  { id: '004', likes: 0, tags: ['js', 'nodejs', 'react'] },
];
type Tweet = {
  id: number,
  likes: number,
  tags: string
}
const tagStats = {}
// Відсортуйте масив об'єктів за зростанням значення властивості date в форматі dd/mm/yyyy. const events: = [
//     { name: "Event 1", date: "10/02/2023" },
//     { name: "Event 2", date: "12/03/2023" },
//     { name: "Event 3", date: "01/01/2023" },
//     { name: "Event 4", date: "01/02/2023" },
//   ];
type Events = {
  name: string,
  date: string
}
const events: Events[] = [
  { name: "Event 1", date: "10/02/2023" },
  { name: "Event 2", date: "12/03/2023" },
  { name: "Event 3", date: "01/01/2023" },
  { name: "Event 4", date: "01/02/2023" },
  { name: "Event 5", date: "03/03/2023" }
];
// const  isEventBigger = () => {
//   events.sort((a:Events , b:Events) => {
//    const [day1 , month1 , year1] = a.date.split("/").map(Number)
//    const  [day2 , month2 , year2] = b.date.split("/").map(Number)
//    const date1 = new Date(day1 , month1 - 1 , year1)
//    const date2 = new Date(day2 , month2 - 1 , year2)
//    console.log(date1.getTime() - date2.getTime())
//    return date1.getTime() - date2.getTime()
//   })
// }
// isEventBigger()
// console.log(events)
// const isEventBigger = () => {
//   events.sort((a:Events , b:Events) => {
//    console.log(new Date(b.date))
//   return new Date(a.date).getTime() - new Date(b.date).getTime()
//   })
// }
// isEventBigger()
// console.log(events)
//Типізація методу об'єкта

// type Cabinet = {
//   name: string,
//   age: number,
//   login: string,
//   password: string,
//   changePassword: (newPassword: string) => string
// }




// const newPassword: string = prompt("Введіть пароль")
// const cabinet = {
//   name: "Vika",
//   age: 12,
//   login: "vika1234",
//   password: "12345",
//   changePassword(newPassword:string) {
//     this.password = newPassword
//     return this.password
//   }
// }
// cabinet.changePassword(newPassword)
// console.log(cabinet.password)





//Індиксовані властивості 
//Індексовані властивості (index properties) використовують для різних даних(об'єктів), в яких однакі типи , але різні значення ключів, проте в цих об'єктів однакові типи
//Бачимо що є дубляж типів , однакова схема типізації
// type Teacher = {
//   name:string,
//   group:string,
//   course:string,
//   students:number,
//   isActive:boolean
// }
// type Student = {
//   name:string,
//   group:string,
//   course:string,
//   average:number,
//   isActive:boolean
// }
// const teacher: Teacher = {
//   name:"Tetyana",
//   group:"FE22",
//   course:"FrontEnd",
//   students:7,
//   isActive:true
// }
// const student: Student = {
//   name:"Sophia",
//   group:"FE22",
//   course:"FrontEnd",
//   average:10,
//   isActive:true
// }
//Пригадаємо , що таке обчислювальні властивості
//Скорочені властивості
const userName = "Sophia"
const userAge = 16
// const user = {
//   userName:userName,
//   userAge:16
// }


// const user = {
//   userName,
//   userAge
// }
//Пригадаємо , що таке обчислювальні властивості
// const name = "userName";
// const user = {
//   [name]:userName,
//   userAge:16
// }



//можемо зробити універсальний тип з динамічними ключами та значеннями 
type Person = {
  [key: string]: string
}
const teacher: Person = {
  name: "Tetyana",
  group: "FE22",
  course: "FrontEnd",
  // students:7,
  // isActive:true
}
const student: Person = {
  name: "Sophia",
  group: "FE22",
  course: "FrontEnd",
  // average:10,
  // isActive:true
}

//Динамічний тип застосовуємо , якщо не знаємо скільки буде ключів і з якими значеннями ,але типи даних в них будуть однакові
// type frontEndType = {
//   markUp:string,
//   programming:string,
//   frameworks:string
// }
// type pythonType = {
// frontEnd:string,
// backend:string
// }
// type designType = {
// webDesign:string,
// graphDesign:string,
// motionDesign:string
// }
// const frontEnd = {
// markUp:"HTML",
// programming:"JS",
// frameworks:"React , Vue , Angular"
// }
// const python = {
//   frontEnd:"Flask , Djanko",
//   backend:"aiogram , pillow"
// }
// const design = {
//   webDesign:"Figma , UI , UX , Affinity",
//   grapDesign:"PhotoShop",
//   motionDesign:"Premier Pro"
// }
//Ми створили під кожний курс свій тип , бачимо що типізація схеми повторюється, тому можемо об'єднати в один шаблон як динамічний параметр
// type courseType = {
//   [key:string]:string
// }
// const frontEnd: courseType = {
// markUp:"HTML",
// programming:"JS",
// frameworks:"React , Vue , Angular"
// }
// const python: courseType = {
//   frontEnd:"Flask , Djanko",
//   backend:"aiogram , pillow"
// }
// const design: courseType = {
//   webDesign:"Figma , UI , UX , Affinity",
//   grapDesign:"PhotoShop",
//   motionDesign:"Premier Pro"
// }
// console.log(frontEnd.programming)
//Зробити динамічну типізація розкладу уроків; створити 
// тип для об'єкта, де ключ є рядок, а значення - або рядок, 
// або число; створити декілька об'єктів такого типу та типізувати їх.
// type lessonType = {
//   [key:string]:string | number
// }
// const gradeOne: lessonType = {
//   math:1, 
//   english:"Articles"
// }
// const gradeFive: lessonType = {
//   geografia:"The Earth",
//   pe:3
// }

//21.12.25
//Generics
//Generics забезпечують типізації функціїї або ж класу , неприв'язуючись до аргументу які передаємо при виклику функції чи класу
//Generics - це змінна , тобто динамічний тип даних , для неї використовуємо <>
// function makeMessage(userName:string , message:string){
// let msg: string = `${userName} : ${message}`
// return msg;
// }
// console.log(makeMessage("Sophia" ,"TypeScript" ))

// function createMessage(num1:number | string , num2:number | string):string{
//    const msg = `We got ${num1} and ${num2}`
//    return msg
// }
// console.log(createMessage(1 ,2 ))
// console.log(createMessage("1" ,"2"))
//Generics є альтернативою в ситуаціях коли ми виклику функції хочемо передавати різні типи даних.Тоді саме при виклику функції

// function createMessage<NumberOne , NumberTwo>(num1:NumberOne , num2:NumberTwo):string{
//    const msg = `We got ${num1} and ${num2}`
//    return msg
// }
// console.log(createMessage<number, number>(1 ,2))
// console.log(createMessage<string, string>("1" ,"2"))


//створимо функцію, яка буде приймати масив будь якого типу, додає до кожного елемента 
// масива step та вертає оновлений масив
// function AddOneToArray<T extends number>(arr:T[]){
//   //extends - дозволяє уточити масив чого ми збираємося отримати , виступає замість if , робимо додаткову валідацію аргументів при роботі з складними типами
//   //Якщо переданий аргумент відповідатиме умові extends , тоді цей аргумент буде вважатися валідним
// for (let i: number = 0; i < arr.length; i++){
//   arr[i] = (arr[i] + 1) as T
// }
// return arr
// }
// console.log(AddOneToArray([1,2,3]))
// type User = {
//   login: string,
//   password: string | number
// }
//   const userDb = [
//     {
//       login:"login1",
//       password:"password1"
//     }
//   ]
// function isLoginAndPassCorrect<UserData extends User>(userData: UserData): boolean {
// return userDb.some(user => user.login === userData.login && user.password == userData.password)
// }
// console.log(isLoginAndPassCorrect({
//   login: "login1",
//   password: "password1"
// }))
// console.log(isLoginAndPassCorrect({
//   login: "login2",
//   password: "password2"
// }))
//Напишіть функцію, яка отримує масив об'єктів і повертає масив імен з тих об'єктів, які мають вік більше 18 років.
// const people = [
//   { name: 'John', age: 32, occupation: 'programmer' },
//   { name: 'Jane', age: 26, occupation: 'teacher' },
//   { name: 'Mike', age: 42, occupation: 'engineer' },
//   { name: 'Emily', age: 17, occupation: 'designer' }
// ];
