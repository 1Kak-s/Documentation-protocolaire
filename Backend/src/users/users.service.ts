/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  
  // Injection du repository User (pour accéder à la BDD)
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  // CREATE - Créer un nouvel utilisateur
  async create(createUserDto: CreateUserDto): Promise<User> {
    // Créer une nouvelle instance de User
    const user = new User();
    user.firstName = createUserDto.firstName;
    user.name = createUserDto.name;
    user.mail = createUserDto.mail;
    user.passwordHash = createUserDto.password; // TODO: Hasher le mot de passe
    
    if (createUserDto.birthDate) {
      user.birthDate = new Date(createUserDto.birthDate);
    }

    // Sauvegarder en BDD et retourner l'utilisateur créé
    return await this.usersRepository.save(user);
  }

  // READ - Récupérer tous les utilisateurs
  async findAll(): Promise<User[]> {
    return await this.usersRepository.find();
  }

  // READ - Récupérer un utilisateur par son ID
  async findOne(id: number): Promise<User> {
    const user = await this.usersRepository.findOneBy({ id });
    
    // Si l'utilisateur n'existe pas, on lève une erreur 404
    if (!user) {
      throw new NotFoundException(`Utilisateur avec l'ID ${id} non trouvé`);
    }
    
    return user;
  }

  // UPDATE - Mettre à jour un utilisateur
  async update(id: number, updateUserDto: UpdateUserDto): Promise<User> {
    // Récupérer l'utilisateur existant
    const user = await this.findOne(id);

    // Mettre à jour les champs fournis
    if (updateUserDto.firstName) user.firstName = updateUserDto.firstName;
    if (updateUserDto.name) user.name = updateUserDto.name;
    if (updateUserDto.mail) user.mail = updateUserDto.mail;
    if (updateUserDto.password) user.passwordHash = updateUserDto.password; // TODO: Hasher
    if (updateUserDto.birthDate) user.birthDate = new Date(updateUserDto.birthDate);

    // Sauvegarder les modifications
    return await this.usersRepository.save(user);
  }

  // DELETE - Supprimer un utilisateur
  async remove(id: number): Promise<void> {
    // Vérifier que l'utilisateur existe
    const user = await this.findOne(id);
    
    // Supprimer l'utilisateur
    await this.usersRepository.remove(user);
  }
}
