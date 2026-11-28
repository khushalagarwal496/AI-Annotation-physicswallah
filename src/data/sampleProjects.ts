import { Project } from '../types';
import distanceStrokes from './distanceStrokes.json';

export const SAMPLE_PROJECTS: Project[] = [
  {
    id: 'PW-MATH-001',
    title: 'Distance Between Two Points A(1, 2) and (4, 6) - Coordinate Geometry',
    subject: 'Mathematics',
    targetClass: 'Class 10',
    targetExam: 'JEE Main',
    createdAt: '2026-11-27T10:30:00Z',
    updatedAt: '2026-11-27T11:15:00Z',
    status: 'completed',
    duration: 71,
    thumbnail: '/sample_assets/Question_Distance.png',
    questionImageUrl: '/sample_assets/Question_Distance.png',
    questionFileName: 'QuestionPPT.pptx - Google Slides.pdf',
    audioFileName: 'Audio.mpeg',
    audioUrl: '/sample_assets/Audio_Distance.mp3',
    audioDuration: 71,
    videoUrl: '/sample_assets/Distance_Solution_PW_Sync.mp4',
    settings: {
      format: '16:9',
      resolution: '1080p',
      handwritingColor: 'black',
      handwritingStyle: 'natural',
      annotationSpeed: 'auto'
    },
    strokes: distanceStrokes as any,
    annotations: [
      {
        id: 'ann-1',
        timestamp: 5.5,
        duration: 5.5,
        title: 'Step 1: Identify Given Coordinates',
        mathFormula: 'Point A(1, 2) → (x₁, y₁), Point B(4, 6) → (x₂, y₂)',
        stepDescription: 'Teacher articulates coordinates in question statement, underlines A(1, 2) and (4, 6), and labels x₁, y₁ and x₂, y₂ in red ink.',
        type: 'highlight',
        position: { x: 52, y: 15 },
        color: '#D92D20'
      },
      {
        id: 'ann-2',
        timestamp: 14.3,
        duration: 10.5,
        title: 'Step 2: State Distance Formula',
        mathFormula: 'd = √[(x₂ - x₁)² + (y₂ - y₁)²]',
        stepDescription: 'Teacher explains distance formula between 2 points; writes d = √((x₂ - x₁)² + (y₂ - y₁)²) in exact sync with spoken terms.',
        type: 'formula',
        position: { x: 52, y: 28 },
        color: '#111827'
      },
      {
        id: 'ann-3',
        timestamp: 31.0,
        duration: 14.1,
        title: 'Step 3: Substitute Point Values',
        mathFormula: 'd = √[(4 - 1)² + (6 - 2)²]',
        stepDescription: 'Teacher announces values x₂ = 4, x₁ = 1, y₂ = 6, y₁ = 2 and writes √((4 - 1)² + (6 - 2)²) as each number is spoken.',
        type: 'step',
        position: { x: 52, y: 42 },
        color: '#111827'
      },
      {
        id: 'ann-4',
        timestamp: 45.8,
        duration: 6.0,
        title: 'Step 4: Subtract Inside Parentheses',
        mathFormula: 'd = √(3² + 4²)',
        stepDescription: 'Teacher speaks "d comes out to be under root of 3 square plus 4 square" simultaneously with handwriting.',
        type: 'step',
        position: { x: 52, y: 56 },
        color: '#111827'
      },
      {
        id: 'ann-5',
        timestamp: 52.6,
        duration: 7.2,
        title: 'Step 5: Compute Sum of Squares',
        mathFormula: 'd = √(9 + 16) = √25',
        stepDescription: 'Teacher speaks "equal to under root of 9 plus 16 which comes out to be under root 25" while each expression is written.',
        type: 'formula',
        position: { x: 52, y: 70 },
        color: '#111827'
      },
      {
        id: 'ann-6',
        timestamp: 61.3,
        duration: 7.5,
        title: 'Final Answer: Box Result & Option (C)',
        mathFormula: '✓ d = 5 units  |  Correct Option: (C)',
        stepDescription: 'Teacher states "d is equal to 5 units... option number c will be the answer", draws box around result and circles Option C.',
        type: 'answer',
        position: { x: 52, y: 84 },
        color: '#024148'
      }
    ]
  },
  {
    id: 'PW-PHY-001',
    title: 'Displacement to Zero Velocity - Calculus Mechanics (1.mov Reference)',
    subject: 'Physics',
    targetClass: 'Class 11',
    targetExam: 'JEE Advanced',
    createdAt: '2026-11-26T14:20:00Z',
    updatedAt: '2026-11-26T14:45:00Z',
    status: 'completed',
    duration: 99,
    thumbnail: '/sample_assets/Question_Distance.png',
    questionImageUrl: '/sample_assets/Question_Distance.png',
    questionFileName: 'displacement_velocity_problem.png',
    audioFileName: 'replaykit_teacher_narration.aac',
    audioDuration: 99,
    videoUrl: '/sample_assets/1_reference.mov',
    settings: {
      format: '16:9',
      resolution: '1080p',
      handwritingColor: 'black',
      handwritingStyle: 'natural',
      annotationSpeed: 'normal'
    },
    annotations: [
      {
        id: 'ann-201',
        timestamp: 15,
        duration: 10,
        title: 'Step 1: Underline Given Displacement',
        mathFormula: 's = 6t² - t³',
        stepDescription: 'Teacher underlines displacement equation in red ink.',
        type: 'highlight',
        position: { x: 52, y: 20 },
        color: '#D92D20'
      },
      {
        id: 'ann-202',
        timestamp: 26,
        duration: 25,
        title: 'Step 2: Differentiate with respect to time',
        mathFormula: 'v = ds/dt = 6(2t) - 3t² = 12t - 3t²',
        stepDescription: 'Velocity obtained by taking first derivative of displacement.',
        type: 'formula',
        position: { x: 52, y: 40 },
        color: '#111827'
      },
      {
        id: 'ann-203',
        timestamp: 55,
        duration: 20,
        title: 'Step 3: Set v = 0 and Factorize',
        mathFormula: '12t - 3t² = 0 ⇒ 3t(4 - t) = 0',
        stepDescription: 'Zero velocity condition factorized.',
        type: 'step',
        position: { x: 52, y: 62 },
        color: '#111827'
      },
      {
        id: 'ann-204',
        timestamp: 80,
        duration: 18,
        title: 'Step 4: Extract Time Roots',
        mathFormula: 't = 0 s  and  t = 4 s  ⇒  t = 4 seconds',
        stepDescription: 'Root t = 4 boxed as the non-zero time.',
        type: 'answer',
        position: { x: 52, y: 82 },
        color: '#024148'
      }
    ]
  }
];
