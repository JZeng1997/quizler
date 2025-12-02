import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { CreateQuestionPayload, Option, Question } from './models';

interface GetQuestionsResponse {
  questions: Question[];
}

interface GetOptionsResponse {
  questionId: number;
  options: Option[];
}

interface CreateQuestionResponse {
  question: Question;
  options: Option[];
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly http = inject(HttpClient);
  private readonly base = environment.apiBaseUrl;

  getQuestions(): Observable<GetQuestionsResponse> {
    return this.http.get<GetQuestionsResponse>(`${this.base}/questions`);
  }

  getOptions(questionId: number): Observable<GetOptionsResponse> {
    return this.http.get<GetOptionsResponse>(`${this.base}/options/${questionId}`);
  }

  // Note: backend currently mounts POST at /question (singular)
  createQuestion(payload: CreateQuestionPayload): Observable<CreateQuestionResponse> {
    return this.http.post<CreateQuestionResponse>(`${this.base}/question`, payload);
  }
}
