import { useEffect, useMemo, useState } from 'react';
import {
  deleteEnrollment,
  filterEnrollments,
  getEnrollments,
  updateEnrollmentStatus,
} from '../services/enrollmentService';
import type { EnrollmentStatus } from '../types/enrollment';
import { ENROLLMENTS_UPDATED_EVENT, STORAGE_KEYS } from '../utils/constants';

interface EnrollmentFilters {
  query?: string;
  curso?: string;
  status?: EnrollmentStatus | 'todos';
}

export function useEnrollments() {
  const [filters, setFilters] = useState<EnrollmentFilters>({
    query: '',
    curso: 'todos',
    status: 'todos',
  });
  const [refreshKey, setRefreshKey] = useState(0);

  const enrollments = useMemo(() => {
    void refreshKey;
    return filterEnrollments(filters);
  }, [filters, refreshKey]);

  const allEnrollments = useMemo(() => {
    void refreshKey;
    return getEnrollments();
  }, [refreshKey]);

  const refresh = () => setRefreshKey((value) => value + 1);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEYS.ENROLLMENTS) {
        refresh();
      }
    };

    const onInternalUpdate = () => {
      refresh();
    };

    window.addEventListener('storage', onStorage);
    window.addEventListener(ENROLLMENTS_UPDATED_EVENT, onInternalUpdate);

    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener(ENROLLMENTS_UPDATED_EVENT, onInternalUpdate);
    };
  }, []);

  const changeStatus = (id: string, status: EnrollmentStatus) => {
    updateEnrollmentStatus(id, status);
    refresh();
  };

  const removeEnrollment = (id: string) => {
    deleteEnrollment(id);
    refresh();
  };

  return {
    filters,
    setFilters,
    enrollments,
    allEnrollments,
    changeStatus,
    removeEnrollment,
    refresh,
  };
}
