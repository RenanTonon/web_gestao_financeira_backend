import { IsNotEmpty, IsString, Length } from "class-validator";

export class DeleteAllContas {
    @Length(24,24)
    @IsString()
    @IsNotEmpty()
    idUser: string
}