// Datos de las preguntas
const questions = [
  {
    id: 1,
    question: "¿Qué es un Sistema Operativo?",
    options: [
      "Un programa que gestiona el hardware y software del computador",
      "Una aplicación para navegar en internet",
      "Un dispositivo de almacenamiento",
      "Un lenguaje de programación",
    ],
    correctAnswer: 0,
    category: "Concepto de SO",
  },
  {
    id: 2,
    question: "¿Cuál es la función principal de un Sistema Operativo?",
    options: [
      "Crear documentos",
      "Gestionar recursos del sistema y proporcionar interfaz al usuario",
      "Navegar por internet",
      "Editar imágenes",
    ],
    correctAnswer: 1,
    category: "Concepto de SO",
  },
  {
    id: 3,
    question: "¿Cuál de los siguientes NO es un tipo de Sistema Operativo?",
    options: [
      "Sistema Operativo de tiempo real",
      "Sistema Operativo distribuido",
      "Sistema Operativo monousuario",
      "Sistema Operativo fotográfico",
    ],
    correctAnswer: 3,
    category: "Tipos de SO",
  },
  {
    id: 4,
    question: "¿Qué es el Firmware?",
    options: [
      "Un virus informático",
      "Software permanente grabado en hardware",
      "Una aplicación de oficina",
      "Un tipo de memoria RAM",
    ],
    correctAnswer: 1,
    category: "Firmware",
  },
  {
    id: 5,
    question: "¿Qué significa BIOS?",
    options: [
      "Basic Input Output System",
      "Binary Internet Operating System",
      "Best Internal Operation Software",
      "Basic Internet Output Service",
    ],
    correctAnswer: 0,
    category: "BIOS y UEFI",
  },
  {
    id: 6,
    question: "¿Cuál es la diferencia principal entre BIOS y UEFI?",
    options: [
      "UEFI es más antiguo que BIOS",
      "UEFI es más moderno, rápido y soporta discos mayores a 2TB",
      "BIOS es más seguro que UEFI",
      "No hay diferencia",
    ],
    correctAnswer: 1,
    category: "BIOS y UEFI",
  },
  {
    id: 7,
    question: "¿Qué es una partición de disco?",
    options: [
      "Un error del disco duro",
      "División lógica del espacio de almacenamiento",
      "Un tipo de virus",
      "Una marca de discos duros",
    ],
    correctAnswer: 1,
    category: "Partición de Disco",
  },
  {
    id: 8,
    question: "¿Cuál es el propósito de particionar un disco?",
    options: [
      "Hacer el disco más lento",
      "Organizar datos y permitir múltiples sistemas operativos",
      "Aumentar el tamaño del disco",
      "Eliminar archivos automáticamente",
    ],
    correctAnswer: 1,
    category: "Partición de Disco",
  },
  {
    id: 9,
    question: "¿Qué es un servicio en el Sistema Operativo?",
    options: [
      "Un programa que se ejecuta en segundo plano",
      "Una tienda de aplicaciones",
      "Un tipo de archivo",
      "Un dispositivo de entrada",
    ],
    correctAnswer: 0,
    category: "Servicios en el SO",
  },
  {
    id: 10,
    question: "¿Qué es el Kernel?",
    options: [
      "Una aplicación de usuario",
      "El núcleo del sistema operativo que gestiona recursos",
      "Un tipo de virus",
      "Un navegador web",
    ],
    correctAnswer: 1,
    category: "Kernel",
  },
  {
    id: 11,
    question: "¿Cuál es la función del Kernel en la gestión de procesos?",
    options: [
      "Crear documentos",
      "Asignar tiempo de CPU y gestionar la ejecución de procesos",
      "Navegar por internet",
      "Reproducir música",
    ],
    correctAnswer: 1,
    category: "Gestión de Procesos",
  },
  {
    id: 12,
    question: "¿Qué es un proceso en un Sistema Operativo?",
    options: [
      "Un archivo de texto",
      "Un programa en ejecución",
      "Un dispositivo de hardware",
      "Una carpeta del sistema",
    ],
    correctAnswer: 1,
    category: "Gestión de Procesos",
  },
  {
    id: 13,
    question: "¿Qué gestiona el Sistema Operativo en la memoria?",
    options: [
      "Solo archivos de texto",
      "Asignación y liberación de espacio para procesos",
      "Solo imágenes",
      "Solo videos",
    ],
    correctAnswer: 1,
    category: "Gestión de Memoria",
  },
  {
    id: 14,
    question: "¿Qué es la memoria virtual?",
    options: [
      "Memoria que no existe",
      "Técnica que usa disco duro como extensión de RAM",
      "Memoria solo para juegos",
      "Un tipo de RAM más rápida",
    ],
    correctAnswer: 1,
    category: "Gestión de Memoria",
  },
  {
    id: 15,
    question: "¿Qué son los dispositivos de E/S?",
    options: ["Entrada y Salida de datos", "Errores y Soluciones", "Energía y Sistema", "Edición y Sonido"],
    correctAnswer: 0,
    category: "Gestión de E/S",
  },
  {
    id: 16,
    question: "¿Cuál es un ejemplo de dispositivo de entrada?",
    options: ["Monitor", "Impresora", "Teclado", "Altavoz"],
    correctAnswer: 2,
    category: "Gestión de E/S",
  },
  {
    id: 17,
    question: "¿Qué es un sistema de archivos?",
    options: [
      "Un programa antivirus",
      "Método para organizar y almacenar archivos en disco",
      "Un tipo de memoria",
      "Un navegador web",
    ],
    correctAnswer: 1,
    category: "Gestión de Archivos",
  },
  {
    id: 18,
    question: "¿Cuál de estos es un sistema de archivos común?",
    options: ["HTTP", "NTFS", "TCP", "HTML"],
    correctAnswer: 1,
    category: "Gestión de Archivos",
  },
  {
    id: 19,
    question: "¿Qué proporciona la gestión de seguridad en un SO?",
    options: [
      "Juegos gratis",
      "Protección contra accesos no autorizados y malware",
      "Música de fondo",
      "Fondos de pantalla",
    ],
    correctAnswer: 1,
    category: "Seguridad y Protección",
  },
  {
    id: 20,
    question: "¿Qué es la interfaz de usuario?",
    options: [
      "Un cable de conexión",
      "Medio por el cual el usuario interactúa con el sistema",
      "Un tipo de procesador",
      "Una marca de computadoras",
    ],
    correctAnswer: 1,
    category: "Interfaz con el Usuario",
  },
]

