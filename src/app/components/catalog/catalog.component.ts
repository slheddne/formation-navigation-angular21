import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.css'],
  imports: [RouterLink]
})
export class CatalogComponent {
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  public constructor() { }

  public goArticleAbsolute(id: number): void {
    this.router.navigate(['/', 'nos-produits', id]);
  }

  public goArticleRelative(id: number): void {
    this.router.navigate([id], { relativeTo: this.route });
  }

}
