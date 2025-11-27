import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Figtree', ...defaultTheme.fontFamily.sans],
            },

             colors: {
      primary: '#1F2937',       // Dark Gray / Backgrounds, navbars
      secondary: '#F472B6',     // Vibrant Pink / Accents, buttons
      accent: '#6366F1',        // Indigo / Highlights, links, hover states
      highlight: '#10B981',     // Emerald / Active menu items, badges
      muted: '#9CA3AF',         // Light Gray / Secondary text
      bg: '#111827',            // Very dark gray / Page backgrounds
      card: '#1E293B',          // Dark slate / Cards, containers
      error: '#EF4444',         // Red / Alerts, cart badges
      success: '#22C55E',       // Green / Success messages
      info: '#3B82F6',          // Blue / Informational elements
    }
        },
    },

    
    plugins: [forms],
};
