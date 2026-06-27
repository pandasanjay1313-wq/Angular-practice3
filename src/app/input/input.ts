import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { List } from '../list/list';
import { Count } from '../count/count';

@Component({
  selector: 'app-input',
  standalone:true,
  imports: [FormsModule],
  templateUrl: './input.html',
  styleUrl: './input.css',
})
export class Input {
  task = '';
  
  @Output() addTask = new EventEmitter<string>();
  
  add() {
    if (this.task.trim() !== '') {
      this.addTask.emit(this.task);
      this.task = '';
    }
  }
}

