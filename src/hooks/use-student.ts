
'use client';

import { useMemo } from 'react';
import { collection, query, where, limit } from 'firebase/firestore';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import type { Student } from '@/lib/types';
import type { UseCollectionResult } from '@/firebase/firestore/use-collection';

/**
 * A hook to fetch the profile of the first student associated with the currently authenticated user.
 * It encapsulates the logic for querying the 'students' collection based on the user's ID.
 *
 * @returns {UseCollectionResult<Student>} An object containing the student data, loading state, and any errors.
 * The `data` property will contain an array with a single student object if found, or an empty array.
 */
export function useStudent(): UseCollectionResult<Student> {
  const { user } = useUser();
  const firestore = useFirestore();

  // Create a memoized query to fetch the student profile.
  // The query filters the 'students' collection by the 'parentId' field,
  // ensuring that only the student associated with the current user is retrieved.
  const studentQuery = useMemoFirebase(
    () =>
      user && firestore
        ? query(
            collection(firestore, 'students'),
            where('parentId', '==', user.uid),
            limit(1)
          )
        : null,
    [user, firestore]
  );

  // Use the useCollection hook to subscribe to the query results in real-time.
  const { data: students, isLoading, error } = useCollection<Student>(studentQuery);

  return { data: students, isLoading, error };
}
