import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListAsignatureComponent } from './list-asignature-component';

describe('ListAsignatureComponent', () => {
    let component: ListAsignatureComponent;
    let fixture: ComponentFixture<ListAsignatureComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ListAsignatureComponent]
        }).compileComponents();

        fixture = TestBed.createComponent(ListAsignatureComponent);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
