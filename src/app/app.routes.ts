import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { TaskList } from './task-list/task-list';
import { Catalogue } from './catalogue/catalogue';
import { ContactForm } from './contact-form/contact-form';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'tasks', component: TaskList },
  { path: 'catalogue', component: Catalogue },
  { path: 'about', component: About },
  { path: 'contact', component: ContactForm },
  { path: '**', redirectTo: '' },
];