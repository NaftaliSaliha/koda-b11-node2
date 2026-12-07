function valid(date) {
    let str = date.split("-")

    if (
        str.length != 3 ||
        str[0].length != 2 ||
        str[1].length != 2 ||
        str[2].length != 4 ||
        str.some((element) => isNaN(element) || element.trim() == "")
    ) {
        return "Format tanggal salah"
    }

    let day = Number(str[0])
    let month = Number(str[1])
    let year = Number(str[2])

    let valid = new Date(year, month-1, day)

    if (
        valid.getDate() != day ||
        valid.getMonth() != month-1 ||
        valid.getFullYear() != year
    ) {
        return "Format tanggal salah"
    }

    return str.join("/")
}

export default valid
