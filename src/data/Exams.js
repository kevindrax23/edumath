export const exams = [
  {
    id: 'alg-bach-ex1',
    courseId: 'algebra-bach',
    courseTitle: 'Álgebra (Bachillerato)',
    title: 'Examen Diagnóstico',
    durationMinutes: 30,
    questions: [
      { id: 'q1',  text: '¿Cuál es el valor de x en 2x + 6 = 14?', options: ['3','4','5','6'], answer: 1 },
      { id: 'q2',  text: 'Factoriza: x^2 - 9', options: ['(x-9)(x+1)','(x-3)(x+3)','(x^2-3)(x^2+3)','No se puede'], answer: 1 },
      { id: 'q3',  text: 'Resuelve: 3(x-2)=9', options: ['x=5','x=1','x=3','x=6'], answer: 3 },
      { id: 'q4',  text: 'La pendiente de y=2x+1 es', options: ['1','0','2','-2'], answer: 2 },
      { id: 'q5',  text: '√81 =', options: ['7','8','9','10'], answer: 2 },
      { id: 'q6',  text: 'Si a=2 y b=3, a+b*2 =', options: ['10','8','7','6'], answer: 0 },
      { id: 'q7',  text: 'El opuesto de -5 es', options: ['5','-5','0','-10'], answer: 0 },
      { id: 'q8',  text: 'x^0 (x≠0) vale', options: ['0','x','1','x^2'], answer: 2 },
      { id: 'q9',  text: 'Dominio de y=1/x', options: ['R','R-{0}','(0,∞)','{-1,1}'], answer: 1 },
      { id: 'q10', text: 'Si f(x)=x+2, f(3)=', options: ['2','3','4','5'], answer: 3 },
    ]
  },
  {
    id: 'calc-uni-ex1',
    courseId: 'calculo-i',
    courseTitle: 'Cálculo I (Universidad)',
    title: 'Límites y Derivadas',
    durationMinutes: 30,
    questions: new Array(10).fill(0).map((_,i)=>({
      id: 'c'+(i+1),
      text: `Pregunta ${i+1} de Cálculo I`,
      options: ['A','B','C','D'],
      answer: i%4
    }))
  }
]
