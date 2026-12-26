import { TestBed } from '@angular/core/testing';
import { History } from './history';

describe('History', () => {
  it('should show every item', async () => {
    const fixture = TestBed.createComponent(History);
    fixture.componentRef.setInput('items', ['1 + 1 = 2', '2 + 3 = 5']);
    await fixture.whenStable();
    const rows = [...fixture.nativeElement.querySelectorAll('li')].map((li) =>
      li.textContent.trim(),
    );
    expect(rows).toEqual(['1 + 1 = 2', '2 + 3 = 5']);
  });
});
