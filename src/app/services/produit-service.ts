import { Injectable, Service } from '@angular/core';
import { Produit } from '../modele/produit';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {

    apiUrl: string = "http://localhost:3000/produits/"
    produits! : Produit[]
    
      constructor(private http:HttpClient) {
        // 2. Remplissage du tableau avec une liste de produits

        
      }

      getAllProduct():Observable<Produit[]>
      {
        return this.http.get<Produit[]>(this.apiUrl);
      }
      addProduct(p:Produit){
        return this.http.post(this.apiUrl+"/add",p)
      }
      supprimerProduit(id : number) {
const ur1=`${this.apiUrl}/${id}`;
return this.http.delete(this.apiUrl);
}

consulterProdui(id: number): Observable<Produit> {
const url = `${this.apiUrl}/${id}`;
return this.http.get<Produit>(url); 
}

updateProduit(prod :Produit) : Observable<Produit>{

return this.http.put<Produit>(this.apiUrl, prod);
}



      
}
