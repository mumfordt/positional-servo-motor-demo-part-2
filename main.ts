fwdSensors.dial1.fwdOnDialTurned(fwdSensors.DialDirection.CCW, function (difference) {
    fwdMotors.rightServo.fwdSetAngle(fwdMotors.rightServo.fwdGetAngle() - 10)
})
fwdSensors.dial1.fwdOnDialTurned(fwdSensors.DialDirection.CW, function (difference) {
    fwdMotors.rightServo.fwdSetAngle(fwdMotors.rightServo.fwdGetAngle() + 10)
})
input.onButtonPressed(Button.A, function () {
    fwdMotors.rightServo.fwdSetAngle(0)
})
fwdMotors.rightServo.fwdSetAngle(0)
basic.forever(function () {
    basic.showNumber(fwdMotors.rightServo.fwdGetAngle())
})
