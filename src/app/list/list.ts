import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-list',
  standalone:true,
  imports: [],
  templateUrl: './list.html',
  styleUrl: './list.css',
})
export class List {
   @Input() tasks: string[] = [];
}
