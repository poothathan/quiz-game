import { Children } from 'react';
import App from './App.jsx';

export default function Page({claNme, Children, ...props}){
    return(
        <div className = {claNme}>
            {Children}
        </div>
    )
}