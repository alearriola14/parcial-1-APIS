import { DataSource } from 'typeorm';
import { existsSync, readFileSync } from 'fs';
import { resolve } from 'path';
import { User } from '../users/entities/user.entity';
import { Service } from '../services/entities/service.entity';

function loadEnvFile() {
  const envPath = resolve(process.cwd(), '.env');

  if (!existsSync(envPath)) {
    return;
  }

  for (const line of readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const trimmedLine = line.trim();

    if (!trimmedLine || trimmedLine.startsWith('#')) {
      continue;
    }

    const [key, ...valueParts] = trimmedLine.split('=');

    if (key && valueParts.length > 0 && process.env[key.trim()] === undefined) {
      process.env[key.trim()] = valueParts.join('=').trim().replace(/^['"]|['"]$/g, '');
    }
  }
}

loadEnvFile();

const dataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [User, Service],
  synchronize: true,
});

async function seed() {
  await dataSource.initialize();

  const userRepository = dataSource.getRepository(User);
  const serviceRepository = dataSource.getRepository(Service);
  let seedUser = await userRepository.findOne({ where: { email: 'alejandra@arriola.com' } });

  if (!seedUser) {
    const newUser = userRepository.create({
      name: 'alejandra arriola',
      email: 'alejandra@arriola.com',
      password: '1234',
    });
    seedUser = await userRepository.save(newUser);
    console.log('Usuario seed creado: alejandra@arriola.com');
  } else {
    console.log('El usuario seed ya existe: alejandra@arriola.com');
  }

  // Crear dos servicios de ejemplo si no existen
  if (seedUser) {
    const servicesToCreate = [
      {
        title: 'Diseño de logo profesional',
        category: 'Diseño',
        description: 'Incluye 3 propuestas y entrega en vector',
        price: 120,
      },
      {
        title: 'Desarrollo de landing page',
        category: 'Desarrollo',
        description: 'Landing responsive con formulario de contacto',
        price: 250,
      },
    ];

    for (const s of servicesToCreate) {
      const existsService = await serviceRepository.findOne({ where: { title: s.title } });

      if (!existsService) {
        const svc = serviceRepository.create({
          ...s,
          provider: { id: seedUser.id } as any,
        });
        await serviceRepository.save(svc);
        console.log(`Servicio creado: ${s.title}`);
      } else {
        console.log(`El servicio ya existe: ${s.title}`);
      }
    }
  }

  await dataSource.destroy();
}

seed();
