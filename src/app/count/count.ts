import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-count',
  standalone:true,
  imports: [],
  templateUrl: './count.html',
  styleUrl: './count.css',
})
export class Count {
  @Input() tasks: string[] = [];
}
