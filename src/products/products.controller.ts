import { Controller, Get, Post, Body, Param, Patch,Delete, Query } from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { UpdateProductDTO } from './dto/update-product.dto.js';
import { CreateProductDto } from './dto/create-product.dto.js';

@Controller('products')
export class ProductsController {
  constructor(private readonly productService: ProductsService) {}

  @Get()
  getProducts(@Query('page') page='1',@Query('limit') limit='10',@Query('category') category?:string,@Query('sort') sort:'asc'|'desc'='desc') {
    return this.productService.getAllProducts(Number(page),Number(limit),category,sort);
  }

  @Post()
  createProduct(@Body() data: CreateProductDto) {
    return this.productService.createProducts(data);
  }

  @Get(':id')
  getProductById(@Param('id') id: string) {
    return this.productService.getProductById(id);
  }

  @Patch(':id')

  updateProduct(@Param('id') id:string,@Body() data:UpdateProductDTO)
  {
    return this.productService.updateProduct(id,data)
  }

  @Delete(':id')

  deleteProduct(@Param('id') id:string)
  {
    return this.productService.deleteProduct(id)
  }
}
