const inputButton = document.querySelector("#inputButton")
const input = document.querySelector("#input")
const output = document.querySelector("#output")
const fromSelect = document.querySelector("#fromSelect")
const toSelect = document.querySelector("#toSelect")
const FTtoM = 0.3048
const MtoFT = 1 / FTtoM

impMap = new Map([
    ["in", 1 / 12],
    ["ft", 1],
    ["yd", 3],
    ["mi", 5280]
])

metMap = new Map([
    ["mm", 0.001],
    ["cm", 0.01],
    ["m", 1],
    ["km", 1000]
])

inputButton.addEventListener("click", () => {
    let from = fromSelect.value
    let to = toSelect.value
    let input_val = input.value
    let original = input.value

    if (impMap.has(from) && metMap.has(to)) {
        input_val *= impMap.get(from)

        input_val *= FTtoM

        input_val /= metMap.get(to)
        
    }

    else if (metMap.has(from) && impMap.has(to)) {
        console.log(input_val)
        input_val *= metMap.get(from)

        console.log(input_val)

        input_val *= MtoFT
        console.log(input_val)

        input_val /= impMap.get(to)
        console.log(input_val)
    }

    else if (impMap.get(from) > impMap.get(to)) {
        if (impMap.get(from) < 1) {
            input_val /= impMap.get(from)
        } else {
            input_val *= impMap.get(from)
        }

        console.log(input_val)
        
        input_val /= impMap.get(to)
    }

    else if (impMap.get(from) < impMap.get(to)) {
        if (impMap.get(from) < 1) {
            input_val *= impMap.get(from)
        } else {
            input_val /= impMap.get(from)
        }

        input_val /= impMap.get(to)
    }

    else if (metMap.get(from) > metMap.get(to)) {
        if (metMap.get(from) < 1) {
            input_val /= metMap.get(from)
        } else {
            input_val *= metMap.get(from)
        }

        input_val /= metMap.get(to)
    }

    else if (metMap.get(from) < metMap.get(to)) {
        if (metMap.get(from) < 1) {
            input_val *= metMap.get(from)
        } else {
            input_val /= metMap.get(from)
        }

        input_val /= metMap.get(to)
    }

    
    output.textContent = `${original}${from} = ${input_val}${to}`

})

    