import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:5505/api/tasks';

export function useTaskData() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        setIsLoading(true);
        setError(null);
        const response = await fetch(API_URL, { signal: controller.signal });
        if (!response.ok) {
          throw new Error('Ошибка HTTP: ' + response.status);
        }
        setTasks(await response.json());
      } catch (e) {
        if (e.name !== 'AbortError') setError(e.message);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, []);

  console.log(isLoading, tasks.length); // временная проверка для КР

  return { tasks, setTasks, isLoading, error };
}