// Estado del juego
let currentQuestionIndex = 0
let score = 0
let correctAnswers = 0
let incorrectAnswers = 0
let timeLeft = 30
let timerInterval = null
let selectedAnswer = null
let showingResult = false

// Elementos del DOM
const startScreen = document.getElementById("start-screen")
const questionScreen = document.getElementById("question-screen")
const resultsScreen = document.getElementById("results-screen")
const startBtn = document.getElementById("start-btn")
const restartBtn = document.getElementById("restart-btn")

// Funciones principales
function startQuiz() {
  currentQuestionIndex = 0
  score = 0
  correctAnswers = 0
  incorrectAnswers = 0

  startScreen.classList.remove("active")
  questionScreen.classList.add("active")

  showQuestion()
}

function showQuestion() {
  const question = questions[currentQuestionIndex]
  selectedAnswer = null
  showingResult = false
  timeLeft = 30

  // Actualizar información de la pregunta
  document.getElementById("current-question").textContent = currentQuestionIndex + 1
  document.getElementById("total-questions").textContent = questions.length
  document.getElementById("category").textContent = question.category
  document.getElementById("question-text").textContent = question.question

  // Actualizar barra de progreso
  const progressPercentage = (currentQuestionIndex / questions.length) * 100
  document.getElementById("progress-fill").style.width = progressPercentage + "%"

  // Crear opciones
  const optionsGrid = document.getElementById("options-grid")
  optionsGrid.innerHTML = ""

  const colors = ["red", "blue", "yellow", "green"]

  question.options.forEach((option, index) => {
    const button = document.createElement("button")
    button.className = `option-btn ${colors[index]}`
    button.innerHTML = `
            <span class="option-letter">${String.fromCharCode(65 + index)}</span>
            <span>${option}</span>
        `
    button.onclick = () => handleAnswer(index)
    optionsGrid.appendChild(button)
  })

  // Ocultar feedback
  document.getElementById("feedback").classList.add("hidden")

  // Iniciar temporizador
  startTimer()
}

