
import { GoogleGenAI, Type } from "@google/genai";
import type { WorkoutPlan } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const workoutPlanSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      day: {
        type: Type.STRING,
        description: 'The day of the week for the workout (e.g., "Day 1", "Monday").',
      },
      focus: {
        type: Type.STRING,
        description: 'The main muscle group or focus of the workout (e.g., "Chest & Triceps", "Full Body Strength").',
      },
      exercises: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            name: {
              type: Type.STRING,
              description: 'The name of the exercise.',
            },
            sets: {
              type: Type.STRING,
              description: 'The number of sets to perform (e.g., "3-4").',
            },
            reps: {
              type: Type.STRING,
              description: 'The number of repetitions per set (e.g., "8-12").',
            },
            notes: {
                type: Type.STRING,
                description: 'Optional brief notes or tips for the exercise.'
            }
          },
          required: ['name', 'sets', 'reps'],
        },
      },
    },
    required: ['day', 'focus', 'exercises'],
  },
};

export const getWorkoutPlan = async (goal: string, fitnessLevel: string, daysPerWeek: number): Promise<WorkoutPlan> => {
  try {
    const prompt = `
      Create a detailed ${daysPerWeek}-day workout plan for someone whose primary fitness goal is "${goal}" and has a fitness level of "${fitnessLevel}".
      The plan should be well-structured, with a clear focus for each day.
      For each exercise, provide the name, number of sets, and repetition range.
      Include brief, helpful notes for some exercises where appropriate.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: workoutPlanSchema,
      },
    });

    const responseText = response.text.trim();
    const plan = JSON.parse(responseText) as WorkoutPlan;
    return plan;
  } catch (error) {
    console.error("Error generating workout plan:", error);
    throw new Error("Failed to generate a workout plan. The AI model might be busy. Please try again later.");
  }
};
