const quizQuestions = [
  {
    question: "¿Qué porcentaje de la superficie terrestre está cubierta de agua dulce y a cuánta población mundial afecta su escasez?",
    answers: {
      a: "70% cubierta de agua, 3% dulce; afecta a casi la mitad de la población mundial.",
      b: "3% cubierta de agua, 70% dulce; afecta a casi un cuarto de la población mundial.",
      c: "70% cubierta de agua, 3% dulce; afecta a la mayoría de la población mundial.",
      d: "3% cubierta de agua, 70% dulce; afecta a la mitad de la población mundial."
    },
    correctAnswer: "a"
  },
  {
    question: "El Código de Aguas de 1981 en Chile contribuye a la escasez de agua de varias maneras. ¿Cuál de las siguientes es una consecuencia directa de este código?",
    answers: {
      a: "Fomenta el uso eficiente del agua al desvincularla de la propiedad de la tierra.",
      b: "Establece que el recurso hídrico está en manos privadas y desvinculado de la tierra, facilitando su usurpación.",
      c: "Prioriza el acceso al agua para comunidades campesinas e indígenas.",
      d: "Requiere un registro nacional centralizado de todos los derechos de agua."
    },
    correctAnswer: "b"
  },
  {
    question: "En la provincia de Petorca, un ejemplo clave de la crisis hídrica en Chile, ¿cuál es la principal actividad económica que contribuye a la escasez de agua?",
    answers: {
      a: "La megaminería a cielo abierto.",
      b: "El cultivo intensivo de paltos (aguacates).",
      c: "La operación de centrales hidroeléctricas.",
      d: "La producción forestal a gran escala."
    },
    correctAnswer: "b"
  },
  {
    question: "Según los estudios, ¿cuál es la relación principal entre la sobreexplotación de los acuíferos en Chile Central y la Megasequía (iniciada en 2010)?",
    answers: {
      a: "La Megasequía es la causa principal de la sobreexplotación de los acuíferos.",
      b: "La sobreexplotación de los acuíferos es un fenómeno anterior a la Megasequía y no es causada principalmente por ella.",
      c: "Ambas comenzaron al mismo tiempo y se refuerzan mutuamente como causas principales.",
      d: "La Megasequía ha mejorado la recarga de acuíferos, mitigando la sobreexplotación."
    },
    correctAnswer: "b"
  },
  {
    question: "¿Cuánto aumentaron las extracciones autorizadas de agua subterránea en Chile Central entre 1970 y 2020?",
    answers: {
      a: "Aproximadamente un 168%.",
      b: "Aproximadamente un 1680%.",
      c: "Aproximadamente un 63.1%.",
      d: "Aproximadamente un 77%."
    },
    correctAnswer: "b"
  },
  {
    question: "¿Qué evento notorio se menciona como una consecuencia directa de la escasez de agua en la provincia de Petorca en marzo de 2019?",
    answers: {
      a: "El desborde del río La Ligua.",
      b: "El secado completo del río La Ligua.",
      c: "La recuperación de las napas subterráneas.",
      d: "La prohibición total del cultivo de paltos."
    },
    correctAnswer: "b"
  },
  {
    question: "En Chile Central, ¿cuál sector consume la mayor parte del agua dulce extraída?",
    answers: {
      a: "El consumo humano para beber.",
      b: "La industria minera.",
      c: "La agricultura.",
      d: "La producción de energía hidroeléctrica."
    },
    correctAnswer: "c"
  },
  {
    question: "La profundización de los niveles de agua subterránea tiene una importante consecuencia social. ¿Cuál es?",
    answers: {
      a: "Facilita el acceso al agua para todas las comunidades, ya que hay más volumen disponible.",
      b: "Permite un sistema de riego más eficiente para la agricultura intensiva.",
      c: "Hace que el acceso al agua sea solo para quienes tienen ventajas económicas, ya que los pozos más profundos son costosos.",
      d: "Reduce los conflictos por el agua al forzar a las comunidades a buscar soluciones colaborativas."
    },
    correctAnswer: "c"
  },
  {
    question: "¿Cuál es el nombre del proyecto privado que busca trasvasar agua desde el sur hacia el norte de Chile para atender la demanda agrícola y el consumo de la población?",
    answers: {
      a: "Atrapanieblas.",
      b: "Reguemos Chile / Carretera Hídrica.",
      c: "Reciclaje de Aguas Grises.",
      d: "Reserva Ecológica Cerro Grande."
    },
    correctAnswer: "b"
  },
  {
    question: "Iván Aguilera en Petorca implementa un sistema de lombricultura para sus paltos. ¿Cuál es el beneficio principal de este sistema en relación con el consumo de agua?",
    answers: {
      a: "Elimina completamente la necesidad de riego.",
      b: "Aumenta la materia orgánica del suelo, reduciendo el consumo de agua en un 80%.",
      c: "Permite el uso de agua salada para el riego.",
      d: "Duplica la producción de paltos con el mismo consumo de agua."
    },
    correctAnswer: "b"
  },
  {
    question: "En Cerrillos de Tamaya, Coquimbo, se implementó un proyecto de reciclaje de aguas grises. ¿Cómo ha beneficiado directamente este proyecto a los habitantes con ganado?",
    answers: {
      a: "Permitiendo la venta de agua reciclada a otras comunidades.",
      b: "Eliminando la necesidad de camiones cisterna para el agua potable.",
      c: "Suministrando agua para riego que alimenta el ganado y permite producir queso.",
      d: "Creando nuevas fuentes de empleo en la purificación de agua."
    },
    correctAnswer: "c"
  },
  {
    question: "¿Qué técnica utiliza la fundación 'Un Alto en el Desierto' para obtener agua de la niebla en lugares cercanos al mar y sobre los 600 metros de altura?",
    answers: {
      a: "Desalinización por ósmosis inversa.",
      b: "Pozos profundos asistidos por energía solar.",
      c: "Mallas atrapanieblas.",
      d: "Recolección de agua de lluvia en embalses subterráneos."
    },
    correctAnswer: "c"
  },
  {
    question: "En 2022, el Congreso chileno aprobó una reforma al Código de Aguas (Ley n.º 21.435). ¿Cuál fue uno de los cambios principales introducidos por esta reforma?",
    answers: {
      a: "Se nacionalizaron todos los derechos de agua existentes.",
      b: "Los nuevos derechos de agua no serán perpetuos.",
      c: "Se prohibió completamente la venta de derechos de agua.",
      d: "Se estableció un registro nacional centralizado de todos los derechos de agua, incluyendo los antiguos."
    },
    correctAnswer: "b"
  },
  {
    question: "Según los hallazgos científicos, ¿cuál es el factor dominante que explica la disminución de los niveles de agua subterránea en Chile Central?",
    answers: {
      a: "La reducción de la precipitación debido a la Megasequía.",
      b: "El aumento sostenido de las extracciones de agua.",
      c: "La contaminación industrial de los acuíferos.",
      d: "La disminución de la cubierta de nieve y el derretimiento de glaciares."
    },
    correctAnswer: "b"
  },
  {
    question: "En varias escuelas rurales mencionadas en las fuentes, la educación ambiental juega un papel importante. ¿Qué aprenden los niños en estas escuelas respecto al agua?",
    answers: {
      a: "Técnicas avanzadas de desalinización.",
      b: "La importancia de captar el agua de los lavamanos filtrada para regar huertos y plantas.",
      c: "A construir grandes represas para almacenar agua de lluvia.",
      d: "Métodos para extraer agua de pozos cada vez más profundos."
    },
    correctAnswer: "b"
  },
  {
    question: "El Código de Aguas de 1981 en Chile contribuyó a la escasez hídrica y la sobreexplotación de aguas subterráneas al:",
    answers: {
      a: "Establecer un registro nacional unificado que facilitaba el seguimiento de los derechos de agua.",
      b: "Permitir que el recurso hídrico, incluyendo las aguas subterráneas, estuviera en manos privadas y desvinculado de la tierra, facilitando su usurpación y la falta de un registro centralizado.",
      c: "Priorizar el acceso al agua para el consumo humano y los ecosistemas.",
      d: "Implementar una regulación estricta sobre las tasas de extracción subterránea."
    },
    correctAnswer: "b"
  },
  {
    question: "Según el estudio de Taucare et al. (2024), ¿cuál es el principal factor que impulsa el agotamiento de los acuíferos en Chile Central, incluso antes del inicio de la Megasequía en 2010?",
    answers: {
      a: "La disminución de la recarga natural de agua debido a cambios climáticos.",
      b: "La contaminación del agua subterránea que reduce su disponibilidad.",
      c: "El aumento sostenido de las extracciones autorizadas de agua subterránea (bombeo).",
      d: "La mala calidad de los modelos hidrológicos que no permiten una gestión adecuada."
    },
    correctAnswer: "c"
  },
  {
    question: "En la provincia de Petorca, considerada un 'epicentro nacional de la violación del derecho humano al agua', ¿cuál es la actividad económica principal que demanda enormes cantidades de agua y contribuye a la sobreexplotación de las napas subterráneas?",
    answers: {
      a: "La megaminería a cielo abierto.",
      b: "La producción intensiva de energía hidroeléctrica.",
      c: "El cultivo intensivo de paltos (aguacates), un frutal tropical que se sigue plantando a pesar de las circunstancias ecosistémicas.",
      d: "La explotación forestal a gran escala."
    },
    correctAnswer: "c"
  },
  {
    question: "¿Qué porcentaje aumentaron las extracciones autorizadas de agua subterránea en Chile Central entre 1970 y 2020?",
    answers: {
      a: "Un 32%.",
      b: "Un 520%.",
      c: "Un 77%.",
      d: "Un 1680%."
    },
    correctAnswer: "d"
  },
  {
    question: "Una de las consecuencias sociales más graves del agotamiento de los acuíferos en Chile Central, exacerbado por la Megasequía, es que:",
    answers: {
      a: "Las comunidades rurales han desarrollado tecnologías innovadoras para acceder a agua más profunda.",
      b: "El gobierno ha garantizado el acceso universal al agua mediante subsidios para pozos profundos.",
      c: "Se ha fortalecido la colaboración entre pequeños y grandes agricultores para compartir recursos hídricos.",
      d: "Solo aquellos con ventajas económicas pueden costear pozos más profundos, sistemas de bombeo y la energía necesaria, dejando a las comunidades de bajos ingresos y con pozos superficiales sin agua."
    },
    correctAnswer: "d"
  },
  {
    question: "¿Cuál fue el porcentaje de uso del agua subterránea autorizada destinada a actividades agrícolas en Chile Central en 2020, según Taucare et al. (2024)?",
    answers: {
      a: "18.8%.",
      b: "77.0%.",
      c: "8.8%.",
      d: "63.1%."
    },
    correctAnswer: "d"
  },
  {
    question: "La reforma del Código de Aguas (Ley N° 21.435) aprobada en 2022 en Chile introdujo un cambio fundamental respecto a los nuevos derechos de aprovechamiento de agua al establecer que:",
    answers: {
      a: "Todos los derechos de agua existentes serían revisados y reasignados.",
      b: "Los nuevos derechos de aprovechamiento de agua no serán otorgados a perpetuidad.",
      c: "Se prohibiría la perforación de nuevos pozos para extraer agua subterránea.",
      d: "El estado se convertiría en el único titular de todos los derechos de agua."
    },
    correctAnswer: "b"
  },
  {
    question: "Un ejemplo de solución sostenible para la agricultura de paltos, como la implementada en la granja familiar de Iván Aguilera en Petorca, es:",
    answers: {
      a: "La importación de agua de otras regiones para complementar el riego.",
      b: "La construcción de grandes embalses en la propiedad para almacenar agua de lluvia.",
      c: "El uso de sistemas de lombricultura para enriquecer el suelo con materia orgánica y reducir el consumo de agua en un 80% por árbol, empleando solo 40 litros diarios.",
      d: "La eliminación gradual de los cultivos de palto en favor de cultivos de secano."
    },
    correctAnswer: "c"
  },
  {
    question: "El proyecto de reciclaje de agua en Cerrillos de Tamaya (Región de Coquimbo), impulsado por el estado y la Fundación Chile, tiene como objetivo principal:",
    answers: {
      a: "Desalinizar agua de mar para convertirla en agua potable para la población.",
      b: "Recolectar aguas de ríos para su tratamiento y uso en la industria local.",
      c: "Tratar aguas grises (de lavabos, bañeras y lavadoras) para hacerlas aptas para el riego de cultivos como la alfalfa y alimentar las napas subterráneas.",
      d: "Filtrar aguas subterráneas contaminadas para restaurar su calidad original."
    },
    correctAnswer: "c"
  },
  {
    question: "Los 'atrapanieblas', una tecnología empleada por la fundación 'Un Alto en el Desierto' en Coquimbo, contribuyen a la disponibilidad hídrica mediante:",
    answers: {
      a: "La extracción de humedad directamente del subsuelo usando bombas de alta eficiencia.",
      b: "La inducción de precipitaciones artificiales mediante la siembra de nubes.",
      c: "La captación del agua contenida en la niebla que sube desde el mar utilizando mallas especiales, produciendo hasta 6 litros de agua por metro cuadrado al año.",
      d: "El reciclaje de aguas residuales urbanas para uso agrícola."
    },
    correctAnswer: "c"
  }
];

