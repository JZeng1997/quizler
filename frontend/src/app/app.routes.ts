import { Routes } from '@angular/router';
import { QuestionsListComponent } from './pages/questions-list/questions-list.component';
import { QuestionCreateComponent } from './pages/question-create/question-create.component';

export const routes: Routes = [
  { path: '', component: QuestionsListComponent, title: 'Quizler — Questions' },
  { path: 'create', component: QuestionCreateComponent, title: 'Quizler — Create Question' },
  { path: '**', redirectTo: '' }
];
