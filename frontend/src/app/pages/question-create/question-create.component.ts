import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/api.service';
import { CreateQuestionPayload } from '../../core/models';

@Component({
  selector: 'app-question-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './question-create.component.html',
  styleUrls: ['./question-create.component.css']
})
export class QuestionCreateComponent {
  private readonly api = inject(ApiService);

  text = '';
  options: Array<{ text: string; isCorrect: boolean }> = [
    { text: '', isCorrect: true },
    { text: '', isCorrect: false },
  ];

  message = '';
  messageColor = '#9ca3af';
  submitting = false;

  addOption(): void {
    this.options.push({ text: '', isCorrect: false });
  }
  removeOption(index: number): void {
    if (this.options.length <= 2) return;
    const removedWasCorrect = this.options[index].isCorrect;
    this.options.splice(index, 1);
    if (removedWasCorrect && this.options.length) {
      this.options[0].isCorrect = true;
      for (let i = 1; i < this.options.length; i++) this.options[i].isCorrect = false;
    }
  }
  markCorrect(index: number): void {
    this.options = this.options.map((o, i) => ({ ...o, isCorrect: i === index }));
  }

  private validate(): string | null {
    if (!this.text || !this.text.trim()) return 'Question text is required';
    if (this.options.length < 2) return 'At least two options are required';
    for (const o of this.options) {
      if (!o.text || !o.text.trim()) return 'All option texts are required';
    }
    const correctCount = this.options.filter(o => o.isCorrect).length;
    if (correctCount !== 1) return 'Exactly one option must be marked correct';
    return null;
  }

  submit(): void {
    const err = this.validate();
    if (err) {
      this.message = err;
      this.messageColor = '#f97316';
      return;
    }
    const payload: CreateQuestionPayload = {
      text: this.text.trim(),
      options: this.options.map(o => ({ text: o.text.trim(), isCorrect: !!o.isCorrect }))
    };

    this.submitting = true;
    this.message = 'Submitting…';
    this.messageColor = '#9ca3af';

    this.api.createQuestion(payload).subscribe({
      next: () => {
        this.message = 'Question created!';
        this.messageColor = '#22c55e';
        this.submitting = false;
        // reset form
        this.text = '';
        this.options = [
          { text: '', isCorrect: true },
          { text: '', isCorrect: false },
        ];
      },
      error: (e) => {
        this.message = e?.error?.message || 'Failed to create question';
        this.messageColor = '#ef4444';
        this.submitting = false;
      }
    });
  }
}
