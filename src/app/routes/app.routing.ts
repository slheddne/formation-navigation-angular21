import { Route } from '@angular/router';
import { AboutComponent } from '../components/about/about.component';
import { CatalogComponent } from '../components/catalog/catalog.component';
import { ContactComponent } from '../components/contact/contact.component';
import { HomeComponent } from '../components/home/home.component';
import { ArticleComponent } from '../components/article/article.component';
import { InfotelGuard } from './app.guards';

export const routingTable: Route[] = [
  { path: 'accueil', component: HomeComponent },

  // Version avec des routes séparées.
  // Difficile à maintenir si on modifie le chemin parent, on est obligé de le modifier à plusieurs endroits
  // { path: 'nos-produits', component: CatalogComponent },
  // { path: 'nos-produits/:id', component: ArticleComponent },

  // Version avec des routes enfants
  {
    path: 'nos-produits',
    children: [
      { path: '', component: CatalogComponent },
      {
        path: ':id',
        component: ArticleComponent,
        canActivate: [
          InfotelGuard.numericParam('id', '/nos-produits')
        ]
      }
    ]
  },

  {
    path: 'contact',
    component: ContactComponent,
    canDeactivate: [
      InfotelGuard.exitForm()
    ]
  },
  { path: 'a-propos', component: AboutComponent },

  // La mettre en dernier pour bien voir que c'est une route par défaut et que si je la mets en premier
  // elle prend le pas sur toutes les autres routes
  { path: '**', redirectTo: '/accueil' }

];


