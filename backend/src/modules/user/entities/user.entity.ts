import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name:'users', orderBy: { id: 'ASC' }})
export class User {
    @PrimaryGeneratedColumn({ name: 'id', type: 'int'})
    id: number;

    @Column({ name: 'name', type: 'varchar', length: 255, nullable: false })
    name: string;

    @Column({ name: 'email', type: 'varchar', length: 255, nullable: false })
    email: string;

    @Column({ name: 'password', type: 'varchar', length: 255, nullable: false })
    password: string;

}
