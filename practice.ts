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
type User = {
  name: string,
  age: number
}
const user: User[] = [
  { name: "Alex", age: 16 },
  { name: "Viki", age: 21 },
  { name: "John", age: 20 }
]
const isUserEighteen = () => {
  const userArray: User[] = user.filter(u => u.age > 18)
  console.log(userArray)
}
isUserEighteen()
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

type Cabinet = {
  name: string,
  age: number,
  login: string,
  password: string,
  changePassword: (newPassword: string) => string
}




const newPassword: string = prompt("Введіть пароль")
const cabinet = {
  name: "Vika",
  age: 12,
  login: "vika1234",
  password: "12345",
  changePassword(newPassword) {
    this.password = newPassword
    return this.password
  }
}
cabinet.changePassword(newPassword)
console.log(cabinet.password)


