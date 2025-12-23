import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class UpdateContaIn {
    @IsNotEmpty()
    @IsString()
    userId:string

    @IsNotEmpty()
    @IsString()
    contaId:string
    
    @IsString()
    nomeCategoria:string
    
    @IsNumber()
    valor:number
    
    @IsString()
    data:string
        
    @IsString()
    observacoes:string
    
}