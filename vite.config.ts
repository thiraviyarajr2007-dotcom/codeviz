import { COURSES, getOrderedCourseLessons } from './src/data/catalog';
import { labs, makeCourses } from './src/codeviz-six/adapters';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Serialize public card metadata only. Progress and callbacks are bound in the browser.
  define: {
    __LANDING_LABS__: JSON.stringify(labs),
    __LANDING_CARDS__: JSON.stringify(
      makeCourses({ completedLessons: [], bookmarkedCourses: [] }, () => {}).map(card => ({
        ...card,
        searchText: undefined,
        lessonIds: getOrderedCourseLessons(COURSES.find(course => course.slug === card.id)!)
          .filter(lesson => lesson.availability !== 'planned').map(lesson => lesson.id),
      })),
    ),
  },
  build: {
    // Lazy-loaded Firestore SDK chunk (~698 kB raw / 183 kB gzip) is fetched on-demand only when Firebase is configured.
    chunkSizeWarningLimit: 750,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          // Python track content is static curriculum data. Keeping it in its own
          // on-demand chunk keeps the shared catalog chunk under Vite's 500 kB
          // warning threshold and lets non-Python content cache independently.
          'catalog-python': [
            './src/data/courses/pythonCourse.ts',
            './src/data/courses/python/sections1to4.ts',
            './src/data/courses/python/sections5to8.ts',
            './src/data/courses/python/problemsPart1.ts',
            './src/data/courses/python/problemsPart2.ts',
            './src/data/courses/python/pythonProblems.ts',
            './src/data/courses/authoring/pythonAdditions.ts',
            './src/data/courses/authoring/pythonProblems.ts',
            './src/data/courses/authoring/pythonQuizzes.ts',
            './src/data/courses/authoring/pythonExtraMaterials.ts',
          ],
          // Firebase is intentionally not grouped here: it is dynamically imported
          // only in configured builds, so Rollup emits it as on-demand chunks.
        },
      },
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test/setup.ts',
    testTimeout: 15000,
  },
});
