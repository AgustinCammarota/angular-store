import {Directive, ElementRef, HostListener, inject, Input} from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  standalone: true
})
export class HighlightDirective {

  @Input({required: true}) color = '';
  element = inject(ElementRef);

  @HostListener('mouseenter') onMouseEnter() {
    this.setHighlight(this.color);
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.setHighlight('');
  }

  private setHighlight(color: string) {
    this.element.nativeElement.style.backgroundColor = color;
  }
}
