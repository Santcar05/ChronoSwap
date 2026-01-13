import { Component } from '@angular/core';
import { MyExchanges } from '../../components/my-exchanges-page/my-exchanges/my-exchanges';

@Component({
  selector: 'app-my-exchanges-page',
  imports: [MyExchanges],
  templateUrl: './my-exchanges-page.html',
  styleUrl: './my-exchanges-page.css',
})
export class MyExchangesPage {}
