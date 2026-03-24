import { Routes } from '@angular/router';
import { Homepage } from './pages/homepage/homepage';
import { ComponentDemo } from './pages/component-demo/component-demo';
import { Navigation } from './pages/navigation/navigation';
import { InputOutput } from './pages/input-output/input-output';
import { Bindings } from './pages/bindings/bindings';


export const routes: Routes = [
    {path : '' , component: Homepage},
    {path : 'component-demo' , component : ComponentDemo},
    { path : 'navigation' , component : Navigation},
    { path : 'binding' , component : Bindings},
    {path : 'input-output' , component : InputOutput}
];
