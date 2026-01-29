import AsyncStorage from "@react-native-async-storage/async-storage";

const KEYS = {
  SAVED_TUTORIALS: "saved_tutorials",
  SAVED_TOOLS: "saved_tools",
  COMPLETED_TUTORIALS: "completed_tutorials",
  TUTORIAL_PROGRESS: "tutorial_progress",
  USER_PROFILE: "user_profile",
};

export interface UserProfile {
  displayName: string;
  avatarUri?: string;
}

export interface TutorialProgress {
  tutorialId: string;
  currentStep: number;
  completedAt?: string;
}

export async function getSavedTutorials(): Promise<string[]> {
  try {
    const data = await AsyncStorage.getItem(KEYS.SAVED_TUTORIALS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export async function saveTutorial(id: string): Promise<void> {
  const saved = await getSavedTutorials();
  if (!saved.includes(id)) {
    saved.push(id);
    await AsyncStorage.setItem(KEYS.SAVED_TUTORIALS, JSON.stringify(saved));
  }
}

export async function unsaveTutorial(id: string): Promise<void> {
  const saved = await getSavedTutorials();
  const filtered = saved.filter((s) => s !== id);
  await AsyncStorage.setItem(KEYS.SAVED_TUTORIALS, JSON.stringify(filtered));
}

export async function isTutorialSaved(id: string): Promise<boolean> {
  const saved = await getSavedTutorials();
  return saved.includes(id);
}

export async function getSavedTools(): Promise<string[]> {
  try {
    const data = await AsyncStorage.getItem(KEYS.SAVED_TOOLS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export async function saveTool(id: string): Promise<void> {
  const saved = await getSavedTools();
  if (!saved.includes(id)) {
    saved.push(id);
    await AsyncStorage.setItem(KEYS.SAVED_TOOLS, JSON.stringify(saved));
  }
}

export async function unsaveTool(id: string): Promise<void> {
  const saved = await getSavedTools();
  const filtered = saved.filter((s) => s !== id);
  await AsyncStorage.setItem(KEYS.SAVED_TOOLS, JSON.stringify(filtered));
}

export async function isToolSaved(id: string): Promise<boolean> {
  const saved = await getSavedTools();
  return saved.includes(id);
}

export async function getCompletedTutorials(): Promise<string[]> {
  try {
    const data = await AsyncStorage.getItem(KEYS.COMPLETED_TUTORIALS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export async function markTutorialCompleted(id: string): Promise<void> {
  const completed = await getCompletedTutorials();
  if (!completed.includes(id)) {
    completed.push(id);
    await AsyncStorage.setItem(KEYS.COMPLETED_TUTORIALS, JSON.stringify(completed));
  }
}

export async function getTutorialProgress(): Promise<Record<string, TutorialProgress>> {
  try {
    const data = await AsyncStorage.getItem(KEYS.TUTORIAL_PROGRESS);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

export async function updateTutorialProgress(tutorialId: string, currentStep: number): Promise<void> {
  const progress = await getTutorialProgress();
  progress[tutorialId] = {
    tutorialId,
    currentStep,
  };
  await AsyncStorage.setItem(KEYS.TUTORIAL_PROGRESS, JSON.stringify(progress));
}

export async function getUserProfile(): Promise<UserProfile> {
  try {
    const data = await AsyncStorage.getItem(KEYS.USER_PROFILE);
    return data ? JSON.parse(data) : { displayName: "Termux User" };
  } catch {
    return { displayName: "Termux User" };
  }
}

export async function updateUserProfile(profile: Partial<UserProfile>): Promise<void> {
  const current = await getUserProfile();
  const updated = { ...current, ...profile };
  await AsyncStorage.setItem(KEYS.USER_PROFILE, JSON.stringify(updated));
}