function startTimer() {
  // Limpiar temporizador anterior si existe
  if (timerInterval) {
    clearInterval(timerInterval)
  }

  updateTimerDisplay()

  timerInterval = setInterval(() => {
    timeLeft--
    updateTimerDisplay()

    if (timeLeft <= 0) {
      clearInterval(timerInterval)
      if (!showingResult) {
        handleAnswer(null)
      }
    }
  }, 1000)
}

function updateTimerDisplay() {
  const timerElement = document.getElementById("timer")
  const timerCard = document.getElementById("timer-card")
  const timerProgressFill = document.getElementById("timer-progress-fill")
  const timerProgress = timerProgressFill.parentElement

  timerElement.textContent = timeLeft

  const percentage = (timeLeft / 30) * 100
  timerProgressFill.style.width = percentage + "%"

  if (timeLeft <= 5) {
    timerCard.classList.add("warning")
    timerProgress.classList.add("warning")
  } else {
    timerCard.classList.remove("warning")
    timerProgress.classList.remove("warning")
  }
}

function handleAnswer(answerIndex) {
  if (showingResult) return

  showingResult = true
  selectedAnswer = answerIndex

  // Detener temporizador
  clearInterval(timerInterval)

  const question = questions[currentQuestionIndex]
  const isCorrect = answerIndex === question.correctAnswer

  // Actualizar estadísticas
  if (isCorrect) {
    correctAnswers++
    score += 5
  } else {
    incorrectAnswers++
  }

  // Actualizar UI de opciones
  const optionButtons = document.querySelectorAll(".option-btn")
  optionButtons.forEach((btn, index) => {
    btn.disabled = true

    if (index === question.correctAnswer) {
      btn.classList.add("correct")
    } else if (index === answerIndex && !isCorrect) {
      btn.classList.add("incorrect")
    } else {
      btn.classList.add("dimmed")
    }
  })

  // Mostrar feedback
  const feedback = document.getElementById("feedback")
  const feedbackText = document.getElementById("feedback-text")
  const feedbackIcon = feedback.querySelector(".icon-feedback")

  feedback.classList.remove("hidden", "correct", "incorrect")

  if (isCorrect) {
    feedback.classList.add("correct")
    feedbackText.textContent = "¡Correcto! +5 puntos"
    feedbackIcon.innerHTML = `
            <path d="M22 11.08V12a10 10 0 11-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
        `
  } else {
    feedback.classList.add("incorrect")
    feedbackText.textContent = answerIndex === null ? "¡Tiempo agotado!" : "Incorrecto"
    feedbackIcon.innerHTML = `
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="15" y1="9" x2="9" y2="15"></line>
            <line x1="9" y1="9" x2="15" y2="15"></line>
        `
  }

  // Siguiente pregunta después de 2 segundos
  setTimeout(() => {
    currentQuestionIndex++

    if (currentQuestionIndex < questions.length) {
      showQuestion()
    } else {
      showResults()
    }
  }, 2000)
}

function showResults() {
  questionScreen.classList.remove("active")
  resultsScreen.classList.add("active")

  const percentage = Math.round((correctAnswers / questions.length) * 100)

  document.getElementById("final-score").textContent = score
  document.getElementById("correct-answers").textContent = correctAnswers
  document.getElementById("incorrect-answers").textContent = incorrectAnswers
  document.getElementById("percentage").textContent = percentage + "%"
}

function restartQuiz() {
  resultsScreen.classList.remove("active")
  startScreen.classList.add("active")
}

// Event Listeners
startBtn.addEventListener("click", startQuiz)
restartBtn.addEventListener("click", restartQuiz)

