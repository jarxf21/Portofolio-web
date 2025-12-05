import { createInertiaApp } from '@inertiajs/react'
import { createRoot } from 'react-dom/client'
import '../css/app.css'
import './bootstrap';

createInertiaApp({
   resolve: (name) => import(`./Pages/${name}.tsx`),
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />)
    },
})
