import { TestBed } from '@angular/core/testing';
import { DataTable } from './data-table';

describe('DataTable', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataTable]
    }).compileComponents();
  });

  it('should render columns, rows, badges, and actions', () => {
    const fixture = TestBed.createComponent(DataTable);
    const component = fixture.componentInstance;
    component.title = 'Orders';
    component.columns = [
      { header: 'Order', field: 'order' },
      { header: 'Status', field: 'status', badge: true }
    ];
    component.rows = [{ order: 'SO-1048', status: 'Ready to ship' }];
    component.rowLabelField = 'order';

    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Orders');
    expect(compiled.textContent).toContain('SO-1048');
    expect(compiled.querySelector('.status')?.textContent).toContain('Ready to ship');
    expect(compiled.querySelectorAll('.row-actions button').length).toBe(3);
  });

  it('should emit selected row actions', () => {
    const fixture = TestBed.createComponent(DataTable);
    const component = fixture.componentInstance;
    component.columns = [{ header: 'Order', field: 'order' }];
    component.rows = [{ order: 'SO-1048' }];
    component.rowLabelField = 'order';
    const events: string[] = [];
    component.actionSelected.subscribe((event) => events.push(`${event.action.value}:${event.row['order']}`));

    fixture.detectChanges();
    const firstAction = (fixture.nativeElement as HTMLElement).querySelector('.row-actions button');
    firstAction?.dispatchEvent(new MouseEvent('click'));

    expect(events).toEqual(['view:SO-1048']);
  });
});
