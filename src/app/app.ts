import { Component, input} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Input } from './input/input';
import { List } from './list/list';
import { Count } from './count/count';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule,Input,List,Count],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  tasks: string[] = [];

addTask(task: string) {
  this.tasks.push(task);
}

}
