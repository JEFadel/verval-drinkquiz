import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { QuizComponent } from './components/quiz/quiz.component';
import { AdminQuestionsComponent } from './components/admin-questions/admin-questions.component';
import { QuizInitializerService } from './services/quiz-initializer.service';
import { LucideAngularModule, ClipboardList, Settings } from 'lucide-angular';

@Component({
  selector: 'app-root',
  imports: [CommonModule, QuizComponent, AdminQuestionsComponent, LucideAngularModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'Quiz para saber qual o seu drink ideal';
  currentView: 'quiz' | 'admin' = 'quiz';
  
  readonly ClipboardList = ClipboardList;
  readonly Settings = Settings;

  constructor(private quizInitializer: QuizInitializerService) {}

  ngOnInit(): void {
    this.quizInitializer.initializeDefaultQuestions();
  }

  switchView(view: 'quiz' | 'admin'): void {
    this.currentView = view;
  }
}
