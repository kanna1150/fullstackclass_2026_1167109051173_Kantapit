import { Component, input } from '@angular/core';

// Component ย่อย: รับประวัติจาก Component หลักมาแสดงเป็นลิสต์
@Component({
  selector: 'app-history',
  imports: [],
  templateUrl: './history.html',
  styleUrl: './history.css',
})
export class History {
  items = input<string[]>([]);
}
