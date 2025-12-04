
'use client';

import { 
    collection, 
    addDoc, 
    updateDoc,
    deleteDoc,
    doc,
    Firestore,
    serverTimestamp
} from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import type { Student } from '@/lib/types';

const STUDENTS_COLLECTION = 'students';

/**
 * Adds a new student document to the 'students' collection.
 * This is a non-blocking operation.
 * @param firestore - The Firestore instance.
 * @param studentData - The data for the new student.
 * @returns A promise that resolves on successful initiation of the write.
 */
export async function addStudent(firestore: Firestore, studentData: Omit<Student, 'id'>) {
    const studentsCollectionRef = collection(firestore, STUDENTS_COLLECTION);
    
    return addDoc(studentsCollectionRef, { ...studentData, createdAt: serverTimestamp() })
        .catch(error => {
            const permissionError = new FirestorePermissionError({
                path: studentsCollectionRef.path,
                operation: 'create',
                requestResourceData: studentData,
            });
            errorEmitter.emit('permission-error', permissionError);
            // Re-throw the original error if you need to handle it further up the call stack
            throw permissionError;
        });
}

/**
 * Updates an existing student document.
 * This is a non-blocking operation.
 * @param firestore - The Firestore instance.
 * @param studentId - The ID of the student document to update.
 * @param updates - An object containing the fields to update.
 * @returns A promise that resolves on successful initiation of the write.
 */
export async function updateStudent(firestore: Firestore, studentId: string, updates: Partial<Student>) {
    const studentDocRef = doc(firestore, STUDENTS_COLLECTION, studentId);

    return updateDoc(studentDocRef, { ...updates, updatedAt: serverTimestamp() })
     .catch(error => {
            const permissionError = new FirestorePermissionError({
                path: studentDocRef.path,
                operation: 'update',
                requestResourceData: updates,
            });
            errorEmitter.emit('permission-error', permissionError);
            throw permissionError;
        });
}

/**
 * Deletes a student document.
 * This is a non-blocking operation.
 * @param firestore - The Firestore instance.
 * @param studentId - The ID of the student document to delete.
 * @returns A promise that resolves on successful initiation of the delete.
 */
export async function deleteStudent(firestore: Firestore, studentId: string) {
    const studentDocRef = doc(firestore, STUDENTS_COLLECTION, studentId);

    return deleteDoc(studentDocRef)
        .catch(error => {
            const permissionError = new FirestorePermissionError({
                path: studentDocRef.path,
                operation: 'delete',
            });
            errorEmitter.emit('permission-error', permissionError);
            throw permissionError;
        });
}

