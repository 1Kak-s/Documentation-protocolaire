/* eslint-disable prettier/prettier */
import { 
  Controller, 
  Get,
  Post, 
  Body, 
  Param, 
  Delete,
  Put,
  HttpCode,
  HttpStatus 
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiTags } from '@nestjs/swagger';


@ApiTags('users') // Tag Swagger pour ce contrôleur
@Controller('users') // Toutes les routes commencent par /users
export class UsersController {
  
  // Injection du service
  constructor(private readonly usersService: UsersService) {}

  // POST /users - Créer un nouvel utilisateur
  @Post()
  @HttpCode(HttpStatus.CREATED) 
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  // GET /users - Récupérer tous les utilisateurs
  @Get()
  findAll() {
    return this.usersService.findAll();
  }

  // GET /users/:id - Récupérer un utilisateur par son ID
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id); 
  }

  // PUT /users/:id - Mettre à jour un utilisateur
  @Put(':id')
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(+id, updateUserDto);
  }

  // DELETE /users/:id - Supprimer un utilisateur
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT) // Retourne 204 (pas de contenu)
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }
}
