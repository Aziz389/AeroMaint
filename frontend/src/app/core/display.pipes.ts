import { Pipe, PipeTransform } from '@angular/core';

/** Words that are not written in plain lower case. */
const SPECIAL_WORDS: Record<string, string> = { hvac: 'HVAC', xray: 'X-ray' };

/** Shows backend codes as normal text: IN_PROGRESS -> "In progress", BAGGAGE_CONVEYOR -> "Baggage conveyor". */
@Pipe({ name: 'label' })
export class LabelPipe implements PipeTransform {
  transform(code: string | null | undefined): string {
    if (!code) return '';
    const text = code
      .toLowerCase()
      .split('_')
      .map((word) => SPECIAL_WORDS[word] ?? word)
      .join(' ');
    return text.charAt(0).toUpperCase() + text.slice(1);
  }
}

/** Shows how old a date is: "25 min", "6 h", "3 d". */
@Pipe({ name: 'age' })
export class AgePipe implements PipeTransform {
  transform(date: string): string {
    const minutes = Math.max(0, Math.floor((Date.now() - new Date(date).getTime()) / 60000));
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    return hours < 48 ? `${hours} h` : `${Math.floor(hours / 24)} d`;
  }
}
