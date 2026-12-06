import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Predictor } from './predictor';
import { environment } from '../../../environments/environment';

describe('Predictor', () => {
  let component: Predictor;
  let fixture: ComponentFixture<Predictor>;
  let http: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Predictor],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(Predictor);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows the metrics of the build before the API answers', () => {
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    // backend/metrics.json: F1 0.877, accuracy 0.960
    expect(text).toContain('87.7%');
    expect(text).toContain('96.0%');
    expect(text).toContain('dari metrics.json');
  });

  it('shows the metrics of the API once it answers', () => {
    http
      .expectOne(`${environment.apiBaseUrl}/model/info`)
      .flush({ accuracy: 0.5, precision: 0.5, recall: 0.5, f1: 0.5, roc_auc: 0.5 });
    fixture.detectChanges();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('50.0%');
    expect(text).not.toContain('dari metrics.json');
  });
});
