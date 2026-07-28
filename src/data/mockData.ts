import { ChapterNote, Flashcard, PYQItem, UserProfile, StudyPlanDay, WeakTopic } from '../types';

export const initialUserProfile: UserProfile = {
  name: 'Aarav Sharma',
  classLevel: 'Class 12',
  board: 'CBSE',
  competitiveExam: 'JEE Main/Adv',
  learningStyle: 'Hinglish Mix',
  streakDays: 14,
  studyTimeTodayMinutes: 110,
  weeklyGoalHours: 25,
  weeklyProgressHours: 18.5,
  language: 'Hinglish',
  offlineSyncEnabled: true,
  portalRole: 'Student',
};

export const sampleChapters: ChapterNote[] = [
  {
    id: 'phy-12-3',
    subject: 'Physics',
    classLevel: 'Class 12',
    board: 'CBSE',
    chapterNumber: 3,
    chapterTitle: 'Current Electricity & Ohm\'s Law',
    summary: 'Master electric current, drift velocity, Ohm\'s law, temperature dependence of resistance, Kirchhoff\'s rules, and Wheatstone bridge for CBSE Board & JEE Main.',
    learningStyle: 'Hinglish Mix',
    progress: 85,
    completed: false,
    citations: [
      { sourceName: 'NCERT Class 12 Physics Part 1', verified: true, edition: '2025-26 Edition, Chapter 3' },
      { sourceName: 'CBSE Official Syllabus 2026', verified: true, edition: 'Curriculum Code 042' }
    ],
    model3DType: 'circuit',
    sections: [
      {
        id: 'sec-1',
        title: '1. Electric Current & Drift Velocity (Anudhavan Veg)',
        content: `**Electric Current ($I$):** The rate of flow of electric charge across any cross-section of a conductor.
$$I = \\frac{\\Delta Q}{\\Delta t}$$

*   **Drift Velocity ($v_d$):** Jab conductor ke ends pe potential difference apply karte hain, toh free electrons anubhav karte hain electric field and wander towards positive terminal with an average net velocity called **Drift Velocity**.
*   **Formula:** $v_d = \\frac{e E \\tau}{m}$ jahan $\\tau$ = relaxation time (vishraanti kaal), $e$ = electron charge, $m$ = mass of electron.
*   **Relation between $I$ and $v_d$:**
    $$I = n e A v_d$$
    *(Jahan $n$ = free electron density, $A$ = cross-sectional area)*`,
        keyPoints: [
          'Electric current is a scalar quantity despite having direction (follows vector addition rules not fulfilled).',
          'Drift velocity is very small (order of 10^-4 m/s), but electric impulse travels with speed of light.',
          'Relaxation time decreases with temperature increase in metals.'
        ]
      },
      {
        id: 'sec-2',
        title: '2. Ohm\'s Law & Temperature Dependence of Resistance',
        content: `**Ohm's Law:** At constant physical conditions (temperature, pressure, dimensions), current flowing through a conductor is directly proportional to potential difference across its ends:
$$V \\propto I \\implies V = I R$$

*   **Specific Resistance / Resistivity (Pratishrodhakta $\\rho$):**
    $$R = \\rho \\frac{l}{A} \\implies \\rho = \\frac{m}{n e^2 \\tau}$$
*   **Effect of Temperature:**
    *   *Metals:* $T \\uparrow \\implies \\tau \\downarrow \\implies R \\uparrow$ (Positive temperature coefficient $\\alpha$).
    *   *Semiconductors & Insulators:* $T \\uparrow \\implies n \\uparrow \\implies R \\downarrow$ (Negative temperature coefficient $\\alpha$).
    $$\\rho_T = \\rho_0 [1 + \\alpha (T - T_0)]$$`,
        keyPoints: [
          'Resistivity depends ONLY on material nature & temperature, NOT on geometry (length/area).',
          'Manganin & Constantan alloys have nearly zero temperature coefficient of resistance (used in standard resistance boxes).'
        ]
      },
      {
        id: 'sec-3',
        title: '3. Kirchhoff\'s Rules (KCL & KVL)',
        content: `**1. Kirchhoff\'s Current Law (KCL - Junction Rule):**
Sum of currents entering a junction equals sum of currents leaving the junction:
$$\\sum I = 0$$
*   **Conservation Principle:** Based on **Conservation of Charge** (Aavesh Sanrakshan).

**2. Kirchhoff\'s Voltage Law (KVL - Loop Rule):**
In any closed loop of an electric network, algebraic sum of potential changes is zero:
$$\\sum V = 0 \\quad \\text{or} \\quad \\sum \\mathcal{E} = \\sum I R$$
*   **Conservation Principle:** Based on **Conservation of Energy** (Oorja Sanrakshan).`,
        keyPoints: [
          'KCL works on junction point (Charge conservation).',
          'KVL works in closed loops (Energy conservation).',
          'Sign convention: Move along current direction -> -IR; Move against current -> +IR.'
        ]
      }
    ],
    formulas: [
      {
        id: 'f1',
        name: 'Drift Velocity Formula',
        expression: 'v_d = (e * E * \\tau) / m',
        explanation: 'Relates drift velocity to electric field and relaxation time.',
        level: 'Basic',
        variables: [
          { symbol: 'e', meaning: 'Electron charge (1.6 x 10^-19 C)' },
          { symbol: 'E', meaning: 'Applied electric field (V/m)' },
          { symbol: '\\tau', meaning: 'Relaxation time (s)' },
          { symbol: 'm', meaning: 'Mass of electron (9.1 x 10^-31 kg)' }
        ]
      },
      {
        id: 'f2',
        name: 'Current in terms of Drift Velocity',
        expression: 'I = n * e * A * v_d',
        explanation: 'Connects macroscopic current to microscopic electron drift.',
        level: 'Intermediate',
        variables: [
          { symbol: 'n', meaning: 'Free electron density (m^-3)' },
          { symbol: 'A', meaning: 'Cross-sectional area (m^2)' }
        ]
      },
      {
        id: 'f3',
        name: 'Wheatstone Bridge Balance Condition',
        expression: 'P / Q = R / S',
        explanation: 'When no current flows through Galvanometer, bridge is balanced.',
        level: 'Advanced',
        variables: [
          { symbol: 'P, Q, R, S', meaning: 'Four resistor arms of the bridge' }
        ]
      }
    ],
    derivations: [
      {
        title: 'Derivation of Ohm\'s Law from Microscopic Drift Velocity',
        objective: 'To derive V = IR using electron drift dynamics.',
        finalResult: 'R = (m * l) / (n * e^2 * \\tau * A)',
        steps: [
          {
            stepNumber: 1,
            description: 'Start with acceleration of free electron under electric field E:',
            mathExpression: 'a = F / m = (e * E) / m'
          },
          {
            stepNumber: 2,
            description: 'Calculate average drift velocity starting from zero thermal velocity average:',
            mathExpression: 'v_d = a * \\tau = (e * E * \\tau) / m'
          },
          {
            stepNumber: 3,
            description: 'Substitute Electric Field E = V / l in drift velocity formula:',
            mathExpression: 'v_d = (e * V * \\tau) / (m * l)'
          },
          {
            stepNumber: 4,
            description: 'Substitute v_d into Current formula I = n * e * A * v_d:',
            mathExpression: 'I = n * e * A * [(e * V * \\tau) / (m * l)] = [(n * e^2 * A * \\tau) / (m * l)] * V'
          },
          {
            stepNumber: 5,
            description: 'Rearrange for V / I = R (Resistance):',
            mathExpression: 'V / I = (m * l) / (n * e^2 * \\tau * A) = R'
          }
        ]
      }
    ],
    numericals: [
      {
        id: 'num-1',
        question: 'A copper conductor has a cross-sectional area of 1 x 10^-6 m^2 and carries a current of 1.5 A. Assuming free electron density n = 8.5 x 10^28 m^-3, calculate the drift velocity of electrons.',
        givenData: [
          'A = 1.0 x 10^-6 m^2',
          'I = 1.5 A',
          'n = 8.5 x 10^28 m^-3',
          'e = 1.6 x 10^-19 C'
        ],
        formulaUsed: 'I = n * e * A * v_d  =>  v_d = I / (n * e * A)',
        stepByStepSolution: [
          'Step 1: Write denominator = n * e * A = (8.5 x 10^28) * (1.6 x 10^-19) * (1.0 x 10^-6)',
          'Step 2: Simplify powers = 8.5 * 1.6 * 10^(28 - 19 - 6) = 13.6 * 10^3 = 13600 C/m',
          'Step 3: Calculate v_d = 1.5 / 13600 = 1.10 x 10^-4 m/s'
        ],
        finalAnswer: 'v_d = 1.10 x 10^-4 m/s (or 0.11 mm/s)',
        difficulty: 'Medium'
      }
    ],
    comparisons: [
      {
        topicA: 'Electromotive Force (EMF - \\mathcal{E})',
        topicB: 'Terminal Potential Difference (V)',
        comparisonPoints: [
          { feature: 'Definition', valA: 'Work done per unit charge in driving charge through whole circuit including cell internal resistance.', valB: 'Work done in moving charge between two poles when current flows in external circuit.' },
          { feature: 'Circuit State', valA: 'Measured in Open Circuit (no current drawn).', valB: 'Measured in Closed Circuit (current is flowing).' },
          { feature: 'Magnitude', valA: 'EMF is greater than V during discharging (\\mathcal{E} = V + Ir).', valB: 'V is smaller than EMF during discharging.' },
          { feature: 'Source vs Result', valA: 'EMF is the cause.', valB: 'Potential difference is the effect.' }
        ]
      }
    ],
    mcqs: [
      {
        id: 'mcq-1',
        question: 'When the temperature of a copper conductor increases, its resistivity increases because:',
        options: [
          'A) Electron density n increases significantly',
          'B) Relaxation time \\tau decreases due to frequent collisions',
          'C) Electron mass m increases',
          'D) Electron charge e changes'
        ],
        correctAnswer: 1,
        explanation: 'In metals, electron density n remains practically constant. Increasing temperature causes metal ions to vibrate with greater amplitude, shortening average time between collisions (\\tau decreases), which increases resistivity \\rho.',
        pyqTag: 'CBSE 2024 1-Mark MCQ'
      },
      {
        id: 'mcq-2',
        question: 'Kirchhoff\'s Junction Law (First Rule) is a direct consequence of:',
        options: [
          'A) Conservation of Energy',
          'B) Conservation of Momentum',
          'C) Conservation of Charge',
          'D) Newton\'s Third Law'
        ],
        correctAnswer: 2,
        explanation: 'Junction law states total charge entering a junction equals total charge leaving. Hence it is based on Conservation of Charge.',
        pyqTag: 'CBSE 2023 1-Mark MCQ'
      }
    ],
    pyqs: [
      {
        id: 'pyq-1',
        year: 2024,
        board: 'CBSE',
        marks: 3,
        question: 'State Kirchhoff\'s laws for electric circuits. Derive the balance condition for a Wheatstone Bridge using Kirchhoff\'s laws.',
        solution: 'Apply KCL at junction B and D. For balanced bridge, I_g = 0. Then apply KVL in loops ABDA and BCDB to arrive at P/Q = R/S.',
        frequency: 'Very High',
        probabilityPercentage: 92
      },
      {
        id: 'pyq-2',
        year: 2023,
        board: 'CBSE',
        marks: 2,
        question: 'Define drift velocity. Write the relation between electric current and drift velocity.',
        solution: 'Drift velocity is average velocity gained by free electrons inside conductor under electric field. Relation: I = n*e*A*v_d.',
        frequency: 'High',
        probabilityPercentage: 88
      }
    ],
    mindMap: {
      id: 'root',
      label: 'Current Electricity',
      color: '#3b82f6',
      children: [
        {
          id: 'n1',
          label: 'Electric Current',
          color: '#06b6d4',
          children: [
            { id: 'n1-1', label: 'I = Q / t' },
            { id: 'n1-2', label: 'Drift Velocity v_d' },
            { id: 'n1-3', label: 'I = n * e * A * v_d' }
          ]
        },
        {
          id: 'n2',
          label: 'Ohm\'s Law & Resistance',
          color: '#10b981',
          children: [
            { id: 'n2-1', label: 'V = I * R' },
            { id: 'n2-2', label: 'Resistivity \\rho = m / (n e^2 \\tau)' },
            { id: 'n2-3', label: 'Temp Effect: \\rho_T = \\rho_0 (1 + \\alpha \\Delta T)' }
          ]
        },
        {
          id: 'n3',
          label: 'Kirchhoff\'s Rules',
          color: '#f59e0b',
          children: [
            { id: 'n3-1', label: 'KCL: Junction Rule (Charge)' },
            { id: 'n3-2', label: 'KVL: Loop Rule (Energy)' },
            { id: 'n3-3', label: 'Wheatstone Bridge P/Q = R/S' }
          ]
        }
      ]
    }
  },
  {
    id: 'chem-12-1',
    subject: 'Chemistry',
    classLevel: 'Class 12',
    board: 'CBSE',
    chapterNumber: 1,
    chapterTitle: 'Solutions & Colligative Properties',
    summary: 'Comprehensive notes on Raoult\'s Law, Ideal & Non-ideal solutions, Henry\'s Law, Osmotic pressure, Elevation of boiling point, and van \'t Hoff factor.',
    learningStyle: 'Hinglish Mix',
    progress: 60,
    completed: false,
    citations: [
      { sourceName: 'NCERT Class 12 Chemistry Part 1', verified: true, edition: 'Chapter 1 Solutions' }
    ],
    model3DType: 'molecule',
    sections: [
      {
        id: 'sec-c1',
        title: '1. Types of Solutions & Henry\'s Law',
        content: `**Henry\'s Law:** The mass of a gas dissolved in a given volume of liquid at constant temperature is directly proportional to the pressure of gas in equilibrium with liquid.
$$p = K_H \\cdot x$$
*(Where $p$ = partial pressure, $x$ = mole fraction of gas in solution, $K_H$ = Henry\'s law constant).*
*   **Applications:** Soda water bottles sealed under high pressure, scuba divers breathing heliox gas mixture to prevent 'bends'.`,
        keyPoints: [
          'Higher K_H value implies lower solubility of gas in liquid.',
          'Gas solubility decreases as temperature increases (exothermic dissolution process).'
        ]
      },
      {
        id: 'sec-c2',
        title: '2. Raoult\'s Law & Colligative Properties',
        content: `**Colligative Properties:** Properties depending ONLY on number of solute particles, NOT on chemical nature.
1. Relative Lowering of Vapour Pressure: $\\frac{p^0 - p}{p^0} = x_2$
2. Elevation of Boiling Point: $\\Delta T_b = K_b \\cdot m$
3. Depression of Freezing Point: $\\Delta T_f = K_f \\cdot m$
4. Osmotic Pressure: $\\Pi = C R T = \\frac{n}{V} R T$`,
        keyPoints: [
          'Osmotic pressure is best for molar mass determination of macromolecules like proteins & polymers.',
          'Isotonic solutions have equal osmotic pressure at same temperature.'
        ]
      }
    ],
    formulas: [
      {
        id: 'cf1',
        name: 'Osmotic Pressure Formula',
        expression: '\\Pi = C * R * T',
        explanation: 'Calculates pressure required to stop osmosis.',
        level: 'Basic',
        variables: [
          { symbol: 'C', meaning: 'Molar Concentration (mol/L)' },
          { symbol: 'R', meaning: 'Gas constant (0.0821 L atm mol^-1 K^-1)' },
          { symbol: 'T', meaning: 'Absolute Temperature (K)' }
        ]
      },
      {
        id: 'cf2',
        name: 'van \'t Hoff Factor (i)',
        expression: 'i = Normal Molar Mass / Abnormal Molar Mass',
        explanation: 'Accounts for dissociation or association of solute particles.',
        level: 'Intermediate',
        variables: [
          { symbol: 'i', meaning: 'van \'t Hoff factor' }
        ]
      }
    ],
    derivations: [],
    numericals: [
      {
        id: 'cnum-1',
        question: 'Calculate the osmotic pressure of a solution containing 34.2 g of cane sugar (C12H22O11) in 1 Liter solution at 300 K. (Molar mass = 342 g/mol)',
        givenData: ['W = 34.2 g', 'M = 342 g/mol', 'V = 1 L', 'T = 300 K', 'R = 0.0821 L atm/mol K'],
        formulaUsed: '\\Pi = (W / (M * V)) * R * T',
        stepByStepSolution: [
          'Step 1: Calculate moles n = 34.2 / 342 = 0.1 mol',
          'Step 2: Concentration C = 0.1 / 1 = 0.1 M',
          'Step 3: \\Pi = 0.1 * 0.0821 * 300 = 2.463 atm'
        ],
        finalAnswer: '\\Pi = 2.463 atm',
        difficulty: 'Easy'
      }
    ],
    comparisons: [
      {
        topicA: 'Ideal Solution',
        topicB: 'Non-Ideal Solution',
        comparisonPoints: [
          { feature: 'Raoult\'s Law', valA: 'Obeys Raoult\'s law at all concentrations and temperatures.', valB: 'Deviates from Raoult\'s law (Positive or Negative deviation).' },
          { feature: '$\\Delta H_{mixing}$', valA: 'Equal to 0 (No heat evolved or absorbed).', valB: 'Not equal to 0.' },
          { feature: '$\\Delta V_{mixing}$', valA: 'Equal to 0 (No volume contraction or expansion).', valB: 'Not equal to 0.' }
        ]
      }
    ],
    mcqs: [
      {
        id: 'cmcq-1',
        question: 'Which of the following colligative properties is most suitable for finding the molecular mass of proteins?',
        options: [
          'A) Relative lowering of vapour pressure',
          'B) Elevation of boiling point',
          'C) Depression of freezing point',
          'D) Osmotic pressure'
        ],
        correctAnswer: 3,
        explanation: 'Osmotic pressure can be measured at room temperature and produces measurable values even for very dilute protein solutions.',
        pyqTag: 'CBSE 2023 1-Mark MCQ'
      }
    ],
    pyqs: [
      {
        id: 'cpyq-1',
        year: 2024,
        board: 'CBSE',
        marks: 3,
        question: 'Define azeotropes. What type of azeotrope is formed by negative deviation from Raoult\'s law? Give one example.',
        solution: 'Azeotropes are binary liquid mixtures having same composition in liquid and vapour phase. Negative deviation forms maximum boiling azeotrope (e.g. 68% Nitric acid + 32% water).',
        frequency: 'High',
        probabilityPercentage: 89
      }
    ],
    mindMap: {
      id: 'croot',
      label: 'Solutions',
      color: '#ec4899',
      children: [
        { id: 'cn1', label: 'Henry\'s Law: p = KH * x' },
        { id: 'cn2', label: 'Raoult\'s Law' },
        { id: 'cn3', label: 'Colligative Properties', children: [
          { id: 'cn3-1', label: 'Osmotic Pressure \\Pi = CRT' },
          { id: 'cn3-2', label: 'Boiling Pt Elevation \\Delta Tb = Kb*m' }
        ]}
      ]
    }
  },
  {
    id: 'bio-10-6',
    subject: 'Biology',
    classLevel: 'Class 10',
    board: 'CBSE',
    chapterNumber: 6,
    chapterTitle: 'Life Processes (Nutrition, Respiration, Circulation & Excretion)',
    summary: 'Detailed explanation of photosynthesis, human digestive system, double circulation in human heart, nephron structure, and respiration.',
    learningStyle: 'Visual & Diagrams',
    progress: 100,
    completed: true,
    citations: [
      { sourceName: 'NCERT Class 10 Science', verified: true, edition: 'Chapter 6 Life Processes' }
    ],
    model3DType: 'organ',
    sections: [
      {
        id: 'bsec-1',
        title: '1. Human Heart & Double Circulation',
        content: `**Human Heart:** A 4-chambered muscular organ (Right Atrium, Right Ventricle, Left Atrium, Left Ventricle).
*   **Double Circulation:** Blood passes through the heart TWICE in one complete circuit.
    1. **Pulmonary Circulation:** Right Ventricle -> Deoxygenated blood via Pulmonary Artery -> Lungs -> Oxygenated blood via Pulmonary Vein -> Left Atrium.
    2. **Systemic Circulation:** Left Ventricle -> Oxygenated blood via Aorta -> Body Parts -> Deoxygenated blood via Vena Cava -> Right Atrium.`,
        keyPoints: [
          'Prevents mixing of oxygenated and deoxygenated blood, providing high energy needed by warm-blooded mammals.',
          'Arteries carry blood away from heart under high pressure; Veins have valves to prevent backflow.'
        ]
      }
    ],
    formulas: [],
    derivations: [],
    numericals: [],
    comparisons: [
      {
        topicA: 'Arteries',
        topicB: 'Veins',
        comparisonPoints: [
          { feature: 'Direction', valA: 'Carry blood away from heart to body organs.', valB: 'Carry blood from organs back to heart.' },
          { feature: 'Walls', valA: 'Thick, elastic muscular walls.', valB: 'Thin, less elastic walls.' },
          { feature: 'Valves', valA: 'Valves absent (high pressure flow).', valB: 'Valves present to prevent backflow.' }
        ]
      }
    ],
    mcqs: [
      {
        id: 'bmcq-1',
        question: 'Which chamber of the human heart receives oxygenated blood directly from the lungs?',
        options: [
          'A) Right Atrium',
          'B) Left Atrium',
          'C) Right Ventricle',
          'D) Left Ventricle'
        ],
        correctAnswer: 1,
        explanation: 'Pulmonary veins bring oxygen-rich blood from lungs into the Left Atrium.',
        pyqTag: 'CBSE 2024 1-Mark MCQ'
      }
    ],
    pyqs: [],
    mindMap: {
      id: 'broot',
      label: 'Life Processes',
      color: '#10b981',
      children: [
        { id: 'bn1', label: 'Nutrition' },
        { id: 'bn2', label: 'Respiration' },
        { id: 'bn3', label: 'Circulation (Heart)', color: '#ef4444' },
        { id: 'bn4', label: 'Excretion (Nephron)' }
      ]
    }
  }
];

