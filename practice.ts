const  num: number = 1
const  array : string[] = ["Cat" , "Dog" , "Bird"]
type User = {
    id:number,
    name:string,
    year:number
}
const user : User = {
    id:1,
    name:"Sophia",
    year:15
}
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