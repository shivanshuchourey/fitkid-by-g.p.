export type TestName =
  | "bmi"
  | "plateTapping"
  | "flamingoBalance"
  | "50mDash"
  | "600mRun"
  | "sitAndReach"
  | "pushUps"
  | "curlUps";

type Norm = {
  range: [number, number]; // [min, max] - for scores where lower is better, this might be inverted logic
  score: number;
  rating: string;
};

type NormsData = {
  [test in TestName]?: {
    [age: number]: {
      male: Norm[];
      female: Norm[];
    };
  };
};

// Mock Data based on Khelo India examples and typical fitness standards.
// In a real app, this would be a large, comprehensive dataset.
// For tests where lower is better (like time or falls), the ranges will appear 'inverted'.
export const JUNIOR_NORMS: NormsData = {
  bmi: {
    8: { // Example for Age 8
      male: [
        { range: [18.5, 24.9], score: 100, rating: "Healthy" },
        { range: [17.5, 18.4], score: 75, rating: "Acceptable" },
        { range: [0, 17.4], score: 40, rating: "Underweight" },
        { range: [25, 100], score: 40, rating: "Overweight" },
      ],
      female: [ // Female norms are often slightly different
        { range: [18.0, 24.5], score: 100, rating: "Healthy" },
        { range: [17.0, 17.9], score: 75, rating: "Acceptable" },
        { range: [0, 16.9], score: 40, rating: "Underweight" },
        { range: [24.6, 100], score: 40, rating: "Overweight" },
      ]
    }
  },
  plateTapping: {
    8: { // Time in seconds, lower is better
      male: [
        { range: [0, 12], score: 100, rating: "Excellent" },
        { range: [12.1, 15], score: 75, rating: "Good" },
        { range: [15.1, 18], score: 50, rating: "Average" },
        { range: [18.1, 100], score: 25, rating: "Needs Improvement" },
      ],
      female: [
        { range: [0, 13], score: 100, rating: "Excellent" },
        { range: [13.1, 16], score: 75, rating: "Good" },
        { range: [16.1, 19], score: 50, rating: "Average" },
        { range: [19.1, 100], score: 25, rating: "Needs Improvement" },
      ]
    }
  },
  flamingoBalance: {
    8: { // Number of falls, lower is better
       male: [
        { range: [0, 2], score: 100, rating: "Excellent" },
        { range: [3, 5], score: 75, rating: "Good" },
        { range: [6, 10], score: 50, rating: "Average" },
        { range: [11, 100], score: 25, rating: "Needs Improvement" },
      ],
      female: [
        { range: [0, 1], score: 100, rating: "Excellent" },
        { range: [2, 4], score: 75, rating: "Good" },
        { range: [5, 9], score: 50, rating: "Average" },
        { range: [10, 100], score: 25, rating: "Needs Improvement" },
      ]
    }
  }
};


