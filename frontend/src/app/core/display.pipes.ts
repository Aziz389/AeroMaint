import { formatDate } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';
import { language, translate, translateCode } from './i18n';
import { TextKey } from './texts';

// These pipes depend on the current language, not only on their input. "pure: false" makes Angular
// run them again when the language signal changes.

/** Interface text: {{ 'tickets.report' | t }} */
@Pipe({ name: 't', pure: false })
export class TranslatePipe implements PipeTransform {
  transform(key: TextKey, values?: Record<string, string | number>): string {
    return translate(key, values);
  }
}

/** Backend code as normal text: IN_PROGRESS -> "En cours" / "In progress". */
@Pipe({ name: 'label', pure: false })
export class LabelPipe implements PipeTransform {
  transform(code: string | null | undefined): string {
    return code ? translateCode(code) : '';
  }
}

/** Date in the current language: "27 déc. 2026" / "27 Dec 2026". */
@Pipe({ name: 'day', pure: false })
export class DayPipe implements PipeTransform {
  transform(date: string | Date, format: string): string {
    return formatDate(date, format, language());
  }
}

/** How old a date is: "25 min", "6 h", "3 j" / "3 d". */
@Pipe({ name: 'age', pure: false })
export class AgePipe implements PipeTransform {
  transform(date: string): string {
    const minutes = Math.max(0, Math.floor((Date.now() - new Date(date).getTime()) / 60000));
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    return hours < 48 ? `${hours} h` : `${Math.floor(hours / 24)} ${language() === 'fr' ? 'j' : 'd'}`;
  }
}
