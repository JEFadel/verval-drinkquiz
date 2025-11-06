// Testes para AppComponent seguindo TDD/BDD

import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent - TDD/BDD', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
    
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should have the correct title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('Quiz para saber qual o seu drink ideal');
  });

  it('should render title in header', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Quiz para saber qual o seu drink ideal');
  });

  describe('Feature: Navegação entre views', () => {
    it('Given app iniciado, When carregar, Then deve mostrar quiz por padrão', () => {
      const fixture = TestBed.createComponent(AppComponent);
      const app = fixture.componentInstance;
      
      expect(app.currentView).toBe('quiz');
    });

    it('Given view atual quiz, When mudar para admin, Then deve atualizar currentView', () => {
      const fixture = TestBed.createComponent(AppComponent);
      const app = fixture.componentInstance;
      
      app.switchView('admin');
      
      expect(app.currentView).toBe('admin');
    });

    it('Given view atual admin, When mudar para quiz, Then deve atualizar currentView', () => {
      const fixture = TestBed.createComponent(AppComponent);
      const app = fixture.componentInstance;
      app.currentView = 'admin';
      
      app.switchView('quiz');
      
      expect(app.currentView).toBe('quiz');
    });
  });

  describe('Feature: Inicialização', () => {
    it('Given app inicializando, When ngOnInit executar, Then deve inicializar perguntas padrão', () => {
      const fixture = TestBed.createComponent(AppComponent);
      const app = fixture.componentInstance;
      
      app.ngOnInit();
      
      const questions = localStorage.getItem('quiz_questions');
      expect(questions).toBeTruthy();
    });
  });
});

