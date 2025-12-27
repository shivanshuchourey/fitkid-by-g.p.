
'use client';

import { 
    collection, 
    addDoc, 
    updateDoc,
    deleteDoc,
    doc,
    query,
    where,
    limit,
    getDocs,
    Firestore,
    serverTimestamp
} from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import type { Student } from '@/lib/types';

const STUDENTS_COLLECTION = 'students';

/**
 * Returns a Firestore query to get a student by their parent's UID.
 * This is the secure way to fetch a student for the logged-in parent.
 * @param firestore - The Firestore instance.
 * @param parentId - The UID of the parent user.
 * @returns A Firestore query object.
 */
export function getStudentByParentIdQuery(firestore: Firestore, parentId: string) {
    return query(collection(firestore, STUDENTS_COLLECTION), where("parentId", "==", parentId), limit(1));
}


/**
 * Returns a Firestore document reference for a student based on the parent's UID.
 * Note: This requires a client-side lookup first. For real-time listeners,
 * it's often better to use `getStudentByParentIdQuery` with `useCollection`
 * and then get the student's ID from the result.
 * @param firestore - The Firestore instance.
 * @param parentId - The UID of the parent user.
 * @returns A Promise that resolves to a DocumentReference or null if not found.
 */
export async function getStudentDocRefByParentId(firestore: Firestore, parentId: string) {
    const q = getStudentByParentIdQuery(firestore, parentId);
    const snapshot = await getDocs(q);
    if (snapshot.empty) {
        return null;
    }
    return snapshot.docs[0].ref;
}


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