export const sampleFlashcards: Flashcard[] = [
  {
    id: 'flash-1',
    subject: 'Physics',
    chapterId: 'phy-12-3',
    question: 'What is the relation between Electric Current (I) and Drift Velocity (v_d)?',
    answer: 'I = n * e * A * v_d  (where n = free electron density, e = electron charge, A = cross-sectional area).',
    difficultyScore: 2,
    lastRevised: '2026-07-25',
    nextRevisionDate: '2026-07-28'
  },
  {
    id: 'flash-2',
    subject: 'Physics',
    chapterId: 'phy-12-3',
    question: 'State Kirchhoff\'s Voltage Law (KVL) and its conservation law basis.',
    answer: 'In any closed electric loop, \\sum V = 0. It is based on Conservation of Energy.',
    difficultyScore: 3,
    lastRevised: '2026-07-26',
    nextRevisionDate: '2026-07-29'
  },
  {
    id: 'flash-3',
    subject: 'Chemistry',
    chapterId: 'chem-12-1',
    question: 'Define Henry\'s Law formula.',
    answer: 'p = K_H * x (Partial pressure of gas = Henry\'s Constant * Mole fraction of gas).',
    difficultyScore: 1,
    lastRevised: '2026-07-24',
    nextRevisionDate: '2026-07-27'
  },
  {
    id: 'flash-4',
    subject: 'Biology',
    chapterId: 'bio-10-6',
    question: 'Why is double circulation important in birds and mammals?',
    answer: 'It separates oxygenated and deoxygenated blood completely, allowing efficient energy supply to maintain constant body temperature.',
    difficultyScore: 1,
    lastRevised: '2026-07-20',
    nextRevisionDate: '2026-07-27'
  }
];

