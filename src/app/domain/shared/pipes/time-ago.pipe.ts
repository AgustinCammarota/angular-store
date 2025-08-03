import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'timeAgo',
  standalone: true
})
export class TimeAgoPipe implements PipeTransform {

  transform(value: Date): string {
    const currentDateDay = new Date().getDate();
    const lastUpdateDay = new Date(value).getDate();

    const currentMinutes = new Date().getMinutes();
    const lastUpdateMinutes = new Date(value).getMinutes();

    const daysUpdate = currentDateDay - lastUpdateDay;
    let minutesUpdate = null;

    if (daysUpdate === 0) {
      minutesUpdate = currentMinutes - lastUpdateMinutes;
    }

    return minutesUpdate ? `${minutesUpdate} minutos` : `${daysUpdate} dias`;
  }

}
