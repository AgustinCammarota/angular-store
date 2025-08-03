import { Component, signal } from '@angular/core';
import { CounterComponent } from '@shared/components/counter/counter.component';
import { HighlightDirective } from '@shared/directives/highlight.directive';

@Component({
  standalone: true,
  imports: [
    CounterComponent,
    HighlightDirective
  ],
  // Es caso de que queramos que quede a nivel de componente en el host
  // hostDirectives: [{
  //   directive: HighlightDirective,
  //   inputs: ['color: black']
  // }],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {

  duration = signal<number>(0);
  message = signal<string>('');

}
