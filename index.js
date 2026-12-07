
import readline from "readline"
import { stdin as input, stdout as output } from "process"
import convertMoment from "./src/moment.js"
import convertManual from "./src/manual.js"

const rl = readline.createInterface({ input, output })

function ask(question) {
    return new Promise((resolve) => {
        rl.question(question, resolve)
    })
}

let date = await ask("Masukkan tanggal: ")

console.log("Moment.js:", convertMoment(date))
console.log("Manual.js:", convertManual(date))

rl.close()
