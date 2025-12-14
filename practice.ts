const  num: number = 1
const  array : string[] = ["Cat" , "Dog" , "Bird"]
type User = {
    id:number,
    name:string,
    year:number
}
// const user : User = {
//     id:1,
//     name:"Sophia",
//     year:15
// }
type Language = "english"
// type Settings = "light" | "dark" | "grey"
//Правило хорошого тону: виносимо типізацію на верх файлу або окремий файл та імпортуємо з нього 
//Тип даних any 
let someData:any = 12345
someData = "b"
//Тип даних any використовується в ситуаціях коли ми бажаємо отримати в зімнні в будь-який тип ; дозволяє переписати на інший тип

//any зручний для тестування коду , наприклад якщо немає часу на типізацію 
//!! НЕ РЕКОМЕНДОВАНИЙ , БО ВТРАЧАЄТЬСЯ СУТНІСТЬ TYPESCRIPT


//тип unknown
let some:unknown = 34.2234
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
const button3 : Settings = Settings.dark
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
function msg(a:number,b:number): void{
  console.log(`Сума чисел : ${a + b}`)
}
msg(3, 4)
msg(1, 2)
//Якщо функція повертає складний тип даних , то можемо під нього зробити окремий тип
type UserType = {
  name:string,
  age:number ,
  isLogged:boolean
}
// const createFunction = (user:UserType) => {
// console.log(user)
// }
// const user : UserType = {
//   name:"Sophia",
//   age:12,
//   isLogged:false
// }
// createFunction(user)
const logins:string[] = ["cat" , "meow" , "dog"]
 function isUser(login:string):void  {
  if(logins.includes(login)){
   console.log(`Користувач знайдений ${login}`)
  } else {
    console.log(`Користувача не знайдено ${login}`)
  }
}
