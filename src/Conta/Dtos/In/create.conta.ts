import { IsNumber, IsString, Length } from "class-validator"

export class CreateContaIn {

    @IsString()
    @Length(24,24)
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