const quizContainer = document.getElementById('quiz');
const resultsContainer = document.getElementById('results');
const submitButton = document.getElementById('submit');

let currentQuestionIndex = 0;
let score = 0;

function showQuestion() {
  const currentQuestion = quizQuestions[currentQuestionIndex];
  const answers = [];
  for (const letter in currentQuestion.answers) {
    answers.push(
      `<label>
        <input type="radio" name="question" value="${letter}">
        ${letter.toUpperCase()}) ${currentQuestion.answers[letter]}
      </label>`
    );
  }
  const output = `
    <div class="question">
      <p>${currentQuestionIndex + 1}. ${currentQuestion.question}</p>
      <div class="answers">${answers.join('')}</div>
    </div>
  `;
  quizContainer.innerHTML = output;
  submitButton.textContent = 'Verificar Respuesta';
  resultsContainer.textContent = '';
}

function checkAnswer() {
  const currentQuestion = quizQuestions[currentQuestionIndex];
  const selectedAnswer = document.querySelector('input[name="question"]:checked');
  const correctAnswerLetter = currentQuestion.correctAnswer;
  const allLabels = document.querySelectorAll('.answers label');

  if (!selectedAnswer) {
    resultsContainer.textContent = 'Por favor, selecciona una respuesta.';
    resultsContainer.style.color = 'red';
    return;
  }

  const userAnswer = selectedAnswer.value;

  if (userAnswer === correctAnswerLetter) {
    score++;
    resultsContainer.textContent = '¡Respuesta Correcta! ✅';
    resultsContainer.style.color = 'green';
  } else {
    resultsContainer.textContent = 'Respuesta Incorrecta. ❌';
    resultsContainer.style.color = 'red';
  }

  // Resaltar la respuesta correcta
  allLabels.forEach(label => {
    const radio = label.querySelector('input');
    if (radio.value === correctAnswerLetter) {
      label.style.fontWeight = 'bold';
      label.style.color = 'green';
    }
  });

  // Deshabilitar los botones de radio después de responder
  const radios = document.querySelectorAll('input[name="question"]');
  radios.forEach(radio => radio.disabled = true);
  
  submitButton.textContent = 'Siguiente Pregunta';
  submitButton.removeEventListener('click', checkAnswer);
  submitButton.addEventListener('click', nextQuestion);
}

function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < quizQuestions.length) {
    showQuestion();
    submitButton.removeEventListener('click', nextQuestion);
    submitButton.addEventListener('click', checkAnswer);
  } else {
    showResults();
  }
}

function showResults() {
  quizContainer.innerHTML = `
    <h2>¡Quiz Terminado!</h2>
    <p>Obtuviste ${score} de ${quizQuestions.length} respuestas correctas.</p>
  `;
  submitButton.style.display = 'none';
  resultsContainer.textContent = '';
}

// Iniciar el quiz
showQuestion();
submitButton.addEventListener('click', checkAnswer);