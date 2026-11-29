import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'titleColorPipe',
})
export class TitleColorPipePipe implements PipeTransform {
  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }
}
