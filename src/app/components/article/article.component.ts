import { AsyncPipe } from '@angular/common';
import { Component, inject, Signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from "@angular/router";
import { map, Observable } from 'rxjs';

@Component({
  selector: 'app-article',
  templateUrl: './article.component.html',
  styleUrls: ['./article.component.css'],
  imports: [RouterLink, AsyncPipe]
})
export class ArticleComponent {
  private route = inject(ActivatedRoute);
  // public articleId: number = -1; // Manuel : version sans l'AsyncPipe
  public articleId$: Observable<number>;
  public articleIdSignal: Signal<number>;

  public constructor() {

    // Manuel : Sans l'AsyncPipe dans le template, on s'abonne ici
    // this.route.params
    //   .pipe(map(p => p['id'])) // id correspond au :param id dans le routing
    //   .subscribe(id => this.articleId = id);

    this.articleId$ = this.route.params.pipe(map(p => +p['id'])); // id correspond au :param id dans le routing

    // Méthode avec Signal et transformation de l'Observable en Signal
    this.articleIdSignal = toSignal(this.route.params.pipe(map(p => +p['id'])), { initialValue: 0 });
  }

}
