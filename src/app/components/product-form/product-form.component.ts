// src/app/components/product-form/product-form.component.ts
import { Component, OnInit } from '@angular/core';
import { ProductService, Product } from 'src/app/services/product.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
})
export class ProductFormComponent implements OnInit {
  product: Product = { name: '', description: '', price: 0 };
  isEditMode = false;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.productService.getById(+id).subscribe(data => this.product = data);
    }
  }

  onSubmit() {
    if (this.isEditMode && this.product.id) {
      this.productService.update(this.product.id, this.product).subscribe(() => this.router.navigate(['/']));
    } else {
      this.productService.create(this.product).subscribe(() => this.router.navigate(['/']));
    }
  }
}
