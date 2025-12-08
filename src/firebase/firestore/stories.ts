
'use client';

import { 
    collection, 
    addDoc, 
    Firestore,
    serverTimestamp
} from 'firebase/firestore';
import { v4 as uuidv4 } from 'uuid';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import type { Story } from '@/lib/types';

const STORIES_COLLECTION = 'stories';

/**
 * Adds a new story document to the 'stories' collection.
 * @param firestore - The Firestore instance.
 * @param storyData - The data for the new story, minus the ID and timestamp.
 */
export async function addStory(firestore: Firestore, storyData: Omit<Story, 'id' | 'timestamp'>) {
    const storiesCollectionRef = collection(firestore, STORIES_COLLECTION);
    
    const newStory = {
        ...storyData,
        id: uuidv4(),
        timestamp: new Date().toISOString(), // Use client-side timestamp for immediate UI update
    };

    // Use setDoc with an explicit ID for better predictability
    return addDoc(storiesCollectionRef, newStory)
        .catch(error => {
            const permissionError = new FirestorePermissionError({
                path: storiesCollectionRef.path,
                operation: 'create',
                requestResourceData: newStory,
            });
            errorEmitter.emit('permission-error', permissionError);
            throw permissionError;
        });
}
