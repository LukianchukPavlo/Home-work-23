class CalorieCalculator {
    constructor(){
    this.fruitsCalories = new Map();
    
    }
    addProduct(name, value){
        this.fruitsCalories.set(name, value)
    }
    getProductCalories(productName){
        return this.fruitsCalories.get(productName) || "Product not found"
        
    }
    removeProduct(productName) {
        return this.fruitsCalories.delete(productName)
    }
}
const calorieCalculator = new CalorieCalculator()
calorieCalculator.addProduct('Apple', 52)
calorieCalculator.addProduct('Banana', 89)

console.log(calorieCalculator.getProductCalories('Apple'))
console.log(calorieCalculator.getProductCalories('Banana')) 

calorieCalculator.removeProduct('Apple')
console.log(calorieCalculator.getProductCalories('Apple')) 

class UniqueUsernames {
  constructor() {
    this.uniqueUsernames = new Set();
  }

  addUser(username) {
    this.uniqueUsernames.add(username);
  }

  exists(username) {
    return this.uniqueUsernames.has(username);
  }

  count() {
    return this.uniqueUsernames.size;
  }
}

const uniqueUsernames = new UniqueUsernames()
uniqueUsernames.addUser('john_doe')
uniqueUsernames.addUser('jane_doe')
uniqueUsernames.addUser('john_doe') // Ця дія не змінить набір, оскільки 'john_doe' вже існує

console.log(`Існує 'john_doe': ${uniqueUsernames.exists('john_doe')}`) // true
console.log(`Кількість унікальних імен: ${uniqueUsernames.count()}`) // 2
