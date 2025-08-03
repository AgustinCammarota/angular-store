import {Directive, HostListener, inject, Renderer2} from '@angular/core';

@Directive({
  selector: '[appZoomImage]',
  standalone: true
})
export class ZoomImageDirective {
  private renderer = inject(Renderer2);

  @HostListener('click', ['$event'])
  onClick(event: Event): void {
    if (event.target instanceof HTMLImageElement) {
      this.toggleZoom(event.target);
    }
  }

  private toggleZoom(imageElement: HTMLImageElement): void {
    const hasZoomClass = imageElement.classList.contains('zoomed');

    if (hasZoomClass) {
      this.renderer.setStyle(document.body, 'background', 'initial');
      this.renderer.removeClass(imageElement, 'zoomed');
    } else {
      this.renderer.setStyle(document.body, 'background', '#80808030');
      this.renderer.addClass(imageElement, 'zoomed');
    }
  }

}
