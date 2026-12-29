import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Header } from './header';

describe('Header', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should show the number of selected models', async () => {
    const fixture = TestBed.createComponent(Header);
    const count = fixture.nativeElement.querySelector('.count') as HTMLElement;

    await fixture.whenStable();
    expect(count.textContent).toBe('0');

    fixture.componentRef.setInput('count', 2);
    await fixture.whenStable();
    expect(count.textContent).toBe('2');
  });
});
