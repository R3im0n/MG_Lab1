import { Component } from '@angular/core';
import { RouterOutlet, RouterModule} from '@angular/router';
import { SearchBarComponent } from './search-bar/search-bar.component'

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterModule, SearchBarComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'APPDEV1_MG_SEARCH';
}
