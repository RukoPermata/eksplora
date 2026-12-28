import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
  @ApiProperty({ example: 'admin@eksplora.go.id' })
  @IsEmail({}, { message: 'Format email tidak valid.' })
  email!: string;

  @ApiProperty({ example: 'EksploraDev2027!' })
  @IsString()
  @MinLength(6, { message: 'Kata sandi minimal 6 karakter.' })
  password!: string;
}
