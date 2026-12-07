import moment from "moment"

function validateDate(date) {
    let valid = moment(date, "DD-MM-YYYY", true)

    if (valid.isValid() == false) {
        return "Format tanggal salah"
    } else {
        return valid.format("DD/MM/YYYY")
    }
}

export default validateDate