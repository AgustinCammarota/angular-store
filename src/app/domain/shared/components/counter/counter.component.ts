import {AfterViewInit, Component, Input, OnChanges, OnDestroy, OnInit, signal, SimpleChanges} from '@angular/core';
import {interval, Subscription, take} from "rxjs";

@Component({
  selector: 'app-counter-component',
  standalone: true,
  imports: [],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.css'
})
export class CounterComponent implements OnChanges, OnInit, AfterViewInit, OnDestroy {

  @Input({required: true}) duration: number = 0;
  @Input({required: true}) message: string = '';
  counter = signal<number>(0);
  interval$!: Subscription;



  constructor() {
    console.log('constructor');
  }

  ngOnChanges(changes: SimpleChanges): void {
    if ('duration' in changes) {
      console.log('duration')
    }
  }

  ngOnInit(): void {
    this.interval$ = interval(1000)
        .pipe(
            take(6)
        )
        .subscribe(() => {
      console.log(this.counter());
      this.counter.update(value => value + 1);
    });
  }

  ngAfterViewInit(): void {
    console.log('AfterViewInit');
  }

  ngOnDestroy(): void {
    this.interval$.unsubscribe();
  }
}
