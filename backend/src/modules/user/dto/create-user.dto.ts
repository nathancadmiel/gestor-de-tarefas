import { IsEmail, IsString, IsStrongPassword } from 'class-validator';

export class CreateUserDto {
  @IsString({ message: 'Nome deve ser uma string.' })
  name: string;

  @IsString({ message: 'Email deve ser uma string.' })
  @IsEmail({}, { message: 'Email deve ser válido.' })
  email: string;

  @IsString({ message: 'Senha deve ser uma string.' })
  @IsStrongPassword(
    {
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    },
    {
      message:
        'Senha deve ter no mínimo 8 caracteres, com letra maiúscula, minúscula, número e símbolo.',
    },
  )
  password: string;
}