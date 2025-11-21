import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux';
import "../node_modules/bootstrap/dist/css/bootstrap.css"
import "../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js"
import "./Css/global.css"
import './i18n';
import MainLayout from './Layout/MainLayout'
import {store} from './Store/store';




createRoot(document.getElementById('root')).render(
    <Provider store={store}>
        <MainLayout/>
    </Provider>
 
)
