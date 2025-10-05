const petsData = [
    {
        petName: "Stella",
        age: 7,
        weightInKilos: 24,
        breed: "Dalmation"
    },
    {
        petName: "Cody",
        age: 8,
        weightInKilos: 22,
        breed: "Corgi"
    },
    {
        petName: "Mango",
        age: 2,
        weightInKilos: 11,
        breed: "Persian"
    },
    {
        petName: "Lucy",
        age: 4,
        weightInKilos: 35,
        breed: "Ball Python"
    },
    {
        petName: "Buhmie",
        age: 1,
        weightInKilos: 28,
        breed: "Bull-dog"
    }
]

function showInfo() {
    let num = document.querySelector("#petNum").value
    let index = num - 1
    let info = document.querySelector(".selectedPetInfo")

    if (index < 0 || index >= petsData.length) {
        info.innerHTML = "Enter a number between 1 and " + petsData.length
    } else {
        let p = petsData[index]
        info.innerHTML = p.petName + " is " + p.age + " years old. This " + p.breed + " weighs " + p.weightInKilos + " kilos."
    }
}
