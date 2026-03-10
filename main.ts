let Pencacah = 10
basic.forever(function () {
    if (Pencacah >= 0) {
        basic.showNumber(Pencacah)
        Pencacah += -1
        basic.pause(200)
    } else {
        Pencacah = 10
    }
})
