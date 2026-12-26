import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { History } from './history/history';

// Component หลัก: รับค่า คำนวณ และเก็บประวัติ
@Component({
  selector: 'app-root',
  imports: [FormsModule, History],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // ค่าจาก textbox ทั้ง 3 ตัว
  number1 = signal('');
  operator = signal('');
  number2 = signal('');

  errorMessage = signal('');

  // ประวัติผลลัพธ์ เช่น ['1 + 1 = 2', '2 + 3 = 5']
  histories = signal<string[]>([]);

  calculate() {
    this.errorMessage.set('');

    const text1 = this.number1().trim();
    const text2 = this.number2().trim();
    const operator = this.operator().trim();

    // ค่าจาก textbox เป็นข้อความ ต้องแปลงเป็นตัวเลขก่อน ไม่งั้น '1' + '1' จะได้ '11'
    const a = Number(text1);
    const b = Number(text2);

    if (text1 === '' || text2 === '' || !Number.isFinite(a) || !Number.isFinite(b)) {
      this.errorMessage.set('กรุณากรอกตัวแปรที่ 1 และ 2 เป็นตัวเลข');
      return;
    }

    let result = 0;

    switch (operator) {
      case '+':
        result = a + b;
        break;
      case '-':
        result = a - b;
        break;
      case '*':
        result = a * b;
        break;
      case '/':
        if (b === 0) {
          this.errorMessage.set('ไม่สามารถหารด้วย 0 ได้');
          return;
        }
        result = a / b;
        break;
      default:
        this.errorMessage.set('Operator ต้องเป็น +, -, * หรือ / เท่านั้น');
        return;
    }

    // ปัดเศษที่คลาดเคลื่อนของทศนิยม เช่น 0.1 + 0.2 = 0.30000000000000004
    result = Number(result.toPrecision(12));

    // เพิ่มผลลัพธ์ใหม่ต่อท้ายประวัติ
    this.histories.update((list) => [...list, `${a} ${operator} ${b} = ${result}`]);
  }
}
