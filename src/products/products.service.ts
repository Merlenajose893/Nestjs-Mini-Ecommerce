import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Product, ProductDocument } from './schemas/product.schema.js';
import { Model, Types } from 'mongoose';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name)
    private readonly productModel: Model<ProductDocument>,
  ) {}

  async getAllProducts(page:number,limit:number,category?:string,sort:'asc'|'desc'='desc',) {
    const skip=(page-1)*limit;
    const products=await this.productModel.find().skip(skip).limit(limit).exec();
    const filter=category?{category}:{}
    return this.productModel.find(filter).sort({price:sort==='asc'?1:-1}).skip(skip).limit(limit).exec();
    const total=await this.productModel.countDocuments(filter);
    return {products,total,page,limit,totalPages:Math.ceil(total/limit)}
  }

  async createProducts(data: Partial<Product>) {
    return this.productModel.create(data);
  }

  async getProductById(id: string) {
    this.validateProductsId(id);
    const product=await this.productModel.findById(id).exec();
    if(!product)
    {
      throw new NotFoundException("Product not found")
    }
    return product
  }

  async updateProduct(id:string,updateData:Partial<Product>)

  {
    const product=await this.productModel.findByIdAndUpdate(id,updateData,{new:true,runValidators:true}).exec();
    if(!product)
    {
      throw new NotFoundException("Product not found")
    }
    return product
  }


  async deleteProduct(id:string)
  {
    const product=await this.productModel.findByIdAndDelete(id);
        if(!product)
        {
          throw new NotFoundException("Product not found")
        }
        return product
  }

  private validateProductsId(id:string):void{
    if(!Types.ObjectId.isValid(id))
    {
      throw new BadRequestException("Invalid Product ID")
    }
  }
}
