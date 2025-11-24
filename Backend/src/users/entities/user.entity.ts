/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable prettier/prettier */
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('User') // Nom de la table dans ta BDD
export class User {

    // Clé primaire auto-incrémentée
@PrimaryGeneratedColumn()
    id: number;

    // Prénom de l'utilisateur
@Column({ name: 'first_name', length: 50 })
    firstName: string;

    // Nom de famille
@Column({ length: 50 })
    name: string;

    // Email (unique)
@Column({ length: 100, unique: true })
    mail: string;

    // Hash du mot de passe
@Column({ name: 'password_hash', length: 255 })
    passwordHash: string;

    // Date de naissance (optionnelle)
@Column({ name: 'birth_date', type: 'date', nullable: true })
  birthDate?: Date;  // ← Ajout du "?" pour rendre optionnel

    // Date de création (automatique)
@CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    // Date de mise à jour (automatique)
@UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;
}