import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListStudentsComponent } from './list-students-component';

describe('ListStudentsComponent', () => {
    let component: ListStudentsComponent;
    let fixture: ComponentFixture<ListStudentsComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ListStudentsComponent]
        }).compileComponents();

        fixture = TestBed.createComponent(ListStudentsComponent);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