export const SENIOR_NORMS: NormsData = {
    pushUps: {
        12: { // Age 12
            male: [
                { range: [19, 100], score: 100, rating: "Excellent" },
                { range: [10, 18], score: 75, rating: "Good" },
                { range: [5, 9], score: 50, rating: "Average" },
                { range: [0, 4], score: 20, rating: "Needs Improvement" },
            ],
            female: [ // Modified push-ups
                { range: [15, 100], score: 100, rating: "Excellent" },
                { range: [8, 14], score: 75, rating: "Good" },
                { range: [3, 7], score: 50, rating: "Average" },
                { range: [0, 2], score: 20, rating: "Needs Improvement" },
            ]
        },
        16: { // Age 16
            male: [
                { range: [25, 100], score: 100, rating: "Excellent" },
                { range: [15, 24], score: 75, rating: "Good" },
                { range: [8, 14], score: 50, rating: "Average" },
                { range: [0, 7], score: 20, rating: "Needs Improvement" },
            ],
            female: [
                 { range: [20, 100], score: 100, rating: "Excellent" },
                 { range: [12, 19], score: 75, rating: "Good" },
                 { range: [5, 11], score: 50, rating: "Average" },
                 { range: [0, 4], score: 20, rating: "Needs Improvement" },
            ]
        }
    },
    // Add mock data for other senior tests
    bmi: JUNIOR_NORMS.bmi, // Assuming BMI is similar for simplicity
    "50mDash": {
        13: {
            male: [
                { range: [0, 7.5], score: 100, rating: "Excellent" },
                { range: [7.6, 8.5], score: 75, rating: "Good" },
                { range: [8.6, 9.5], score: 50, rating: "Average" },
                { range: [9.6, 100], score: 25, rating: "Needs Improvement" },
            ],
            female: [
                { range: [0, 8.0], score: 100, rating: "Excellent" },
                { range: [8.1, 9.0], score: 75, rating: "Good" },
                { range: [9.1, 10.0], score: 50, rating: "Average" },
                { range: [10.1, 100], score: 25, rating: "Needs Improvement" },
            ]
        }
    },
     "600mRun": {
        13: {
            male: [ // Time in seconds
                { range: [0, 150], score: 100, rating: "Excellent" },
                { range: [151, 180], score: 75, rating: "Good" },
                { range: [181, 210], score: 50, rating: "Average" },
                { range: [211, 1000], score: 25, rating: "Needs Improvement" },
            ],
            female: [
                { range: [0, 180], score: 100, rating: "Excellent" },
                { range: [181, 210], score: 75, rating: "Good" },
                { range: [211, 240], score: 50, rating: "Average" },
                { range: [241, 1000], score: 25, rating: "Needs Improvement" },
            ]
        }
    },
    sitAndReach: {
        13: { // Distance in cm
            male: [
                { range: [20, 100], score: 100, rating: "Excellent" },
                { range: [15, 19], score: 75, rating: "Good" },
                { range: [10, 14], score: 50, rating: "Average" },
                { range: [0, 9], score: 20, rating: "Needs Improvement" },
            ],
            female: [
                 { range: [22, 100], score: 100, rating: "Excellent" },
                { range: [17, 21], score: 75, rating: "Good" },
                { range: [12, 16], score: 50, rating: "Average" },
                { range: [0, 11], score: 20, rating: "Needs Improvement" },
            ]
        }
    },
     curlUps: {
        13: { // Reps in 1 min
            male: [
                { range: [35, 100], score: 100, rating: "Excellent" },
                { range: [25, 34], score: 75, rating: "Good" },
                { range: [15, 24], score: 50, rating: "Average" },
                { range: [0, 14], score: 20, rating: "Needs Improvement" },
            ],
            female: [
                { range: [30, 100], score: 100, rating: "Excellent" },
                { range: [20, 29], score: 75, rating: "Good" },
                { range: [10, 19], score: 50, rating: "Average" },
                { range: [0, 9], score: 20, rating: "Needs Improvement" },
            ]
        }
    }
};

/**
 * Calculates a score based on a raw value, age, gender, and test type.
 * @param test The name of the test.
 * @param age The student's age.
 * @param gender The student's gender ('male' or 'female').
 * @param rawScore The raw score from the test (reps, seconds, cm).
 * @param normData The normative data object (JUNIOR_NORMS or SENIOR_NORMS).
 * @returns The calculated score (e.g., 20, 50, 75, 100).
 */
export function calculateScore(
  test: TestName,
  age: number,
  gender: "male" | "female",
  rawScore: number,
  normData: NormsData
): number {
  const testNorms = normData[test];
  if (!testNorms) return 0;
  
  // Find the closest available age in norms if exact age is not present
  const availableAges = Object.keys(testNorms).map(Number);
  const closestAge = availableAges.reduce((prev, curr) => 
    Math.abs(curr - age) < Math.abs(prev - age) ? curr : prev
  );

  const ageNorms = testNorms[closestAge];
  if (!ageNorms) return 0;
  
  const genderNorms = ageNorms[gender];
  if (!genderNorms) return 0;

  for (const norm of genderNorms) {
    const [min, max] = norm.range;
    if (rawScore >= min && rawScore <= max) {
      return norm.score;
    }
  }

  return 0; // Return 0 if no matching range is found
}
