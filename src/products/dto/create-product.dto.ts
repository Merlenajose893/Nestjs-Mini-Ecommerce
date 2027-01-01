import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsString,IsUrl,Min } from "class-validator";

export class CreateProductDto{
    @IsString()
    @IsNotEmpty()
    name!:string;
    @IsString()
    @IsNotEmpty()
    description!:string;
    @IsNumber()
    @Min(0)
    price!:number;
    @IsInt()
    @Min(0)
    stock!:number;
    @IsString()
    @IsNotEmpty()
    category!:string;
    @IsOptional()
    @IsUrl()
    imageUrl?:string
}