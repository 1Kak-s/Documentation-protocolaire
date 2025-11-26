import { ApiProperty } from '@nestjs/swagger';

/* eslint-disable prettier/prettier */
export class CreateUserDto {

@ApiProperty({
    description: 'Prénom',
    example: 'Jean'
})
    firstName: string;

@ApiProperty({
    description: 'Nom de famille',
    example: 'Dupont'
})
    name: string;

@ApiProperty({
    description: 'Adresse email (unique)',
    example: 'jean.dupont@example.com'
})
    mail: string;

@ApiProperty({
    description: 'Mot de passe de l\'utilisateur',
    example: 'password123'
})
    password: string;

@ApiProperty({
    description: 'Date de naissance de l\'utilisateur',
    example: '1990-01-01',
    required: false,
})
    birthDate?: Date;
}