import { IsNumber, IsString } from "class-validator"

export class UpdateContaOut {

        @IsString()
        nomeCategoria:string
        
        @IsNumber()
        valor:number
        
        @IsString()
        data:string
            
        @IsString()
        observacoes:string
}