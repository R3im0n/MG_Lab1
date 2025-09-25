import { Routes } from '@angular/router';

import { SearchBarComponent } from './search-bar/search-bar.component'
import { SearchResultsComponent } from './search-results/search-results.component'

export const routes: Routes = [
    {path: "search-bar", component: SearchBarComponent },
    {path: "search-results", component: SearchResultsComponent}
];