export const sampleStudyPlan: StudyPlanDay[] = [
  {
    day: 'Today (Mon)',
    date: '2026-07-28',
    tasks: [
      { id: 't1', subject: 'Physics', chapterTitle: 'Current Electricity: Kirchhoff Laws & Bridge', type: 'Full Chapter', durationMinutes: 45, completed: true },
      { id: 't2', subject: 'Chemistry', chapterTitle: 'Solutions: Colligative Numericals', type: 'PYQ Practice', durationMinutes: 30, completed: false },
      { id: 't3', subject: 'Mathematics', chapterTitle: 'Matrices & Determinants Quick Drill', type: 'Formula Drill', durationMinutes: 35, completed: false }
    ]
  },
  {
    day: 'Tomorrow (Tue)',
    date: '2026-07-29',
    tasks: [
      { id: 't4', subject: 'Physics', chapterTitle: 'Potentiometer & Meter Bridge PYQs', type: 'PYQ Practice', durationMinutes: 40, completed: false },
      { id: 't5', subject: 'Biology', chapterTitle: 'Life Processes Excretion Diagrams', type: 'Revision', durationMinutes: 30, completed: false }
    ]
  }
];

export const sampleWeakTopics: WeakTopic[] = [
  { topic: 'Wheatstone Bridge Galvanometer Current', subject: 'Physics', accuracy: 52, recommendedAction: 'Solve 5 PYQ numericals and review derivation.' },
  { topic: 'van \'t Hoff Factor Abnormal Molar Mass', subject: 'Chemistry', accuracy: 61, recommendedAction: 'Review dissociation degree formula \\alpha = (i-1)/(n-1).' },
  { topic: 'Integration by Parts Special Cases', subject: 'Mathematics', accuracy: 48, recommendedAction: 'Practice ILATE rule flashcards.' }
];
