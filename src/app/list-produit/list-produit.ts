import { Component, OnInit, ChangeDetectorRef, signal } from '@angular/core';
import { Produit } from '../modele/produit';
import { ProduitService } from '../services/produit-service';

@Component({
  selector: 'app-list-produit',
  standalone: false,
  styleUrl: './list-produit.css',
  templateUrl: './list-produit.html',
})
export class ListProduit implements OnInit {
  produits= signal<Produit[]>([]);

  constructor(private ps: ProduitService) {}

  ngOnInit(): void {
    this.ps.getAllProduct().subscribe((data: any) => {
      this.produits = data;
    });
  }
}