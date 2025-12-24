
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
 * Adds a new story document to a subcollection within a student's document.
 * This is a non-blocking operation.
 * @param firestore - The Firestore instance.
 * @param studentId - The ID of the student.
 * @param storyData - The data for the new story.
 */
export function addStory(firestore: Firestore, studentId: string, storyData: Omit<Story, 'id' | 'timestamp'>) {
    const storiesCollectionRef = collection(firestore, `students/${studentId}/${STORIES_COLLECTION}`);
    
    const newStory = {
        ...storyData,
        id: uuidv4(),
        timestamp: new Date().toISOString(), 
    };

    addDoc(storiesCollectionRef, newStory)
        .catch(error => {
            const permissionError = new FirestorePermissionError({
                path: storiesCollectionRef.path,
                operation: 'create',
                requestResourceData: newStory,
            });
            errorEmitter.emit('permission-error', permissionError);
            // Re-throw to allow for local error handling if needed
            throw permissionError;
        });
}
