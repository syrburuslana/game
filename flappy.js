let canvas = document.getElementById('canvas')
let context = canvas.getContext('2d')

canvas.width = 256
canvas.height = 512

let bird = new Image()
let back = new Image()
let pipeBottom = new Image()
let pipeUp = new Image()
let road = new Image()

let scoreElem = document.getElementById('score')
let bestScoreElem = document.getElementById('best_score')

let scoreValue = 0
let bestScoreValue = 0

bird.src = 'img/bird.png'
back.src = 'img/back.png'
pipeBottom.src = 'img/pipeBottom.png'
pipeUp.src = 'img/pipeUp.png'
road.src = 'img/road.png'


let fly_audio = new Audio()
let score_audio = new Audio()

fly_audio.src = 'audio/fly.mp3'
score_audio.src = 'audio/score.mp3'

let velY = 0
let gravity = 0.2

let XPos = 10
let YPos = 150
let gap = 110

let pause = false

let pipe = []
pipe[0] = {
    x: canvas.width,
    y: 0
}

function draw() {
    if (!pause) {
        context.drawImage(back, 0, 0)
        context.drawImage(bird, XPos, YPos)
        velY += gravity
        YPos += velY
        if (YPos + bird.height >= canvas.height - road.height) {
            reset()
        }

        for (let i = 0; i < pipe.length; i++) {
            if (pipe[i].x < -pipeUp.width) {
                pipe.shift()
            } else {
                context.drawImage(pipeUp, pipe[i].x, pipe[i].y)
                context.drawImage(pipeBottom, pipe[i].x, pipe[i].y + pipeUp.height + gap)


                pipe[i].x -= 2

                if (pipe[i].x == 80) {
                    pipe.push({
                        x: canvas.width,
                        y: Math.floor(Math.random() * pipeUp.height) - pipeUp.height
                    }
                    )
                }
            }

            if (XPos + bird.width >= pipe[i].x &&
                XPos <= pipe[i].x + pipeUp.width &&
                (YPos <= pipe[i].y + pipeUp.height ||
                    YPos + bird.height >= pipe[i].y + pipeUp.height + gap)) {
                reset()
            }

            if (pipe[i].x == 0) {
                score_audio.play()
                scoreValue++
            }
        }
        context.drawImage(road, 0, canvas.height - road.height)
        scoreElem.innerHTML = 'SCORE:' + scoreValue
        bestScoreElem.innerHTML = 'BEST SCORE:' + bestScoreValue

    } else {
        context.drawImage(back, 0, 0)
        context.drawImage(bird, XPos, YPos)
        for (let i = 0; i < pipe.length; i++) {
            context.drawImage(pipeUp, pipe[i].x, pipe[i].y)
            context.drawImage(pipeBottom, pipe[i].x, pipe[i].y + pipeUp.height + gap)
        }
        context.drawImage(road, 0, canvas.height - road.height)
        context.fillStyle = 'rgba(0, 0, 0, 0.2)'
        context.fillRect(0, 0, canvas.width, canvas.height)
    }
}

    canvas.addEventListener('mousedown', moveUp)

    function moveUp() {
        velY = -4
        fly_audio.play()

    }

    function reset() {
        if (scoreValue > bestScoreValue) {
            bestScoreValue = scoreValue
            console.log(1)
        }

        scoreValue = 0
        XPos = 10
        YPos = 0
        velY = 0
        gravity = 0.2

        pipe = []
        pipe[0] = {
            x: canvas.width,
            y: 0
        }
    }

    function game_pause() {
        pause = !pause
    }

    setInterval(draw, 20)