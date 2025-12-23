import { IsNumber, IsString } from "class-validator";

export class GetAllContasOut {

    @IsString()
    idConta:string
    
    @IsString()
    idUser:string
    
    @IsString()
    nomeCategoria:string
    
    @IsNumber()
    valor:number
    
    @IsString()
    data:string
        
    @IsString()
    observacoes:string
}