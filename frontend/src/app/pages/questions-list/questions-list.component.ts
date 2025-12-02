import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/api.service';
import { Question, Option } from '../../core/models';

@Component({
  selector: 'app-questions-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './questions-list.component.html',
  styleUrls: ['./questions-list.component.css']
})
export class QuestionsListComponent implements OnInit {
  private readonly api = inject(ApiService);

  questions: Question[] = [];
  options: Option[] = [];
  score: number = 0;
  currentQuestion: Question;

  loading = false;
  error: string | null = null;

  ngOnInit(): void {
    this.fetchQuestions();
  }

  fetchQuestions(): void {
    this.loading = true;
    this.error = null;
    this.api.getQuestions().subscribe({
      next: (res) => {
        this.questions = res.questions;
        this.loading = false;
        this.fetchNextQuestion();
      },
      error: (err) => {
        this.error = err?.error?.message || 'Failed to load questions';
        this.loading = false;
      }
    });
  }

  fetchNextQuestion(): void {
      if (!this.questions || this.questions.length === 0) {
        this.currentQuestion = undefined as any;
        this.options = [];
        return;
      }
      const ind = Math.floor(Math.random() * this.questions.length);
      this.currentQuestion = this.questions[ind];
      // Remove the picked question from the remaining pool
      this.questions = this.questions.filter(q => q.id !== this.currentQuestion.id);
      // Reset options while loading new ones
      this.options = [];
      this.fetchOptions(this.currentQuestion.id);
  }

  fetchOptions(questionId: number) {
      // Always fetch fresh options for the selected question
      this.api.getOptions(questionId).subscribe({
          next: (res) => (this.options = res.options),
          error: () => (this.options = [])
      });
  }

  selectOption(option: Option): void {
      if (option.isCorrect) {
          this.score++;
      }
      this.fetchNextQuestion();
  }

  restartQuiz(): void {
    this.score = 0;
    this.fetchQuestions();
  }

}
