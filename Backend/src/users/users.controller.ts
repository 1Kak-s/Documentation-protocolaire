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
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';


@ApiTags('users') // Tag Swagger pour ce contrôleur
@Controller('users') // Toutes les routes commencent par /users
export class UsersController {
  
  // Injection du service
  constructor(private readonly usersService: UsersService) {}

  // POST /users - Créer un nouvel utilisateur
  @Post()
  @HttpCode(HttpStatus.CREATED) 
  @ApiOperation({ summary: 'Créer un nouvel utilisateur' })
  @ApiResponse({ status: 201, description: 'Utilisateur créé avec succès.' })
  @ApiResponse({ status: 400, description: 'Données invalides.' })
  @ApiResponse({ status: 409, description: 'Email déjà existant.' })
  create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }


    // GET /users - Récupérer tous les utilisateurs
  @Get()
  @ApiOperation({ summary: 'Récupérer tous les utilisateurs' })
  @ApiResponse({ status: 200, description: 'Utilisateurs récupérés avec succès.' })
  findAll() {
    return this.usersService.findAll();
  }

  // GET /users/:id - Récupérer un utilisateur
  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un utilistateur par son ID' })
  @ApiParam({ name: 'id', description: 'ID de l\'utilisateur', example: 1 })
  @ApiResponse({ status: 200, description: 'Utilisateur récupéré avec succès.' })
  @ApiResponse({ status: 404, description: 'Utilisateur non trouvé.' })
  findOne(@Param('id') id: string) {
    return this.usersService.findOne(+id);
  }

  // PUT /users/:id - Mettre à jour un utilisateur
  @Put(':id')
  @ApiOperation({ summary: 'Mettre à jour un utilisateur' })
  @ApiParam({ name: 'id', description: 'ID de l\'utilisateur', example: 1 })
  @ApiResponse({ status: 200, description: 'Utilisateur mis à jour avec succès.' })
  @ApiResponse({ status: 400, description: 'Données invalides.' })
  @ApiResponse({ status: 404, description: 'Utilisateur non trouvé.' })
  update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(+id, updateUserDto);
  }

  // DELETE /users/:id - Supprimer un utilisateur
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT) // Retourne 204 (pas de contenu)
  @ApiOperation({ summary: 'Supprimer un utilisateur' })
  @ApiParam({ name: 'id', description: 'ID de l\'utilisateur', example: 1 })
  @ApiResponse({ status: 204, description: 'Utilisateur supprimé avec succès.' })
  @ApiResponse({ status: 404, description: 'Utilisateur non trouvé.' })
  remove(@Param('id') id: string) {
    return this.usersService.remove(+id);
  }
}
